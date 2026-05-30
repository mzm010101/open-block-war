import { ConfigState } from "../../store/configSlice";

const redAlert: Partial<ConfigState> = {
  teams: [
    {
      homeX: 2,
      homeY: 2,
      name: "苏军",
      shortName: "苏",
      color: 0xff0303,
      joinCommand: ["红"],
    },
    {
      homeX: 32,
      homeY: 2,
      name: "盟军",
      shortName: "盟",
      color: 0x0042ff,
      joinCommand: ["蓝"],
    },
    {
      homeX: 18,
      homeY: 32,
      name: "尤里",
      shortName: "尤",
      color: 0xfffc01,
      joinCommand: ["黄"],
    },
  ],
  gameName: "红色警戒",
};

export default redAlert;
