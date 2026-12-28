import { z } from "zod";
const xy = z.object({
  x: z.number().min(-250).max(250),
  y: z.number().min(-250).max(250),
});
export const settings = z.object({
  action: z.enum(["Chase", "Run", "Pose"]),
  stride: z
    .number()
    .min(0)
    .max(1)
    .step(0.001)
    .describe("Manual stride in Pose mode"),
  offsets: z
    .object({ nearWrist: xy, farWrist: xy, nearAnkle: xy, farAnkle: xy })
    .describe("Pose mode only. Relative offsets in drawing units."),
  lean: z.number().min(0).max(45),
  legScale: z.number().min(0.8).max(1.2),
  armScale: z.number().min(0.8).max(1.2),
  headScale: z.number().min(0.8).max(1.2),
  jumpHeight: z.number().min(100).max(280),
  showBones: z.boolean(),
  showCharacter: z.boolean(),
  backdrop: z.enum(["City", "Grid"]),
  sky: z.enum(["Sunset", "Day", "Night"]),
  seed: z.number().int().min(0).max(9999),
  wind: z.number().min(0).max(2),
  print: z.number().min(0).max(1),
  dotSize: z.number().min(3).max(12),
});
export type Settings = z.infer<typeof settings>;
