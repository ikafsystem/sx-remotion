export const FPS = 30;

export const VIDEO_TITLE = "Angklung: Satu Orang Cuma Satu Nada?!";

export type ChibiSide = "left" | "right";

/**
 * Which set of moving layers a scene draws on top of its still image.
 * One still frame is not enough: every scene needs at least 2-3 independent
 * movements, so each kind pairs the image sway with its own particles.
 */
export type MotionKind =
  | "notes" // 1: angklung sway, notes rise in order, clouds drift
  | "harvest" // 2: Dewi Sri floats, grain dust, bamboo sway
  | "klung" // 3: hands sway, "klung" notes pop each sway, leaves
  | "ensemble" // 4: players nod, notes converge into melody, confetti
  | "scale" // 5: do-re-mi ladder climbs, clouds sway
  | "teach" // 6: kids sway in turn, notes + flowers
  | "finale"; // 7: waves, confetti falls, stage lights spin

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
    hero: "projects/2/scenes/scene-01.webp",
    audio: "projects/2/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "Yo guys! Satu angklung cuma satu nada?!",
    highlight: "satu nada",
    motion: "notes",
    accent: "#F5B301",
  },
  {
    id: 2,
    name: "Bambu Jawa Barat",
    hero: "projects/2/scenes/scene-02.webp",
    audio: "projects/2/audio/narration-02.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Dari bambu Jawa Barat, sejak abad ke-7!",
    highlight: "abad ke-7",
    motion: "harvest",
    accent: "#2FA84F",
    label: "abad ke-7",
  },
  {
    id: 3,
    name: "Cara Main",
    hero: "projects/2/scenes/scene-03.webp",
    audio: "projects/2/audio/narration-03.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "right",
    subtitle: "Digoyang kiri-kanan, bunyinya 'klung'!",
    highlight: "klung",
    motion: "klung",
    accent: "#E93C8B",
  },
  {
    id: 4,
    name: "Satu Orang Satu Nada",
    hero: "projects/2/scenes/scene-04.webp",
    audio: "projects/2/audio/narration-04.mp3",
    expressionNumber: 10,
    expressionFile: "10-menikmati-musik.png",
    expressionName: "Menikmati Musik",
    chibiSide: "left",
    subtitle: "Satu orang satu nada, harus main bareng!",
    highlight: "bareng",
    motion: "ensemble",
    accent: "#3B82F6",
  },
  {
    id: 5,
    name: "Daeng Soetigna",
    hero: "projects/2/scenes/scene-05.webp",
    audio: "projects/2/audio/narration-05.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "left",
    subtitle: "Daeng Soetigna bikin angklung bisa do-re-mi!",
    highlight: "do-re-mi",
    motion: "scale",
    accent: "#8B5CF6",
    label: "1938",
  },
  {
    id: 6,
    name: "Udjo Ngalagena",
    hero: "projects/2/scenes/scene-06.webp",
    audio: "projects/2/audio/narration-06.mp3",
    expressionNumber: 11,
    expressionFile: "11-menunjuk-konten.png",
    expressionName: "Menunjuk Konten",
    chibiSide: "right",
    subtitle: "Udjo lestarikan dan sebarkan angklung!",
    highlight: "Udjo",
    motion: "teach",
    accent: "#F97316",
    label: "1966",
  },
  {
    id: 7,
    name: "CTA UNESCO",
    hero: "projects/2/scenes/scene-07.webp",
    audio: "projects/2/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "UNESCO 2010, angklung warisan dunia!",
    highlight: "UNESCO",
    motion: "finale",
    accent: "#EAB308",
    label: "2010",
  },
];
