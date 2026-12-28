import {
  ink,
  paper,
  path,
  oval,
  trace,
  local,
  type Brush,
} from "../core/ink.ts";
import { point, type Point } from "../core/math.ts";

const gold = "#ffcd35",
  red = "#fa3437",
  cool = "#27bace";
export function star(c: Brush, x: number, y: number, s: number, color = gold) {
  local(
    c,
    point(x, y),
    0.15,
    () =>
      path(
        c,
        "M0 -34Q5 -6 26 0Q5 4 0 34Q-4 4 -26 0Q-5 -5 0 -34Z",
        color,
        4.5 / s,
      ),
    s,
  );
}
export function bolt(c: Brush, x: number, y: number, s: number, rotation = 0) {
  local(
    c,
    point(x, y),
    rotation,
    () => path(c, "M6 -49L-36 10L-7 5L-18 50L37 -18L3 -9L24 -48Z", gold, 5 / s),
    s,
  );
}
export function peace(c: Brush, angle: number) {
  local(
    c,
    point(0, 0),
    -0.28 - angle,
    () => {
      path(
        c,
        "M-19 18Q-37 4 -29 -14L-49 -61C-55 -78 -36 -84 -28 -68L-7 -32L2 -76C6 -93 28 -87 25 -70L17 -27Q40 -30 37 -10Q48 -5 39 11Q27 30 -4 26Z",
        paper,
        7,
      );
      path(c, "M-26 6Q-4 16 34 7Q23 27 -8 22Z", "#ddcdbe");
      path(
        c,
        "M-29 -12Q-6 -30 7 -13Q11 -3 -6 -1Q5 7 -2 14M17 -26Q0 -12 14 -4L28 -12M37 -10Q14 -6 17 6Q19 11 28 8",
        null,
        4.5,
      );
    },
    1.04,
  );
}
export function spread(c: Brush, angle: number) {
  local(c, point(0, 0), -0.25 - angle, () => {
    path(
      c,
      "M-10 -15Q-19 -43 1 -39L11 -25L37 -40Q53 -46 53 -32L29 -14L59 -17Q73 -10 62 1L31 6L53 15Q64 27 47 31L11 19Q-6 26 -17 14Z",
      paper,
      6,
    );
    path(c, "M-6 -13Q13 -7 11 9M9 -22Q19 -14 21 -10", null, 4);
  });
}
export function mail(c: Brush, angle: number) {
  local(c, point(0, 0), -0.31 - angle, () => {
    path(c, "M-31 -68H109V22H-31Z", paper, 7);
    path(c, "M-30 19L35 -30L107 19M-29 -66L36 -6L107 -66", null, 4.5);
    oval(c, 38, -12, 19, 19, red, 4);
    path(c, "M38 -24L28 -8L37 -10L33 0L49 -16L39 -14L45 -24Z", gold);
    path(
      c,
      "M-21 2Q-38 -27 -15 -30Q-6 -32 -3 -16L3 -22Q21 -26 24 -14Q33 -5 25 9L17 21Q-13 35 -21 2Z",
      paper,
      6,
    );
    path(c, "M-5 -15L-1 -3M10 -16L11 -6M21 -12L20 -3", null, 4);
  });
}

export function board(c: Brush) {
  local(c, point(9, 184), -0.29, () => {
    for (const x of [-107, 107]) {
      path(c, `M${x - 18} 1v32h36v-32Z`, "#28346b", 6);
      oval(c, x, 36, 23, 23, ink, 5);
      oval(c, x, 36, 15, 15, gold, 4);
      oval(c, x, 36, 6, 6, ink);
    }
    path(
      c,
      "M-199 -47Q-154 -13 -116 -14H127Q159 -14 199 -49Q215 -52 209 -31Q188 10 127 16H-117Q-172 14 -209 -32Q-215 -47 -199 -47Z",
      red,
      8,
    );
    path(c, "M-202 -40Q-145 -4 -114 -6H130Q176 -8 200 -38", null, 5, paper);
    for (let i = 0; i < 16; i++)
      path(c, `M${-117 + i * 15} -3h8v7h-8ZM${-110 + i * 15} 4h8v7h-8Z`, ink);
    oval(c, 0, 4, 25, 14, gold, 4);
    path(c, "M-6 -6L-13 6L-2 5L-5 16L12 -1L3 0L9 -6Z", ink);
  });
}

export function radio(c: Brush) {
  local(c, point(-37, 31), 0, () => {
    path(c, "M-147 -3V-28H-73V-3", null, 14);
    path(c, "M-163 0H158L177 16V142L162 155H-163Z", "#245ce0", 8);
    path(c, "M-163 0H154V155H-163Z", gold, 7);
    path(c, "M-151 10H143V142H-151Z", ink, 4);
    for (const x of [-93, 86]) {
      oval(c, x, 88, 49, 49, "#28346b", 4, paper);
      oval(c, x, 88, 36, 36, ink, 4, cool);
      oval(c, x, 88, 15, 15, paper, 5);
      oval(c, x - 4, 84, 6, 6, gold);
    }
    path(c, "M-135 26H53", null, 9, paper);
    path(c, "M-43 18V34", null, 5, red);
    for (let x = 75; x <= 135; x += 23) oval(c, x, 25, 7, 7, red, 3, paper);
    path(c, "M-34 59H26V104H-34Z", cool, 4, paper);
    path(c, "M-25 70H16V86H-25Z", ink);
    for (const x of [-17, 8]) oval(c, x, 78, 6, 6, paper);
    for (let x = -31; x < 25; x += 12) path(c, `M${x} 116h6v10h-6Z`, gold);
  });
}

// A cubic centerline keeps the bands attached, even on a tightly curled tail.
export function ribbonTail(c: Brush, control: Point[]) {
  const [a, b, d] = control;
  const points = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80,
      k = 1 - t;
    return point(
      3 * k * k * t * a.x + 3 * k * t * t * b.x + t * t * t * d.x,
      3 * k * k * t * a.y + 3 * k * t * t * b.y + t * t * t * d.y,
    );
  });
  trace(c, points, ink, 43);
  trace(c, points, "#ff9728", 30);
  for (const i of [17, 34, 51, 66])
    trace(c, points.slice(i, i + 3), "#9f3826", 29);
  trace(c, points.slice(74), paper, 29);
}
export function silk(c: Brush, origin: Point, theta: number, length: number) {
  local(
    c,
    origin,
    theta,
    () => {
      for (const j of [1, 0]) {
        local(
          c,
          point(0, 0),
          j ? -0.23 : 0.03,
          () => {
            path(
              c,
              "M-7 -16C-76 -72 -131 -7 -209 -58L-183 -26L-212 -17C-132 24 -74 -28 -9 19Z",
              j ? "#ab1737" : red,
              6,
            );
            path(
              c,
              "M-19 -12Q-61 -36 -117 -28Q-63 -45 -19 -12Z",
              j ? red : "#ff9728",
            );
            path(c, "M-153 -34L-162 -5M-165 -36L-174 -8", null, 6, gold);
          },
          j ? 0.82 : 1,
        );
      }
    },
    length,
  );
}
