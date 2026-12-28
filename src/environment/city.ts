import { box, ink, local, oval, path, type Pen } from "../core/ink.ts";
import { mod, point, tau } from "../core/math.ts";
import { track, type Motion } from "../motion/runner.ts";
import { wind } from "./wind.ts";
type CityMotion = Pick<Motion, "time" | "scroll" | "cameraY">;

const skies = {
  Sunset: {
    zenith: "#f25956",
    horizon: "#ffd879",
    sun: "#fff6b2",
    cloud: "#ffdf97",
    shade: "#ffac71",
    far: "#d97770",
    mid: "#895370",
    face: "#b3686b",
    near: "#413251",
    rim: "#ffb55c",
  },
  Day: {
    zenith: "#428ee2",
    horizon: "#9ee6f4",
    sun: "#fff9d6",
    cloud: "#fff8dc",
    shade: "#b0d5ee",
    far: "#86b0d8",
    mid: "#5474a6",
    face: "#7f9ebe",
    near: "#32375f",
    rim: "#ffd880",
  },
  Night: {
    zenith: "#14133c",
    horizon: "#7359ac",
    sun: "#d4ffff",
    cloud: "#776ac4",
    shade: "#5957a1",
    far: "#544785",
    mid: "#302957",
    face: "#4c4382",
    near: "#211d46",
    rim: "#ff91a1",
  },
};
export type Sky = keyof typeof skies;
type Light = (typeof skies)[Sky];
const noise = (seed: number) =>
  mod(Math.sin(seed * 729.28 + 83.34) * 15432.369, 1);

function cumulus(c: Pen, p: Light) {
  // A contiguous silhouette, a broken shadow shelf and tapered streaks.
  path(
    c,
    "M-270 0Q-206 -9 -144 -12Q-140 -37 -102 -32Q-85 -70 -51 -59C-33 -133 54 -154 85 -79Q116 -86 130 -53Q179 -60 200 -19Q229 -17 270 -12L163 -8L197 -3Z",
    p.cloud,
  );
  path(
    c,
    "M-165 -4L-85 -14Q-67 -43 -26 -36Q-20 -85 21 -74Q3 -59 6 -48Q64 -65 78 -32Q133 -40 152 -14L86 -11L111 -6Z",
    p.shade,
  );
  path(
    c,
    "M-226 9L-23 6L-105 14ZM80 8L253 0L203 8ZM-119 -83L-193 -78L-143 -78Z",
    p.cloud,
  );
}
function sky(c: Pen, p: Light, m: CityMotion, breeze: number) {
  const g = c.createLinearGradient(0, 0, 0, 414);
  g.addColorStop(0, p.zenith);
  g.addColorStop(1, p.horizon);
  c.fillStyle = g;
  c.fillRect(0, 0, 1280, 720);
  const sy = 178 + m.cameraY * 0.1;
  oval(c, 982, sy, 119, 119, p.sun);
  for (let i = 0; i < 4; i++) {
    const x =
      [115, 380, 877, 1310][i] +
      Math.sin((tau * m.time) / 8) * 23 -
      breeze * wind(i * 320, m.time) * 18;
    const y = [224, 302, 296, 188][i] + m.cameraY * 0.14;
    local(c, point(x, y), 0, () => cumulus(c, p), [1.43, 0.57, 0.64, 1.17][i]);
  }
  // Distant swifts
  for (let i = 0; i < 5; i++) {
    const x = 784 + i * 34 - 39 * Math.sin((tau * m.time) / 8);
    const y = 91 + Math.cos(i * 2) * 15 + i * 8;
    const flap = 5 + Math.sin(m.time * tau * 3 + i) * 6;
    local(
      c,
      point(x, y),
      -0.2,
      () =>
        path(
          c,
          `M-15 ${-flap}Q-3 -5 0 0Q4 -5 15 ${-flap}Q5 -2 0 4Q-6 -2 -15 ${-flap}`,
          p.mid,
        ),
      i % 2 ? 0.51 : 0.82,
    );
  }
}

function tower(c: Pen, p: Light) {
  path(c, "M-65 0Q-15 -98 -12 -206H12Q15 -98 65 0H46Q0 -118 -46 0Z", p.mid);
  path(
    c,
    "M-38 -80L24 -122L-19 -153L14 -187M38 -80L-24 -122L19 -153L-14 -187M0 -211V-315",
    null,
    4,
    p.mid,
  );
  box(c, -29, -217, 58, 20, p.mid);
  box(c, -25, -213, 50, 5, p.rim);
  box(c, -9, -259, 18, 43, p.mid);
  box(c, -13, -263, 26, 9, p.mid);
  box(c, -35, -96, 70, 9, p.mid);
  oval(c, 0, -315, 3, 3, p.sun);
}

function district(c: Pen, p: Light, layer: number, seed: number) {
  const count = [32, 20, 13][layer],
    width = 1600 / count;
  const color = [p.far, p.mid, p.near][layer];
  if (layer === 1) local(c, point(270, 471), 0, () => tower(c, p));
  for (let index = 0; index < count; index++) {
    const i = index + seed * 37 + layer * 52;
    const x = Math.floor(index * width);
    const top = Math.floor([303, 376, 476][layer] + noise(i) * 118);
    box(c, x, top, width + 2, 800 - top, color);
    box(c, x + 5, top - 14, width * 0.53, 15, color);
    box(c, x + 13, top - 22 - noise(i + 10) * 38, 3, 62, color);
    if (!layer) continue;
    box(c, x, top, width * 0.22, 800 - top, layer === 1 ? p.face : p.mid);
    box(c, x, top, width, 3, p.rim);
    if (layer === 2 && i % 4 === 1) {
      local(c, point(x + 57, top), 0, () => {
        path(c, "M-20 0V-43L20 0V-43L-20 0", null, 5, p.near);
        box(c, -29, -78, 58, 55, p.near);
        path(c, "M-36 -78L0 -98L36 -78Z", p.near);
        box(c, -25, -74, 6, 47, p.mid);
        for (const y of [-64, -37]) box(c, -30, y, 60, 3, ink);
      });
    }
    for (let row = 0; row < 11; row++) {
      const y = top + 12 + row * 20;
      if (y > 720) break;
      for (let col = 0; col < 4; col++) {
        const lit = noise(i * 79 + row * 4 + col) > 0.79;
        box(
          c,
          x + width * 0.3 + col * width * 0.16,
          y,
          width * 0.095,
          layer === 2 ? 10 : 7,
          lit ? p.rim : layer === 2 ? ink : p.face,
        );
      }
    }
  }
}

function layerSpeed(depth: number, loopDistance?: number) {
  return loopDistance
    ? (Math.round((loopDistance * depth) / 1600) * 1600) / loopDistance
    : depth;
}
// Tile only the static architecture. Each depth travels a whole number of tiles per loop.
export function buildCity(light: Sky, seed: number) {
  const p = skies[light];
  const tiles = [0, 1, 2].map((layer) => {
    const tile = document.createElement("canvas");
    tile.width = 1600;
    tile.height = 720;
    district(tile.getContext("2d")!, p, layer, seed);
    return tile;
  });
  return (c: Pen, m: CityMotion, breeze: number, loopDistance?: number) => {
    sky(c, p, m, breeze);
    tiles.forEach((tile, i) => {
      const depth = [0.25, 0.5, 0.75][i];
      const factor = layerSpeed(depth, loopDistance);
      const left = -mod(m.scroll * factor, 1600);
      const y = m.cameraY * [0.21, 0.38, 0.62][i];
      for (let x = left; x < 1280; x += 1600)
        c.drawImage(tile, Math.floor(x), y);
      if (i === 1) wires(c, p, m, breeze, loopDistance);
    });
  };
}

function wires(
  c: Pen,
  p: Light,
  m: CityMotion,
  breeze: number,
  loopDistance?: number,
) {
  const speed = layerSpeed(0.75, loopDistance);
  const start = mod(1156 - speed * m.scroll, 1600);
  const y = 121 + m.cameraY * 0.58;
  for (let i = -1; i <= 1; i++) {
    const x = start + 1600 * i;
    const w = wind(x, m.time) * breeze;
    local(c, point(x, y), 0, () => {
      for (let j = 0; j < 3; j++) {
        const X = j * 37 - 37,
          Y = 25 + 8 * j;
        const a = 142 + j * 24 + 28 * w,
          b = 108 + j * 22 + 32 * breeze * wind(x + 640, m.time, 0.36);
        path(
          c,
          `M${X} ${Y}c490 ${a} 1100 ${b} 1600 0`,
          null,
          j === 0 ? 3 : 1.7,
          p.near,
        );
        box(c, X - 3, Y - 5, 6, 30, p.near);
        box(c, X - 6, Y - 7, 12, 8, p.near);
      }
      box(c, -8, 0, 16, 470, p.near);
      box(c, -8, 0, 3, 470, p.face);
      box(c, -54, 49, 108, 9, p.near);
      box(c, -40, 95, 33, 65, p.near);
      box(c, -42, 99, 35, 5, ink);
      path(
        c,
        "M-43 53L0 91L43 53M-26 102Q-36 47 8 76Q38 84 5 156",
        null,
        4,
        p.near,
      );
    });
  }
}

export function roof(c: Pen, m: CityMotion, hasGap: boolean, light: Sky) {
  const p = skies[light];
  const edge = track.x + (track.takeoff - m.time) * track.speed + 118;
  const next = track.x + (track.landing - m.time) * track.speed - 118;
  c.save();
  c.translate(0, track.ground);
  const slab = (a: number, b: number) => {
    if (b < 0 || a > 1280) return;
    c.save();
    c.beginPath();
    c.rect(a, -29, b - a, 270);
    c.clip();
    box(c, 0, -29, 1280, 265, ink);
    box(c, 0, -23, 1280, 37, p.rim);
    box(c, 0, 18, 1280, 17, p.mid);
    box(c, 0, 50, 1280, 205, p.near);
    box(c, 0, -13, 1280, 6, p.face);
    for (let x = -mod(m.scroll, 200); x < 1400; x += 200) {
      path(c, `M${x} -22l-26 37v18M${x - 22} 50v150`, null, 4, ink);
      box(c, x + 12, 66, 113, 14, ink);
      box(c, x + 12, 67, 75, 3, p.mid);
      box(c, x + 38, 2, 83, 3, p.face);
      oval(c, x + 147, 27, 4, 4, ink);
    }
    box(c, a, -29, 6, 252, ink);
    box(c, b - 6, -29, 6, 252, ink);
    c.restore();
  };
  if (hasGap) {
    slab(-2000, edge);
    slab(next, 4000);
  } else slab(-2000, 4000);
  c.restore();
}
