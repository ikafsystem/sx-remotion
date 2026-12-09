export const FPS = 30;

export const VIDEO_TITLE = "Benarkah Kucing Bisa Tidur Karena Gitar?!";

export type ChibiSide = "left" | "right";

/**
 * Which set of moving layers a scene draws on top of its still image.
 * One still frame is not enough: every scene needs at least 2-3 independent
 * movements, so each kind pairs the image sway with its own particles.
 */
export type MotionKind =
  | "sleep" // 1: cat sleeping next to the guitar, notes rise, golden dust
  | "waves" // 2: cat ears + sound-wave rings, notes rise
  | "cello" // 3: Teie on cello + Snowdon, cats listen, notes rise
  | "purr" // 4: mother cat purring with kittens, hearts rise
  | "split" // 5: calm blue vs stressed red, notes rise, dust
  | "guitar" // 6: person playing acoustic guitar, cat asleep, notes rise
  | "finale"; // 7: cat waves, confetti, lights, notes, dust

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
    hero: "projects/4/scenes/scene-01.webp",
    audio: "projects/4/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "Kucing tidur gara-gara gitar? Benarkah?!",
    highlight: "gitar",
    motion: "sleep",
    accent: "#F5B301",
  },
  {
    id: 2,
    name: "Telinga Kucing",
    hero: "projects/4/scenes/scene-02.webp",
    audio: "projects/4/audio/narration-02.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Kucing dengar sampai sekitar 64 kHz!",
    highlight: "64 kHz",
    motion: "waves",
    accent: "#3B82F6",
    label: "64 kHz",
  },
  {
    id: 3,
    name: "Studi 47 Kucing",
    hero: "projects/4/scenes/scene-03.webp",
    audio: "projects/4/audio/narration-03.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "right",
    subtitle: "47 kucing diuji, hasilnya mengejutkan!",
    highlight: "47 kucing",
    motion: "cello",
    accent: "#8B5CF6",
    label: "47 kucing",
  },
  {
    id: 4,
    name: "Musik Meniru Dengkuran",
    hero: "projects/4/scenes/scene-04.webp",
    audio: "projects/4/audio/narration-04.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Musiknya meniru dengkuran kucing!",
    highlight: "dengkuran",
    motion: "purr",
    accent: "#E93C8B",
  },
  {
    id: 5,
    name: "Klasik vs Metal",
    hero: "projects/4/scenes/scene-05.webp",
    audio: "projects/4/audio/narration-05.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "left",
    subtitle: "Klasik tenang, metal bikin stres!",
    highlight: "metal",
    motion: "split",
    accent: "#F97316",
  },
  {
    id: 6,
    name: "Gitar Lembut vs Keras",
    hero: "projects/4/scenes/scene-06.webp",
    audio: "projects/4/audio/narration-06.mp3",
    expressionNumber: 10,
    expressionFile: "10-menikmati-musik.png",
    expressionName: "Menikmati Musik",
    chibiSide: "right",
    subtitle: "Gitar lembut boleh, yang keras jangan!",
    highlight: "lembut",
    motion: "guitar",
    accent: "#16A34A",
  },
  {
    id: 7,
    name: "CTA Coba Pelan-Pelan",
    hero: "projects/4/scenes/scene-07.webp",
    audio: "projects/4/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Coba pelan-pelan, subscribe ya!",
    highlight: "subscribe",
    motion: "finale",
    accent: "#EAB308",
  },
];
