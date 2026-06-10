#!/usr/bin/env node
/**
 * Downloads face-api.js model weights to /public/models
 * Run: node scripts/download-models.js
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';
const OUT_DIR = path.join(__dirname, '..', 'public', 'models');

const FILES = [
  'tiny_face_detector_model-weights_manifest.json',
  'tiny_face_detector_model-shard1',
  'face_landmark_68_model-weights_manifest.json',
  'face_landmark_68_model-shard1',
  'face_recognition_model-weights_manifest.json',
  'face_recognition_model-shard1',
  'face_recognition_model-shard2',
];

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

async function download(filename) {
  return new Promise((resolve, reject) => {
    const dest = path.join(OUT_DIR, filename);
    if (fs.existsSync(dest)) {
      console.log(`  ✓ Already exists: ${filename}`);
      resolve();
      return;
    }
    const file = fs.createWriteStream(dest);
    const url = `${BASE_URL}/${filename}`;
    console.log(`  ⬇ Downloading: ${filename}`);
    https.get(url, res => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', err => { fs.unlink(dest, () => {}); reject(err); });
  });
}

(async () => {
  console.log('\n🤖 Milap AI — Downloading face-api.js model weights\n');
  for (const file of FILES) {
    try { await download(file); } catch (e) { console.error(`  ✗ Failed: ${file} — ${e.message}`); }
  }
  console.log('\n✅ Done! Models saved to /public/models\n');
})();
