/**
 * Cerita Fiktif #5 (project 27): "Penonton di Baris Belakang?!" (horor)
 * Balai desa 2 latar (panggung + penonton), full cewek serba putih,
 * outfit Sairen gaun putih, VFX vignetteHorror + moonlight.
 * Sosok hantu diam total di antara penonton yang melompat.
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
  readonly bg: "panggung" | "penonton";
  readonly band: boolean;
  readonly crowd: boolean;
  readonly ghost: boolean;
  readonly punch: boolean;
};

export const SCENES: readonly PuppetScene[] = [
  { id: 1, audio: "projects/27/audio/narration-01.mp3", subtitle: "Ada sosok di baris paling belakang", highlight: "baris paling belakang", accent: "#E10600", expressionFile: "03-penasaran.png", chibiSide: "left", hookLines: ["PENONTON DI", "BARIS BELAKANG", "ITU SIAPA?!"], bg: "panggung", band: true, crowd: false, ghost: false, punch: false },
  { id: 2, audio: "projects/27/audio/narration-02.mp3", subtitle: "Semua lompat, dia diam saja...", highlight: "diam saja", accent: "#7AB8FF", expressionFile: "04-kaget.png", chibiSide: "left", bg: "penonton", band: false, crowd: true, ghost: true, punch: true },
  { id: 3, audio: "projects/27/audio/narration-03.mp3", subtitle: "Rambut panjang menutupi wajahnya", highlight: "menutupi wajahnya", accent: "#14B8A6", expressionFile: "06-serius.png", chibiSide: "right", bg: "penonton", band: false, crowd: true, ghost: true, punch: true },
  { id: 4, audio: "projects/27/audio/narration-04.mp3", subtitle: "Pas lampu menyapu, dia hilang!", highlight: "dia hilang", accent: "#E10600", expressionFile: "04-kaget.png", chibiSide: "left", bg: "penonton", band: false, crowd: true, ghost: false, punch: true },
  { id: 5, audio: "projects/27/audio/narration-05.mp3", subtitle: "Di foto, dia muncul lagi di pojok!", highlight: "muncul lagi", accent: "#F59E0B", expressionFile: "04-kaget.png", chibiSide: "left", bg: "penonton", band: false, crowd: true, ghost: true, punch: false },
  { id: 6, audio: "projects/27/audio/narration-06.mp3", subtitle: "Katanya dia cuma suka dengar musik", highlight: "suka dengar musik", accent: "#3B82F6", expressionFile: "02-menjelaskan.png", chibiSide: "right", bg: "panggung", band: true, crowd: false, ghost: false, punch: false },
  { id: 7, audio: "projects/27/audio/narration-07.mp3", subtitle: "Satu kursi kosong. Subscribe ya!", highlight: "Subscribe", accent: "#E10600", expressionFile: "12-penutup-cta.png", chibiSide: "left", bg: "panggung", band: true, crowd: false, ghost: false, punch: false },
];
