import React from "react";
import { Composition } from "remotion";
import {
  SairenShorts,
  calculateMetadata,
} from "./compositions/SairenShorts";
import {
  SairenShortsAngklung,
  calculateMetadata as calculateAngklungMetadata,
} from "./compositions/SairenShortsAngklung";
import { FPS } from "./data/guitar";
import { FPS as ANGKUNG_FPS } from "./data/angklung";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SairenShortsGitar"
        component={SairenShorts}
        width={1080}
        height={1920}
        fps={FPS}
        calculateMetadata={calculateMetadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsAngklung"
        component={SairenShortsAngklung}
        width={1080}
        height={1920}
        fps={ANGKUNG_FPS}
        calculateMetadata={calculateAngklungMetadata}
        defaultProps={{ timings: [] }}
      />
    </>
  );
};
