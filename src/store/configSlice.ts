import { createSlice } from "@reduxjs/toolkit";
import GameTime from "../Components/GameTime";
import roomConfig from "../config";
import { storage } from "../utils/storage";

export interface FarmConfig {
  rate: number;
  name: string;
  speed: number;
  scale: number;
  delay: number;
  face: string;
  startAt?: number;
  loop?: boolean;
}

export interface LevelType {
  level: string;
  rate: number;
  goldRate: number;
}

export interface CardConfig {
  name: string;
  level: LevelType;
  speed: number;
  scale: number;
  face: string;
  team: string;
  // 是否唯一
  unique?: boolean;
  // 是否只有本队可以抽取
  onlyTeam?: boolean;
  // 氪佬是否无视队伍
  goldIgnoreTeam?: boolean;
  // 禁用抽取
  disableDraw?: boolean;
}

export interface TeamConfig {
  homeX: number;
  homeY: number;
  name: string;
  color: number;
  tile?: string;
  homeTile?: string;
  joinCommand: string[];
  icon?: string;
  hall?: string;
  shortName?: string;
  farms?: FarmConfig[];
}

export interface GiftConfig {
  [key: string]: any;
}

export interface ConfigState {
  gameName: string;
  teams: TeamConfig[];
  liveId: number;
  theme: string;
  styleTheme: any;
  gifts: GiftConfig;
  cards?: CardConfig[];
  endTime: number;
  // 粉丝牌概率加成
  fansCard: {
    enable: boolean;
    // 最低等级;
    level: number;
  };
  autoJoin: boolean;
  liveType: "bilibili" | "douyu";
}

const initialState: ConfigState = {
  gameName: "",
  teams: [],
  liveId: 1439885,
  theme: "default",
  styleTheme: {},
  gifts: {},
  endTime: 900,
  fansCard: {
    enable: false,
    level: 0,
  },
  autoJoin: false,
  liveType: "bilibili",
};

export const configSlice = createSlice({
  name: "live",
  initialState,
  reducers: {
    setLiveId: (state, action) => {
      const id = action.payload;
      state.liveId = id; // 始终设置直播间 ID
      const liveIdConfig = roomConfig.getLiveIdPaidConfig(id);
      if (liveIdConfig) {
        state.liveType = liveIdConfig.liveType ?? "bilibili";
      } else {
        state.liveType = "bilibili"; // 未配置的房间默认 bilibili
      }
    },
    setTheme: (state, action) => {
      const liveIdConfig = roomConfig.getLiveIdPaidConfig(state.liveId);
      let theme = action.payload;
      if (liveIdConfig) {
        theme = theme ?? liveIdConfig.defaultTheme;
        if (!roomConfig.checkLiveIdHasTheme(state.liveId, theme)) {
          theme = liveIdConfig.defaultTheme;
        }
      } else {
        theme = theme ?? "default"; // 未配置的房间默认主题
      }
      const themeConfig = roomConfig.getThemeConfig(theme);
      state.theme = theme;
      for (let key in themeConfig) {
        // @ts-ignore
        state[key] = themeConfig[key];
      }
      if (themeConfig.endTime) {
        GameTime.EndTime = themeConfig.endTime;
      }
    },
    applyLocalConfig(state) {
      const config = storage.load(state.liveId, state.theme) as Partial<ConfigState>;
      if (Object.keys(config).length > 0) {
        delete config.theme;
        delete config.liveId;

        for (let key in config) {
          // @ts-ignore
          state[key] = config[key];
        }
        if (config.endTime) {
          GameTime.EndTime = config.endTime;
        }
      }
    },
  },
});

export const { setLiveId, setTheme, applyLocalConfig } = configSlice.actions;

export default configSlice.reducer;
