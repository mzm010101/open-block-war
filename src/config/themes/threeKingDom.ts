import { ConfigState } from "../../store/configSlice";

const threeKingDom: Partial<ConfigState> = {
  teams: [
    {
      homeX: 2,
      homeY: 2,
      name: "魏",
      color: 0xff0303,
      joinCommand: ["红"],
    },
    {
      homeX: 32,
      homeY: 2,
      name: "蜀",
      color: 0x0042ff,
      joinCommand: ["蓝"],
    },
    {
      homeX: 18,
      homeY: 32,
      name: "吴",
      color: 0x1ce6b9,
      joinCommand: ["绿"],
    },
  ],
  gameName: "三国大战",
};

export default threeKingDom;
