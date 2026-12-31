/**
 * Cerita Fiktif #4 (project 26): "Kucing Naik ke Speaker?!"
 * Panggung kampus sore, full cewek, outfit Sairen hoodie kuning,
 * VFX colorWash + hearts (beda dari Cerita #3 dust+fireflies).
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
  readonly band: boolean;
  readonly crowd: boolean;
  readonly catEnergy: number;
  readonly punch: boolean;
};

export const SCENES: readonly PuppetScene[] = [
  { id: 1, audio: "projects/26/audio/narration-01.mp3", subtitle: "Kucing oren naik ke atas speaker!", highlight: "kucing oren", accent: "#E10600", expressionFile: "04-kaget.png", chibiSide: "left", hookLines: ["KUCING NAIK", "KE SPEAKER", "PAS MANGGUNG?!"], band: true, crowd: false, catEnergy: 0.7, punch: false },
  { id: 2, audio: "projects/26/audio/narration-02.mp3", subtitle: "Ekornya goyang ikut irama drum", highlight: "goyang ikut irama", accent: "#F97316", expressionFile: "03-penasaran.png", chibiSide: "left", band: true, crowd: false, catEnergy: 1.1, punch: true },
  { id: 3, audio: "projects/26/audio/narration-03.mp3", subtitle: "Tiduran di speaker, ngangguk-ngangguk", highlight: "ngangguk-ngangguk", accent: "#14B8A6", expressionFile: "10-menikmati-musik.png", chibiSide: "right", band: false, crowd: false, catEnergy: 0.35, punch: false },
  { id: 4, audio: "projects/26/audio/narration-04.mp3", subtitle: "Penonton malah ngerekam si kucing!", highlight: "bintang dadakan", accent: "#F59E0B", expressionFile: "07-tertawa.png", chibiSide: "left", band: true, crowd: true, catEnergy: 1, punch: true },
  { id: 5, audio: "projects/26/audio/narration-05.mp3", subtitle: "Mengeong pas di nada tinggi!", highlight: "nada tinggi", accent: "#E10600", expressionFile: "09-rock.png", chibiSide: "left", band: true, crowd: true, catEnergy: 1.6, punch: true },
  { id: 6, audio: "projects/26/audio/narration-06.mp3", subtitle: "Ternyata fans tetap acara musik kampus", highlight: "fans tetap", accent: "#3B82F6", expressionFile: "05-kagum.png", chibiSide: "right", band: false, crowd: true, catEnergy: 0.8, punch: false },
  { id: 7, audio: "projects/26/audio/narration-07.mp3", subtitle: "Tempat khusus buat dia. Subscribe ya!", highlight: "Subscribe", accent: "#E10600", expressionFile: "12-penutup-cta.png", chibiSide: "left", band: true, crowd: true, catEnergy: 1, punch: false },
];
