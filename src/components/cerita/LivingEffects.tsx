import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

/**
 * Living overlays for Cerita Fiktif (project 23+): rain, lightning flash,
 * sweeping spotlights, floating music notes, phone-flashlight sparkles and
 * confetti, drawn in code over the still anime hero. The characters inside
 * the illustration cannot move (single generated image); these overlays plus
 * camera motion are what make the scene feel alive.
 */

const seeded = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Rain: React.FC<{ intensity?: number }> = ({ intensity = 90 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: intensity }).map((_, i) => {
        const x = seeded(i, 1) * 1180 - 50;
        const speed = 26 + seeded(i, 2) * 22;
        const y = ((seeded(i, 3) * 2200 + frame * speed) % 2200) - 140;
        const len = 34 + seeded(i, 4) * 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 3,
              height: len,
              borderRadius: 2,
              background:
                "linear-gradient(180deg, rgba(180,215,255,0), rgba(190,220,255,0.75))",
              transform: "rotate(12deg)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Lightning flash spikes at given scene-local frames. */
const Lightning: React.FC<{ strikes: readonly number[] }> = ({ strikes }) => {
  const frame = useCurrentFrame();
  let opacity = 0;
  for (const s of strikes) {
    const d = frame - s;
    if (d >= 0 && d < 9) {
      opacity = Math.max(
        opacity,
        d === 0 ? 0.9 : d === 2 ? 0.25 : d === 3 ? 0.65 : 0.65 * (1 - d / 9),
      );
    }
  }
  if (opacity <= 0) return null;
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#eaf2ff", opacity, pointerEvents: "none" }}
    />
  );
};

const Spotlights: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = Math.sin(frame / 38) * 16;
  const cone = (left: number, rotate: number): React.CSSProperties => ({
    position: "absolute",
    top: -40,
    left,
    width: 340,
    height: 1250,
    background:
      "linear-gradient(180deg, rgba(255,224,130,0.34), rgba(255,224,130,0))",
    clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
    transformOrigin: "top center",
    transform: `rotate(${rotate}deg)`,
    mixBlendMode: "screen",
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <div style={cone(30, sweep)} />
      <div style={cone(710, -sweep)} />
    </AbsoluteFill>
  );
};

const FloatingNotes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const cycle = 150;
        const t = ((frame + i * 47) % cycle) / cycle;
        const x = 120 + seeded(i, 7) * 820 + Math.sin(frame / 24 + i) * 26;
        const y = 1250 - t * 780;
        const opacity = Math.sin(t * Math.PI) * 0.95;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 44 + seeded(i, 8) * 30,
              color: ["#FFD76E", "#FF8FA3", "#7EE0C3", "#8FC7FF"][i % 4],
              opacity,
              transform: `rotate(${Math.sin(frame / 20 + i * 2) * 16}deg)`,
              textShadow: "0 4px 14px rgba(0,0,0,0.45)",
              fontWeight: 900,
            }}
          >
            {i % 2 === 0 ? "♪" : "♫"}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const PhoneSparkles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 26 }).map((_, i) => {
        const x = 40 + seeded(i, 11) * 1000;
        const y = 1330 + seeded(i, 12) * 330 + Math.sin(frame / 16 + i * 3) * 10;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame / 13 + i * 1.7));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 13,
              height: 13,
              borderRadius: "50%",
              backgroundColor: "#FFF6D8",
              opacity: tw,
              boxShadow: "0 0 26px 10px rgba(255,240,190,0.55)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Confetti: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 70 }).map((_, i) => {
        const x = seeded(i, 21) * 1080 + Math.sin(frame / 18 + i) * 30;
        const speed = 5 + seeded(i, 22) * 6;
        const y = ((seeded(i, 23) * 2100 + frame * speed) % 2100) - 90;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 14,
              height: 22,
              borderRadius: 3,
              backgroundColor: ["#E10600", "#F59E0B", "#14B8A6", "#3B82F6", "#FF8FA3"][i % 5],
              transform: `rotate(${frame * (2 + seeded(i, 24) * 4) + i * 40}deg)`,
              opacity: 0.92,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const LivingEffects: React.FC<{ sceneId: number }> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return (
        <>
          <Spotlights />
          <Rain intensity={70} />
          <FloatingNotes />
          <Lightning strikes={[36, 118]} />
        </>
      );
    case 2:
      return (
        <>
          <Spotlights />
          <Rain intensity={130} />
          <FloatingNotes />
        </>
      );
    case 3:
      return (
        <>
          <Rain intensity={55} />
          <PhoneSparkles />
          <Lightning strikes={[150]} />
        </>
      );
    case 4:
      return (
        <>
          <Rain intensity={80} />
          <FloatingNotes />
          <Lightning strikes={[42, 96, 150]} />
        </>
      );
    case 5:
      return (
        <>
          <Rain intensity={45} />
          <PhoneSparkles />
          <FloatingNotes />
        </>
      );
    case 6:
      return (
        <>
          <Spotlights />
          <FloatingNotes />
        </>
      );
    case 7:
      return (
        <>
          <Spotlights />
          <Confetti />
          <FloatingNotes />
        </>
      );
    default:
      return null;
  }
};

/** Camera move per scene: slow push-in + pan, shake on lightning beats. */
export const cameraTransform = (
  sceneId: number,
  frame: number,
  durationInFrames: number,
): string => {
  const t = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });
  const zoomIn = sceneId === 3 || sceneId === 5;
  const scale = zoomIn ? 1.04 + t * 0.13 : 1.13 - t * 0.09;
  const panX = (sceneId % 2 === 0 ? -1 : 1) * (t - 0.5) * 46;
  const panY = (t - 0.5) * -30;
  let shakeX = 0;
  let shakeY = 0;
  const strikes =
    sceneId === 1 ? [36, 118] : sceneId === 4 ? [42, 96, 150] : sceneId === 3 ? [150] : [];
  for (const s of strikes) {
    const d = frame - s;
    if (d >= 0 && d < 10) {
      const amp = (10 - d) * 1.6;
      shakeX += Math.sin(d * 2.4) * amp;
      shakeY += Math.cos(d * 3.1) * amp * 0.7;
    }
  }
  return `scale(${scale}) translate(${panX + shakeX}px, ${panY + shakeY}px)`;
};
