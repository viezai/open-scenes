import { local, path, type Pen } from "../../core/ink.ts";
import { point, mod, smooth } from "../../core/math.ts";
import { black, white, gold, bronze, inkPen } from "../ink.ts";
import type { Performance } from "../motion.ts";
import { paints, costumes, type Character } from "./spec.ts";

export function trail(c: Pen, m: Performance, s: Character) {
  const p = inkPen(c),
    a = paints[s.palette],
    wind = m.run + 0.6 * m.air + 0.4 * m.hit;
  if (s.outfit === "Raven") {
    local(c, m.rig.neck, 0.18 + 0.45 * wind, () => {
      for (let i = 0; i < 7; i++) {
        const drift = 0.065 * Math.sin(m.beat - i * 0.43);
        local(
          c,
          point(-21, 14),
          0.17 + i * 0.125 + drift,
          () => {
            p(
              "M-3 -12Q-37 26 -31 82L-24 71L-28 122L-19 115L-7 174L11 209L28 91L22 10Z",
              i % 2 ? a.shade : a.base,
              4,
            );
            p("M-14 27L-23 65L-9 50L-17 111L4 170L-6 99L11 58L-11 80Z");
            p("M-15 111L-4 128L5 96L2 141L8 161Z", i % 2 ? a.light : a.trim);
          },
          0.86 + i * 0.046,
        );
      }
    });
  } else {
    local(c, m.rig.neck, 0.28 + 0.49 * wind + 0.06 * Math.sin(m.beat), () => {
      p(
        "M-23 -7L-65 10L-81 70L-66 58L-78 146L-61 122L-60 196L-27 164L-13 190L13 125L36 183L48 69L26 4Z",
        a.shade,
        6,
      );
      p("M-60 39L-68 113L-53 91L-57 153L-29 57L-35 126L-6 43Z", a.base);
      p("M-62 81L-56 59L-48 86L-60 126L-54 87Z", a.trim);
    });
  }
  if (s.hair === "Short") return;
  const braid = s.hair === "Plait";
  local(c, m.rig.head, 0, () => {
    let x = -24,
      y = -32;
    for (let i = 0; i < (braid ? 10 : 5); i++) {
      const angle =
        0.25 +
        Math.sin(m.beat - i * 0.42) * 0.17 -
        (braid ? 0.073 : 0.125) * i +
        wind * 0.27;
      local(
        c,
        point(x, y),
        angle,
        () => {
          p("M4 -8L-16 -12L-25 -2L-13 11L4 9L10 0Z", s.hairColor, 3);
          p("M-24 -1L-14 -6L3 4L-10 8Z", i % 3 === 0 ? a.trim : black);
          if (i === (braid ? 9 : 4)) {
            p(
              "M-18 -6L-35 -11L-55 -1L-41 0L-59 14L-27 11L-18 5Z",
              s.hairColor,
              3,
            );
            p("M-15 -11L-24 -9L-25 10L-13 8Z", a.trim, 2);
          }
        },
        1 - i * 0.035,
      );
      x -= 17 * Math.cos(angle);
      y -= 17 * Math.sin(angle);
    }
  });
}

function knot(c: Pen, x: number, y: number, r: number, color: string) {
  const p = inkPen(c);
  local(
    c,
    point(x, y),
    0,
    () => {
      p("M0 -24L21 -12L21 12L0 24L-21 12L-21 -12Z", gold, 4);
      p("M-17 -9L0 -19L17 -9L17 9L0 19L-17 9Z");
      path(c, "M0 16V-15L10 -5L-9 6L0 -15", null, 3, color);
    },
    r / 24,
  );
}
export function coat(c: Pen, m: Performance, s: Character) {
  const p = inkPen(c),
    a = paints[s.palette],
    fur = s.outfit === "Frost";
  local(c, m.rig.hip, m.rig.lean, () => {
    c.scale(costumes[s.build].body, 1);
    p(
      "M-26 -138L17 -139L59 -115L51 -79L34 -49L40 2L11 21L-41 9L-36 -52L-61 -96Z",
      a.base,
      5,
    );
    p(
      "M-51 -110L-20 -76L5 -73L-24 -39L-14 -15L-31 -9L-33 -50L-54 -85Z",
      a.shade,
    );
    p("M-29 -77L6 -64L46 -81L20 -59L-9 -43L28 -50L1 -34L-29 -25L-23 -56Z");
    p("M48 -101L37 -79L20 -70L35 -90ZM26 -54L37 -65L28 -41L12 -37Z", a.light);
    if (fur) {
      p("M-40 -114L-25 -122L42 -43L38 -27L16 -34Z", "#894426", 3);
      p("M-33 -98L5 -54L-4 -60L-18 -76Z", gold);
      p(
        "M-64 -104L-80 -123L-54 -124L-63 -143L-25 -136L-29 -154L2 -137L39 -141L38 -131L65 -132L58 -116L72 -92L53 -98L50 -79L29 -92L9 -71L-2 -83L-24 -71L-23 -88L-51 -77L-50 -99Z",
        "#aab5ca",
        5,
      );
      p(
        "M-65 -119L-42 -117L-54 -136L-24 -128L-15 -114L-11 -131L12 -104L39 -132L35 -115L55 -122L49 -104L60 -100L41 -100L40 -92L24 -105L8 -87L-10 -100L-21 -83L-23 -102L-46 -90L-41 -109Z",
        white,
      );
      p(
        "M-44 -19L-25 -13L-33 32L-49 26ZM-22 -14L19 -17L9 52L-5 59L-26 43Z",
        a.shade,
        4,
      );
      p("M-18 0L-2 26L12 1L-1 45Z", a.light);
      knot(c, 19, -85, 16, a.power);
    } else {
      p(
        "M-34 -107L-73 -153L-37 -142L-39 -155L-2 -127L42 -146L38 -126L64 -137L38 -89L11 -67Z",
        a.shade,
        4,
      );
      p(
        "M-62 -145L-29 -117L-23 -123L9 -86L55 -129L34 -94L10 -71L-37 -105Z",
        a.light,
      );
      p("M-33 -100L9 -78L41 -100L32 -83L9 -65L-24 -84Z", gold, 2);
      p("M-13 -10L25 -8L10 65L-3 83Z", a.base, 4);
      p("M-5 0L19 5L-1 61Z", a.trim);
      knot(c, 9, -84, 12, a.power);
    }
    p("M-39 -28L9 -21L38 -32L41 -13L13 -6L-43 -12Z", "#753d31", 4);
    p(
      "M-32 -24L-17 -21L-19 -10L-34 -12ZM24 -24L34 -28L35 -15L25 -12Z",
      bronze,
      2,
    );
    knot(c, 6, -15, 13, a.power);
  });
}

export function portrait(c: Pen, m: Performance, s: Character) {
  const p = inkPen(c),
    a = paints[s.palette],
    hair = s.hairColor;
  const eyes = smooth(
    0.07,
    0,
    Math.abs(mod(m.time + (s.beard ? 0 : 1.3), 3) - 0.72),
  );
  local(
    c,
    m.rig.head,
    m.rig.nod,
    () => {
      p(
        "M-31 -21L-9 -36L24 -30L34 -12L33 3L41 14L34 16L31 32L17 43L-10 35L-29 7Z",
        s.skin,
        4,
      );
      p("M-25 -18L10 -16L-3 3L8 16L2 18L17 37L-5 30L-22 12Z", "#7a303d");
      p("M-27 -10Q-42 -18 -35 3L-24 12L-17 9", s.skin, 3);
      p("M-32 -6L-23 0L-27 6Z", "#8e3e35");
      if (s.hair === "Crest") {
        p(
          "M-31 -10L-41 -20L-32 -19L-45 -43L-22 -37L-29 -57L-9 -49L7 -68L12 -53L32 -59L23 -45L44 -42L29 -19L5 -23L-18 -12L-22 1Z",
          hair,
          4,
        );
        p(
          "M-33 -38L-10 -25L-20 -48L-5 -36L5 -56L6 -39L23 -54L13 -37L35 -40L21 -29L0 -31L-14 -24Z",
          gold,
        );
        p("M-22 -18L-12 -15L-13 -9L-21 -8Z", gold, 2);
      } else if (s.hair === "Plait") {
        p(
          "M-23 8L-39 43L-38 16L-56 34L-45 -14L-56 -10Q-41 -52 -6 -52Q18 -58 40 -32L34 -13L22 -22L-6 -27L-15 9L-28 27Z",
          hair,
          4,
        );
        p(
          "M-46 -19L-31 -37L-30 -28L-5 -48L24 -39L-3 -39L-22 -20L-29 -4L-32 -25Z",
          a.light,
        );
        p("M-43 12L-36 4L-40 22L-22 4L-10 -26L-22 -14L-27 0L-31 -8Z");
      } else {
        p(
          "M-29 -9L-41 -33L-21 -31L-26 -49L5 -43L37 -49L31 -23L9 -18L-18 -22L-19 0Z",
          hair,
          4,
        );
      }
      if (s.outfit === "Raven") {
        p(
          "M-17 -11L-48 -38L-17 -28L-25 -43L0 -31L15 -14L39 -32L32 -7L37 3L26 13L18 10L-5 15L-17 1Z",
          a.shade,
          3,
        );
        p("M-47 -34L-9 -18L13 -4L35 -25L29 -9L14 2L-7 -11Z", gold);
        p("M4 -25L13 -40L21 -26L14 -12Z", a.trim, 2);
        p("M14 -33L16 -25L13 -20L10 -26Z", a.power);
        p("M12 -4L22 -2L29 17L13 10Z", gold, 2);
      } else {
        p("M-18 -18L2 -13L3 4L-5 17L-3 2L-10 9L-6 -6Z", a.base);
        p("M9 -23L13 -26L15 -10L11 1Z", "#d65c40");
        p("M-14 -14L6 -10L15 -2L-5 -6ZM21 -3L34 -15L35 -9L28 -4Z");
        p("M17 1L21 11L29 15L19 16L13 12Z", "#ae4e39");
      }
      p("M-10 -6L15 -1L7 7L-3 5ZM23 0L35 -7L31 4L25 6Z");
      if (eyes < 0.74) {
        p("M-4 -3L11 0L6 4L0 3ZM26 1L32 -4L30 2L26 4Z", a.power);
        p("M1 -1L9 0L4 2ZM28 1L31 -2L29 2Z", white);
      }
      if (s.beard) {
        local(c, point(0, 14), 0.07 * Math.sin(m.beat) + 0.22 * m.run, () => {
          p(
            "M-27 -17L-9 0L10 -3L24 1L34 -2L32 7L41 14L33 16L29 38L21 32L17 50L8 44L-4 57L-5 41L-22 45L-19 29L-33 35L-25 16L-37 15Z",
            hair,
            4,
          );
          p(
            "M-29 11L-18 15L-18 3L-3 16L-9 23L1 16L-2 38L13 27L8 44L-1 48L-4 30L-16 39L-15 23L-26 30Z",
            "#862537",
          );
          p("M-9 9L7 3L23 4L35 11L24 12L10 9L3 12L2 8Z", gold);
          p("M4 13L16 9L27 11L24 16L12 14Z");
          p("M13 19L21 17L17 32ZM25 18L31 16L29 25Z", gold);
          if (m.hit > 0.4) p("M7 11L23 10L28 13L19 20L6 18Z", white, 2);
        });
      } else {
        p("M7 20Q20 26 32 20L27 25L18 27Z", "#581937");
        p("M13 21L29 21L20 24Z", white);
        p("M-23 7L-17 14L-25 31L-29 15Z", gold, 2);
      }
    },
    s.build === "Heavy" ? 1.05 : 1,
  );
}
export function trim(c: Pen, m: Performance, s: Character) {
  const p = inkPen(c),
    a = paints[s.palette];
  local(c, m.rig.near.arm.base, -0.14, () => {
    if (s.outfit === "Raven") {
      p(
        "M-32 -13L-58 -32L-37 -29L-42 -43L-14 -28L-9 -37L18 -21L27 5L-4 27L-12 17L-24 30L-31 6L-44 14Z",
        a.shade,
        4,
      );
      p(
        "M-45 -25L-12 -12L-19 -24L15 -9L-3 -6L3 13L-14 1L-18 16L-27 -6L-39 -8L-26 -11Z",
        a.light,
      );
    } else {
      p(
        "M-36 7L-49 -13L-38 -12L-37 -32L-15 -27L0 -40L8 -29L30 -24L34 4L16 -1L14 9L-6 1L-14 13L-20 7L-34 23Z",
        white,
        4,
      );
      p(
        "M-37 -22L-24 -11L-26 -19L-7 -5L8 -21L4 -9L19 -17L22 -6L8 -4L-9 -3L-24 8L-22 -4Z",
        "#889dc3",
      );
    }
    knot(c, 1, -6, 14, a.power);
  });
}
