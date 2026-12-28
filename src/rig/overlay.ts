import { ink, paper, trace, oval, type Brush } from "../core/ink.ts";
import type { Skeleton } from "./builder.ts";

export function drawBones(c: Brush, rig: Skeleton) {
  const { near, far, hip, shoulder, neck, head } = rig;
  const chains = [
    [hip, shoulder, neck, head],
    ...[far, near].flatMap((side) =>
      [side.arm, side.leg].map(({ base, joint, tip }, i) => [
        i ? hip : shoulder,
        base,
        joint,
        tip,
      ]),
    ),
  ];
  chains.forEach((points, i) => {
    const color = i === 0 ? "#ffdf45" : i <= 2 ? "#ff6882" : "#30f2d4";
    trace(c, points, ink, 8);
    trace(c, points, color, 4);
    for (const { x, y } of points) {
      oval(c, x, y, 7, 7, color, 2);
      oval(c, x, y, 3, 3, paper);
    }
  });
}
