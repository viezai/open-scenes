import { local, oval, trace, type Pen } from "../core/ink.ts";
import { angle, point, type Point, tau } from "../core/math.ts";
import type { Chain } from "../rig/solver.ts";
import { ice, ink, studio } from "./palette.ts";
import { shield } from "./Shield.ts";
import type { Profile } from "./profileRig.ts";

function profileHead(c: Pen, r: Profile) {
  const { p, g, l, hatch, snow } = studio(c);
  local(c, r.head, r.nod, () => {
    const skin = g(-11, 23, 33, 11, "#93434a", "#ec8461", "#ffc294", "#ffdea8");
    p(
      "M-27 17Q-37 5 -35 -14Q-34 -38 -7 -42Q25 -47 34 -23L36 -4L29 18L18 36L-13 27Z",
      g(-32, 14, 24, -31, ink, "#14233d", "#315276", "#749bbd"),
      3,
    );
    p("M-32 -13Q-31 -36 -8 -40Q19 -45 29 -28Q13 -40 -7 -35L-20 -27Z", ice);
    p("M-32 -13L-19 -27L-24 -13L-15 -5L-7 -9L-11 12L0 23L-22 28L-30 11Z");
    p(
      "M19 -36L28 -32L35 -11L30 -12L28 -17L24 -18L23 -11L16 -12ZM24 -23L27 -22L24 -29Z",
      snow(15, -16, 13),
      1.1,
    );
    p(
      "M-23 -6Q-34 -11 -36 -19L-53 -25Q-52 -19 -47 -17L-48 -13L-43 -9L-42 -5L-25 1Z",
      snow(-49, -9, 26),
      2,
    );
    l("M-48 -17L-39 -14L-35 -8L-29 -5M-44 -10L-38 -8", 1.3);
    p("M-15 3Q-22 -9 -25 0Q-24 15 -14 14L-11 8Z", skin, 1.7);
    p("M-22 1L-18 0L-15 4L-19 6L-16 9L-19 9Z", "#802d3a");
    p(
      "M-7 13L9 15L25 7L32 4L43 15L36 18L36 23L38 26L35 30L34 38L29 42L15 41L-3 30Z",
      skin,
      2.35,
    );
    p("M-6 14L11 16L18 13L10 20L12 30L22 39L14 39L-3 29Z", "#c46454");
    p("M-7 13L3 15L8 29L18 40L-3 29Z", "#713746");
    p("M15 14L31 8L33 14L26 11L22 17Z", "#e98161");
    p(
      "M28 15L34 17L39 16L34 19L30 18ZM17 25L24 22L36 22L37 24L28 24ZM29 29L35 29L30 31Z",
    );
    l("M26 11L24 14L25 18M12 30L19 35M27 26L35 25", 0.94, "#ad5146");
    p(
      "M-14 -5L4 -9L22 -6L36 -7L32 6L27 8L14 15L-5 14L-1 23L-12 20Z",
      g(-15, 12, 34, 0, ink, "#1f354e", "#4c7294"),
      1.3,
    );
    p("M6 -3L32 -1L29 6Q20 14 11 7Z", skin, 1.3);
    p("M1 -8L17 -6L34 -3L31 2L12 1L7 5Z");
    if (r.blink < 0.74) {
      p("M12 0L31 1L26 6L18 5Z", ice, 1.1);
      oval(c, 25, 3, 2.6, 2.6, "#2785ac", 1.1);
      oval(c, 26, 2, 0.85, 0.85, ice);
    } else l("M13 2L28 4", 2);
    l("M11 5L17 9M4 -12L13 -9M-4 19L7 30", 1);
    hatch("M-34 -9L-17 -22L-22 -4L-12 19L-27 17Z", -35, -25, 26, 48, 0.34, 2.1);
    hatch("M-2 16L6 17L13 34L-2 28Z", -5, 11, 19, 29, -0.4, 2, 0.7);
  });
}

function uniform(c: Pen, r: Profile) {
  const { p, l, metal, snow, red, g, hatch } = studio(c);
  local(c, r.hip, r.lean, () => {
    p(
      "M-33 -136L-27 -202L14 -211L26 -187L25 -171L62 -145L62 -111L38 -66L40 -16L-37 -6L-45 -79L-63 -133Z",
      metal(-55, -80, 124),
      3.1,
    );
    p("M-23 -194L5 -179L20 -178L20 -160L44 -143L13 -151L-21 -160Z");
    p(
      "M-48 -97Q-78 -165 -43 -179Q-24 -192 -20 -188L6 -171Q40 -168 65 -141Q82 -115 58 -90L39 -79L-36 -72Z",
      metal(-51, -106, 139),
      2.6,
    );
    p("M-38 -171L16 -151L33 -104L63 -103L37 -85L50 -83L38 -57L-8 -40L-36 -76Z");
    p("M24 -145L50 -143L70 -128L63 -108L51 -98L26 -105Z", "#6285a1");
    p(
      "M47 -155L54 -141L68 -135L56 -131L58 -114L46 -126L33 -123L38 -137L30 -150L43 -145Z",
      snow(32, -132, 24),
      1.6,
    );
    p("M-41 -89Q0 -72 51 -95L42 -55L45 -6L-39 -7Z", snow(-41, -47, 88), 2);
    p(
      "M-20 -84L1 -84L9 -10L-14 -10ZM23 -86L43 -91L37 -62L42 -11L27 -10Z",
      red(-32, -32, 106),
    );
    p(
      "M-40 -86L0 -80L24 -84L40 -92L40 -73L21 -64L39 -64L7 -55L-19 -65L-15 -17L-36 -18Z",
      "#31172f78",
    );
    p("M-45 -94L-38 -84L-31 -35L-36 -17Z", ice);
    l(
      "M31 -108L51 -103L62 -110M42 -70L27 -65M-4 -82L6 -59M2 -170L21 -162",
      1.55,
    );
    hatch(
      "M-12 -147L29 -105L58 -101L17 -78L-27 -97Z",
      -21,
      -145,
      78,
      65,
      0.6,
      2.7,
    );
    p(
      "M-45 -21L47 -27L48 -4L-49 4Z",
      g(-40, -21, 46, 0, "#1e1217", "#76482b", "#c18656"),
      3,
    );
    for (let i = 0; i < 3; i++) {
      local(c, point(-49 + i * 29, -24 - i), -0.08, () => {
        p(
          "M0 0L26 -2L27 27L22 32L0 30Z",
          g(0, 21, 21, 1, "#29191b", "#805037", "#bc8050"),
          2.4,
        );
        p("M1 1L25 0L23 13L14 18L3 15Z", "#ad6a46", 1.6);
        oval(c, 14, 13, 2.6, 2.6, ink);
        oval(c, 14, 12, 1, 1, ice);
        l("M3 4L8 3M2 20L2 26", 1.25, ice);
      });
    }
    p("M38 -26L49 -26L52 -6L38 -4Z", snow(37, -9, 12), 1.6);
    p("M42 -21L48 -21L49 -10L43 -10Z");
  });
}

function limb(c: Pen, a: Point, b: Point, length: number, draw: () => void) {
  local(c, a, angle(a, b) - Math.PI / 2, () => {
    c.scale(1, Math.hypot(b.x - a.x, b.y - a.y) / length);
    draw();
  });
}
function bootLeg(c: Pen, leg: Profile["near"], near: boolean) {
  const { p, l, red, metal, g, hatch } = studio(c);
  limb(c, leg.joint, leg.tip, 128, () => {
    p(
      "M-21 -4Q-5 -29 19 -7Q24 21 17 52L12 121L-13 124L-26 51Q-30 24 -21 -4Z",
      metal(-26, 40, 47),
      3,
    );
    p("M-23 0L-7 17L-15 10L-12 43L-3 54L-22 45Z");
    p("M-26 46L19 43L17 75L12 127L-15 130L-24 75Z", red(-26, 61, 49), 2.5);
    p("M-30 33Q-4 42 23 31L21 48L24 76L-27 81L-31 58Z", red(-26, 48, 60), 3);
    p(
      "M-26 36L-14 40L-17 61L-4 71L-19 69L-19 79L-26 77ZM-16 81L7 78L-9 88L-10 114L-14 118Z",
    );
    l("M-28 37L-25 52L-26 70", 3, ice);
    l("M-11 98L8 103L-6 103L10 110M9 57L19 71", 1.6, "#53112c");
    hatch("M-24 41L-14 43L-6 62L10 72L-22 75Z", -26, 36, 40, 49, -0.42, 2.7);
  });
  local(c, leg.tip, leg.roll, () => {
    p(
      "M-15 -13L12 -16Q27 5 48 9Q65 10 67 22L63 30L33 32L8 27L5 31L-19 31L-21 13Z",
      red(-22, 20, 100),
      3,
    );
    p(
      "M-17 -7L-1 -8L-8 0L12 12L4 10L14 21L37 27L64 24L63 29L32 31L7 26L4 30L-18 30Z",
    );
    l("M9 3L19 -1M17 8L24 4M23 12L30 7M-16 5L-18 18", 1.6);
    p("M33 9L51 12L61 17L49 16Z", ice);
  });
  limb(c, leg.base, leg.joint, 134, () => {
    p(
      "M-42 8Q-40 -36 -7 -34Q39 -39 44 26Q46 56 35 82L22 130Q17 154 -7 154L-21 142Q-30 115 -43 59Z",
      near ? metal(-48, 56, 93) : g(-49, 65, 46, 25, ink, "#1a2e4c", "#405f81"),
      3,
    );
    p("M-39 19L-12 62L-28 47L-17 104L-5 127L-15 123L-4 148L-20 136L-40 63Z");
    p("M-38 9L-37 38L-27 87L-37 67L-43 35Z", near ? ice : "#577593");
    l("M14 30Q28 68 13 111M-17 110L3 127L-5 128L7 145M19 122L11 136", 1.45);
    hatch(
      "M-39 26L-13 47L-25 61L-11 97L-4 123L-24 119Z",
      -42,
      24,
      44,
      107,
      0.5,
      2.55,
    );
  });
}

function arm(c: Pen, a: Chain) {
  const { p, l, metal, snow, red, hatch } = studio(c);
  limb(c, a.base, a.joint, 97, () => {
    p(
      "M-31 12Q-38 -27 -4 -33Q30 -36 34 3L29 40Q34 67 21 94L-18 102Q-31 81 -28 57Z",
      metal(-37, 26, 80),
      3,
    );
    p("M-30 2L-17 22L4 41L-12 35L-14 58L-27 73Z");
    p("M-30 2Q-28 -22 -3 -29L-19 -17Z", ice);
    p("M-26 63Q-3 69 28 58L22 102L-16 112Z", snow(-27, 71, 57), 2);
    l("M-21 22L0 35L22 28M14 32L26 25M-22 69L-8 85L-15 81L1 94", 1.6);
    hatch("M-27 10L19 37L3 47L-27 65Z", -34, 6, 58, 63, -0.44, 2.6);
  });
  limb(c, a.joint, a.tip, 93, () => {
    p(
      "M-17 -8Q-3 -19 19 -8Q29 14 21 52L15 87L-13 87L-24 28Z",
      snow(-27, 29, 52),
      2.7,
    );
    p("M-26 25L26 22L17 65L16 93L-16 98Z", red(-28, 50, 58), 2.8);
    p("M-24 27L-16 30L-8 57L8 68L-8 66L-10 90L-16 89Z");
    p("M-24 27L-21 49L-17 57L-18 35Z", ice);
    l("M-13 78L10 72L-1 79L13 81M-13 -2L-1 14M-2 5L3 14", 1.6);
    hatch("M-23 28L-8 33L3 64L-12 75Z", -29, 25, 38, 52, -0.4, 2.2);
  });
  local(c, a.tip, angle(a.joint, a.tip) - Math.PI / 2, () => {
    p(
      "M-14 -4L11 -6L23 8L20 23L8 32L-9 31L-19 22L-20 10Z",
      red(-23, 17, 49),
      2.6,
    );
    p("M-16 3L-7 11L-3 19L14 25L6 29L-11 28L-17 19Z");
    l("M14 4L5 11L10 16L20 10M-9 15L-1 9M-4 21L3 15M3 25L8 20", 1.8);
  });
}
export function drawProfile(c: Pen, r: Profile, bones: boolean) {
  const { p, metal } = studio(c);
  bootLeg(c, r.far, false);
  arm(c, r.guard);
  local(c, r.hip, r.lean, () =>
    p(
      "M-50 -14L43 -19Q65 11 37 46L10 47Q-10 42 -33 49Q-57 37 -50 -14Z",
      metal(-51, 21, 99),
      3,
    ),
  );
  bootLeg(c, r.near, true);
  uniform(c, r);
  profileHead(c, r);
  arm(c, r.fist);
  local(
    c,
    r.disc,
    r.tilt,
    () => {
      shield(c, { ...r, disc: point(0, 0), tilt: 0, raised: false });
    },
    0.318,
  );
  if (r.flash > 0) {
    local(c, r.disc, 0, () => {
      c.globalAlpha = r.flash;
      for (let i = 0; i < 15; i++)
        local(
          c,
          point(63, 0),
          (tau * i) / 15,
          () => p("M10 0L83 -3L152 0L61 3Z", i % 3 ? ice : "#ffc465"),
          0.48 + 0.21 * (i % 4),
        );
    });
  }
  if (bones) {
    for (const [i, chain] of [r.far, r.near, r.guard, r.fist].entries()) {
      const joints = [chain.base, chain.joint, chain.tip];
      if (chain === r.guard) joints.push(r.disc);
      trace(c, joints, ink, 8);
      trace(c, joints, i % 2 ? "#57ffdc" : "#ffaa44", 4);
      joints.forEach(({ x, y }) => oval(c, x, y, 6, 6, ice, 2));
    }
    trace(c, [r.hip, r.shoulder, r.neck, r.head], ice, 3);
  }
}
