import { local, type Pen } from "../core/ink.ts";
import { angle, distance, point, type Point } from "../core/math.ts";
import { colors, white, gold, black, inkPen, bronze } from "./ink.ts";
import type { Performance } from "./motion.ts";

export function mantle(c: Pen, m: Performance) {
  const { hero, rig, run, air, beat, hit } = m,
    a = colors[hero],
    p = inkPen(c);
  const wave = 12 * Math.sin(beat + 0.7),
    wind = run + 0.75 * air + 0.5 * hit;
  local(c, rig.neck, 0, () => {
    if (hero === "Vanguard") {
      local(c, point(-13, 0), -0.29 + 0.38 * wind + wave * 0.008, () => {
        p(
          "M0 0Q-46 -16 -108 6T-188 6L-172 32L-178 48L-103 31L-134 57Q-82 54 -55 32L0 15Z",
          "#b42e27",
          5,
        );
        p("M0 4Q-46 -12 -108 10T-178 14L-144 35Q-37 4 0 15Z", a.trim);
        p("M-156 22L-98 9L-135 24L-109 20L-166 29Z", gold);
      });
      return;
    }
    const x = -144 - wind * 81 + wave,
      y = hero === "Tempest" ? 218 - wind * 122 : 282 - wind * 142;
    p(
      `M27 0Q65 92 75 245L42 215L6 272L-52 246L${x + 63} ${y + 19}L${x + 82} ${y - 28}L${x + 21} ${y + 5}L${x + 33} ${y - 36}L${x - 19} ${y - 19}Q${x + 43} 105 -68 34L-52 -6Z`,
      a.shade,
      6,
    );
    p(
      `M-42 0Q-64 74 ${x - 8} ${y - 28}L${x + 28} ${y - 55}L${x + 21} ${y - 43}Q-61 107 -39 15L-54 99L-16 24Z`,
      a.base,
    );
    p(
      `M-55 15Q-90 98 ${x - 12} ${y - 30}Q-91 75 -55 0ZM${x + 26} ${y - 7}L-52 100L${x + 42} ${y - 23}Z`,
      a.light,
    );
    p(`M-26 52L${x + 77} ${y + 4}L-58 183L-72 245L29 238L-6 85Z`);
  });
}

function segment(
  c: Pen,
  start: Point,
  end: Point,
  w: number,
  draw: () => void,
) {
  local(c, start, angle(start, end) - Math.PI / 2, () => {
    c.scale(w / 24, distance(start, end) / 90);
    draw();
  });
}
export function leg(
  c: Pen,
  m: Performance,
  near: boolean,
  palette = colors[m.hero],
  thickness?: number,
) {
  const { hero, rig } = m,
    { leg: l, roll } = near ? rig.near : rig.far;
  const a = palette,
    p = inkPen(c),
    v = hero === "Vanguard",
    t = hero === "Tempest";
  const width = thickness ?? (v ? 29 : t ? 22 : 24);
  const base = near ? a.base : a.shade,
    edge = near ? a.light : a.base;
  segment(c, l.base, l.joint, width, () => {
    p("M-20 -12L16 -14Q34 11 24 39L17 89L-16 90L-23 51Z", a.shade, 5);
    p("M-18 11L20 4L18 25L-14 55L-21 37Z", base);
    p("M-18 17L18 11L-17 29ZM-17 57L18 30L-2 57L17 54L9 72L-13 80Z");
    p("M-19 10L19 5L-18 19Z", edge);
    if (v) p("M-27 31L-3 28L-4 61L-24 66Z", base, 4);
  });
  segment(c, l.joint, l.tip, width * 0.88, () => {
    p("M-19 -6L19 -9L22 16L13 80L19 96L-15 98L-24 41Z", base, 5);
    p("M-18 9L14 17L-8 30L-5 58L10 39L-1 75L11 78L-12 89L-21 38Z", a.shade);
    p("M-20 4L-5 22L-13 20L-17 35L-11 73L-22 47Z");
    p("M19 14L14 47L12 36L3 57L10 21Z", edge);
    p("M-21 1L-11 -16L13 -18L24 -4L19 13L2 22L-17 12Z", base, 4);
    p("M-13 -9L11 -13L20 -4L0 6Z", near ? a.trim : a.base);
    p("M-17 -4L0 9L14 6L2 17L-14 10Z");
    if (t) p("M-12 24L1 32L13 25L0 42Z", gold, 2);
  });
  local(c, l.tip, roll, () => {
    p("M-16 -11L13 -13L25 -1L42 5L46 16L37 21L-19 21L-21 10Z", base, 5);
    p("M-18 3L0 9L15 4L38 12L42 17L-18 18Z");
    p("M0 -9L11 -11L22 1L10 1ZM20 3L38 7L42 13Z", edge);
    p(
      "M-16 14L-1 15L4 18L-17 18ZM17 15L41 12L38 17L14 18Z",
      near ? a.trim : a.base,
    );
  });
}
export function torso(c: Pen, m: Performance) {
  const { hero, rig } = m,
    a = colors[hero],
    p = inkPen(c),
    v = hero === "Vanguard",
    t = hero === "Tempest";
  local(c, rig.hip, rig.lean, () => {
    p("M-36 -22L-47 7L-14 27L19 28L44 9L30 -36Z", a.shade, 5);
    p(
      "M-47 -103L-30 -135L21 -140L54 -113L46 -72L31 -45L34 -11L-33 -11L-35 -52L-57 -78Z",
      a.base,
      5,
    );
    p("M-47 -102L-8 -78L-5 -54L9 -50L-3 -37L9 -30L-28 -20L-36 -60Z", a.shade);
    p(
      "M-43 -73L2 -61L18 -69L36 -60L19 -55L6 -50L-28 -55L1 -42L18 -49L34 -44L17 -41L-2 -32L-29 -43L-22 -16L-35 -15Z",
    );
    p("M32 -75L43 -75L29 -47L22 -48ZM0 -57L16 -62L11 -57Z", a.light);
    p("M-38 -25L3 -18L36 -26L38 -10L3 -3L-38 -9Z", black, 3);
    p(
      "M-34 -22L-19 -19L-19 -9L-34 -12ZM21 -19L33 -22L32 -13L21 -10Z",
      t ? bronze : a.base,
    );
    p("M-9 -21L15 -21L17 -8L4 -1L-10 -9Z", a.trim, 3);
    p("M-3 -16L10 -16L4 -9Z");
    if (v) {
      p(
        "M-51 -108L-31 -125L1 -115L24 -119L50 -111L48 -85L17 -65L-33 -76Z",
        a.base,
        4,
      );
      p(
        "M-40 -108L4 -102L16 -91L45 -109L41 -93L15 -75L-12 -91L-35 -95Z",
        white,
        3,
      );
      p("M-32 -114L6 -110L16 -99L34 -112L14 -105L2 -117Z", a.light);
      p(
        "M-29 -128L-1 -137L36 -132L46 -116L17 -102L-12 -110L-40 -122Z",
        a.trim,
        4,
      );
      p("M-27 -127L15 -117L39 -126L21 -110L-3 -113Z", "#b42e27");
      p("M-32 -127L-17 -132L15 -123Z", gold);
    } else if (t) {
      p("M-34 -121L12 -85L36 -125L49 -103L17 -65L-44 -99Z", gold, 4);
      p("M-23 -113L16 -95L36 -126L27 -128L-7 -135Z", "#8e4144", 3);
      p("M-31 -105L13 -83L41 -111L18 -77Z", white);
      p("M13 -111L25 -94L15 -76L3 -95Z", a.power, 3);
      p("M-36 -7L-20 -12L-48 70L-68 87Z", a.base, 3);
    } else {
      local(c, point(0, 0), 0.44 * m.run + 0.36 * m.air, () => {
        p("M-30 -12L30 -12L48 112L9 158L-39 96Z", a.shade, 5);
        p("M-24 -7L-11 -6L3 104L28 85L10 138L-13 92Z", gold);
        p("M-25 -4L10 0L16 76L4 94Z", a.base);
      });
      p(
        "M-51 -99L-76 -164L-32 -144L0 -119L55 -155L49 -108L12 -67Z",
        a.shade,
        5,
      );
      p(
        "M-71 -157L-50 -144L-21 -108L-13 -112L11 -81L49 -146L43 -112L11 -67L-52 -107Z",
        gold,
        3,
      );
      p("M-50 -125L10 -89L-41 -99Z", white);
      p("M10 -110L26 -88L10 -64L-6 -88Z", a.power, 4);
      p("M10 -100L14 -86L10 -74L6 -86Z");
    }
  });
}
export function arm(
  c: Pen,
  m: Performance,
  near: boolean,
  palette = colors[m.hero],
  thickness?: number,
) {
  const { hero, rig } = m,
    l = (near ? rig.near : rig.far).arm;
  const a = palette,
    p = inkPen(c),
    v = hero === "Vanguard",
    t = hero === "Tempest";
  const w = thickness ?? (v ? 24 : t ? 17 : 20);
  segment(c, l.base, l.joint, w, () => {
    p("M-18 -7L22 -6L27 31L18 91L-17 95L-26 48Z", t ? "#b86650" : a.shade, 6);
    p("M-19 24L9 32L-5 49L10 47L-12 80L-22 67Z", t ? "#6a3142" : black);
    p("M21 28L14 59L9 53L3 72L9 38Z", t ? "#fe9d70" : a.base);
    p("M-25 52L17 66L15 78L-23 64Z", t ? gold : a.base, 3);
  });
  segment(c, l.joint, l.tip, w * 1.06, () => {
    p("M-17 -11L17 -9L26 18L16 82L-15 86L-25 22Z", a.shade, 5);
    p("M-26 3L3 14L28 -1L18 57L2 71L-15 63Z", t ? gold : a.base, 4);
    p("M-21 12L-1 23L-5 41L12 31L-8 60Z", t ? bronze : a.shade);
    p("M23 9L16 48L9 56L13 26L4 28Z", t ? white : a.light);
    p("M-12 37L-1 45L11 34L-1 57Z", a.power);
    p("M-16 73L17 70L16 82L-13 85Z", a.trim, 3);
  });
  local(c, l.base, near ? -0.23 : 0.25, () => {
    if (t) {
      p("M-28 12L-43 -32L-9 -16L-13 -32L16 -19L24 6L0 21Z", gold, 4);
      p("M-33 -21L4 0L-16 -4L-7 10Z", bronze);
      p("M-8 -21L10 -15L16 -5Z", white);
    } else {
      p("M-35 11L-31 -14L-13 -29L15 -25L29 -9L26 15L6 10L-20 23Z", a.base, 5);
      p("M-30 -7L-10 -25L14 -22L21 -14L-6 -17Z", a.light);
      p("M-31 0L2 -10L-7 0L17 0L-17 17L-32 8Z", a.shade);
      p("M-22 -3L-12 -7L-21 10L-29 12ZM-9 -6L-2 -8L-11 5L-17 7Z", a.trim);
      if (!v) p("M-31 -11L-46 -37L-2 -23L-15 -18L-29 1Z", gold, 3);
    }
  });
}

export function hand(c: Pen, tip: Point, open: boolean, palm = "#12524c") {
  const p = inkPen(c);
  local(c, tip, 0, () => {
    if (open) {
      p(
        "M-18 1L-24 -16L-17 -20L-7 -7L8 -5L27 -21L31 -15L22 -3L34 -10L36 -3L18 15L-1 17Z",
        palm,
        4,
      );
      p("M-20 -16L-10 -5L9 0L26 -15L14 4L-7 6ZM20 4L32 -5L19 10L7 13Z", gold);
    } else {
      p("M-16 -6L-3 -12L13 -9L21 3L16 18L-4 22L-17 13Z", "#24233f", 4);
      p("M-11 -4L-2 -8L11 -5L16 2L-3 1L-7 10Z", "#54526c");
      p("M-1 3L2 14L-3 9ZM7 4L10 15L6 11ZM-12 4L-1 15L-13 10Z");
    }
  });
}
