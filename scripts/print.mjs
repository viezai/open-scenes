import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";
import { crc32 } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { poses, poseArt } from "../src/print/poses.ts";
import assert from "node:assert/strict";

const root = "prints";
const proof = process.argv.includes("--proof");
mkdirSync(root, { recursive: true });
const svg = (size, content, extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${size}" ${extra}>${content}</svg>`;
const raster = (source, width, fonts = false) =>
  new Resvg(source, {
    fitTo: { mode: "width", value: width },
    font: { loadSystemFonts: fonts },
  }).render();

function bounds(art) {
  const size = 1024;
  const { pixels } = raster(svg("-512 -512 1024 1024", art), size);
  let l = size,
    t = size,
    r = 0,
    b = 0;
  for (let i = 3; i < pixels.length; i += 4) {
    if (!pixels[i]) continue;
    const n = (i - 3) / 4,
      x = n % size,
      y = Math.floor(n / size);
    l = Math.min(l, x);
    t = Math.min(t, y);
    r = Math.max(r, x);
    b = Math.max(b, y);
  }
  assert(l > 0 && t > 0 && r < size - 1 && b < size - 1 && r > l && b > t);
  const pad = 10;
  return {
    x: l - size / 2 - pad,
    y: t - size / 2 - pad,
    w: r - l + 1 + 2 * pad,
    h: b - t + 1 + 2 * pad,
  };
}
// pHYs, 300 dpi at 12 inches on the long edge.
function density(png) {
  const chunk = Buffer.alloc(21);
  chunk.writeUInt32BE(9);
  chunk.write("pHYs", 4);
  chunk.writeUInt32BE(11811, 8);
  chunk.writeUInt32BE(11811, 12);
  chunk[16] = 1;
  chunk.writeUInt32BE(crc32(chunk.subarray(4, 17)), 17);
  return Buffer.concat([png.subarray(0, 33), chunk, png.subarray(33)]);
}

const designs = poses.map((pose) => {
  const { art, overlay } = poseArt(pose);
  const { x, y, w, h } = bounds(art);
  const length = Math.max(w, h);
  const mm = (n) => ((304.8 * n) / length).toFixed(3);
  const file = svg(
    [x, y, w, h].join(" "),
    art,
    `width="${mm(w)}mm" height="${mm(h)}mm"`,
  );
  assert(!/NaN|Infinity|<image|<text|<filter|href=/.test(file));
  if (!proof) {
    const image = new Resvg(file, {
      fitTo: { mode: w >= h ? "width" : "height", value: 3600 },
      font: { loadSystemFonts: false },
    }).render();
    const bytes = density(image.asPng());
    const pixels = PNG.sync.read(bytes);
    assert.equal(Math.max(pixels.width, pixels.height), 3600);
    const { width, height, data } = pixels;
    const transparent = (x, y) => data[(y * width + x) * 4 + 3] === 0;
    for (let i = 0; i < width; i++)
      assert(transparent(i, 0) && transparent(i, height - 1));
    for (let i = 0; i < height; i++)
      assert(transparent(0, i) && transparent(width - 1, i));
    console.log(pose.id, image.width, image.height);
    writeFileSync(root + "/" + pose.id + ".svg", file);
    writeFileSync(root + "/" + pose.id + ".png", bytes);
  }
  return { pose, art, overlay, x, y, w, h };
});

function sheet(rig) {
  let page = '<rect width="1800" height="1500" fill="#20212b"/>';
  page +=
    '<path fill="#ffcd35" d="M55 50h22l-14 44H41ZM86 50h22L94 94H72ZM117 50h22L125 94H103Z"/>';
  const label = (x, y, text, color, size, anchor = "start") =>
    `<text x="${x}" y="${y}" font-family="Arial" font-size="${size}" fill="${color}" font-weight="bold" text-anchor="${anchor}" letter-spacing="2">${text}</text>`;
  page +=
    label(162, 93, "ROOFTOP COURIER", "#fff2cf", 56) +
    label(
      1746,
      87,
      rig ? "RIG STUDY   /   IK" : "T-SHIRT SERIES    /    01",
      "#ffcd35",
      24,
      "end",
    );
  page +=
    '<path d="M50 134H1750M50 799H1750" stroke="#555260" stroke-width="2"/>';
  designs.forEach(({ art, pose, overlay, x, y, w, h }, i) => {
    const center = 321 + (i % 3) * 579,
      top = 158 + Math.floor(i / 3) * 666;
    const scale = Math.min(518 / w, 529 / h);
    const body = art.replace(/ id="[^"]+"/g, "");
    page += `<g transform="translate(${center} ${top + 265}) scale(${scale}) translate(${-x - w / 2} ${-y - h / 2})"><g opacity="${rig ? 0.4 : 1}">${body}</g>${rig ? overlay.replace(/ id="[^"]+"/g, "") : ""}</g>`;
    page += label(
      center,
      top + 586,
      "0" + (i + 1) + "    /    " + pose.name.toUpperCase(),
      "#fff2cf",
      26,
      "middle",
    );
  });
  writeFileSync(
    root + (rig ? "/rig-study.png" : "/collection.png"),
    raster(svg("0 0 1800 1500", page), 1800, true).asPng(),
  );
}
sheet(false);
sheet(true);
