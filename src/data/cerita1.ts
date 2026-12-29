export const FPS = 30;

export const VIDEO_TITLE = "Petir Menyambar di Lagu Terakhir?!";

export type ChibiSide = "left" | "right";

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
  readonly label?: string;
  readonly rank?: number;
  readonly badgeColor?: string;
  readonly hookLines?: readonly { readonly text: string; readonly accent?: boolean }[];
  readonly hookLogo?: "spotify" | "youtube" | "instagram";
};

/**
 * Cerita Fiktif #1 (project 23, pilot 2026-12-29): kisah karangan Sairen
 * ngeband di hajatan desa kena petir. Format cerita, bukan ranking —
 * struktur naratif, substansi beda tiap scene (gerbang anti-repetitive).
 */
export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook — petir di lagu terakhir",
    hero: "projects/23/scenes/scene-01.webp",
    audio: "projects/23/audio/narration-01.mp3",
    expressionNumber: 4,
    expressionFile: "04-kaget.png",
    expressionName: "Kaget",
    chibiSide: "left",
    subtitle: "Petir menyambar di lagu terakhir!",
    highlight: "Petir menyambar",
    motion: "stage",
    accent: "#F59E0B",
    hookLines: [
      { text: "PETIR MENYAMBAR" },
      { text: "DI LAGU TERAKHIR" },
      { text: "KONSER KAMI?!", accent: true },
    ],
  },
  {
    id: 2,
    name: "Hujan deras, penonton joget",
    hero: "projects/23/scenes/scene-02.webp",
    audio: "projects/23/audio/narration-02.mp3",
    expressionNumber: 7,
    expressionFile: "07-tertawa.png",
    expressionName: "Tertawa",
    chibiSide: "left",
    subtitle: "Sudah basah, sekalian joget!",
    highlight: "sekalian joget",
    motion: "world",
    accent: "#3B82F6",
  },
  {
    id: 3,
    name: "Listrik mati total",
    hero: "projects/23/scenes/scene-03.webp",
    audio: "projects/23/audio/narration-03.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "right",
    subtitle: "Listrik mati, panggung gelap…",
    highlight: "Listrik mati",
    motion: "gallery",
    accent: "#8B5CF6",
  },
  {
    id: 4,
    name: "Penonton menghitung petir",
    hero: "projects/23/scenes/scene-04.webp",
    audio: "projects/23/audio/narration-04.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "left",
    subtitle: "Satu… dua… tiga… petir!",
    highlight: "petir",
    motion: "stage",
    accent: "#F59E0B",
    label: "1… 2… 3…",
  },
  {
    id: 5,
    name: "Nyanyi tanpa mikrofon",
    hero: "projects/23/scenes/scene-05.webp",
    audio: "projects/23/audio/narration-05.mp3",
    expressionNumber: 9,
    expressionFile: "09-rock.png",
    expressionName: "Rock",
    chibiSide: "left",
    subtitle: "Nyanyi tanpa mikrofon, penonton ikut!",
    highlight: "tanpa mikrofon",
    motion: "world",
    accent: "#E10600",
  },
  {
    id: 6,
    name: "Kucing biang keladinya",
    hero: "projects/23/scenes/scene-06.webp",
    audio: "projects/23/audio/narration-06.mp3",
    expressionNumber: 7,
    expressionFile: "07-tertawa.png",
    expressionName: "Tertawa",
    chibiSide: "right",
    subtitle: "Ternyata kabel diinjak kucing!",
    highlight: "diinjak kucing",
    motion: "soup",
    accent: "#14B8A6",
  },
  {
    id: 7,
    name: "Penutup — konser paling diingat",
    hero: "projects/23/scenes/scene-07.webp",
    audio: "projects/23/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Konser terbaik itu yang paling diingat!",
    highlight: "paling diingat",
    motion: "finale",
    accent: "#F59E0B",
  },
];
