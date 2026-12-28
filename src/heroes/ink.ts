import { path, type Pen } from "../core/ink.ts";
export const black = "#0b091c",
  white = "#fff9dc",
  gold = "#ffc355",
  bronze = "#a55736";
export const colors = {
  Vanguard: {
    base: "#2255ad",
    shade: "#172950",
    light: "#75c4fc",
    trim: "#fc6327",
    power: "#53f8fa",
    sky: "#fe6735",
    haze: "#ffdf80",
  },
  Tempest: {
    base: "#7745bf",
    shade: "#351e65",
    light: "#e69aff",
    trim: "#ffbb45",
    power: "#71fbff",
    sky: "#9851ef",
    haze: "#ffb6f2",
  },
  Sovereign: {
    base: "#127764",
    shade: "#0b3f45",
    light: "#39d597",
    trim: "#ffc954",
    power: "#b7ff50",
    sky: "#0aab95",
    haze: "#d6ff78",
  },
};
export const inkPen =
  (c: Pen) =>
  (d: string, fill = black, width = 0, line = black) =>
    path(c, d, fill, width, line);
