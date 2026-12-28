import { Composition } from "remotion";
import { Comic } from "./Composition";
import { settings } from "./settings";

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="Rooftop"
        component={Comic}
        schema={settings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={{
          action: "Chase",
          stride: 0.875,
          offsets: {
            nearWrist: { x: 0, y: 0 },
            farWrist: { x: 0, y: 0 },
            nearAnkle: { x: 0, y: 0 },
            farAnkle: { x: 0, y: 0 },
          },
          lean: 27,
          legScale: 1,
          armScale: 1,
          headScale: 1,
          jumpHeight: 224,
          showBones: false,
          showCharacter: true,
          backdrop: "City",
          sky: "Sunset",
          seed: 12,
          wind: 1,
          print: 0.72,
          dotSize: 5,
        }}
      />
      <Composition
        id="RigBuilder"
        component={Comic}
        schema={settings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={{
          action: "Run",
          stride: 0.875,
          offsets: {
            nearWrist: { x: 0, y: 0 },
            farWrist: { x: 0, y: 0 },
            nearAnkle: { x: 0, y: 0 },
            farAnkle: { x: 0, y: 0 },
          },
          lean: 27,
          legScale: 1,
          armScale: 1,
          headScale: 1,
          jumpHeight: 224,
          showBones: true,
          showCharacter: true,
          backdrop: "Grid",
          sky: "Day",
          seed: 12,
          wind: 1,
          print: 0,
          dotSize: 5,
        }}
      />
      <Composition
        id="Environment"
        component={Comic}
        schema={settings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={{
          action: "Run",
          stride: 0.875,
          offsets: {
            nearWrist: { x: 0, y: 0 },
            farWrist: { x: 0, y: 0 },
            nearAnkle: { x: 0, y: 0 },
            farAnkle: { x: 0, y: 0 },
          },
          lean: 27,
          legScale: 1,
          armScale: 1,
          headScale: 1,
          jumpHeight: 224,
          showBones: false,
          showCharacter: false,
          backdrop: "City",
          sky: "Day",
          seed: 12,
          wind: 1,
          print: 0.65,
          dotSize: 5,
        }}
      />
      <Composition
        id="PrintLab"
        component={Comic}
        schema={settings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={240}
        defaultProps={{
          action: "Pose",
          stride: 0.875,
          offsets: {
            nearWrist: { x: 0, y: 0 },
            farWrist: { x: 0, y: 0 },
            nearAnkle: { x: 0, y: 0 },
            farAnkle: { x: 0, y: 0 },
          },
          lean: 27,
          legScale: 1,
          armScale: 1,
          headScale: 1,
          jumpHeight: 224,
          showBones: false,
          showCharacter: true,
          backdrop: "City",
          sky: "Night",
          seed: 12,
          wind: 1,
          print: 1,
          dotSize: 8,
        }}
      />
    </>
  );
}
