import {
  add,
  blend,
  clamp,
  mix,
  mod,
  point,
  smooth,
  tau,
  type Point,
} from "../core/math.ts";
import type { Dimensions, Pose, SideTarget } from "../rig/builder.ts";

export const track = {
  duration: 8,
  speed: 800,
  ground: 605,
  takeoff: 3.1425,
  landing: 4.8125,
  x: 548,
};
export const sole = 32;
export type Action = "Chase" | "Run" | "Pose";
type PoseOffsets = Record<
  "nearWrist" | "farWrist" | "nearAnkle" | "farAnkle",
  Point
>;
export type Controls = Dimensions & {
  action: Action;
  lean: number;
  stride: number;
  jumpHeight: number;
  offsets?: PoseOffsets;
};

// Each row holds stride phase, heel X, clearance, shoe rotation.
// During stance the support foot travels at exactly the camera speed.
const keys = [
  [0, 32, 0, 0],
  [0.16, -32, 0, 0],
  [0.32, -151, 88, 1.04],
  [0.49, -106, 109, 1.28],
  [0.68, 18, 60, 0.65],
  [0.84, 139, 66, -0.32],
  [1, 32, 0, 0],
];
function foot(p: number) {
  const i = keys.findIndex((k) => k[0] > p);
  const [a, x, y, r] = keys[i - 1],
    [b, X, Y, R] = keys[i];
  const u = i === 1 ? p / b : smooth(a, b, p);
  return [mix(x, X, u), mix(y, Y, u), mix(r, R, u)];
}
export function sampleMotion(seconds: number, controls: Controls) {
  const { action, armScale, legScale, jumpHeight } = controls;
  const time = action === "Pose" ? 0 : mod(seconds, track.duration);
  const { ground, landing, takeoff } = track;
  const chase = action === "Chase";
  const jump = chase ? clamp((time - takeoff) / (landing - takeoff)) : 0;
  const arc = 4 * jump * (1 - jump);
  const lift = arc * jumpHeight;
  const air = smooth(0, 0.15, jump) * smooth(1, 0.86, jump);
  const crouch = chase
    ? smooth(takeoff - 0.22, takeoff - 0.09, time) *
        smooth(takeoff, takeoff - 0.09, time) +
      smooth(landing, landing + 0.07, time) *
        smooth(landing + 0.24, landing + 0.07, time)
    : 0;
  // Hold the takeoff and landing stride while blending into and out of the leap.
  const gaitTime =
    jump > 0 && jump < 1 ? mix(takeoff, landing, smooth(0.2, 0.8, jump)) : time;
  const phase = action === "Pose" ? controls.stride : gaitTime * 2 + 0.875;
  const bounce = 0.5 - 0.5 * Math.cos((phase - 0.08) * tau * 2);
  const height = (131 + 26 * bounce - 32 * crouch) * legScale;
  const hip = point(
    track.x,
    ground - sole - mix(height, 144 * legScale, air) - lift,
  );
  const lean =
    (controls.lean * Math.PI) / 180 +
    crouch * 0.21 +
    air * (0.29 - 0.27 * jump);
  function target(near: boolean): SideTarget {
    const p = mod(phase + (near ? 0 : 0.5), 1);
    const [x, up, r] = foot(p);
    const swing = Math.cos((p - 0.34) * tau);
    const ankle = point(
      x * mix(1, legScale, smooth(0, 62, up)),
      height - up * legScale * (1 - 0.46 * crouch),
    );
    const hand = point(
      (15 + 127 * swing) * armScale,
      (42 - 54 * swing + 45 * (1 - swing * swing)) * armScale,
    );
    if (action === "Pose" && controls.offsets) {
      const { nearWrist, farWrist, nearAnkle, farAnkle } = controls.offsets;
      return {
        wrist: add(hand, near ? nearWrist : farWrist),
        ankle: add(ankle, near ? nearAnkle : farAnkle),
        footAngle: r,
      };
    }
    const jumpFoot = near
      ? point(148 - 70 * jump, 25 + 85 * jump)
      : point(-162, 12 + 47 * jump);
    const jumpHand = near ? point(-135, 29) : point(146, -27 + 55 * jump);
    // Arc around the shoulder instead of cutting through it on a direction change.
    const reach = blend(
      hand,
      point(jumpHand.x * armScale, jumpHand.y * armScale),
      air,
    );
    return {
      ankle: blend(
        ankle,
        point(jumpFoot.x * legScale, jumpFoot.y * legScale),
        air,
      ),
      wrist: point(reach.x, reach.y + air * (1 - air) * 196 * armScale),
      footAngle: mix(r, near ? -0.31 + jump * 0.4 : 1.18, air),
    };
  }
  const pose: Pose = {
    hip,
    lean,
    nod:
      0.04 * Math.cos(phase * tau * 2) +
      0.17 * crouch +
      0.34 * air * (jump - 0.5),
    near: target(true),
    far: target(false),
  };
  const headTop =
    hip.y - 137 * Math.cos(lean) - (56 + 158) * controls.headScale;
  const cameraY = Math.max(lift * 0.7 + 5 * crouch, 20 - headTop);
  return {
    pose,
    time,
    phase,
    lift,
    air,
    crouch,
    scroll: time * track.speed,
    cameraY,
  };
}
export type Motion = ReturnType<typeof sampleMotion>;
