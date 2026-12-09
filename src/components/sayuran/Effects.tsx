import React from "react";
import { interpolate } from "remotion";
import {
  ConfettiFall,
  GoldenDust,
  NotesRising,
  StageLights,
} from "../angklung/Effects";
import type { MotionKind } from "../../data/sayuran";

/**
 * Sayuran effects. The generic particle primitives (notes, dust, confetti,
 * stage lights) are shared from the angklung effects file — they carry no
 * angklung-specific content. Only the router and the squiggly-note primitive
 * below (for the squeaky leek violin) are Sayuran-specific.
 */

/* ------------------------------------------------------- squiggly notes -- */

/** Wobbly notes drifting up from the leek violin (scene 5). */
export const SquiggleNotes: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {Array.from({ length: 8 }).map((_, i) => {
      const baseX = 120 + i * 110 + (i % 2 === 0 ? 30 : -20);
      const cycle = 150;
      const age = (frame + i * 19) % cycle;
      const y = 1050 - age * 5;
      const x = baseX + Math.sin((frame + i * 20) / 18) * 26;
      return (
        <div
          key={`squiggle-${i}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            fontSize: 44 + (i % 3) * 12,
            lineHeight: 1,
            color: i % 2 === 0 ? accent : "#F472B6",
            textShadow: "0 4px 14px rgba(0,0,0,0.25)",
            opacity: interpolate(age, [0, 20, cycle - 30, cycle], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            rotate: `${Math.sin((frame + i * 30) / 24) * 10}deg`,
          }}
        >
          ♪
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
    case "stage":
      return (
        <>
          <StageLights frame={frame} accent={accent} />
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "soup":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "workshop":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "gallery":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "leek":
      return (
        <>
          <SquiggleNotes frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "world":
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
