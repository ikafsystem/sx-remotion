export const FPS = 30;

export const VIDEO_TITLE = "5 Artis dengan Pendengar Bulanan Terbanyak di Spotify?!";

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
  /** Big hook title lines (scene 1 only, locked 2026-12-12). */
  readonly hookLines?: readonly { readonly text: string; readonly accent?: boolean }[];
  /** Platform logo overlay above the hook title (scene 1 only). */
  readonly hookLogo?: "spotify" | "youtube";
};

export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook",
    hero: "projects/19/scenes/scene-01.webp",
    audio: "projects/19/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "5 artis paling didengar, siapa nomor 1?!",
    highlight: "5 artis paling didengar",
    motion: "stage",
    accent: "#F59E0B",
    hookLines: [
      { text: "5 ARTIS PALING" },
      { text: "BANYAK DIDENGAR" },
      { text: "123 JUTA?!", accent: true },
    ],
    hookLogo: "spotify",
  },
  {
    id: 2,
    name: "Peringkat #5 — Ariana Grande",
    hero: "projects/19/scenes/scene-02.webp",
    audio: "projects/19/audio/narration-02.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "left",
    subtitle: "Peringkat 5, Ariana Grande!",
    highlight: "Ariana Grande",
    motion: "stage",
    accent: "#3B82F6",
    label: "113,9 JUTA",
    rank: 5,
    badgeColor: "#3B82F6",
  },
  {
    id: 3,
    name: "Peringkat #4 — Rihanna",
    hero: "projects/19/scenes/scene-03.webp",
    audio: "projects/19/audio/narration-03.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "right",
    subtitle: "Peringkat 4, Rihanna!",
    highlight: "Rihanna",
    motion: "stage",
    accent: "#14B8A6",
    label: "114,6 JUTA",
    rank: 4,
    badgeColor: "#14B8A6",
  },
  {
    id: 4,
    name: "Peringkat #3 — The Weeknd",
    hero: "projects/19/scenes/scene-04.webp",
    audio: "projects/19/audio/narration-04.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Peringkat 3, The Weeknd!",
    highlight: "The Weeknd",
    motion: "stage",
    accent: "#F97316",
    label: "118,3 JUTA",
    rank: 3,
    badgeColor: "#F97316",
  },
  {
    id: 5,
    name: "Peringkat #2 — Bruno Mars",
    hero: "projects/19/scenes/scene-05.webp",
    audio: "projects/19/audio/narration-05.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Peringkat 2, Bruno Mars!",
    highlight: "Bruno Mars",
    motion: "stage",
    accent: "#E10600",
    label: "122,8 JUTA",
    rank: 2,
    badgeColor: "#E10600",
  },
  {
    id: 6,
    name: "Peringkat #1 — Justin Bieber",
    hero: "projects/19/scenes/scene-06.webp",
    audio: "projects/19/audio/narration-06.mp3",
    expressionNumber: 11,
    expressionFile: "11-menunjuk-konten.png",
    expressionName: "Menunjuk Konten",
    chibiSide: "right",
    subtitle: "Peringkat 1, Justin Bieber!",
    highlight: "Justin Bieber",
    motion: "world",
    accent: "#F59E0B",
    label: "123,3 JUTA",
    rank: 1,
    badgeColor: "#F59E0B",
  },
  {
    id: 7,
    name: "Penutup — Justin Bieber juaranya",
    hero: "projects/19/scenes/scene-07.webp",
    audio: "projects/19/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Justin Bieber 123 juta, juaranya!",
    highlight: "123 juta",
    motion: "finale",
    accent: "#F59E0B",
  },
];
