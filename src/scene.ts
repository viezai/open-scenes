import { box, ink, oval, path, paper, type Pen } from "./core/ink.ts";
import { mod } from "./core/math.ts";
import { buildCity, roof } from "./environment/city.ts";
import { drawCourier } from "./character/courier.ts";
import { track, sampleMotion, type Motion } from "./motion/runner.ts";
import { buildRig } from "./rig/builder.ts";
import { drawBones } from "./rig/overlay.ts";
import { createPrint, fallback } from "./shaders/print.ts";
import type { Settings } from "./settings.ts";

function grid(c: Pen, cameraY: number) {
  box(c, 0, 0, 1280, 720, "#e2e5de");
  for (let x = 0; x <= 1280; x += 32) box(c, x, 0, 1, 720, "#c8cfc9");
  for (let y = 0; y <= 720; y += 32) box(c, 0, y, 1280, 1, "#c8cfc9");
  box(c, 0, track.ground + cameraY, 1280, 3, ink);
}
function accents(c: Pen, m: Motion) {
  for (let i = 0; i < 20; i++) {
    const x = mod(i * 461 - m.scroll * 1.6, 1280);
    const y = mod(i * 137, 475) + 65;
    const size = ((i % 4) + 1) * (20 + 18 * m.air);
    path(c, `M${x} ${y}l${size} -3l${size * 0.3} 2Z`, i % 3 ? paper : ink);
  }
}
function dust(c: Pen, m: Motion) {
  const impact = m.time - track.landing;
  if (impact < 0 || impact > 0.4) return;
  c.save();
  c.globalAlpha = 1 - impact / 0.4;
  for (let i = 0; i < 12; i++) {
    const x = track.x - impact * (track.speed + i * 41);
    const y = track.ground - impact * (300 + (i % 4) * 120) + 920 * impact ** 2;
    oval(c, x, y, 6 + i * 1.4, 6 + i, paper, 3);
  }
  c.restore();
}

export function createScene(c: Pen) {
  const { width, height } = c.canvas;
  let city: ReturnType<typeof buildCity> | undefined;
  let key = "";
  let print: ReturnType<typeof createPrint> | undefined;
  return {
    draw(seconds: number, s: Settings) {
      const m = sampleMotion(seconds, s);
      const rig = buildRig(s).solve(m.pose);
      const studio = s.backdrop === "Grid";
      c.save();
      c.scale(width / 1280, height / 720);
      c.lineJoin = "round";
      c.lineCap = "round";
      if (studio) grid(c, m.cameraY);
      else {
        const id = s.sky + "-" + s.seed;
        if (!city || key !== id) {
          city = buildCity(s.sky, s.seed);
          key = id;
        }
        city(c, m, s.wind);
        if (s.action !== "Pose") accents(c, m);
      }
      c.translate(studio ? 640 - track.x : 0, m.cameraY);
      if (!studio) roof(c, m, s.action === "Chase", s.sky);
      if (s.showCharacter) {
        c.save();
        c.globalAlpha = 0.75 * Math.max(0, 1 - m.lift / 28);
        oval(c, track.x, track.ground, 145, 11, ink);
        c.restore();
        if (!studio && s.action === "Chase") dust(c, m);
        drawCourier(c, rig, m, s.wind);
      }
      if (s.showBones) drawBones(c, rig);
      c.restore();
      c.canvas.dataset.shader = "off";
      if (s.print > 0) {
        if (print === undefined) print = createPrint(width, height);
        const spacing = (s.dotSize * width) / 1280;
        const gpu = print?.apply(c, s.print, spacing);
        if (!gpu) fallback(c, s.print, spacing);
        c.canvas.dataset.shader = gpu ? "webgl2" : "canvas";
      }
    },
    dispose() {
      print?.dispose();
    },
  };
}
