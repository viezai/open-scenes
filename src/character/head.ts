import { ink, oval, paper, path, type Brush } from "../core/ink.ts";

const fur = "#ff9728",
  russet = "#df4c24",
  glow = "#ffdb57";
export type Expression =
  | "smirk"
  | "wink"
  | "grit"
  | "shades"
  | "laugh"
  | "focus";
export function drawHead(
  c: Brush,
  blink: number,
  expression: Expression = "smirk",
) {
  // Far ear, cheek tufts, muzzle and an uneven near ear.
  path(c, "M0 -62L65 -114Q76 -115 63 -35Z", russet, 7);
  path(c, "M27 -67L57 -99L51 -56Z", ink);
  path(
    c,
    "M-70 -32Q-65 -73 -13 -75Q56 -83 77 -30L86 1Q115 3 103 24Q97 55 50 68Q-2 83 -46 54L-88 42L-70 29L-103 10L-75 3Z",
    fur,
    8,
  );
  path(
    c,
    "M-69 -19Q-58 17 -26 28L22 66L-27 57L-79 41L-59 29L-92 12L-61 10Z",
    russet,
  );
  path(
    c,
    "M-35 24Q-15 10 11 29Q38 6 67 13L90 5L103 12Q109 36 75 53Q28 78 -14 58L-57 39L-31 37L-48 27Z",
    paper,
  );
  path(c, "M-18 -38Q21 -40 36 -24C30 22 16 29 -6 24Q-32 19 -22 -21Z", paper, 5);
  path(c, "M52 -30Q65 -44 70 -30L81 -1Q83 13 62 15Q52 6 52 -30Z", paper, 4);
  if (blink < 0.55 && expression !== "laugh") {
    oval(c, 18, -3, 10, 22, ink);
    oval(c, 71, -7, 7, 16, ink);
    oval(c, 21, -11, 4, 5, "white");
    oval(c, 73, -13, 2.7, 3.3, "white");
  } else {
    path(
      c,
      "M-21 -22L33 -14Q28 32 -3 24Q-28 16 -21 -22M54 -21L69 -30L80 1Q77 17 62 12Z",
      fur,
    );
    path(c, "M-18 2L28 7M59 1L76 -4", null, 6);
  }
  if (expression === "wink" || expression === "laugh") {
    path(c, "M-32 -37L40 -30L37 14Q17 27 -21 31L-34 23Z", fur);
    path(c, "M-20 8Q-4 -11 24 3M-14 15L21 5M-29 -26Q-11 -41 13 -29", null, 6);
    if (expression === "laugh") {
      path(c, "M49 -42L70 -39L82 4L64 12L51 11Z", fur);
      path(c, "M55 2Q66 -13 75 -5", null, 6);
    }
  } else if (expression === "shades") {
    path(
      c,
      "M-53 -29L39 -27L56 -32L83 -40L88 -25L83 -21Q86 8 70 13Q55 14 47 -9L38 -9Q32 26 0 26Q-26 25 -32 -10L-53 -18Z",
      ink,
      4,
    );
    path(
      c,
      "M-25 -18L5 -17L-15 6ZM-7 12L14 -16L24 -16L3 15ZM57 -22L75 -27L61 -6Z",
      "#27bace",
    );
  } else {
    path(
      c,
      expression === "grit" || expression === "focus"
        ? "M-37 -34L39 -9L33 -24L-24 -43ZM47 -12L68 -42L74 -37L53 -5Z"
        : "M-34 -33Q-7 -30 39 -19L31 -32L-29 -44ZM48 -22L65 -40L72 -39L51 -13Z",
      ink,
    );
  }
  path(c, "M79 4Q116 -7 105 13L92 24Q78 18 79 4Z", ink, 3);
  oval(c, 95, 7, 6, 2.6, paper);
  if (expression === "grit") {
    path(c, "M19 31Q39 43 80 27Q60 61 30 52Z", paper, 5);
    path(c, "M24 41Q45 49 74 35M42 38L46 52M58 36L60 46", null, 2.6);
  } else if (expression === "wink" || expression === "laugh") {
    path(c, "M16 30Q42 41 79 28Q62 59 41 59Q25 57 16 30Z", ink, 4);
    path(c, "M29 36L41 38L36 46Z", paper);
    path(c, "M31 52Q41 42 58 49Q40 62 31 52Z", "#fa3437");
  } else if (expression === "focus") {
    path(c, "M26 42Q47 36 70 38", null, 5);
  } else {
    path(c, "M24 34Q53 45 81 29Q47 67 24 34Z", ink, 4);
    path(c, "M37 40L64 38Q46 48 37 40Z", paper);
  }
  path(c, "M20 39L23 32L32 32M-2 26L-1 28M-12 27L-11 29M-5 35L-4 36", null, 3);
  path(
    c,
    "M-39 9L-97 -6L-43 3ZM-42 16L-106 25L-43 22ZM-47 34L-85 56L-42 40Z",
    ink,
  );
  path(c, "M-64 -24L-94 -107Q-95 -124 -79 -115L-8 -68L-31 -26Z", fur, 7);
  path(c, "M-60 -41L-81 -101L-26 -66L-37 -37Z", ink);
  path(c, "M-58 -47L-72 -85L-45 -61L-54 -60L-37 -43Z", "#ff7051");
  path(c, "M-82 -109L-11 -68L-18 -61Z", glow);
  // Leather band, brass buckle and a twin glass aviator visor.
  path(c, "M-80 -30L-15 -62L11 -41L-74 -5Z", "#5f3442", 6);
  path(c, "M-77 -26L-21 -51", null, 4, "#d45731");
  path(c, "M-68 -34L-48 -44L-40 -22L-61 -12Z", glow, 4);
  path(c, "M-61 -31L-52 -35L-49 -26L-58 -22Z", ink);
  path(c, "M29 -67Q38 -93 60 -81Q84 -64 79 -41L55 -35L27 -44Z", glow, 6);
  path(c, "M41 -66Q50 -82 61 -70Q75 -57 72 -46L49 -47Z", "#47e0e5", 4);
  path(
    c,
    "M-37 -62Q-38 -98 -2 -98Q41 -95 43 -64Q44 -36 25 -32L-19 -33Q-38 -38 -37 -62Z",
    glow,
    7,
  );
  path(
    c,
    "M-25 -60Q-24 -89 3 -86Q36 -83 32 -55Q31 -43 20 -43L-16 -44Q-26 -45 -25 -60Z",
    "#27bace",
    5,
  );
  path(
    c,
    "M-21 -54Q-24 -76 -4 -81L-15 -54ZM0 -82L18 -76L-4 -50L-14 -50ZM23 -73L26 -68L11 -50L4 -50Z",
    paper,
  );
  path(c, "M-9 -47L28 -61Q27 -45 13 -46Z", "#226393");
}
