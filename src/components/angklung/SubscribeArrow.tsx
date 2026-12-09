import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Scene 7 ONLY: animated red chevrons pointing down at the YouTube
 * Subscribe button (white pill, bottom-left, next to @sairenXofficial).
 *
 * Appears in the last 3 seconds of the scene, when the narration says
 * "Mau fakta musik lainnya? Subscribe ya!" — so the motion lands exactly
 * on the subscribe ask, not for the whole scene.
 *
 * Position: x ~520-640, y ~1530-1670 — right of the bottom-left chibi,
 * directly above the Subscribe button. Never overlaps the chibi or the
 * subtitle bar.
 */
export const SubscribeArrow: React.FC<{
  sceneDurationInFrames: number;
}> = ({ sceneDurationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showFrom = sceneDurationInFrames - 3 * fps;
  const local = frame - showFrom;
  if (local < 0) {
    return null;
  }

  // Three chevrons fall in sequence: each one fades in at the top,
  // slides down, fades out — looped, so the eye follows them down
  // toward the Subscribe button.
  const chevron = (delayInFrames: number) => {
    const t = (local - delayInFrames) / (fps * 0.9);
    if (t < 0) {
      return { opacity: 0, translateY: 0 };
    }
    const cycle = t % 1;
    return {
      opacity: interpolate(cycle, [0, 0.25, 0.8, 1], [0, 1, 1, 0]),
      translateY: interpolate(cycle, [0, 1], [0, 36]),
    };
  };

  const chevrons = [chevron(0), chevron(9), chevron(18)];

  return (
    <div
      style={{
        position: "absolute",
        left: 520,
        bottom: 250,
        width: 130,
        height: 150,
        zIndex: 8,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {chevrons.map((c, i) => (
        <svg
          key={i}
          width="72"
          height="40"
          viewBox="0 0 72 40"
          style={{
            opacity: c.opacity,
            transform: `translateY(${c.translateY}px)`,
            marginTop: i === 0 ? 0 : -8,
          }}
        >
          <path
            d="M6 6 L36 32 L66 6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 6 L36 32 L66 6"
            fill="none"
            stroke="#E10600"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
};
