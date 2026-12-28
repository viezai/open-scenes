import type { VectorPen } from "../core/ink.ts";
import type { Point } from "../core/math.ts";

// Flat spot-like colors shared across all six transfers. No opacity or raster effects.
const colors: Record<string, string> = {
  "#171629": "#13152a",
  "#24213b": "#13152a",
  "#5f3442": "#13152a",
  "#ff9728": "#ff9327",
  "#fb822a": "#ff9327",
  "#ffae2b": "#ff9327",
  "#f7994a": "#ff9327",
  "#df4c24": "#d34128",
  "#df5628": "#d34128",
  "#9f3826": "#a52935",
  "#d45731": "#d34128",
  "#ab1737": "#a52935",
  "#713c36": "#a52935",
  "#ffdb57": "#ffce38",
  "#ffcd35": "#ffce38",
  "#ffe979": "#fff2cf",
  "#fa3437": "#f33636",
  "#ff7051": "#f33636",
  "#ff7450": "#ff9327",
  "#28346b": "#293774",
  "#414574": "#405abd",
  "#4556ab": "#405abd",
  "#2267d9": "#245ce0",
  "#67baff": "#49dce0",
  "#226393": "#245ce0",
  "#47e0e5": "#49dce0",
  "#27bace": "#49dce0",
  white: "#fff2cf",
  "#fff5d9": "#fff2cf",
  "#ddcdbe": "#f3bb89",
  "#d3b49d": "#f3bb89",
  "#ccc0b9": "#f3bb89",
};
const number = (n: number) => Number(n.toFixed(3));
const tone = (c: string) => colors[c] ?? c;

export class SvgPen implements VectorPen {
  private parts: string[] = [];
  private outline: string[] = [];
  private zoom = 1;
  shape(d: string, fill: string | null, width: number, line: string) {
    const path =
      '<path d="' +
      d.replace(/-?\d+\.\d+(?:e[+-]?\d+)?/gi, (n) =>
        String(number(Number(n))),
      ) +
      '"';
    this.parts.push(
      path +
        ' fill="' +
        (fill ? tone(fill) : "none") +
        '"' +
        (width
          ? ' stroke="' + tone(line) + '" stroke-width="' + number(width) + '"'
          : "") +
        "/>",
    );
    this.outline.push(
      path +
        (fill ? "" : ' fill="none"') +
        ' stroke-width="' +
        number(width + 13 / this.zoom) +
        '"/>',
    );
  }
  group(p: Point, angle: number, scale: number, draw: () => void) {
    const transform = `<g transform="translate(${number(p.x)} ${number(p.y)}) rotate(${number((angle * 180) / Math.PI)}) scale(${number(scale)})">`;
    this.parts.push(transform);
    this.outline.push(transform);
    this.zoom *= scale;
    draw();
    this.zoom /= scale;
    this.parts.push("</g>");
    this.outline.push("</g>");
  }
  content(border = true) {
    const edge = border
      ? '<g id="keyline" fill="#fff2cf" stroke="#fff2cf">' +
        this.outline.join("\n") +
        "</g>"
      : "";
    return (
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      edge +
      '<g id="artwork">' +
      this.parts.join("\n") +
      "</g></g>"
    );
  }
}
