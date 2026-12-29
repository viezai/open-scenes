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
  clamp,
} from "../core/math.ts";
import { solveLimb } from "../rig/solver.ts";
import type { Skeleton } from "../rig/builder.ts";

export const roster = ["Vanguard", "Tempest", "Sovereign"] as const;
export const actions = ["Showcase", "Idle", "Run", "Jump", "Attack"] as const;
export const castSettings = z.object({
  view: z.enum(["Trio", ...roster]),
  action: z.enum(actions),
  expression: z.enum(["Auto", "Focus", "Fury", "Calm"]),
  showBones: z.boolean(),
  effects: z.boolean(),
  titles: z.boolean(),
  background: z.enum(["Arena", "Transparent"]),
  print: z.number().min(0).max(1).step(0.01),
});
export type CastSettings = z.infer<typeof castSettings>;
export type Hero = (typeof roster)[number];
export type Action = (typeof actions)[number];
const profiles = {
  Vanguard: {
    pace: 20,
    height: 105,
    stance: 78,
    shoulder: 51,
    lean: 0.49,
    hang: 0.74,
  },
  Tempest: {
    pace: 24,
    height: 152,
    stance: 63,
    shoulder: 40,
    lean: 0.36,
    hang: 0.96,
  },
  Sovereign: {
    pace: 18,
    height: 135,
    stance: 49,
    shoulder: 46,
    lean: 0.23,
    hang: 1.22,
  },
};

// Foot travel is linear in stance. During flight the heel folds before the knee drives forward.
function stride(p: number) {
  const keys = [
    [0, 48, 0, 0],
    [0.25, -48, 0, 0],
    [0.4, -132, 65, 1.14],
    [0.54, -98, 121, 1.4],
    [0.73, 32, 84, 0.65],
    [0.87, 123, 51, -0.27],
    [1, 48, 0, 0],
  ];
  const i = keys.findIndex((k) => k[0] > p);
  const a = keys[i - 1],
    b = keys[i];
  const r = i === 1 ? p * 4 : smooth(a[0], b[0], p);
  return a.slice(1).map((v, j) => mix(v, b[j + 1], r));
}

export type MotionProfile = (typeof profiles)[Hero];
export function perform(
  hero: Hero,
  action: Action,
  seconds: number,
  overrides?: Partial<MotionProfile> & { idleHeight?: number },
) {
  const v = hero === "Vanguard",
    t = hero === "Tempest",
    s = hero === "Sovereign";
  const spec = overrides ? { ...profiles[hero], ...overrides } : profiles[hero];
  const time = mod(seconds, 12),
    beat = time * tau;
  const demo = action === "Showcase";
  const run =
    action === "Run"
      ? 1
      : demo
        ? smooth(1.1, 1.6, time) * smooth(4.53, 3.97, time)
        : 0;
  const phase = (time * spec.pace) / 12;
  // Freeze the scenery during anticipation and attacks.
  const cycles = spec.pace * (demo ? 3.43 / 12 : 1);
  const travel =
    action === "Run" ? phase : demo ? clamp((time - 1.1) / 3.43) * cycles : 0;
  const breath = Math.sin(beat * 0.5);
  const localJump =
    action === "Jump" ? mod(time, 3) - 0.84 : demo ? time - 4.42 : -2;
  const u = clamp(localJump / spec.hang);
  const arc = 4 * u * (1 - u);
  const lift = spec.height * (s ? 1 - (1 - arc) ** 2 : arc);
  const air = smooth(0, 0.23, u) * smooth(1, 0.75, u);
  const land = localJump - spec.hang;
  const jumpCamera = smooth(-0.48, -0.06, localJump) * smooth(0.58, 0.08, land);
  const compress =
    smooth(-0.36, -0.12, localJump) * smooth(0, -0.12, localJump) +
    smooth(-0.02, 0.1, land) * smooth(0.42, 0.1, land);
  const attack =
    action === "Attack" ? mod(time, 3) : demo && time >= 6 ? mod(time, 3) : -1;
  // Anticipation, rapid extension, impact hold, recovery.
  const charge =
    smooth(s ? 0.04 : v ? 0.27 : 0.12, v ? 0.81 : 0.73, attack) *
    smooth(1.01, v ? 0.81 : 0.76, attack);
  const hit =
    smooth(v ? 0.81 : s ? 0.64 : 0.76, 1.02, attack) *
    smooth(s ? 2.22 : v ? 1.72 : 1.93, s ? 1.58 : v ? 1.15 : 1.22, attack);
  const impact = attack - 1;
  const flash = smooth(-0.08, 0, impact) * smooth(0.39, 0.06, impact);
  const drive = hit * (v ? 48 : t ? 36 : 17) - charge * (s ? 8 : 22);
  const lean =
    mix(v ? 0.11 : t ? 0.04 : -0.05, spec.lean, run) +
    compress * 0.32 +
    air * (0.15 + 0.16 * u) +
    hit * (s ? 0.13 : 0.27) -
    charge * 0.19;
  const gait = (1 - Math.cos((phase - 0.125) * tau * 2)) * 0.5;
  const height =
    mix(
      (overrides?.idleHeight ?? (v ? 172 : t ? 177 : 182)) + breath * 2.4,
      132 + gait * 24,
      run,
    ) -
    compress * 44 -
    (v ? 22 : t ? 17 : 9) * hit -
    12 * charge;
  const hip = point(drive, -21 - height - lift);
  const up = lean - Math.PI / 2;
  const shoulder = add(hip, polar(up, 108));
  const neck = add(hip, polar(up, 134));
  const head = add(neck, point(6 + run * 10, -34));
  const side = (near: boolean) => {
    const sign = near ? -1 : 1;
    const p = mod(phase + (near ? 0 : 0.5), 1);
    const [x, y, roll] = stride(p);
    const root = add(hip, point(sign * mix(22, 10, run), 0));
    const planted = point(
      sign * spec.stance + (!near ? hit * (v ? 63 : 45) : 0),
      -21,
    );
    const drop = Math.abs(u - 0.5);
    const leap = s
      ? near
        ? point(-52 + u * 22, 136 + drop * 40)
        : point(70, 73 + drop * 108)
      : t
        ? near
          ? point(-141 + u * 32, 15 + drop * 137)
          : point(144 - u * 28, 38 + drop * 154)
        : near
          ? point(-115 + u * 50, 33 + drop * 117)
          : point(123 - u * 25, 44 + drop * 136);
    const foot = blend(
      blend(planted, add(hip, point(x, height - y)), run),
      add(hip, leap),
      air,
    );
    const leg = solveLimb(root, foot, { upper: 96, lower: 94, bend: -1 });
    const socket = add(
      shoulder,
      point(sign * mix(spec.shoulder, 22, run), sign * 4),
    );
    const swing = Math.cos(tau * (p - 0.39));
    const pump = point(
      5 + 101 * swing,
      31 - 41 * swing + 62 * (1 - swing * swing),
    );
    const rest = near
      ? v
        ? point(-37, 106)
        : t
          ? point(-59, 95)
          : point(-54, 103)
      : v
        ? point(48, 78)
        : t
          ? point(61, 81)
          : point(94, 7);
    const running =
      !near && s
        ? point(65 + 30 * swing, 38 - 37 * swing)
        : !near && v
          ? point(70 + 20 * swing, 48 - 30 * swing)
          : near && t
            ? point(-78 + 32 * swing, 67 - 22 * swing)
            : pump;
    const jumping = near
      ? t
        ? point(-47, -68)
        : point(-102, 52)
      : v
        ? point(86, -42)
        : point(74, -80 + u * 97);
    const windup = near
      ? t
        ? point(-46, -91)
        : point(-84, 45)
      : s
        ? point(55, -75)
        : point(10, 74);
    const strike = near
      ? t
        ? point(114, 43)
        : point(-87, 57)
      : t
        ? point(27, 94)
        : point(125, s ? -17 : 6);
    let hand = blend(rest, running, run);
    hand = blend(hand, jumping, air);
    hand = blend(hand, windup, charge);
    hand = blend(hand, strike, hit);
    // Take the blade over the head instead of pulling it through the shoulder.
    if (t && near && attack >= 0.76 && attack < 1.22) {
      const from = Math.atan2(windup.y, windup.x),
        to = Math.atan2(strike.y, strike.x);
      hand = polar(
        mix(from, to, hit),
        mix(
          Math.hypot(windup.x, windup.y),
          Math.hypot(strike.x, strike.y),
          hit,
        ),
      );
    }
    const arm = solveLimb(socket, add(socket, hand), {
      upper: 65,
      lower: 62,
      bend: 1,
    });
    return { arm, leg, roll: mix(roll * run, near ? 1.16 : 0.55, air) };
  };
  const rig: Skeleton = {
    hip,
    shoulder,
    neck,
    head,
    lean,
    nod:
      0.035 * breath +
      0.17 * compress +
      0.07 * hit -
      0.16 * charge +
      0.06 * run,
    headScale: 1,
    near: side(true),
    far: side(false),
  };
  return {
    hero,
    rig,
    time,
    beat,
    run,
    lift,
    air,
    compress,
    charge,
    hit,
    impact,
    flash,
    land,
    jumpCamera,
    phase,
    travel,
    cycles,
    attack,
    stage:
      attack >= 0 && attack < 2.25
        ? "Attack"
        : localJump >= -0.36 && land < 0.42
          ? "Jump"
          : run > 0.1
            ? "Run"
            : "Idle",
  };
}
export type Performance = ReturnType<typeof perform>;
