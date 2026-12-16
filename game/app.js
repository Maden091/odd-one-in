import { sound } from './audio.js';
import { SCENES, SCENE_H, SCENE_W } from './scenes.js';

const ROUND_SECONDS = 120;
const HINTS_PER_SCENE = 3;
const MISS_PENALTY_SECONDS = 5;

const dom = {
  body: document.body,
  brandBtn: document.getElementById('brandBtn'),
  worldTabs: Array.from(document.querySelectorAll('.world-tab')),
  foundValue: document.getElementById('foundValue'),
  timerValue: document.getElementById('timerValue'),
  timerFill: document.getElementById('timerFill'),
  timerTrack: document.getElementById('timerTrack'),
  timerBlock: document.querySelector('.timer-block'),
  scoreValue: document.getElementById('scoreValue'),
  streakChip: document.getElementById('streakChip'),
  streakValue: document.getElementById('streakValue'),
  hintBtn: document.getElementById('hintBtn'),
  hintCount: document.getElementById('hintCount'),
  pauseBtn: document.getElementById('pauseBtn'),
  pauseIcon: document.getElementById('pauseIcon'),
  muteBtn: document.getElementById('muteBtn'),
  muteIcon: document.getElementById('muteIcon'),
  restartBtn: document.getElementById('restartBtn'),
  sceneTitleLeft: document.getElementById('sceneTitleLeft'),
  sceneTitleRight: document.getElementById('sceneTitleRight'),
  canvasLeft: document.getElementById('canvasLeft'),
  canvasRight: document.getElementById('canvasRight'),
  frameLeft: document.getElementById('holderLeft').closest('.panel-frame'),
  frameRight: document.getElementById('holderRight').closest('.panel-frame'),
  playNowBtn: document.getElementById('playNowBtn'),
  pauseOverlay: document.getElementById('pauseOverlay'),
  resumeBtn: document.getElementById('resumeBtn'),
  pauseRestartBtn: document.getElementById('pauseRestartBtn'),
  completeOverlay: document.getElementById('completeOverlay'),
  confettiCanvas: document.getElementById('confettiCanvas'),
  caseCode: document.getElementById('caseCode'),
  completeHeading: document.getElementById('completeHeading'),
  completeStamp: document.getElementById('completeStamp'),
  starsRow: document.getElementById('starsRow'),
  sumFound: document.getElementById('sumFound'),
  sumTime: document.getElementById('sumTime'),
  sumStreak: document.getElementById('sumStreak'),
  sumScore: document.getElementById('sumScore'),
  caseLog: document.getElementById('caseLog'),
  nextWorldBtn: document.getElementById('nextWorldBtn'),
  replayBtn: document.getElementById('replayBtn'),
  calloutBar: document.getElementById('calloutBar'),
  calloutBadge: document.getElementById('calloutBadge'),
  calloutText: document.getElementById('calloutText'),
};

const ctxLeft = dom.canvasLeft.getContext('2d');
const ctxRight = dom.canvasRight.getContext('2d');
const confettiCtx = dom.confettiCanvas.getContext('2d');

const state = {
  mode: 'cover', // 'cover' | 'playing' | 'paused' | 'complete'
  sceneIndex: 0,
  foundIds: new Set(),
  foundAnim: new Map(), // id -> elapsed seconds since found
  clearedWorlds: new Set(),
  timeLeft: ROUND_SECONDS,
  score: 0,
  streak: 0,
  bestStreak: 0,
  hintsLeft: HINTS_PER_SCENE,
  activeHint: null, // { id, x, y, r, ttl }
  missMarks: [], // [{ x, y, ttl, side }]
  floatTags: [], // [{ x, y, text, color, ttl }]
  sparks: [], // [{ x, y, vx, vy, color, size, ttl }]
  confetti: [], // [{ x, y, vx, vy, rot, vrot, w, h, color }]
  pointer: { active: false, x: SCENE_W / 2, y: SCENE_H / 2, side: 'right' },
  keysDown: new Set(),
  transitionAlpha: 0,
  clock: 0,
};

function currentScene() {
  return SCENES[state.sceneIndex];
}

function formatNumber(n) {
  return Math.round(n).toLocaleString('en-US');
}

function setCallout(badge, text, kind = 'normal') {
  dom.calloutBadge.textContent = badge;
  dom.calloutText.textContent = text;
  dom.calloutBar.classList.remove('is-miss', 'is-hint');
  if (kind === 'miss') dom.calloutBar.classList.add('is-miss');
  if (kind === 'hint') dom.calloutBar.classList.add('is-hint');
}

function syncHud() {
  const scene = currentScene();
  dom.sceneTitleLeft.textContent = `World ${scene.number} · ${scene.title}`;
  dom.sceneTitleRight.textContent = `Spot ${scene.differences.length} oddities on either side`;
  dom.foundValue.textContent = `${state.foundIds.size} / ${scene.differences.length}`;
  dom.scoreValue.textContent = formatNumber(state.score);
  const mult = Math.max(1, Math.min(5, state.streak || 1));
  dom.streakValue.textContent = `x${mult}`;
  dom.streakChip.classList.toggle('is-hot', state.streak >= 2);
  dom.hintCount.textContent = String(state.hintsLeft);
  dom.hintBtn.disabled = state.hintsLeft <= 0 || state.mode !== 'playing';

  const secs = Math.max(0, Math.ceil(state.timeLeft));
  dom.timerValue.textContent = `${secs}s`;
  const ratio = Math.max(0, Math.min(1, state.timeLeft / ROUND_SECONDS));
  dom.timerFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
  dom.timerTrack.setAttribute('aria-valuenow', String(secs));
  dom.timerBlock.classList.toggle('is-warn', secs <= 40 && secs > 15);
  dom.timerBlock.classList.toggle('is-danger', secs <= 15);

  dom.worldTabs.forEach((tab, idx) => {
    tab.classList.toggle('is-active', idx === state.sceneIndex);
    tab.classList.toggle('is-cleared', state.clearedWorlds.has(idx));
  });
}

function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  [dom.canvasLeft, dom.canvasRight].forEach((canvas) => {
    canvas.width = SCENE_W * dpr;
    canvas.height = SCENE_H * dpr;
  });
  const rect = dom.completeOverlay.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    dom.confettiCanvas.width = Math.round(rect.width * dpr);
    dom.confettiCanvas.height = Math.round(rect.height * dpr);
  }
}

function startScene(index, enterPlay = true) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.foundIds.clear();
  state.foundAnim.clear();
  state.timeLeft = ROUND_SECONDS;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.activeHint = null;
  state.missMarks = [];
  state.floatTags = [];
  state.sparks = [];
  state.confetti = [];
  state.transitionAlpha = 0.85;

  dom.pauseOverlay.classList.add('is-hidden');
  dom.completeOverlay.classList.add('is-hidden');

  if (enterPlay) {
    state.mode = 'playing';
    dom.body.classList.remove('state-cover');
    setCallout('Ready', `World ${currentScene().number}: ${currentScene().title} — spot all 8 oddities on either panel`);
  } else {
    state.mode = 'cover';
    dom.body.classList.add('state-cover');
  }
  syncHud();
}

function spawnSparks(x, y) {
  const colors = ['#1A7A72', '#EAB026', '#D93829', '#FFFDF7'];
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.3;
    const speed = 55 + Math.random() * 85;
    state.sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: colors[i % colors.length],
      size: 3.5 + Math.random() * 3.5,
      ttl: 0.55 + Math.random() * 0.25,
    });
  }
}

function spawnConfetti() {
  state.confetti = [];
  const colors = ['#D93829', '#EAB026', '#1A7A72', '#4EA7DE', '#F0759C', '#FFFDF7'];
  for (let i = 0; i < 95; i++) {
    state.confetti.push({
      x: Math.random() * 1280,
      y: -20 - Math.random() * 320,
      vx: (Math.random() - 0.5) * 110,
      vy: 110 + Math.random() * 170,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 6,
      w: 8 + Math.random() * 8,
      h: 5 + Math.random() * 5,
      color: colors[i % colors.length],
    });
  }
}

function triggerShake(side) {
  const frame = side === 'left' ? dom.frameLeft : dom.frameRight;
  frame.classList.remove('is-shake');
  void frame.offsetWidth;
  frame.classList.add('is-shake');
}

function finishRound(won) {
  state.mode = 'complete';
  const scene = currentScene();
  if (won) {
    state.clearedWorlds.add(state.sceneIndex);
    const timeBonus = Math.ceil(state.timeLeft) * 10;
    state.score += timeBonus;
    spawnConfetti();
  }
  sound.playComplete(won);
  syncHud();

  const stars = !won ? (state.foundIds.size >= 5 ? 1 : 0) : state.timeLeft >= 60 ? 3 : state.timeLeft >= 25 ? 2 : 1;
  dom.caseCode.textContent = scene.caseCode;
  dom.completeHeading.textContent = won ? 'Case Closed' : "Time's Up";
  dom.completeStamp.textContent = won ? 'VERIFIED' : 'UNSOLVED';
  dom.completeStamp.classList.toggle('is-cleared', won);

  Array.from(dom.starsRow.querySelectorAll('.star-ico')).forEach((el, idx) => {
    el.classList.toggle('is-lit', idx < stars);
  });

  dom.sumFound.textContent = `${state.foundIds.size} / ${scene.differences.length}`;
  dom.sumTime.textContent = `${Math.max(0, Math.ceil(state.timeLeft))}s`;
  dom.sumStreak.textContent = `${Math.max(1, state.bestStreak)} streak`;
  dom.sumScore.textContent = formatNumber(state.score);

  dom.caseLog.innerHTML = '';
  scene.differences.forEach((diff, i) => {
    const li = document.createElement('li');
    const found = state.foundIds.has(diff.id);
    if (!found) li.classList.add('is-missed');
    const mark = document.createElement('span');
    mark.className = 'log-mark';
    mark.textContent = found ? 'OK' : '--';
    const desc = document.createElement('span');
    desc.textContent = `${i + 1}. ${diff.label} — ${diff.callout}`;
    li.append(mark, desc);
    dom.caseLog.appendChild(li);
  });

  const nextIdx = (state.sceneIndex + 1) % SCENES.length;
  dom.nextWorldBtn.textContent = `Next: ${SCENES[nextIdx].shortName}`;
  dom.completeOverlay.classList.remove('is-hidden');
}

function inspectPoint(x, y, side) {
  if (state.mode !== 'playing') return;
  const scene = currentScene();
  let hit = null;
  let bestDist = Infinity;

  for (const diff of scene.differences) {
    if (state.foundIds.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r + 8 && dist < bestDist) {
      bestDist = dist;
      hit = diff;
    }
  }

  if (hit) {
    state.foundIds.add(hit.id);
    state.foundAnim.set(hit.id, 0);
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    const mult = Math.min(5, state.streak);
    const pts = 100 * mult;
    state.score += pts;
    if (state.activeHint && state.activeHint.id === hit.id) {
      state.activeHint = null;
    }
    spawnSparks(hit.x, hit.y);
    state.floatTags.push({
      x: hit.x,
      y: hit.y - 26,
      text: mult > 1 ? `+${pts} (x${mult})` : `+${pts}`,
      color: '#1A7A72',
      ttl: 1.15,
    });
    sound.playFind(state.streak);
    setCallout(`#${state.foundIds.size} · ${hit.label}`, hit.callout, 'normal');
    syncHud();

    if (state.foundIds.size >= scene.differences.length) {
      finishRound(true);
    }
  } else {
    // Check if player clicked an already found spot — ignore without penalty
    for (const diff of scene.differences) {
      if (state.foundIds.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r) {
        return;
      }
    }
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SECONDS);
    state.missMarks.push({ x, y, ttl: 0.9, side });
    state.floatTags.push({
      x,
      y: y - 16,
      text: `-${MISS_PENALTY_SECONDS}s`,
      color: '#D93829',
      ttl: 0.95,
    });
    triggerShake(side);
    sound.playMiss();
    setCallout('Miss · -5s', 'No oddity there — streak reset. Compare colors, hats, and snacks closely', 'miss');
    syncHud();

    if (state.timeLeft <= 0) {
      finishRound(false);
    }
  }
}

function triggerHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const remaining = currentScene().differences.filter((d) => !state.foundIds.has(d.id));
  if (remaining.length === 0) return;
  const pick = remaining[0];
  state.hintsLeft -= 1;
  state.activeHint = { id: pick.id, x: pick.x, y: pick.y, r: pick.r, ttl: 4.5 };
  sound.playHint();
  const horiz = pick.x < SCENE_W * 0.36 ? 'left' : pick.x > SCENE_W * 0.64 ? 'right' : 'center';
  const vert = pick.y < SCENE_H * 0.42 ? 'upper' : pick.y > SCENE_H * 0.68 ? 'lower' : 'middle';
  setCallout('Hint Pulse', `Look closely around the ${vert}-${horiz} area of the scene`, 'hint');
  syncHud();
}

function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused';
    dom.pauseOverlay.classList.remove('is-hidden');
    sound.playClick();
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    dom.pauseOverlay.classList.add('is-hidden');
    sound.playClick();
  }
  syncHud();
}

function toggleMute() {
  const muted = sound.toggleMute();
  dom.muteIcon.innerHTML = muted
    ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>'
    : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.8 5.5a9 9 0 0 1 0 13"></path>';
}

function canvasPointFromEvent(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((ev.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

// ---------------- Overlay drawing on both panels ----------------
function drawOverlays(ctx, side) {
  const scene = currentScene();

  // 1. Found oddities: crisp stamped risograph ring + checkmark badge on BOTH panels
  for (const diff of scene.differences) {
    if (!state.foundIds.has(diff.id)) continue;
    const age = state.foundAnim.get(diff.id) ?? 1;
    const pop = age < 0.25 ? 1.25 - (age / 0.25) * 0.25 : 1;
    const r = diff.r * pop;

    ctx.save();
    ctx.translate(diff.x, diff.y);
    // Crisp dark ink outer halo + bright teal ring
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#25C4B6';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    // Small stamped checkmark badge at top-right of ring
    const bx = r * 0.72;
    const by = -r * 0.72;
    ctx.fillStyle = '#1A7A72';
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#FCF9F0';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 5.5, by + 0.5);
    ctx.lineTo(bx - 1.5, by + 4.5);
    ctx.lineTo(bx + 6, by - 4);
    ctx.stroke();
    ctx.restore();
  }

  // 2. Active hint radar pulse on BOTH panels
  if (state.activeHint && state.mode === 'playing') {
    const h = state.activeHint;
    const pulse = (Math.sin(state.clock * 7.5) + 1) * 0.5;
    const rad = h.r + 4 + pulse * 14;
    ctx.save();
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 7;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, rad, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#FFD449';
    ctx.lineWidth = 3.6;
    ctx.stroke();
    ctx.restore();
  }

  // 3. Miss marks (X stamps)
  for (const m of state.missMarks) {
    const alpha = Math.min(1, m.ttl * 1.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(m.x, m.y);
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(12, 12);
    ctx.moveTo(12, -12);
    ctx.lineTo(-12, 12);
    ctx.stroke();
    ctx.strokeStyle = '#D93829';
    ctx.lineWidth = 3.8;
    ctx.stroke();
    ctx.restore();
  }

  // 4. Ink sparks
  for (const s of state.sparks) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, s.ttl * 1.6);
    ctx.fillStyle = s.color;
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 5. Floating score / penalty tags
  for (const ft of state.floatTags) {
    const alpha = Math.min(1, ft.ttl * 1.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 18px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#1D1A17';
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color === '#D93829' ? '#FF7B6B' : '#FFE066';
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  // 6. Synchronized Mirror Magnifier Crosshair on BOTH panels during active play
  if (state.mode === 'playing' && state.pointer.active) {
    const { x, y } = state.pointer;
    const isPrimary = state.pointer.side === side;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = isPrimary ? '#FCF9F0' : '#FFD449';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshair ticks
    ctx.strokeStyle = '#1D1A17';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-23, 0); ctx.lineTo(-10, 0);
    ctx.moveTo(10, 0); ctx.lineTo(23, 0);
    ctx.moveTo(0, -23); ctx.lineTo(0, -10);
    ctx.moveTo(0, 10); ctx.lineTo(0, 23);
    ctx.stroke();
    ctx.strokeStyle = isPrimary ? '#FCF9F0' : '#FFD449';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#D93829';
    ctx.beginPath();
    ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 7. Smooth scene switch fade veil
  if (state.transitionAlpha > 0.01) {
    ctx.save();
    ctx.fillStyle = `rgba(244, 239, 226, ${state.transitionAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);
    ctx.restore();
  }
}

function renderConfetti(dt) {
  if (state.mode !== 'complete' || state.confetti.length === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = dom.confettiCanvas.width / dpr;
  const ch = dom.confettiCanvas.height / dpr;
  confettiCtx.save();
  confettiCtx.scale(dpr, dpr);
  confettiCtx.clearRect(0, 0, cw, ch);

  for (const p of state.confetti) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
    if (p.y > ch + 24) {
      p.y = -20;
      p.x = Math.random() * cw;
    }
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.strokeStyle = '#1D1A17';
    confettiCtx.lineWidth = 1.4;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
  }
  confettiCtx.restore();
}

let lastTs = performance.now();
function tick(ts) {
  const dt = Math.min(0.1, Math.max(0.001, (ts - lastTs) / 1000));
  lastTs = ts;
  state.clock += dt;

  if (state.transitionAlpha > 0) {
    state.transitionAlpha = Math.max(0, state.transitionAlpha - dt * 3.4);
  }

  if (state.mode === 'playing') {
    // Keyboard crosshair movement
    const speed = 280;
    let dx = 0;
    let dy = 0;
    if (state.keysDown.has('ArrowLeft') || state.keysDown.has('KeyA')) dx -= 1;
    if (state.keysDown.has('ArrowRight') || state.keysDown.has('KeyD')) dx += 1;
    if (state.keysDown.has('ArrowUp') || state.keysDown.has('KeyW')) dy -= 1;
    if (state.keysDown.has('ArrowDown') || state.keysDown.has('KeyS')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      state.pointer.active = true;
      state.pointer.x = Math.max(18, Math.min(SCENE_W - 18, state.pointer.x + (dx / len) * speed * dt));
      state.pointer.y = Math.max(18, Math.min(SCENE_H - 18, state.pointer.y + (dy / len) * speed * dt));
    }

    // Countdown clock
    const prevSec = Math.ceil(state.timeLeft);
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (Math.ceil(state.timeLeft) !== prevSec) {
      syncHud();
    } else {
      const ratio = Math.max(0, Math.min(1, state.timeLeft / ROUND_SECONDS));
      dom.timerFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (state.timeLeft <= 0) {
      finishRound(false);
    }
  }

  // Update animations
  for (const [id, age] of state.foundAnim.entries()) {
    if (age < 1) state.foundAnim.set(id, age + dt);
  }
  if (state.activeHint) {
    state.activeHint.ttl -= dt;
    if (state.activeHint.ttl <= 0) state.activeHint = null;
  }
  state.missMarks = state.missMarks.filter((m) => {
    m.ttl -= dt;
    return m.ttl > 0;
  });
  state.floatTags = state.floatTags.filter((f) => {
    f.y -= 28 * dt;
    f.ttl -= dt;
    return f.ttl > 0;
  });
  state.sparks = state.sparks.filter((s) => {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vy += 120 * dt;
    s.ttl -= dt;
    return s.ttl > 0;
  });

  // Render both panels crisply
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const scene = currentScene();

  ctxLeft.save();
  ctxLeft.setTransform(dpr, 0, 0, dpr, 0, 0);
  scene.draw(ctxLeft, false, state.clock);
  drawOverlays(ctxLeft, 'left');
  ctxLeft.restore();

  ctxRight.save();
  ctxRight.setTransform(dpr, 0, 0, dpr, 0, 0);
  scene.draw(ctxRight, true, state.clock);
  drawOverlays(ctxRight, 'right');
  ctxRight.restore();

  renderConfetti(dt);
  requestAnimationFrame(tick);
}

// ---------------- Event Bindings ----------------
dom.playNowBtn.addEventListener('click', () => {
  sound.playClick();
  startScene(0, true);
});

dom.brandBtn.addEventListener('click', () => {
  sound.playClick();
  startScene(0, false);
});

dom.worldTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    sound.playClick();
    startScene(Number(tab.dataset.scene), true);
  });
});

dom.hintBtn.addEventListener('click', triggerHint);
dom.pauseBtn.addEventListener('click', togglePause);
dom.resumeBtn.addEventListener('click', togglePause);
dom.muteBtn.addEventListener('click', toggleMute);

dom.restartBtn.addEventListener('click', () => {
  sound.playClick();
  startScene(state.sceneIndex, true);
});

dom.pauseRestartBtn.addEventListener('click', () => {
  sound.playClick();
  startScene(state.sceneIndex, true);
});

dom.replayBtn.addEventListener('click', () => {
  sound.playClick();
  startScene(state.sceneIndex, true);
});

dom.nextWorldBtn.addEventListener('click', () => {
  sound.playClick();
  startScene(state.sceneIndex + 1, true);
});

function bindCanvas(canvas, side) {
  canvas.addEventListener('pointermove', (ev) => {
    if (state.mode !== 'playing') return;
    const pt = canvasPointFromEvent(canvas, ev);
    state.pointer.active = true;
    state.pointer.x = pt.x;
    state.pointer.y = pt.y;
    state.pointer.side = side;
  });

  canvas.addEventListener('pointerleave', () => {
    state.pointer.active = false;
  });

  canvas.addEventListener('pointerdown', (ev) => {
    if (state.mode !== 'playing') return;
    const pt = canvasPointFromEvent(canvas, ev);
    state.pointer.active = true;
    state.pointer.x = pt.x;
    state.pointer.y = pt.y;
    state.pointer.side = side;
    inspectPoint(pt.x, pt.y, side);
  });
}

bindCanvas(dom.canvasLeft, 'left');
bindCanvas(dom.canvasRight, 'right');

window.addEventListener('keydown', (ev) => {
  state.keysDown.add(ev.code);
  if (state.mode === 'cover' && (ev.code === 'Enter' || ev.code === 'Space')) {
    ev.preventDefault();
    sound.playClick();
    startScene(0, true);
    return;
  }
  if (ev.code === 'KeyP') {
    togglePause();
  } else if (ev.code === 'KeyM') {
    toggleMute();
  } else if (ev.code === 'KeyH' && state.mode === 'playing') {
    triggerHint();
  } else if (ev.code === 'KeyR' && (state.mode === 'playing' || state.mode === 'paused')) {
    sound.playClick();
    startScene(state.sceneIndex, true);
  } else if (['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(ev.code)) {
    const idx = Number(ev.code.slice(-1)) - 1;
    sound.playClick();
    startScene(idx, true);
  } else if ((ev.code === 'Enter' || ev.code === 'Space') && state.mode === 'playing') {
    ev.preventDefault();
    state.pointer.active = true;
    inspectPoint(state.pointer.x, state.pointer.y, state.pointer.side);
  }
});

window.addEventListener('keyup', (ev) => {
  state.keysDown.delete(ev.code);
});

window.addEventListener('resize', resizeCanvases);

// Initialize cover state & render loop
resizeCanvases();
startScene(0, false);
requestAnimationFrame(tick);
