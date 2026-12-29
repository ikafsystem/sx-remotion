import React from "react";
import {
  AbsoluteFill,
  CanvasImage,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { LivingEffects } from "../components/cerita/LivingEffects";

/**
 * Puppet-layer prototype (2026-12-29): background, drummer, guitarist and
 * Sairen are separate cutout layers animated independently (bob, sway,
 * squash, parallax camera), plus jumping crowd silhouettes and the living
 * overlays. Proof of concept for character movement without image-to-video.
 */
export const PUPPET_DEMO_FPS = 30;
export const PUPPET_DEMO_FRAMES = 270; // 9s

const Layer: React.FC<{
  src: string;
  height: number;
  left: number;
  bottom: number;
  transform: string;
  zIndex: number;
}> = ({ src, height, left, bottom, transform, zIndex }) => (
  <CanvasImage
    name={src}
    src={staticFile(src)}
    style={{
      position: "absolute",
      height,
      width: "auto",
      left,
      bottom,
      zIndex,
      transformOrigin: "bottom center",
      transform,
      filter: "drop-shadow(0 18px 22px rgba(5,8,18,0.45))",
    }}
  />
);

const Crowd: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ zIndex: 8, pointerEvents: "none" }}>
      {Array.from({ length: 9 }).map((_, i) => {
        const jump = Math.abs(Math.sin(frame / 6.5 + i * 1.3)) * -34;
        const x = -30 + i * 128;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              bottom: -70,
              width: 150,
              height: 230,
              transform: `translateY(${jump}px)`,
            }}
          >
            <div
              style={{
                width: 92,
                height: 92,
                borderRadius: "50%",
                backgroundColor: "#141a2e",
                margin: "0 auto",
              }}
            />
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: "60px 60px 0 0",
                backgroundColor: "#141a2e",
                marginTop: -18,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -58,
                left: i % 2 === 0 ? 6 : 118,
                width: 16,
                height: 86,
                borderRadius: 8,
                backgroundColor: "#141a2e",
                transform: `rotate(${Math.sin(frame / 5 + i) * 22}deg)`,
                transformOrigin: "bottom center",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -96,
                left: i % 2 === 0 ? -2 : 112,
                width: 13,
                height: 44,
                borderRadius: 6,
                backgroundColor: ["#FF5FA2", "#37E0C8", "#FFD76E", "#7AB8FF"][i % 4],
                boxShadow: `0 0 22px 6px ${["#FF5FA2", "#37E0C8", "#FFD76E", "#7AB8FF"][i % 4]}`,
                transform: `rotate(${Math.sin(frame / 5 + i) * 22}deg)`,
                transformOrigin: "bottom center",
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const PuppetDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const camScale = interpolate(frame, [0, PUPPET_DEMO_FRAMES], [1.08, 1.2]);
  const camX = interpolate(frame, [0, PUPPET_DEMO_FRAMES], [24, -24]);

  const beat = frame / 7.5;
  const sairenBounce = Math.abs(Math.sin(beat)) * -30;
  const sairenTilt = Math.sin(beat / 2) * 2.6;
  const sairenSquash = 1 + Math.sin(beat * 2) * 0.012;
  const gitarSway = Math.sin(frame / 11) * 3.4;
  const gitarBounce = Math.abs(Math.sin(beat + 1.2)) * -18;
  const drumBob = Math.sin(frame / 5.2) * 12;
  const drumTilt = Math.sin(frame / 6.8) * 1.8;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1526", overflow: "hidden" }}>
      <AbsoluteFill
        style={{ transform: `scale(${camScale}) translateX(${camX}px)` }}
      >
        <CanvasImage
          name="bg"
          src={staticFile("projects/23/puppet/bg.webp")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <Layer
          src="projects/23/puppet/drummer.png"
          height={640}
          left={520}
          bottom={560}
          zIndex={2}
          transform={`translateY(${drumBob}px) rotate(${drumTilt}deg)`}
        />
        <Layer
          src="projects/23/puppet/gitaris.png"
          height={900}
          left={-70}
          bottom={330}
          zIndex={3}
          transform={`translateY(${gitarBounce}px) rotate(${gitarSway}deg)`}
        />
        <Layer
          src="projects/23/puppet/sairen.png"
          height={1180}
          left={330}
          bottom={250}
          zIndex={4}
          transform={`translateY(${sairenBounce}px) rotate(${sairenTilt}deg) scaleY(${sairenSquash})`}
        />
      </AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, zIndex: 6 }}>
        <LivingEffects sceneId={2} />
      </div>
      <Crowd />
    </AbsoluteFill>
  );
};
