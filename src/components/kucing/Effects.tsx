import React from "react";
import { interpolate } from "remotion";
import {
  ConfettiFall,
  GoldenDust,
  NotesRising,
  StageLights,
} from "../angklung/Effects";
import type { MotionKind } from "../../data/kucing";

/**
 * Kucing effects. The generic particle primitives (notes, dust, confetti,
 * stage lights) are shared from the angklung effects file — they carry no
 * angklung-specific content. Only the router and the two primitives below
 * (expanding sound-wave rings, rising hearts) are Kucing-specific.
 */

/* --------------------------------------------------------- sound waves -- */

/** Expanding rings around the listening cat (scene 2, 64 kHz). */
export const SoundWaves: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {Array.from({ length: 3 }).map((_, i) => {
      const cycle = 90;
      const age = (frame + i * 30) % cycle;
      const size = 140 + age * 7;
      return (
        <div
          key={`wave-${i}`}
          style={{
            position: "absolute",
            left: 400 - size / 2,
            top: 620 - size / 2,
            width: size,
            height: size,
            borderRadius: "50%",
            border: `7px solid ${i % 2 === 0 ? accent : "#F472B6"}`,
            opacity: interpolate(age, [0, cycle], [0.85, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      );
    })}
  </>
);

/* ------------------------------------------------------------ hearts -- */

/** Soft hearts drifting up while the mother cat purrs (scene 4). */
export const HeartsRising: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {Array.from({ length: 8 }).map((_, i) => {
      const x = 120 + i * 110 + (i % 2 === 0 ? 30 : -20);
      const cycle = 150;
      const age = (frame + i * 19) % cycle;
      const y = 1050 - age * 5;
      return (
        <div
          key={`heart-${i}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            fontSize: 44 + (i % 3) * 10,
            lineHeight: 1,
            color: i % 2 === 0 ? "#F472B6" : accent,
            textShadow: "0 4px 14px rgba(0,0,0,0.25)",
            opacity: interpolate(age, [0, 20, cycle - 30, cycle], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            rotate: `${Math.sin((frame + i * 30) / 24) * 8}deg`,
          }}
        >
          ♥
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
    case "sleep":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "waves":
      return (
        <>
          <SoundWaves frame={frame} accent={accent} />
          <NotesRising frame={frame} accent={accent} />
        </>
      );
    case "cello":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "purr":
      return (
        <>
          <HeartsRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "split":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
        </>
      );
    case "guitar":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <GoldenDust frame={frame} />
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
