// 24 Dec 2026: qa files the two new coach FAILs of ui-heal run 20261224T050007Z (app c5210927).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dbPath = path.join(root, 'data', 'issues.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const sha = process.argv[2];
const pics = ['images/2026-12-24-ui-heal/coach-M5-360x800-en.png', 'images/2026-12-24-ui-heal/coach-M5-360x800-hi.png'];
const found = 'Found by the UI auditor (ops/ui-heal) on app c5210927, 360x800 and 412x915, en + hi, QA store account.';
function add(id, tags, route, images, description) {
  if (db.issues.some((i) => i.id === id)) { console.log('exists', id); return; }
  db.issues.unshift({ id, createdAt: new Date().toISOString(), author: 'qa', tags, route,
    imagePath: images[0] ?? null, imageCommit: images.length ? sha : null, imagePaths: images, imageCommits: images.map(() => sha),
    imagePrivate: false, status: 'open', fix: null, history: [], description });
  console.log('added', id);
}
add('i-20261224-uiheal-coach-M5', ['ui-heal', 'coach', 'M5', 'p3'],
  'app: Coach chat - button[data-testid="metric-receipt-chip"] (src/components/ledger/EvidenceChip.tsx)', pics,
  '[P3 / looks unprofessional] ' + found + ' NUMBERS: M5 tap target of the number chips in a coach message is 42 px high, 44 needed (700 kcal 75x42, 22 g 49x42; hi 76x42, 50x42). WHAT: the chip is meant to have a 44 px hit area; its invisible ::after uses -inset-y-2, which counts from inside the 1 px border, so it gives 26 + 16 = 42. FIX: after:-inset-y-[9px] in EvidenceChip.tsx. RED TEST: node ops/ui-heal/audit.mjs --states coach shows no M5 on that selector at 360 + 412, en + hi.');
add('i-20261224-uiheal-coach-M8', ['ui-heal', 'coach', 'M8', 'p3'],
  'app: Coach chat - meal card, "Dinner" label (src/components/blocks/MealPlanCard.tsx)', [],
  '[P3 / looks unprofessional] ' + found + ' NUMBERS: M8 contrast 4.17:1 of the "Dinner" badge on the meal card, 4.5:1 needed. No picture: the card is below the fold of the audit screenshot, the number is measured on the page. WHAT: the dinner colour in mealTypeColor is text-primary on bg-primary/10; the other meal types use a darker -text colour. FIX: dinner text "text-primary-text" (MealPlanCard.tsx, mealTypeColor). RED TEST: node ops/ui-heal/audit.mjs --states coach shows no M8 on that badge at 360 + 412, en + hi.');
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n');
