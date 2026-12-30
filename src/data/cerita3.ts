/**
 * Cerita Fiktif #3 (project 25): "Hansip Suka Metal?!"
 * Warung malam, full cewek, outfit Sairen jaket army hijau,
 * VFX debu emas + kunang-kunang (beda dari Cerita #2).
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
  readonly sairen: boolean;
  readonly hansip: boolean;
  readonly band: boolean;
  readonly crowd: boolean;
  readonly punch: boolean;
};

export const SCENES: readonly PuppetScene[] = [
  {
    id: 1,
    audio: "projects/25/audio/narration-01.mp3",
    subtitle: "Pulang latihan, mampir warung kopi",
    highlight: "warung kopi",
    accent: "#E10600",
    expressionFile: "01-menyapa.png",
    chibiSide: "left",
    hookLines: ["HANSIP MINTA", "LAGU METAL", "TENGAH MALAM?!"],
    sairen: true,
    hansip: false,
    band: true,
    crowd: false,
    punch: false,
  },
  {
    id: 2,
    audio: "projects/25/audio/narration-02.mp3",
    subtitle: "Kirain ditegur, ternyata request metal!",
    highlight: "request metal",
    accent: "#F97316",
    expressionFile: "04-kaget.png",
    chibiSide: "left",
    sairen: true,
    hansip: true,
    band: true,
    crowd: false,
    punch: true,
  },
  {
    id: 3,
    audio: "projects/25/audio/narration-03.mp3",
    subtitle: "Pak hansip hafal lagu metal legendaris!",
    highlight: "hafal lagu metal",
    accent: "#14B8A6",
    expressionFile: "04-kaget.png",
    chibiSide: "right",
    sairen: true,
    hansip: true,
    band: false,
    crowd: false,
    punch: false,
  },
  {
    id: 4,
    audio: "projects/25/audio/narration-04.mp3",
    subtitle: "Kentongan pak hansip jadi drumnya!",
    highlight: "Kentongan",
    accent: "#E10600",
    expressionFile: "09-rock.png",
    chibiSide: "left",
    sairen: true,
    hansip: true,
    band: true,
    crowd: false,
    punch: true,
  },
  {
    id: 5,
    audio: "projects/25/audio/narration-05.mp3",
    subtitle: "Warga keluar rumah ikut headbang",
    highlight: "headbang",
    accent: "#F59E0B",
    expressionFile: "07-tertawa.png",
    chibiSide: "left",
    sairen: true,
    hansip: true,
    band: true,
    crowd: true,
    punch: false,
  },
  {
    id: 6,
    audio: "projects/25/audio/narration-06.mp3",
    subtitle: "Ternyata dulu drummer band kampung",
    highlight: "drummer band kampung",
    accent: "#3B82F6",
    expressionFile: "05-kagum.png",
    chibiSide: "right",
    sairen: true,
    hansip: true,
    band: false,
    crowd: true,
    punch: true,
  },
  {
    id: 7,
    audio: "projects/25/audio/narration-07.mp3",
    subtitle: "Ronda aman dan meriah. Subscribe ya!",
    highlight: "Subscribe",
    accent: "#E10600",
    expressionFile: "12-penutup-cta.png",
    chibiSide: "left",
    sairen: true,
    hansip: true,
    band: true,
    crowd: true,
    punch: false,
  },
];
