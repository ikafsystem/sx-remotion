import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FPS } from "../../data/kuis1";

/**
 * Countdown circle 3-2-1 in the last 3 seconds of a Soal scene.
 *
 * Position: top-right, x ~922-1032, y ~220-330 — above the question card
 * (which ends at x=900) and clear of the right rail. The number counts
 * down once per second while the green ring shrinks; the question and
 * options stay visible the whole time.
 *
 * `sceneDurationInFrames` is the full Soal scene length (narration +
 * 3s timer + 0.5s gap). Returns null before the timer window.
 */
export const QuizTimer: React.FC<{
  sceneDurationInFrames: number;
}> = ({ sceneDurationInFrames }) => {
  const frame = useCurrentFrame();

  const showFrom = sceneDurationInFrames - 3 * FPS;
  const local = frame - showFrom;
  if (local < 0) {
    return null;
  }

  const second = Math.min(2, Math.floor(local / FPS)); // 0, 1, 2
  const number = 3 - second;
  const ringProgress = 1 - (local % FPS) / FPS; // shrinks within each second

  const pop = interpolate(local, [0, 6], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const radius = 46;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        right: 48,
        width: 110,
        height: 110,
        zIndex: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        scale: `${pop}`,
      }}
    >
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="rgba(12,16,28,0.78)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="6"
        />
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke="#22C55E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ringProgress)}
          transform="rotate(-90 55 55)"
        />
      </svg>
      <span
        style={{
          position: "absolute",
          fontSize: 52,
          fontWeight: 900,
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          color: "#FFFFFF",
        }}
      >
        {number}
      </span>
    </div>
  );
};
