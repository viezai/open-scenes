import {
  add,
  angle,
  clamp,
  distance,
  polar,
  type Point,
} from "../core/math.ts";

export type Chain = Readonly<{ base: Point; joint: Point; tip: Point }>;
export type Limb = Readonly<{ upper: number; lower: number; bend: 1 | -1 }>;

// The projected target remains reachable even if a control crosses the root.
export function solveLimb(
  base: Point,
  target: Point,
  { upper: a, lower: b, bend }: Limb,
): Chain {
  if (![a, b].every((n) => Number.isFinite(n) && n > 0))
    throw new RangeError("Bone lengths must be positive");
  const d = clamp(distance(base, target), Math.abs(a - b), a + b);
  const heading = angle(base, target);
  const offset =
    d === 0
      ? Math.PI / 2
      : Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  return {
    base,
    joint: add(base, polar(heading + bend * offset, a)),
    tip: add(base, polar(heading, d)),
  };
}
