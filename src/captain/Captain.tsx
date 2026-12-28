import { useLayoutEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { box, oval, trace, type Pen } from "../core/ink.ts";
import { point } from "../core/math.ts";
import { rigAt, bind, mount, type Settings, type Rig } from "./rig.ts";
import { head } from "./head.ts";
import { legs } from "./legs.ts";
import { belt, suit } from "./suit.ts";
import { freeArm, raisedArm } from "./arms.ts";
import { shield } from "./Shield.ts";
import { ink, ice } from "./palette.ts";

export function paper() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 256;
  const ctx = tile.getContext("2d")!,
    im = ctx.createImageData(256, 256);
  let state = 1984;
  for (let i = 0; i < im.data.length; i += 4) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const v = state >>> 31 ? 255 : 0;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = v;
    im.data[i + 3] = (state >>> 23) % 82;
  }
  ctx.putImageData(im, 0, 0);
  return tile;
}
function actor(c: Pen, r: Rig, bones: boolean) {
  legs(c, r);
  freeArm(c, r);
  mount(c, r.hip, bind.hip, r.lean, () => {
    c.translate(630, 1300);
    c.scale(1, 1 + 0.009 * r.wind);
    c.translate(-630, -1300);
    suit(c);
  });
  mount(c, r.hip, bind.hip, r.lean * 0.25, () => belt(c));
  mount(c, r.head, bind.head, r.lean * 0.29 - 0.025 * r.wind, () =>
    head(c, r.blink, r.hit),
  );
  raisedArm(c, r);
  shield(c, r);
  if (bones) {
    for (const [index, chain] of [
      r.left,
      r.right,
      r.shield,
      r.fist,
    ].entries()) {
      const joints = [chain.base, chain.joint, chain.tip];
      if (chain === r.shield) joints.push(r.disc);
      trace(c, joints, ink, 17);
      trace(c, joints, index % 2 ? "#ffaf42" : "#4cffe3", 9);
      for (const j of joints) oval(c, j.x, j.y, 16, 16, ice, 5);
    }
  }
}
export function Captain(s: Settings) {
  const frame = useCurrentFrame(),
    { width, height, fps } = useVideoConfig();
  const canvas = useRef<HTMLCanvasElement>(null),
    noise = useRef<HTMLCanvasElement | null>(null);
  useLayoutEffect(() => {
    const c = canvas.current!.getContext("2d")!,
      r = rigAt(frame / fps, s.action);
    c.save();
    c.clearRect(0, 0, width, height);
    c.lineJoin = "round";
    c.lineCap = "round";
    if (s.background === "Studio") {
      const bg = c.createRadialGradient(
        width * 0.58,
        height * 0.35,
        0,
        width * 0.55,
        height * 0.35,
        height * 0.77,
      );
      bg.addColorStop(0, "#ffffef");
      bg.addColorStop(0.5, "#eae4db");
      bg.addColorStop(1, "#93a6b8");
      c.fillStyle = bg;
      c.fillRect(0, 0, width, height);
    }
    const close = s.framing === "Face",
      mid = s.framing === "Portrait";
    const scale = close
      ? 3.3
      : mid
        ? 1.56
        : r.raised
          ? 1
          : s.action === "Run"
            ? 0.71
            : s.action === "Jump"
              ? 0.84
              : 0.96 - 0.16 * r.hit;
    const center = close
      ? r.head
      : mid
        ? point(r.head.x, 744 + r.hip.y - 1300)
        : point(626 + r.hit * 71, r.raised ? 1230 : 1370 - r.lift * 2.3);
    c.translate(width / 2, height / 2);
    c.scale(scale, scale);
    c.translate(-center.x, -center.y);
    if (s.background === "Studio") {
      box(c, -1800, 2010, 4700, 2010, "#93a6b857");
      oval(c, 763, 2339, 729, 64, "#35485b36");
      oval(c, r.left.tip.x, 2381, 206, 29, "#12182856");
      oval(c, r.right.tip.x + 83, 2261, 221, 23, "#12182856");
    }
    actor(c, r, s.showBones);
    c.restore();
    if (s.grain) {
      noise.current ??= paper();
      c.save();
      c.globalCompositeOperation = "source-atop";
      c.globalAlpha = 0.45 * s.grain;
      c.fillStyle = c.createPattern(noise.current, "repeat")!;
      c.fillRect(0, 0, width, height);
      c.restore();
    }
  }, [frame, width, height, fps, s]);
  return (
    <canvas ref={canvas} width={width} height={height} data-frame={frame} />
  );
}
