import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { distance } from "../src/core/math.ts";
import { actions } from "../src/heroes/motion.ts";
import { characters } from "../src/heroes/factory/generated.ts";
import { play, fromName, catalog } from "../src/heroes/factory/spec.ts";

test("Generated compositions match the editable presets", () => {
  const presets = JSON.parse(
    readFileSync(
      new URL("../presets/heroes.json", import.meta.url),
      "utf8",
    ).replace(/^\uFEFF/, ""),
  );
  assert.deepEqual(
    characters,
    catalog.parse(presets),
    "Run npm run heroes to refresh",
  );
});
test("Quick generation is deterministic and catches duplicate, reserved and invalid presets", () => {
  const a = fromName("Sơn Đá");
  assert.equal(a.id, "Son-Da");
  assert.deepEqual(a, fromName("Sơn Đá"));
  assert.ok(catalog.safeParse([a, fromName("Mist")]).success);
  for (const invalid of [
    { id: "heroes" },
    { id: "son-da" },
    { pace: 0 },
    { skin: "#ffee" },
    { weapon: "Unknown" },
    { unknown: true },
  ]) {
    assert.equal(
      catalog.safeParse([a, { ...a, id: "Other", ...invalid }]).success,
      false,
    );
  }
});
test("All combinations of rig builds and attacks retain bone lengths and loop", () => {
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6);
  for (const build of ["Heavy", "Agile", "Balanced"])
    for (const weapon of ["Maul", "Flock"]) {
      const spec = { ...fromName("Drift"), build, weapon };
      for (const action of actions) {
        for (let f = 0; f < 360; f++) {
          const { rig, run, lift, air } = play(spec, action, f / 30);
          for (const { arm, leg } of [rig.near, rig.far]) {
            close(distance(arm.base, arm.joint), 65);
            close(distance(arm.joint, arm.tip), 62);
            close(distance(leg.base, leg.joint), 96);
            close(distance(leg.joint, leg.tip), 94);
            if (!run && !lift && !air) close(leg.tip.y, -21);
          }
        }
        assert.deepEqual(play(spec, action, 0), play(spec, action, 12));
      }
    }
});
