import { ConfigState } from "../../store/configSlice";

const jiangHu: Partial<ConfigState> = {
  teams: [
    {
      homeX: 2,
      homeY: 2,
      name: "少林",
      shortName: "少",
      color: 0xff0303,
      joinCommand: ["红"],
    },
    {
      homeX: 32,
      homeY: 2,
      name: "武当",
      shortName: "武",
      color: 0x0042ff,
      joinCommand: ["蓝"],
    },
    {
      homeX: 2,
      homeY: 32,
      name: "明教",
      shortName: "明",
      color: 0xfffc01,
      joinCommand: ["黄"],
    },
    {
      homeX: 32,
      homeY: 32,
      name: "丐帮",
      shortName: "丐",
      color: 0x1ce6b9,
      joinCommand: ["绿"],
    },
  ],
  gameName: "江湖传说",
  gifts: {
    打call: {
      min: 1,
      max: 1,
    },
  },
};

export default jiangHu;
