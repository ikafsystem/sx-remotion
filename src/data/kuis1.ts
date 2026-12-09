export const FPS = 30;

export const VIDEO_TITLE = "Kuis Musik: Kamu Bisa Jawab Berapa?!";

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
    hero: "projects/6/scenes/scene-01.webp",
    audio: "projects/6/audio/narration-01.mp3",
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
    name: "Soal 1 — Piano",
    hero: "projects/6/scenes/scene-02.webp",
    audio: "projects/6/audio/narration-02.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "left",
    subtitle: "Piano punya berapa tuts?!",
    highlight: "tuts",
    motion: "gallery",
    accent: "#3B82F6",
    isQuestion: true,
    question: "Piano standar punya berapa tuts?",
    options: ["A. 68 tuts", "B. 88 tuts", "C. 108 tuts"],
    correctIndex: 1,
  },
  {
    id: 3,
    name: "Jawaban 1 — 88 Tuts",
    hero: "projects/6/scenes/scene-03.webp",
    audio: "projects/6/audio/narration-03.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "right",
    subtitle: "Jawabannya B, piano, 88 tuts!",
    highlight: "88 tuts",
    motion: "stage",
    accent: "#16A34A",
    label: "88 TUTS",
    isAnswer: true,
    question: "Piano standar punya berapa tuts?",
    options: ["A. 68 tuts", "B. 88 tuts", "C. 108 tuts"],
    correctIndex: 1,
  },
  {
    id: 4,
    name: "Soal 2 — Für Elise",
    hero: "projects/6/scenes/scene-04.webp",
    audio: "projects/6/audio/narration-04.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Für Elise karya siapa?!",
    highlight: "Für Elise",
    motion: "gallery",
    accent: "#8B5CF6",
    isQuestion: true,
    question: "Lagu Für Elise karya siapa?",
    options: ["A. Mozart", "B. Beethoven", "C. Bach"],
    correctIndex: 1,
  },
  {
    id: 5,
    name: "Jawaban 2 — Beethoven",
    hero: "projects/6/scenes/scene-05.webp",
    audio: "projects/6/audio/narration-05.mp3",
    expressionNumber: 7,
    expressionFile: "07-tertawa.png",
    expressionName: "Tertawa",
    chibiSide: "left",
    subtitle: "Jawabannya B, Beethoven!",
    highlight: "Beethoven",
    motion: "stage",
    accent: "#EAB308",
    label: "1810",
    isAnswer: true,
    question: "Lagu Für Elise karya siapa?",
    options: ["A. Mozart", "B. Beethoven", "C. Bach"],
    correctIndex: 1,
  },
  {
    id: 6,
    name: "Soal 3 — Luar Angkasa",
    hero: "projects/6/scenes/scene-06.webp",
    audio: "projects/6/audio/narration-06.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "right",
    subtitle: "Lagu pertama di luar angkasa?!",
    highlight: "luar angkasa",
    motion: "world",
    accent: "#0EA5E9",
    isQuestion: true,
    question: "Lagu pertama yang dimainkan dengan alat musik di luar angkasa apa?",
    options: [
      'A. "Happy Birthday"',
      'B. "Jingle Bells"',
      'C. "Twinkle Twinkle Little Star"',
    ],
    correctIndex: 1,
  },
  {
    id: 7,
    name: "Jawaban 3 — Jingle Bells",
    hero: "projects/6/scenes/scene-07.webp",
    audio: "projects/6/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Jawabannya B, Jingle Bells!",
    highlight: "Jingle Bells",
    motion: "finale",
    accent: "#E93C8B",
    label: "1965",
    isAnswer: true,
    question: "Lagu pertama yang dimainkan dengan alat musik di luar angkasa apa?",
    options: [
      'A. "Happy Birthday"',
      'B. "Jingle Bells"',
      'C. "Twinkle Twinkle Little Star"',
    ],
    correctIndex: 1,
  },
];
