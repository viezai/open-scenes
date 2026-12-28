import type { Pen } from "../core/ink.ts";
export const ink = "#080911",
  ice = "#fffef9",
  blue = "#395274",
  pearl = "#f6e8ee";
type Paint = string | CanvasGradient;
export function studio(c: Pen) {
  const p = (
    d: string,
    color: Paint | null = ink,
    width = 0,
    line: Paint = ink,
  ) => {
    const path = new Path2D(d);
    if (color) {
      c.fillStyle = color;
      c.fill(path);
    }
    if (width) {
      c.lineWidth = width;
      c.strokeStyle = line;
      c.stroke(path);
    }
  };
  const l = (d: string, width = 2, color: Paint = ink) =>
    p(d, null, width, color);
  const g = (
    x: number,
    y: number,
    u: number,
    v: number,
    ...colors: string[]
  ) => {
    const gradient = c.createLinearGradient(x, y, u, v);
    colors.forEach((color, i) =>
      gradient.addColorStop(i / (colors.length - 1), color),
    );
    return gradient;
  };
  const metal = (x: number, y: number, w: number) =>
    g(
      x,
      y,
      x + w,
      y - w * 0.18,
      ink,
      "#263955",
      "#597999",
      "#8ba5bd",
      "#456788",
    );
  const red = (x: number, y: number, w: number) =>
    g(
      x,
      y,
      x + w,
      y + w * 0.05,
      "#220e1a",
      "#97213c",
      "#e42c3d",
      "#fc5047",
      "#ac1c36",
    );
  const snow = (x: number, y: number, w: number) =>
    g(x, y, x + w, y - w * 0.07, "#777c9c", "#bdc1d9", "#fce7ed", "#fffaf5");
  const hatch = (
    area: string,
    x: number,
    y: number,
    w: number,
    h: number,
    slope = 0.7,
    spacing = 6,
    opacity = 0.77,
    color = ink,
  ) => {
    c.save();
    c.clip(new Path2D(area));
    c.globalAlpha *= opacity;
    c.fillStyle = color;
    c.beginPath();
    for (
      let i = -Math.abs(slope * h), n = 0;
      i < w + Math.abs(slope * h);
      i += spacing, n++
    ) {
      const dx = i + x;
      c.moveTo(dx, y);
      c.lineTo(dx + slope * h + Math.sin(n * 37) * 1.4, y + h);
      c.lineTo(dx + spacing * (0.25 + 0.17 * Math.sin(n * 4)), y + h * 0.39);
      c.closePath();
    }
    c.fill();
    c.restore();
  };
  return { p, l, g, metal, red, snow, hatch };
}
