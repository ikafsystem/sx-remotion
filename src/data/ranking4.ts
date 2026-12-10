export const FPS = 30;

export const VIDEO_TITLE = "5 Video Musik Paling Banyak Ditonton di YouTube?!";

export type ChibiSide = "left" | "right";

/**
 * Motion kinds reuse the Sayuran SceneCanvas (same layered-motion system:
 * still-image sway + independent particles). The names are the Sayuran
 * ones, the behaviour is generic.
 */
export type MotionKind =
  | "stage"
  | "soup"
  | "workshop"
  | "gallery"
  | "leek"
  | "world"
  | "finale";

export type SceneData = {
  readonly id: number;
  readonly name: string;
  readonly hero: string;
  readonly audio: string;
  readonly expressionNumber: number;
  readonly expressionFile: string;
  readonly expressionName: string;
  readonly chibiSide: ChibiSide;
  readonly subtitle: string;
  readonly highlight: string;
  readonly motion: MotionKind;
  readonly accent: string;
  /** Small fact chip drawn in Remotion, never baked into the image. */
  readonly label?: string;
  /** Rank number (5..1) for rank scenes (2-6). Drawn as a RankBadge. */
  readonly rank?: number;
  /** Badge color for this rank (Sairen's decision 2026-12-10). */
  readonly badgeColor?: string;
};

export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook",
    hero: "projects/14/scenes/scene-01.webp",
    audio: "projects/14/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "5 video musik paling ditonton, siapa nomor 1?!",
    highlight: "5 video musik paling",
    motion: "stage",
    accent: "#F59E0B",
  },
  {
    id: 2,
    name: "Peringkat #5 — Gangnam Style",
    hero: "projects/14/scenes/scene-02.webp",
    audio: "projects/14/audio/narration-02.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "left",
    subtitle: "Peringkat 5, Gangnam Style!",
    highlight: "Gangnam Style",
    motion: "stage",
    accent: "#3B82F6",
    label: "6,10 MILIAR",
    rank: 5,
    badgeColor: "#3B82F6",
  },
  {
    id: 3,
    name: "Peringkat #4 — Axel F",
    hero: "projects/14/scenes/scene-03.webp",
    audio: "projects/14/audio/narration-03.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "right",
    subtitle: "Peringkat 4, Axel F!",
    highlight: "Axel F",
    motion: "stage",
    accent: "#14B8A6",
    label: "6,25 MILIAR",
    rank: 4,
    badgeColor: "#14B8A6",
  },
  {
    id: 4,
    name: "Peringkat #3 — Shape of You",
    hero: "projects/14/scenes/scene-04.webp",
    audio: "projects/14/audio/narration-04.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Peringkat 3, Shape of You!",
    highlight: "Shape of You",
    motion: "stage",
    accent: "#F97316",
    label: "6,83 MILIAR",
    rank: 3,
    badgeColor: "#F97316",
  },
  {
    id: 5,
    name: "Peringkat #2 — See You Again",
    hero: "projects/14/scenes/scene-05.webp",
    audio: "projects/14/audio/narration-05.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Peringkat 2, See You Again!",
    highlight: "See You Again",
    motion: "stage",
    accent: "#E10600",
    label: "7,12 MILIAR",
    rank: 2,
    badgeColor: "#E10600",
  },
  {
    id: 6,
    name: "Peringkat #1 — Despacito",
    hero: "projects/14/scenes/scene-06.webp",
    audio: "projects/14/audio/narration-06.mp3",
    expressionNumber: 11,
    expressionFile: "11-menunjuk-konten.png",
    expressionName: "Menunjuk Konten",
    chibiSide: "right",
    subtitle: "Peringkat 1, Despacito!",
    highlight: "Despacito",
    motion: "world",
    accent: "#F59E0B",
    label: "9,15 MILIAR",
    rank: 1,
    badgeColor: "#F59E0B",
  },
  {
    id: 7,
    name: "Penutup — Despacito juaranya",
    hero: "projects/14/scenes/scene-07.webp",
    audio: "projects/14/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Despacito 9,15 miliar, juaranya!",
    highlight: "9,15 miliar",
    motion: "finale",
    accent: "#F59E0B",
  },
];
