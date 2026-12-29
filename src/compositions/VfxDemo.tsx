import React from "react";
import {
  AbsoluteFill,
  CanvasImage,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Vfx, type VfxKind } from "../components/cerita/VfxStock";
import { LivingEffects } from "../components/cerita/LivingEffects";

export const VFX_DEMO_FPS = 30;
const SEG = 75; // 2.5s each

type Seg = {
  label: string;
  vfx: readonly VfxKind[];
  angle: "wide" | "closeup" | "pov" | "low";
  living?: number;
};

const SEGS: readonly Seg[] = [
  { label: "1. Lampu warna berganti (party)", vfx: ["colorWash"], angle: "wide", living: 6 },
  { label: "2. Strobe metal + asap panggung", vfx: ["strobe", "smoke"], angle: "wide" },
  { label: "3. Cahaya bulan + kunang-kunang", vfx: ["moonlight", "fireflies"], angle: "wide" },
  { label: "4. Flash HP penonton (lagu mellow)", vfx: ["flashlights", "vignetteDreamy"], angle: "wide" },
  { label: "5. Hati melayang (romantis)", vfx: ["hearts", "vignetteWarm"], angle: "closeup" },
  { label: "6. Speed lines (momen kaget)", vfx: ["speedLines"], angle: "closeup" },
  { label: "7. Debu emas (nostalgia warung)", vfx: ["dust", "vignetteWarm"], angle: "low" },
  { label: "8. Vignette horor bernapas", vfx: ["vignetteHorror", "moonlight"], angle: "pov" },
];

export const VFX_DEMO_FRAMES = SEG * SEGS.length;

const Stage: React.FC<{ seg: Seg }> = ({ seg }) => {
  const frame = useCurrentFrame();
  const bounce = Math.abs(Math.sin(frame / 7.5)) * -24;
  const cam =
    seg.angle === "closeup"
      ? `scale(${interpolate(frame, [0, SEG], [1.55, 1.75])}) translate(-120px, 190px)`
      : seg.angle === "low"
        ? `scale(1.25) translateY(150px)`
        : seg.angle === "pov"
          ? `scale(1.1) translateY(-40px)`
          : `scale(${interpolate(frame, [0, SEG], [1.14, 1.06])})`;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#14102a" }}>
      <AbsoluteFill style={{ transform: cam }}>
        <Img
          src={staticFile("projects/24/puppet/bg-nikahan.webp")}
          style={{
            position: "absolute",
            left: -170,
            top: -240,
            width: 1420,
            height: 2400,
            objectFit: "cover",
          }}
        />
        <CanvasImage
          name="gitaris"
          src={staticFile("projects/23/puppet/gitaris.png")}
          style={{
            position: "absolute",
            height: 820,
            width: "auto",
            left: -90,
            bottom: 360,
            transform: `translateY(${bounce * 0.7}px) rotate(${Math.sin(frame / 11) * 3}deg)`,
            transformOrigin: "bottom center",
          }}
        />
        <CanvasImage
          name="sairen"
          src={staticFile("projects/23/puppet/sairen.png")}
          style={{
            position: "absolute",
            height: 1080,
            width: "auto",
            left: 300,
            bottom: 280,
            transform: `translateY(${bounce}px) rotate(${Math.sin(frame / 15) * 2.4}deg)`,
            transformOrigin: "bottom center",
            filter: "drop-shadow(0 18px 22px rgba(5,8,18,0.45))",
          }}
        />
      </AbsoluteFill>
      {seg.living ? (
        <div style={{ position: "absolute", inset: 0 }}>
          <LivingEffects sceneId={seg.living} />
        </div>
      ) : null}
      <Vfx kinds={seg.vfx} />
      {seg.angle === "pov" ? (
        <CanvasImage
          name="sairen-belakang"
          src={staticFile("projects/24/puppet/sairen-belakang.png")}
          style={{
            position: "absolute",
            height: 1250,
            width: "auto",
            left: -190,
            bottom: -260,
            transform: `translateY(${Math.abs(Math.sin(frame / 7.5)) * -16}px)`,
            filter: "brightness(0.55) drop-shadow(0 0 34px rgba(0,0,0,0.65))",
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
          fontWeight: 900,
          fontSize: 54,
          color: "#fff",
          textShadow: "0 4px 0 #000, 0 8px 24px rgba(0,0,0,0.6)",
        }}
      >
        {seg.label}
      </div>
    </AbsoluteFill>
  );
};

export const VfxDemo: React.FC = () => (
  <AbsoluteFill>
    {SEGS.map((seg, i) => (
      <Sequence key={seg.label} from={i * SEG} durationInFrames={SEG}>
        <Stage seg={seg} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
