import { z } from "zod";
import { actions, perform, type Action } from "../motion.ts";

export const paints = {
  Glacier: {
    base: "#24537b",
    shade: "#182648",
    light: "#81dcf9",
    trim: "#ffbb50",
    power: "#8bffff",
    sky: "#158baf",
    haze: "#aff9fa",
  },
  Ember: {
    base: "#71379a",
    shade: "#351f59",
    light: "#ec91ee",
    trim: "#ffad49",
    power: "#ffda58",
    sky: "#d44a60",
    haze: "#ffcb79",
  },
  Pine: {
    base: "#137756",
    shade: "#10354a",
    light: "#64dd9d",
    trim: "#f89d44",
    power: "#b3ff66",
    sky: "#2a9677",
    haze: "#caeb8f",
  },
};
const hex = z.string().regex(/^#[0-9a-f]{6}$/i);
export const spec = z.strictObject({
  id: z.string().regex(/^[A-Za-z][A-Za-z0-9-]{0,39}$/),
  name: z.string().trim().min(1).max(26),
  build: z.enum(["Heavy", "Agile", "Balanced"]).default("Balanced"),
  hair: z.enum(["Crest", "Plait", "Short"]).default("Short"),
  beard: z.boolean().default(false),
  outfit: z.enum(["Frost", "Raven"]).default("Frost"),
  weapon: z.enum(["Maul", "Flock"]).default("Maul"),
  palette: z.enum(["Glacier", "Ember", "Pine"]).default("Pine"),
  skin: hex.default("#de9069"),
  hairColor: hex.default("#d69740"),
  pace: z.number().int().min(14).max(28).default(20),
  jump: z.number().min(80).max(160).default(120),
});
export type Character = z.output<typeof spec>;
// Turn a name into a repeatable mix of existing parts. Store the result as editable data.
export function fromName(name: string): Character {
  const id = name
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  let seed = 5381;
  for (const ch of name) seed = (Math.imul(seed, 33) + ch.charCodeAt(0)) >>> 0;
  const draw = (n: number) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * n);
  };
  const pick = <T>(values: readonly T[]) => values[draw(values.length)];
  return spec.parse({
    id,
    name,
    build: pick(spec.shape.build.unwrap().options),
    hair: pick(spec.shape.hair.unwrap().options),
    outfit: pick(spec.shape.outfit.unwrap().options),
    beard: draw(2) === 1,
    weapon: pick(spec.shape.weapon.unwrap().options),
    palette: pick(spec.shape.palette.unwrap().options),
    skin: pick(["#f3b680", "#ae6351", "#98544a", "#df9460"]),
    hairColor: pick(["#eee4c5", "#db4a29", "#426398", "#713e9f", "#ce8d3d"]),
    pace: 16 + draw(11),
    jump: 91 + draw(60),
  });
}
export const catalog = z
  .array(spec)
  .min(1)
  .superRefine((members, ctx) => {
    const used = new Set([
      "heroes",
      "herogrid",
      "rooftop",
      "environment",
      "rigbuilder",
      "printlab",
      "vanguard",
      "tempest",
      "sovereign",
    ]);
    members.forEach(({ id }, i) => {
      const key = id.toLowerCase();
      if (used.has(key))
        ctx.addIssue({
          code: "custom",
          path: [i, "id"],
          message: "Duplicate or reserved composition ID: " + id,
        });
      used.add(key);
    });
  });
export const stageSchema = z.object({
  action: z.enum(actions),
  background: z.enum(["Fjord", "Grid", "Transparent"]),
  showBones: z.boolean(),
  effects: z.boolean(),
  titles: z.boolean(),
  print: z.number().min(0).max(1).step(0.01),
});
export const costumes = {
  Heavy: { arm: 27, leg: 31, body: 1.13, shoulder: 52, lean: 0.43, stance: 79 },
  Agile: { arm: 16, leg: 21, body: 0.88, shoulder: 39, lean: 0.34, stance: 58 },
  Balanced: { arm: 21, leg: 25, body: 1, shoulder: 45, lean: 0.38, stance: 67 },
};
export function play(spec: Character, action: Action, seconds: number) {
  const { stance, shoulder, lean } = costumes[spec.build];
  // The maul follows the overhead arc. The caster uses the extended palm.
  const swing = spec.weapon === "Maul";
  return perform(swing ? "Tempest" : "Sovereign", action, seconds, {
    stance,
    shoulder,
    lean,
    idleHeight:
      spec.build === "Heavy" ? 174 : spec.build === "Agile" ? 182 : 177,
    height: spec.jump,
    pace: spec.pace,
    hang: swing ? 0.79 : 1.11,
  });
}
