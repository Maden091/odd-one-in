import { PANEL_W, PANEL_H, INK, SCENES } from './scenes.js';
import { SoundBank } from './audio.js';

const SCENE_TIME = 120;
const MAX_HINTS = 3;
const MAX_STREAK = 6;
const STREAK_WINDOW = 12;
const MISS_PENALTY = 5;

const dom = {
  sceneTitle: document.getElementById('scene-title'),
  progressDots: document.getElementById('progress-dots'),
  progressCount: document.getElementById('progress-count'),
  timerBlock: document.getElementById('timer-block'),
  timerText: document.getElementById('timer-text'),
  timerFill: document.getElementById('timer-fill'),
  scoreText: document.getElementById('score-text'),
  streakChip: document.getElementById('streak-chip'),
  streakText: document.getElementById('streak-text'),
  btnHint: document.getElementById('btn-hint'),
  hintCount: document.getElementById('hint-count'),
  frameLeft: document.getElementById('frame-left'),
  frameRight: document.getElementById('frame-right'),
  canvasLeft: document.getElementById('canvas-left'),
  canvasRight: document.getElementById('canvas-right'),
  calloutBanner: document.getElementById('callout-banner'),
  calloutType: document.getElementById('callout-type'),
  calloutText: document.getElementById('callout-text'),
  calloutPoints: document.getElementById('callout-points'),
  titleOverlay: document.getElementById('title-overlay'),
  coverSub: document.getElementById('cover-sub'),
  btnPlay: document.getElementById('btn-play'),
  pauseOverlay: document.getElementById('pause-overlay'),
  btnResume: document.getElementById('btn-resume'),
  btnPauseRestart: document.getElementById('btn-pause-restart'),
  completeOverlay: document.getElementById('complete-overlay'),
  completeKicker: document.getElementById('complete-kicker'),
  completeHeading: document.getElementById('complete-heading'),
  completeStars: document.getElementById('complete-stars'),
  statScore: document.getElementById('stat-score'),
  statTime: document.getElementById('stat-time'),
  statAccuracy: document.getElementById('stat-accuracy'),
  statStreak: document.getElementById('stat-streak'),
  completeList: document.getElementById('complete-list'),
  btnNextScene: document.getElementById('btn-next-scene'),
  btnReplayScene: document.getElementById('btn-replay-scene'),
  sceneTabs: Array.from(document.querySelectorAll('.scene-tab')),
  statusNote: document.getElementById('status-note'),
  accuracyText: document.getElementById('accuracy-text'),
  btnPause: document.getElementById('btn-pause'),
  btnRestart: document.getElementById('btn-restart'),
  btnMute: document.getElementById('btn-mute'),
  muteIconOn: document.getElementById('mute-icon-on'),
  muteIconOff: document.getElementById('mute-icon-off'),
  muteLabel: document.getElementById('mute-label'),
};

const ctxLeft = dom.canvasLeft.getContext('2d');
const ctxRight = dom.canvasRight.getContext('2d');
const sound = new SoundBank();

const state = {
  mode: 'title', // 'title' | 'playing' | 'paused' | 'complete'
  sceneIndex: 0,
  found: new Set(),
  foundOrder: [],
  foundAnim: new Map(), // id -> timestamp found
  timeLeft: SCENE_TIME,
  score: 0,
  streak: 1,
  bestStreak: 1,
  streakTimer: 0,
  hintsLeft: MAX_HINTS,
  activeHint: null, // { id, until }
  clicks: 0,
  hits: 0,
  misses: [], // { x, y, born }
  particles: [], // { x, y, vx, vy, color, size, life, maxLife }
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false, activePanel: null },
  keysHeld: new Set(),
  calloutUntil: 0,
  sceneBestFound: SCENES.map(() => 0),
  animTime: 1.15,
  frozenShot: null,
};

function currentScene() {
  return SCENES[state.sceneIndex];
}

function formatTime(sec) {
  const clamped = Math.max(0, Math.ceil(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function getAccuracy() {
  if (state.clicks === 0) return 100;
  return Math.round((state.hits / state.clicks) * 100);
}

function spawnBurst(x, y, accent) {
  const colors = ['#f5b700', '#14b8a6', accent || '#ff5a36', '#ffffff'];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + (i % 2) * 0.14;
    const speed = 75 + (i % 4) * 38;
    state.particles.push({
      x,
      y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      color: colors[i % colors.length],
      size: 4 + (i % 3) * 1.8,
      life: 0.55,
      maxLife: 0.55,
    });
  }
}

function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  [dom.canvasLeft, dom.canvasRight].forEach((canvas) => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width * dpr));
    const h = Math.max(320, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  });
}

function drawTargetRings(ctx, t) {
  const scene = currentScene();
  scene.differences.forEach((diff) => {
    if (!state.found.has(diff.id)) return;
    const born = state.foundAnim.get(diff.id) ?? 0;
    const age = Math.max(0, t - born);
    const pop = age < 0.25 ? 0.65 + 0.45 * Math.sin((age / 0.25) * (Math.PI * 0.68)) : 1;
    const radius = Math.max(34, diff.r * 0.86) * pop;

    ctx.save();
    // Outer ink ring for maximum contrast on any background
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Inner bright gold ring
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp check badge on upper-right rim
    const bx = diff.x + Math.cos(-0.68) * radius;
    const by = diff.y + Math.sin(-0.68) * radius;
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.2, by + 3.8);
    ctx.lineTo(bx + 5.2, by - 3.6);
    ctx.stroke();
    ctx.restore();
  });
}

function drawHintBeacon(ctx, t) {
  if (!state.activeHint || t > state.activeHint.until) return;
  const diff = currentScene().differences.find((d) => d.id === state.activeHint.id);
  if (!diff || state.found.has(diff.id)) return;
  const pulse = (t * 2.2) % 1;
  const r = diff.r * 0.6 + pulse * 36;
  ctx.save();
  ctx.strokeStyle = `rgba(250, 204, 21, ${1 - pulse * 0.85})`;
  ctx.lineWidth = 5;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#ff5a36';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, diff.r * 0.65, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawMisses(ctx, t) {
  state.misses.forEach((m) => {
    const age = t - m.born;
    if (age > 0.85) return;
    const alpha = Math.max(0, 1 - age / 0.85);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 14, m.y - 14);
    ctx.lineTo(m.x + 14, m.y + 14);
    ctx.moveTo(m.x + 14, m.y - 14);
    ctx.lineTo(m.x - 14, m.y + 14);
    ctx.stroke();

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.font = '700 16px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = INK;
    ctx.strokeText(`-${MISS_PENALTY}s`, m.x, m.y - 22 - age * 22);
    ctx.fillStyle = '#fecaca';
    ctx.fillText(`-${MISS_PENALTY}s`, m.x, m.y - 22 - age * 22);
    ctx.restore();
  });
}

function drawParticles(ctx) {
  state.particles.forEach((p) => {
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (0.5 + 0.5 * alpha), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
}

function drawMirrorCursor(ctx, isPrimary) {
  if (!state.cursor.visible || state.mode !== 'playing') return;
  const { x, y } = state.cursor;
  ctx.save();
  // Crisp drafting reticle ring (signature detail)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = isPrimary ? '#ffffff' : '#facc15';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.stroke();

  // Four coordinate tick marks
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
    ctx.lineTo(x + Math.cos(a) * 29, y + Math.sin(a) * 29);
    ctx.stroke();
  });
  ctx.strokeStyle = isPrimary ? '#ffffff' : '#facc15';
  ctx.lineWidth = 2;
  [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
    ctx.lineTo(x + Math.cos(a) * 29, y + Math.sin(a) * 29);
    ctx.stroke();
  });

  // Center pinpoint dot
  ctx.fillStyle = '#ff5a36';
  ctx.beginPath();
  ctx.arc(x, y, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function renderPanel(ctx, canvas, isOdd, t) {
  const sx = canvas.width / PANEL_W;
  const sy = canvas.height / PANEL_H;
  ctx.save();
  ctx.setTransform(sx, 0, 0, sy, 0, 0);
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);

  currentScene().draw(ctx, isOdd, t);
  drawTargetRings(ctx, t);
  drawHintBeacon(ctx, t);
  drawParticles(ctx);
  drawMisses(ctx, t);
  const isPrimary = (isOdd && state.cursor.activePanel === 'right') || (!isOdd && state.cursor.activePanel === 'left');
  drawMirrorCursor(ctx, isPrimary);
  ctx.restore();
}

function renderAll() {
  renderPanel(ctxLeft, dom.canvasLeft, false, state.animTime);
  renderPanel(ctxRight, dom.canvasRight, true, state.animTime);
}

function renderProgressDots() {
  const scene = currentScene();
  dom.progressDots.innerHTML = '';
  scene.differences.forEach((diff) => {
    const dot = document.createElement('span');
    dot.className = 'progress-dot' + (state.found.has(diff.id) ? ' is-found' : '');
    dot.title = state.found.has(diff.id) ? diff.label : 'Unfound difference';
    dom.progressDots.appendChild(dot);
  });
  dom.progressCount.textContent = `${state.found.size}/${scene.differences.length}`;
}

function updateSceneTabs() {
  dom.sceneTabs.forEach((btn, idx) => {
    const active = idx === state.sceneIndex;
    const best = Math.max(state.sceneBestFound[idx], active ? state.found.size : 0);
    btn.classList.toggle('is-active', active);
    btn.classList.toggle('is-cleared', best >= SCENES[idx].differences.length);
    btn.setAttribute('aria-selected', String(active));
    const progEl = btn.querySelector('[data-tab-prog]');
    if (progEl) {
      progEl.textContent = `${best}/${SCENES[idx].differences.length}`;
    }
  });
}

function updateHud() {
  const scene = currentScene();
  dom.sceneTitle.textContent = scene.name;
  dom.coverSub.textContent = scene.tagline;
  renderProgressDots();
  dom.timerText.textContent = formatTime(state.timeLeft);
  const ratio = Math.max(0, Math.min(1, state.timeLeft / SCENE_TIME));
  dom.timerFill.style.transform = `scaleX(${ratio})`;
  dom.timerBlock.classList.toggle('is-low', state.timeLeft <= 25);

  dom.scoreText.textContent = state.score.toLocaleString('en-US');
  dom.streakText.textContent = `x${state.streak}`;
  dom.streakChip.classList.toggle('is-hot', state.streak >= 2);
  dom.hintCount.textContent = String(state.hintsLeft);
  dom.btnHint.disabled = state.mode !== 'playing' || state.hintsLeft <= 0 || state.found.size >= scene.differences.length;
  dom.accuracyText.textContent = `Acc ${getAccuracy()}%`;
  updateSceneTabs();
}

function showCallout(kind, label, pointsText, duration = 3.2) {
  dom.calloutType.textContent = kind;
  dom.calloutText.textContent = label;
  dom.calloutPoints.textContent = pointsText;
  dom.calloutBanner.hidden = false;
  state.calloutUntil = state.animTime + duration;
}

function hideCallout() {
  dom.calloutBanner.hidden = true;
}

function renderStars(count) {
  dom.completeStars.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const filled = i < count;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'star-svg');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5-4.8-4.6 6.6-.9L12 2.5z');
    path.setAttribute('fill', filled ? '#f5b700' : '#1e293b');
    path.setAttribute('stroke', filled ? '#fef08a' : '#475569');
    path.setAttribute('stroke-width', '1.6');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    dom.completeStars.appendChild(svg);
  }
}

function openCompleteModal(cleared) {
  state.mode = 'complete';
  hideCallout();
  const scene = currentScene();
  const acc = getAccuracy();
  let stars = 0;
  if (cleared) {
    stars = state.timeLeft >= 60 && acc >= 85 ? 3 : state.timeLeft >= 25 ? 2 : 1;
  }
  dom.completeKicker.textContent = cleared ? `${scene.shortName} cleared` : 'Time expired';
  dom.completeHeading.textContent = cleared
    ? `All ${scene.differences.length} intruders busted`
    : `${state.found.size} of ${scene.differences.length} intruders busted`;
  renderStars(stars);

  dom.statScore.textContent = state.score.toLocaleString('en-US');
  dom.statTime.textContent = formatTime(state.timeLeft);
  dom.statAccuracy.textContent = `${acc}%`;
  dom.statStreak.textContent = `x${state.bestStreak}`;

  dom.completeList.innerHTML = '';
  scene.differences.forEach((diff) => {
    const isFound = state.found.has(diff.id);
    const li = document.createElement('li');
    li.className = 'intruder-item' + (isFound ? '' : ' is-missed');

    const dot = document.createElement('span');
    dot.className = 'intruder-dot';
    const text = document.createElement('span');
    text.textContent = diff.label;
    const kind = document.createElement('span');
    kind.className = 'intruder-kind';
    kind.textContent = diff.kind;

    li.append(dot, text, kind);
    dom.completeList.appendChild(li);
  });

  const nextIdx = (state.sceneIndex + 1) % SCENES.length;
  dom.btnNextScene.textContent = `Next: ${SCENES[nextIdx].shortName}`;
  dom.completeOverlay.hidden = false;
  dom.titleOverlay.hidden = true;
  dom.pauseOverlay.hidden = true;
  updateHud();
}

function loadScene(index, nextMode = 'playing') {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.mode = nextMode;
  state.found.clear();
  state.foundOrder = [];
  state.foundAnim.clear();
  state.timeLeft = SCENE_TIME;
  state.score = 0;
  state.streak = 1;
  state.bestStreak = 1;
  state.streakTimer = 0;
  state.hintsLeft = MAX_HINTS;
  state.activeHint = null;
  state.clicks = 0;
  state.hits = 0;
  state.misses = [];
  state.particles = [];
  state.calloutUntil = 0;

  dom.titleOverlay.hidden = nextMode !== 'title';
  dom.pauseOverlay.hidden = true;
  dom.completeOverlay.hidden = true;
  hideCallout();
  dom.statusNote.textContent = 'Click either panel or use arrows + Enter to bust intruders';
  updateHud();
  renderAll();
}

function triggerShake(panelName) {
  const frame = panelName === 'left' ? dom.frameLeft : dom.frameRight;
  frame.classList.remove('is-shaking');
  void frame.offsetWidth;
  frame.classList.add('is-shaking');
}

function attemptBust(x, y, panelName) {
  if (state.mode !== 'playing') return;
  const scene = currentScene();
  state.clicks += 1;

  // Check generous hit area on all unfound differences
  let matched = null;
  let bestDist = Infinity;
  for (const diff of scene.differences) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r + 12 && dist < bestDist) {
      bestDist = dist;
      matched = diff;
    }
  }

  if (matched) {
    state.hits += 1;
    state.found.add(matched.id);
    state.foundOrder.push(matched.id);
    state.foundAnim.set(matched.id, state.animTime);
    if (state.activeHint && state.activeHint.id === matched.id) {
      state.activeHint = null;
    }

    const earned = 150 * state.streak;
    state.score += earned;
    sound.playPop(state.streak);
    spawnBurst(matched.x, matched.y, scene.accent);

    showCallout(matched.kind, matched.label, `+${earned} (x${state.streak})`);
    dom.statusNote.textContent = `Busted: ${matched.label}`;

    state.streak = Math.min(MAX_STREAK, state.streak + 1);
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.streakTimer = STREAK_WINDOW;
    state.sceneBestFound[state.sceneIndex] = Math.max(state.sceneBestFound[state.sceneIndex], state.found.size);

    if (state.found.size >= scene.differences.length) {
      const timeBonus = Math.round(state.timeLeft * 5);
      state.score += timeBonus;
      sound.playFanfare();
      updateHud();
      window.setTimeout(() => {
        if (state.mode === 'playing' && state.found.size >= scene.differences.length) {
          openCompleteModal(true);
        }
      }, 420);
      return;
    }
  } else {
    state.streak = 1;
    state.streakTimer = 0;
    state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY);
    state.misses.push({ x, y, born: state.animTime });
    sound.playMiss();
    triggerShake(panelName);
    dom.statusNote.textContent = `Nothing unusual there (-${MISS_PENALTY}s penalty)`;

    if (state.timeLeft <= 0) {
      updateHud();
      openCompleteModal(false);
      return;
    }
  }
  updateHud();
}

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const remaining = currentScene().differences.filter((d) => !state.found.has(d.id));
  if (remaining.length === 0) return;
  state.hintsLeft -= 1;
  const target = remaining[0];
  state.activeHint = { id: target.id, until: state.animTime + 3.6 };
  sound.playHint();
  dom.statusNote.textContent = `Hint active: look for a ${target.kind.toLowerCase()} difference`;
  updateHud();
}

function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused';
    dom.pauseOverlay.hidden = false;
    updateHud();
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    dom.pauseOverlay.hidden = true;
    updateHud();
  }
}

function toggleMute() {
  const muted = sound.toggleMute();
  dom.muteIconOn.hidden = muted;
  dom.muteIconOff.hidden = !muted;
  dom.muteLabel.textContent = muted ? 'Muted' : 'Sound';
  dom.btnMute.setAttribute('aria-pressed', String(muted));
}

function clientToLogical(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * PANEL_W,
    y: ((clientY - rect.top) / rect.height) * PANEL_H,
  };
}

function attachPanelEvents(canvas, panelName) {
  canvas.addEventListener('pointermove', (e) => {
    const pt = clientToLogical(canvas, e.clientX, e.clientY);
    state.cursor.x = Math.max(0, Math.min(PANEL_W, pt.x));
    state.cursor.y = Math.max(0, Math.min(PANEL_H, pt.y));
    state.cursor.visible = true;
    state.cursor.activePanel = panelName;
  });

  canvas.addEventListener('pointerleave', () => {
    if (state.cursor.activePanel === panelName) {
      state.cursor.visible = false;
      state.cursor.activePanel = null;
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    sound.ensureContext();
    const pt = clientToLogical(canvas, e.clientX, e.clientY);
    state.cursor.x = pt.x;
    state.cursor.y = pt.y;
    state.cursor.visible = true;
    state.cursor.activePanel = panelName;
    attemptBust(pt.x, pt.y, panelName);
  });
}

attachPanelEvents(dom.canvasLeft, 'left');
attachPanelEvents(dom.canvasRight, 'right');

dom.btnPlay.addEventListener('click', () => {
  sound.ensureContext();
  state.mode = 'playing';
  dom.titleOverlay.hidden = true;
  updateHud();
});

dom.btnHint.addEventListener('click', useHint);
dom.btnPause.addEventListener('click', togglePause);
dom.btnResume.addEventListener('click', togglePause);
dom.btnRestart.addEventListener('click', () => loadScene(state.sceneIndex, 'playing'));
dom.btnPauseRestart.addEventListener('click', () => loadScene(state.sceneIndex, 'playing'));
dom.btnMute.addEventListener('click', toggleMute);
dom.btnReplayScene.addEventListener('click', () => loadScene(state.sceneIndex, 'playing'));
dom.btnNextScene.addEventListener('click', () => loadScene(state.sceneIndex + 1, 'playing'));

dom.sceneTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const idx = Number(tab.dataset.scene);
    loadScene(idx, 'playing');
  });
});

window.addEventListener('keydown', (e) => {
  const key = e.key;
  if (key.startsWith('Arrow')) {
    e.preventDefault();
    state.keysHeld.add(key);
    if (state.mode === 'playing') {
      state.cursor.visible = true;
      state.cursor.activePanel = 'right';
    }
    return;
  }

  if (key === 'Enter' || key === ' ') {
    if (state.mode === 'title') {
      e.preventDefault();
      sound.ensureContext();
      state.mode = 'playing';
      dom.titleOverlay.hidden = true;
      updateHud();
      return;
    }
    if (state.mode === 'playing') {
      e.preventDefault();
      sound.ensureContext();
      state.cursor.visible = true;
      attemptBust(state.cursor.x, state.cursor.y, state.cursor.activePanel || 'right');
      return;
    }
  }

  const lower = key.toLowerCase();
  if (lower === 'p' || key === 'Escape') {
    if (state.mode === 'playing' || state.mode === 'paused') {
      e.preventDefault();
      togglePause();
    }
  } else if (lower === 'h') {
    useHint();
  } else if (lower === 'm') {
    toggleMute();
  } else if (lower === 'r') {
    loadScene(state.sceneIndex, 'playing');
  } else if (['1', '2', '3', '4'].includes(key)) {
    loadScene(Number(key) - 1, 'playing');
  }
});

window.addEventListener('keyup', (e) => {
  if (e.key.startsWith('Arrow')) {
    state.keysHeld.delete(e.key);
  }
});

window.addEventListener('resize', () => {
  resizeCanvases();
  renderAll();
});

// Deterministic ?shot= states for capture & visual verification
function applyShotState(shot) {
  state.frozenShot = shot;
  state.animTime = 1.35;

  if (shot === 'title') {
    loadScene(0, 'title');
    return;
  }

  if (shot === 'play') {
    loadScene(0, 'playing');
    const scene = currentScene();
    const picked = ['penguin', 'pizza_clock'];
    picked.forEach((id) => {
      state.found.add(id);
      state.foundOrder.push(id);
      state.foundAnim.set(id, state.animTime - 1.0);
    });
    state.timeLeft = 102;
    state.score = 450;
    state.streak = 2;
    state.bestStreak = 2;
    state.clicks = 2;
    state.hits = 2;
    state.sceneBestFound[0] = 2;
    // Place synchronized mirror crosshair right over the cheeky octopus in the pot
    state.cursor = { x: 318, y: 344, visible: true, activePanel: 'right' };
    const foundDiff = scene.differences.find((d) => d.id === 'penguin');
    showCallout(foundDiff.kind, foundDiff.label, '+300 (x2)', 999);
    dom.statusNote.textContent = `Busted: ${foundDiff.label}`;
    updateHud();
    renderAll();
    return;
  }

  if (shot === 'platform') {
    loadScene(1, 'playing');
    const scene = currentScene();
    const picked = ['owl_wizard', 'chair_color', 'giant_mug'];
    picked.forEach((id) => {
      state.found.add(id);
      state.foundOrder.push(id);
      state.foundAnim.set(id, state.animTime - 1.0);
    });
    state.timeLeft = 88;
    state.score = 900;
    state.streak = 3;
    state.bestStreak = 3;
    state.clicks = 3;
    state.hits = 3;
    state.sceneBestFound[0] = 8;
    state.sceneBestFound[1] = 3;
    // Place mirror crosshair over the snoozing baby dragon on the desk
    state.cursor = { x: 312, y: 396, visible: true, activePanel: 'right' };
    const foundDiff = scene.differences.find((d) => d.id === 'chair_color');
    showCallout(foundDiff.kind, foundDiff.label, '+450 (x3)', 999);
    dom.statusNote.textContent = `Busted: ${foundDiff.label}`;
    updateHud();
    renderAll();
    return;
  }

  if (shot === 'complete') {
    loadScene(0, 'playing');
    const scene = currentScene();
    scene.differences.forEach((diff) => {
      state.found.add(diff.id);
      state.foundOrder.push(diff.id);
      state.foundAnim.set(diff.id, state.animTime - 1.0);
    });
    state.timeLeft = 68;
    state.score = 3920;
    state.streak = 6;
    state.bestStreak = 6;
    state.clicks = 9;
    state.hits = 8;
    state.sceneBestFound[0] = 8;
    openCompleteModal(true);
    renderAll();
  }
}

let lastTs = performance.now();
function tick(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
  lastTs = now;

  if (!state.frozenShot) {
    state.animTime += dt;

    if (state.mode === 'playing') {
      // Smooth keyboard mirror-cursor movement
      const speed = 340 * dt;
      if (state.keysHeld.has('ArrowLeft')) state.cursor.x = Math.max(10, state.cursor.x - speed);
      if (state.keysHeld.has('ArrowRight')) state.cursor.x = Math.min(PANEL_W - 10, state.cursor.x + speed);
      if (state.keysHeld.has('ArrowUp')) state.cursor.y = Math.max(10, state.cursor.y - speed);
      if (state.keysHeld.has('ArrowDown')) state.cursor.y = Math.min(PANEL_H - 10, state.cursor.y + speed);

      // Countdown timer
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      if (state.timeLeft <= 0) {
        updateHud();
        openCompleteModal(false);
      } else {
        dom.timerText.textContent = formatTime(state.timeLeft);
        dom.timerFill.style.transform = `scaleX(${Math.max(0, state.timeLeft / SCENE_TIME)})`;
        dom.timerBlock.classList.toggle('is-low', state.timeLeft <= 25);
      }

      // Streak cooldown
      if (state.streak > 1) {
        state.streakTimer -= dt;
        if (state.streakTimer <= 0) {
          state.streak = 1;
          dom.streakText.textContent = 'x1';
          dom.streakChip.classList.remove('is-hot');
        }
      }

      // Auto-hide callout banner
      if (!dom.calloutBanner.hidden && state.animTime > state.calloutUntil) {
        hideCallout();
      }
    }

    // Update particles & expire misses
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
    }
    state.misses = state.misses.filter((m) => state.animTime - m.born <= 0.9);
  }

  renderAll();
  requestAnimationFrame(tick);
}

// Boot
resizeCanvases();
const params = new URLSearchParams(window.location.search);
const shotParam = params.get('shot');
if (shotParam && ['title', 'play', 'platform', 'complete'].includes(shotParam)) {
  applyShotState(shotParam);
} else {
  loadScene(0, 'title');
}
requestAnimationFrame(tick);

