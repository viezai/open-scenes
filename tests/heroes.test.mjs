import { test } from "node:test";
import assert from "node:assert/strict";
import { distance } from "../src/core/math.ts";
import { perform, roster, actions } from "../src/heroes/motion.ts";

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
for (const hero of roster) {
  test(hero + " maintains bone lengths and footing across all 5 modes", () => {
    for (const action of actions) {
      for (let f = 0; f < 360; f++) {
        const m = perform(hero, action, f / 30);
        for (const { arm, leg } of [m.rig.near, m.rig.far]) {
          close(distance(arm.base, arm.joint), 65);
          close(distance(arm.tip, arm.joint), 62);
          close(distance(leg.base, leg.joint), 96);
          close(distance(leg.tip, leg.joint), 94);
          if (!m.run && !m.lift) close(leg.tip.y, -21);
          if (m.lift > 95) assert.ok(leg.tip.y < -60);
        }
      }
      assert.deepEqual(perform(hero, action, 0), perform(hero, action, 12));
    }
  });
  test(hero + " runs, jumps, lands, strikes and recovers", () => {
    const demo = (s) => perform(hero, "Showcase", s);
    assert.equal(demo(0).stage, "Idle");
    assert.equal(demo(2).run, 1);
    assert.ok(demo(4.85).lift > 90);
    assert.ok(demo(5.96).lift === 0);
    assert.equal(demo(7).flash, 1);
    assert.deepEqual(demo(11.9).rig, perform(hero, "Idle", 11.9).rig);
    const arm = hero === "Tempest" ? "near" : "far";
    const reach = (s) => demo(s).rig[arm].arm.tip.x;
    assert.ok(reach(7.06) - reach(6.73) > 100);
  });
}
test("Tempest sweeps the sword overhead without reversing the elbow", () => {
  let last = perform("Tempest", "Attack", 0.75).rig.near.arm;
  for (let i = 23; i <= 31; i++) {
    const next = perform("Tempest", "Attack", i / 30).rig.near.arm;
    assert.ok(distance(last.joint, next.joint) < 55);
    assert.ok(distance(next.base, next.tip) > 99);
    last = next;
  }
});
