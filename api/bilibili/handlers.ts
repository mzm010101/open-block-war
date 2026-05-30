import { Request, Response } from "express";
import biliClient from "./client";

/**
 * POST /api/b/getAuth
 * Verify Bilibili Open Live credentials by attempting to start a game.
 */
export async function GetAuth(req: Request, res: Response) {
  const params = req.body;
  try {
    const data = await biliClient.post("/v2/app/start", {});
    // Bilibili returns code -400 when signature is valid but params are incomplete
    if ((data as any)?.code === -400) {
      res.json({ msg: "auth success", type: "success", state: 200 });
    } else {
      res.json(data);
    }
  } catch (err) {
    res.json(err);
  }
}

/**
 * POST /api/b/gameStart
 * Start a Bilibili interactive game session.
 */
export async function GameStart(req: Request, res: Response) {
  res.send(await biliClient.post("/v2/app/start", req.body));
}

/**
 * POST /api/b/gameEnd
 * End a Bilibili interactive game session.
 */
export async function GameEnd(req: Request, res: Response) {
  res.send(await biliClient.post("/v2/app/end", req.body));
}

/**
 * POST /api/b/gameHeartBeat
 * Send heartbeat to keep Bilibili game session alive.
 */
export async function GameHeartBeat(req: Request, res: Response) {
  res.send(await biliClient.post("/v2/app/heartbeat", req.body));
}

/**
 * POST /api/b/gameBatchHeartBeat
 * Send batch heartbeat (multiple game_ids in one request).
 */
export async function GameBatchHeartBeat(req: Request, res: Response) {
  res.send(await biliClient.post("/v2/app/batchHeartbeatt", req.body));
}
