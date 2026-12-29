/**
 * Cerita Fiktif #2 (project 24): "Nenek Minta Lagu Metal?!"
 * Boneka berlapis penuh sesuai riset 2026-12-29: pose-swap library,
 * squash-anticipation, kamera tidak diam, efek kode, chibi reaksi.
 */
export const FPS = 30;

export type PuppetScene = {
  readonly id: number;
  readonly audio: string;
  readonly subtitle: string;
  readonly highlight: string;
  readonly accent: string;
  readonly expressionFile: string;
  readonly chibiSide: "left" | "right";
  readonly hookLines?: readonly string[];
  /** which characters on stage */
  readonly sairen: "sing" | "kaget" | "tawa" | "none";
  readonly nenek: boolean;
  readonly band: boolean;
  readonly crowd: boolean;
  readonly effects: number; // LivingEffects sceneId
  readonly punch: boolean; // camera punch-in
};

export const SCENES: readonly PuppetScene[] = [
  {
    id: 1,
    audio: "projects/24/audio/narration-01.mp3",
    subtitle: "Manggung di nikahan, nenek maju ke panggung",
    highlight: "nenek maju",
    accent: "#E10600",
    expressionFile: "04-kaget.png",
    chibiSide: "left",
    hookLines: ["NENEK MINTA", "LAGU METAL", "DI NIKAHAN?!"],
    sairen: "sing",
    nenek: false,
    band: true,
    crowd: true,
    effects: 6,
    punch: false,
  },
  {
    id: 2,
    audio: "projects/24/audio/narration-02.mp3",
    subtitle: "Requestnya lagu metal paling keras!",
    highlight: "lagu metal",
    accent: "#F97316",
    expressionFile: "04-kaget.png",
    chibiSide: "left",
    sairen: "kaget",
    nenek: true,
    band: true,
    crowd: true,
    effects: 6,
    punch: true,
  },
  {
    id: 3,
    audio: "projects/24/audio/narration-03.mp3",
    subtitle: "Nenek hafal semua liriknya!",
    highlight: "hafal semua liriknya",
    accent: "#14B8A6",
    expressionFile: "03-penasaran.png",
    chibiSide: "right",
    sairen: "kaget",
    nenek: true,
    band: false,
    crowd: true,
    effects: 6,
    punch: false,
  },
  {
    id: 4,
    audio: "projects/24/audio/narration-04.mp3",
    subtitle: "Suara nenek menggelegar!",
    highlight: "menggelegar",
    accent: "#E10600",
    expressionFile: "05-kagum.png",
    chibiSide: "left",
    sairen: "tawa",
    nenek: true,
    band: true,
    crowd: true,
    effects: 2,
    punch: true,
  },
  {
    id: 5,
    audio: "projects/24/audio/narration-05.mp3",
    subtitle: "Tamu headbang, pengantin ikut joget",
    highlight: "headbang",
    accent: "#F59E0B",
    expressionFile: "09-rock.png",
    chibiSide: "left",
    sairen: "sing",
    nenek: true,
    band: true,
    crowd: true,
    effects: 2,
    punch: false,
  },
  {
    id: 6,
    audio: "projects/24/audio/narration-06.mp3",
    subtitle: "Ternyata mantan vokalis band rock 80-an",
    highlight: "mantan vokalis",
    accent: "#3B82F6",
    expressionFile: "05-kagum.png",
    chibiSide: "right",
    sairen: "tawa",
    nenek: true,
    band: false,
    crowd: true,
    effects: 6,
    punch: true,
  },
  {
    id: 7,
    audio: "projects/24/audio/narration-07.mp3",
    subtitle: "Jangan remehkan nenek. Subscribe ya!",
    highlight: "Subscribe",
    accent: "#E10600",
    expressionFile: "12-penutup-cta.png",
    chibiSide: "left",
    sairen: "tawa",
    nenek: true,
    band: true,
    crowd: true,
    effects: 7,
    punch: false,
  },
];
