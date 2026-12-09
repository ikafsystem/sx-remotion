import React from "react";
import { interpolate } from "remotion";
import type { MotionKind } from "../../data/angklung";

/** Deterministic pseudo-random in [0,1) so every render is identical. */
const rnd = (i: number, seed: number): number => {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const NOTE_GLYPHS = ["♪", "♫", "♬", "♩"];
const NOTE_COLORS = [
  "#FF5FA2",
  "#FFD146",
  "#4FC3F7",
  "#B388FF",
  "#FF8A3D",
  "#5BE3A6",
];

/* ---------------------------------------------------------------- clouds -- */

export const CloudDrift: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => {
        const y = 120 + i * 190;
        const speed = 0.22 + i * 0.07;
        const travel = 420;
        const x = ((i * 330 + frame * speed) % (1080 + travel)) - travel / 2;
        return (
          <div
            key={`cloud-${i}`}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 620,
              height: 220,
              borderRadius: "50%",
              background:
                "radial-gradient(closest-side, rgba(255,255,255,0.55), rgba(255,255,255,0))",
              filter: "blur(26px)",
              opacity: 0.22,
              mixBlendMode: "screen",
            }}
          />
        );
      })}
    </>
  );
};

/* ------------------------------------------------------------ notes stack -- */

const RisingNote: React.FC<{
  index: number;
  frame: number;
  accent: string;
  sequential?: boolean;
}> = ({ index, frame, accent, sequential = false }) => {
  const cycle = 168;
  const offset = sequential ? index * 17 : index * 41;
  const phase = (frame + offset) % cycle;
  const progress = phase / cycle;
  const x = 60 + rnd(index, 3) * 940;
  const y = 1180 - progress * 900;
  const size = 44 + rnd(index, 7) * 42;
  const opacity = interpolate(progress, [0, 0.12, 0.75, 1], [0, 0.95, 0.75, 0]);
  const color = index % 3 === 0 ? accent : NOTE_COLORS[index % NOTE_COLORS.length];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontSize: size,
        lineHeight: 1,
        color,
        opacity,
        textShadow: "0 4px 14px rgba(0,0,0,0.28)",
        rotate: `${Math.sin((frame + index * 30) / 26) * 14}deg`,
        translate: `${Math.sin((frame + index * 44) / 34) * 8}px 0px`,
      }}
    >
      {NOTE_GLYPHS[index % NOTE_GLYPHS.length]}
    </div>
  );
};

export const NotesRising: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>{Array.from({ length: 9 }).map((_, i) => <RisingNote key={i} index={i} frame={frame} accent={accent} sequential />)}</>
);

/* ------------------------------------------------------------ golden dust -- */

export const GoldenDust: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    {Array.from({ length: 34 }).map((_, i) => {
      const speed = 0.5 + rnd(i, 1) * 1.1;
      const x = rnd(i, 2) * 1080;
      const y = 1900 - ((frame * speed + i * 71) % 1750);
      const size = 3 + rnd(i, 3) * 6;
      const twinkle = interpolate(Math.sin((frame + i * 27) / 22), [-1, 1], [0.15, 0.8]);
      return (
        <div
          key={`dust-${i}`}
          style={{
            position: "absolute",
            left: x + Math.sin((frame + i * 40) / 55) * 22,
            top: y,
            width: size,
            height: size * 1.7,
            borderRadius: "50%",
            background: "#FFD772",
            boxShadow: "0 0 10px rgba(255,204,90,0.75)",
            opacity: twinkle,
            rotate: `${(i * 37) % 60}deg`,
          }}
        />
      );
    })}
  </>
);

/* ---------------------------------------------------------- bamboo leaves -- */

export const BambooLeaves: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    {Array.from({ length: 11 }).map((_, i) => {
      const speed = 0.7 + rnd(i, 5) * 0.8;
      const y = 1500 - ((frame * speed + i * 130) % 1500);
      const x = (rnd(i, 6) * 1080 + Math.sin((frame + i * 33) / 40) * 90 + frame * 0.6) % 1180;
      return (
        <div
          key={`leaf-${i}`}
          style={{
            position: "absolute",
            left: x - 80,
            top: y,
            width: 46,
            height: 15,
            borderRadius: "0 100% 0 100%",
            background: i % 2 === 0 ? "#63C25B" : "#8FDC6B",
            opacity: 0.6,
            rotate: `${Math.sin((frame + i * 50) / 34) * 50 + i * 20}deg`,
          }}
        />
      );
    })}
  </>
);

/* --------------------------------------------------------------- klung pop -- */

export const KlungPops: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => {
  const cycle = 46;
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => {
        const local = (frame + i * cycle) % (cycle * 6);
        const step = Math.floor(local / cycle);
        const beat = local % cycle;
        if (step !== i % 6) {
          return null;
        }
        const scale = interpolate(beat, [0, 8, 16, cycle], [0.4, 1.12, 1, 0.9], {
          extrapolateRight: "clamp",
        });
        const opacity = interpolate(beat, [0, 4, 30, cycle], [0, 0.95, 0.8, 0], {
          extrapolateRight: "clamp",
        });
        const side = i % 2 === 0 ? -1 : 1;
        return (
          <div
            key={`klung-${i}`}
            style={{
              position: "absolute",
              left: 540 + side * (170 + (i % 3) * 60),
              top: 520 - beat * 3 - (i % 3) * 90,
              padding: "10px 22px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.86)",
              border: `3px solid ${accent}`,
              fontSize: 46,
              fontWeight: 900,
              fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
              color: "#1E2B16",
              opacity,
              scale,
              rotate: `${side * 6}deg`,
              boxShadow: "0 10px 26px rgba(0,0,0,0.22)",
            }}
          >
            klung!
          </div>
        );
      })}
    </>
  );
};

/* ------------------------------------------------------ converging melody -- */

export const NotesConverging: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {Array.from({ length: 14 }).map((_, i) => {
      const cycle = 132;
      const phase = ((frame + i * 23) % cycle) / cycle;
      const fromLeft = i % 2 === 0;
      const startX = fromLeft ? 40 : 1040;
      const startY = 560 + rnd(i, 4) * 420;
      const x = interpolate(phase, [0, 1], [startX, 540 + (rnd(i, 9) - 0.5) * 120]);
      const y = interpolate(phase, [0, 1], [startY, 740]);
      const opacity = interpolate(phase, [0, 0.15, 0.8, 1], [0, 0.9, 0.7, 0]);
      return (
        <div
          key={`conv-${i}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            fontSize: 40 + (i % 4) * 10,
            color: i % 3 === 0 ? accent : NOTE_COLORS[i % NOTE_COLORS.length],
            opacity,
            rotate: `${interpolate(phase, [0, 1], [fromLeft ? -20 : 20, 0])}deg`,
          }}
        >
          {NOTE_GLYPHS[i % NOTE_GLYPHS.length]}
        </div>
      );
    })}
  </>
);

/* ---------------------------------------------------------- solfege ladder -- */

const SCALE_STEPS = ["do", "re", "mi", "fa", "sol", "la", "si"];

export const SolfegeLadder: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {SCALE_STEPS.map((step, i) => {
      const appear = i * 16;
      const visible = frame >= appear;
      if (!visible) {
        return null;
      }
      const age = frame - appear;
      const pop = interpolate(age, [0, 8], [0.5, 1], { extrapolateRight: "clamp" });
      const pulse = 1 + Math.sin((frame - i * 6) / 9) * 0.04;
      return (
        <div
          key={step}
          style={{
            position: "absolute",
            left: 300 + i * 76,
            top: 902 - i * 74,
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 16px",
            borderRadius: 999,
            background: "rgba(32,20,58,0.72)",
            border: `2px solid ${i % 2 === 0 ? accent : "#FFD146"}`,
            color: "#FFF9EA",
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 0.5,
            opacity: interpolate(age, [0, 6], [0, 1], { extrapolateRight: "clamp" }),
            scale: pop * pulse,
            translate: `${Math.sin((frame + i * 20) / 30) * 5}px 0px`,
          }}
        >
          <span style={{ color: i % 2 === 0 ? accent : "#FFD146" }}>♪</span>
          {step}
        </div>
      );
    })}
  </>
);

/* -------------------------------------------------------------- flowers -- */

export const FlowersRise: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    {Array.from({ length: 10 }).map((_, i) => {
      const cycle = 200;
      const phase = ((frame + i * 37) % cycle) / cycle;
      const x = 70 + rnd(i, 8) * 920;
      const y = 1300 - phase * 1000;
      return (
        <div
          key={`flower-${i}`}
          style={{
            position: "absolute",
            left: x + Math.sin((frame + i * 30) / 40) * 26,
            top: y,
            fontSize: 34 + (i % 4) * 10,
            color: i % 2 === 0 ? "#FF8FB1" : "#FFD166",
            opacity: interpolate(phase, [0, 0.15, 0.8, 1], [0, 0.85, 0.65, 0]),
            rotate: `${Math.sin((frame + i * 25) / 30) * 18}deg`,
          }}
        >
          ✿
        </div>
      );
    })}
  </>
);

/* -------------------------------------------------------------- confetti -- */

const CONFETTI_COLORS = [
  "#FF5FA2",
  "#FFD146",
  "#4FC3F7",
  "#7BE495",
  "#B388FF",
  "#FF8A3D",
];

export const ConfettiFall: React.FC<{
  frame: number;
  count?: number;
  originY?: number;
}> = ({ frame, count = 34, originY = -60 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => {
      const speed = 2.2 + rnd(i, 11) * 3.4;
      const x = rnd(i, 12) * 1080 + Math.sin((frame + i * 41) / 32) * 34;
      const y = originY + ((frame * speed + i * 96) % 2100);
      const size = 10 + rnd(i, 13) * 14;
      return (
        <div
          key={`conf-${i}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: size,
            height: size * 0.55,
            borderRadius: 3,
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            opacity: 0.9,
            rotate: `${frame * (3 + (i % 5)) + i * 30}deg`,
          }}
        />
      );
    })}
  </>
);

/* ----------------------------------------------------------- stage lights -- */

export const StageLights: React.FC<{ frame: number; accent: string }> = ({
  frame,
  accent,
}) => (
  <>
    {[0, 1].map((side) => {
      const dir = side === 0 ? 1 : -1;
      return (
        <div
          key={`beam-${side}`}
          style={{
            position: "absolute",
            top: side === 0 ? -260 : -200,
            left: side === 0 ? -180 : 820,
            width: 520,
            height: 1500,
            background: `conic-gradient(from ${dir * 12}deg at 50% 0%, rgba(255,244,190,0.34) 0deg, ${accent}33 14deg, rgba(255,255,255,0) 30deg, rgba(255,255,255,0) 360deg)`,
            filter: "blur(10px)",
            opacity: 0.55,
            transformOrigin: "50% 0%",
            rotate: `${Math.sin((frame + side * 40) / 46) * 13 + (side === 0 ? 8 : -8)}deg`,
          }}
        />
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
    case "notes":
      return (
        <>
          <CloudDrift frame={frame} />
          <NotesRising frame={frame} accent={accent} />
        </>
      );
    case "harvest":
      return (
        <>
          <GoldenDust frame={frame} />
          <BambooLeaves frame={frame} />
        </>
      );
    case "klung":
      return (
        <>
          <KlungPops frame={frame} accent={accent} />
          <BambooLeaves frame={frame} />
        </>
      );
    case "ensemble":
      return (
        <>
          <NotesConverging frame={frame} accent={accent} />
          <ConfettiFall frame={frame} count={16} originY={300} />
        </>
      );
    case "scale":
      return (
        <>
          <CloudDrift frame={frame} />
          <SolfegeLadder frame={frame} accent={accent} />
        </>
      );
    case "teach":
      return (
        <>
          <NotesRising frame={frame} accent={accent} />
          <FlowersRise frame={frame} />
        </>
      );
    case "finale":
      return (
        <>
          <StageLights frame={frame} accent={accent} />
          <ConfettiFall frame={frame} count={46} />
          <NotesRising frame={frame} accent={accent} />
        </>
      );
    default:
      return null;
  }
};
