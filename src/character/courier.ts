import { add, angle, blend, point, tau, type Point } from "../core/math.ts";
import {
  ink,
  local,
  oval,
  paper,
  path,
  trace,
  type Brush as Pen,
} from "../core/ink.ts";
import { wind } from "../environment/wind.ts";
import type { Motion } from "../motion/runner.ts";
import type { Skeleton } from "../rig/builder.ts";
import type { Chain } from "../rig/solver.ts";
import { drawHead, type Expression } from "./head.ts";

export type Styling = {
  expression?: Expression;
  accessories?: (c: Pen, r: Skeleton) => void;
  nearHand?: (c: Pen, angle: number) => void;
  farHand?: (c: Pen, angle: number) => void;
  nearShoeScale?: number;
  farShoeScale?: number;
  armOnTop?: boolean;
};

const blue = "#2267d9",
  dark = "#28346b",
  red = "#fa3437",
  wine = "#ab1737",
  gold = "#ffcd35";
function shoe(c: Pen, far: boolean) {
  path(
    c,
    "M-29 -29L10 -34L16 -11Q31 -1 49 0Q68 1 67 25Q49 34 -29 30Q-37 9 -29 -29Z",
    far ? wine : red,
    7,
  );
  path(
    c,
    "M-30 6Q-14 15 13 12Q28 -7 51 1Q65 4 65 21L-29 23Z",
    far ? "#ccc0b9" : paper,
    4,
  );
  path(c, "M-32 18Q15 25 66 14L67 26Q54 34 -30 31Z", paper, 5);
  path(c, "M-22 -19L7 -24M10 -12L1 -6M21 -8L13 -1M30 -4L23 2", null, 4, paper);
  oval(c, -15, -4, 7, 7, gold, 3);
}
function fist(c: Pen, far: boolean) {
  path(
    c,
    "M-21 -22Q-5 -38 9 -30Q28 -36 31 -20Q46 -11 36 2Q40 17 23 20Q17 32 -3 26L-22 16Z",
    far ? "#ddcdbe" : paper,
    6,
  );
  path(c, "M-17 4Q-6 19 29 10Q26 25 2 23L-15 15Z", "#d3b49d");
  path(
    c,
    "M-20 -11Q-11 -28 7 -15L15 -8Q12 5 -3 1L-6 9M14 -28L9 -20M29 -19L21 -15M35 -2L26 -2",
    null,
    4,
  );
}
function limb(
  c: Pen,
  b: Chain,
  arm: boolean,
  far: boolean,
  hand?: Styling["nearHand"],
) {
  const { base, joint, tip } = b,
    pts = [base, joint, tip];
  const width = arm ? 44 : 48;
  trace(c, pts, ink, width + 13);
  trace(c, pts, far ? (arm ? dark : "#24213b") : arm ? blue : dark, width);
  trace(
    c,
    [blend(base, joint, 0.08), joint, blend(joint, tip, 0.72)].map((p) =>
      add(p, point(-6, -8)),
    ),
    far ? "#414574" : arm ? "#67baff" : "#4556ab",
    7,
  );
  if (arm) {
    local(c, tip, angle(joint, tip), () => {
      path(c, "M-29 -23L-10 -25L-10 24L-29 21Z", gold, 5);
      if (hand) hand(c, angle(joint, tip));
      else fist(c, far);
    });
  } else {
    local(c, tip, angle(joint, tip), () => {
      path(c, "M-54 -21L-12 -17L-10 18L-54 20Z", paper, 5);
      path(c, "M-44 -19V18", null, 6, red);
    });
  }
}
function tail(c: Pen, hip: Point, t: number, breeze: number) {
  const pts = Array.from({ length: 46 }, (_, i) => {
    const u = i / 45;
    const x = -230 * u;
    return add(
      hip,
      point(
        x,
        18 * Math.sin(u * 6.3) -
          54 * u +
          u * 30 * Math.sin(t * tau * 2 - 6 * u) * wind(x, t) * breeze,
      ),
    );
  });
  trace(c, pts, ink, 41);
  trace(c, pts, "#fb822a", 29);
  for (const i of [12, 21, 30, 39])
    trace(c, pts.slice(i, i + 2), "#9f3826", 29);
  trace(c, pts.slice(42), paper, 28);
}
function scarf(c: Pen, anchor: Point, m: Motion, breeze: number) {
  for (let layer = 0; layer < 2; layer++) {
    const edge = (i: number, side: number) => {
      const u = i / 30,
        x = -(layer ? 307 : 240) * u;
      const amp = (9 + 16 * wind(anchor.x + x, m.time, 0.18) * breeze) * u;
      const y =
        amp * Math.sin(9 * u - 3 * tau * m.time + layer) +
        u * (layer ? -46 : 14) +
        side * (18 - 7 * u);
      return point(x, y);
    };
    const pts = Array.from({ length: 31 }, (_, i) => edge(i, 1));
    const back = pts.map((_, i) => edge(30 - i, -1));
    const d =
      [...pts, edge(28, 0), ...back]
        .map(({ x, y }, i) => (i ? "L" : "M") + x + " " + y)
        .join("") + "Z";
    local(c, anchor, 0, () => {
      path(c, d, layer ? red : wine, 6);
      trace(
        c,
        pts.slice(3, 27).map((_, i) => edge(i + 3, -0.55)),
        layer ? "#ff7450" : red,
        4,
      );
      for (const i of [23, 25])
        trace(c, [edge(i, -0.82), edge(i, 0.82)], gold, 6);
    });
  }
}

export function drawCourier(
  c: Pen,
  r: Skeleton,
  m: Motion,
  breeze: number,
  style: Styling = {},
) {
  const { far, near, hip, neck, head } = r;
  if (style.accessories) style.accessories(c, r);
  else {
    tail(c, hip, m.time, breeze);
    scarf(c, neck, m, breeze);
  }
  limb(c, far.leg, false, true);
  local(c, far.leg.tip, far.roll, () => shoe(c, true), style.farShoeScale);
  limb(c, far.arm, true, true, style.farHand);
  limb(c, near.leg, false, false);
  local(c, near.leg.tip, near.roll, () => shoe(c, false), style.nearShoeScale);
  local(c, hip, r.lean, () => {
    path(
      c,
      "M-44 6Q-66 -56 -39 -110Q-10 -147 32 -126Q60 -109 46 -53L50 -9Q37 12 -44 6Z",
      blue,
      8,
    );
    path(
      c,
      "M-46 -16Q-61 -57 -27 -90Q-41 -35 22 -22L-12 -14L38 -14L25 1L-43 -2Z",
      dark,
    );
    path(c, "M18 -120L30 -69L36 -13M-30 -36L3 -45", null, 5, ink);
    path(c, "M-50 -12Q3 -5 49 -20L51 -3Q33 15 -47 8Z", gold, 5);
    path(c, "M-49 -20L14 -126L34 -114L-32 0Z", "#713c36", 5);
    path(c, "M-42 -23L18 -117", null, 4, "#f7994a");
    // Messenger satchel
    local(
      c,
      point(-65, -53),
      -0.33 + 0.08 * Math.cos(m.phase * tau * 2),
      () => {
        path(c, "M-47 -43L38 -40L47 37L-46 42L-56 29Z", "#df5628", 7);
        path(c, "M-52 -41L38 -43L44 8L-40 15Z", "#ffae2b", 6);
        path(c, "M-47 -34L34 -37", null, 5, "#ffe979");
        path(c, "M-6 -29L15 -29L2 -14L19 -13L-13 11L-6 -5L-24 -4Z", paper, 3);
        path(c, "M-32 12V27L-21 26V12M19 10V24L30 23V9", gold, 4);
      },
    );
  });
  if (!style.armOnTop) limb(c, near.arm, true, false, style.nearHand);
  local(c, neck, r.lean * 0.5, () => {
    path(c, "M-52 -15Q-16 -6 42 -18L57 5Q29 29 -39 26Q-63 17 -52 -15Z", red, 7);
    path(c, "M-49 11Q-17 19 21 9L-20 22L-39 20Z", wine);
    oval(c, -45, 4, 18, 22, red, 5);
  });
  const blink = Math.pow(Math.max(0, Math.cos((m.time - 1.25) * Math.PI)), 85);
  local(
    c,
    head,
    r.nod,
    () => drawHead(c, blink, style.expression),
    r.headScale,
  );
  if (style.armOnTop) limb(c, near.arm, true, false, style.nearHand);
}
