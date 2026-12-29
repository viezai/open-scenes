import { useLayoutEffect, useRef } from "react";
import { Composition, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { box, local, oval, type Pen } from "../../core/ink.ts";
import { point, mod, mix, smooth, tau } from "../../core/math.ts";
import { drawBones } from "../../rig/overlay.ts";
import { createPrint, fallback } from "../../shaders/print.ts";
import { arm, hand, leg } from "../armor.ts";
import { black, white, inkPen } from "../ink.ts";
import type { Performance } from "../motion.ts";
import { impactFX } from "../powers.ts";
import { characters } from "./generated.ts";
import { paints, costumes, play, stageSchema, type Character } from "./spec.ts";
import { coat, portrait, trail, trim } from "./costume.ts";
import { maul, flock } from "./weapons.ts";

type Options = z.infer<typeof stageSchema>;
export function characterArt(c: Pen, s: Character, m: Performance, o: Options) {
  const a = paints[s.palette],
    build = costumes[s.build],
    { rig } = m;
  trail(c, m, s);
  arm(c, m, false, a, build.arm);
  leg(c, m, false, a, build.leg);
  leg(c, m, true, a, build.leg);
  coat(c, m, s);
  arm(c, m, true, a, build.arm);
  trim(c, m, s);
  portrait(c, m, s);
  if (s.weapon === "Maul") maul(c, m, s, o.effects);
  hand(c, rig.near.arm.tip, false);
  hand(c, rig.far.arm.tip, s.weapon === "Flock", a.shade);
  if (s.weapon === "Flock") flock(c, m, s, o.effects);
  if (o.effects) impactFX(c, { ...m, flash: 0 });
  if (o.showBones) drawBones(c, rig);
}

function scenery(
  c: Pen,
  w: number,
  ground: number,
  s: Character,
  m: Performance,
  o: Options,
  scale: number,
) {
  if (o.background === "Transparent") return;
  const a = paints[s.palette],
    p = inkPen(c);
  const scroll = (period: number, speed: number) =>
    (m.travel / m.cycles) * Math.round((m.cycles * speed) / period) * period;
  if (o.background === "Grid") {
    box(c, 0, 0, w, 1080, "#192335");
    for (let i = 0; i < w; i += 40) box(c, i, 0, 1, 1080, "#37435b");
    for (let i = ground % 40; i < 1080; i += 40) box(c, 0, i, w, 1, "#37435b");
    box(c, 0, ground, w, 3, a.light);
    return;
  }
  const g = c.createLinearGradient(0, 0, 0, ground);
  g.addColorStop(0, a.shade);
  g.addColorStop(0.46, a.sky);
  g.addColorStop(1, a.haze);
  c.fillStyle = g;
  c.fillRect(0, 0, w, 1080);
  oval(c, w * 0.52, 418, 304, 304, a.haze);
  c.save();
  c.globalAlpha = 0.36;
  c.beginPath();
  for (let x = 0; x < w; x += 11)
    for (let i = 0; i < 28; i++) {
      const y = 10 * i + (x % 2) * 5,
        r = 4.5 * (1 - i / 28);
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, tau);
    }
  c.fillStyle = black;
  c.fill();
  c.restore();
  for (let i = 0; i < 22; i++) {
    const x = mod(i * 517 - scroll(w + 400, 170), w + 400) - 400;
    local(c, point(x, 134 + mod(i * 67, 525)), -0.1, () =>
      p("M0 0L297 -6L215 -1L385 0L182 5Z", a.haze),
    );
  }
  for (let i = -1; i < w / 580 + 1; i++) {
    local(c, point(i * 580 - mod(scroll(580, 133), 580), ground), 0, () => {
      p(
        "M-10 0V-132L73 -251L109 -224L267 -426L431 -233L479 -292L600 -140V0Z",
        a.shade,
      );
      p(
        "M64 -180L264 -422L314 -359L275 -380L309 -288L249 -349L195 -247L211 -308L165 -266L117 -203L123 -226ZM424 -217L479 -289L532 -220L485 -247L490 -216L462 -256Z",
        a.haze,
      );
      p(
        "M264 -411L401 -227L348 -259L322 -265L365 -182L248 -312L225 -272Z",
        a.base,
      );
    });
  }
  for (let i = -1; i < w / 62 + 2; i++) {
    const x = i * 62 - (mod(scroll(496, 313), 496) % 62);
    const height =
      120 + 85 * Math.sin(((i + Math.floor(scroll(496, 313) / 62)) * tau) / 8);
    local(c, point(x, ground), 0, () => {
      c.scale(1, height / 148);
      p(
        "M0 -148L17 -96L8 -98L32 -63L17 -65L48 -17L38 0H-42L-47 -17L-14 -68L-33 -58L-8 -99L-19 -95Z",
      );
    });
  }
  box(c, 0, ground - 16, w, 220, black);
  box(c, 0, ground - 9, w, 32, a.base);
  for (let i = -1; i < w / 128 + 1; i++) {
    const left = i * 128 - mod(scroll(128, 384 * scale), 128);
    local(c, point(left, ground - 10), 0, () =>
      p("M0 1L128 0L120 6L49 5L20 18L28 6Z", a.light),
    );
  }
  if (o.effects) {
    for (let i = 0; i < 52; i++) {
      const x = mod(i * 199 - (m.time * w) / 6 - scroll(w, 305), w);
      const y = mod(i * 223 + (m.time * ground) / 6, ground);
      local(
        c,
        point(x, y),
        -0.2,
        () => p("M-5 -1L6 -3L2 2L-3 3Z", white),
        0.42 + (i % 3) * 0.26,
      );
    }
  }
}

function panel(c: Pen, w: number, s: Character, m: Performance, o: Options) {
  const { run, attack, lift, jumpCamera } = m;
  const clear = o.background === "Transparent",
    titles = o.titles && !clear;
  const ground = titles ? 875 : 937;
  const fight = smooth(0, 0.66, attack) * smooth(2.5, 1.6, attack);
  const maul = s.weapon === "Maul";
  const base = clear ? 1.27 : titles ? 1.73 : 1.84;
  const scale = clear
    ? base
    : base -
      (maul ? 0.58 : 0.34) * jumpCamera -
      (maul ? 0.48 : 0.17) * fight -
      0.12 * run;
  const x = clear
    ? w * 0.5
    : w * 0.5 +
      (maul ? 55 : -4) -
      run * 21 -
      mix(0, maul ? 161 : 132, m.hit) -
      m.charge * 12;
  scenery(c, w, ground, s, m, o, scale);
  c.save();
  c.translate(x, ground);
  c.scale(scale, scale);
  if (!clear) oval(c, 0, 4, 156 - lift * 0.43, 11, "#0b091cc9");
  if (o.effects && maul)
    c.translate(3 * Math.sin(m.time * 142) * m.flash, 4 * m.flash);
  characterArt(c, s, m, o);
  c.restore();
  if (titles) {
    const a = paints[s.palette];
    box(c, 0, 916, w, 164, black);
    local(c, point(w / 2, 997), 0, () => {
      c.textAlign = "center";
      c.font = "bold 25px Arial";
      c.letterSpacing = "6px";
      c.fillStyle = a.haze;
      c.fillText(m.stage.toUpperCase(), 0, 49);
      c.transform(1, 0, -0.17, 1, 0, 0);
      c.font = "96px Impact, sans-serif";
      c.letterSpacing = "3px";
      c.fillStyle = a.sky;
      c.fillText(s.name.toUpperCase(), -4, 5, w - 90);
      c.fillStyle = white;
      c.fillText(s.name.toUpperCase(), 0, 0, w - 90);
    });
  }
}

// One canvas per composition, one motion sample per character. No per-character components.
const controls = stageSchema.extend({
  members: z
    .array(z.enum(characters.map((s) => s.id) as [string, ...string[]]))
    .min(1),
});
function Workshop(props: z.infer<typeof controls>) {
  const canvas = useRef<HTMLCanvasElement>(null),
    shader = useRef<ReturnType<typeof createPrint> | undefined>(undefined);
  const frame = useCurrentFrame(),
    { width, height, fps } = useVideoConfig();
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
    const rows = Math.ceil(Math.sqrt(props.members.length / 2));
    const columns = Math.ceil(props.members.length / rows);
    const factor = 1 / rows;
    props.members.forEach((id, i) => {
      const member = characters.find((x) => x.id === id);
      if (!member) return;
      const row = Math.floor(i / columns),
        col = i % columns;
      const count = Math.min(columns, props.members.length - row * columns);
      const w = width / (factor * count);
      c.save();
      c.translate((width * col) / count, row * height * factor);
      c.scale(factor, factor);
      c.beginPath();
      c.rect(0, 0, w, 1080);
      c.clip();
      panel(c, w, member, play(member, props.action, frame / fps), props);
      if (col && props.background !== "Transparent")
        box(c, 0, 0, 8, 1080, black);
      c.restore();
    });
    c.canvas.dataset.shader = "off";
    if (props.print && props.background === "Fjord") {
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
export function WorkshopCompositions() {
  const common = {
    component: Workshop,
    schema: controls,
    width: 1920,
    height: 1080,
    fps: 30,
    durationInFrames: 360,
  };
  const defaults: Options = {
    action: "Showcase",
    background: "Fjord",
    effects: true,
    showBones: false,
    titles: true,
    print: 0.46,
  };
  return (
    <>
      <Composition
        id="HeroGrid"
        {...common}
        defaultProps={{ ...defaults, members: characters.map((s) => s.id) }}
      />
      {characters.map((s) => (
        <Composition
          key={s.id}
          id={s.id}
          {...common}
          defaultProps={{ ...defaults, members: [s.id] }}
        />
      ))}
    </>
  );
}
