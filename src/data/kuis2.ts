export const FPS = 30;

export const VIDEO_TITLE = "Kuis Musik #2: Kamu Bisa Jawab Berapa?!";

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
  /** True for Soal scenes (2, 4, 6): +3s timer at the end of the scene. */
  readonly isQuestion?: boolean;
  /** True for Jawaban scenes (3, 5, 7): ding at reveal + options light up. */
  readonly isAnswer?: boolean;
  /** Full question text, drawn as a card above the options. */
  readonly question?: string;
  /** Options A/B/C, rendered as Remotion text (never in the image). */
  readonly options?: readonly string[];
  /** Index of the correct option (0-based). */
  readonly correctIndex?: number;
};

export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook",
    hero: "projects/8/scenes/scene-01.webp",
    audio: "projects/8/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "3 pertanyaan musik, berapa benar?!",
    highlight: "3 pertanyaan",
    motion: "stage",
    accent: "#F59E0B",
  },
  {
    id: 2,
    name: "Soal 1 — Indonesia Raya",
    hero: "projects/8/scenes/scene-02.webp",
    audio: "projects/8/audio/narration-02.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "left",
    subtitle: "Indonesia Raya ciptaan siapa?!",
    highlight: "Indonesia Raya",
    motion: "gallery",
    accent: "#3B82F6",
    isQuestion: true,
    question: "Lagu Indonesia Raya diciptakan oleh siapa?",
    options: ["A. Cornel Simanjuntak", "B. Ismail Marzuki", "C. W.R. Supratman"],
    correctIndex: 2,
  },
  {
    id: 3,
    name: "Jawaban 1 — Supratman",
    hero: "projects/8/scenes/scene-03.webp",
    audio: "projects/8/audio/narration-03.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "right",
    subtitle: "Jawabannya C, Supratman!",
    highlight: "Supratman",
    motion: "stage",
    accent: "#16A34A",
    label: "1928",
    isAnswer: true,
    question: "Lagu Indonesia Raya diciptakan oleh siapa?",
    options: ["A. Cornel Simanjuntak", "B. Ismail Marzuki", "C. W.R. Supratman"],
    correctIndex: 2,
  },
  {
    id: 4,
    name: "Soal 2 — Seruling",
    hero: "projects/8/scenes/scene-04.webp",
    audio: "projects/8/audio/narration-04.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Alat musik tertua apa?!",
    highlight: "tertua",
    motion: "gallery",
    accent: "#8B5CF6",
    isQuestion: true,
    question: "Alat musik tertua di dunia apa?",
    options: ["A. Drum", "B. Seruling", "C. Harpa"],
    correctIndex: 1,
  },
  {
    id: 5,
    name: "Jawaban 2 — Seruling",
    hero: "projects/8/scenes/scene-05.webp",
    audio: "projects/8/audio/narration-05.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Jawabannya B, seruling!",
    highlight: "seruling",
    motion: "stage",
    accent: "#EAB308",
    label: "35.000+ TAHUN",
    isAnswer: true,
    question: "Alat musik tertua di dunia apa?",
    options: ["A. Drum", "B. Seruling", "C. Harpa"],
    correctIndex: 1,
  },
  {
    id: 6,
    name: "Soal 3 — Organ",
    hero: "projects/8/scenes/scene-06.webp",
    audio: "projects/8/audio/narration-06.mp3",
    expressionNumber: 11,
    expressionFile: "11-menunjuk-konten.png",
    expressionName: "Menunjuk Konten",
    chibiSide: "right",
    subtitle: "Lagu ini dimainkan berapa lama?!",
    highlight: "berapa lama",
    motion: "world",
    accent: "#0EA5E9",
    isQuestion: true,
    question:
      "Ada lagu organ yang dimainkan di gereja Jerman sejak 2001 dan baru selesai tahun 2640. Berapa lama totalnya?",
    options: ["A. 639 tahun", "B. 100 tahun", "C. 10 tahun"],
    correctIndex: 0,
  },
  {
    id: 7,
    name: "Jawaban 3 — 639 Tahun",
    hero: "projects/8/scenes/scene-07.webp",
    audio: "projects/8/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Jawabannya A, 639 tahun!",
    highlight: "639 tahun",
    motion: "finale",
    accent: "#E93C8B",
    label: "639 TAHUN",
    isAnswer: true,
    question:
      "Ada lagu organ yang dimainkan di gereja Jerman sejak 2001 dan baru selesai tahun 2640. Berapa lama totalnya?",
    options: ["A. 639 tahun", "B. 100 tahun", "C. 10 tahun"],
    correctIndex: 0,
  },
];
