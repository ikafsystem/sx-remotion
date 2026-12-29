import React from "react";
import { Audio } from "@remotion/media";
import { getAudioData } from "@remotion/media-utils";
import type { CalculateMetadataFunction } from "remotion";
import {
  AbsoluteFill,
  CanvasImage,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChibiCharacter } from "../components/sayuran/ChibiCharacter";
import { SubtitleCard } from "../components/sayuran/SubtitleCard";
import { SubscribeArrow } from "../components/angklung/SubscribeArrow";
import { HookTitle } from "../components/hook/HookTitle";
import { LivingEffects } from "../components/cerita/LivingEffects";
import { FPS, SCENES, type PuppetScene } from "../data/cerita2";

export type SceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type Cerita2Props = { readonly timings: readonly SceneTiming[] };

export const calculateMetadata: CalculateMetadataFunction<
  Cerita2Props
> = async () => {
  const timings: SceneTiming[] = [];
  let from = 0;
  for (const scene of SCENES) {
    const audio = await getAudioData(staticFile(scene.audio));
    const durationInFrames = Math.ceil(audio.durationInSeconds) * FPS + 15;
    timings.push({ from, durationInFrames });
    from += durationInFrames;
  }
  return { durationInFrames: from, props: { timings } };
};

const BackgroundMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const volume = interpolate(
    frame,
    [0, 12, durationInFrames - 50, durationInFrames],
    [0, 0.16, 0.16, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <Audio
      name="BGM"
      src={staticFile("assets/bgm/bgm-harvestmoon.mp3")}
      trimBefore={Math.ceil(1.242 * fps)}
      durationInFrames={durationInFrames}
      volume={volume}
    />
  );
};

/** Cutout layer with squash-anticipation entrance + idle life. */
const Puppet: React.FC<{
  src: string;
  height: number;
  left: number;
  bottom: number;
  zIndex: number;
  phase: number;
  energy: number;
  enterDelay?: number;
}> = ({ src, height, left, bottom, zIndex, phase, energy, enterDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 11, mass: 0.7, stiffness: 160 },
    durationInFrames: 22,
  });
  const bounce = Math.abs(Math.sin(frame / 7.5 + phase)) * -26 * energy;
  const tilt = Math.sin(frame / 15 + phase * 2) * 2.4 * energy;
  const squash = 1 + Math.sin(frame / 3.75 + phase) * 0.012 * energy;
  const scaleIn = interpolate(enter, [0, 1], [0.7, 1]);
  const riseIn = interpolate(enter, [0, 1], [90, 0]);
  return (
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
        transform: `translateY(${bounce + riseIn}px) rotate(${tilt}deg) scale(${scaleIn}) scaleY(${squash})`,
        opacity: interpolate(enter, [0, 0.4], [0, 1], {
          extrapolateRight: "clamp",
        }),
        filter: "drop-shadow(0 18px 22px rgba(5,8,18,0.45))",
      }}
    />
  );
};

const Crowd: React.FC<{ energy: number }> = ({ energy }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        zIndex: 8,
        pointerEvents: "none",
        filter: "drop-shadow(0 -8px 14px rgba(255,196,110,0.4))",
      }}
    >
      {Array.from({ length: 9 }).map((_, i) => {
        const jump =
          Math.abs(Math.sin(frame / 6.5 + i * 1.3)) * -36 * energy;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: -30 + i * 128,
              bottom: -80,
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
                backgroundColor: "#33265e",
                margin: "0 auto",
              }}
            />
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: "60px 60px 0 0",
                backgroundColor: "#33265e",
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
                backgroundColor: "#33265e",
                transform: `rotate(${Math.sin(frame / 5 + i) * 24 * energy}deg)`,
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
                transform: `rotate(${Math.sin(frame / 5 + i) * 24 * energy}deg)`,
                transformOrigin: "bottom center",
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const SAirenSrc = {
  sing: "projects/23/puppet/sairen.png",
  kaget: "projects/24/puppet/sairen-kaget.png",
  tawa: "projects/24/puppet/sairen-tawa.png",
} as const;

const Scene: React.FC<{ scene: PuppetScene; timing: SceneTiming }> = ({
  scene,
  timing,
}) => {
  const frame = useCurrentFrame();
  const energy = scene.id >= 4 ? 1.25 : 0.8;
  const camScale = scene.punch
    ? interpolate(frame, [0, 18, timing.durationInFrames], [1.06, 1.18, 1.22], {
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [0, timing.durationInFrames], [1.16, 1.07]);
  const camX = interpolate(
    frame,
    [0, timing.durationInFrames],
    [scene.id % 2 === 0 ? -22 : 22, scene.id % 2 === 0 ? 22 : -22],
  );
  const chibiBounce = Math.abs(Math.sin(frame / 7.5)) * -22;

  return (
    <Sequence
      name={`Scene ${scene.id}`}
      from={timing.from}
      durationInFrames={timing.durationInFrames}
    >
      <AbsoluteFill
        style={{ transform: `scale(${camScale}) translateX(${camX}px)` }}
      >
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
        {scene.band ? (
          <>
            <Puppet
              src="projects/23/puppet/drummer.png"
              height={560}
              left={560}
              bottom={600}
              zIndex={2}
              phase={2}
              energy={energy}
            />
            <Puppet
              src="projects/23/puppet/gitaris.png"
              height={820}
              left={-90}
              bottom={360}
              zIndex={3}
              phase={1}
              energy={energy}
            />
          </>
        ) : null}
        {scene.nenek ? (
          <Puppet
            src="projects/24/puppet/nenek.png"
            height={980}
            left={scene.sairen === "none" ? 200 : 500}
            bottom={300}
            zIndex={5}
            phase={3}
            energy={scene.id >= 4 ? 1.4 : 0.7}
            enterDelay={scene.id === 2 ? 30 : 0}
          />
        ) : null}
        {scene.sairen !== "none" ? (
          <Puppet
            src={SAirenSrc[scene.sairen]}
            height={1080}
            left={scene.nenek ? 40 : 280}
            bottom={280}
            zIndex={4}
            phase={0}
            energy={energy}
          />
        ) : null}
      </AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, zIndex: 6 }}>
        <LivingEffects sceneId={scene.effects} />
      </div>
      {scene.crowd ? <Crowd energy={energy} /> : null}
      {scene.hookLines ? <HookTitle lines={scene.hookLines} /> : null}
      <SubtitleCard
        text={scene.subtitle}
        highlight={scene.highlight}
        accent={scene.accent}
        side={scene.chibiSide}
      />
      <AbsoluteFill style={{ transform: `translateY(${chibiBounce}px)` }}>
        <ChibiCharacter
          src={staticFile(`assets/chibi/${scene.expressionFile}`)}
          side={scene.chibiSide}
        />
      </AbsoluteFill>
      {scene.id === 7 ? (
        <SubscribeArrow sceneDurationInFrames={timing.durationInFrames} />
      ) : null}
      <Audio name={`Narasi ${scene.id}`} src={staticFile(scene.audio)} />
    </Sequence>
  );
};

export const SairenShortsCerita2: React.FC<Cerita2Props> = ({ timings }) => (
  <AbsoluteFill style={{ backgroundColor: "#17102a", overflow: "hidden" }}>
    <BackgroundMusic />
    {SCENES.map((scene, index) => {
      const timing = timings[index];
      return timing ? (
        <Scene key={scene.id} scene={scene} timing={timing} />
      ) : null;
    })}
  </AbsoluteFill>
);
