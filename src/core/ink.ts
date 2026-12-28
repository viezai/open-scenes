import { tau, type Point } from "./math.ts";
export const ink = "#171629",
  paper = "#fff5d9";
export type Pen = CanvasRenderingContext2D;
export type VectorPen = {
  shape(d: string, fill: string | null, width: number, line: string): void;
  group(p: Point, angle: number, scale: number, draw: () => void): void;
};
export type Brush = Pen | VectorPen;
export function path(
  c: Brush,
  d: string,
  fill: string | null = null,
  width = 0,
  line = ink,
) {
  if ("shape" in c) return c.shape(d, fill, width, line);
  const p = new Path2D(d);
  if (fill) {
    c.fillStyle = fill;
    c.fill(p);
  }
  if (width) {
    c.strokeStyle = line;
    c.lineWidth = width;
    c.stroke(p);
  }
}
export function oval(
  c: Brush,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
  width = 0,
  stroke = ink,
) {
  if ("shape" in c)
    return c.shape(
      `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`,
      color,
      width,
      stroke,
    );
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, tau);
  c.fillStyle = color;
  c.fill();
  if (width) {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    c.stroke();
  }
}
export function box(
  c: Pen,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
export function trace(c: Brush, points: Point[], color: string, width: number) {
  if ("shape" in c)
    return c.shape(
      points.map(({ x, y }, i) => (i ? "L" : "M") + x + " " + y).join(""),
      null,
      width,
      color,
    );
  c.beginPath();
  points.forEach(({ x, y }, i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
export function local(
  c: Brush,
  p: Point,
  angle: number,
  draw: () => void,
  scale = 1,
) {
  if ("group" in c) return c.group(p, angle, scale, draw);
  c.save();
  c.translate(p.x, p.y);
  c.rotate(angle);
  c.scale(scale, scale);
  draw();
  c.restore();
}
