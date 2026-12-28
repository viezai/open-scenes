import { local, type Pen } from "../core/ink.ts";
import { ice, ink, studio } from "./palette.ts";
import type { Rig } from "./rig.ts";

type ShieldPose = Pick<Rig, "disc" | "tilt" | "raised" | "hit" | "run" | "air">;
export function shield(c: Pen, r: ShieldPose) {
  const { p, l, g, hatch } = studio(c);
  local(c, r.disc, r.tilt, () => {
    if (r.raised) {
      p(
        "M-510 -1Q-504 -58 -267 -76Q-30 -116 218 -81Q503 -56 508 -3Q500 46 237 58L-310 54Q-507 40 -510 -1Z",
        g(
          0,
          -103,
          0,
          -12,
          "#e2ecff",
          "#536a83",
          "#fcf8f2",
          "#8b172d",
          "#ed3542",
        ),
        5,
      );
      p(
        "M-504 -8Q-459 -48 -266 -68L-278 -51Q-426 -33 -504 -8M-138 -78Q0 -96 150 -77L174 -56L-153 -55ZM319 -60Q453 -42 495 -11L443 -23Z",
        ice,
      );
      p(
        "M-497 -9Q-428 -43 -293 -57L-320 -44L-452 -18ZM199 -74L308 -61L342 -40L210 -55Z",
        "#ff515f",
      );
      p("M-509 0C-510 -70 484 -86 508 -2C511 66 -496 92 -509 0Z", ink, 4);
      p("M-505 1Q-477 -33 -239 -37L-145 39Q-456 39 -505 1Z", "#485169");
      p("M-177 23Q-23 70 228 16L211 40L181 43Q0 78 -156 49Z", "#111526");
      p("M-166 37Q-59 22 18 36L184 20L196 31L40 48L-71 37L-172 48Z", "#5e4942");
      p(
        "M-213 22L-163 19L-158 42L-207 46ZM183 11L228 10L231 26L181 35Z",
        "#424c68",
        4,
      );
      l("M-454 -19Q-167 -73 322 -46M-376 -40L-262 -53", 4, ice);
      l("M-182 -33Q-64 -16 158 -32", 5, "#443b39");
      hatch(
        "M-454 3L-231 -22L-169 29L-329 28Z",
        -464,
        -24,
        314,
        65,
        0.96,
        5,
        0.27,
      );
      return;
    }
    c.scale(0.686 - 0.256 * r.hit - 0.22 * r.run - 0.1 * r.air, 0.85);
    const circle = (
      radius: number,
      fill: CanvasGradient | string,
      width = 4,
    ) => {
      c.beginPath();
      c.arc(0, 0, radius, 0, Math.PI * 2);
      c.fillStyle = fill;
      c.fill();
      c.lineWidth = width;
      c.strokeStyle = ink;
      c.stroke();
    };
    circle(466, ink);
    const enamel = g(
      -401,
      188,
      371,
      -207,
      "#4d1024",
      "#bf1f33",
      "#ef3846",
      "#ff8480",
      "#b90f28",
      "#670f2b",
    );
    circle(456, enamel);
    circle(
      362,
      g(-313, 181, 285, -248, "#515775", "#eee7f1", "#99aabc", ice, "#abb0c9"),
    );
    circle(275, enamel);
    circle(
      191,
      g(-140, 126, 131, -153, "#111d30", "#225381", "#5182ae", "#1e3758"),
    );
    p(
      "M0 -186L42 -59L177 -59L67 21L109 149L0 71L-109 149L-67 21L-177 -59L-42 -59Z",
      g(-147, 102, 136, -97, "#8b9ab8", ice, "#dde3f2", ice),
      4,
    );
    p(
      "M-445 -5Q-400 -374 -86 -434Q-342 -358 -445 -5M-342 -253L-304 -277L-315 -250L-132 -77Z",
      ice,
    );
    p(
      "M-342 -296L-35 -13L-188 -408ZM-78 -432L20 -87L53 -432ZM110 408L32 46L250 357Z",
      "#fff9e329",
    );
    l("M-386 208Q-262 438 -36 441M166 -408Q342 -338 408 -161", 5, "#ffd8c0");
  });
}
