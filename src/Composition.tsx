import { useLayoutEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { createScene } from "./scene";
import type { Settings } from "./settings";

export function Comic(props: Settings) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<ReturnType<typeof createScene> | null>(null);
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  useLayoutEffect(() => {
    const context = canvas.current!.getContext("2d", { alpha: false })!;
    const scene = createScene(context);
    renderer.current = scene;
    return () => {
      scene.dispose();
      renderer.current = null;
    };
  }, [width, height]);
  useLayoutEffect(() => {
    renderer.current?.draw(frame / fps, props);
  }, [frame, fps, props, width, height]);
  return (
    <canvas ref={canvas} width={width} height={height} data-frame={frame} />
  );
}
