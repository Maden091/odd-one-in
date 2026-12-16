import { WORLDS } from './scenes.js';
import { SoundEngine } from './audio.js';

const LOGICAL_W = 600;
const LOGICAL_H = 620;
const WORLD_TIME_LIMIT = 120;
const MISS_PENALTY_SEC = 5;
const STREAK_WINDOW_SEC = 12;
const MAX_HINTS = 3;

const sound = new SoundEngine();

const dom = {
  body: document.body,
  canvasLeft: document.getElementById('canvasLeft'),
  canvasRight: document.getElementById('canvasRight'),
  fxCanvas: document.getElementById('fxCanvas'),
  panelsGrid: document.getElementById('panelsGrid'),
  sceneWipe: document.getElementById('sceneWipe'),
  coverOverlay: document.getElementById('coverOverlay'),
  pauseOverlay: document.getElementById('pauseOverlay'),
  timeUpOverlay: document.getElementById('timeUpOverlay'),
  completeOverlay: document.getElementById('completeOverlay'),
  brandBtn: document.getElementById('brandBtn'),
  playNowBtn: document.getElementById('playNowBtn'),
  worldTabs: Array.from(document.querySelectorAll('.world-tab')),
  foundValue: document.getElementById('foundValue'),
  streakPill: document.getElementById('streakPill'),
  streakValue: document.getElementById('streakValue'),
  scoreValue: document.getElementById('scoreValue'),
  timerBox: document.getElementById('timerBox'),
  timerValue: document.getElementById('timerValue'),
  timerFill: document.getElementById('timerFill'),
  hintBtn: document.getElementById('hintBtn'),
  hintCount: document.getElementById('hintCount'),
  pauseBtn: document.getElementById('pauseBtn'),
  muteBtn: document.getElementById('muteBtn'),
  soundOnIcon: document.getElementById('soundOnIcon'),
  soundOffIcon: document.getElementById('soundOffIcon'),
  restartBtn: document.getElementById('restartBtn'),
  resumeBtn: document.getElementById('resumeBtn'),
  pauseRestartBtn: document.getElementById('pauseRestartBtn'),
  pauseWorldTitle: document.getElementById('pauseWorldTitle'),
  timeUpWorldTitle: document.getElementById('timeUpWorldTitle'),
  timeUpSummary: document.getElementById('timeUpSummary'),
  retryWorldBtn: document.getElementById('retryWorldBtn'),
  skipWorldBtn: document.getElementById('skipWorldBtn'),
  completeWorldTitle: document.getElementById('completeWorldTitle'),
  starsRow: document.getElementById('starsRow'),
  completeScore: document.getElementById('completeScore'),
  completeTime: document.getElementById('completeTime'),
  completeAccuracy: document.getElementById('completeAccuracy'),
  completeStreak: document.getElementById('completeStreak'),
  completeTotalScore: document.getElementById('completeTotalScore'),
  caseEvidenceList: document.getElementById('caseEvidenceList'),
  nextWorldBtn: document.getElementById('nextWorldBtn'),
  replayWorldBtn: document.getElementById('replayWorldBtn'),
  pipRow: document.getElementById('pipRow'),
  feedText: document.getElementById('feedText'),
};

const ctxLeft = dom.canvasLeft.getContext('2d');
const ctxRight = dom.canvasRight.getContext('2d');
const ctxFx = dom.fxCanvas.getContext('2d');

const state = {
  mode: 'cover', // 'cover' | 'playing' | 'paused' | 'complete' | 'timeup'
  worldIndex: 0,
  clearedWorlds: new Set(),
  foundIds: new Set(),
  foundOrder: [],
  foundMeta: new Map(), // id -> { foundAt }
  worldScore: 0,
  totalScore: 0,
  streak: 1,
  bestStreak: 1,
  lastFindElapsed: -999,
  clicks: 0,
  hits: 0,
  hintsLeft: MAX_HINTS,
  activeHint: null, // { id, x, y, r, until }
  timeLeft: WORLD_TIME_LIMIT,
  elapsed: 0,
  penaltyFlashUntil: 0,
  cursor: { x: 300, y: 310, active: false },
  keysHeld: new Set(),
  callouts: [], // { x, y, text, born, duration, accent }
  misses: [],   // { x, y, born, duration }
  sparks: [],   // { x, y, vx, vy, color, size, born, life }
  confetti: [], // { x, y, vx, vy, rot, vrot, w, h, color, life }
};

function currentWorld() {
  return WORLDS[state.worldIndex];
}

function formatTime(sec) {
  const clamped = Math.max(0, Math.ceil(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function setFeed(text, tone = '') {
  dom.feedText.textContent = text;
  dom.feedText.classList.remove('is-callout', 'is-miss');
  if (tone === 'callout') dom.feedText.classList.add('is-callout');
  if (tone === 'miss') dom.feedText.classList.add('is-miss');
}

function triggerSceneWipe() {
  dom.sceneWipe.classList.add('is-flashing');
  window.setTimeout(() => {
    dom.sceneWipe.classList.remove('is-flashing');
  }, 150);
}

function triggerShake() {
  dom.panelsGrid.classList.remove('is-shaking');
  void dom.panelsGrid.offsetWidth;
  dom.panelsGrid.classList.add('is-shaking');
}

function buildPips() {
  const world = currentWorld();
  dom.pipRow.innerHTML = '';
  world.diffs.forEach((d, idx) => {
    const pip = document.createElement('span');
    pip.className = 'pip';
    if (state.foundIds.has(d.id)) {
      pip.classList.add('is-found');
      pip.textContent = '✓';
    } else {
      pip.textContent = String(idx + 1);
    }
    dom.pipRow.appendChild(pip);
  });
}

function updateHud() {
  const world = currentWorld();
  dom.foundValue.textContent = `${state.foundIds.size}/${world.diffs.length}`;
  dom.scoreValue.textContent = String(state.totalScore);
  dom.streakValue.textContent = `x${state.streak}`;
  dom.streakPill.classList.toggle('is-hot', state.streak === 2);
  dom.streakPill.classList.toggle('is-max', state.streak >= 3);

  dom.timerValue.textContent = formatTime(state.timeLeft);
  const ratio = Math.max(0, Math.min(1, state.timeLeft / WORLD_TIME_LIMIT));
  dom.timerFill.style.width = `${(ratio * 100).toFixed(1)}%`;
  dom.timerFill.classList.toggle('is-warn', state.timeLeft <= 45 && state.timeLeft > 20);
  dom.timerFill.classList.toggle('is-danger', state.timeLeft <= 20);
  dom.timerBox.classList.toggle('is-penalty', state.elapsed < state.penaltyFlashUntil);

  dom.hintCount.textContent = String(state.hintsLeft);
  dom.hintBtn.disabled = state.hintsLeft <= 0 || state.mode !== 'playing';

  dom.worldTabs.forEach((btn, idx) => {
    btn.classList.toggle('is-active', idx === state.worldIndex);
    btn.classList.toggle('is-cleared', state.clearedWorlds.has(idx));
  });

  buildPips();
}

function syncOverlays() {
  const isCover = state.mode === 'cover';
  dom.body.classList.toggle('is-cover', isCover);
  dom.coverOverlay.classList.toggle('is-hidden', !isCover);
  dom.pauseOverlay.classList.toggle('is-hidden', state.mode !== 'paused');
  dom.timeUpOverlay.classList.toggle('is-hidden', state.mode !== 'timeup');
  dom.completeOverlay.classList.toggle('is-hidden', state.mode !== 'complete');
}

function resetWorld(index, startPlaying = true, withWipe = true) {
  state.worldIndex = (index + WORLDS.length) % WORLDS.length;
  state.foundIds.clear();
  state.foundOrder = [];
  state.foundMeta.clear();
  state.worldScore = 0;
  state.streak = 1;
  state.bestStreak = 1;
  state.lastFindElapsed = -999;
  state.clicks = 0;
  state.hits = 0;
  state.hintsLeft = MAX_HINTS;
  state.activeHint = null;
  state.timeLeft = WORLD_TIME_LIMIT;
  state.penaltyFlashUntil = 0;
  state.callouts = [];
  state.misses = [];
  state.sparks = [];
  state.confetti = [];
  state.mode = startPlaying ? 'playing' : 'cover';

  if (withWipe) triggerSceneWipe();
  syncOverlays();
  updateHud();
  resizeCanvases();
  setFeed(`${currentWorld().name}: Spot all 8 comical oddities`);
}

function spawnSparks(x, y) {
  const palette = ['#FFD426', '#FF4D6D', '#00E5FF', '#38D958', '#FFFDF5'];
  for (let i = 0; i < 16; i++) {
    const ang = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.25;
    const speed = 70 + Math.random() * 140;
    state.sparks.push({
      x,
      y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed - 30,
      color: palette[i % palette.length],
      size: 4 + Math.random() * 4,
      born: state.elapsed,
      life: 0.55 + Math.random() * 0.25,
    });
  }
}

function spawnConfettiBurst() {
  const rect = dom.fxCanvas.getBoundingClientRect();
  const w = rect.width || 1280;
  const h = rect.height || 760;
  const colors = ['#FFD426', '#E63946', '#00D2FF', '#38D958', '#FF5CA8', '#FFFDF5'];
  state.confetti = [];
  for (let i = 0; i < 140; i++) {
    const band = i % 3;
    const startX =
      band === 0 ? w * (0.06 + Math.random() * 0.2) :
      band === 1 ? w * (0.74 + Math.random() * 0.2) :
      w * (0.28 + Math.random() * 0.44);
    state.confetti.push({
      x: startX,
      y: h * (0.08 + Math.random() * 0.22),
      vx: (Math.random() - 0.5) * 320,
      vy: -220 - Math.random() * 260,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 11,
      w: 10 + Math.random() * 7,
      h: 6 + Math.random() * 5,
      color: colors[i % colors.length],
      life: 3.0 + Math.random() * 1.4,
    });
  }
}

function handleWorldComplete() {
  state.mode = 'complete';
  state.callouts = [];
  state.activeHint = null;
  state.clearedWorlds.add(state.worldIndex);
  const timeBonus = Math.round(state.timeLeft) * 10;
  state.worldScore += timeBonus;
  state.totalScore += timeBonus;

  const accuracy = state.clicks > 0 ? Math.round((state.hits / state.clicks) * 100) : 100;
  let stars = 1;
  if (state.timeLeft >= 45 && accuracy >= 75) stars = 3;
  else if (state.timeLeft >= 20 || accuracy >= 60) stars = 2;

  const world = currentWorld();
  dom.completeWorldTitle.textContent = world.name;
  dom.completeScore.textContent = String(state.worldScore);
  dom.completeTime.textContent = formatTime(state.timeLeft);
  dom.completeAccuracy.textContent = `${accuracy}%`;
  dom.completeStreak.textContent = `x${state.bestStreak}`;
  dom.completeTotalScore.textContent = `Total: ${state.totalScore}`;

  const starEls = Array.from(dom.starsRow.querySelectorAll('.star-svg'));
  starEls.forEach((el, idx) => {
    el.classList.toggle('is-lit', idx < stars);
  });

  dom.caseEvidenceList.innerHTML = '';
  const orderedDiffs = state.foundOrder.length === world.diffs.length
    ? state.foundOrder
    : world.diffs;
  orderedDiffs.forEach((diff) => {
    const li = document.createElement('li');
    li.className = 'case-evidence-item';
    const check = document.createElement('span');
    check.className = 'evidence-check';
    check.textContent = '✓';
    const label = document.createElement('span');
    label.textContent = diff.note;
    li.append(check, label);
    dom.caseEvidenceList.appendChild(li);
  });

  const isLastWorld = state.worldIndex === WORLDS.length - 1;
  dom.nextWorldBtn.textContent = isLastWorld ? 'Play World 1' : 'Next World';

  spawnConfettiBurst();
  sound.playWorldComplete();
  syncOverlays();
  updateHud();
  setFeed(`${world.name} cleared! +${timeBonus} time bonus`, 'callout');
}

function handleTimeUp() {
  state.mode = 'timeup';
  const world = currentWorld();
  dom.timeUpWorldTitle.textContent = world.name;
  dom.timeUpSummary.textContent = `You spotted ${state.foundIds.size} of ${world.diffs.length} oddities before the bell.`;
  sound.playTimeUp();
  syncOverlays();
  updateHud();
}

function inspectPoint(x, y) {
  if (state.mode !== 'playing') return;
  const world = currentWorld();
  state.clicks += 1;

  // Check if player clicked an already-found oddity (no penalty)
  for (const diff of world.diffs) {
    if (state.foundIds.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r) {
      state.clicks -= 1;
      setFeed(`Already stamped: ${diff.label}`, 'callout');
      return;
    }
  }

  let matched = null;
  let bestDist = Infinity;
  for (const diff of world.diffs) {
    if (state.foundIds.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      bestDist = dist;
      matched = diff;
    }
  }

  if (matched) {
    state.hits += 1;
    state.foundIds.add(matched.id);
    state.foundOrder.push(matched);
    state.foundMeta.set(matched.id, { foundAt: state.elapsed });

    if (state.elapsed - state.lastFindElapsed <= STREAK_WINDOW_SEC) {
      state.streak = Math.min(3, state.streak + 1);
    } else {
      state.streak = 1;
    }
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.lastFindElapsed = state.elapsed;

    const gained = 100 * state.streak;
    state.worldScore += gained;
    state.totalScore += gained;

    if (state.activeHint && state.activeHint.id === matched.id) {
      state.activeHint = null;
    }

    state.callouts.push({
      x: matched.x,
      y: matched.y,
      text: `${matched.label} +${gained}`,
      born: state.elapsed,
      duration: 2.8,
      accent: state.streak >= 2 ? '#FFD426' : '#FFFDF5',
    });
    if (state.callouts.length > 2) {
      state.callouts = state.callouts.slice(-2);
    }

    spawnSparks(matched.x, matched.y);
    sound.playPopFound(state.streak);
    setFeed(`${matched.label} (+${gained} pts${state.streak > 1 ? ` · Streak x${state.streak}` : ''})`, 'callout');
    updateHud();

    if (state.foundIds.size === world.diffs.length) {
      window.setTimeout(() => {
        if (state.mode === 'playing' && state.foundIds.size === currentWorld().diffs.length) {
          handleWorldComplete();
        }
      }, 420);
    }
  } else {
    state.streak = 1;
    state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SEC);
    state.penaltyFlashUntil = state.elapsed + 0.55;
    state.misses.push({ x, y, born: state.elapsed, duration: 0.75 });
    triggerShake();
    sound.playMiss();
    setFeed(`Nothing odd there! -${MISS_PENALTY_SEC}s penalty`, 'miss');
    updateHud();
    if (state.timeLeft <= 0) {
      handleTimeUp();
    }
  }
}

function triggerHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const world = currentWorld();
  const remaining = world.diffs.filter((d) => !state.foundIds.has(d.id));
  if (remaining.length === 0) return;
  const target = remaining[0];
  state.hintsLeft -= 1;
  state.activeHint = {
    id: target.id,
    x: target.x,
    y: target.y,
    r: target.r,
    until: state.elapsed + 5.0,
  };
  sound.playHint();
  setFeed('Hint radar locked onto an unfound oddity!', 'callout');
  updateHud();
}

function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused';
    dom.pauseWorldTitle.textContent = currentWorld().name;
    sound.playClick();
    syncOverlays();
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    sound.playClick();
    syncOverlays();
  }
}

function toggleMute() {
  const muted = sound.toggleMute();
  dom.soundOnIcon.classList.toggle('is-hidden', muted);
  dom.soundOffIcon.classList.toggle('is-hidden', !muted);
  if (!muted) sound.playClick();
}

// Canvas coordinate mapping
function pointerToScene(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
    y: ((clientY - rect.top) / rect.height) * LOGICAL_H,
  };
}

function bindPanelCanvas(canvas) {
  canvas.addEventListener('pointermove', (e) => {
    const pt = pointerToScene(canvas, e.clientX, e.clientY);
    state.cursor.x = pt.x;
    state.cursor.y = pt.y;
    state.cursor.active = true;
  });

  canvas.addEventListener('pointerleave', () => {
    state.cursor.active = false;
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (state.mode === 'cover') return;
    const pt = pointerToScene(canvas, e.clientX, e.clientY);
    state.cursor.x = pt.x;
    state.cursor.y = pt.y;
    state.cursor.active = true;
    inspectPoint(pt.x, pt.y);
  });
}

bindPanelCanvas(dom.canvasLeft);
bindPanelCanvas(dom.canvasRight);

// UI Button Bindings
dom.playNowBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld(0, true, true);
});

dom.brandBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld(0, false, false);
});

dom.worldTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.world);
    sound.playClick();
    resetWorld(idx, true, true);
  });
});

dom.hintBtn.addEventListener('click', triggerHint);
dom.pauseBtn.addEventListener('click', togglePause);
dom.resumeBtn.addEventListener('click', togglePause);
dom.muteBtn.addEventListener('click', toggleMute);

dom.restartBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld(state.worldIndex, true, true);
});

dom.pauseRestartBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld(state.worldIndex, true, true);
});

dom.retryWorldBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld(state.worldIndex, true, true);
});

dom.skipWorldBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld((state.worldIndex + 1) % WORLDS.length, true, true);
});

dom.nextWorldBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld((state.worldIndex + 1) % WORLDS.length, true, true);
});

dom.replayWorldBtn.addEventListener('click', () => {
  sound.playClick();
  resetWorld(state.worldIndex, true, true);
});

// Full Keyboard Controls
window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
    e.preventDefault();
  }

  if (state.mode === 'cover') {
    if (key === 'enter' || key === ' ') {
      sound.playClick();
      resetWorld(0, true, true);
    }
    return;
  }

  if (key === 'p' || key === 'escape') {
    togglePause();
    return;
  }
  if (key === 'm') {
    toggleMute();
    return;
  }
  if (key === 'r') {
    sound.playClick();
    resetWorld(state.worldIndex, true, true);
    return;
  }
  if (key === 'h') {
    triggerHint();
    return;
  }
  if (key >= '1' && key <= '4') {
    sound.playClick();
    resetWorld(Number(key) - 1, true, true);
    return;
  }
  if (state.mode === 'complete' && (key === 'n' || key === 'enter' || key === ' ')) {
    sound.playClick();
    resetWorld((state.worldIndex + 1) % WORLDS.length, true, true);
    return;
  }
  if (state.mode === 'timeup' && (key === 'enter' || key === ' ')) {
    sound.playClick();
    resetWorld(state.worldIndex, true, true);
    return;
  }

  if (state.mode === 'playing') {
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
      state.keysHeld.add(key);
      state.cursor.active = true;
    } else if (key === ' ' || key === 'enter') {
      state.cursor.active = true;
      inspectPoint(state.cursor.x, state.cursor.y);
    }
  }
});

window.addEventListener('keyup', (e) => {
  state.keysHeld.delete(e.key.toLowerCase());
});

// HiDPI Canvas Sizing
function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  for (const canvas of [dom.canvasLeft, dom.canvasRight]) {
    canvas.width = Math.round(LOGICAL_W * dpr);
    canvas.height = Math.round(LOGICAL_H * dpr);
  }
  const fxRect = dom.fxCanvas.getBoundingClientRect();
  dom.fxCanvas.width = Math.max(1, Math.round((fxRect.width || 1280) * dpr));
  dom.fxCanvas.height = Math.max(1, Math.round((fxRect.height || 760) * dpr));
}

window.addEventListener('resize', resizeCanvases);

// Overlay rendering onto both panels (rings, checkmarks, callouts, hint radar, misses, crosshair)
function drawPanelOverlays(ctx, isRightPanel) {
  const world = currentWorld();
  const now = state.elapsed;

  // 1. Stamped Found Oddity Rings + Checkmarks
  for (const diff of world.diffs) {
    if (!state.foundIds.has(diff.id)) continue;
    const meta = state.foundMeta.get(diff.id);
    const age = meta ? Math.max(0, now - meta.foundAt) : 1;
    const popScale = age < 0.24 ? 0.65 + 0.45 * Math.sin((age / 0.24) * Math.PI * 0.72) : 1;
    const radius = Math.max(30, diff.r * 0.86) * popScale;

    ctx.save();
    // Outer ink outline + vivid emerald/gold stamp ring
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 9;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#24E06B';
    ctx.lineWidth = 4.5;
    ctx.stroke();

    // Checkmark badge tucked at top-right of ring
    const bx = diff.x + radius * 0.72;
    const by = diff.y - radius * 0.72;
    ctx.beginPath();
    ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD426';
    ctx.fill();
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bx - 5.5, by);
    ctx.lineTo(bx - 1.5, by + 4.5);
    ctx.lineTo(bx + 6, by - 4.5);
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // 2. Active Hint Radar Pulse
  if (state.activeHint && now < state.activeHint.until) {
    const h = state.activeHint;
    const pulse = (now * 2.2) % 1;
    ctx.save();
    // Expanding radar ring
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * (0.75 + pulse * 0.65), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 212, 38, ${(1 - pulse) * 0.95})`;
    ctx.lineWidth = 5;
    ctx.stroke();

    // Dashed bright target ring
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * 0.96, 0, Math.PI * 2);
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = '#FFD426';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Crisp "HINT" tag clamped neatly inside canvas
    const tagW = 68;
    const tagH = 24;
    const tx = Math.max(12, Math.min(LOGICAL_W - tagW - 12, h.x - tagW / 2));
    const ty = h.y - h.r - 30 > 12 ? h.y - h.r - 30 : h.y + h.r + 8;
    ctx.fillStyle = '#FFD426';
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(tx, ty, tagW, tagH, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#161822';
    ctx.font = '900 12px "Arial Black", "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HINT!', tx + tagW / 2, ty + tagH / 2 + 0.5);
    ctx.restore();
  }

  // 3. Discovery Sparks
  for (const s of state.sparks) {
    const age = now - s.born;
    if (age < 0 || age > s.life) continue;
    const alpha = 1 - age / s.life;
    const px = s.x + s.vx * age;
    const py = s.y + s.vy * age + 180 * age * age;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(px, py, s.size * (0.6 + 0.4 * alpha), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 4. Miss Pings (Red X -5s)
  for (const m of state.misses) {
    const age = now - m.born;
    if (age < 0 || age > m.duration) continue;
    const alpha = 1 - age / m.duration;
    const rise = age * 26;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 12, m.y - 12); ctx.lineTo(m.x + 12, m.y + 12);
    ctx.moveTo(m.x + 12, m.y - 12); ctx.lineTo(m.x - 12, m.y + 12);
    ctx.stroke();
    ctx.strokeStyle = '#FF384C';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.font = '900 15px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#161822';
    ctx.strokeText('-5s', m.x, m.y - 20 - rise);
    ctx.fillStyle = '#FF4D5E';
    ctx.fillText('-5s', m.x, m.y - 20 - rise);
    ctx.restore();
  }

  // 5. Comic Callout Bubbles (shown on right/suspect panel for readability)
  if (isRightPanel) {
    for (const c of state.callouts) {
      const age = now - c.born;
      if (age < 0 || age > c.duration) continue;
      const alpha = age > c.duration - 0.5 ? (c.duration - age) / 0.5 : 1;
      const rise = Math.min(14, age * 18);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.font = '800 13px "Trebuchet MS", "Segoe UI", sans-serif';
      const tw = ctx.measureText(c.text).width;
      const bw = tw + 24;
      const bh = 30;
      const bx = Math.max(12, Math.min(LOGICAL_W - bw - 12, c.x - bw / 2));
      const by = c.y - 68 - rise >= 46 ? c.y - 68 - rise : Math.min(LOGICAL_H - bh - 14, c.y + 54);

      ctx.fillStyle = '#161822';
      ctx.beginPath();
      ctx.roundRect(bx + 3, by + 3, bw, bh, 8);
      ctx.fill();

      ctx.fillStyle = c.accent;
      ctx.strokeStyle = '#161822';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#161822';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.text, bx + bw / 2, by + bh / 2 + 0.5);
      ctx.restore();
    }
  }

  // 6. Synchronized Twin-Loupe Mirror Crosshair (when playing & cursor active)
  if (state.mode === 'playing' && state.cursor.active) {
    const { x, y } = state.cursor;
    ctx.save();
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#FFD426';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshair ticks
    const ticks = [
      [x - 28, y, x - 14, y],
      [x + 14, y, x + 28, y],
      [x, y - 28, x, y - 14],
      [x, y + 14, x, y + 28],
    ];
    ctx.strokeStyle = '#161822';
    ctx.lineWidth = 4;
    for (const [x1, y1, x2, y2] of ticks) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.strokeStyle = '#FFFDF5';
    ctx.lineWidth = 2;
    for (const [x1, y1, x2, y2] of ticks) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }

    // Center dot
    ctx.fillStyle = '#E63946';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawConfetti(dt) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ctxFx.save();
  ctxFx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = dom.fxCanvas.width / dpr;
  const h = dom.fxCanvas.height / dpr;
  ctxFx.clearRect(0, 0, w, h);

  if (state.confetti.length > 0) {
    for (const p of state.confetti) {
      p.life -= dt;
      if (p.life <= 0) continue;
      p.vy += 420 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      ctxFx.save();
      ctxFx.translate(p.x, p.y);
      ctxFx.rotate(p.rot);
      ctxFx.globalAlpha = Math.min(1, p.life);
      ctxFx.fillStyle = p.color;
      ctxFx.strokeStyle = '#161822';
      ctxFx.lineWidth = 1.4;
      ctxFx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctxFx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctxFx.restore();
    }
    state.confetti = state.confetti.filter((p) => p.life > 0);
  }
  ctxFx.restore();
}

let lastTimestamp = performance.now();

function tick(nowMs) {
  const dt = Math.min(0.05, (nowMs - lastTimestamp) / 1000);
  lastTimestamp = nowMs;
  state.elapsed += dt;

  // Keyboard smooth cursor movement
  if (state.mode === 'playing' && state.keysHeld.size > 0) {
    const speed = 340 * dt;
    if (state.keysHeld.has('arrowleft') || state.keysHeld.has('a')) state.cursor.x -= speed;
    if (state.keysHeld.has('arrowright') || state.keysHeld.has('d')) state.cursor.x += speed;
    if (state.keysHeld.has('arrowup') || state.keysHeld.has('w')) state.cursor.y -= speed;
    if (state.keysHeld.has('arrowdown') || state.keysHeld.has('s')) state.cursor.y += speed;
    state.cursor.x = Math.max(12, Math.min(LOGICAL_W - 12, state.cursor.x));
    state.cursor.y = Math.max(12, Math.min(LOGICAL_H - 12, state.cursor.y));
  }

  // Countdown timer
  if (state.mode === 'playing') {
    const prevSec = Math.ceil(state.timeLeft);
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (Math.ceil(state.timeLeft) !== prevSec || state.elapsed < state.penaltyFlashUntil + 0.1) {
      updateHud();
    }
    if (state.timeLeft <= 0) {
      handleTimeUp();
    }
  }

  // Expire temporary effects
  if (state.activeHint && state.elapsed >= state.activeHint.until) {
    state.activeHint = null;
  }
  state.callouts = state.callouts.filter((c) => state.elapsed - c.born <= c.duration);
  state.misses = state.misses.filter((m) => state.elapsed - m.born <= m.duration);
  state.sparks = state.sparks.filter((s) => state.elapsed - s.born <= s.life);

  // Render twin scenes
  const world = currentWorld();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  ctxLeft.save();
  ctxLeft.setTransform(dpr, 0, 0, dpr, 0, 0);
  world.draw(ctxLeft, 0, state.elapsed);
  drawPanelOverlays(ctxLeft, false);
  ctxLeft.restore();

  ctxRight.save();
  ctxRight.setTransform(dpr, 0, 0, dpr, 0, 0);
  world.draw(ctxRight, 1, state.elapsed);
  drawPanelOverlays(ctxRight, true);
  ctxRight.restore();

  drawConfetti(dt);

  requestAnimationFrame(tick);
}

// Initial boot into Live-Gameplay Cover
resizeCanvases();
syncOverlays();
updateHud();
requestAnimationFrame(tick);
