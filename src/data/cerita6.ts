/** Cerita Fiktif #6 (project 28): "Request Lagu dari Mantan?!" Kafe akustik, campuran, cardigan pink, VFX flashlights+hearts. */
export const FPS = 30;
export type PuppetScene = { readonly id:number; readonly audio:string; readonly subtitle:string; readonly highlight:string; readonly accent:string; readonly expressionFile:string; readonly chibiSide:"left"|"right"; readonly hookLines?:readonly string[]; readonly band:boolean; readonly crowd:boolean; readonly special:boolean; readonly specialEnergy:number; readonly punch:boolean };
export const SCENES: readonly PuppetScene[] = [
 {id:1,audio:"projects/28/audio/narration-01.mp3",subtitle:"Kertas request: lagu kita dulu, ya",highlight:"lagu kita dulu",accent:"#E10600",expressionFile:"04-kaget.png",chibiSide:"left",hookLines:["REQUEST LAGU","DARI MANTAN","PAS MANGGUNG?!"],band:true,crowd:false,special:false,specialEnergy:0.6,punch:false},
 {id:2,audio:"projects/28/audio/narration-02.mp3",subtitle:"Itu tulisan mantan aku!",highlight:"mantan aku",accent:"#FF5FA2",expressionFile:"04-kaget.png",chibiSide:"left",band:false,crowd:false,special:true,specialEnergy:0.7,punch:true},
 {id:3,audio:"projects/28/audio/narration-03.mp3",subtitle:"Band aku malah heboh sendiri",highlight:"heboh",accent:"#F59E0B",expressionFile:"07-tertawa.png",chibiSide:"right",band:true,crowd:false,special:true,specialEnergy:0.8,punch:false},
 {id:4,audio:"projects/28/audio/narration-04.mp3",subtitle:"Satu kafe ikut nyanyi bareng",highlight:"ikut nyanyi",accent:"#14B8A6",expressionFile:"10-menikmati-musik.png",chibiSide:"left",band:true,crowd:true,special:true,specialEnergy:1,punch:true},
 {id:5,audio:"projects/28/audio/narration-05.mp3",subtitle:"Dia nangis sambil ketawa",highlight:"nangis sambil ketawa",accent:"#7AB8FF",expressionFile:"08-sedih.png",chibiSide:"left",band:false,crowd:true,special:true,specialEnergy:0.5,punch:true},
 {id:6,audio:"projects/28/audio/narration-06.mp3",subtitle:"Dia pesan lagu buat pacar barunya!",highlight:"pacar barunya",accent:"#E10600",expressionFile:"04-kaget.png",chibiSide:"right",band:true,crowd:true,special:true,specialEnergy:1.2,punch:true},
 {id:7,audio:"projects/28/audio/narration-07.mp3",subtitle:"Request kami saring dulu. Subscribe ya!",highlight:"Subscribe",accent:"#E10600",expressionFile:"12-penutup-cta.png",chibiSide:"left",band:true,crowd:true,special:false,specialEnergy:0.8,punch:false},
];
