export type Point = Readonly<{ x: number; y: number }>;
export const point = (x: number, y: number): Point => ({ x, y });
export const add = (a: Point, b: Point) => point(a.x + b.x, a.y + b.y);
export const polar = (angle: number, length: number) =>
  point(Math.cos(angle) * length, Math.sin(angle) * length);
export const angle = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x);
export const distance = (a: Point, b: Point) =>
  Math.hypot(b.y - a.y, b.x - a.x);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const blend = (a: Point, b: Point, u: number) =>
  point(mix(a.x, b.x, u), mix(a.y, b.y, u));
export const clamp = (n: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, n));
export const smooth = (a: number, b: number, n: number) => {
  const u = clamp((n - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export const mod = (x: number, period: number) =>
  ((x % period) + period) % period;
export const tau = 2 * Math.PI;
