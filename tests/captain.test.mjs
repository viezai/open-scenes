import { test } from "node:test";
import assert from "node:assert/strict";
import { distance, point } from "../src/core/math.ts";
import { bind, rigAt, captainSettings } from "../src/captain/rig.ts";

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
test("Captain starts in the provided overhead stance", () => {
  const r = rigAt(0, "Salute");
  for (const side of ["left", "right", "fist", "shield"]) {
    for (const joint of ["base", "joint", "tip"])
      close(distance(bind[side][joint], r[side][joint]), 0);
  }
  close(distance(r.head, bind.head), 0);
  close(distance(r.disc, point(516, 258)), 0);
});

for (const action of captainSettings.shape.action.options) {
  test(
    "Captain " +
      action +
      " keeps the legs and shield connected for a six-second loop",
    () => {
      for (let f = 0; f < 180; f++) {
        const r = rigAt(f / 30, action);
        for (const side of ["left", "right"]) {
          const rest = bind[side],
            now = r[side];
          close(distance(now.base, now.joint), distance(rest.base, rest.joint));
          close(distance(now.tip, now.joint), distance(rest.tip, rest.joint));
          if (action === "Guard" || action === "Salute")
            assert.deepEqual(rest.tip, now.tip);
        }
        if (action !== "Salute") {
          close(distance(r.shield.tip, r.disc), 18);
          close(distance(r.shield.base, r.shield.joint), 269);
          close(distance(r.shield.joint, r.shield.tip), 251);
          close(distance(r.fist.base, r.fist.joint), 254);
          close(distance(r.fist.joint, r.fist.tip), 243);
        } else {
          close(r.disc.x - r.shield.tip.x, 175);
          close(r.disc.y - r.shield.tip.y, -163 - 12 * r.wind);
        }
      }
      assert.deepEqual(rigAt(0, action), rigAt(6, action));
    },
  );
}
