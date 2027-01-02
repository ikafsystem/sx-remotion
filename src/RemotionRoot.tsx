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
import {
  SairenShortsQueen,
  calculateMetadata as calculateQueenMetadata,
} from "./compositions/SairenShortsQueen";
import {
  SairenShortsKucing,
  calculateMetadata as calculateKucingMetadata,
} from "./compositions/SairenShortsKucing";
import {
  SairenShortsSayuran,
  calculateMetadata as calculateSayuranMetadata,
} from "./compositions/SairenShortsSayuran";
import {
  SairenShortsKuis1,
  calculateMetadata as calculateKuis1Metadata,
} from "./compositions/SairenShortsKuis1";
import {
  SairenShortsKuis2,
  calculateMetadata as calculateKuis2Metadata,
} from "./compositions/SairenShortsKuis2";
import {
  SairenShortsKuis3,
  calculateMetadata as calculateKuis3Metadata,
} from "./compositions/SairenShortsKuis3";
import {
  SairenShortsKuis4,
  calculateMetadata as calculateKuis4Metadata,
} from "./compositions/SairenShortsKuis4";
import {
  SairenShortsRanking1,
  calculateMetadata as calculateRanking1Metadata,
} from "./compositions/SairenShortsRanking1";
import {
  SairenShortsRanking2,
  calculateMetadata as calculateRanking2Metadata,
} from "./compositions/SairenShortsRanking2";
import {
  SairenShortsRanking3,
  calculateMetadata as calculateRanking3Metadata,
} from "./compositions/SairenShortsRanking3";
import {
  SairenShortsRanking4,
  calculateMetadata as calculateRanking4Metadata,
} from "./compositions/SairenShortsRanking4";
import {
  SairenShortsRanking5,
  calculateMetadata as calculateRanking5Metadata,
} from "./compositions/SairenShortsRanking5";
import {
  SairenShortsRanking6,
  calculateMetadata as calculateRanking6Metadata,
} from "./compositions/SairenShortsRanking6";
import {
  SairenShortsRanking7,
  calculateMetadata as calculateRanking7Metadata,
} from "./compositions/SairenShortsRanking7";
import {
  SairenShortsRanking8,
  calculateMetadata as calculateRanking8Metadata,
} from "./compositions/SairenShortsRanking8";
import {
  SairenShortsRanking9,
  calculateMetadata as calculateRanking9Metadata,
} from "./compositions/SairenShortsRanking9";
import {
  SairenShortsRanking10,
  calculateMetadata as calculateRanking10Metadata,
} from "./compositions/SairenShortsRanking10";
import {
  SairenShortsRanking11,
  calculateMetadata as calculateRanking11Metadata,
} from "./compositions/SairenShortsRanking11";
import {
  SairenShortsRanking12,
  calculateMetadata as calculateRanking12Metadata,
} from "./compositions/SairenShortsRanking12";
import {
  SairenShortsCerita1,
  calculateMetadata as calculateCerita1Metadata,
} from "./compositions/SairenShortsCerita1";
import {
  PuppetDemo,
  PUPPET_DEMO_FPS,
  PUPPET_DEMO_FRAMES,
} from "./compositions/PuppetDemo";
import {
  SairenShortsCerita2,
  calculateMetadata as calculateCerita2Metadata,
} from "./compositions/SairenShortsCerita2";
import { FPS as CERITA2_FPS } from "./data/cerita2";
import {
  SairenShortsCerita3,
  calculateMetadata as calculateCerita3Metadata,
} from "./compositions/SairenShortsCerita3";
import { FPS as CERITA3_FPS } from "./data/cerita3";
import {
  SairenShortsCerita4,
  calculateMetadata as calculateCerita4Metadata,
} from "./compositions/SairenShortsCerita4";
import { FPS as CERITA4_FPS } from "./data/cerita4";
import {
  SairenShortsCerita5,
  calculateMetadata as calculateCerita5Metadata,
} from "./compositions/SairenShortsCerita5";
import { FPS as CERITA5_FPS } from "./data/cerita5";
import {
  SairenShortsCerita6,
  calculateMetadata as calculateCerita6Metadata,
} from "./compositions/SairenShortsCerita6";
import { FPS as CERITA6_FPS } from "./data/cerita6";
import {
  SairenShortsCerita7,
  calculateMetadata as calculateCerita7Metadata,
} from "./compositions/SairenShortsCerita7";
import { FPS as CERITA7_FPS } from "./data/cerita7";
import {
  SairenShortsCerita8,
  calculateMetadata as calculateCerita8Metadata,
} from "./compositions/SairenShortsCerita8";
import { FPS as CERITA8_FPS } from "./data/cerita8";
import {
  SairenShortsCerita9,
  calculateMetadata as calculateCerita9Metadata,
} from "./compositions/SairenShortsCerita9";
import { FPS as CERITA9_FPS } from "./data/cerita9";
import {
  VfxDemo,
  VFX_DEMO_FPS,
  VFX_DEMO_FRAMES,
} from "./compositions/VfxDemo";
import { FPS } from "./data/guitar";
import { FPS as ANGKUNG_FPS } from "./data/angklung";
import { FPS as QUEEN_FPS } from "./data/queen";
import { FPS as KUCING_FPS } from "./data/kucing";
import { FPS as SAYURAN_FPS } from "./data/sayuran";
import { FPS as KUIS1_FPS } from "./data/kuis1";
import { FPS as KUIS2_FPS } from "./data/kuis2";
import { FPS as KUIS3_FPS } from "./data/kuis3";
import { FPS as KUIS4_FPS } from "./data/kuis4";
import { FPS as RANKING1_FPS } from "./data/ranking1";
import { FPS as RANKING2_FPS } from "./data/ranking2";
import { FPS as RANKING3_FPS } from "./data/ranking3";
import { FPS as RANKING4_FPS } from "./data/ranking4";
import { FPS as RANKING5_FPS } from "./data/ranking5";
import { FPS as RANKING6_FPS } from "./data/ranking6";
import { FPS as RANKING7_FPS } from "./data/ranking7";
import { FPS as RANKING8_FPS } from "./data/ranking8";
import { FPS as RANKING9_FPS } from "./data/ranking9";
import { FPS as RANKING10_FPS } from "./data/ranking10";
import { FPS as RANKING11_FPS } from "./data/ranking11";
import { FPS as RANKING12_FPS } from "./data/ranking12";
import { FPS as CERITA1_FPS } from "./data/cerita1";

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
      <Composition
        id="SairenShortsQueen"
        component={SairenShortsQueen}
        width={1080}
        height={1920}
        fps={QUEEN_FPS}
        calculateMetadata={calculateQueenMetadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsKucing"
        component={SairenShortsKucing}
        width={1080}
        height={1920}
        fps={KUCING_FPS}
        calculateMetadata={calculateKucingMetadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsSayuran"
        component={SairenShortsSayuran}
        width={1080}
        height={1920}
        fps={SAYURAN_FPS}
        calculateMetadata={calculateSayuranMetadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsKuis1"
        component={SairenShortsKuis1}
        width={1080}
        height={1920}
        fps={KUIS1_FPS}
        calculateMetadata={calculateKuis1Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsKuis2"
        component={SairenShortsKuis2}
        width={1080}
        height={1920}
        fps={KUIS2_FPS}
        calculateMetadata={calculateKuis2Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsKuis3"
        component={SairenShortsKuis3}
        width={1080}
        height={1920}
        fps={KUIS3_FPS}
        calculateMetadata={calculateKuis3Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsKuis4"
        component={SairenShortsKuis4}
        width={1080}
        height={1920}
        fps={KUIS4_FPS}
        calculateMetadata={calculateKuis4Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking1"
        component={SairenShortsRanking1}
        width={1080}
        height={1920}
        fps={RANKING1_FPS}
        calculateMetadata={calculateRanking1Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking2"
        component={SairenShortsRanking2}
        width={1080}
        height={1920}
        fps={RANKING2_FPS}
        calculateMetadata={calculateRanking2Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking3"
        component={SairenShortsRanking3}
        width={1080}
        height={1920}
        fps={RANKING3_FPS}
        calculateMetadata={calculateRanking3Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking4"
        component={SairenShortsRanking4}
        width={1080}
        height={1920}
        fps={RANKING4_FPS}
        calculateMetadata={calculateRanking4Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking5"
        component={SairenShortsRanking5}
        width={1080}
        height={1920}
        fps={RANKING5_FPS}
        calculateMetadata={calculateRanking5Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking6"
        component={SairenShortsRanking6}
        width={1080}
        height={1920}
        fps={RANKING6_FPS}
        calculateMetadata={calculateRanking6Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking7"
        component={SairenShortsRanking7}
        width={1080}
        height={1920}
        fps={RANKING7_FPS}
        calculateMetadata={calculateRanking7Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking8"
        component={SairenShortsRanking8}
        width={1080}
        height={1920}
        fps={RANKING8_FPS}
        calculateMetadata={calculateRanking8Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking9"
        component={SairenShortsRanking9}
        width={1080}
        height={1920}
        fps={RANKING9_FPS}
        calculateMetadata={calculateRanking9Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking10"
        component={SairenShortsRanking10}
        width={1080}
        height={1920}
        fps={RANKING10_FPS}
        calculateMetadata={calculateRanking10Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking11"
        component={SairenShortsRanking11}
        width={1080}
        height={1920}
        fps={RANKING11_FPS}
        calculateMetadata={calculateRanking11Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsRanking12"
        component={SairenShortsRanking12}
        width={1080}
        height={1920}
        fps={RANKING12_FPS}
        calculateMetadata={calculateRanking12Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita1"
        component={SairenShortsCerita1}
        width={1080}
        height={1920}
        fps={CERITA1_FPS}
        calculateMetadata={calculateCerita1Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="PuppetDemo"
        component={PuppetDemo}
        width={1080}
        height={1920}
        fps={PUPPET_DEMO_FPS}
        durationInFrames={PUPPET_DEMO_FRAMES}
      />
      <Composition
        id="SairenShortsCerita2"
        component={SairenShortsCerita2}
        width={1080}
        height={1920}
        fps={CERITA2_FPS}
        calculateMetadata={calculateCerita2Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita3"
        component={SairenShortsCerita3}
        width={1080}
        height={1920}
        fps={CERITA3_FPS}
        calculateMetadata={calculateCerita3Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita4"
        component={SairenShortsCerita4}
        width={1080}
        height={1920}
        fps={CERITA4_FPS}
        calculateMetadata={calculateCerita4Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita5"
        component={SairenShortsCerita5}
        width={1080}
        height={1920}
        fps={CERITA5_FPS}
        calculateMetadata={calculateCerita5Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita6"
        component={SairenShortsCerita6}
        width={1080}
        height={1920}
        fps={CERITA6_FPS}
        calculateMetadata={calculateCerita6Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita7"
        component={SairenShortsCerita7}
        width={1080}
        height={1920}
        fps={CERITA7_FPS}
        calculateMetadata={calculateCerita7Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita8"
        component={SairenShortsCerita8}
        width={1080}
        height={1920}
        fps={CERITA8_FPS}
        calculateMetadata={calculateCerita8Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="SairenShortsCerita9"
        component={SairenShortsCerita9}
        width={1080}
        height={1920}
        fps={CERITA9_FPS}
        calculateMetadata={calculateCerita9Metadata}
        defaultProps={{ timings: [] }}
      />
      <Composition
        id="VfxDemo"
        component={VfxDemo}
        width={1080}
        height={1920}
        fps={VFX_DEMO_FPS}
        durationInFrames={VFX_DEMO_FRAMES}
      />
    </>
  );
};
