import { useRef, useLayoutEffect } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { box, oval, type Pen } from "../core/ink.ts";
import { mod } from "../core/math.ts";
import { buildCity, roof } from "../environment/city.ts";
import { track } from "../motion/runner.ts";
import { profileAt, type ProfileSettings } from "./profileRig.ts";
import { drawProfile } from "./profileArt.ts";
import { paper } from "./Captain.tsx";
import { ice, ink, studio } from "./palette.ts";

function streaks(c: Pen, seconds: number, run: number) {
  if (!run) return;
  const { p } = studio(c);
  c.save();
  c.globalAlpha = run * 0.47;
  for (let i = 0; i < 28; i++) {
    const x = mod(i * 121 - seconds * 1536, 1536) - 256;
    const y = mod(i * 283, 508) + 38;
    p(`M${x} ${y}l240 -2l-103 3Z`, i % 4 ? ice : ink);
  }
  c.restore();
}

export function CaptainSide(s: ProfileSettings) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const noise = useRef<HTMLCanvasElement | null>(null);
  const city = useRef<ReturnType<typeof buildCity> | null>(null);
  const frame = useCurrentFrame(),
    { width, height, fps } = useVideoConfig();
  useLayoutEffect(() => {
    const c = canvas.current!.getContext("2d")!;
    const r = profileAt(frame / fps, s.action);
    const { loopDistance } = r;
    const m = {
      time: (r.time * 8) / 12,
      scroll: r.scroll,
      cameraY: r.lift * 0.92,
    };
    c.clearRect(0, 0, width, height);
    c.save();
    c.scale(width / 1280, height / 720);
    c.lineCap = "round";
    c.lineJoin = "round";
    if (s.background === "Skyline") {
      city.current ??= buildCity("Sunset", 12);
      city.current(c, m, 0.6, loopDistance);
      streaks(c, r.time, r.run);
    } else if (s.background === "Studio") {
      const { g } = studio(c);
      c.fillStyle = g(0, 0, 0, 720, "#cbd3df", "#fff8e7", "#c2c2c5");
      c.fillRect(0, 0, 1280, 720);
      box(c, 0, track.ground - 34 + m.cameraY, 1280, 200, "#8799aa55");
    }
    c.translate(0, m.cameraY);
    if (s.background === "Skyline") roof(c, m, false, "Sunset");
    c.translate(561 - r.run * 49, track.ground);
    if (s.background !== "Transparent") {
      oval(c, 12, 3, 200 - r.lift * 0.42, 11, "#130f2266");
      for (const leg of [r.near, r.far]) {
        const strength = Math.max(0, 1 + (leg.tip.y + 32) / 32);
        c.globalAlpha = strength;
        oval(c, leg.tip.x + 21, 1, 58, 6, "#04051399");
      }
      c.globalAlpha = 1;
    }
    drawProfile(c, r, s.showBones);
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
  }, [frame, fps, width, height, s]);
  return (
    <canvas ref={canvas} width={width} height={height} data-frame={frame} />
  );
}
