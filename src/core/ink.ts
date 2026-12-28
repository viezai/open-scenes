import { tau, type Point } from "./math.ts";
export const ink = "#171629",
  paper = "#fff5d9";
export type Pen = CanvasRenderingContext2D;
export function path(
  c: Pen,
  d: string,
  fill: string | null = null,
  width = 0,
  line = ink,
) {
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
  c: Pen,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
  width = 0,
  stroke = ink,
) {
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
export function trace(c: Pen, points: Point[], color: string, width: number) {
  c.beginPath();
  points.forEach(({ x, y }, i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
export function local(
  c: Pen,
  p: Point,
  angle: number,
  draw: () => void,
  scale = 1,
) {
  c.save();
  c.translate(p.x, p.y);
  c.rotate(angle);
  c.scale(scale, scale);
  draw();
  c.restore();
}
