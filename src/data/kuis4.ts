export const FPS = 30;

export const VIDEO_TITLE = "Kuis Musik #4: Kamu Bisa Jawab Berapa?!";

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
    hero: "projects/10/scenes/scene-01.webp",
    audio: "projects/10/audio/narration-01.mp3",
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
    name: "Soal 1 — Sasando",
    hero: "projects/10/scenes/scene-02.webp",
    audio: "projects/10/audio/narration-02.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "left",
    subtitle: "Sasando dari daerah mana?!",
    highlight: "Sasando",
    motion: "gallery",
    accent: "#3B82F6",
    isQuestion: true,
    question: "Alat musik Sasando berasal dari daerah mana?",
    options: ["A. Jawa Barat", "B. Bali", "C. Nusa Tenggara Timur"],
    correctIndex: 2,
  },
  {
    id: 3,
    name: "Jawaban 1 — NTT",
    hero: "projects/10/scenes/scene-03.webp",
    audio: "projects/10/audio/narration-03.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "right",
    subtitle: "Jawabannya C, NTT!",
    highlight: "NTT",
    motion: "stage",
    accent: "#16A34A",
    label: "ROTE",
    isAnswer: true,
    question: "Alat musik Sasando berasal dari daerah mana?",
    options: ["A. Jawa Barat", "B. Bali", "C. Nusa Tenggara Timur"],
    correctIndex: 2,
  },
  {
    id: 4,
    name: "Soal 2 — Rumah Kita",
    hero: "projects/10/scenes/scene-04.webp",
    audio: "projects/10/audio/narration-04.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "'Rumah Kita' milik band apa?!",
    highlight: "Rumah Kita",
    motion: "gallery",
    accent: "#8B5CF6",
    isQuestion: true,
    question: "Lagu 'Rumah Kita' yang hits itu milik band apa?",
    options: ["A. God Bless", "B. Slank", "C. Jamrud"],
    correctIndex: 0,
  },
  {
    id: 5,
    name: "Jawaban 2 — God Bless",
    hero: "projects/10/scenes/scene-05.webp",
    audio: "projects/10/audio/narration-05.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Jawabannya A, God Bless!",
    highlight: "God Bless",
    motion: "stage",
    accent: "#EAB308",
    label: "1988",
    isAnswer: true,
    question: "Lagu 'Rumah Kita' yang hits itu milik band apa?",
    options: ["A. God Bless", "B. Slank", "C. Jamrud"],
    correctIndex: 0,
  },
  {
    id: 6,
    name: "Soal 3 — Lilin-Lilin Kecil",
    hero: "projects/10/scenes/scene-06.webp",
    audio: "projects/10/audio/narration-06.mp3",
    expressionNumber: 11,
    expressionFile: "11-menunjuk-konten.png",
    expressionName: "Menunjuk Konten",
    chibiSide: "right",
    subtitle: "'Lilin-Lilin Kecil' dinyanyikan siapa?!",
    highlight: "Lilin-Lilin Kecil",
    motion: "world",
    accent: "#0EA5E9",
    isQuestion: true,
    question: "Siapa penyanyi asli lagu 'Lilin-Lilin Kecil'?",
    options: ["A. Ebiet G. Ade", "B. Chrisye", "C. Iwan Fals"],
    correctIndex: 1,
  },
  {
    id: 7,
    name: "Jawaban 3 — Chrisye",
    hero: "projects/10/scenes/scene-07.webp",
    audio: "projects/10/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Jawabannya B, Chrisye!",
    highlight: "Chrisye",
    motion: "finale",
    accent: "#E93C8B",
    label: "1977",
    isAnswer: true,
    question: "Siapa penyanyi asli lagu 'Lilin-Lilin Kecil'?",
    options: ["A. Ebiet G. Ade", "B. Chrisye", "C. Iwan Fals"],
    correctIndex: 1,
  },
];
