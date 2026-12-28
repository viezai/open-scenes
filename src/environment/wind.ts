import { tau } from "../core/math.ts";

// Periodic wind in screen coordinates. Delay lets stiff and loose parts react differently.
export function wind(x: number, t: number, delay = 0) {
  const p = (tau * (t - delay)) / 8;
  const gust = Math.pow(0.5 + 0.5 * Math.cos(p - 3.25 + x * 0.0007), 8);
  return (
    0.52 +
    0.36 * gust +
    0.1 * Math.sin(3 * p + x * 0.004) +
    0.06 * Math.sin(9 * p + x * 0.012)
  );
}
