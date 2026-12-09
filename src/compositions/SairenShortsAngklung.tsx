import React from "react";
import { Audio } from "@remotion/media";
import { getAudioData } from "@remotion/media-utils";
import type { CalculateMetadataFunction } from "remotion";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChibiCharacter } from "../components/angklung/ChibiCharacter";
import { SceneCanvas } from "../components/angklung/SceneCanvas";
import { SubtitleCard } from "../components/angklung/SubtitleCard";
import { SubscribeArrow } from "../components/angklung/SubscribeArrow";
import { FPS, SCENES, type SceneData } from "../data/angklung";

export type SceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type SairenShortsAngklungProps = {
  readonly timings: readonly SceneTiming[];
};

/**
 * Scene length comes from the narration itself: ceil(audio seconds) * fps,
 * plus 15 frames (0.5s) of breathing room. No hand-measured durations.
 */
export const calculateMetadata: CalculateMetadataFunction<
  SairenShortsAngklungProps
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

  // bgm-harvestmoon.mp3 opens with 1.242s of silence, so skip it and let the
  // music land on frame 0.
  const headSilenceInFrames = Math.ceil(1.242 * fps);

  return (
    <Audio
      name="BGM Harvest Moon"
      src={staticFile("assets/bgm/bgm-harvestmoon.mp3")}
      trimBefore={headSilenceInFrames}
      durationInFrames={durationInFrames}
      volume={volume}
    />
  );
};

const Scene: React.FC<{ scene: SceneData; timing: SceneTiming }> = ({
  scene,
  timing,
}) => {
  return (
    <Sequence
      name={`Scene ${scene.id} — ${scene.name}`}
      from={timing.from}
      durationInFrames={timing.durationInFrames}
    >
      <SceneCanvas
        src={staticFile(scene.hero)}
        motion={scene.motion}
        accent={scene.accent}
        label={scene.label}
      />
      <SubtitleCard
        text={scene.subtitle}
        highlight={scene.highlight}
        accent={scene.accent}
        side={scene.chibiSide}
      />
      <ChibiCharacter
        src={staticFile(`assets/chibi/${scene.expressionFile}`)}
        side={scene.chibiSide}
      />
      {scene.id === 7 ? (
        <SubscribeArrow sceneDurationInFrames={timing.durationInFrames} />
      ) : null}
      <Audio name={`Narasi ${scene.id}`} src={staticFile(scene.audio)} />
    </Sequence>
  );
};

export const SairenShortsAngklung: React.FC<
  SairenShortsAngklungProps
> = ({ timings }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#101820" }}>
      <BackgroundMusic />
      {SCENES.map((scene, index) => {
        const timing = timings[index];
        if (!timing) {
          return null;
        }
        return <Scene key={scene.id} scene={scene} timing={timing} />;
      })}
    </AbsoluteFill>
  );
};
