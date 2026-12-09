export const FPS = 30;

export const VIDEO_TITLE = "Orkestra Ini Main Musik Pakai Sayuran?!";

export type ChibiSide = "left" | "right";

/**
 * Which set of moving layers a scene draws on top of its still image.
 * One still frame is not enough: every scene needs at least 2-3 independent
 * movements, so each kind pairs the image sway with its own particles.
 */
export type MotionKind =
  | "stage" // 1: musicians on stage, lights sweep, notes rise
  | "soup" // 2: friends cooking soup, steam, notes rise
  | "workshop" // 3: drilling/carving vegetables, notes rise, dust
  | "gallery" // 4: vegetable instruments on display, notes rise
  | "leek" // 5: Meinharter leek violin, squiggly notes rise
  | "world" // 6: festival stage, globe, trophy, confetti
  | "finale"; // 7: soup for the audience, confetti, notes, dust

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
};

export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook",
    hero: "projects/5/scenes/scene-01.webp",
    audio: "projects/5/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "Orkestra ini main musik pakai sayuran?!",
    highlight: "sayuran",
    motion: "stage",
    accent: "#E93C8B",
  },
  {
    id: 2,
    name: "Asal-Usul 1998",
    hero: "projects/5/scenes/scene-02.webp",
    audio: "projects/5/audio/narration-02.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Berawal dari lelucon saat masak sup!",
    highlight: "lelucon",
    motion: "soup",
    accent: "#F97316",
    label: "1998",
  },
  {
    id: 3,
    name: "Dibuat Fresh",
    hero: "projects/5/scenes/scene-03.webp",
    audio: "projects/5/audio/narration-03.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "right",
    subtitle: "100-150 kilo sayur, dibuat 2 jam!",
    highlight: "100-150",
    motion: "workshop",
    accent: "#16A34A",
    label: "100-150 kg",
  },
  {
    id: 4,
    name: "Galeri Instrumen",
    hero: "projects/5/scenes/scene-04.webp",
    audio: "projects/5/audio/narration-04.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Wortel jadi suling, labu jadi drum!",
    highlight: "suling",
    motion: "gallery",
    accent: "#8B5CF6",
  },
  {
    id: 5,
    name: "Biola Daun Bawang",
    hero: "projects/5/scenes/scene-05.webp",
    audio: "projects/5/audio/narration-05.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "left",
    subtitle: "Biola daun bawang, bunyinya mencicit!",
    highlight: "mencicit",
    motion: "leek",
    accent: "#22C55E",
  },
  {
    id: 6,
    name: "Rekor Dunia",
    hero: "projects/5/scenes/scene-06.webp",
    audio: "projects/5/audio/narration-06.mp3",
    expressionNumber: 10,
    expressionFile: "10-menikmati-musik.png",
    expressionName: "Menikmati Musik",
    chibiSide: "right",
    subtitle: "344 konser sampai 2024, rekor dunia!",
    highlight: "344",
    motion: "world",
    accent: "#EAB308",
    label: "344 konser",
  },
  {
    id: 7,
    name: "Sup untuk Penonton",
    hero: "projects/5/scenes/scene-07.webp",
    audio: "projects/5/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Habis main, sayurnya jadi sup! Subscribe ya!",
    highlight: "subscribe",
    motion: "finale",
    accent: "#F59E0B",
  },
];
