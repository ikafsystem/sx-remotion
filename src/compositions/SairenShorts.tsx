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
import { Background } from "../components/Background";
import { ChibiCharacter } from "../components/ChibiCharacter";
import { HeroIllustration } from "../components/HeroIllustration";
import { SubtitleBar } from "../components/SubtitleBar";
import { FPS, SCENES, type SceneData } from "../data/guitar";

export type SceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type SairenShortsProps = {
  readonly timings: readonly SceneTiming[];
};

// Scene length follows the narration: ceil(audio) seconds + 0.5s (15 frames)
// of breathing room. Nothing here is measured by hand.
export const calculateMetadata: CalculateMetadataFunction<
  SairenShortsProps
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
    [durationInFrames - 60, durationInFrames],
    [0.22, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // The file opens with 1.242s of silence (measured with ffmpeg), so start
  // playback past it and let the music hit the first frame of the video.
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
      <HeroIllustration
        src={staticFile(scene.hero)}
        label={scene.label}
      />
      <SubtitleBar
        text={scene.subtitle}
        highlight={scene.highlight}
        side={scene.chibiSide}
      />
      <ChibiCharacter
        src={staticFile(`assets/chibi/${scene.expressionFile}`)}
        side={scene.chibiSide}
      />
      <Audio name={`Narasi ${scene.id}`} src={staticFile(scene.audio)} />
    </Sequence>
  );
};

export const SairenShorts: React.FC<SairenShortsProps> = ({ timings }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Background />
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
