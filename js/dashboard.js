// Firebase Auth functions, loaded at boot so a network failure can be shown to the student.
let onAuthStateChanged, signOut, updateProfile, sendPasswordResetEmail, sendEmailVerification;

/* ---------- Content ---------- */

const LESSONS = [
  {
    id: "coding-basics", icon: "💻", title: "Coding Basics", level: "Beginner", minutes: 8,
    summary: "How computers follow instructions, and the three building blocks of every program.",
    body: [
      ["What is code?", "Code is a list of exact instructions a computer follows step by step. Computers never guess — if an instruction is unclear, the program breaks."],
      ["The three building blocks", ["<b>Sequence</b> – instructions run in order, top to bottom.", "<b>Selection</b> – <code>if</code> something is true, do one thing, otherwise do another.", "<b>Repetition</b> – loops repeat a block of code many times."]],
      ["Try it in your head", "A game checks: <i>if the player's health is 0, show “Game Over”</i>. That is selection — the most common decision in every game you play."]
    ],
    quiz: { q: "A loop that moves an enemy 10 times is an example of…", options: ["Sequence", "Selection", "Repetition"], answer: 2 }
  },
  {
    id: "math-mindset", icon: "🧮", title: "Mental Math Tricks", level: "Beginner", minutes: 6,
    summary: "Fast tricks for adding, subtracting and multiplying without a calculator.",
    body: [
      ["Make tens", "To add 8 + 7, borrow 2 from the 7 to make 10 + 5 = 15. Numbers that make 10 are your best friends."],
      ["Multiplying by 9", ["Multiply by 10, then subtract the number once.", "9 × 7 → 70 − 7 = 63.", "9 × 12 → 120 − 12 = 108."]],
      ["Split and solve", "For 14 × 6, split 14 into 10 + 4: (10 × 6) + (4 × 6) = 60 + 24 = 84."]
    ],
    quiz: { q: "Using the trick, what is 9 × 8?", options: ["72", "81", "64"], answer: 0 }
  },
  {
    id: "typing-pro", icon: "⌨️", title: "Typing Like a Pro", level: "Beginner", minutes: 5,
    summary: "Home-row position and habits that make you faster in games, chat and coding.",
    body: [
      ["Home row", "Rest your left fingers on <b>A S D F</b> and your right fingers on <b>J K L ;</b>. The bumps on F and J help you find them without looking."],
      ["Good habits", ["Look at the screen, not the keyboard.", "Accuracy first — speed comes naturally.", "Keep wrists relaxed and take short breaks."]],
      ["Gamer bonus", "Many PC games use <b>W A S D</b> to move. Your left hand only needs to shift one key up from the home row."]
    ],
    quiz: { q: "Which keys have small bumps to guide your fingers?", options: ["A and L", "F and J", "W and S"], answer: 1 }
  },
  {
    id: "online-safety", icon: "🛡️", title: "Staying Safe Online", level: "Everyone", minutes: 7,
    summary: "Protect your account, your privacy and your friends while gaming and learning online.",
    body: [
      ["Strong passwords", "Use a long passphrase like <i>purple-tiger-jumps-42</i>. Never reuse the same password on different sites."],
      ["Spot a scam", ["“Free skins / coins, just log in here” links are traps.", "Real staff never ask for your password.", "If something feels wrong, tell a parent or teacher."]],
      ["Be kind", "Treat other players the way you want to be treated. Report bullying instead of replying to it."]
    ],
    quiz: { q: "Someone in a game chat offers free coins if you share your password. You should…", options: ["Share it quickly before the offer ends", "Ignore it and report the message", "Send it only to them privately"], answer: 1 }
  },
  {
    id: "game-design", icon: "🎨", title: "Intro to Game Design", level: "Intermediate", minutes: 9,
    summary: "What makes a game fun: goals, rules, challenge and feedback.",
    body: [
      ["The four pillars", ["<b>Goal</b> – what the player is trying to achieve.", "<b>Rules</b> – what the player can and cannot do.", "<b>Challenge</b> – obstacles that make the goal interesting.", "<b>Feedback</b> – sounds, scores and effects that react to the player."]],
      ["The fun curve", "Great games start easy, then slowly get harder. Too easy feels boring; too hard feels unfair. Designers aim for the zone in between."],
      ["Your turn", "Think of your favourite game. Can you name its goal, one rule, one challenge and one kind of feedback?"]
    ],
    quiz: { q: "A score popping up after you hit a target is an example of…", options: ["Feedback", "A rule", "A goal"], answer: 0 }
  },
  {
    id: "esports-teamwork", icon: "🏆", title: "Esports Teamwork", level: "Intermediate", minutes: 6,
    summary: "Communication and mindset skills used by top teams — useful in class too.",
    body: [
      ["Clear callouts", "Short, exact messages win: <i>“Enemy left, low health”</i> is better than <i>“There's someone over there!”</i>"],
      ["Team habits", ["Agree on roles before the match starts.", "Celebrate good plays — confidence spreads.", "After a loss, talk about what to improve, not who to blame."]],
      ["Healthy gaming", "Top players sleep well, drink water and take breaks. A rested brain reacts faster."]
    ],
    quiz: { q: "Which callout is the most useful to your team?", options: ["“Help!!”", "“Two enemies at the bridge, one is low”", "“Somebody do something”"], answer: 1 }
  }
];

const GAMES = [
  { category: "educational", id: "math-sprint", icon: "⚡", tone: "cyan", title: "Math Sprint", desc: "Solve as many sums as you can in 30 seconds.", unit: "correct", lowerIsBetter: false },
  { category: "educational", id: "memory-match", icon: "🧠", tone: "violet", title: "Memory Match", desc: "Find all 8 pairs in as few moves as possible.", unit: "moves", lowerIsBetter: true },
  { category: "educational", id: "reaction-rush", icon: "🎯", tone: "lime", title: "Reaction Rush", desc: "Tap the targets as fast as you can for 20 seconds.", unit: "hits", lowerIsBetter: false },
  { category: "educational", id: "number-ninja", icon: "🥷", tone: "gold", title: "Number Ninja", desc: "Choose the bigger number before the timer runs out.", unit: "points", lowerIsBetter: false },
  { category: "educational", id: "word-scramble", icon: "🔤", tone: "cyan", title: "Word Scramble", desc: "Unscramble simple words and build your vocabulary.", unit: "words", lowerIsBetter: false },
  { category: "educational", id: "quick-quiz", icon: "🧠", tone: "violet", title: "Quick Quiz", desc: "Answer a mix of school and general knowledge questions.", unit: "correct", lowerIsBetter: false },
  { category: "educational", id: "color-focus", icon: "🌈", tone: "lime", title: "Color Focus", desc: "Tap the color name shown on screen, not its text color.", unit: "points", lowerIsBetter: false },
  { category: "fun", id: "street-racer", icon: "🏎️", tone: "gold", title: "Street Racer", desc: "Quick lane-change challenge: spot the safe road icon!", unit: "points", lowerIsBetter: false, target: "🛣️", distractors: ["🚧","🛢️","🚦"] },
  { category: "fun", id: "goal-champion", icon: "⚽", tone: "lime", title: "Goal Champion", desc: "Pick the football and score a quick goal!", unit: "goals", lowerIsBetter: false, target: "⚽", distractors: ["🏀","🎾","🏐"] },
  { category: "fun", id: "jungle-run", icon: "🌴", tone: "cyan", title: "Jungle Run", desc: "Find the running path and keep your adventure going!", unit: "points", lowerIsBetter: false, target: "🏃", distractors: ["🐍","🪨","🌋"] },
  { category: "fun", id: "space-blaster", icon: "🚀", tone: "violet", title: "Space Blaster", desc: "Tap the friendly star target before time runs out!", unit: "stars", lowerIsBetter: false, target: "⭐", distractors: ["🪐","☄️","🌑"] },
  { category: "fun", id: "basketball-shot", icon: "🏀", tone: "gold", title: "Basketball Shot", desc: "Choose the basketball to make your next shot!", unit: "shots", lowerIsBetter: false, target: "🏀", distractors: ["⚽","🎱","🏐"] },
  { category: "fun", id: "animal-safari", icon: "🦁", tone: "lime", title: "Animal Safari", desc: "Find the safari animal shown in each round!", unit: "finds", lowerIsBetter: false, target: "🦁", distractors: ["🐬","🦋","🐧"] },
  { category: "fun", id: "arcade-dash", icon: "🕹️", tone: "cyan", title: "Arcade Dash", desc: "Tap the game controller in a speedy arcade round!", unit: "points", lowerIsBetter: false, target: "🎮", distractors: ["🎲","🎧","📺"] }
];

const BADGES = [
  { id: "welcome", icon: "🎓", title: "Academy Member", desc: "Create your account and sign in", test: () => true },
  { id: "first-lesson", icon: "📘", title: "First Lesson", desc: "Complete 1 lesson", test: s => s.completedLessons.length >= 1 },
  { id: "scholar", icon: "📚", title: "Scholar", desc: "Complete 3 lessons", test: s => s.completedLessons.length >= 3 },
  { id: "master", icon: "🧑‍🏫", title: "Lesson Master", desc: "Complete every lesson", test: s => LESSONS.every(l => s.completedLessons.includes(l.id)) },
  { id: "first-game", icon: "🕹️", title: "Player One", desc: "Play any game", test: s => totalPlays(s) >= 1 },
  { id: "all-games", icon: "🎲", title: "Explorer", desc: "Try every game in the academy", test: s => GAMES.every(g => s.games[g.id]?.plays) },
  { id: "math-whiz", icon: "⚡", title: "Math Whiz", desc: "Score 15+ in Math Sprint", test: s => (s.games["math-sprint"]?.best ?? 0) >= 15 },
  { id: "sharp-memory", icon: "🧠", title: "Sharp Memory", desc: "Finish Memory Match in 12 moves or fewer", test: s => (s.games["memory-match"]?.best ?? 99) <= 12 },
  { id: "lightning", icon: "🎯", title: "Lightning Reflexes", desc: "Hit 25+ targets in Reaction Rush", test: s => (s.games["reaction-rush"]?.best ?? 0) >= 25 },
  { id: "community", icon: "💬", title: "Community Voice", desc: "Post your first comment", test: s => s.commentCount >= 1 },
  { id: "verified", icon: "✅", title: "Verified Student", desc: "Verify your email address", test: (s, u) => u.emailVerified }
];

/* ---------- Helpers ---------- */

const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v; // only used with trusted, static lesson content
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children) if (c != null) node.append(c);
  return node;
};
const initials = name => (name || "S").trim().split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase() || "S";
const totalPlays = s => Object.values(s.games).reduce((n, g) => n + (g.plays || 0), 0);
const formatDate = value => value ? new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—";
const timeAgo = value => {
  const secs = Math.max(1, Math.round((Date.now() - new Date(value)) / 1000));
  const steps = [[60, "second"], [60, "minute"], [24, "hour"], [7, "day"], [4.35, "week"], [12, "month"], [Infinity, "year"]];
  let n = secs;
  for (const [size, unit] of steps) {
    if (n < size) return new Intl.RelativeTimeFormat(undefined, { numeric: "auto" }).format(-Math.floor(n), unit);
    n /= size;
  }
};
const setMsg = (node, text, kind = "") => { node.textContent = text; node.className = "form-msg " + kind; };

/* ---------- State ---------- */

let auth, user;
let state = { completedLessons: [], games: {}, commentCount: 0 };
let started = false;

async function api(path, options = {}) {
  const { db } = await import("./firebase.js");
  const { doc, getDoc, setDoc, collection, addDoc, getDocs, deleteDoc, query, orderBy, serverTimestamp } =
    await import("https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js");
  const method = (options.method || "GET").toUpperCase();
  const uid = user.uid;
  if (path === "/api/progress") {
    const ref = doc(db, "studentProgress", uid);
    if (method === "GET") {
      const snap = await getDoc(ref);
      return snap.exists() ? snap.data() : { completedLessons: [], games: {}, commentCount: 0 };
    }
    if (method === "POST") {
      const update = JSON.parse(options.body || "{}");
      const snap = await getDoc(ref);
      const current = snap.exists() ? snap.data() : { completedLessons: [], games: {}, commentCount: 0 };
      if (update.type === "lesson" && update.id && !current.completedLessons.includes(update.id)) current.completedLessons.push(update.id);
      if (update.type === "game" && update.game && Number.isFinite(update.score)) {
        const old = current.games?.[update.game] || { plays: 0, best: null };
        const game = GAMES.find(g => g.id === update.game);
        old.plays = (old.plays || 0) + 1;
        old.best = old.best == null ? update.score : (game?.lowerIsBetter ? Math.min(old.best, update.score) : Math.max(old.best, update.score));
        current.games = { ...(current.games || {}), [update.game]: old };
      }
      await setDoc(ref, current, { merge: true });
      return current;
    }
  }
  if (path === "/api/comments" && method === "GET") {
    const snaps = await getDocs(query(collection(db, "academyComments"), orderBy("createdAt", "desc")));
    return snaps.docs.map(d => ({ id: d.id, ...d.data(), mine: d.data().uid === uid, createdAt: d.data().createdAt?.toDate?.().toISOString() || new Date().toISOString() }));
  }
  if (path === "/api/comments" && method === "POST") {
    const { body } = JSON.parse(options.body || "{}");
    if (typeof body !== "string" || body.trim().length < 2 || body.length > 500) throw new Error("Comment must be 2–500 characters.");
    await addDoc(collection(db, "academyComments"), { uid, authorName: user.displayName || "Student", body: body.trim(), createdAt: serverTimestamp() });
    return { ok: true };
  }
  const match = path.match(/^\/api\/comments\/([^/]+)$/);
  if (match && method === "DELETE") {
    const ref = doc(db, "academyComments", match[1]);
    const snap = await getDoc(ref);
    if (!snap.exists() || snap.data().uid !== uid) throw new Error("You can only delete your own comment.");
    await deleteDoc(ref); return { ok: true };
  }
  throw new Error("Unknown request.");
}

function showSyncProblem() {
  const n = $("syncNotice");
  n.textContent = "We couldn't sync with Firebase. Check your connection and Firebase Firestore rules; progress may not save yet.";
  n.hidden = false;
}

async function saveProgress(update) {
  try {
    state = await api("/api/progress", { method: "POST", body: JSON.stringify(update) });
    $("syncNotice").hidden = true;
  } catch (err) {
    if (err.message !== "Session expired") showSyncProblem();
  }
  renderAll();
}

/* ---------- Rendering ---------- */

function computeXP() {
  const unlocked = BADGES.filter(b => b.test(state, user)).length;
  const xp = state.completedLessons.length * 100 + totalPlays(state) * 20 + unlocked * 50;
  return { xp, unlocked, level: Math.floor(xp / 250) + 1, into: xp % 250 };
}

function renderHeader() {
  const name = user.displayName || "Student";
  $("heroName").textContent = name.split(" ")[0];
  $("topAvatar").textContent = initials(name);
  const { xp, unlocked, level, into } = computeXP();
  $("levelValue").textContent = level;
  $("levelRing").style.setProperty("--p", Math.round((into / 250) * 100));
  $("xpValue").textContent = xp;
  $("xpNext").textContent = `${250 - into} XP to level ${level + 1}`;
  $("statLessons").textContent = `${state.completedLessons.length}/${LESSONS.length}`;
  $("statGames").textContent = totalPlays(state);
  $("statBadges").textContent = unlocked;
}

function renderLessons() {
  const grid = $("lessonGrid");
  grid.replaceChildren(...LESSONS.map((l, i) => {
    const done = state.completedLessons.includes(l.id);
    return el("button", { class: "lesson", type: "button", style: `animation-delay:${i * 60}ms`, onclick: () => openLesson(l) },
      el("span", { class: "lesson-icon", "aria-hidden": "true" }, l.icon),
      el("h3", {}, l.title),
      el("p", {}, l.summary),
      el("div", { class: "lesson-meta" },
        el("span", {}, `${l.level} · ${l.minutes} min`),
        el("span", { class: "chip" + (done ? " done" : "") }, done ? "✓ Completed" : "Free"))
    );
  }));
}

function renderGames() {
  const grid = $("gameGrid");
  const groups = [
    { key: "educational", title: "🎓 Educational Games", subtitle: "Play, practise and discover while learning." },
    { key: "fun", title: "🎮 Non-Educational Games", subtitle: "Just-for-fun racing, sports, adventure and arcade challenges." }
  ];
  grid.replaceChildren(...groups.map(group => {
    const games = GAMES.filter(g => (g.category || "educational") === group.key);
    const cards = games.map((g, i) => {
      const stats = state.games[g.id];
      return el("article", { class: "game", "data-icon": g.icon, "data-tone": g.tone, style: `animation-delay:${i * 60}ms` },
        el("h3", {}, g.title),
        el("p", {}, g.desc),
        el("div", { class: "game-foot" },
          el("span", { class: "best" }, stats ? el("span", {}, "Best ", el("b", {}, String(stats.best)), ` ${g.unit} · ${stats.plays} plays`) : "Not played yet"),
          el("button", { class: "btn primary small", type: "button", onclick: () => openGame(g) }, "Play"))
      );
    });
    return el("div", { class: "game-class" },
      el("div", { class: "game-class-head" }, el("h3", {}, group.title), el("p", {}, group.subtitle)),
      el("div", { class: "game-grid" }, ...cards)
    );
  }));
}

function renderBadges() {
  const unlocked = BADGES.filter(b => b.test(state, user));
  $("badgeSummary").textContent = `${unlocked.length} of ${BADGES.length}`;
  $("badgeGrid").replaceChildren(...BADGES.map(b => {
    const on = unlocked.includes(b);
    return el("div", { class: "badge" + (on ? " on" : "") },
      el("div", { class: "medal", "aria-hidden": "true" }, b.icon),
      el("h4", {}, b.title),
      el("p", {}, b.desc),
      el("span", { class: "state" }, on ? "Unlocked" : "Locked"));
  }));
}

function renderProfile() {
  const name = user.displayName || "Student";
  $("profileName").textContent = name;
  $("profileAvatar").textContent = initials(name);
  $("profileEmail").textContent = user.email || "";
  $("profileSince").textContent = formatDate(user.metadata.creationTime);
  $("profileLast").textContent = formatDate(user.metadata.lastSignInTime);
  const v = $("profileVerified");
  v.textContent = user.emailVerified ? "Verified" : "Not verified";
  v.className = user.emailVerified ? "ok" : "warn";
  $("verifyBtn").hidden = user.emailVerified;
  if (document.activeElement !== $("nameInput")) $("nameInput").value = user.displayName || "";
}

function renderAll() {
  renderHeader();
  renderLessons();
  renderGames();
  renderBadges();
  renderProfile();
}

/* ---------- Modal ---------- */

const modal = $("modal");
let cleanup = null;
function openModal(title, content) {
  if (cleanup) { cleanup(); cleanup = null; }
  $("modalTitle").textContent = title;
  $("modalBody").replaceChildren(content);
  if (!modal.open) modal.showModal();
}
modal.addEventListener("close", () => { if (cleanup) { cleanup(); cleanup = null; } });
$("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---------- Lessons ---------- */

function openLesson(lesson) {
  const done = state.completedLessons.includes(lesson.id);
  const parts = lesson.body.map(([heading, content]) => el("section", {},
    el("h4", {}, heading),
    Array.isArray(content) ? el("ul", {}, ...content.map(c => el("li", { html: c }))) : el("p", { html: content })
  ));

  const feedback = el("p", { class: "form-msg", role: "status" });
  const quiz = el("div", { class: "quiz" },
    el("p", { class: "quiz-q" }, "Quick check: " + lesson.quiz.q),
    el("div", { class: "options" }, ...lesson.quiz.options.map((opt, i) =>
      el("button", {
        class: "option", type: "button",
        onclick: async e => {
          const btn = e.currentTarget;
          btn.parentElement.querySelectorAll(".option").forEach(o => o.classList.remove("wrong"));
          if (i === lesson.quiz.answer) {
            btn.classList.add("right");
            btn.parentElement.querySelectorAll(".option").forEach(o => o.disabled = true);
            if (state.completedLessons.includes(lesson.id)) {
              setMsg(feedback, "Correct! You've already completed this lesson.", "good");
            } else {
              setMsg(feedback, "Correct! Saving your progress…", "good");
              await saveProgress({ type: "lesson", id: lesson.id });
              setMsg(feedback, state.completedLessons.includes(lesson.id) ? "Correct! Lesson complete — +100 XP." : "Correct, but your progress couldn't be saved. Please try again later.", state.completedLessons.includes(lesson.id) ? "good" : "err");
            }
          } else {
            btn.classList.add("wrong");
            setMsg(feedback, "Not quite — read the lesson again and try another answer.", "err");
          }
        }
      }, opt))),
    feedback
  );

  openModal(`${lesson.icon} ${lesson.title}`, el("div", {},
    el("p", { class: "muted" }, `${lesson.level} · ${lesson.minutes} min${done ? " · ✓ Completed" : ""}`),
    ...parts,
    quiz
  ));
}

/* ---------- Games ---------- */

function showResult(game, score, extra) {
  const prev = state.games[game.id]?.best;
  const isBest = prev == null || (game.lowerIsBetter ? score < prev : score > prev);
  const again = el("button", { class: "btn primary", type: "button", onclick: () => openGame(game) }, "Play again");
  openModal(`${game.icon} ${game.title}`, el("div", { class: "result" },
    el("p", {}, extra),
    el("div", { class: "big" }, String(score)),
    el("p", {}, isBest ? "🎉 New personal best!" : `Your best: ${prev} ${game.unit}`),
    again
  ));
  saveProgress({ type: "game", game: game.id, score });
}

function startScreen(game, howTo, onStart) {
  return el("div", { class: "center" },
    el("p", { class: "muted" }, howTo),
    el("button", { class: "btn primary", type: "button", onclick: onStart }, "Start"));
}

function openGame(game) {
  const starters = { "math-sprint": mathSprint, "memory-match": memoryMatch, "reaction-rush": reactionRush, "number-ninja": numberNinja, "word-scramble": wordScramble, "quick-quiz": quickQuiz, "color-focus": colorFocus };
  if (game.category === "fun") return casualTapGame(game);
  starters[game.id](game);
}


function casualTapGame(game) {
  openModal(`${game.icon} ${game.title}`, startScreen(game, "Play for 20 seconds. Each round shows an icon to find. Tap the matching tile to score; try to beat your best!", () => {
    let score = 0, timeLeft = 20;
    const timeEl = el("b", {}, "20"), scoreEl = el("b", {}, "0");
    const prompt = el("h2", { class: "casual-prompt", "aria-live": "polite" }, `Find ${game.target}`);
    const feedback = el("p", { class: "form-msg", "aria-live": "polite" }, "Ready, set, play!");
    const choices = el("div", { class: "casual-choices" });
    const nextRound = () => {
      const options = [game.target, ...game.distractors].sort(() => Math.random() - 0.5);
      choices.replaceChildren(...options.map(icon => el("button", {
        class: "casual-tile", type: "button", "aria-label": `Choose ${icon}`,
        onclick: () => {
          if (timeLeft <= 0) return;
          if (icon === game.target) { score++; scoreEl.textContent = String(score); feedback.textContent = "Nice! +1"; feedback.className = "form-msg good"; }
          else { feedback.textContent = "Oops! Try the target icon."; feedback.className = "form-msg err"; }
          nextRound();
        }
      }, icon)));
    };
    openModal(`${game.icon} ${game.title}`, el("div", {},
      el("div", { class: "game-hud" }, el("span", {}, "Time ", timeEl), el("span", {}, "Score ", scoreEl)),
      prompt, choices, feedback));
    nextRound();
    const timer = setInterval(() => {
      timeLeft--; timeEl.textContent = String(timeLeft);
      if (timeLeft <= 0) { clearInterval(timer); cleanup = null; showResult(game, score, "Quick-play score"); }
    }, 1000);
    cleanup = () => clearInterval(timer);
  }));
}

function mathSprint(game) {
  openModal(`${game.icon} ${game.title}`, startScreen(game, "Type the answer and press Enter. You have 30 seconds — wrong answers don't cost points, so keep going!", () => {
    let score = 0, timeLeft = 30, answer = 0;
    const timeEl = el("b", {}, "30"), scoreEl = el("b", {}, "0");
    const q = el("div", { class: "math-q", "aria-live": "polite" });
    const input = el("input", { type: "number", inputmode: "numeric", "aria-label": "Your answer", autocomplete: "off" });
    const next = () => {
      const op = ["+", "−", "×"][Math.floor(Math.random() * 3)];
      let a = 2 + Math.floor(Math.random() * 18), b = 2 + Math.floor(Math.random() * 18);
      if (op === "×") { a = 2 + Math.floor(Math.random() * 11); b = 2 + Math.floor(Math.random() * 11); answer = a * b; }
      else if (op === "−") { if (b > a) [a, b] = [b, a]; answer = a - b; }
      else answer = a + b;
      q.textContent = `${a} ${op} ${b}`;
      input.value = "";
    };
    const form = el("form", { class: "math-form", onsubmit: e => {
      e.preventDefault();
      if (input.value === "") return;
      const right = Number(input.value) === answer;
      q.classList.remove("flash-good", "flash-bad"); void q.offsetWidth;
      q.classList.add(right ? "flash-good" : "flash-bad");
      if (right) { score++; scoreEl.textContent = score; next(); } else input.select();
    } }, input, el("button", { class: "btn primary", type: "submit" }, "Go"));

    openModal(`${game.icon} ${game.title}`, el("div", {},
      el("div", { class: "game-hud" }, el("span", {}, "Time ", timeEl), el("span", {}, "Score ", scoreEl)), q, form));
    next(); input.focus();
    const timer = setInterval(() => {
      timeLeft--; timeEl.textContent = timeLeft;
      if (timeLeft <= 0) { clearInterval(timer); cleanup = null; showResult(game, score, "Correct answers"); }
    }, 1000);
    cleanup = () => clearInterval(timer);
  }));
}

function memoryMatch(game) {
  const icons = ["🚀", "🎮", "📚", "🧪", "🎧", "🏆", "💡", "🧩"];
  const deck = [...icons, ...icons].map((icon, i) => ({ icon, key: i })).sort(() => Math.random() - 0.5);
  let open = [], moves = 0, matched = 0, busy = false;
  const movesEl = el("b", {}, "0"), pairsEl = el("b", {}, "0");
  const grid = el("div", { class: "memory" });
  deck.forEach(card => {
    const tile = el("button", { class: "tile", type: "button", "aria-label": "Hidden card" }, card.icon);
    tile.addEventListener("click", () => {
      if (busy || tile.classList.contains("open") || tile.classList.contains("matched")) return;
      tile.classList.add("open"); tile.setAttribute("aria-label", card.icon);
      open.push({ tile, card });
      if (open.length < 2) return;
      moves++; movesEl.textContent = moves;
      const [a, b] = open; open = [];
      if (a.card.icon === b.card.icon) {
        a.tile.classList.add("matched"); b.tile.classList.add("matched");
        matched++; pairsEl.textContent = matched;
        if (matched === icons.length) setTimeout(() => showResult(game, moves, "Moves used"), 450);
      } else {
        busy = true;
        setTimeout(() => {
          [a, b].forEach(x => { x.tile.classList.remove("open"); x.tile.setAttribute("aria-label", "Hidden card"); });
          busy = false;
        }, 750);
      }
    });
    grid.append(tile);
  });
  openModal(`${game.icon} ${game.title}`, el("div", {},
    el("div", { class: "game-hud" }, el("span", {}, "Moves ", movesEl), el("span", {}, "Pairs ", pairsEl, " / 8")), grid));
}

function reactionRush(game) {
  openModal(`${game.icon} ${game.title}`, startScreen(game, "Targets pop up in the arena. Tap each one before it moves. You have 20 seconds!", () => {
    let hits = 0, timeLeft = 20, moveTimer;
    const timeEl = el("b", {}, "20"), hitsEl = el("b", {}, "0");
    const arena = el("div", { class: "arena" });
    const place = () => {
      clearTimeout(moveTimer);
      arena.replaceChildren();
      const t = el("button", { class: "target", type: "button", "aria-label": "Target" });
      t.style.left = (10 + Math.random() * 80) + "%";
      t.style.top = (12 + Math.random() * 76) + "%";
      t.addEventListener("pointerdown", e => { e.preventDefault(); hits++; hitsEl.textContent = hits; place(); });
      t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hits++; hitsEl.textContent = hits; place(); } });
      arena.append(t);
      moveTimer = setTimeout(place, 1100);
    };
    openModal(`${game.icon} ${game.title}`, el("div", {},
      el("div", { class: "game-hud" }, el("span", {}, "Time ", timeEl), el("span", {}, "Hits ", hitsEl)), arena));
    place();
    const timer = setInterval(() => {
      timeLeft--; timeEl.textContent = timeLeft;
      if (timeLeft <= 0) { clearInterval(timer); clearTimeout(moveTimer); cleanup = null; showResult(game, hits, "Targets hit"); }
    }, 1000);
    cleanup = () => { clearInterval(timer); clearTimeout(moveTimer); };
  }));
}


function numberNinja(game) {
  openModal(`${game.icon} ${game.title}`, startScreen(game, "Pick the larger number. Get as many right as you can in 25 seconds!", () => {
    let score=0, time=25, a=0, b=0;
    const timeEl=el("b",{},"25"), scoreEl=el("b",{},"0"), q=el("div",{class:"math-q"});
    const next=()=>{a=1+Math.floor(Math.random()*99);b=1+Math.floor(Math.random()*99);if(a===b)b++;q.textContent=`${a}  or  ${b}`;};
    const choose=n=>{if(n===Math.max(a,b))score++;scoreEl.textContent=score;next();};
    const controls=el("div",{class:"row"},el("button",{class:"btn primary",type:"button",onclick:()=>choose(a)},"Choose ",el("b",{},"Left")),el("button",{class:"btn primary",type:"button",onclick:()=>choose(b)},"Choose ",el("b",{},"Right")));
    openModal(game.title,el("div",{},el("div",{class:"game-hud"},el("span",{},"Time ",timeEl),el("span",{},"Points ",scoreEl)),q,controls));next();
    const timer=setInterval(()=>{time--;timeEl.textContent=time;if(time<=0){clearInterval(timer);cleanup=null;showResult(game,score,"Correct choices");}},1000);cleanup=()=>clearInterval(timer);
  }));
}

function wordScramble(game) {
  const words=["planet","school","pencil","garden","science","orange","friend","computer","animal","window"];
  openModal(game.title,startScreen(game,"Unscramble each word. You have 45 seconds; type your answer and press Enter.",()=>{
    let score=0,time=45,current="";const timeEl=el("b",{},"45"),scoreEl=el("b",{},"0"),q=el("div",{class:"math-q"}),input=el("input",{type:"text",autocomplete:"off",placeholder:"Your word"});
    const next=()=>{current=words[Math.floor(Math.random()*words.length)];let scr=current.split("").sort(()=>Math.random()-.5).join("");if(scr===current)scr=current.split("").reverse().join("");q.textContent=scr;input.value="";};
    const form=el("form",{class:"math-form",onsubmit:e=>{e.preventDefault();if(input.value.trim().toLowerCase()===current){score++;scoreEl.textContent=score;next();}else input.select();}},input,el("button",{class:"btn primary",type:"submit"},"Check"));
    openModal(game.title,el("div",{},el("div",{class:"game-hud"},el("span",{},"Time ",timeEl),el("span",{},"Words ",scoreEl)),q,form));next();input.focus();
    const timer=setInterval(()=>{time--;timeEl.textContent=time;if(time<=0){clearInterval(timer);cleanup=null;showResult(game,score,"Words solved");}},1000);cleanup=()=>clearInterval(timer);
  }));
}

function quickQuiz(game) {
  const qs=[ ["Which planet is known as the Red Planet?",["Mars","Venus","Jupiter"],0], ["How many sides does a triangle have?",["Four","Three","Five"],1], ["What is 12 × 5?",["50","60","65"],1], ["Which gas do plants take in?",["Oxygen","Carbon dioxide","Helium"],1], ["HTML is used to…",["Structure web pages","Cook food","Repair hardware"],0], ["What is the capital of Nigeria?",["Lagos","Abuja","Kano"],1], ["A noun names a…",["Person, place or thing","Doing word","Sound"],0] ];
  openModal(game.title,startScreen(game,"Answer a short quiz. Try to get all 7 right!",()=>{let score=0,i=0;const scoreEl=el("b",{},"0"),q=el("p",{},""),opts=el("div",{class:"quiz-options"});
    const show=()=>{if(i>=qs.length){showResult(game,score,"Correct answers");return;}q.textContent=qs[i][0];opts.replaceChildren(...qs[i][1].map((v,n)=>el("button",{class:"btn ghost",type:"button",onclick:()=>{if(n===qs[i][2])score++;scoreEl.textContent=score;i++;show();}},v)));};
    openModal(game.title,el("div",{},el("div",{class:"game-hud"},el("span",{},"Score ",scoreEl),el("span",{},`${qs.length} questions`)),q,opts));show();
  }));
}

function colorFocus(game) {
  const colors=["RED","BLUE","GREEN","YELLOW","ORANGE","PURPLE"];
  openModal(game.title,startScreen(game,"Tap the actual color named by the word. Ignore the color the letters are painted in. 20 rounds!",()=>{let score=0,i=0;const scoreEl=el("b",{},"0"),q=el("div",{class:"math-q"}),opts=el("div",{class:"row"});
    const show=()=>{if(i>=20){showResult(game,score,"Correct colors");return;}const target=colors[Math.floor(Math.random()*colors.length)],ink=colors[Math.floor(Math.random()*colors.length)];q.textContent=target;q.style.color=ink;opts.replaceChildren(...[...colors].sort(()=>Math.random()-.5).map(c=>el("button",{class:"btn ghost",type:"button",onclick:()=>{if(c===target)score++;scoreEl.textContent=score;i++;show();}},c)));};
    openModal(game.title,el("div",{},el("div",{class:"game-hud"},el("span",{},"Score ",scoreEl),el("span",{},"Round 20")),q,opts));show();
  }));
}

/* ---------- Comments ---------- */

async function loadComments() {
  const list = $("commentList");
  try {
    const items = await api("/api/comments");
    renderComments(items);
  } catch (err) {
    if (err.message === "Session expired") return;
    list.replaceChildren(el("li", { class: "empty" }, "Comments could not load. Check your connection and Firestore rules, then refresh."));
  }
}

function renderComments(items) {
  const list = $("commentList");
  if (!items.length) {
    list.replaceChildren(el("li", { class: "empty" }, "No comments yet. Be the first to say hello! 👋"));
    return;
  }
  list.replaceChildren(...items.map(c => el("li", { class: "comment" },
    el("span", { class: "avatar", "aria-hidden": "true" }, initials(c.authorName)),
    el("div", {},
      el("div", { class: "comment-head" },
        el("b", {}, c.authorName + (c.mine ? " (you)" : "")),
        el("time", { datetime: c.createdAt, title: new Date(c.createdAt).toLocaleString() }, timeAgo(c.createdAt)),
        c.mine ? el("button", { class: "del", type: "button", onclick: () => deleteComment(c.id) }, "Delete") : null),
      el("p", {}, c.body))
  )));
}

async function deleteComment(id) {
  if (!confirm("Delete this comment?")) return;
  try {
    await api(`/api/comments/${id}`, { method: "DELETE" });
    state.commentCount = Math.max(0, state.commentCount - 1);
    await loadComments();
    renderAll();
  } catch (err) {
    setMsg($("commentMsg"), err.message, "err");
  }
}

function wireComments() {
  const input = $("commentInput"), count = $("commentCount"), msg = $("commentMsg");
  input.addEventListener("input", () => { count.textContent = `${input.value.length} / 500`; });
  $("commentForm").addEventListener("submit", async e => {
    e.preventDefault();
    const body = input.value.trim();
    if (body.length < 2) { setMsg(msg, "Write at least 2 characters.", "err"); return; }
    const btn = e.currentTarget.querySelector("button[type=submit]");
    btn.disabled = true; setMsg(msg, "Posting…");
    try {
      await api("/api/comments", { method: "POST", body: JSON.stringify({ body }) });
      input.value = ""; count.textContent = "0 / 500";
      setMsg(msg, "Comment posted.", "good");
      state.commentCount++;
      await loadComments();
      renderAll();
    } catch (err) {
      if (err.message !== "Session expired") setMsg(msg, err.message, "err");
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- Profile ---------- */

function wireProfile() {
  const msg = $("profileMsg");
  $("nameForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("nameInput").value.trim();
    if (!name) { setMsg(msg, "Please enter a name.", "err"); return; }
    try {
      await updateProfile(user, { displayName: name });
      await user.getIdToken(true); // refresh so new comments carry the new name
      setMsg(msg, "Name updated.", "good");
      $("nameInput").blur();
      renderAll();
    } catch {
      setMsg(msg, "Couldn't update your name. Please try again.", "err");
    }
  });
  $("resetBtn").addEventListener("click", async () => {
    try {
      await sendPasswordResetEmail(auth, user.email);
      setMsg(msg, "Password reset email sent. Check your inbox.", "good");
    } catch {
      setMsg(msg, "Couldn't send the reset email. Please try again later.", "err");
    }
  });
  $("verifyBtn").addEventListener("click", async () => {
    try {
      await sendEmailVerification(user);
      setMsg(msg, "Verification email sent. After clicking the link, reload this page.", "good");
    } catch {
      setMsg(msg, "Couldn't send the verification email. Please try again later.", "err");
    }
  });
  const logOut = async () => { await signOut(auth); window.location.replace("/"); };
  $("signOutTop").addEventListener("click", logOut);
  $("signOutProfile").addEventListener("click", logOut);
}

/* ---------- Boot: only a real Firebase session unlocks the dashboard ---------- */

async function start() {
  started = true;
  renderAll();
  wireProfile();
  wireComments();
  document.body.classList.remove("is-locked");
  $("app").hidden = false;

  const [progress] = await Promise.allSettled([api("/api/progress"), loadComments()]);
  if (progress.status === "fulfilled") state = progress.value;
  else if (progress.reason?.message !== "Session expired") showSyncProblem();
  renderAll();
}

try {
  ({ onAuthStateChanged, signOut, updateProfile, sendPasswordResetEmail, sendEmailVerification } =
    await import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"));
  ({ auth } = await import("./firebase.js"));
  onAuthStateChanged(auth, current => {
    if (!current) {
      // Not signed in (or signed out in another tab): back to the login page.
      window.location.replace("/");
      return;
    }
    user = current;
    if (!started) start();
  });
} catch {
  $("gateText").innerHTML = 'Could not connect to the account service. <a href="/">Return to login</a>';
}
