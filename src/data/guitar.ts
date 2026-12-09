export const FPS = 30;

export const VIDEO_TITLE = "Leluhur Gitar Ternyata Bukan dari Spanyol?!";

export type ChibiSide = "left" | "right";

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
  readonly label?: string;
};

export const SCENES: readonly SceneData[] = [
  {
    id: 1,
    name: "Hook",
    hero: "assets/scenes/scene-01.webp",
    audio: "assets/audio/narration-01.mp3",
    expressionNumber: 1,
    expressionFile: "01-menyapa.png",
    expressionName: "Menyapa",
    chibiSide: "left",
    subtitle: "Yo guys! Gitar itu dari mana sih?",
    highlight: "Gitar",
  },
  {
    id: 2,
    name: "Oud dan Moor 711",
    hero: "assets/scenes/scene-02.webp",
    audio: "assets/audio/narration-02.mp3",
    expressionNumber: 6,
    expressionFile: "06-serius.png",
    expressionName: "Serius",
    chibiSide: "left",
    subtitle: "Leluhurnya oud, dibawa Moor tahun 711",
    highlight: "711",
    label: "711",
  },
  {
    id: 3,
    name: "Vihuela di Spanyol",
    hero: "assets/scenes/scene-03.webp",
    audio: "assets/audio/narration-03.mp3",
    expressionNumber: 3,
    expressionFile: "03-penasaran.png",
    expressionName: "Penasaran",
    chibiSide: "right",
    subtitle: "Di Spanyol lahir vihuela, mirip gitar!",
    highlight: "vihuela",
    label: "Abad ke-15",
  },
  {
    id: 4,
    name: "Empat ke Enam Senar",
    hero: "assets/scenes/scene-04.webp",
    audio: "assets/audio/narration-04.mp3",
    expressionNumber: 2,
    expressionFile: "02-menjelaskan.png",
    expressionName: "Menjelaskan",
    chibiSide: "left",
    subtitle: "Senarnya bertambah, jadi enam senar!",
    highlight: "enam senar",
  },
  {
    id: 5,
    name: "Antonio de Torres",
    hero: "assets/scenes/scene-05.webp",
    audio: "assets/audio/narration-05.mp3",
    expressionNumber: 5,
    expressionFile: "05-kagum.png",
    expressionName: "Kagum",
    chibiSide: "left",
    subtitle: "Torres bikin bentuk gitar klasik modern!",
    highlight: "Torres",
    label: "Antonio de Torres, ±1850",
  },
  {
    id: 6,
    name: "Gitar Listrik",
    hero: "assets/scenes/scene-06.webp",
    audio: "assets/audio/narration-06.mp3",
    expressionNumber: 9,
    expressionFile: "09-rock.png",
    expressionName: "Rock",
    chibiSide: "right",
    subtitle: "Tahun 1930-an lahir gitar listrik!",
    highlight: "1930-an",
    label: "1930-an",
  },
  {
    id: 7,
    name: "CTA",
    hero: "assets/scenes/scene-07.webp",
    audio: "assets/audio/narration-07.mp3",
    expressionNumber: 12,
    expressionFile: "12-penutup-cta.png",
    expressionName: "Penutup CTA",
    chibiSide: "left",
    subtitle: "Subscribe buat fakta musik lainnya!",
    highlight: "Subscribe",
  },
];
