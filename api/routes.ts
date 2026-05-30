import { Router } from "express";
import {
  GetAuth,
  GameStart,
  GameEnd,
  GameHeartBeat,
  GameBatchHeartBeat,
} from "./bilibili/handlers";
import { getFaceByBilibili } from "./proxy/getBilibiliFace";
import start from "./proxy/start";

const router = Router();

// ---- Face API ----
router.get("/b/face/:id", async (req, res) => {
  const id = req.params.id;
  let face = "http://i0.hdslb.com/bfs/face/member/noface.jpg";
  try {
    face = await getFaceByBilibili(id);
  } catch (error) {
    console.log(error);
  }
  res.send({ face });
});

// ---- Bilibili Open Live API ----
router.post("/b/getAuth", GetAuth);
router.post("/b/gameStart", GameStart);
router.post("/b/gameEnd", GameEnd);
router.post("/b/gameHeartBeat", GameHeartBeat);
router.post("/b/gameBatchHeartBeat", GameBatchHeartBeat);

// ---- WebCode Auth ----
router.get("/b/start/:code", async (req, res) => {
  const code = req.params.code;
  res.send(await start(code));
});

export default router;
