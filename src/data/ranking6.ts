export const FPS = 30;

export const VIDEO_TITLE = "5 Album Terlaris Sepanjang Masa?!";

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
    hero: "projects/16/scenes/scene-01.webp",
    audio: "projects/16/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "5 album terlaris, siapa nomor 1?!",
    highlight: "5 album terlaris",
    motion: "stage",
    accent: "#F59E0B",
  },
  {
    id: 2,
    name: "Peringkat #5 — Bat Out of Hell",
    hero: "projects/16/scenes/scene-02.webp",
    audio: "projects/16/audio/narration-02.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "left",
    subtitle: "Peringkat 5, Bat Out of Hell!",
    highlight: "Bat Out of Hell",
    motion: "stage",
    accent: "#3B82F6",
    label: "43 JUTA",
    rank: 5,
    badgeColor: "#3B82F6",
  },
  {
    id: 3,
    name: "Peringkat #4 — The Dark Side of the Moon",
    hero: "projects/16/scenes/scene-03.webp",
    audio: "projects/16/audio/narration-03.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "right",
    subtitle: "Peringkat 4, Dark Side of the Moon!",
    highlight: "Dark Side of the Moon",
    motion: "stage",
    accent: "#14B8A6",
    label: "45 JUTA",
    rank: 4,
    badgeColor: "#14B8A6",
  },
  {
    id: 4,
    name: "Peringkat #3 — The Bodyguard",
    hero: "projects/16/scenes/scene-04.webp",
    audio: "projects/16/audio/narration-04.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Peringkat 3, The Bodyguard!",
    highlight: "The Bodyguard",
    motion: "stage",
    accent: "#F97316",
    label: "45 JUTA",
    rank: 3,
    badgeColor: "#F97316",
  },
  {
    id: 5,
    name: "Peringkat #2 — Back in Black",
    hero: "projects/16/scenes/scene-05.webp",
    audio: "projects/16/audio/narration-05.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Peringkat 2, Back in Black!",
    highlight: "Back in Black",
    motion: "stage",
    accent: "#E10600",
    label: "50 JUTA",
    rank: 2,
    badgeColor: "#E10600",
  },
  {
    id: 6,
    name: "Peringkat #1 — Thriller",
    hero: "projects/16/scenes/scene-06.webp",
    audio: "projects/16/audio/narration-06.mp3",
    expressionNumber: 11,
    expressionFile: "11-menunjuk-konten.png",
    expressionName: "Menunjuk Konten",
    chibiSide: "right",
    subtitle: "Peringkat 1, Thriller!",
    highlight: "Thriller",
    motion: "world",
    accent: "#F59E0B",
    label: "70 JUTA",
    rank: 1,
    badgeColor: "#F59E0B",
  },
  {
    id: 7,
    name: "Penutup — Thriller juaranya",
    hero: "projects/16/scenes/scene-07.webp",
    audio: "projects/16/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Thriller 70 juta, juaranya!",
    highlight: "70 juta",
    motion: "finale",
    accent: "#F59E0B",
  },
];
