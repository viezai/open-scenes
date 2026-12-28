import { z } from "zod";
import {
  add,
  blend,
  mix,
  mod,
  point,
  polar,
  smooth,
  tau,
} from "../core/math.ts";
import { solveLimb } from "../rig/solver.ts";
import { actions, perform, type Action } from "../heroes/motion.ts";

export const profileSettings = z.object({
  action: z.enum(actions),
  background: z.enum(["Skyline", "Studio", "Transparent"]),
  showBones: z.boolean(),
  grain: z.number().min(0).max(1).step(0.01),
});
export type ProfileSettings = z.infer<typeof profileSettings>;
export const profileStride = 510;
const sole = 32;
export function profileAt(seconds: number, action: Action) {
  const m = perform("Vanguard", action, seconds);
  const { phase, time, run, air, charge, hit, compress } = m;
  const breath = Math.sin(time * tau * 0.5);
  const lean =
    0.04 +
    0.01 * breath +
    0.39 * run +
    0.22 * air +
    0.32 * compress -
    0.15 * charge +
    0.33 * hit;
  const lift = m.lift * 1.49;
  const gait = 0.5 - 0.5 * Math.cos((phase - 0.125) * tau * 2);
  const height =
    mix(231 + breath * 1.8, 173 + gait * 29, run) -
    compress * 67 -
    31 * charge -
    42 * hit;
  const hip = point(hit * 57 - charge * 32, -height - sole - lift);
  const up = lean - Math.PI / 2;
  const shoulder = add(hip, polar(up, 156));
  const neck = add(hip, polar(up, 190));
  const head = add(neck, point(16 + run * 10, -33));
  const leg = (near: boolean) => {
    const side = near ? m.rig.near : m.rig.far;
    const sign = near ? -1 : 1;
    const base = add(hip, point(sign * 9, 0));
    const planted = point(
      sign * (near ? 107 : 94) + (near ? 0 : hit * 108),
      -sole,
    );
    // Pass the heel below the pelvis on recovery to keep the IK knee on a smooth arc.
    const phaseInStep = mod(phase + (near ? 0 : 0.5), 1);
    const recovery =
      smooth(0.39, 0.54, phaseInStep) * smooth(0.78, 0.64, phaseInStep);
    const raw = point(
      (side.leg.tip.x * profileStride) / 384,
      (side.leg.tip.y + 21) * 1.27 - sole,
    );
    const step = blend(
      raw,
      point(765 * (phaseInStep - 0.673), -129 + 130 * (phaseInStep - 0.61)),
      recovery,
    );
    const ground = blend(planted, step, run);
    const flight = add(hip, near ? point(-166, 93) : point(160, 89));
    const target = blend(add(ground, point(0, -lift)), flight, air);
    const roll = mix(side.roll * run, near ? 1.07 : 0.45, air);
    return {
      ...solveLimb(base, target, { upper: 134, lower: 128, bend: -1 }),
      roll,
    };
  };
  const arm = (near: boolean) => {
    const base = add(shoulder, point(near ? -15 : 16, near ? 1 : -4));
    const swing = Math.cos(tau * (phase - 0.39));
    const rest = near ? point(-24, 155) : point(111, 99);
    const pump = near
      ? point(20 + 137 * swing, 55 - 54 * swing + 75 * (1 - swing ** 2))
      : point(117 - 25 * swing, 61 + 27 * swing);
    const leap = near ? point(-142, 54) : point(142, 21);
    const pull = near ? point(-119, 96) : point(65, 85);
    const strike = near ? point(-153, 56) : point(188, -2);
    const reach = blend(
      blend(blend(blend(rest, pump, run), leap, air), pull, charge),
      strike,
      hit,
    );
    return solveLimb(base, add(base, reach), { upper: 97, lower: 93, bend: 1 });
  };
  const fist = arm(true),
    guard = arm(false);
  const disc = add(guard.tip, point(39 + 9 * hit, -13));
  const loopDistance = Math.round((m.cycles * profileStride) / 200) * 200;
  const scroll =
    m.travel * profileStride +
    (loopDistance - m.cycles * profileStride) * smooth(0, 0.5, m.travel);
  return {
    ...m,
    scroll,
    loopDistance,
    hip,
    lean,
    lift,
    shoulder,
    neck,
    head,
    fist,
    guard,
    disc,
    near: leg(true),
    far: leg(false),
    tilt: 0.12 + run * 0.29 + air * 0.23 - 0.19 * hit,
    blink: smooth(0.07, 0, Math.abs(mod(time, 3) - 0.92)),
    nod:
      0.018 * breath + 0.08 * run - 0.14 * air + 0.15 * compress + 0.09 * hit,
  };
}
export type Profile = ReturnType<typeof profileAt>;
