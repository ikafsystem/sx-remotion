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
 * MULTI-AKUN (opsional, untuk akun Free):
 *   Kalau pakai beberapa akun Free, isi .env dengan daftar key dipisah koma:
 *     ELEVENLABS_API_KEYS=sk_aaa,sk_bbb,sk_ccc
 *   Script otomatis pindah ke key berikutnya kalau kuota satu key habis
 *   (atau key-nya tidak bisa dipakai), lalu melanjutkan scene yang sama.
 *   Catatan: script mencari voice berdasarkan nama di tiap akun, jadi tiap
 *   akun harus sudah menambahkan voice Safure ke library-nya (Voice Library
 *   → Add to my voices). Kalau nama tidak ketemu (misal voice belum
 *   ditambahkan di akun itu), isi "voice_id" di narration.json — script
 *   langsung memakai ID itu tanpa lookup nama. Satu akun Free = 10.000
 *   karakter/bulan ≈ 12 video; 3 akun ≈ 36 video; 5 akun ≈ 60 video.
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
 *   menampilkan pesan yang jelas. Alternatif: isi "voice_id" di manifest,
 *   script langsung memakai ID itu tanpa lookup nama.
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
const DEFAULT_MODEL = "eleven_v3";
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

// Kumpulkan semua API key: ELEVENLABS_API_KEYS (dipisah koma) + ELEVENLABS_API_KEY.
// Urutan dipertahankan, duplikat dibuang. Key tidak pernah dicetak ke layar.
function collectKeys(env) {
  const keys = [];
  const add = (v) => {
    if (!v) return;
    for (const k of String(v).split(",")) {
      const t = k.trim();
      if (t && !keys.includes(t)) keys.push(t);
    }
  };
  add(process.env.ELEVENLABS_API_KEYS || env.ELEVENLABS_API_KEYS);
  add(process.env.ELEVENLABS_API_KEY || env.ELEVENLABS_API_KEY);
  return keys;
}

// Cari voice berdasarkan nama di SATU akun. Mengembalikan voice object atau null
// (null kalau key salah, kuota habis, atau voice tidak ada di akun itu).
async function lookupVoice(apiKey, voiceName) {
  let res;
  try {
    res = await fetch(`${API_BASE}/voices`, {
      headers: { "xi-api-key": apiKey },
    });
  } catch {
    return null;
  }
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  const voices = (data && data.voices) || [];
  return (
    voices.find(
      (v) => v.name && v.name.toLowerCase() === voiceName.toLowerCase(),
    ) || null
  );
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
    // 401 = key tidak bisa dipakai (salah, atau kuota habis). Pemanggil
    // akan mencoba key berikutnya kalau masih ada.
    if (res.status === 401) {
      const err = new Error(`HTTP 401: ${body.slice(0, 300)}`);
      err.isKeyError = true;
      err.isQuota =
        body.toLowerCase().includes("quota_exceeded") ||
        body.toLowerCase().includes("quota");
      throw err;
    }
    // Bukan 401: lempar error supaya ditangani di main() — jangan panggil
    // die()/process.exit dari dalam alur fetch async (di Windows itu
    // memicu assertion crash libuv setelah pesan error tercetak).
    let hint = body.slice(0, 500);
    if (res.status === 422) {
      hint +=
        "\n\nKemungkinan: voice/model ini tidak tersedia di paketmu lewat API\n(misal voice library di paket Free — butuh paket berbayar, Starter sudah cukup).";
    }
    if (res.status === 402) {
      hint +=
        "\n\nArtinya: voice library tidak bisa dipakai lewat API di paket Free.\nSolusi: generate manual di website, atau upgrade ke Starter.";
    }
    throw new Error(`Gagal generate ${scene.file} (HTTP ${res.status})\n${hint}`);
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
  // Kalau manifest berisi voice_id, pakai ID itu langsung tanpa lookup nama.
  const voiceIdFromManifest = (manifest.voice_id || "").trim() || null;
  const model = manifest.model || DEFAULT_MODEL;
  const settings = manifest.voice_settings || {
    stability: 0.5,
    similarity_boost: 0.75,
    style: 0,
    use_speaker_boost: true,
    speed: 1.0,
  };

  const totalChars = scenes.reduce((n, s) => n + (s.text || "").length, 0);
  console.log(`\nProject ${project} — ${scenes.length} scene, ${totalChars} karakter total`);
  console.log(
    voiceIdFromManifest
      ? `Voice: ${voiceName} (ID: ${voiceIdFromManifest}, tanpa lookup nama) | Model: ${model}`
      : `Voice: ${voiceName} | Model: ${model}`,
  );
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
  const keys = collectKeys(env);
  if (keys.length === 0) {
    die(
      "API key tidak ketemu.\nBuat key di ElevenLabs (Developers → API Keys), lalu simpan di file .env\n di C:\\Remotion:\n  ELEVENLABS_API_KEY=sk_...\nAtau beberapa key sekaligus:\n  ELEVENLABS_API_KEYS=sk_aaa,sk_bbb,sk_ccc\nJangan kirim key ke siapa pun.",
    );
  }
  console.log(`Key tersedia: ${keys.length} (dipakai berurutan kalau ada yang habis)`);

  // Tentukan voice: kalau manifest berisi voice_id, pakai ID itu langsung
  // tanpa lookup nama. Kalau tidak, cari key pertama yang punya voice ini
  // (voice dicari per akun karena tiap akun Free harus menambahkan Safure
  // ke library-nya sendiri).
  let keyIdx = 0;
  let voice = null;
  if (voiceIdFromManifest) {
    voice = { name: voiceName, voice_id: voiceIdFromManifest };
    console.log(
      `Voice ID dari manifest: ${voiceIdFromManifest} — langsung dipakai tanpa lookup nama`,
    );
  } else {
    for (let i = 0; i < keys.length; i++) {
      const v = await lookupVoice(keys[i], voiceName);
      if (v) {
        keyIdx = i;
        voice = v;
        break;
      }
    }
    if (!voice) {
      die(
        `Voice "${voiceName}" tidak ketemu di ${keys.length === 1 ? "akunmu" : `satu pun dari ${keys.length} akunmu`}.\nTambahkan dulu voice itu ke library akunmu lewat website ElevenLabs\n(Voice Library → Add to my voices), lalu coba lagi.\nAtau isi "voice_id" di narration.json supaya script memakai ID voice\nlangsung tanpa lookup nama.\nKalau voice library diblokir lewat API di paket Free, script akan\nmemberi error 422 saat generate — itu batasan paket, bukan bug script.`,
      );
    }
    console.log(`Voice ketemu: ${voice.name} (${voice.voice_id}) — mulai dengan key #${keyIdx + 1}`);
  }

  const audioDir = path.join(projectDir, "audio");
  fs.mkdirSync(audioDir, { recursive: true });

  let totalCost = 0;
  for (const scene of scenes) {
    const outPath = path.join(audioDir, scene.file);
    process.stdout.write(`  ${scene.file} ... `);
    let done = false;
    while (!done) {
      try {
        const cost = await generateOne(
          keys[keyIdx],
          voice.voice_id,
          scene,
          model,
          settings,
          outPath,
        );
        totalCost += cost;
        console.log(`OK (${cost} karakter) [key #${keyIdx + 1}]`);
        done = true;
      } catch (e) {
        if (e && e.isKeyError) {
          const reason = e.isQuota
            ? "kuota habis"
            : "key tidak bisa dipakai";
          console.log(`\n    Key #${keyIdx + 1} ${reason}, pindah key...`);
          // Cari key berikutnya yang punya voice ini.
          let moved = false;
          if (voiceIdFromManifest) {
            // Voice ID sudah pasti — pindah key saja, tanpa lookup nama.
            if (keyIdx + 1 < keys.length) {
              keyIdx = keyIdx + 1;
              moved = true;
            }
          } else {
            for (let j = keyIdx + 1; j < keys.length; j++) {
              const v = await lookupVoice(keys[j], voiceName);
              if (v) {
                keyIdx = j;
                voice = v;
                moved = true;
                break;
              }
            }
          }
          if (!moved) {
            die(
              `Semua ${keys.length} key sudah tidak bisa dipakai (kuota habis / key salah / voice tidak ada).\nTambah akun baru dan masukkan key-nya ke .env, atau tunggu reset bulanan.`,
            );
          }
          process.stdout.write(`    lanjut ${scene.file} dengan key #${keyIdx + 1} ... `);
          // Ulangi scene yang sama dengan key baru.
        } else {
          throw e;
        }
      }
    }
  }

  console.log(`\n✅ Selesai: ${scenes.length} file di ${audioDir}`);
  console.log(`Total biaya: ~${totalCost} karakter (dari kuota bulanan akunmu).`);
  console.log("Lanjut: git add / commit / push, seperti biasa.\n");
}

main().catch((e) => die("Error tak terduga: " + (e && e.message ? e.message : e)));
