#!/usr/bin/env node
/**
 * generate-narration.js — generate semua narasi ElevenLabs sekaligus.
 *
 * Masalah yang diselesaikan: generate manual 1 per 1 di website ElevenLabs
 * (7x buka, paste, klik, download, rename). Script ini membaca 1 file
 * manifest per project, lalu generate ketujuh MP3 berurutan dan langsung
 * menyimpannya ke folder audio project itu. Satu perintah, <1 menit.
 *
 * CARA PAKAI (di PowerShell, dari C:\Remotion):
 *   1. Buat API key di ElevenLabs: buka elevenlabs.io → Developers → API Keys
 *      → Create. Beri nama misal "sairen-shorts". (Opsional: batasi quota
 *      key-nya, misal 5.000 karakter, supaya bug tidak menghabiskan jatah.)
 *   2. Simpan key di file .env di C:\Remotion (SATU baris, tanpa tanda kutip):
 *        ELEVENLABS_API_KEY=sk_xxxxxxxxxxxxxxxx
 *      JANGAN commit .env ke git dan JANGAN kirim key ke siapa pun (termasuk
 *      ke pawpaw) — key dibaca dari komputermu sendiri, tidak pernah keluar.
 *   3. Pastikan manifest ada: public\projects\<N>\narration.json
 *      (pawpaw yang buatkan file ini bareng prompt ElevenLabs tiap video)
 *   4. Jalankan:
 *        node tools\generate-narration.js <N>
 *      contoh: node tools\generate-narration.js 7
 *   5. File MP3 langsung tersimpan di public\projects\<N>\audio\
 *      (narration-01.mp3 dst). Tinggal git add / commit / push seperti biasa.
 *
 * OPSI:
 *   --dry-run   Cek manifest + hitung karakter tanpa memanggil API
 *               (tidak makan kredit, tidak butuh key).
 *
 * CATATAN PENTING:
 * - API memakai KUOTA KARAKTER YANG SAMA dengan website — script ini
 *   menghemat WAKTU (tidak perlu klik 1 per 1), bukan menghemat kredit.
 *   1 video ≈ 700-900 karakter, sama seperti generate manual.
 * - Voice dicari berdasarkan nama di manifest ("Safure"). Kalau tidak
 *   ketemu di akunmu, script berhenti SEBELUM generate apa pun dan
 *   menampilkan daftar voice yang tersedia di akunmu.
 * - Kalau paketmu Free, ada dua batasan API (per dokumentasi ElevenLabs):
 *   (a) voice dari Voice Library (seperti Safure) mungkin butuh paket
 *   Creator ke atas; (b) paket Free tidak termasuk lisensi komersial.
 *   Kalau script error 422 soal voice, itu tandanya — cek paketmu.
 *
 * Dibutuhkan: Node.js saja (sudah ada karena Remotion). Tanpa dependency.
 */

const fs = require("fs");
const path = require("path");

const API_BASE = "https://api.elevenlabs.io/v1";
const DEFAULT_MODEL = "eleven_multilingual_v2";
const DEFAULT_OUTPUT_FORMAT = "mp3_44100_128";

function die(message) {
  console.error("\n❌ " + message);
  process.exit(1);
}

function loadEnvFile(cwd) {
  const envPath = path.join(cwd, ".env");
  if (!fs.existsSync(envPath)) return {};
  const out = {};
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    out[trimmed.slice(0, eq).trim()] = trimmed
      .slice(eq + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return out;
}

async function apiJson(url, apiKey) {
  const res = await fetch(url, { headers: { "xi-api-key": apiKey } });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    die(`API error ${res.status} saat GET ${url}\n${body.slice(0, 500)}`);
  }
  return res.json();
}

async function findVoiceId(apiKey, voiceName) {
  const data = await apiJson(`${API_BASE}/voices`, apiKey);
  const voices = data.voices || [];
  const exact = voices.find(
    (v) => v.name && v.name.toLowerCase() === voiceName.toLowerCase(),
  );
  if (exact) return exact;
  console.error(`\nVoice "${voiceName}" tidak ketemu di akunmu. Voice yang tersedia:`);
  for (const v of voices) console.error(`  - ${v.name} (${v.voice_id})`);
  console.error(
    `\nKalau "${voiceName}" adalah voice dari Voice Library, tambahkan dulu ke\nakunmu lewat website ElevenLabs (Voice Library → Add to my voices),\natau cek apakah paketmu mengizinkan voice library lewat API.`,
  );
  process.exit(1);
}

async function generateOne(apiKey, voiceId, scene, model, settings, outPath) {
  const url = `${API_BASE}/text-to-speech/${voiceId}?output_format=${DEFAULT_OUTPUT_FORMAT}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: scene.text,
      model_id: model,
      voice_settings: settings,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    let hint = body.slice(0, 500);
    if (res.status === 401) {
      hint +=
        "\n\nKemungkinan: API key salah, atau kuota karakter habis (quota_exceeded).\nCek sisa kuota di dashboard ElevenLabs.";
    }
    if (res.status === 422) {
      hint +=
        "\n\nKemungkinan: voice/model ini tidak tersedia di paketmu lewat API\n(misal voice library di paket Free butuh Creator ke atas).";
    }
    die(`Gagal generate ${scene.file} (HTTP ${res.status})\n${hint}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buf);
  const cost = res.headers.get("character-cost");
  return cost ? parseInt(cost, 10) : scene.text.length;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const project = args.find((a) => !a.startsWith("--"));
  if (!project || !/^\d+$/.test(project)) {
    die("Pakai: node tools\\generate-narration.js <nomor-project> [--dry-run]\nContoh: node tools\\generate-narration.js 7");
  }

  const cwd = process.cwd();
  const projectDir = path.join(cwd, "public", "projects", project);
  const manifestPath = path.join(projectDir, "narration.json");
  if (!fs.existsSync(manifestPath)) {
    die(
      `Manifest tidak ketemu: ${manifestPath}\nMinta pawpaw buatkan narration.json untuk project ${project} (dibuat bareng prompt ElevenLabs).`,
    );
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  } catch (e) {
    die(`narration.json tidak bisa dibaca (JSON rusak?): ${e.message}`);
  }

  const scenes = manifest.scenes || [];
  if (scenes.length === 0) die("narration.json tidak berisi scene apa pun.");
  const voiceName = manifest.voice || "Safure";
  const model = manifest.model || DEFAULT_MODEL;
  const settings = manifest.voice_settings || {
    stability: 0.45,
    similarity_boost: 0.75,
    style: 0.35,
    use_speaker_boost: true,
    speed: 1.0,
  };

  const totalChars = scenes.reduce((n, s) => n + (s.text || "").length, 0);
  console.log(`\nProject ${project} — ${scenes.length} scene, ${totalChars} karakter total`);
  console.log(`Voice: ${voiceName} | Model: ${model}`);
  console.log(
    `Settings: stability ${settings.stability}, similarity ${settings.similarity_boost}, style ${settings.style}, speed ${settings.speed}`,
  );

  if (dryRun) {
    console.log("\n[DRY RUN] Tidak memanggil API, tidak makan kredit.\n");
    for (const s of scenes) {
      console.log(`  ${s.file} — ${(s.text || "").length} karakter`);
    }
    console.log("");
    return;
  }

  const env = loadEnvFile(cwd);
  const apiKey = process.env.ELEVENLABS_API_KEY || env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    die(
      "API key tidak ketemu.\nBuat key di ElevenLabs (Developers → API Keys), lalu simpan di file .env\n di C:\\Remotion:\n  ELEVENLABS_API_KEY=sk_...\nJangan kirim key ke siapa pun.",
    );
  }

  const voice = await findVoiceId(apiKey, voiceName);
  console.log(`Voice ketemu: ${voice.name} (${voice.voice_id})`);

  const audioDir = path.join(projectDir, "audio");
  fs.mkdirSync(audioDir, { recursive: true });

  let totalCost = 0;
  for (const scene of scenes) {
    const outPath = path.join(audioDir, scene.file);
    process.stdout.write(`  ${scene.file} ... `);
    const cost = await generateOne(
      apiKey,
      voice.voice_id,
      scene,
      model,
      settings,
      outPath,
    );
    totalCost += cost;
    console.log(`OK (${cost} karakter)`);
  }

  console.log(`\n✅ Selesai: ${scenes.length} file di ${audioDir}`);
  console.log(`Total biaya: ~${totalCost} karakter (dari kuota bulananmu).`);
  console.log("Lanjut: git add / commit / push, seperti biasa.\n");
}

main().catch((e) => die("Error tak terduga: " + (e && e.message ? e.message : e)));
