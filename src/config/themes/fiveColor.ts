import { ConfigState } from "../../store/configSlice";

const fiveColor: Partial<ConfigState> = {
  teams: [
    {
      homeX: 2,
      homeY: 2,
      name: "红",
      color: 0xff0303,
      joinCommand: [],
    },
    {
      homeX: 32,
      homeY: 2,
      name: "蓝",
      color: 0x0042ff,
      joinCommand: [],
    },
    {
      homeX: 2,
      homeY: 32,
      name: "黄",
      color: 0xfffc01,
      joinCommand: [],
    },
    {
      homeX: 32,
      homeY: 32,
      name: "绿",
      color: 0x1ce6b9,
      joinCommand: ["绿"],
    },
    {
      homeX: 17,
      homeY: 17,
      name: "紫",
      color: 0x800080,
      joinCommand: [],
    },
  ],
  gameName: "五色大战",
};

export default fiveColor;
