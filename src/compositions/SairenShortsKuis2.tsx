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
import { ChibiCharacter } from "../components/sayuran/ChibiCharacter";
import { SceneCanvas } from "../components/sayuran/SceneCanvas";
import { SubtitleCard } from "../components/sayuran/SubtitleCard";
import { SubscribeArrow } from "../components/angklung/SubscribeArrow";
import { QuizOptions } from "../components/kuis1/QuizOptions";
import { QuizTimer } from "../components/kuis1/QuizTimer";
import { FPS, SCENES, type SceneData } from "../data/kuis2";

export type SceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type SairenShortsKuis2Props = {
  readonly timings: readonly SceneTiming[];
};

/**
 * Scene length comes from the narration itself: ceil(audio seconds) * fps,
 * plus 15 frames (0.5s) of breathing room. Soal scenes (2, 4, 6) add 90
 * frames (3s) for the countdown timer + tick SFX at the end. No
 * hand-measured durations.
 *
 * Measured 2026-12-10 from the pushed narration MP3s (seconds):
 * 3.32 / 10.19 / 10.03 / 7.24 / 8.99 / 17.48 / 10.53 → 2535 frames, 84.5s.
 * Longer than Claude's ±56.5s estimate because Safura reads slower than
 * assumed — do NOT regenerate audio to chase seconds; the timeline
 * follows the audio.
 */
export const calculateMetadata: CalculateMetadataFunction<
  SairenShortsKuis2Props
> = async () => {
  const timings: SceneTiming[] = [];
  let from = 0;

  for (const scene of SCENES) {
    const audio = await getAudioData(staticFile(scene.audio));
    const timerFrames = scene.isQuestion ? 3 * FPS : 0;
    const durationInFrames =
      Math.ceil(audio.durationInSeconds) * FPS + timerFrames + 15;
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
      {scene.isQuestion && scene.question && scene.options ? (
        <>
          <QuizOptions
            question={scene.question}
            options={scene.options}
            correctIndex={scene.correctIndex ?? 1}
            mode="question"
          />
          <QuizTimer sceneDurationInFrames={timing.durationInFrames} />
          <Sequence
            name={`Tick ${scene.id}`}
            from={timing.durationInFrames - 3 * FPS}
            durationInFrames={3 * FPS}
          >
            <Audio
              name={`Tick ${scene.id}`}
              src={staticFile("assets/sfx/tick-3s.mp3")}
              volume={0.9}
            />
          </Sequence>
        </>
      ) : null}
      {scene.isAnswer && scene.question && scene.options ? (
        <>
          <QuizOptions
            question={scene.question}
            options={scene.options}
            correctIndex={scene.correctIndex ?? 1}
            mode="answer"
          />
          <Audio
            name={`Ding ${scene.id}`}
            src={staticFile("assets/sfx/ding.mp3")}
            durationInFrames={3 * FPS}
            volume={0.9}
          />
        </>
      ) : null}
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

export const SairenShortsKuis2: React.FC<SairenShortsKuis2Props> = ({
  timings,
}) => {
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
