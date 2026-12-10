// 10 Dec 2026: UI auditor (ops/ui-heal) run 20261210T043007Z, app b7028246: top 10 new defects, QA store account.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dbPath = path.join(root, 'data', 'issues.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const IMG = 'images/2026-12-10-ui-heal/';
const COMMIT = process.argv[2];
if (!COMMIT) throw new Error('usage: node tools/_file_uiheal_20261210.mjs <image-commit-sha>');
const H = (p, size, lang) => `[${p} / looks unprofessional] Found by the UI auditor (ops/ui-heal) on app b7028246, ${size} ${lang}, QA store account. `;
const cards = [
  { id: 'i-20261210-uiheal-diet-meal-row-M1', tags: ['ui-heal', 'diet', 'M1', 'p2'], images: ['diet-meal-row-M1-412x915-en.png'],
    route: 'app: Diet tab (diet-today / diet-past / diet-future) - src/pages/_components/nutrition/NutritionMealCard.tsx:337 (li data-testid="meal-row")',
    description: H('P2', '412x915 + 360x800', 'en + hi') + 'NUMBERS: a blank strip 64 px wide = 16.9% of the row (19% at 360) down the right edge of every meal row, on diet-today x4, diet-past x4, diet-future x4, r-diet-minus-2 x4, dark-diet-today x1. WHAT: each meal row reserves an empty column on the right (the floating coach button lane) so the photo sits in the middle of the row and the card looks unfinished. FIX: drop the reserved strip: the row uses the full card width with content flush at the card padding (16 px); keep the coach button clear another way. RED TEST: node ops/ui-heal/audit.mjs --states diet-today shows no M1 on li[data-testid="meal-row"] at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-diet-meal-row-M2', tags: ['ui-heal', 'diet', 'M2', 'p2'], images: ['diet-meal-row-M2-412x915-en.png'],
    route: 'app: Diet tab meal rows - src/pages/_components/nutrition/NutritionMealCard.tsx:337 (li data-testid="meal-row", the meal photo)',
    description: H('P2', '412x915 + 360x800', 'en + hi') + 'NUMBERS: meal photo 64 px = 16.9% of the row width (19% at 360); on diet-today x4, diet-past x4, diet-future x4, dark-diet-today x1, r-diet-minus-2 x4. WHAT: the meal photo is a small thumbnail, the food looks like a stamp. FIX: photo at least 72 px (88-96 px in meal rows), object-cover, card radius (pairs with the M1 strip fix above). RED TEST: audit --states diet-today shows no M2 on that selector at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-diet-composer-M5', tags: ['ui-heal', 'diet', 'M5', 'p2'], images: ['diet-composer-M5-360x800-en.png'],
    route: 'app: Diet tab quick composer - src/pages/_components/nutrition/NutritionQuickComposer.tsx:480 (textarea "Describe what you ate to log it")',
    description: H('P2', '360x800', 'en + hi') + 'NUMBERS: the describe-a-meal textarea is 164 x 24 px (hit area under 44 px) on diet-today x4, diet-past x4, dark-diet-today x1, r-diet-minus-2 x4. WHAT: the main way to log a meal by typing has a tap target about half the minimum height. FIX: min-h/min-w 44 px hit area (padding or ::before hit slop), visual size can stay. RED TEST: audit --states diet-today shows no M5 on div.border-t.border-border > div.min-h-12.rounded-xl > textarea at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-home-M8', tags: ['ui-heal', 'home', 'M8', 'p2'], images: ['home-M8-412x915-en.png'],
    route: 'app: Home - src/pages/_components/dashboard/MorningLedger.tsx:252 (section data-testid="morning-ledger", p.leading-4.font-medium date kicker); same 11 px style on 19 screen families',
    description: H('P2', '412x915 + 360x800', 'en + hi') + 'NUMBERS: 11 px text (app type scale minimum is 12 px): "Thursday · Dec 10" on home x4; the same micro kicker on onb-intro x4, onb-step1 x4, meal-logger x2, meal-drawer x4 (macro line P 35 · C 7 · F 11 g), adjust-portion x2, activity x2, activity-workout x4, coach x4, choose-plan x4, profile x4, settings x4 (section label), progress x4, weight x4, social/leaderboard/challenges tab labels x2 each, r-settings-end x4, r-dark-home x4. WHAT: small caps kickers and labels render at 11 px, hard to read on a phone. FIX: text at least 12 px (move the 11 px micro / caption / card-kicker style up to 12 px). RED TEST: audit --states home shows no M8 on that selector at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-diet-meal-open-M5', tags: ['ui-heal', 'diet', 'M5', 'p2'], images: ['diet-meal-open-M5-412x915-en.png'],
    route: 'app: Diet tab (diet-past) - src/pages/_components/nutrition/NutritionMealCard.tsx:411 (button data-testid="meal-open", skipped meal name)',
    description: H('P2', '412x915', 'en + hi') + 'NUMBERS: meal name button 177 x 41 px (under 44 px high) on diet-past x2, r-diet-minus-2 x2 (a skipped meal row: the name is struck through). WHAT: the name that opens the meal is a short tap target. FIX: min-h 44 px hit area, visual size can stay. RED TEST: audit --states diet-past shows no M5 on button[data-testid="meal-open"] at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-meal-drawer-M5', tags: ['ui-heal', 'meal-drawer', 'M5', 'p3'], images: ['meal-drawer-M5-412x915-en.png'],
    route: 'app: meal drawer - the "Edit meal name" button over the hero photo (div.relative > div.absolute.left-0 > button.group.flex)',
    description: H('P3', '360x800 + 412x915', 'en + hi') + 'NUMBERS: "Edit meal name" / "मील का नाम बदलें" button 261 x 33 px (under 44 px high) on meal-drawer x4. WHAT: the meal title that opens the rename is a short tap target. FIX: min-h 44 px hit area (padding or ::before hit slop). RED TEST: audit --states meal-drawer shows no M5 on that selector at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-settings-M4', tags: ['ui-heal', 'settings', 'M4', 'p3'], images: ['settings-M4-360x800-en.png'],
    route: 'app: Settings and Profile - src/components/FloatingCoachButton.tsx:337 (fixed right-4) covers list rows at rest',
    description: H('P3', '360x800 + 412x915', 'en + hi') + 'NUMBERS: the floating coach button covers 13% of the "Voice cues" row switch at 360 (10% of "Bring your history" at 412) and 9-13% of the Subscription / Notification / Connected Devices / Social rows on Profile, at rest (top of page), profile x4, settings x4. WHAT: at rest the coach button sits on top of a row control so a tap there opens the coach instead. (The same check shows 0-1% on activity x2 and r-dark-home x2: see the ACCEPT? note, not filed.) FIX: end spacer / right padding so list rows keep a free right lane the width of the button, or shift the row controls. RED TEST: audit --states settings,profile shows no M4 at 360 + 412, en + hi.' },
  { id: 'i-20261210-uiheal-challenges-M5', tags: ['ui-heal', 'challenges', 'M5', 'p3'], images: ['challenges-M5-360x800-hi.png'],
    route: 'app: Social > Challenges - the Active / Done segmented control (div[role="group"].inline-flex > button.min-h-11.px-3)',
    description: H('P3', '360x800 + 412x915', 'hi') + 'NUMBERS: the "पूर्ण" (Done) segment is 41 x 44 px (under 44 px wide) on challenges x2 (hi). WHAT: the short Hindi label makes the segment narrower than the minimum tap width. FIX: min-w 44 px on both segments. RED TEST: audit --states challenges shows no M5 on that selector at 360 + 412, hi.' },
  { id: 'i-20261210-uiheal-onb-step1-M5', tags: ['ui-heal', 'onboarding', 'M5', 'p3'], images: [],
    route: 'app: onboarding step 1 (basics) age dial - div.p-5.rounded-2xl > div.flex.flex-col > button.flex.flex-col (current value, tap to change)',
    description: H('P3', '360x800 + 412x915', 'hi') + 'NUMBERS: the current age value button ("25 वर्ष", aria "अभी की वैल्यू: 25 वर्ष। बदलने के लिए टैप करें।") is 40 x 55 px (under 44 px wide) on onb-step1 x2 (hi). WHAT: tap target to type the age is narrower than 44 px. FIX: min-w 44 px hit area. RED TEST: audit --states onb-step1 shows no M5 on that selector at 360 + 412, hi. (No picture on the board: the screen shows the QA account name.)' },
  { id: 'i-20261210-uiheal-r-dark-home-M1', tags: ['ui-heal', 'r-dark-home', 'M1', 'p3'], images: ['r-dark-home-M1-412x915-en.png'],
    route: 'app: Home dark theme - src/components/dashboard/StreakRow.tsx:124 (div data-testid="streak-row", class coach-fab-lane) and the weight card Log Weight row',
    description: H('P3', '360x800 + 412x915', 'en + hi') + 'NUMBERS: blank 119-135 px = 40-45% of the streak row width (left) at 360, en and hi; 155 px = 48.4% blank beside "Log Weight" in the picture (412), r-dark-home x4 (random state, dark theme). WHAT: the row has a large empty block next to its button, it reads as a layout gap. FIX: drop the reserved strip so the row content uses the card width. RED TEST: audit --states r-dark-home shows no M1 on div[data-testid="streak-row"] at 360 + 412, en + hi.' },
];
const now = new Date().toISOString();
for (const c of cards) {
  if (db.issues.some((i) => i.id === c.id)) { console.log('exists', c.id); continue; }
  const imgs = c.images.map((f) => IMG + f);
  db.issues.unshift({
    id: c.id, createdAt: now, author: 'qa', tags: c.tags, route: c.route,
    imagePath: imgs[0] || null, imageCommit: imgs.length ? COMMIT : null, imagePaths: imgs, imageCommits: imgs.map(() => COMMIT),
    imagePrivate: false, status: 'open', fix: null, history: [], description: c.description,
  });
  console.log('added', c.id);
}
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n');
