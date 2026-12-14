// 14 Dec 2026: qa new-user journey walk (item 1227), app origin/main 69139979 prod build, 360x800, fresh QA account en + hi.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dbPath = path.join(root, 'data', 'issues.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const IMG = 'images/2026-12-14-journey/';
const COMMIT = process.argv[2];
if (!COMMIT) throw new Error('usage: node tools/_file_journey_20261214.mjs <image-commit-sha>');
const H = (p, step) => `[${p} / new-user journey] qa walk 14 Dec 2026 on app 69139979 (prod build, live API), 360x800, fresh account, step ${step}. `;
const cards = [
  { id: 'i-20261214-journey-onb-step-counter', tags: ['journey', 'onboarding', 'p3'], images: ['onb-goal-360x800-en.png'],
    route: 'app: onboarding Basics / Body / Goal / Why - the top-right step counter and progress bar',
    description: H('P3', '6-9 of 23 (onboarding)') + 'NUMBERS: the counter reads "1/3" and the bar stays at 1 of 3 on all 4 tabs (Basics, Body, Goal, Why), en and hi. WHAT: the tab row says step 3 of 4 while the counter says 1/3, so a new user cannot tell how long onboarding is. FIX: drive the counter and bar from the same tab index (n/4) or hide the counter. REPRO: sign up, walk Basics -> Why, read the top-right number.' },
  { id: 'i-20261214-journey-onb-goal-weeks-clipped', tags: ['journey', 'onboarding', 'p3'], images: ['onb-goal-360x800-en.png'],
    route: 'app: onboarding Goal tab - "About 17 weeks - finishing <date>" line under the 200/120/90 days chips',
    description: H('P3', '8 (onboarding Goal)') + 'NUMBERS: at 360x800 the line sits under the sticky Continue bar edge: its bottom half is cut off, nothing scrolls it clear until the user scrolls. WHAT: the plan-length result the user just chose is half hidden. FIX: add bottom padding equal to the Continue bar height to the tab content. REPRO: Goal tab at 360x800, pick Maintenance, read the line.' },
  { id: 'i-20261214-journey-snap-tips-five-slides', tags: ['journey', 'first-meal', 'snap', 'p2'], images: [],
    route: 'app: Add a meal -> Snap your meal - tips carousel before the camera',
    description: H('P2', '16 (first meal by photo)') + 'NUMBERS: 5 full-screen tip slides ("Show every ingredient" 1 of 5 ... "Let\'s snap it") before the camera opens, 4 Next taps; whole photo step 8.8-9.2 s of walking time with taps only, estimate then 5.1-5.5 s (POST /ai/analyze-meal-photo 5.4 s). WHAT: the first photo meal, the main way to log, is behind 5 tip screens for a new user; a close X exists but nothing says skip. FIX: show the tips once as one slide or a dismissible card on the camera view, "Skip" on every slide; open the camera first. REPRO: first meal sheet -> Snap -> count the slides.' },
  { id: 'i-20261214-journey-hi-english-meal-names', tags: ['journey', 'hindi', 'first-meal', 'p3'], images: ['first-meal-hi-360x800.png'],
    route: 'app: Diet first-meal sheet, Diet list, Today "Next up" and meal-logged toasts, Hindi',
    description: H('P3', '14-19 (Hindi)') + 'NUMBERS: all 3 plan meals on the Hindi first-meal sheet are English ("Oats Curd Peanut Bowl", "Rajma Rice Thali", "Paneer Dal Roti Plate"); photo-logged foods "Roti", "Paneer curry", "Cooked white rice"; toast "Banana लॉग हो गया।"; Today "अगला: Rajma Rice Thali (892 कैलोरी)"; units mix "kcal" and "कैलोरी" on one screen. WHAT: a Hindi user sees English dish names exactly where they pick their first meal. FIX: serve the dish name in the user\'s language from the plan/estimate API (hi or Hinglish), and use one calorie unit word per locale. REPRO: sign up in Hindi, build plan, open the first-meal sheet.' },
  { id: 'i-20261214-journey-plan-repeat-dish', tags: ['journey', 'plan', 'diet', 'p3'], images: [],
    route: 'backend: AI day-1 meal plan (POST /ai/suggest-meals-batch) via the plan build',
    description: H('P3', '14-15 (plan built)') + 'NUMBERS: English account day 1 gets "Rajma Rice Thali" for both lunch (825 kcal) and dinner (889 kcal); the same dish is also the "Next up" on Today. Slow call: POST /ai/suggest-meals-batch 10.4 s (en) / 10.1 s (hi) while the first-meal sheet waits. WHAT: a first plan that repeats a dish in one day reads as low quality. FIX: pass the already chosen dishes of the day to the batch call and reject duplicates. REPRO: new vegetarian maintenance account, build the plan, read Diet day 1.' },
  { id: 'i-20261214-journey-hi-coach-hinglish', tags: ['journey', 'hindi', 'coach', 'p3'], images: [],
    route: 'backend/app: coach welcome (POST /ai/welcome, 5.4 s) and first reply, Hindi',
    description: H('P3', '20 (coach, Hindi)') + 'NUMBERS: the welcome bubble reads "...मैं आपका AI wellness coach हूँ, और आपके health ..."; the reply to "what should I eat for dinner" had 113 Devanagari vs 89 Latin letters ("planned dinner", "protein", "so dinner is the main chance"), 201 characters in 8.9 s, and addresses the user with "तुम" in one line and "आप" in the other. WHAT: Hindi users get a mixed register and heavy English in the first coach moment. FIX: Hindi prompt rule: full Devanagari with English only for food names, "आप" only. REPRO: Hindi account, open Coach, read the welcome. (UI send is not testable in the live harness: socket blocked; the question went through POST /coach/message.)' },
  { id: 'i-20261214-journey-paywall-blank-top', tags: ['journey', 'paywall', 'p3'], images: ['paywall-360x800-en.png'],
    route: 'app: Pick your plan (paywall) - the weight chart above the plan list',
    description: H('P3', '21 (paywall)') + 'NUMBERS: the first ~300 px of the screen are blank above a flat "70.0 kg -> 70.0 kg" line for a Maintenance goal, so the plan cards start 870 px down at 360x800; "Core RECOMMENDED" (Rs 1,299) is preselected while the Rs 49 founder "Active" (100 seats left) is not. WHAT: a maintenance user sees an empty chart as the pitch, and the cheapest option needs a scroll-free tap to find. FIX: hide the projection chart (or show a benefit line) when start = target; decide the default plan with Shaan (price/default is his call). REPRO: onboarding Goal = Maintenance, open Pick your plan.' },
  { id: 'i-20261214-journey-signout-forgets-language', tags: ['journey', 'login', 'hindi', 'p3'], images: ['signout-language-picker-360x800-hi.png'],
    route: 'app: Profile -> Sign out -> login screen',
    description: H('P3', '22-23 (sign out / back in)') + 'NUMBERS: after sign-out the language picker ("Choose your language" in English) is shown again in both the en and hi walks; the language the user chose at the start is not remembered, a Hindi user gets an English chooser first on every return. WHAT: returning users are asked again. FIX: persist the chosen locale across sign-out and skip the picker when it is set. REPRO: choose Hindi, sign in, sign out.' },
  { id: 'i-20261214-journey-email-clear-x-overlap', tags: ['journey', 'login', 'p3'], images: [],
    route: 'app: login - email field',
    description: H('P3', '3 (email)') + 'NUMBERS: at 360 wide the clear (X) button sits over the last characters of a 27-character address. WHAT: the end of the address, the part users check, is covered. FIX: pad the input end by the X width. REPRO: type a long address at 360x800.' },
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
