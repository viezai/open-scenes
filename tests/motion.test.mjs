import test from "node:test";
import assert from "node:assert/strict";
import { distance, point, mod } from "../src/core/math.ts";
import { solveLimb } from "../src/rig/solver.ts";
import { buildRig } from "../src/rig/builder.ts";
import { sampleMotion, track, sole } from "../src/motion/runner.ts";
import { wind } from "../src/environment/wind.ts";

const settings = {
  legScale: 1,
  armScale: 1,
  headScale: 1,
  action: "Chase",
  lean: 27,
  stride: 0.875,
  jumpHeight: 224,
};
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + " vs " + b);

test("Singular and unreachable IK goals preserve both lengths", () => {
  for (const lower of [50, 70, 100])
    for (const x of [0, 0.1, -100, 600]) {
      const { base, joint, tip } = solveLimb(point(0, 0), point(x, 0), {
        upper: 70,
        lower,
        bend: -1,
      });
      close(distance(base, joint), 70);
      close(distance(joint, tip), lower);
    }
  assert.throws(
    () => solveLimb(point(0, 0), point(1, 0), { upper: 0, lower: 1, bend: 1 }),
    RangeError,
  );
});
test("Bones keep their lengths through the entire clip and at control limits", () => {
  for (const scale of [0.8, 1, 1.2]) {
    const options = {
      ...settings,
      legScale: scale,
      armScale: scale,
      headScale: scale,
    };
    const rig = buildRig(options);
    for (let frame = 0; frame < 240; frame++) {
      const { pose } = sampleMotion(frame / 30, options);
      const skeleton = rig.solve(pose);
      for (const side of [skeleton.near, skeleton.far]) {
        for (const name of ["arm", "leg"]) {
          const { base, joint, tip } = side[name];
          close(distance(base, joint), rig[name].upper);
          close(distance(joint, tip), rig[name].lower);
        }
      }
    }
  }
});
test("Planted shoes stay on the same point of the moving roof", () => {
  for (const legScale of [0.8, 1, 1.2]) {
    const config = { ...settings, legScale, action: "Run" };
    const rig = buildRig(config);
    for (let f = 0; f < 240; f++) {
      const motion = sampleMotion(f / 30, config);
      for (const side of ["near", "far"]) {
        const phase = mod(motion.phase + (side === "far" ? 0.5 : 0), 1);
        if (phase > 0.16) continue;
        const { tip } = rig.solve(motion.pose)[side].leg;
        close(tip.y + sole, track.ground);
        close(
          tip.x + motion.scroll,
          track.x + 32 + track.speed * (f / 30 - phase / 2),
        );
      }
    }
  }
});
test("Scrubbing, pauses and loop boundaries are deterministic", () => {
  const at = (t) => sampleMotion(t, settings);
  assert.deepEqual(at(0), at(track.duration));
  const peak = at((track.takeoff + track.landing) / 2);
  close(peak.lift, settings.jumpHeight);
  close(at(track.landing).lift, 0);
  assert.deepEqual(peak, at((track.takeoff + track.landing) / 2));
  assert.deepEqual(
    sampleMotion(0, { ...settings, action: "Pose" }),
    sampleMotion(3, { ...settings, action: "Pose" }),
  );
});

test("Pose offsets only move the requested chain and never rewrite a running cycle", () => {
  const rest = { ...settings, action: "Pose" };
  const offsets = {
    nearWrist: point(10, 4),
    farWrist: point(0, 0),
    nearAnkle: point(0, 0),
    farAnkle: point(0, 0),
  };
  const rig = buildRig(rest);
  const a = rig.solve(sampleMotion(0, rest).pose);
  const b = rig.solve(sampleMotion(2, { ...rest, offsets }).pose);
  assert.deepEqual(a.far, b.far);
  assert.deepEqual(a.near.leg, b.near.leg);
  close(b.near.arm.tip.x - a.near.arm.tip.x, 10);
  close(b.near.arm.tip.y - a.near.arm.tip.y, 4);
  assert.deepEqual(
    sampleMotion(1, settings),
    sampleMotion(1, { ...settings, offsets }),
  );
});
test("Wind and scrolling layers wrap without depending on prior frames", () => {
  for (const x of [-170, 0, 700, 1300])
    close(wind(x, 0, 0.18), wind(x, track.duration, 0.18));
  for (const speed of [0.25, 0.5, 0.75])
    close(mod(track.speed * track.duration * speed, 1600), 0);
});
test("Motion is continuous across the loop and both jump transitions", () => {
  const rig = buildRig(settings);
  for (const t of [0, track.takeoff, track.landing]) {
    const a = rig.solve(sampleMotion(t - 1e-6, settings).pose);
    const b = rig.solve(sampleMotion(t + 1e-6, settings).pose);
    for (const side of ["near", "far"])
      for (const limb of ["leg", "arm"]) {
        assert.ok(distance(a[side][limb].tip, b[side][limb].tip) < 0.02);
      }
  }
});
