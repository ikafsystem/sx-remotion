import React from "react";
import {
  CanvasImage,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { ChibiSide } from "../data/guitar";

export type ChibiCharacterProps = {
  readonly src: string;
  readonly side: ChibiSide;
};

// 300px tall, bottom edge exactly at y=1440 (480px from the bottom), so the
// character clears the Shorts UI and never covers the hero (ends at y=1000).
export const ChibiCharacter: React.FC<ChibiCharacterProps> = ({
  src,
  side,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 120 },
    durationInFrames: 16,
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 480,
        left: side === "left" ? 40 : undefined,
        right: side === "right" ? 40 : undefined,
        height: 300,
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <CanvasImage
        name="Chibi character"
        src={src}
        style={{
          height: 300,
          width: "auto",
          transformOrigin: "bottom center",
          scale: interpolate(pop, [0, 1], [0.82, 1]),
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </div>
  );
};
