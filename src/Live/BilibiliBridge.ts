/**
 * Bilibili Live Bridge — WebSocket client for the Python ws_bridge.py server.
 *
 * Replaces the broken bilibili-live-ws npm package with a WebSocket
 * connection to a local Python process that uses bilibili-api-python.
 *
 * Start the bridge server:
 *   python ws_bridge.py --port 8765
 *
 * Then all Bilibili live rooms connect through it.
 */

import Danmu from "./Danmu";
import Gift from "./Gift";
import { IParseDanmuData, IParseGiftData } from "./type";

const BRIDGE_URL = "ws://localhost:8765";

export default class BilibiliBridge {
  private ws: WebSocket | null = null;
  private roomId: number;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;

  constructor(roomId: number) {
    this.roomId = roomId;
    this.connect();
  }

  private connect() {
    if (this.destroyed) return;

    try {
      this.ws = new WebSocket(BRIDGE_URL);

      this.ws.onopen = () => {
        console.log("[BilibiliBridge] Connected to bridge server");
        // Tell the bridge which room to connect to
        this.send({ room_id: this.roomId });
      };

      this.ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          this.handleMessage(msg);
        } catch (e) {
          console.warn("[BilibiliBridge] Invalid message:", event.data);
        }
      };

      this.ws.onclose = () => {
        console.log("[BilibiliBridge] Disconnected");
        if (!this.destroyed) {
          this.scheduleReconnect();
        }
      };

      this.ws.onerror = (err) => {
        console.warn("[BilibiliBridge] WebSocket error:", err);
      };
    } catch (e) {
      console.error("[BilibiliBridge] Failed to create WebSocket:", e);
      if (!this.destroyed) {
        this.scheduleReconnect();
      }
    }
  }

  private handleMessage(msg: any) {
    switch (msg.cmd) {
      case "CONNECTED":
        console.log(`[BilibiliBridge] Connected to room ${msg.room_id}`);
        break;

      case "DANMU_MSG": {
        const info = msg.info?.info ?? msg.info;
        // info format: [_, text, [uid, name, ...], [level, _, _, liveId], ...]
        const text: string = info?.[1] ?? "";
        const userArr = info?.[2] ?? [];
        const cardArr = info?.[3] ?? [];
        const id: number = userArr[0] ?? 0;
        const name: string = userArr[1] ?? "";
        const cardLevel: number = cardArr[0] ?? 0;
        const cardLiveId: number = cardArr[3] ?? 0;

        const danmuData: IParseDanmuData = {
          text,
          id,
          name,
          card: cardLevel ? { level: cardLevel, liveId: cardLiveId } : undefined,
        };

        // Try to extract face from emoticon
        try {
          const faceId: string = info[0]?.[13]?.emoticon_unique;
          if (faceId) danmuData.faceId = faceId;
        } catch (_) {}

        Danmu.Apply(danmuData);
        break;
      }

      case "SEND_GIFT": {
        const giftInfo = msg.data ?? {};
        const giftData: IParseGiftData = {
          id: giftInfo.giftId ?? giftInfo.gift_id ?? giftInfo.id ?? 0,
          name: giftInfo.giftName ?? giftInfo.gift_name ?? giftInfo.name ?? "",
          num: giftInfo.num ?? 1,
          uid: giftInfo.uid ?? 0,
          uname: giftInfo.uname ?? "",
          coinType: giftInfo.coin_type ?? giftInfo.coinType ?? "",
          price: giftInfo.price ?? 0,
        };
        Gift.Apply(giftData);
        break;
      }

      case "VIEW":
        // Room popularity update — can be useful for display
        break;

      case "DISCONNECT":
        console.warn("[BilibiliBridge] Bilibili server disconnected");
        break;

      default:
        break;
    }
  }

  private send(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  private scheduleReconnect() {
    if (this.reconnectTimer) return;
    console.log("[BilibiliBridge] Reconnecting in 3s...");
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, 3000);
  }

  destroy() {
    this.destroyed = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.onclose = null; // prevent reconnect
      this.ws.close();
      this.ws = null;
    }
  }
}
