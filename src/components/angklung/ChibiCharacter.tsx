import React from "react";
import {
  CanvasImage,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { ChibiSide } from "../../data/angklung";

export type ChibiCharacterProps = {
  readonly src: string;
  readonly side: ChibiSide;
};

/**
 * 300px chibi, bottom edge at y=1540 (380px from the bottom) — lowered after
 * real-YouTube layout QC 2026-12-09: at y=1440 there was still a big empty
 * gap above the Shorts UI (@handle/title). Idles on its own (bob + tilt) so
 * the character keeps moving independently of the scene art.
 * Right side is 150px from the edge (not 48) so it never touches the
 * right rail (Like/Comment/Share). Left side stays at 48px.
 */
export const ChibiCharacter: React.FC<ChibiCharacterProps> = ({
  src,
  side,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 13, mass: 0.6, stiffness: 130 },
    durationInFrames: 18,
  });

  const bob = Math.sin(frame / 30) * 5;
  const tilt = Math.sin(frame / 44) * 1.6;
  const breathe = 1 + Math.sin(frame / 75) * 0.008;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 380,
        left: side === "left" ? 48 : undefined,
        right: side === "right" ? 150 : undefined,
        height: 300,
        display: "flex",
        alignItems: "flex-end",
        zIndex: 6,
      }}
    >
      <CanvasImage
        name="Chibi character"
        src={src}
        style={{
          height: 300,
          width: "auto",
          transformOrigin: "bottom center",
          scale: interpolate(pop, [0, 1], [0.86, 1]) * breathe,
          translate: `0px ${bob + interpolate(pop, [0, 1], [26, 0])}px`,
          rotate: `${tilt}deg`,
          opacity: interpolate(pop, [0, 0.6], [0, 1], {
            extrapolateRight: "clamp",
          }),
          filter: "drop-shadow(0 16px 26px rgba(8,10,20,0.42))",
        }}
      />
    </div>
  );
};
