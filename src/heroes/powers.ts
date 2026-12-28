import { local, oval, path, type Pen } from "../core/ink.ts";
import { point, mod, tau, mix, smooth } from "../core/math.ts";
import { colors, black, white, gold, bronze, inkPen } from "./ink.ts";
import type { Performance } from "./motion.ts";

export function shield(c: Pen, m: Performance, effects: boolean) {
  const { rig, hit, run, charge, beat } = m;
  const p = inkPen(c),
    a = colors.Vanguard;
  local(
    c,
    rig.far.arm.tip,
    0.18 - 0.37 * charge + 0.18 * run - 0.19 * hit,
    () => {
      c.scale(0.84 - 0.28 * hit, 1);
      p(
        "M-73 -50L-12 -91L60 -72L80 -16L56 53L-7 101L-58 62L-79 11Z",
        a.shade,
        6,
      );
      p(
        "M-61 -45L-6 -90L63 -71L82 -17L57 54L-5 101L-46 54L-63 -6Z",
        a.power,
        4,
      );
      p("M-53 -42L-4 -81L57 -65L75 -17L51 49L-4 89L-38 46L-54 -7Z", a.shade, 3);
      p("M-42 -36L-2 -72L53 -57L67 -16L46 45L-2 78L-31 43L-46 -4Z", a.base);
      p("M4 -64L53 -56L68 -14L44 44L-2 77L20 27L-18 63L16 -7Z", "#113668");
      p("M-36 -34L-3 -5L57 -49L55 -25L-2 22L-36 -11Z", gold, 4);
      p("M-30 -4L-2 30L45 -9L37 17L-2 56Z", a.trim, 3);
      p("M-61 -44L-6 -88L30 -78L-4 -81ZM61 -64L79 -19L59 35L71 -17Z", white);
      if (effects) {
        path(c, "M-43 12L-28 47L-5 70M40 -61L55 -57L61 -37", null, 3, a.power);
        local(
          c,
          point(-6, -87),
          0,
          () => p("M-3 -3L0 -22L3 -3L28 0L3 3L0 20L-3 3L-22 0Z", white),
          0.78 + 0.2 * Math.cos(beat),
        );
      }
    },
  );
}

export function saber(c: Pen, m: Performance, effects: boolean) {
  const { rig, air, run, charge, hit, attack, beat } = m;
  const p = inkPen(c),
    a = colors.Tempest;
  const angle = -2.12 - 0.68 * run + 0.38 * air + 0.5 * charge + 2.38 * hit;
  local(c, rig.near.arm.tip, angle, () => {
    if (effects && attack > 0.81 && attack < 1.43) {
      c.save();
      c.globalAlpha = smooth(0.81, 1, attack) * smooth(1.43, 1.13, attack);
      p("M194 14Q260 -168 48 -243Q209 -150 171 -3Z", "#23cbee");
      p("M199 1Q246 -169 48 -243Q231 -148 187 -16Z", white);
      p("M213 -24Q235 -136 128 -223Q251 -147 213 -24Z", a.power);
      c.restore();
    }
    p("M-46 -7L36 -6L38 7L-45 8L-51 0Z", bronze, 4);
    p("M-37 -6L-32 7L-42 6L-47 0Z", gold);
    p(
      "M22 -13L50 -25L44 -14L134 -25L119 -15Q180 -23 206 -56Q186 11 95 20L26 15Z",
      "#423873",
      5,
    );
    p("M31 -10L127 -21L103 -9L154 -18L116 4L31 5Z", "#879dff");
    p("M33 2L85 5L73 -1Q163 3 200 -46Q172 17 36 14Z", white);
    p("M35 9Q136 22 187 -25Q152 18 37 19Z", a.power);
    p("M8 -27L41 -16L28 0L43 19L12 28L17 0Z", gold, 4);
    p("M17 -19L32 -15L24 -11ZM24 11L34 17L18 21Z", white);
    if (effects) {
      const d = "M31 -4L75 -15L68 -6L115 -13L87 -2L99 -9L60 0L67 -10Z";
      p(d, a.power);
      if (charge + hit + air > 0.12)
        local(c, point(0, -6 + Math.cos(beat * 6) * 4), 0, () =>
          path(
            c,
            "M42 -15L61 -34L84 -25L104 -46L101 -30L144 -42L163 -35L204 -57",
            null,
            3,
            a.power,
          ),
        );
    }
  });
}
export function spell(c: Pen, m: Performance, effects: boolean) {
  const { rig, charge, impact, beat } = m;
  const p = inkPen(c),
    a = colors.Sovereign;
  const fire = smooth(-0.12, 0.04, impact) * smooth(0.78, 0.45, impact);
  local(c, rig.far.arm.tip, 0, () => {
    const y = mix(-58 + 4 * Math.sin(beat), -7, fire);
    local(
      c,
      point(17 + fire * 27, y),
      beat * 0.25,
      () => {
        if (effects) {
          for (const r of [36, 42]) {
            c.beginPath();
            c.arc(0, 0, r, 0.34, Math.PI + 0.09);
            c.arc(0, 0, r, Math.PI + 0.36, tau + 0.04);
            c.strokeStyle = a.power;
            c.lineWidth = 1.8;
            c.stroke();
          }
          for (let i = 0; i < 4; i++)
            local(c, point(0, 0), (i * Math.PI) / 2, () =>
              p("M-6 -40L-1 -56L5 -40L0 -32Z", gold, 2),
            );
        }
        p("M0 -30L26 -14L26 14L0 30L-26 14L-26 -14Z", black, 3, a.power);
        p("M-21 -12L0 -23L21 -12L0 0ZM-21 -8L-3 4L-1 23L-21 11Z", a.base);
        p("M0 -25L21 -13L0 -6L-21 -13ZM2 3L21 -9L19 10L4 21Z", a.power);
        p("M-8 -14L0 -18L12 -13L0 -11Z", white);
      },
      0.78 + charge * 0.51 + fire * 0.31,
    );
    if (effects && fire > 0) {
      local(c, point(37, -8), 0, () => {
        c.scale(1, fire);
        p("M0 0L51 -43L51 -23L640 -40L640 38L70 21L83 42Z", a.power);
        p("M-8 0L450 -21L372 -4L640 -9L640 22L45 10Z", white);
        for (let i = 0; i < 7; i++) {
          const x = mod(impact * 950 + i * 47, 322);
          oval(
            c,
            x,
            0,
            12,
            44 + 9 * Math.sin(i + beat),
            "transparent",
            2,
            a.power,
          );
        }
      });
    }
  });
}
export function impactFX(c: Pen, m: Performance) {
  const { hero, flash, rig, land, run, time } = m,
    a = colors[hero],
    p = inkPen(c);
  if (flash > 0 && hero !== "Sovereign") {
    const at = hero === "Vanguard" ? rig.far.arm.tip : rig.near.arm.tip;
    local(
      c,
      point(
        at.x + (hero === "Vanguard" ? 48 : 153),
        at.y + (hero === "Tempest" ? 25 : 0),
      ),
      0,
      () => {
        c.globalAlpha = flash;
        for (let i = 0; i < 13; i++)
          local(
            c,
            point(0, 0),
            (tau * i) / 13,
            () => {
              p("M19 0L79 -6L154 0L72 3Z", i % 2 ? white : a.power);
            },
            (0.4 + (i % 4) * 0.2) * (1.36 - flash * 0.45),
          );
        p("M-44 2L-4 -7L8 -105L13 -9L74 0L14 6L1 97L-4 10Z", white);
      },
    );
  }
  if ((land >= 0 && land < 0.45) || run > 0) {
    const landing = land >= 0 && land < 0.45;
    for (let i = 0; i < 16; i++) {
      const f = landing ? land / 0.45 : mod(time * 3 + i * 0.125, 1);
      const x = (landing ? (i % 2 ? 1 : -1) : -1) * (60 + f * (60 + i * 11));
      local(
        c,
        point(x, -(20 + 7 * (i % 6)) * 4 * f * (1 - f)),
        i + 4 * f,
        () => {
          c.globalAlpha = (1 - f) * (landing ? 1 : run);
          p("M-14 0L3 -5L8 0L2 7Z", i % 3 ? black : white);
        },
        0.4 + (i % 3) * 0.4,
      );
    }
  }
}
