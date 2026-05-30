import { ConfigState } from "../../store/configSlice";

const minecraft: Partial<ConfigState> = {
  teams: [
    {
      homeX: 2,
      homeY: 2,
      name: "主世界",
      shortName: "主",
      color: 0xffffff,
      joinCommand: ["红"],
      icon: "/theme/minecraft/icons/main.webp",
      hall: "/theme/minecraft/icons/main.webp",
      tile: "/theme/minecraft/tiles/main.png",
    },
    {
      homeX: 32,
      homeY: 2,
      name: "下界",
      shortName: "下",
      color: 0xffffff,
      joinCommand: ["蓝", "地狱"],
      icon: "/theme/minecraft/icons/xiajie.webp",
      hall: "/theme/minecraft/icons/xiajie.webp",
      tile: "/theme/minecraft/tiles/xiajie.png",
    },
    {
      homeX: 2,
      homeY: 32,
      name: "末地",
      shortName: "末",
      color: 0x000000,
      joinCommand: ["黄"],
      icon: "/theme/minecraft/icons/modi.webp",
      hall: "/theme/minecraft/icons/modi.webp",
      tile: "/theme/minecraft/tiles/modi.png",
    },
    {
      homeX: 32,
      homeY: 32,
      name: "古代城",
      shortName: "古",
      color: 0xffffff,
      joinCommand: ["绿", "古代"],
      icon: "/theme/minecraft/icons/gudai.gif",
      hall: "/theme/minecraft/icons/gudai.gif",
      tile: "/theme/minecraft/tiles/gudai.png",
    },
  ],
  gameName: "我的世界",
  styleTheme: {
    backgroundColor: 0xc6c6c6,
    textColor: 0x000000,
    blockColor: 0xc6c6c6,
  },
};

export default minecraft;
