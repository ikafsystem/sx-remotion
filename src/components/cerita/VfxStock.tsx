import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * VFX stock library (Sairen request 2026-12-29): every video should feel
 * different. Variants: spotlight styles, stage smoke, moonlight, phone
 * flashlights, confetti, sparkles, fireflies, speed lines, impact flash,
 * hearts, dust motes. Pick per story mood; never reuse the same combo
 * two videos in a row.
 */

const seeded = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Colored wash lights that cross-fade hues (concert party feel). */
export const ColorWash: React.FC = () => {
  const frame = useCurrentFrame();
  const hue = (frame * 1.4) % 360;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, hsla(${hue},90%,60%,0.20), hsla(${(hue + 140) % 360},90%,55%,0.16) 55%, transparent 80%)`,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};

/** Fast strobe beams from top corners (metal/EDM moment). */
export const StrobeBeams: React.FC = () => {
  const frame = useCurrentFrame();
  const on = Math.floor(frame / 4) % 2 === 0;
  const sweep = Math.sin(frame / 9) * 26;
  const beam = (left: number, rotate: number): React.CSSProperties => ({
    position: "absolute",
    top: -30,
    left,
    width: 200,
    height: 1300,
    background:
      "linear-gradient(180deg, rgba(190,220,255,0.5), rgba(190,220,255,0))",
    clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)",
    transformOrigin: "top center",
    transform: `rotate(${rotate}deg)`,
    mixBlendMode: "screen",
    opacity: on ? 1 : 0.15,
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <div style={beam(60, sweep)} />
      <div style={beam(820, -sweep)} />
      <div style={beam(440, sweep * 0.6)} />
    </AbsoluteFill>
  );
};

/** Rolling stage smoke/fog at floor level. */
export const StageSmoke: React.FC<{ tint?: string }> = ({
  tint = "rgba(220,228,255,",
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 24 }).map((_, i) => {
        const speed = 0.7 + seeded(i, 31) * 1.1;
        const x = ((seeded(i, 32) * 1600 + frame * speed) % 1600) - 300;
        const y = 1280 + seeded(i, 33) * 460 + Math.sin(frame / 40 + i) * 16;
        const size = 460 + seeded(i, 34) * 520;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size * 0.42,
              borderRadius: "50%",
              background: `radial-gradient(ellipse at center, ${tint}0.52), ${tint}0) 70%)`,
              filter: "blur(6px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Moonlight: cool blue grade + moon glow + slow drifting clouds shadow. */
export const Moonlight: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(40,70,160,0.26), rgba(20,30,80,0.10) 55%, transparent)",
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 110,
          width: 130,
          height: 130,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 40% 38%, #ffffff, #dbe7ff 55%, rgba(190,210,255,0) 72%)",
          boxShadow: "0 0 90px 46px rgba(180,205,255,0.35)",
          opacity: 0.92,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 70,
          left: ((frame * 0.55) % 1500) - 420,
          width: 520,
          height: 120,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(16,24,54,0.42), rgba(16,24,54,0) 70%)",
          filter: "blur(10px)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Audience phone flashlights swaying (mellow song moment). */
export const PhoneFlashlights: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 30 }).map((_, i) => {
        const sway = Math.sin(frame / 22 + i * 1.9) * 26;
        const x = 30 + seeded(i, 41) * 1010 + sway;
        const y = 1290 + seeded(i, 42) * 380 + Math.cos(frame / 26 + i) * 12;
        const tw = 0.55 + 0.45 * Math.sin(frame / 17 + i * 2.3);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 15,
              height: 15,
              borderRadius: "50%",
              backgroundColor: "#FFF8DE",
              opacity: tw,
              boxShadow: "0 0 34px 14px rgba(255,242,196,0.55)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Fireflies for village/night outdoor scenes. */
export const Fireflies: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 34 }).map((_, i) => {
        const x =
          seeded(i, 51) * 1080 + Math.sin(frame / (26 + i) + i * 2) * 60;
        const y =
          300 +
          seeded(i, 52) * 1250 +
          Math.cos(frame / (32 + i) + i * 3) * 44;
        const glow = Math.max(0, Math.sin(frame / 14 + i * 2.7));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 9,
              height: 9,
              borderRadius: "50%",
              backgroundColor: "#FFE98A",
              opacity: glow,
              boxShadow: "0 0 20px 8px rgba(255,230,130,0.65)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Anime speed lines burst (shock/punch moment), brief. */
export const SpeedLines: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.55 + 0.45 * Math.sin(frame / 3);
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 42 }).map((_, i) => {
        const angle = (i / 42) * 360 + seeded(i, 61) * 6;
        const len = 240 + seeded(i, 62) * 340;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540,
              top: 820,
              width: len,
              height: 5,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.9))",
              transformOrigin: "0 50%",
              transform: `rotate(${angle}deg) translateX(${330 + Math.sin(frame / 2 + i) * 18}px)`,
              opacity: pulse,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Floating hearts (romantic/mellow). */
export const FloatingHearts: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 14 }).map((_, i) => {
        const cycle = 170;
        const t = ((frame + i * 53) % cycle) / cycle;
        const x = 90 + seeded(i, 71) * 880 + Math.sin(frame / 20 + i) * 30;
        const y = 1400 - t * 950;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 34 + seeded(i, 72) * 34,
              color: ["#FF7AA8", "#FF9EBB", "#FF5C8A"][i % 3],
              opacity: Math.sin(t * Math.PI) * 0.95,
              transform: `rotate(${Math.sin(frame / 16 + i * 2) * 18}deg)`,
              textShadow: "0 4px 16px rgba(255,90,140,0.5)",
            }}
          >
            ♥
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Golden dust motes (warm nostalgic indoor). */
export const DustMotes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 46 }).map((_, i) => {
        const x = seeded(i, 81) * 1080 + Math.sin(frame / 48 + i) * 24;
        const y =
          ((seeded(i, 82) * 2000 + frame * (0.35 + seeded(i, 83) * 0.5)) %
            2000) -
          40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: "#FFE3A3",
              opacity: 0.35 + seeded(i, 84) * 0.5,
              boxShadow: "0 0 12px 4px rgba(255,220,150,0.4)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Vignette variants: warm, dark-horror, dreamy. */
export const Vignette: React.FC<{ kind: "warm" | "horror" | "dreamy" }> = ({
  kind,
}) => {
  const frame = useCurrentFrame();
  const breathe = kind === "horror" ? 0.06 * Math.sin(frame / 26) : 0;
  const bg =
    kind === "warm"
      ? "radial-gradient(ellipse at center, transparent 52%, rgba(80,40,0,0.34) 100%)"
      : kind === "horror"
        ? `radial-gradient(ellipse at center, transparent ${38 + breathe * 100}%, rgba(0,0,0,0.78) 100%)`
        : "radial-gradient(ellipse at center, transparent 48%, rgba(120,90,200,0.32) 100%)";
  return (
    <AbsoluteFill
      style={{ background: bg, pointerEvents: "none" }}
    />
  );
};

export type VfxKind =
  | "colorWash"
  | "strobe"
  | "smoke"
  | "moonlight"
  | "flashlights"
  | "fireflies"
  | "speedLines"
  | "hearts"
  | "dust"
  | "vignetteWarm"
  | "vignetteHorror"
  | "vignetteDreamy";

export const Vfx: React.FC<{ kinds: readonly VfxKind[] }> = ({ kinds }) => (
  <>
    {kinds.map((k) => {
      switch (k) {
        case "colorWash":
          return <ColorWash key={k} />;
        case "strobe":
          return <StrobeBeams key={k} />;
        case "smoke":
          return <StageSmoke key={k} />;
        case "moonlight":
          return <Moonlight key={k} />;
        case "flashlights":
          return <PhoneFlashlights key={k} />;
        case "fireflies":
          return <Fireflies key={k} />;
        case "speedLines":
          return <SpeedLines key={k} />;
        case "hearts":
          return <FloatingHearts key={k} />;
        case "dust":
          return <DustMotes key={k} />;
        case "vignetteWarm":
          return <Vignette key={k} kind="warm" />;
        case "vignetteHorror":
          return <Vignette key={k} kind="horror" />;
        case "vignetteDreamy":
          return <Vignette key={k} kind="dreamy" />;
        default:
          return null;
      }
    })}
  </>
);
