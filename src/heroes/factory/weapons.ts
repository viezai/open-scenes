import { local, oval, path, type Pen } from "../../core/ink.ts";
import { point, smooth, tau, clamp } from "../../core/math.ts";
import { black, white, gold, bronze, inkPen } from "../ink.ts";
import type { Performance } from "../motion.ts";
import type { Character } from "./spec.ts";
import { paints } from "./spec.ts";

export function maul(c: Pen, m: Performance, s: Character, fx: boolean) {
  const a = paints[s.palette],
    p = inkPen(c);
  const angle =
    -2.17 - 0.85 * m.run + 0.21 * m.air + 0.49 * m.charge + 2.65 * m.hit;
  local(c, m.rig.near.arm.tip, angle, () => {
    if (fx && m.impact > -0.17 && m.impact < 0.42) {
      c.save();
      c.globalAlpha =
        smooth(-0.17, 0.01, m.impact) * smooth(0.42, 0.12, m.impact);
      p(
        "M179 26Q231 -119 76 -231L122 -167L110 -182L157 -93L145 -95L117 1Z",
        a.power,
      );
      p("M178 30Q223 -126 87 -221Q199 -87 167 -21L155 -51L162 -6Z", white);
      c.restore();
    }
    p("M-49 -8H120V8H-49L-56 0Z", bronze, 4);
    p("M-46 -9L-35 -9L-32 10L-46 10L-52 0ZM80 -12H105V12H80Z", a.trim, 3);
    for (let i = 0; i < 5; i++) p("M" + (23 + i * 11) + " -7l5 0l-5 14h-6Z");
    p(
      "M85 -15L100 -29L90 -52L118 -47L129 -61L155 -54L178 -63L188 -33L177 3L195 48L179 61L102 61L93 46L106 13Z",
      a.shade,
      5,
    );
    p(
      "M96 -47L117 -42L129 -53L156 -47L174 -55L181 -34L166 2L182 42L107 42L117 12Z",
      a.base,
    );
    p(
      "M100 -43L120 -39L129 -51L167 -43L126 -28L118 -12L127 38L112 38L119 13Z",
      a.light,
    );
    p("M99 46L186 46L176 56L107 56Z", white);
    p("M158 -38L178 -49L161 -17L173 -29L161 4L172 35L153 13Z");
    path(c, "M138 -31V31L154 13L129 -6L148 -19L147 -4", null, 5, a.power);
    p("M86 -22L104 -24L117 -6L107 16L91 17L99 -4Z", gold, 3);
    if (fx) {
      const x = 6 * Math.sin(m.beat * 4);
      path(
        c,
        `M99 -30L86 ${-55 + x}L112 -45L139 ${-80 + x}L133 -57L${171 + x} -71L174 -57`,
        null,
        3,
        a.power,
      );
      if (m.flash > 0) {
        local(c, point(176, 40), 0, () => {
          c.globalAlpha = m.flash;
          for (let i = 0; i < 11; i++)
            local(
              c,
              point(0, 0),
              (tau * i) / 11,
              () => p("M0 0L47 -8L36 -2L105 0L29 7Z", i % 2 ? white : a.power),
              0.55 + (i % 3) * 0.28,
            );
        });
      }
    }
  });
}

export function flock(c: Pen, m: Performance, s: Character, fx: boolean) {
  const a = paints[s.palette],
    p = inkPen(c);
  const fire = smooth(-0.15, 0.07, m.impact) * smooth(0.87, 0.43, m.impact);
  local(c, m.rig.far.arm.tip, 0, () => {
    local(
      c,
      point(
        14 + fire * 13 + 25 * m.run,
        -59 + 5 * Math.sin(m.beat) + 36 * fire - 9 * m.run,
      ),
      0,
      () => {
        if (fx)
          local(c, point(0, 0), m.beat * 0.5, () => {
            oval(c, 0, 0, 34, 34, "transparent", 2, a.power);
            for (let j = 0; j < 6; j++)
              local(c, point(0, 0), (j * tau) / 6, () =>
                p("M0 -26L-4 -36L0 -46L5 -36Z", a.trim, 1.8),
              );
          });
        p("M-23 12L-29 -19L-5 -7L12 -35L11 -11L29 -21L23 6L2 29Z", a.power, 3);
        p("M-21 -8L-9 1L1 -5L17 -3L16 2L25 6L11 7L0 20Z");
        p("M5 0L13 -1L9 3Z", white);
      },
      0.92 + 0.36 * m.charge,
    );
    if (!fx || fire <= 0) return;
    for (let i = 0; i < 5; i++) {
      const progress = clamp((m.impact + 0.05 - i * 0.055) * 1.59);
      if (!progress || progress === 1) continue;
      const x = 54 + progress * 552,
        y = -22 + (i - 2) * 43 * Math.sin(progress * 3.14);
      local(
        c,
        point(x, y),
        0.06 * (i - 2),
        () => {
          c.globalAlpha = smooth(0, 0.08, progress) * smooth(1, 0.7, progress);
          p("M-11 -6L-173 -8L-127 -3L-226 -2L-9 4Z", a.power);
          const flap = 38 * Math.cos(m.beat * 3 + i);
          p(
            `M-33 9L-50 -4L-12 -2L-38 ${-flap}L-4 ${-flap * 0.69}L13 -9L26 -8L40 0L23 1L2 13L-15 8Z`,
            black,
            2,
            a.trim,
          );
          p("M5 -4L20 -6L15 -2Z", a.power);
        },
        1 + i * 0.07,
      );
    }
  });
}
