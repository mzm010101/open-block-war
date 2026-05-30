"""
Bilibili Live Danmaku & Gift Bridge — WebSocket Relay Server

Uses bilibili-api-python LiveDanmaku to connect to Bilibili live rooms
and relays DANMU_MSG / SEND_GIFT events to connected game clients.

Usage:
    pip install bilibili-api-python aiohttp websockets
    python ws_bridge.py --port 8765

The open-block-war frontend connects to ws://localhost:8765 and sends:
    {"room_id": 25093886}
"""

import asyncio
import json
import logging
import argparse
import sys

import websockets

from bilibili_api import live, Credential

logging.basicConfig(
    level=logging.INFO,
    format="[%(asctime)s][%(levelname)s] %(message)s",
)
log = logging.getLogger("bili-bridge")


class LiveBridge:
    """Manages one Bilibili live room connection and fans events to WebSocket clients."""

    def __init__(self):
        self.danmaku: live.LiveDanmaku | None = None
        self.clients: set = set()
        self.room_id: int = 0

    async def connect_room(self, room_id: int, credential: Credential | None = None):
        """Connect to a Bilibili live room."""
        if self.danmaku:
            await self.disconnect()

        self.room_id = room_id
        self.danmaku = live.LiveDanmaku(
            room_display_id=room_id,
            debug=False,
            credential=credential or Credential(),
        )

        # Register event handlers
        @self.danmaku.on("DANMU_MSG")
        async def on_danmu(data):
            await self._broadcast({
                "cmd": "DANMU_MSG",
                "info": data.get("data", data),
                "room_id": room_id,
            })

        @self.danmaku.on("SEND_GIFT")
        async def on_gift(data):
            await self._broadcast({
                "cmd": "SEND_GIFT",
                "data": data.get("data", data).get("data", data.get("data", {})),
                "room_id": room_id,
            })

        @self.danmaku.on("DISCONNECT")
        async def on_disconnect(_data):
            log.warning("Bilibili WebSocket disconnected, will auto-reconnect")
            await self._broadcast({"cmd": "DISCONNECT", "room_id": room_id})

        @self.danmaku.on("VIEW")
        async def on_view(data):
            await self._broadcast({
                "cmd": "VIEW",
                "data": {"view": data["data"]},
                "room_id": room_id,
            })

        log.info("Connecting to room %d...", room_id)
        asyncio.create_task(self._run_danmaku())

    async def _run_danmaku(self):
        """Run the danmaku connection."""
        try:
            await self.danmaku.connect()
        except Exception as e:
            log.error("Danmaku connection error: %s", e)
        finally:
            log.info("Danmaku connection ended for room %d", self.room_id)

    async def disconnect(self):
        """Disconnect from the current room."""
        if self.danmaku:
            try:
                await self.danmaku.disconnect()
            except Exception:
                pass
            self.danmaku = None
            self.room_id = 0

    async def _broadcast(self, message: dict):
        """Send a message to all connected WebSocket clients."""
        if not self.clients:
            return
        payload = json.dumps(message, ensure_ascii=False)
        dead = set()
        for ws in self.clients:
            try:
                await ws.send(payload)
            except websockets.exceptions.ConnectionClosed:
                dead.add(ws)
        self.clients -= dead

    def add_client(self, ws):
        self.clients.add(ws)

    def remove_client(self, ws):
        self.clients.discard(ws)


# Global bridge instance
bridge = LiveBridge()


async def handler(ws):
    """Handle a new WebSocket client connection."""
    bridge.add_client(ws)
    log.info("Client connected (%d total)", len(bridge.clients))
    try:
        async for raw in ws:
            try:
                msg = json.loads(raw)
            except json.JSONDecodeError:
                continue

            if "room_id" in msg:
                room_id = int(msg["room_id"])
                await bridge.connect_room(room_id)
                await ws.send(json.dumps({
                    "cmd": "CONNECTED",
                    "room_id": room_id,
                    "status": "ok",
                }))
            elif msg.get("cmd") == "disconnect":
                await bridge.disconnect()
                await ws.send(json.dumps({
                    "cmd": "DISCONNECTED",
                    "room_id": bridge.room_id,
                    "status": "ok",
                }))
    except websockets.exceptions.ConnectionClosed:
        pass
    finally:
        bridge.remove_client(ws)
        log.info("Client disconnected (%d remaining)", len(bridge.clients))
        if not bridge.clients:
            await bridge.disconnect()


async def main():
    parser = argparse.ArgumentParser(description="Bilibili Live Danmaku Bridge")
    parser.add_argument("--port", type=int, default=8765, help="WebSocket server port")
    parser.add_argument("--host", type=str, default="0.0.0.0", help="Bind address")
    parser.add_argument("--room", type=int, default=0, help="Auto-connect room ID")
    parser.add_argument("--debug", action="store_true", help="Enable debug logging")
    args = parser.parse_args()

    if args.debug:
        log.setLevel(logging.DEBUG)

    log.info("Starting Bilibili Live Bridge on ws://%s:%d", args.host, args.port)

    stop = asyncio.Future()
    async with websockets.serve(handler, args.host, args.port):
        if args.room:
            asyncio.create_task(bridge.connect_room(args.room))
        await stop  # run until Ctrl+C


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        log.info("Shutting down...")
        sys.exit(0)
