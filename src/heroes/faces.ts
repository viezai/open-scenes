import { local, type Pen } from "../core/ink.ts";
import { mod, point, smooth } from "../core/math.ts";
import { black, white, gold, bronze, colors, inkPen } from "./ink.ts";
import type { CastSettings, Performance } from "./motion.ts";

// The hair mass follows the head with a delayed tip, behind the shoulders.
export function plume(c: Pen, m: Performance) {
  if (m.hero !== "Tempest") return;
  const p = inkPen(c);
  local(c, m.rig.head, -0.1 + m.run * 0.27 + 0.08 * Math.sin(m.beat), () => {
    p(
      "M-14 -28Q-45 -92 -99 -57Q-139 -26 -174 -48L-149 -23L-198 -21Q-158 8 -135 2L-146 16Q-110 19 -82 -7Q-66 -26 -35 -3Z",
      "#aca1ef",
      5,
    );
    p(
      "M-21 -33Q-45 -83 -95 -55Q-132 -29 -160 -39L-134 -27L-178 -18Q-144 -4 -107 -27L-117 -15Q-51 -60 -30 -23Z",
      white,
    );
    p(
      "M-39 -42Q-69 -79 -134 -22Q-63 -63 -39 -42M-88 -14L-65 -39L-42 -31Q-66 -36 -88 -14",
      "#6354b4",
    );
    p("M-50 -38L-31 -54L-17 -29L-36 -18Z", gold, 4);
  });
}

export function face(
  c: Pen,
  m: Performance,
  expression: CastSettings["expression"],
) {
  const { rig, hero, hit, beat } = m;
  const p = inkPen(c),
    pal = colors[hero];
  const fury = expression === "Auto" ? hit : expression === "Fury" ? 1 : 0;
  const calm = expression === "Calm";
  const blink = smooth(
    0.075,
    0,
    Math.abs(mod(m.time + (hero === "Tempest" ? 1.5 : 0.4), 3) - 1),
  );
  local(
    c,
    rig.head,
    rig.nod,
    () => {
      if (hero === "Sovereign") {
        // Floating crown, fluted ceramic mask and a split obsidian jaw.
        local(c, point(0, 3 * Math.sin(beat)), 0, () => {
          p(
            "M-34 -25L-49 -70L-23 -51L-13 -33L4 -85L21 -39L48 -66L33 -15Z",
            gold,
            5,
          );
          p(
            "M-44 -62L-21 -39L-30 -38ZM5 -74L6 -40L-8 -34ZM42 -56L31 -20L23 -33Z",
            bronze,
          );
          p("M4 -63L10 -44L4 -37L-1 -44Z", pal.power, 2);
        });
        p(
          "M-36 -20L-23 -39L4 -46L30 -37L38 -17L32 22L11 47L-13 38L-34 14Z",
          "#b0cbbe",
          5,
        );
        p("M-32 -24L-7 -33L14 -40L33 -32L36 -16L14 12L-19 3Z", white);
        p("M-30 -25L-20 -32L-12 -8L-23 12L-10 37L-30 16Z", "#4b6171");
        p(
          "M-32 -14L-4 -7L12 0L35 -15L34 0L24 11L27 23L11 44L-5 34L-10 14L-26 5Z",
        );
        p("M-30 -12L-2 -5L8 0L-15 -4ZM18 0L34 -14L31 -7Z", gold);
        if (blink < 0.8) {
          p("M-19 -2L5 4L-7 7L-15 5ZM19 4L32 -6L28 3L21 7Z", pal.power);
          p("M-14 0L3 4L-7 4ZM22 4L29 -2L27 2Z", white);
        }
        p("M-26 6L-10 12L-3 33L-20 20ZM25 11L34 2L30 20L22 29Z", white, 2);
        p("M12 -36L18 -19L14 15L9 20L6 -12Z", gold, 2);
        p(
          "M-4 14L7 23L11 39L1 30ZM23 13L16 33L16 22Z",
          fury > 0.5 ? pal.power : gold,
        );
        p("M-36 -29L-27 -11L-31 10L-44 -4Z", gold, 3);
        return;
      }
      const v = hero === "Vanguard";
      const skin = v ? "#ffb36d" : "#b86650",
        shadow = v ? "#c35938" : "#6a3142";
      p(
        "M-32 -10L-21 -35L18 -36L34 -20L33 1L40 11L34 14L32 29L20 41L1 38L-22 21L-33 3Z",
        skin,
        5,
      );
      p(
        "M-26 -20L25 -25L-7 -6L-5 12L6 31L25 36L19 40L1 37L-21 22L-30 -6Z",
        shadow,
      );
      p("M3 13L18 8L8 20ZM23 -17L32 -15L31 -3Z", v ? "#ffda93" : "#fe9d70");
      p("M20 5L16 14L27 16L31 12L22 13Z", shadow);
      p("M-22 -7Q-42 -20 -35 2Q-31 16 -21 11L-16 7", skin, 3);
      p("M-32 -4Q-28 -8 -24 4L-30 2Z", shadow);
      if (v) {
        p(
          "M-28 -7L-45 -23L-35 -23L-52 -48L-25 -43L-31 -56Q-1 -49 26 -61L21 -51L46 -54L36 -34L24 -25L-5 -23L-14 -7L-21 -1Z",
          black,
          4,
        );
        p(
          "M-42 -41L-10 -36L-20 -47L17 -54L9 -43L39 -50L25 -36L3 -32L-19 -33Z",
          "#36507a",
        );
        p("M-40 -41L-5 -36L-20 -44L12 -51L-15 -43L-6 -39Z", "#7095b0");
        p("M-34 -21L-12 -15L-17 -10L-28 -13Z", white);
        p(
          "M-20 13L-5 20L-4 27L9 32L15 29L30 29L24 41L7 42L-15 29Z",
          "#342638",
          2,
        );
        p("M-16 17L-3 26L-7 26L8 35L-3 31Z", "#604148");
        p(
          "M-30 -14L-6 -20L19 -14L38 -21L36 -2L28 5L19 3L12 8L-7 5L-19 -4L-30 -4Z",
          "#fb501a",
          4,
        );
        p("M-17 -13L17 -8L11 4L-5 1ZM23 -9L35 -15L29 1L22 1Z", gold);
        p("M-14 -14L-6 -13L3 3L-2 2ZM-3 -12L0 -12L8 2L6 2Z", white);
        if (blink < 0.7) p("M-7 -7L14 -3L9 0L0 -1ZM24 -4L34 -11L29 -3Z", white);
        p("M-34 -11L-22 -11L-21 3L-32 6L-38 0Z", pal.base, 3);
        p("M-33 -6L-26 -6L-26 -2L-33 -1Z", pal.power);
      } else {
        p(
          "M-30 -8L-43 -24L-36 -26L-51 -39L-34 -37L-38 -52L-14 -47Q18 -69 37 -37L46 -42L38 -24L21 -17L8 -28L-15 -9L-21 10Z",
          "#aea7f4",
          4,
        );
        p(
          "M-37 -36L-21 -35L-32 -47L-13 -43Q16 -64 36 -34L41 -36L33 -27L11 -34L-8 -23L-1 -35L-24 -16L-21 -27Z",
          white,
        );
        p("M-23 -15L-9 -23L-17 0L-15 26L-25 12Z", white, 2);
        p("M-21 -17L8 -25L33 -24L19 -17L11 -12L-1 -19Z", gold, 2);
        p("M-5 -6L14 0L3 7L-3 4L-9 -7ZM24 0L34 -10L33 1L28 5Z");
        if (blink < 0.7) p("M-3 -3L12 1L4 4L0 3ZM25 1L33 -5L30 2Z", pal.power);
        p(calm ? "M-9 -10L9 -8L13 -5L1 -7Z" : "M-12 -14L5 -10L14 -3L2 -6Z");
        p("M21 -4L32 -14L35 -12Z");
        p("M-30 9L-24 17L-30 30L-35 18Z", gold, 2);
        p("M-15 10L1 13L-12 15L-6 21Z", pal.power);
      }
      if (fury > 0.4) {
        p("M6 23L15 18L31 19L28 29L15 29Z", black, 2);
        p("M10 22L17 20L30 20L28 23L17 22Z", white);
      } else {
        p(
          calm
            ? "M7 19Q20 26 30 18Q23 30 7 19"
            : "M5 24L15 20L31 21L29 23L16 23Z",
        );
        p("M15 26L24 26L20 28Z", shadow);
      }
    },
    1.09,
  );
}
