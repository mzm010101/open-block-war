import GoldKey from "../Game/GoldKey";

declare global {
  interface Window {
    goldKey: GoldKey;
    bilibiliCode: string | undefined;
  }
}
