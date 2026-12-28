import test from "node:test";
import assert from "node:assert/strict";
import { distance } from "../src/core/math.ts";
import { actions } from "../src/heroes/motion.ts";
import { profileAt } from "../src/captain/profileRig.ts";
import { track } from "../src/motion/runner.ts";
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6);

test("Side view keeps the shield, helmet and feet inside the shot", () => {
  for (const mode of actions) {
    for (let f = 0; f < 360; f++) {
      const r = profileAt(f / 30, mode);
      const y = track.ground + r.lift * 0.92;
      assert.ok(r.disc.y + y - 127 > 40);
      assert.ok(r.head.y + y - 46 > 40);
      for (const leg of [r.near, r.far]) {
        close(distance(leg.base, leg.joint), 134);
        close(distance(leg.joint, leg.tip), 128);
        assert.ok(
          leg.tip.y + 67 * Math.sin(leg.roll) + 30 * Math.cos(leg.roll) < 1,
        );
      }
      for (const arm of [r.guard, r.fist]) {
        close(distance(arm.base, arm.joint), 97);
        close(distance(arm.joint, arm.tip), 93);
      }
    }
    assert.deepEqual(profileAt(0, mode), profileAt(12, mode));
  }
});
test("Running feet track the roof in stance and knees follow a continuous recovery arc", () => {
  for (let f = 1; f < 360; f++) {
    const before = profileAt((f - 1) / 30, "Run"),
      now = profileAt(f / 30, "Run");
    for (const side of ["near", "far"]) {
      const a = before[side],
        b = now[side];
      if (!a.roll && !b.roll) {
        close(a.tip.x + before.scroll, b.tip.x + now.scroll);
        close(b.tip.y, -32);
      }
      assert.ok(distance(a.joint, b.joint) < 75);
    }
  }
});
