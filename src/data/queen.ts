export const FPS = 30;

export const VIDEO_TITLE =
  "Bohemian Rhapsody: Lagu 6 Menit yang Ditolak Radio?!";

export type ChibiSide = "left" | "right";

/**
 * Which set of moving layers a scene draws on top of its still image.
 * One still frame is not enough: every scene needs at least 2-3 independent
 * movements, so each kind pairs the image sway with its own particles.
 */
export type MotionKind =
  | "studio" // 1: Freddie in the studio, notes rise, golden dust
  | "band" // 2: four members on stage, lights sweep, confetti, notes
  | "piano" // 3: Freddie at the piano, notes + light streams rise
  | "tape" // 4: tape machines, layered waves converge, golden dust
  | "radio" // 5: DJ Kenny Everett, chart arrows climb, notes rise
  | "stadium" // 6: Live Aid Wembley, lights sweep, confetti, crowd
  | "finale"; // 7: band waves, lights, confetti, notes, dust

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
  /** Small year chip drawn in Remotion, never baked into the image. */
  readonly label?: string;
};

export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook",
    hero: "projects/3/scenes/scene-01.webp",
    audio: "projects/3/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "Yo guys! Lagu 6 menit ditolak radio?!",
    highlight: "6 menit",
    motion: "studio",
    accent: "#F5B301",
  },
  {
    id: 2,
    name: "Queen Terbentuk",
    hero: "projects/3/scenes/scene-02.webp",
    audio: "projects/3/audio/narration-02.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Queen: 4 orang, 1 suara legenda!",
    highlight: "legenda",
    motion: "band",
    accent: "#E10600",
    label: "1970",
  },
  {
    id: 3,
    name: "Tiga Gaya Satu Lagu",
    hero: "projects/3/scenes/scene-03.webp",
    audio: "projects/3/audio/narration-03.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "right",
    subtitle: "Balada + opera + rock, satu lagu?!",
    highlight: "satu lagu",
    motion: "piano",
    accent: "#8B5CF6",
    label: "1975",
  },
  {
    id: 4,
    name: "180 Suara Tanpa Synth",
    hero: "projects/3/scenes/scene-04.webp",
    audio: "projects/3/audio/narration-04.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "180 suara dilapis, tanpa synthesizer!",
    highlight: "tanpa synthesizer",
    motion: "tape",
    accent: "#3B82F6",
  },
  {
    id: 5,
    name: "Kenny Everett",
    hero: "projects/3/scenes/scene-05.webp",
    audio: "projects/3/audio/narration-05.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "left",
    subtitle: "Ditolak radio, malah nomor 1!",
    highlight: "nomor 1",
    motion: "radio",
    accent: "#F97316",
  },
  {
    id: 6,
    name: "Live Aid 1985",
    hero: "projects/3/scenes/scene-06.webp",
    audio: "projects/3/audio/narration-06.mp3",
    expressionNumber: 9,
    expressionFile: "09-rock.png",
    expressionName: "Rock",
    chibiSide: "right",
    subtitle: "Live Aid 1985: 20 menit legendaris!",
    highlight: "20 menit",
    motion: "stadium",
    accent: "#E93C8B",
    label: "1985",
  },
  {
    id: 7,
    name: "CTA Queen Abadi",
    hero: "projects/3/scenes/scene-07.webp",
    audio: "projects/3/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Queen abadi, subscribe ya!",
    highlight: "subscribe",
    motion: "finale",
    accent: "#EAB308",
  },
];
