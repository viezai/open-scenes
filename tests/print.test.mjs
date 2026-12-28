import test from "node:test";
import assert from "node:assert/strict";
import { distance, add } from "../src/core/math.ts";
import { poseArt, poses } from "../src/print/poses.ts";

test("All six vector poses are unique and contain only paths and groups", () => {
  const artworks = new Set();
  for (const pose of poses) {
    const { art } = poseArt(pose);
    assert.doesNotMatch(art, /Infinity|NaN|undefined/);
    assert.deepEqual(
      [...new Set(Array.from(art.matchAll(/<([a-z]+)/g), (m) => m[1]))],
      ["g", "path"],
    );
    artworks.add(art);
  }
  assert.equal(artworks.size, 6);
});

for (const pose of poses) {
  test(
    pose.id + " reaches all four controls at the original bone lengths",
    () => {
      const { skeleton } = poseArt(pose);
      for (const side of ["near", "far"]) {
        const { arm, leg } = skeleton[side];
        const close = (x, y) =>
          assert.ok(Math.abs(x - y) < 1e-6, x + " vs " + y);
        close(distance(arm.base, arm.joint), 79);
        close(distance(arm.joint, arm.tip), 74);
        close(distance(leg.base, leg.joint), 99);
        close(distance(leg.joint, leg.tip), 96);
        close(distance(arm.tip, add(arm.base, pose[side].wrist)), 0);
        close(distance(leg.tip, add(skeleton.hip, pose[side].ankle)), 0);
      }
    },
  );
}
