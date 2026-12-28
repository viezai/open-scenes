import { drawCourier, type Styling } from "../character/courier.ts";
import { ink, local, paper, path, type Brush } from "../core/ink.ts";
import { point as p, type Point } from "../core/math.ts";
import { sampleMotion } from "../motion/runner.ts";
import { buildRig, type SideTarget } from "../rig/builder.ts";
import { drawBones } from "../rig/overlay.ts";
import {
  board,
  bolt,
  mail,
  peace,
  radio,
  ribbonTail,
  silk,
  spread,
  star,
} from "./details.ts";
import { SvgPen } from "./vector.ts";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const side = (
  wx: number,
  wy: number,
  ax: number,
  ay: number,
  roll: number,
  elbow: 1 | -1 = 1,
  knee: 1 | -1 = -1,
): SideTarget => ({
  wrist: p(wx, wy),
  ankle: p(ax, ay),
  footAngle: rad(roll),
  elbow,
  knee,
});
type PrintPose = {
  id: string;
  name: string;
  lean: number;
  nod: number;
  near: SideTarget;
  far: SideTarget;
  silk: [number, number];
  tail: [Point, Point, Point];
  style: Styling;
  extras: (c: Brush) => void;
};
export const poses: PrintPose[] = [
  {
    id: "01-breakaway",
    name: "Breakaway",
    lean: 39,
    nod: 6,
    near: side(-135, 53, 143, 90, -19),
    far: side(147, 6, -153, 69, 57),
    silk: [8, 1.29],
    tail: [p(-117, 46), p(-120, -87), p(-237, -39)],
    style: { expression: "grit", nearShoeScale: 1.14 },
    extras(c) {
      path(
        c,
        "M-75 -87L-298 -76L-104 -68ZM-89 0L-312 16L-122 18ZM-162 45L-304 66L-154 60Z",
        ink,
        3,
      );
      path(
        c,
        "M-207 148L-298 162L-162 161ZM90 163L-61 180L99 174Z",
        "#fa3437",
        4,
      );
      bolt(c, -238, -196, 0.86, -0.12);
      star(c, 221, -258, 0.68);
      star(c, 265, -230, 0.32, paper);
    },
  },
  {
    id: "02-good-vibes",
    name: "Good Vibes",
    lean: -4,
    nod: -10,
    near: side(-123, -23, 63, 176, 0, -1),
    far: side(88, 87, -64, 176, 0, -1),
    silk: [-58, 0.91],
    tail: [p(-203, 104), p(-191, -71), p(-242, -8)],
    style: { expression: "wink", nearHand: peace, armOnTop: true },
    extras(c) {
      star(c, 169, -211, 0.98);
      star(c, 193, -159, 0.45, "#27bace");
      path(
        c,
        "M-222 -239L-271 -254L-257 -272ZM-211 -265L-245 -302L-219 -307ZM-183 -277L-182 -316L-161 -308Z",
        "#fa3437",
        4,
      );
      path(c, "M-130 209H156L107 222H-69Z", ink, 5);
    },
  },
  {
    id: "03-kickflip",
    name: "Kickflip",
    lean: 19,
    nod: 20,
    near: side(-147, 5, -72, 117, 17),
    far: side(141, 51, 132, 52, -17),
    silk: [-7, 0.93],
    tail: [p(-84, 151), p(-290, 37), p(-234, -30)],
    style: { expression: "smirk", farHand: spread, nearShoeScale: 1.05 },
    extras(c) {
      board(c);
      path(
        c,
        "M-241 130Q-272 247 -102 287Q-299 258 -241 130ZM90 287Q248 264 244 144Q275 273 90 287Z",
        ink,
        3,
      );
      star(c, 251, 33, 0.66);
      bolt(c, -288, 81, 0.7, -0.38);
      star(c, -195, -188, 0.53, "#27bace");
    },
  },
  {
    id: "04-high-voltage",
    name: "High Voltage",
    lean: -28,
    nod: 10,
    near: side(-128, 56, 174, -62, -50),
    far: side(140, -55, -100, 125, 64),
    silk: [43, 1.04],
    tail: [p(-60, 128), p(-197, 146), p(-252, 41)],
    style: { expression: "focus", nearShoeScale: 1.44 },
    extras(c) {
      path(
        c,
        "M160 -131L164 -212L191 -166L246 -227L236 -169L296 -177L251 -127L317 -101L251 -83L274 -31L206 -68Z",
        "#ffcd35",
        7,
      );
      path(
        c,
        "M122 169Q268 81 243 -60Q300 85 122 169ZM58 168Q186 81 200 -5Q203 83 58 168Z",
        "#fa3437",
        5,
      );
      bolt(c, -278, -89, 0.71, -0.13);
      star(c, 101, -278, 0.63);
    },
  },
  {
    id: "05-off-duty",
    name: "Off Duty",
    lean: -10,
    nod: -13,
    near: side(-96, 114, 79, 117, 9),
    far: side(135, 53, 170, 49, -31),
    silk: [22, 0.98],
    tail: [p(-151, -26), p(-332, -57), p(-250, 119)],
    style: { expression: "shades", nearShoeScale: 1.1 },
    extras(c) {
      radio(c);
      path(
        c,
        "M-302 -17Q-342 12 -316 66M-320 -30Q-372 12 -338 78M208 111Q222 149 191 177M231 104Q255 156 209 198",
        null,
        8,
      );
      star(c, 142, -210, 0.77);
      star(c, 181, -255, 0.48, "#27bace");
      bolt(c, -306, -119, 0.66, -0.15);
    },
  },
  {
    id: "06-air-mail",
    name: "Air Mail",
    lean: 62,
    nod: -16,
    near: side(104, 109, -166, 74, 48),
    far: side(151, -7, -156, -52, 88),
    silk: [-20, 1.28],
    tail: [p(-111, -217), p(-195, -71), p(-298, -200)],
    style: { expression: "laugh", nearHand: mail, armOnTop: true },
    extras(c) {
      path(
        c,
        "M-217 -58L-332 -70L-225 -42ZM-196 19L-328 75L-216 47ZM-62 143L-166 208L-54 161Z",
        ink,
        4,
      );
      bolt(c, -293, 9, 0.87, 0.31);
      star(c, 279, -181, 0.81);
      star(c, 326, -149, 0.42, "#27bace");
      star(c, 99, 146, 0.67);
    },
  },
];

const size = { armScale: 1, legScale: 1, headScale: 1 };
const rig = buildRig(size);
export function poseArt(pose: PrintPose) {
  const { near, far, lean, nod, tail, style } = pose;
  const skeleton = rig.solve({
    hip: p(0, 0),
    lean: rad(lean),
    nod: rad(nod),
    near,
    far,
  });
  const motion = sampleMotion(0, {
    ...size,
    action: "Pose",
    lean,
    stride: 0.875,
    jumpHeight: 224,
  });
  const plate = new SvgPen(),
    guides = new SvgPen();
  pose.extras(plate);
  drawCourier(plate, skeleton, motion, 1, {
    ...style,
    accessories(c, r) {
      local(c, r.hip, 0, () => ribbonTail(c, tail));
      silk(c, r.neck, rad(pose.silk[0]), pose.silk[1]);
    },
  });
  drawBones(guides, skeleton);
  const tilt = (xml: string) =>
    pose.id === "06-air-mail"
      ? '<g transform="rotate(-13)">' + xml + "</g>"
      : xml;
  return {
    art: tilt(plate.content()),
    overlay: tilt(guides.content(false)),
    skeleton,
  };
}
