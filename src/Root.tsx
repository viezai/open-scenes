import { Composition } from "remotion";
import { Comic } from "./Composition";
import { settings } from "./settings";
import { Cast } from "./heroes/Stage";
import { castSettings } from "./heroes/motion";
import { Captain } from "./captain/Captain";
import { captainSettings } from "./captain/rig";
import { CaptainSide } from "./captain/CaptainSide";
import { profileSettings } from "./captain/profileRig";

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="CaptainSide"
        component={CaptainSide}
        schema={profileSettings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={360}
        defaultProps={{
          action: "Showcase",
          background: "Skyline",
          showBones: false,
          grain: 0.55,
        }}
      />
      <Composition
        id="CaptainAmerica"
        component={Captain}
        schema={captainSettings}
        width={1350}
        height={2520}
        fps={30}
        durationInFrames={180}
        defaultProps={{
          action: "Salute" as const,
          framing: "Full" as const,
          background: "Studio" as const,
          showBones: false,
          grain: 0.62,
        }}
      />
      <Composition
        id="Heroes"
        component={Cast}
        schema={castSettings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={360}
        defaultProps={{
          view: "Trio" as const,
          action: "Showcase" as const,
          expression: "Auto" as const,
          showBones: true,
          effects: true,
          titles: true,
          background: "Transparent" as const,
          print: 0.5,
        }}
      />
      <Composition
        id="Vanguard"
        component={Cast}
        schema={castSettings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={360}
        defaultProps={{
          view: "Vanguard",
          action: "Showcase",
          expression: "Auto",
          showBones: false,
          effects: true,
          titles: true,
          background: "Arena",
          print: 0.5,
        }}
      />
      <Composition
        id="Tempest"
        component={Cast}
        schema={castSettings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={360}
        defaultProps={{
          view: "Tempest",
          action: "Showcase",
          expression: "Auto",
          showBones: false,
          effects: true,
          titles: true,
          background: "Arena",
          print: 0.5,
        }}
      />
      <Composition
        id="Sovereign"
        component={Cast}
        schema={castSettings}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={360}
        defaultProps={{
          view: "Sovereign",
          action: "Showcase",
          expression: "Auto",
          showBones: false,
          effects: true,
          titles: true,
          background: "Arena",
          print: 0.5,
        }}
      />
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
