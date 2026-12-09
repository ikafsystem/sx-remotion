import React from "react";
import { interpolate } from "remotion";
import {
  CloudDrift,
  ConfettiFall,
  GoldenDust,
  NotesConverging,
  NotesRising,
  StageLights,
} from "../angklung/Effects";
import type { MotionKind } from "../../data/queen";

/**
 * Queen effects. The generic particle primitives (notes, dust, confetti,
 * stage lights, clouds) are shared from the angklung effects file — they
 * carry no angklung-specific content. Only the router and the chart
 * arrows below are Queen-specific.
 */

/* ----------------------------------------------------------- chart arrows -- */

export const ChartRise: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {Array.from({ length: 5 }).map((_, i) => {
      const appear = i * 18;
      if (frame < appear) {
        return null;
      }
      const age = frame - appear;
      return (
        <div
          key={`arrow-${i}`}
          style={{
            position: "absolute",
            left: 150 + i * 160,
            top: 880 - i * 110,
            fontSize: 92,
            lineHeight: 1,
            fontWeight: 900,
            color: i % 2 === 0 ? accent : "#FFD146",
            textShadow: "0 6px 18px rgba(0,0,0,0.35)",
            opacity: interpolate(age, [0, 8], [0, 1], {
              extrapolateRight: "clamp",
            }),
            scale: interpolate(age, [0, 10], [0.5, 1], {
              extrapolateRight: "clamp",
            }),
            translate: `0px ${Math.sin((frame + i * 22) / 26) * 8}px`,
            rotate: `${-8 + i * 3}deg`,
          }}
        >
          ↑
        </div>
      );
    })}
  </>
);

/* ------------------------------------------------------------------ router -- */

export const SceneEffects: React.FC<{
  motion: MotionKind;
  frame: number;
  accent: string;
}> = ({ motion, frame, accent }) => {
  switch (motion) {
    case "studio":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "band":
      return (
        <>
          <StageLights frame={frame} accent={accent} />
          <ConfettiFall frame={frame} count={16} originY={300} />
          <NotesRising frame={frame} accent={accent} />
        </>
      );
    case "piano":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "tape":
      return (
        <>
          <NotesConverging frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "radio":
      return (
        <>
          <ChartRise frame={frame} accent={accent} />
          <NotesRising frame={frame} accent={accent} />
        </>
      );
    case "stadium":
      return (
        <>
          <StageLights frame={frame} accent={accent} />
          <ConfettiFall frame={frame} count={46} />
          <NotesRising frame={frame} accent={accent} />
        </>
      );
    case "finale":
      return (
        <>
          <StageLights frame={frame} accent={accent} />
          <ConfettiFall frame={frame} count={46} />
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    default:
      return null;
  }
};
