import React from "react";
import {
  CanvasImage,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type HeroIllustrationProps = {
  readonly src: string;
  readonly label?: string;
};

// Hero occupies y=192..1000, full 1080 width. Slow zoom-in, 3-frame
// fade-in, and no fade-out so a cut never lands on a black frame.
export const HeroIllustration: React.FC<HeroIllustrationProps> = ({
  src,
  label,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 192,
        left: 0,
        width: 1080,
        height: 808,
        overflow: "hidden",
        backgroundColor: "#0A0000",
        borderRadius: 24,
      }}
    >
      <CanvasImage
        name="Hero illustration"
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          scale: interpolate(frame, [0, durationInFrames], [1, 1.07], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.linear,
          }),
          opacity: interpolate(frame, [0, 3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {label ? (
        <div
          style={{
            position: "absolute",
            left: 40,
            bottom: 28,
            padding: "8px 18px",
            borderRadius: 6,
            backgroundColor: "rgba(0,0,0,0.62)",
            borderLeft: "4px solid #E10600",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: "#F5C542",
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
