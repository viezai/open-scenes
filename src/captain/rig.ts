import {
  add,
  angle,
  blend,
  distance,
  mix,
  point,
  polar,
  smooth,
  tau,
  mod,
  type Point,
} from "../core/math.ts";
import type { Pen } from "../core/ink.ts";
import { perform } from "../heroes/motion.ts";
import { solveLimb, type Chain } from "../rig/solver.ts";
import { z } from "zod";
export const captainSettings = z.object({
  action: z.enum(["Salute", "Guard", "Run", "Jump", "Attack"]),
  framing: z.enum(["Full", "Portrait", "Face"]),
  background: z.enum(["Studio", "Transparent"]),
  showBones: z.boolean(),
  grain: z.number().min(0).max(1).step(0.01),
});
export type Settings = z.infer<typeof captainSettings>;
function chain(
  x: number,
  y: number,
  jx: number,
  jy: number,
  tx: number,
  ty: number,
): Chain {
  return { base: point(x, y), joint: point(jx, jy), tip: point(tx, ty) };
}
// Positions in the supplied drawing. Screen-left is the shield side.
export const bind = {
  left: chain(510, 1350, 335, 1752, 185, 2180),
  right: chain(735, 1350, 875, 1720, 990, 2110),
  shield: chain(454, 703, 340, 593, 341, 421),
  fist: chain(745, 819, 790, 1057, 959, 1212),
  hip: point(630, 1300),
  head: point(634, 536),
};
export function rigAt(seconds: number, action: Settings["action"]) {
  const raised = action === "Salute";
  // Share the stride and attack timing, but solve on the adult proportions.
  const motion = perform(
    "Vanguard",
    raised || action === "Guard" ? "Idle" : action,
    mod(seconds, 6),
  );
  const { time, run, air, lift, compress, charge, hit, phase, flash } = motion;
  const wind = Math.sin((time * tau) / 3),
    step = Math.cos(phase * tau);
  const lean =
    0.014 * wind +
    run * 0.28 +
    compress * 0.21 +
    air * 0.09 +
    hit * 0.19 -
    0.12 * charge;
  const y =
    -lift * 4.1 +
    compress * 116 +
    run * (126 + 33 * Math.sin(phase * 2 * tau)) +
    hit * 85 +
    charge * 57;
  const hip = point(630 + hit * 79 - charge * 38, 1300 + y);
  const torso = (q: Point) =>
    add(
      hip,
      polar(
        angle(bind.hip, q) + lean,
        distance(bind.hip, q) * (1 + 0.009 * wind),
      ),
    );
  const head = torso(bind.head);
  const leg = (left: boolean) => {
    const ref = left ? bind.left : bind.right;
    const src = left ? motion.rig.near : motion.rig.far;
    if (!run && !air && !compress && !hit && !charge && !lift) return ref;
    const base = add(hip, point((left ? -120 : 105) * (1 - 0.64 * run), 50));
    const a = distance(ref.base, ref.joint),
      b = distance(ref.joint, ref.tip);
    const running = point(
      630 + src.leg.tip.x * 4.52,
      ref.tip.y + (src.leg.tip.y + 21) * 3.12,
    );
    const jump = add(hip, left ? point(-360, 526) : point(483, 333));
    const target = blend(blend(ref.tip, running, run), jump, air);
    return solveLimb(
      base,
      add(target, point(left ? 0 : hit * 184, -lift * (1 - air))),
      { upper: a, lower: b, bend: left && !run ? 1 : -1 },
    );
  };
  const fistBase = torso(bind.fist.base);
  const hand = add(
    fistBase,
    point(
      214 - 185 * hit - 90 * charge + run * (-208 + 247 * step) + air * 83,
      393 - 140 * hit - 154 * charge - 188 * run * step - 310 * air,
    ),
  );
  const fist = raised
    ? {
        base: fistBase,
        joint: torso(bind.fist.joint),
        tip: torso(bind.fist.tip),
      }
    : solveLimb(fistBase, hand, { upper: 254, lower: 243, bend: 1 });
  const base = torso(bind.shield.base);
  const shield = raised
    ? {
        base,
        joint: add(torso(bind.shield.joint), point(-5 * wind, -9 * wind)),
        tip: add(torso(bind.shield.tip), point(-12 * wind, -20 * wind)),
      }
    : solveLimb(
        base,
        add(
          base,
          point(
            -104 + hit * 541 - charge * 19 + run * (-59 - 78 * step) - air * 41,
            411 - hit * 227 - 72 * run - 76 * air - 51 * charge,
          ),
        ),
        { upper: 269, lower: 251, bend: 1 },
      );
  const disc = raised
    ? add(shield.tip, point(175, -163 - 12 * wind))
    : add(shield.tip, point(18, 0));
  const tilt = raised
    ? -0.386 + 0.043 * wind
    : -0.11 - 0.15 * run - 0.18 * charge + 0.21 * hit;
  const blink = smooth(0.079, 0, Math.abs(mod(time + 0.35, 3) - 1.67));
  return {
    raised,
    hip,
    head,
    lean,
    wind,
    shield,
    fist,
    left: leg(true),
    right: leg(false),
    disc,
    tilt,
    blink,
    flash,
    hit,
    run,
    air,
    lift,
    phase,
    moving: !raised && action !== "Guard",
    leftRoll: mix(motion.rig.near.roll * run, 1, air),
    rightRoll: mix(motion.rig.far.roll * run, 0.55, air),
  };
}
export type Rig = ReturnType<typeof rigAt>;
export function mount(
  c: Pen,
  at: Point,
  ref: Point,
  rotation: number,
  draw: () => void,
) {
  c.save();
  c.translate(at.x, at.y);
  c.rotate(rotation);
  c.translate(-ref.x, -ref.y);
  draw();
  c.restore();
}
export function bone(
  c: Pen,
  rest: Chain,
  current: Chain,
  upper: boolean,
  draw: () => void,
) {
  const [a, b] = upper ? [rest.base, rest.joint] : [rest.joint, rest.tip];
  const [x, y] = upper
    ? [current.base, current.joint]
    : [current.joint, current.tip];
  c.save();
  c.translate(x.x, x.y);
  c.rotate(angle(x, y));
  c.scale(distance(x, y) / distance(a, b), 1);
  c.rotate(-angle(a, b));
  c.translate(-a.x, -a.y);
  draw();
  c.restore();
}
