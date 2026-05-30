import { ConfigState } from "../../store/configSlice";
import defaultTheme from "./default";
import fourKingDom from "./fourKingDom";
import fiveColor from "./fiveColor";
import warOfFiveDynasties from "./warOfFiveDynasties";
import threeKingDom from "./threeKingDom";
import jiangHu from "./jiangHu";
import redAlert from "./redAlert";
import minecraft from "./minecraft";
import war3 from "./war3";
import sevenKingDom7 from "./sevenKingDom7";
import worldWar2 from "./worldWar2";

const themes: {
  [key: string]: Partial<ConfigState>;
} = {
  default: defaultTheme,
  fourKingDom,
  fiveColor,
  warOfFiveDynasties,
  threeKingDom,
  jiangHu,
  redAlert,
  minecraft,
  war3,
  sevenKingDom7,
  worldWar2,
};

export function getThemeConfig(theme: string) {
  return themes[theme] ? themes[theme] : themes.default;
}

export function colorToString(color: number, defaultColor: string = "#ffffff") {
  if (color !== undefined) {
    return "#" + color.toString(16).padStart(6, "0");
  }
  return defaultColor;
}
