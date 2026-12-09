import React from "react";
import {
  CanvasImage,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { MotionKind } from "../../data/queen";
import { SceneEffects } from "./Effects";

export type SceneCanvasProps = {
  readonly src: string;
  readonly motion: MotionKind;
  readonly accent: string;
  readonly label?: string;
};

/**
 * Full-bleed 1080x1920 art. The image fills the whole frame (no letterbox
 * card), and the motion is layered: the still image sways/parallaxes while
 * SceneEffects adds independent particles on top. A soft bottom gradient is
 * the only thing added, so the subtitle and chibi stay readable over the
 * bright artwork.
 */
export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  src,
  motion,
  accent,
  label,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const sway = (() => {
    switch (motion) {
      case "studio":
        return Math.sin(frame / 26) * 1.3;
      case "band":
        return Math.sin(frame / 30) * 0.8;
      case "piano":
        return Math.sin(frame / 40) * 1.0;
      case "tape":
        return Math.sin(frame / 22) * 1.7;
      case "radio":
        return Math.sin(frame / 28) * 1.2;
      case "stadium":
        return Math.sin(frame / 22) * 1.7;
      case "finale":
        return Math.sin(frame / 44) * 0.9;
      default:
        return 0;
    }
  })();

  // Small extra drift per motion so the still feels alive even when the sway
  // is at its zero crossing.
  const drift = (() => {
    switch (motion) {
      case "tape":
        return `0px ${Math.sin(frame / 55) * -9}px`;
      case "stadium":
        return `0px ${Math.abs(Math.sin(frame / 20)) * 7}px`;
      case "band":
      case "radio":
        return `${Math.sin(frame / 36) * 5}px 0px`;
      case "piano":
      case "finale":
        return `${Math.sin(frame / 44) * 9}px 0px`;
      default:
        return `0px ${Math.sin(frame / 48) * 4}px`;
    }
  })();

  const labelPop = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.5, stiffness: 150 },
    durationInFrames: 14,
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: 1080,
        height: 1920,
        overflow: "hidden",
        backgroundColor: "#101820",
      }}
    >
      <CanvasImage
        name="Scene art (full bleed)"
        src={src}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          scale: interpolate(frame, [0, durationInFrames], [1.14, 1.2], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.linear,
          }),
          rotate: `${sway}deg`,
          translate: drift,
        }}
      />

      <SceneEffects motion={motion} frame={frame} accent={accent} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(6,8,16,0.62) 0%, rgba(6,8,16,0.38) 18%, rgba(6,8,16,0.12) 36%, rgba(6,8,16,0) 54%)",
        }}
      />

      {label ? (
        <div
          style={{
            position: "absolute",
            left: 48,
            top: 916,
            height: 52,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            borderRadius: 8,
            backgroundColor: "rgba(12,16,28,0.72)",
            borderLeft: `5px solid ${accent}`,
            boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            opacity: interpolate(labelPop, [0, 1], [0, 1]),
            translate: `${interpolate(labelPop, [0, 1], [-18, 0])}px 0px`,
          }}
        >
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 1.4,
              fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
              color: "#FFE9A8",
              textTransform: "uppercase",
            }}
          >
            {label}
          </span>
        </div>
      ) : null}
    </div>
  );
};
