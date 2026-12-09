import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Question card + options A/B/C, rendered as Remotion text (never baked
 * into the hero image), so the reveal can recolour them.
 *
 * Layout (1080x1920, safe zone: top 10% / right 10%):
 * - Question bar: top 220, left 60, width 840 — ends at x=900, clear of
 *   the QuizTimer circle (x ~922+) and the right rail.
 * - Options: top 340, left 60, width 840, three rows. Option C of Soal 3
 *   is long ("Twinkle Twinkle Little Star") and wraps to two lines.
 * - Bottom of the block stays above y=1080 (subtitle bar).
 *
 * Modes:
 * - "question": all options white; the viewer is still choosing.
 * - "answer": correct option turns green + checkmark, wrong ones fade
 *   to grey. Reveal is by colour + motion, the layout never moves.
 */
export const QuizOptions: React.FC<{
  question: string;
  options: readonly string[];
  correctIndex: number;
  mode: "question" | "answer";
}> = ({ question, options, correctIndex, mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.5, stiffness: 160 },
    durationInFrames: 12,
  });

  const reveal = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.5, stiffness: 150 },
    durationInFrames: 14,
  });

  const questionFontSize = question.length <= 40 ? 40 : 34;

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 60,
        width: 840,
        zIndex: 7,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        opacity: interpolate(enter, [0, 1], [0, 1]),
        translate: `${interpolate(enter, [0, 1], [-30, 0])}px 0px`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          minHeight: 88,
          padding: "14px 24px",
          borderRadius: 12,
          backgroundColor: "rgba(12,16,28,0.82)",
          borderLeft: "5px solid #F59E0B",
          boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
        }}
      >
        <span
          style={{
            fontSize: questionFontSize,
            fontWeight: 800,
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            lineHeight: 1.15,
            color: "#FFFFFF",
          }}
        >
          {question}
        </span>
      </div>

      {options.map((option, index) => {
        const isCorrect = index === correctIndex;
        const revealed = mode === "answer";
        return (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              minHeight: 84,
              padding: "12px 24px",
              borderRadius: 12,
              backgroundColor: revealed
                ? isCorrect
                  ? "#16A34A"
                  : "rgba(120,124,140,0.75)"
                : "rgba(255,255,255,0.96)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
              opacity: revealed
                ? isCorrect
                  ? interpolate(reveal, [0, 1], [0.6, 1])
                  : 0.55
                : 1,
              scale: revealed && isCorrect ? interpolate(reveal, [0, 1], [0.97, 1.03]) : 1,
            }}
          >
            <span
              style={{
                flexShrink: 0,
                width: 52,
                height: 52,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                backgroundColor: revealed
                  ? isCorrect
                    ? "#FFFFFF"
                    : "rgba(255,255,255,0.25)"
                  : "#141414",
                color: revealed ? (isCorrect ? "#16A34A" : "#FFFFFF") : "#FFFFFF",
                fontSize: 30,
                fontWeight: 900,
                fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
              }}
            >
              {revealed && isCorrect ? "✓" : String.fromCharCode(65 + index)}
            </span>
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
                lineHeight: 1.1,
                color: revealed ? "#FFFFFF" : "#141414",
              }}
            >
              {option.slice(3)}
            </span>
          </div>
        );
      })}
    </div>
  );
};
