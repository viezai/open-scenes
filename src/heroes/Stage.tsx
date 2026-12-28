import { useLayoutEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { box, local, oval, type Pen } from "../core/ink.ts";
import { mix, mod, point, smooth, tau } from "../core/math.ts";
import { drawBones } from "../rig/overlay.ts";
import { createPrint, fallback } from "../shaders/print.ts";
import {
  perform,
  roster,
  type Performance,
  type CastSettings,
} from "./motion.ts";
import { black, white, colors, inkPen } from "./ink.ts";
import { arm, leg, torso, mantle, hand } from "./armor.ts";
import { face, plume } from "./faces.ts";
import { saber, shield, spell, impactFX } from "./powers.ts";

export function drawActor(c: Pen, m: Performance, s: CastSettings) {
  const { rig, hero } = m;
  mantle(c, m);
  plume(c, m);
  arm(c, m, false);
  leg(c, m, false);
  leg(c, m, true);
  torso(c, m);
  face(c, m, s.expression);
  arm(c, m, true);
  if (hero === "Tempest") saber(c, m, s.effects);
  hand(c, rig.near.arm.tip, false);
  hand(c, rig.far.arm.tip, hero === "Sovereign");
  if (hero === "Vanguard") shield(c, m, s.effects);
  if (hero === "Sovereign") spell(c, m, s.effects);
  if (s.effects) impactFX(c, m);
  if (s.showBones) drawBones(c, rig);
}

const runScale = (hero: Performance["hero"]) =>
  hero === "Vanguard" ? 1.32 : hero === "Tempest" ? 1.16 : 1.22;
function arena(c: Pen, w: number, m: Performance, ground: number) {
  const { hero, travel, cycles, run, time, flash } = m,
    a = colors[hero],
    p = inkPen(c);
  // Each layer completes a whole number of periods at the loop boundary.
  const scrollFor = (speed: number, period: number) =>
    (travel / cycles) *
    Math.max(1, Math.round((cycles * speed) / period)) *
    period;
  const sky = c.createLinearGradient(0, 0, 0, ground);
  sky.addColorStop(0, a.shade);
  sky.addColorStop(0.43, a.sky);
  sky.addColorStop(1, a.haze);
  c.fillStyle = sky;
  c.fillRect(0, 0, w, 1080);
  const x = w / 2;
  oval(c, x, 406, 256, 256, a.haze);
  c.save();
  c.globalAlpha = 0.47;
  c.beginPath();
  for (let col = 0; col < w / 11; col++)
    for (let i = 0; i < 32; i++) {
      const r = (1 - i / 32) * 4;
      c.moveTo(col * 11 + r, i * 10 + (col % 2) * 5);
      c.arc(col * 11, i * 10 + (col % 2) * 5, r, 0, tau);
    }
  c.fillStyle = black;
  c.fill();
  c.restore();
  c.save();
  c.globalAlpha = 0.74;
  for (let i = 0; i < 18; i++) {
    const y = mod(i * 247, 547) + 135,
      left = mod(i * 481 - scrollFor(83, w + 410), w + 410) - 410;
    local(c, point(left, y), run ? -0.02 : -0.16, () =>
      p("M0 0L245 -5L190 0L386 0L163 7Z", a.haze),
    );
  }
  c.restore();
  for (let layer = 0; layer < 2; layer++) {
    c.save();
    c.globalAlpha = layer ? 0.83 : 0.34;
    const tiles = layer ? 9 : 6,
      scroll = scrollFor(layer ? 150 : 55, 75 * tiles);
    for (let i = -1; i < w / 75 + 2; i++) {
      const n = mod(i + Math.floor(scroll / 75), tiles);
      const h = 75 + mod(n * 97 + layer * 183, 174);
      const left = i * 75 - mod(scroll, 75);
      local(c, point(left, ground), 0, () => {
        p(`M0 0V-${h}l28 -12v-28h8v22l35 4V0Z`, black);
        for (let j = 0; j < 5; j++)
          box(c, 6 + j * 9, -h + 8, 4, 9 + mod(j * n, 27), a.sky);
        box(c, 67, -h, 3, h, a.sky);
      });
    }
    c.restore();
  }
  box(c, 0, ground - 23, w, 250, black);
  box(c, 0, ground - 19, w, 56, a.shade);
  for (let i = -1; i < w / 128 + 1; i++) {
    const left =
      i * 128 -
      mod(scrollFor(384 * (w < 1000 ? runScale(hero) : 1.72), 128), 128);
    local(c, point(left, ground - 17), 0, () =>
      p("M0 0H127L110 3H32L18 22H2L13 4H0Z", a.base),
    );
  }
  if (run > 0) {
    c.save();
    c.globalAlpha = run * 0.65;
    for (let i = 0; i < 32; i++) {
      const left = mod(i * 207 - time * (w + 360), w + 360) - 360;
      local(c, point(left, 107 + mod(i * 83, 713)), 0, () =>
        p("M0 0L352 -2L230 2Z", i % 3 ? white : black),
      );
    }
    c.restore();
  }
  if (flash > 0) {
    c.save();
    c.globalAlpha = flash * 0.39;
    box(c, 0, 0, w, ground, white);
    c.restore();
  }
}

function title(c: Pen, w: number, m: Performance) {
  const a = colors[m.hero],
    i = roster.indexOf(m.hero);
  const x = w / 2;
  box(c, 0, 914, w, 166, black);
  local(c, point(x, 0), 0, () => {
    c.textAlign = "center";
    c.fillStyle = a.haze;
    c.font = "bold 25px Arial";
    c.letterSpacing = "5px";
    c.fillText("0" + (i + 1) + "   /   " + m.stage.toUpperCase(), 0, 1045);
    c.transform(1, 0, -0.16, 1, 156, 0);
    c.letterSpacing = "2px";
    c.font = "96px Impact, sans-serif";
    c.fillStyle = a.sky;
    c.fillText(m.hero.toUpperCase(), -4, 1001, 540);
    c.fillStyle = white;
    c.fillText(m.hero.toUpperCase(), 0, 996, 540);
  });
}

function panel(c: Pen, w: number, m: Performance, s: CastSettings) {
  const trio = w < 1000,
    { hero, run, attack, lift, time } = m;
  const t = hero === "Tempest",
    v = hero === "Vanguard",
    solo = s.background === "Transparent";
  const ground = solo ? 929 : s.titles ? 870 : 942;

  const fight = smooth(0, 0.66, attack) * smooth(2.5, 1.6, attack);
  const jump = m.jumpCamera;
  const strike = m.hit;
  const normal = v ? 1.55 : t ? 1.51 : 1.53;
  const moving = mix(
    mix(normal, runScale(hero), run),
    v ? 1.24 : t ? 1.09 : 1.22,
    jump,
  );
  const scale = solo
    ? trio
      ? 0.84
      : 1.22
    : trio
      ? mix(moving, v ? 1.27 : t ? 1.16 : 1.27, fight)
      : 1.72 - (t ? 0.59 : 0.38) * jump - (t ? 0.34 : 0.04) * fight;
  const restX = v ? 326 : t ? 413 : 314;
  const moveX = mix(
    mix(restX, v ? 317 : t ? 420 : 330, run),
    v ? 294 : t ? 350 : 300,
    jump,
  );
  const actionX = mix(v ? 393 : t ? 386 : 344, v ? 200 : t ? 188 : 282, strike);
  const x = solo
    ? w / 2
    : trio
      ? mix(moveX, actionX, fight)
      : w / 2 - 100 * strike;
  if (!solo) arena(c, w, m, ground);
  c.save();
  c.translate(x, ground);
  c.scale(scale, scale);
  if (!solo) {
    c.globalAlpha = 0.85 - (0.55 * lift) / 160;
    oval(c, 0, 3, 136 - lift * 0.37, 11, black);
    c.globalAlpha = 1;
  }
  if (s.effects && m.flash > 0)
    c.translate(
      3 * Math.sin(time * 119) * m.flash,
      2 * Math.sin(time * 73) * m.flash,
    );
  drawActor(c, m, s);
  c.restore();
  if (s.titles && !solo) title(c, w, m);
}

export function Cast(props: CastSettings) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame(),
    { width, height, fps } = useVideoConfig();
  const shader = useRef<ReturnType<typeof createPrint> | undefined>(undefined);
  useLayoutEffect(
    () => () => {
      shader.current?.dispose();
      shader.current = undefined;
    },
    [width, height],
  );
  useLayoutEffect(() => {
    const c = canvas.current!.getContext("2d")!;
    c.clearRect(0, 0, width, height);
    c.lineJoin = "round";
    c.lineCap = "round";
    const actors = props.view === "Trio" ? roster : [props.view];
    const w = width / actors.length;
    actors.forEach((hero, i) => {
      c.save();
      c.translate(i * w, 0);
      c.beginPath();
      c.rect(0, 0, w, height);
      c.clip();
      panel(c, w, perform(hero, props.action, frame / fps), props);
      if (i && props.background === "Arena") box(c, 0, 0, 7, height, black);
      c.restore();
    });
    c.canvas.dataset.shader = "off";
    if (props.print > 0 && props.background === "Arena") {
      if (shader.current === undefined)
        shader.current = createPrint(width, height);
      const gpu = shader.current?.apply(c, props.print, 5);
      if (!gpu) fallback(c, props.print, 5);
      c.canvas.dataset.shader = gpu ? "webgl2" : "canvas";
    }
  }, [frame, width, height, fps, props]);
  return (
    <canvas ref={canvas} width={width} height={height} data-frame={frame} />
  );
}
