import Danmu from "../Live/Danmu";
import Gift from "../Live/Gift";
import { IParseDanmuData, IParseGiftData } from "../Live/type";
import Game from "./Game";

/**
 * GoldKey — exposed as window.goldKey for browser console debugging.
 * Streamers can call goldKey.sendDanmu() / goldKey.sendGift() manually during tests.
 */
export default class GoldKey {
  constructor(public game?: Game) {}

  sendDanmu(danmu: IParseDanmuData) {
    Danmu.Apply(danmu);
  }

  sendGift(gift: IParseGiftData) {
    Gift.Apply(gift);
  }
}
