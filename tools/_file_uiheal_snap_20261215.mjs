// 15 Dec 2026: qa files the one remaining ui-heal FAIL after dev 986/980/1013 (run 20261215T065047Z, app 86fad975), routed to dev 1269.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dbPath = path.join(root, 'data', 'issues.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const id = 'i-20261215-uiheal-r-dark-home-snap-M1';
if (db.issues.some((i) => i.id === id)) { console.log('exists', id); process.exit(0); }
db.issues.unshift({
  id, createdAt: new Date().toISOString(), author: 'qa', tags: ['ui-heal', 'r-dark-home', 'M1', 'p3', 'dev-1269'],
  route: 'app: Home (dark theme) - button[data-testid="snap-meal-home-card"] (Snap a meal card)',
  imagePath: null, imageCommit: null, imagePaths: [], imageCommits: [], imagePrivate: false, status: 'open', fix: null, history: [],
  description: '[P3 / looks unprofessional] Found by the UI auditor (ops/ui-heal) on app 86fad975, run C:/tmp/nyus-uiheal/20261215T065047Z, QA store account, state r-dark-home. NUMBERS: M1 blank band at the right edge of the snap-meal-home-card: 52 px = 14.3% at 412x915 en, 82 px = 24.4% at 360x800 hi, 110 px = 30.2% at 412x915 hi (360x800 en passes). WHAT: the card has an empty strip beside its content, it reads as a layout gap. FIX: let the content use the card width (as dev 986 did for the Home streak row). RED TEST: node ops/ui-heal/audit.mjs --states r-dark-home shows no M1 on button[data-testid="snap-meal-home-card"] at 360 + 412, en + hi. ROUTED TO: dev item 1269. Same state\'s earlier card i-20261210-uiheal-r-dark-home-M1 (streak-row / Log Weight row) no longer fails.',
});
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n');
console.log('added', id);
