import { add, polar, point, type Point } from "../core/math.ts";
import { solveLimb, type Limb } from "./solver.ts";

export type Dimensions = {
  legScale: number;
  armScale: number;
  headScale: number;
};
export type SideTarget = {
  wrist: Point;
  ankle: Point;
  footAngle: number;
  elbow?: 1 | -1;
  knee?: 1 | -1;
};
export type Pose = {
  hip: Point;
  lean: number;
  nod: number;
  near: SideTarget;
  far: SideTarget;
};

// Pose controls use local coordinates relative to the hip (feet) and shoulder (hands).
// Solved joint positions are always in world space, positive Y down.
export function buildRig(size: Dimensions) {
  const leg: Limb = {
    upper: 99 * size.legScale,
    lower: 96 * size.legScale,
    bend: -1,
  };
  const arm: Limb = {
    upper: 79 * size.armScale,
    lower: 74 * size.armScale,
    bend: 1,
  };
  const solve = (pose: Pose) => {
    const { hip, lean, nod } = pose;
    const spine = lean - Math.PI / 2;
    const shoulder = add(hip, polar(spine, 109));
    const neck = add(hip, polar(spine, 137));
    const head = add(neck, point(19, -56 * size.headScale));
    const side = (control: SideTarget, depth: number) => {
      const socket = add(shoulder, point(depth, 0));
      const ball = add(hip, point(depth * 0.45, 0));
      return {
        leg: solveLimb(ball, add(hip, control.ankle), {
          ...leg,
          bend: control.knee ?? leg.bend,
        }),
        arm: solveLimb(socket, add(socket, control.wrist), {
          ...arm,
          bend: control.elbow ?? arm.bend,
        }),
        roll: control.footAngle,
      };
    };
    return {
      hip,
      shoulder,
      neck,
      head,
      lean,
      nod,
      headScale: size.headScale,
      near: side(pose.near, -14),
      far: side(pose.far, 14),
    };
  };
  return { leg, arm, solve };
}
export type Skeleton = ReturnType<ReturnType<typeof buildRig>["solve"]>;
