import { CANVAS_W, CANVAS_H, SCENES } from "./scenes.js";
import { SoundEngine } from "./audio.js";

const HINTS_PER_SCENE = 3;
const MISS_PENALTY_SEC = 5;
const BASE_POINTS = 100;
const STREAK_STEP = 25;

const sound = new SoundEngine();

/* ---------- DOM References ---------- */
const els = {
  body: document.body,
  sceneBadge: document.getElementById("scene-badge"),
  progressDots: document.getElementById("progress-dots"),
  progressCount: document.getElementById("progress-count"),
  timerValue: document.getElementById("timer-value"),
  timerPill: document.getElementById("timer-value").closest(".stat-pill"),
  scoreValue: document.getElementById("score-value"),
  streakTag: document.getElementById("streak-tag"),
  btnHint: document.getElementById("btn-hint"),
  hintCount: document.getElementById("hint-count"),
  btnSound: document.getElementById("btn-sound"),
  iconSoundOn: document.querySelector(".icon-sound-on"),
  iconSoundOff: document.querySelector(".icon-sound-off"),
  btnReset: document.getElementById("btn-reset"),
  panelLeft: document.getElementById("panel-left"),
  panelRight: document.getElementById("panel-right"),
  canvasLeft: document.getElementById("canvas-left"),
  canvasRight: document.getElementById("canvas-right"),
  rightNote: document.getElementById("right-note"),
  calloutToast: document.getElementById("callout-toast"),
  calloutText: document.getElementById("callout-text"),
  btnStart: document.getElementById("btn-start"),
  completeModal: document.getElementById("complete-modal"),
  completeKicker: document.getElementById("complete-kicker"),
  completeHeading: document.getElementById("complete-heading"),
  completeSub: document.getElementById("complete-sub"),
  starRow: document.getElementById("star-row"),
  finalScore: document.getElementById("final-score"),
  finalTime: document.getElementById("final-time"),
  finalAccuracy: document.getElementById("final-accuracy"),
  modalRoster: document.getElementById("modal-roster"),
  btnNextScene: document.getElementById("btn-next-scene"),
  btnReplayScene: document.getElementById("btn-replay-scene"),
  sceneTabs: document.getElementById("scene-tabs"),
};

/* ---------- High-DPI Offscreen Scene Cache ---------- */
const DPR = Math.max(2, Math.min(window.devicePixelRatio || 2, 3));

function configureHiDpiCanvas(canvas) {
  canvas.width = CANVAS_W * DPR;
  canvas.height = CANVAS_H * DPR;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  return ctx;
}

const ctxLeft = configureHiDpiCanvas(els.canvasLeft);
const ctxRight = configureHiDpiCanvas(els.canvasRight);

const baseLeftCanvas = document.createElement("canvas");
const baseRightCanvas = document.createElement("canvas");
const baseLeftCtx = configureHiDpiCanvas(baseLeftCanvas);
const baseRightCtx = configureHiDpiCanvas(baseRightCanvas);

/* ---------- Application State ---------- */
const state = {
  mode: "title", // 'title' | 'play' | 'complete' | 'timeout'
  shotMode: null, // null | 'title' | 'play' | 'platform' | 'complete'
  sceneIndex: 0,
  foundIds: new Set(),
  foundOrder: [],
  clearedScenes: new Set(),
  hintsLeft: HINTS_PER_SCENE,
  timeLeft: 120,
  score: 0,
  streak: 0,
  bestStreak: 0,
  hits: 0,
  misses: 0,
  hintTarget: null, // { id, x, y, r, expiresAt }
  rings: [], // { id, x, y, r, createdAt }
  floaters: [], // { side: 'both'|'left'|'right', x, y, text, kind: 'hit'|'miss', createdAt, duration }
  confetti: [], // celebratory particles inside canvas
  lastTickMs: 0,
  toastTimer: null,
};

function currentScene() {
  return SCENES[state.sceneIndex];
}

function formatTime(sec) {
  const clamped = Math.max(0, Math.ceil(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function bakeCurrentScene() {
  const scene = currentScene();
  baseLeftCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  baseRightCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  baseLeftCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  baseRightCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  scene.draw(baseLeftCtx, false);
  scene.draw(baseRightCtx, true);
}

/* ---------- UI Sync ---------- */
function buildSceneTabs() {
  els.sceneTabs.innerHTML = "";
  SCENES.forEach((scene, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "scene-tab" + (idx === state.sceneIndex ? " active" : "");
    btn.dataset.index = String(idx);

    const label = document.createElement("span");
    label.textContent = `${scene.number} ${scene.name}`;
    btn.appendChild(label);

    if (state.clearedScenes.has(scene.id)) {
      const checkSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      checkSvg.setAttribute("viewBox", "0 0 16 16");
      checkSvg.setAttribute("fill", "none");
      checkSvg.classList.add("tab-check");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M3.2 8.4L6.4 11.6L12.8 4.8");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "2.2");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      checkSvg.appendChild(path);
      btn.appendChild(checkSvg);
    }

    btn.addEventListener("click", () => {
      sound.playClick();
      loadScene(idx, { startImmediately: state.mode !== "title" });
    });
    els.sceneTabs.appendChild(btn);
  });
}

function syncHud() {
  const scene = currentScene();
  els.body.dataset.mode = state.mode;
  els.sceneBadge.textContent = `${scene.number} / 0${SCENES.length} · ${scene.name.toUpperCase()}`;
  els.rightNote.textContent = scene.subtitle;

  // Progress dots
  els.progressDots.innerHTML = "";
  scene.differences.forEach((diff) => {
    const dot = document.createElement("span");
    dot.className = "prog-dot" + (state.foundIds.has(diff.id) ? " found" : "");
    dot.setAttribute("role", "listitem");
    dot.title = state.foundIds.has(diff.id) ? diff.label : "Unfound intruder";
    els.progressDots.appendChild(dot);
  });
  els.progressCount.textContent = `${state.foundIds.size} / ${scene.differences.length}`;

  // Timer & Score
  els.timerValue.textContent = formatTime(state.timeLeft);
  els.timerPill.classList.toggle("timer-low", state.timeLeft <= 20 && state.mode === "play");
  els.scoreValue.textContent = state.score.toLocaleString();

  if (state.streak >= 2) {
    els.streakTag.hidden = false;
    els.streakTag.textContent = `×${state.streak}`;
  } else {
    els.streakTag.hidden = true;
  }

  // Hint button
  els.hintCount.textContent = String(state.hintsLeft);
  els.btnHint.disabled =
    state.hintsLeft <= 0 ||
    state.foundIds.size >= scene.differences.length ||
    state.mode === "complete" ||
    state.mode === "timeout";

  buildSceneTabs();
}

function showToast(message, { isMiss = false, sticky = false } = {}) {
  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
    state.toastTimer = null;
  }
  els.calloutText.textContent = message;
  els.calloutToast.classList.toggle("is-miss", isMiss);
  els.calloutToast.hidden = false;
  if (!sticky) {
    state.toastTimer = setTimeout(() => {
      els.calloutToast.hidden = true;
    }, 2400);
  }
}

function hideToast() {
  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
    state.toastTimer = null;
  }
  els.calloutToast.hidden = true;
}

/* ---------- Scene Lifecycle ---------- */
function loadScene(index, { startImmediately = true } = {}) {
  state.sceneIndex = (index + SCENES.length) % SCENES.length;
  const scene = currentScene();
  state.mode = startImmediately ? "play" : "title";
  state.foundIds = new Set();
  state.foundOrder = [];
  state.hintsLeft = HINTS_PER_SCENE;
  state.timeLeft = scene.timeLimit;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.hits = 0;
  state.misses = 0;
  state.hintTarget = null;
  state.rings = [];
  state.floaters = [];
  state.confetti = [];
  state.lastTickMs = performance.now();

  els.completeModal.hidden = true;
  hideToast();
  bakeCurrentScene();
  syncHud();
  renderBoards(performance.now());
}

function computeStars() {
  const totalClicks = state.hits + state.misses;
  const accuracy = totalClicks > 0 ? state.hits / totalClicks : 1;
  if (state.mode === "timeout") return 0;
  if (accuracy >= 0.85 && state.timeLeft >= 40) return 3;
  if (accuracy >= 0.65 && state.timeLeft >= 15) return 2;
  return 1;
}

function openEndModal(isVictory) {
  const scene = currentScene();
  state.mode = isVictory ? "complete" : "timeout";
  if (isVictory) {
    state.clearedScenes.add(scene.id);
    if (!state.shotMode) {
      // Time bonus on natural clear
      const timeBonus = Math.round(state.timeLeft) * 5;
      state.score += timeBonus;
      sound.playComplete();
      spawnConfetti();
    }
  } else {
    sound.playMiss();
  }

  const totalClicks = state.hits + state.misses;
  const accPct = totalClicks > 0 ? Math.round((state.hits / totalClicks) * 100) : 100;
  const stars = computeStars();

  els.completeKicker.textContent = isVictory
    ? `SCENE ${scene.number} CLEARED`
    : `SCENE ${scene.number} · TIME UP`;
  els.completeHeading.textContent = isVictory ? "All Intruders Busted" : "Almost Had Them";
  els.completeSub.textContent = isVictory
    ? `Every absurd crasher in ${scene.name} has been caught red-handed.`
    : `You spotted ${state.foundIds.size} of ${scene.differences.length} intruders in ${scene.name}.`;

  const starEls = els.starRow.querySelectorAll(".star-svg");
  starEls.forEach((svg, idx) => {
    svg.classList.toggle("lit", idx < stars);
  });

  els.finalScore.textContent = state.score.toLocaleString();
  els.finalTime.textContent = formatTime(state.timeLeft);
  els.finalAccuracy.textContent = `${accPct}%`;

  els.modalRoster.innerHTML = "";
  scene.differences.forEach((diff) => {
    const chip = document.createElement("span");
    chip.className = "roster-chip" + (state.foundIds.has(diff.id) ? " is-found" : "");
    chip.textContent = diff.label;
    els.modalRoster.appendChild(chip);
  });

  const isLastScene = state.sceneIndex === SCENES.length - 1;
  els.btnNextScene.textContent = isLastScene ? "BACK TO SCENE 01" : "NEXT SCENE";

  els.completeModal.hidden = false;
  syncHud();
}

/* ---------- Confetti Burst ---------- */
function spawnConfetti() {
  const colors = ["#E3472B", "#F2B538", "#3E9B8C", "#181715", "#FAF7EF"];
  state.confetti = [];
  for (let i = 0; i < 42; i++) {
    state.confetti.push({
      x: CANVAS_W * 0.5 + (Math.random() - 0.5) * 260,
      y: 80 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 220,
      vy: -80 - Math.random() * 150,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      color: colors[i % colors.length],
      born: performance.now(),
    });
  }
}

/* ---------- Pointer Coordinate Mapping (object-fit: contain aware) ---------- */
function canvasPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const canvasRatio = CANVAS_W / CANVAS_H;
  const rectRatio = rect.width / rect.height;

  let drawW = rect.width;
  let drawH = rect.height;
  let offsetX = 0;
  let offsetY = 0;

  if (rectRatio > canvasRatio) {
    drawW = rect.height * canvasRatio;
    offsetX = (rect.width - drawW) / 2;
  } else {
    drawH = rect.width / canvasRatio;
    offsetY = (rect.height - drawH) / 2;
  }

  const localX = event.clientX - rect.left - offsetX;
  const localY = event.clientY - rect.top - offsetY;

  if (localX < 0 || localY < 0 || localX > drawW || localY > drawH) {
    return null;
  }
  return {
    x: (localX / drawW) * CANVAS_W,
    y: (localY / drawH) * CANVAS_H,
  };
}

function triggerShake(panelEl) {
  panelEl.classList.remove("shake");
  // Force reflow so rapid misses re-trigger shake
  void panelEl.offsetWidth;
  panelEl.classList.add("shake");
}

/* ---------- Gameplay Interaction ---------- */
function handleBoardClick(side, canvas, event) {
  if (state.mode === "complete" || state.mode === "timeout") return;
  const pt = canvasPointFromEvent(canvas, event);
  if (!pt) return;

  if (state.mode === "title") {
    state.mode = "play";
    state.lastTickMs = performance.now();
  }

  const now = performance.now();
  const scene = currentScene();

  // Check unfound differences first (nearest hit within radius)
  let matched = null;
  let bestDist = Infinity;
  for (const diff of scene.differences) {
    if (state.foundIds.has(diff.id)) continue;
    const dist = Math.hypot(pt.x - diff.x, pt.y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      bestDist = dist;
      matched = diff;
    }
  }

  if (matched) {
    state.foundIds.add(matched.id);
    state.foundOrder.push(matched.id);
    state.hits += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const pts = BASE_POINTS + (state.streak - 1) * STREAK_STEP;
    state.score += pts;

    if (state.hintTarget && state.hintTarget.id === matched.id) {
      state.hintTarget = null;
    }

    state.rings.push({
      id: matched.id,
      x: matched.x,
      y: matched.y,
      r: Math.max(36, Math.min(matched.r, 54)),
      createdAt: now,
    });
    state.floaters.push({
      side: "both",
      x: matched.x,
      y: matched.y - 26,
      text: `+${pts}`,
      kind: "hit",
      createdAt: now,
      duration: 950,
    });

    sound.playFound(state.streak);
    showToast(matched.quip);
    syncHud();

    if (state.foundIds.size >= scene.differences.length) {
      setTimeout(() => {
        if (state.foundIds.size >= scene.differences.length && state.mode === "play") {
          openEndModal(true);
        }
      }, 460);
    }
    return;
  }

  // Ignore clicks on already-discovered rings so players aren't unfairly penalized
  for (const diff of scene.differences) {
    if (!state.foundIds.has(diff.id)) continue;
    if (Math.hypot(pt.x - diff.x, pt.y - diff.y) <= diff.r) {
      return;
    }
  }

  // Wrong click: minor time penalty + shake + red X floater
  state.misses += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SEC);
  state.floaters.push({
    side,
    x: pt.x,
    y: pt.y,
    text: `-${MISS_PENALTY_SEC}s`,
    kind: "miss",
    createdAt: now,
    duration: 780,
  });

  sound.playMiss();
  triggerShake(side === "left" ? els.panelLeft : els.panelRight);
  showToast(`Nothing odd there! -${MISS_PENALTY_SEC}s`, { isMiss: true });
  syncHud();

  if (state.timeLeft <= 0) {
    openEndModal(false);
  }
}

function triggerHint() {
  if (state.mode === "complete" || state.mode === "timeout") return;
  if (state.hintsLeft <= 0) return;

  const scene = currentScene();
  const remaining = scene.differences.filter((d) => !state.foundIds.has(d.id));
  if (remaining.length === 0) return;

  if (state.mode === "title") {
    state.mode = "play";
    state.lastTickMs = performance.now();
  }

  const target = remaining[0];
  state.hintsLeft -= 1;
  state.hintTarget = {
    id: target.id,
    x: target.x,
    y: target.y,
    r: target.r,
    expiresAt: performance.now() + 3800,
  };
  sound.playHint();
  showToast(`Look closely near: ${target.label}`);
  syncHud();
}

/* ---------- Overlay Rendering (Rings, Hint Beacons, Floaters, Confetti) ---------- */
function drawOverlays(ctx, side, now) {
  // 1. Synchronized discovery rings on BOTH panels
  for (const ring of state.rings) {
    const age = state.shotMode ? 999 : now - ring.createdAt;
    const pop = Math.min(1, age / 260);
    const eased = 1 + Math.sin(pop * Math.PI) * 0.14 * (1 - pop * 0.5);
    const radius = ring.r * eased;

    ctx.save();
    // Crisp warm-white outer halo for readability on dark or bright art
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(250, 247, 239, 0.92)";
    ctx.lineWidth = 8.5;
    ctx.stroke();

    // Signal Vermilion primary ring
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "#E3472B";
    ctx.lineWidth = 4.5;
    ctx.stroke();

    // Subtle dark editorial hairline accent
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, radius + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(24, 23, 21, 0.72)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  // 2. Pulsing Hint Beacon on BOTH panels
  if (state.hintTarget) {
    if (now > state.hintTarget.expiresAt) {
      state.hintTarget = null;
    } else {
      const pulse = 0.5 + 0.5 * Math.sin(now / 140);
      const r = state.hintTarget.r * (0.85 + pulse * 0.2);
      ctx.save();
      ctx.setLineDash([9, 6]);
      ctx.beginPath();
      ctx.arc(state.hintTarget.x, state.hintTarget.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#181715";
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(state.hintTarget.x, state.hintTarget.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#FFD43B";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }
  }

  // 3. Floaters (+score pill or wrong-click red X + -5s)
  for (let i = state.floaters.length - 1; i >= 0; i--) {
    const f = state.floaters[i];
    const age = now - f.createdAt;
    if (age > f.duration) {
      state.floaters.splice(i, 1);
      continue;
    }
    if (f.side !== "both" && f.side !== side) continue;

    const t = age / f.duration;
    const alpha = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3;
    const rise = t * 28;

    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);

    if (f.kind === "miss") {
      // Crisp red X at miss point
      const s = 11;
      ctx.strokeStyle = "#FAF7EF";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(f.x - s, f.y - s);
      ctx.lineTo(f.x + s, f.y + s);
      ctx.moveTo(f.x + s, f.y - s);
      ctx.lineTo(f.x - s, f.y + s);
      ctx.stroke();

      ctx.strokeStyle = "#E3472B";
      ctx.lineWidth = 3.8;
      ctx.stroke();
    }

    // Floating pill badge
    const py = f.y - rise - (f.kind === "miss" ? 20 : 0);
    ctx.font = "800 15px 'Space Grotesk', system-ui, sans-serif";
    const tw = ctx.measureText(f.text).width;
    const bw = tw + 18;
    const bh = 25;
    const bx = Math.max(8, Math.min(CANVAS_W - bw - 8, f.x - bw / 2));
    const by = Math.max(8, py - bh / 2);

    ctx.fillStyle = f.kind === "hit" ? "#181715" : "#E3472B";
    ctx.strokeStyle = "#FAF7EF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 999);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(f.text, bx + bw / 2, by + bh / 2 + 0.5);
    ctx.restore();
  }

  // 4. Celebratory Confetti
  if (state.confetti.length > 0) {
    const dt = 0.016;
    for (let i = state.confetti.length - 1; i >= 0; i--) {
      const p = state.confetti[i];
      if (now - p.born > 2200) {
        state.confetti.splice(i, 1);
        continue;
      }
      if (side === "left") {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 380 * dt;
        p.rot += p.vrot * dt;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      ctx.restore();
    }
  }
}

function renderBoards(now) {
  ctxLeft.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctxRight.setTransform(DPR, 0, 0, DPR, 0, 0);

  ctxLeft.clearRect(0, 0, CANVAS_W, CANVAS_H);
  ctxRight.clearRect(0, 0, CANVAS_W, CANVAS_H);

  ctxLeft.drawImage(baseLeftCanvas, 0, 0, CANVAS_W, CANVAS_H);
  ctxRight.drawImage(baseRightCanvas, 0, 0, CANVAS_W, CANVAS_H);

  drawOverlays(ctxLeft, "left", now);
  drawOverlays(ctxRight, "right", now);
}

/* ---------- Main Animation & Timer Loop ---------- */
function tick(now) {
  if (state.mode === "play" && !state.shotMode) {
    const elapsed = (now - state.lastTickMs) / 1000;
    if (elapsed > 0 && elapsed < 1) {
      const prevSec = Math.ceil(state.timeLeft);
      state.timeLeft = Math.max(0, state.timeLeft - elapsed);
      const nextSec = Math.ceil(state.timeLeft);
      if (nextSec !== prevSec) {
        els.timerValue.textContent = formatTime(state.timeLeft);
        els.timerPill.classList.toggle("timer-low", state.timeLeft <= 20);
      }
      if (state.timeLeft <= 0) {
        openEndModal(false);
      }
    }
  }
  state.lastTickMs = now;
  renderBoards(now);
  requestAnimationFrame(tick);
}

/* ---------- Deterministic Screenshot States (?shot=...) ---------- */
function applyShotState(shot) {
  state.shotMode = shot;
  if (shot === "title") {
    loadScene(0, { startImmediately: false });
    state.timeLeft = 120;
    syncHud();
    return;
  }

  if (shot === "play") {
    loadScene(0, { startImmediately: true });
    const scene = currentScene();
    const preFound = [scene.differences[0], scene.differences[3]]; // Dapper Penguin & Soup Octopus
    preFound.forEach((d) => {
      state.foundIds.add(d.id);
      state.foundOrder.push(d.id);
      state.rings.push({ id: d.id, x: d.x, y: d.y, r: Math.min(d.r, 52), createdAt: 0 });
    });
    state.hits = 2;
    state.streak = 2;
    state.bestStreak = 2;
    state.score = 225;
    state.timeLeft = 106;
    showToast(preFound[1].quip, { sticky: true });
    syncHud();
    renderBoards(performance.now());
    return;
  }

  if (shot === "platform") {
    loadScene(1, { startImmediately: true }); // Quiet Library
    const scene = currentScene();
    const first = scene.differences[0]; // Shelf Rocket
    state.foundIds.add(first.id);
    state.foundOrder.push(first.id);
    state.rings.push({ id: first.id, x: first.x, y: first.y, r: Math.min(first.r, 50), createdAt: 0 });
    state.hits = 1;
    state.streak = 1;
    state.score = 100;
    state.timeLeft = 112;
    showToast(first.quip, { sticky: true });
    syncHud();
    renderBoards(performance.now());
    return;
  }

  if (shot === "complete") {
    loadScene(0, { startImmediately: true });
    const scene = currentScene();
    scene.differences.forEach((d) => {
      state.foundIds.add(d.id);
      state.foundOrder.push(d.id);
      state.rings.push({ id: d.id, x: d.x, y: d.y, r: Math.min(d.r, 50), createdAt: 0 });
    });
    state.hits = 8;
    state.misses = 1;
    state.streak = 6;
    state.bestStreak = 6;
    state.score = 1425;
    state.timeLeft = 74;
    openEndModal(true);
    renderBoards(performance.now());
  }
}

/* ---------- Event Wiring ---------- */
els.canvasLeft.addEventListener("pointerdown", (e) => handleBoardClick("left", els.canvasLeft, e));
els.canvasRight.addEventListener("pointerdown", (e) => handleBoardClick("right", els.canvasRight, e));

els.btnStart.addEventListener("click", () => {
  sound.playClick();
  state.mode = "play";
  state.lastTickMs = performance.now();
  syncHud();
});

els.btnHint.addEventListener("click", () => triggerHint());

els.btnSound.addEventListener("click", () => {
  const muted = sound.toggleMute();
  els.btnSound.setAttribute("aria-pressed", String(muted));
  els.iconSoundOn.hidden = muted;
  els.iconSoundOff.hidden = !muted;
  if (!muted) sound.playClick();
});

els.btnReset.addEventListener("click", () => {
  sound.playClick();
  state.shotMode = null;
  loadScene(state.sceneIndex, { startImmediately: true });
});

els.btnNextScene.addEventListener("click", () => {
  sound.playClick();
  state.shotMode = null;
  loadScene(state.sceneIndex + 1, { startImmediately: true });
});

els.btnReplayScene.addEventListener("click", () => {
  sound.playClick();
  state.shotMode = null;
  loadScene(state.sceneIndex, { startImmediately: true });
});

window.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.toLowerCase();

  if (key === "h") {
    e.preventDefault();
    triggerHint();
  } else if (key === "m") {
    e.preventDefault();
    els.btnSound.click();
  } else if (key === "r") {
    e.preventDefault();
    els.btnReset.click();
  } else if (key >= "1" && key <= String(SCENES.length)) {
    e.preventDefault();
    sound.playClick();
    state.shotMode = null;
    loadScene(Number(key) - 1, { startImmediately: true });
  } else if (key === "enter" || key === " ") {
    if (state.mode === "title") {
      e.preventDefault();
      els.btnStart.click();
    } else if (state.mode === "complete" || state.mode === "timeout") {
      e.preventDefault();
      els.btnNextScene.click();
    }
  }
});

/* ---------- Boot ---------- */
const params = new URLSearchParams(window.location.search);
const shotParam = params.get("shot");
if (shotParam && ["title", "play", "platform", "complete"].includes(shotParam)) {
  applyShotState(shotParam);
} else {
  loadScene(0, { startImmediately: false });
}

requestAnimationFrame(tick);
