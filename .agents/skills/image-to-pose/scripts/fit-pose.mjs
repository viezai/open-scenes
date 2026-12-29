// Fit a hand-labelled still to the project's existing hero chains, without changing the catalog.
import { readFileSync } from "node:fs";
import { z } from "zod";
import {
  distance,
  point,
  angle,
  add,
  polar,
} from "../../../../src/core/math.ts";
import { solveLimb } from "../../../../src/rig/solver.ts";
import { characters } from "../../../../src/heroes/factory/generated.ts";
import { play } from "../../../../src/heroes/factory/spec.ts";

const xy = z.tuple([z.number(), z.number()]).transform(([x, y]) => point(x, y));
const side = z.strictObject({
  wrist: xy,
  ankle: xy,
  elbow: xy.optional(),
  knee: xy.optional(),
  footDegrees: z.number().optional(),
});
const input = z.strictObject({
  id: z.string(),
  hip: xy,
  shoulder: xy,
  near: side,
  far: side,
  head: xy.optional(),
  action: z.enum(["Idle", "Run", "Jump", "Attack", "Showcase"]).default("Idle"),
  frame: z.int().min(0).max(359).default(0),
});

function fit(data) {
  const preset = characters.find((c) => c.id === data.id);
  if (!preset)
    throw new Error(
      "Unknown ID. Available: " + characters.map((c) => c.id).join(", "),
    );
  const ref = play(preset, data.action, data.frame / 30).rig;
  const length = distance(data.hip, data.shoulder);
  if (length < 1)
    throw new Error("Hip and shoulder must be distinct torso midpoints.");
  const scale = distance(ref.hip, ref.shoulder) / length;
  const shift = (p, origin) => point(p.x - origin.x, p.y - origin.y);
  const project = (p) => {
    const d = shift(p, data.hip);
    return add(ref.hip, point(d.x * scale, d.y * scale));
  };
  const spine = angle(data.hip, data.shoulder);
  const shoulder = project(data.shoulder);
  const neck = add(ref.hip, polar(spine, distance(ref.hip, ref.neck)));
  const head = data.head
    ? project(data.head)
    : add(neck, shift(ref.head, ref.neck));
  const report = {};
  function limb(which, part, base, tip, joint, preferred) {
    const chain = ref[which][part];
    const target = project(tip);
    const lengths = {
      upper: distance(chain.base, chain.joint),
      lower: distance(chain.tip, chain.joint),
    };
    const options = [preferred, -preferred].map((bend) => ({
      bend,
      chain: solveLimb(base, target, { ...lengths, bend }),
    }));
    if (joint) {
      const marker = project(joint);
      options.sort(
        (a, b) =>
          distance(a.chain.joint, marker) - distance(b.chain.joint, marker),
      );
    }
    const best = options[0];
    report[which + part] = {
      targetOffset: shift(target, base),
      bend: best.bend,
      tipErrorPx: distance(best.chain.tip, target) / scale,
      jointErrorPx: joint
        ? distance(best.chain.joint, project(joint)) / scale
        : undefined,
    };
    return best.chain;
  }
  const fitSide = (which) => {
    const marks = data[which];
    const socket = add(shoulder, shift(ref[which].arm.base, ref.shoulder));
    return {
      arm: limb(which, "arm", socket, marks.wrist, marks.elbow, 1),
      leg: limb(which, "leg", ref[which].leg.base, marks.ankle, marks.knee, -1),
      roll:
        marks.footDegrees === undefined
          ? ref[which].roll
          : (marks.footDegrees * Math.PI) / 180,
    };
  };
  const rig = {
    ...ref,
    shoulder,
    neck,
    head,
    lean: Math.atan2(shoulder.x - ref.hip.x, ref.hip.y - shoulder.y),
    near: fitSide("near"),
    far: fitSide("far"),
  };
  return {
    id: data.id,
    action: data.action,
    frame: data.frame,
    scale,
    rig,
    report,
  };
}
try {
  const raw = readFileSync(process.argv[2] ?? 0, "utf8").replace(/^\uFEFF/, "");
  const result = fit(input.parse(JSON.parse(raw)));
  console.log(
    JSON.stringify(
      result,
      (_, v) => (typeof v === "number" ? Number(v.toFixed(6)) : v),
      2,
    ),
  );
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
