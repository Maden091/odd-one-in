// Editorial print-illustration scenes for Odd One In v2.
// Logical coordinate system per panel: 624 x 656.

export const PANEL_W = 624;
export const PANEL_H = 656;
export const INK = '#141824';

// Shared editorial drawing helpers (crisp flat fills, consistent ink outline, simple drop shadows).
export function roundRect(ctx, x, y, w, h, r = 8) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillStrokeRect(ctx, x, y, w, h, fill, r = 0, lw = 2.5) {
  if (r > 0) {
    roundRect(ctx, x, y, w, h, r);
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
  }
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function fillStrokeCircle(ctx, x, y, r, fill, lw = 2.5) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function fillStrokeEllipse(ctx, x, y, rx, ry, fill, rot = 0, lw = 2.5) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.22) {
  ctx.save();
  ctx.fillStyle = `rgba(15, 23, 42, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawEye(ctx, x, y, r, blink = false) {
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.stroke();
    return;
  }
  fillStrokeCircle(ctx, x, y, r, '#ffffff', 1.8);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + r * 0.2, y, r * 0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x + r * 0.35, y - r * 0.25, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
}

function isBlinking(t, offset) {
  const phase = (t + offset) % 4.2;
  return phase > 4.02;
}

// ============================================================================
// SCENE 1: BREAKFAST KITCHEN (Coral & Teal high-contrast editorial palette)
// ============================================================================
function drawKitchenScene(ctx, isOdd, t) {
  // 1. Coral polka-dot upper wall
  ctx.fillStyle = '#ff7b54';
  ctx.fillRect(0, 0, PANEL_W, 392);
  ctx.fillStyle = 'rgba(255, 245, 228, 0.28)';
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 18; col++) {
      const dx = col * 38 + (row % 2 ? 19 : 0);
      const dy = row * 34 + 14;
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subway tile backsplash (cream & teal trim)
  ctx.fillStyle = '#fff5e4';
  ctx.fillRect(0, 272, PANEL_W, 122);
  ctx.strokeStyle = 'rgba(20, 145, 155, 0.24)';
  ctx.lineWidth = 1.5;
  for (let y = 272; y <= 394; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PANEL_W, y);
    ctx.stroke();
  }
  for (let row = 0; row < 5; row++) {
    const off = row % 2 === 0 ? 0 : 26;
    for (let x = off; x < PANEL_W; x += 52) {
      ctx.beginPath();
      ctx.moveTo(x, 272 + row * 24);
      ctx.lineTo(x, 272 + (row + 1) * 24);
      ctx.stroke();
    }
  }
  fillStrokeRect(ctx, 0, 266, PANEL_W, 10, '#0f766e', 0, 2.5);

  // 2. Bold Teal & Cream checkerboard tile floor
  const floorY = 474;
  const tileW = 52;
  const tileH = 38;
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 13; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#0f8b8d' : '#fff4e0';
      ctx.fillRect(c * tileW, floorY + r * tileH, tileW, tileH);
    }
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(PANEL_W, floorY);
  ctx.stroke();

  // Hanging pendant lamp (center-top decorative prop)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(318, 0);
  ctx.lineTo(318, 66);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(318, 86, 26, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#f4b942';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  fillStrokeCircle(ctx, 318, 88, 7, '#fff9db', 2);

  // Wall spice shelf (mid-upper decorative prop)
  fillStrokeRect(ctx, 250, 178, 178, 12, '#8d4b2a', 4, 2.5);
  // Decorative jars & bowls on shelf
  fillStrokeRect(ctx, 264, 146, 24, 32, '#14b8a6', 5, 2.2);
  fillStrokeRect(ctx, 268, 138, 16, 8, '#f4b942', 3, 2);
  fillStrokeRect(ctx, 298, 152, 22, 26, '#fb7185', 5, 2.2);
  fillStrokeRect(ctx, 302, 145, 14, 7, '#fff5e4', 2, 2);
  fillStrokeRect(ctx, 332, 142, 26, 36, '#facc15', 5, 2.2);
  fillStrokeRect(ctx, 336, 135, 18, 7, '#8d4b2a', 2, 2);
  // Stacked bowls
  fillStrokeRect(ctx, 372, 162, 42, 16, '#fff5e4', 6, 2.2);
  fillStrokeRect(ctx, 378, 148, 30, 14, '#38bdf8', 5, 2.2);

  // Hanging copper utensils strip on backsplash (decorative)
  fillStrokeRect(ctx, 246, 286, 152, 6, '#334155', 3, 2);
  for (let i = 0; i < 4; i++) {
    const ux = 266 + i * 36;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ux, 292);
    ctx.lineTo(ux, 316);
    ctx.stroke();
    fillStrokeEllipse(ctx, ux, 322, 7, 10, i % 2 === 0 ? '#d97706' : '#cbd5e1', 0, 2);
  }

  // 3. Arched Kitchen Window + DIFF 1: Giraffe peeking in window (Swap)
  const winX = 46;
  const winY = 92;
  const winW = 152;
  const winH = 156;
  fillStrokeRect(ctx, winX - 10, winY - 10, winW + 20, winH + 20, '#fff5e4', 14, 3);
  ctx.save();
  roundRect(ctx, winX, winY, winW, winH, 8);
  ctx.clip();
  // Bright sky
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(winX, winY, winW, winH);
  // Fluffy clouds
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(winX + 34, winY + 34, 16, 0, Math.PI * 2);
  ctx.arc(winX + 52, winY + 30, 20, 0, Math.PI * 2);
  ctx.arc(winX + 70, winY + 36, 14, 0, Math.PI * 2);
  ctx.fill();
  // Garden bushes
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.arc(winX + 26, winY + 148, 36, 0, Math.PI * 2);
  ctx.arc(winX + 82, winY + 154, 42, 0, Math.PI * 2);
  ctx.arc(winX + 136, winY + 144, 34, 0, Math.PI * 2);
  ctx.fill();

  if (isOdd) {
    // Hilarious Giraffe craning through the window!
    const bob = Math.sin(t * 2.4) * 3.5;
    ctx.save();
    ctx.translate(0, bob);
    // Long neck
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(winX + 46, winY + 165);
    ctx.lineTo(winX + 74, winY + 62);
    ctx.lineTo(winX + 112, winY + 68);
    ctx.lineTo(winX + 94, winY + 165);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Giraffe brown spots
    ctx.fillStyle = '#b45309';
    [
      [winX + 72, winY + 128, 9, 7],
      [winX + 86, winY + 102, 8, 6],
      [winX + 66, winY + 148, 7, 6],
      [winX + 92, winY + 140, 8, 7],
    ].forEach(([sx, sy, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
    // Ossicones (horns)
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(winX + 84, winY + 42);
    ctx.lineTo(winX + 78, winY + 24);
    ctx.moveTo(winX + 104, winY + 42);
    ctx.lineTo(winX + 110, winY + 24);
    ctx.stroke();
    fillStrokeCircle(ctx, winX + 78, winY + 22, 5.5, '#92400e', 2);
    fillStrokeCircle(ctx, winX + 110, winY + 22, 5.5, '#92400e', 2);
    // Ears
    fillStrokeEllipse(ctx, winX + 66, winY + 52, 13, 6, '#facc15', -0.4, 2.2);
    fillStrokeEllipse(ctx, winX + 124, winY + 54, 13, 6, '#facc15', 0.4, 2.2);
    // Head + snout
    fillStrokeEllipse(ctx, winX + 96, winY + 64, 26, 22, '#facc15', 0, 2.6);
    fillStrokeEllipse(ctx, winX + 98, winY + 76, 18, 12, '#fde68a', 0, 2.2);
    // Nostrils & grin
    fillStrokeCircle(ctx, winX + 91, winY + 75, 2.2, INK, 0);
    fillStrokeCircle(ctx, winX + 105, winY + 75, 2.2, INK, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(winX + 98, winY + 78, 6, 0.15, Math.PI - 0.15);
    ctx.stroke();
    // Eyes
    const blink = isBlinking(t, 0.4);
    drawEye(ctx, winX + 84, winY + 58, 5.5, blink);
    drawEye(ctx, winX + 108, winY + 58, 5.5, blink);
    ctx.restore();
  } else {
    // Original peaceful bird on branch
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(winX, winY + 112);
    ctx.quadraticCurveTo(winX + 64, winY + 96, winX + 116, winY + 106);
    ctx.stroke();
    fillStrokeEllipse(ctx, winX + 88, winY + 94, 12, 9, '#ef4444', 0, 2);
    fillStrokeCircle(ctx, winX + 96, winY + 88, 6, '#ef4444', 2);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(winX + 102, winY + 87);
    ctx.lineTo(winX + 110, winY + 90);
    ctx.lineTo(winX + 102, winY + 92);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Window mullions + sill
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  roundRect(ctx, winX, winY, winW, winH, 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(winX + winW / 2, winY);
  ctx.lineTo(winX + winW / 2, winY + winH);
  ctx.moveTo(winX, winY + winH / 2);
  ctx.lineTo(winX + winW, winY + winH / 2);
  ctx.stroke();
  fillStrokeRect(ctx, winX - 16, winY + winH + 6, winW + 32, 14, '#fef3c7', 5, 2.5);
  // Cute checkered curtains on left/right edges
  fillStrokeRect(ctx, winX - 14, winY - 12, 20, 120, '#14b8a6', 6, 2.2);
  fillStrokeRect(ctx, winX + winW - 6, winY - 12, 20, 120, '#14b8a6', 6, 2.2);

  // 4. DIFF 2: Wall Clock vs Pepperoni Pizza Clock (Pattern) at (526, 146)
  const cx = 526;
  const cy = 146;
  softShadow(ctx, cx + 4, cy + 6, 44, 44, 0.2);
  if (isOdd) {
    // Pepperoni Pizza Clock!
    fillStrokeCircle(ctx, cx, cy, 44, '#d97706', 3); // crust
    fillStrokeCircle(ctx, cx, cy, 36, '#facc15', 2); // cheese
    // Slice lines
    ctx.strokeStyle = 'rgba(180, 83, 9, 0.55)';
    ctx.lineWidth = 1.6;
    for (let a = 0; a < 4; a++) {
      const ang = (a * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(ang) * 35, cy - Math.sin(ang) * 35);
      ctx.lineTo(cx + Math.cos(ang) * 35, cy + Math.sin(ang) * 35);
      ctx.stroke();
    }
    // Pepperoni discs
    [
      [-14, -14], [16, -12], [-18, 12], [14, 16], [0, -22], [2, 22], [-2, 0]
    ].forEach(([px, py]) => {
      fillStrokeCircle(ctx, cx + px, cy + py, 6.5, '#dc2626', 1.8);
    });
    // Basil leaves
    fillStrokeEllipse(ctx, cx - 10, cy + 2, 5, 3, '#16a34a', 0.4, 1.4);
    fillStrokeEllipse(ctx, cx + 10, cy - 2, 5, 3, '#16a34a', -0.5, 1.4);
  } else {
    // Crisp teal editorial wall clock
    fillStrokeCircle(ctx, cx, cy, 44, '#0f766e', 3);
    fillStrokeCircle(ctx, cx, cy, 36, '#fffdf5', 2);
    // Hour ticks
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI) / 6;
      const inner = i % 3 === 0 ? 25 : 29;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx.lineTo(cx + Math.cos(ang) * 33, cy + Math.sin(ang) * 33);
      ctx.stroke();
    }
  }
  // Animated clock hands on both
  const secAng = t * 0.6;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(-1.1) * 18, cy + Math.sin(-1.1) * 18);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(0.4 + secAng * 0.1) * 26, cy + Math.sin(0.4 + secAng * 0.1) * 26);
  ctx.stroke();
  fillStrokeCircle(ctx, cx, cy, 4, '#ff5a36', 1.8);

  // 5. Kitchen Counters & Mustard Cabinets (back row)
  fillStrokeRect(ctx, 18, 392, 588, 92, '#f4b942', 6, 3);
  // Cabinet doors & handles
  for (let i = 0; i < 4; i++) {
    const dx = 32 + i * 144;
    if (i === 1 || i === 2) continue; // middle is stove
    fillStrokeRect(ctx, dx, 408, 126, 66, '#eab308', 6, 2.2);
    fillStrokeCircle(ctx, dx + (i === 0 ? 110 : 16), 440, 5, '#0f766e', 2);
  }
  // Stove in center
  fillStrokeRect(ctx, 212, 392, 204, 92, '#e2e8f0', 4, 3);
  fillStrokeRect(ctx, 232, 414, 164, 56, '#1e293b', 6, 2.5);
  fillStrokeRect(ctx, 246, 424, 136, 36, '#334155', 4, 2);
  // Oven knobs
  for (let k = 0; k < 4; k++) {
    fillStrokeCircle(ctx, 246 + k * 44, 403, 5.5, '#ff5a36', 2);
  }
  // Countertop slab
  fillStrokeRect(ctx, 12, 380, 600, 16, '#fffdf5', 5, 3);

  // Decorative toaster on far-left counter
  fillStrokeRect(ctx, 36, 344, 54, 36, '#38bdf8', 10, 2.5);
  fillStrokeRect(ctx, 44, 330, 16, 16, '#d97706', 4, 2);
  fillStrokeRect(ctx, 64, 332, 16, 14, '#d97706', 4, 2);
  fillStrokeRect(ctx, 84, 354, 9, 6, '#1e293b', 2, 1.8);

  // 6. DIFF 3: Enamel Kettle Color Shift (Color) at (172, 352)
  const kx = 172;
  const ky = 352;
  const kettleColor = isOdd ? '#d946ef' : '#facc15';
  const kettleStripe = isOdd ? '#fde047' : '#0f766e';
  // Spout
  ctx.fillStyle = kettleColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(kx - 22, ky + 12);
  ctx.lineTo(kx - 42, ky - 12);
  ctx.lineTo(kx - 32, ky - 16);
  ctx.lineTo(kx - 14, ky + 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Handle arch
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(kx + 2, ky - 6, 26, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Kettle body
  ctx.beginPath();
  ctx.moveTo(kx - 28, ky + 28);
  ctx.quadraticCurveTo(kx - 30, ky - 10, kx, ky - 10);
  ctx.quadraticCurveTo(kx + 30, ky - 10, kx + 28, ky + 28);
  ctx.closePath();
  ctx.fillStyle = kettleColor;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  // Band stripe
  fillStrokeRect(ctx, kx - 24, ky + 6, 48, 9, kettleStripe, 3, 2);
  // Lid knob
  fillStrokeCircle(ctx, kx, ky - 13, 6, '#1e293b', 2);
  // Animated steam puff from spout
  const steamOff = (t * 16) % 24;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.beginPath();
  ctx.arc(kx - 44, ky - 22 - steamOff * 0.7, 5 + steamOff * 0.12, 0, Math.PI * 2);
  ctx.fill();

  // 7. DIFF 4: Copper Soup Pot vs Cheeky Purple Octopus (Swap) at (318, 354)
  const ox = 318;
  const oy = 356;
  if (isOdd) {
    // Purple Octopus popping out of the copper pot!
    const wig = Math.sin(t * 3.4) * 5;
    // Waving tentacles behind/around pot
    ctx.strokeStyle = INK;
    ctx.lineCap = 'round';
    [
      [-34, -22, -52, -38 + wig],
      [-26, -12, -48, -6 - wig],
      [34, -22, 54, -36 - wig],
      [26, -12, 48, -4 + wig],
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.lineWidth = 13;
      ctx.strokeStyle = INK;
      ctx.beginPath();
      ctx.moveTo(ox + x1 * 0.5, oy - 4);
      ctx.quadraticCurveTo(ox + x1, oy + y1, ox + x2, oy + y2);
      ctx.stroke();
      ctx.lineWidth = 8.5;
      ctx.strokeStyle = '#9333ea';
      ctx.stroke();
      // Suction cup dot
      fillStrokeCircle(ctx, ox + x2, oy + y2, 3.2, '#f0abfc', 1.2);
    });
    // Octopus bulbous head
    fillStrokeEllipse(ctx, ox, oy - 24 + wig * 0.3, 28, 25, '#9333ea', 0, 2.8);
    // Spots on head
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(ox - 12, oy - 34 + wig * 0.3, 5, 0, Math.PI * 2);
    ctx.arc(ox + 10, oy - 36 + wig * 0.3, 4, 0, Math.PI * 2);
    ctx.fill();
    // Big goofy eyes
    const oblink = isBlinking(t, 1.5);
    drawEye(ctx, ox - 10, oy - 22 + wig * 0.3, 6.2, oblink);
    drawEye(ctx, ox + 10, oy - 22 + wig * 0.3, 6.2, oblink);
    // Cheeky smile
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(ox, oy - 13 + wig * 0.3, 6, 0.15, Math.PI - 0.15);
    ctx.stroke();
  } else {
    // Original steaming lid & wooden ladle
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(ox + 16, oy - 6);
    ctx.lineTo(ox + 34, oy - 44);
    ctx.stroke();
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Steam wisps
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 3;
    for (let s = -1; s <= 1; s++) {
      const sx = ox + s * 16;
      const sy = oy - 26 - ((t * 14 + s * 7) % 18);
      ctx.beginPath();
      ctx.arc(sx, sy, 6, Math.PI * 0.8, Math.PI * 1.9);
      ctx.stroke();
    }
    fillStrokeEllipse(ctx, ox, oy - 12, 34, 9, '#d97706', 0, 2.5);
    fillStrokeCircle(ctx, ox, oy - 22, 6, '#1e293b', 2);
  }
  // Copper pot body (shared base)
  fillStrokeRect(ctx, ox - 36, oy - 10, 72, 34, '#ea580c', 8, 2.8);
  fillStrokeRect(ctx, ox - 44, oy - 4, 10, 12, '#334155', 4, 2.2);
  fillStrokeRect(ctx, ox + 34, oy - 4, 10, 12, '#334155', 4, 2.2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.fillRect(ox - 24, oy - 4, 10, 22);

  // 8. DIFF 5: Knife Block vs T-Rex Pastry Chef (Swap) at (504, 314)
  const tx = 504;
  const ty = 318;
  if (isOdd) {
    // Bright Emerald T-Rex Chef waving a whisk!
    const bob = Math.sin(t * 2.8 + 1) * 3;
    ctx.save();
    ctx.translate(0, bob);
    // Tail
    ctx.fillStyle = '#16a34a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(tx + 18, ty + 48);
    ctx.quadraticCurveTo(tx + 62, ty + 46, tx + 68, ty + 18);
    ctx.quadraticCurveTo(tx + 44, ty + 28, tx + 20, ty + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Body + cream belly
    fillStrokeEllipse(ctx, tx + 6, ty + 32, 30, 34, '#16a34a', 0.1, 2.8);
    fillStrokeEllipse(ctx, tx - 6, ty + 36, 16, 24, '#bbf7d0', 0.1, 2);
    // Cute chef apron
    fillStrokeRect(ctx, tx - 18, ty + 24, 34, 34, '#ffffff', 6, 2.2);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(tx - 18, ty + 24, 34, 7);
    // Tiny arms + whisk
    fillStrokeEllipse(ctx, tx - 24, ty + 26, 12, 6, '#16a34a', -0.4, 2.2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tx - 34, ty + 22);
    ctx.lineTo(tx - 46, ty + 4);
    ctx.stroke();
    fillStrokeEllipse(ctx, tx - 50, ty - 2, 7, 11, '#cbd5e1', -0.4, 2);
    // Big T-Rex snout & head
    fillStrokeRect(ctx, tx - 38, ty - 34, 58, 36, '#22c55e', 12, 2.8);
    // Teeth!
    ctx.fillStyle = '#ffffff';
    for (let z = 0; z < 4; z++) {
      ctx.beginPath();
      ctx.moveTo(tx - 32 + z * 9, ty - 2);
      ctx.lineTo(tx - 28 + z * 9, ty + 6);
      ctx.lineTo(tx - 24 + z * 9, ty - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Eye
    drawEye(ctx, tx - 4, ty - 20, 6.2, isBlinking(t, 2.1));
    // Tall puffy white Chef Hat!
    fillStrokeCircle(ctx, tx - 14, ty - 56, 14, '#ffffff', 2.4);
    fillStrokeCircle(ctx, tx + 2, ty - 60, 16, '#ffffff', 2.4);
    fillStrokeCircle(ctx, tx + 16, ty - 54, 13, '#ffffff', 2.4);
    fillStrokeRect(ctx, tx - 16, ty - 48, 36, 16, '#ffffff', 4, 2.4);
    ctx.restore();
  } else {
    // Original wooden knife block & stacked dishes
    fillStrokeRect(ctx, tx - 36, ty + 24, 46, 38, '#92400e', 6, 2.6);
    // Knife handles
    for (let k = 0; k < 3; k++) {
      fillStrokeRect(ctx, tx - 28 + k * 13, ty + 6, 8, 20, '#1e293b', 3, 2);
    }
    // Stacked plates
    fillStrokeRect(ctx, tx + 18, ty + 52, 48, 10, '#fffdf5', 4, 2.2);
    fillStrokeRect(ctx, tx + 22, ty + 42, 40, 10, '#38bdf8', 4, 2.2);
    fillStrokeRect(ctx, tx + 26, ty + 32, 32, 10, '#fffdf5', 4, 2.2);
    // Fruit jar
    fillStrokeRect(ctx, tx + 28, ty - 2, 28, 34, '#fca5a5', 8, 2.2);
    fillStrokeRect(ctx, tx + 32, ty - 9, 20, 8, '#1e293b', 3, 2);
  }

  // 9. Foreground Breakfast Table / Island (right side) & Stool (center)
  // Wooden kitchen stool at center-bottom (296, 578)
  softShadow(ctx, 296, 634, 46, 11, 0.24);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(272, 578);
  ctx.lineTo(260, 630);
  ctx.moveTo(320, 578);
  ctx.lineTo(332, 630);
  ctx.stroke();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  fillStrokeRect(ctx, 258, 566, 76, 16, '#d97706', 6, 2.6);

  // DIFF 7: Tiny Rubber Duck vs GIANT Bespectacled Duck (Size Bloat) on stool!
  const dx = 296;
  const dy = 566;
  if (isOdd) {
    // MASSIVE 2.8x golden duck with thick red glasses!
    const bob = Math.sin(t * 2.2 + 0.8) * 2.5;
    ctx.save();
    ctx.translate(0, bob);
    fillStrokeEllipse(ctx, dx, dy - 30, 46, 32, '#facc15', 0, 3);
    // Wing
    fillStrokeEllipse(ctx, dx + 12, dy - 26, 20, 13, '#eab308', -0.2, 2.2);
    // Huge head
    fillStrokeCircle(ctx, dx - 16, dy - 66, 28, '#facc15', 3);
    // Orange bill
    fillStrokeEllipse(ctx, dx - 44, dy - 62, 16, 9, '#f97316', 0, 2.6);
    // Thick red hipster spectacles!
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(dx - 24, dy - 70, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(dx - 2, dy - 70, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(dx - 14, dy - 70);
    ctx.lineTo(dx - 12, dy - 70);
    ctx.stroke();
    drawEye(ctx, dx - 24, dy - 70, 4.2, isBlinking(t, 0.9));
    drawEye(ctx, dx - 2, dy - 70, 4.2, isBlinking(t, 0.9));
    ctx.restore();
  } else {
    // Original cute tiny rubber ducky on the stool
    fillStrokeEllipse(ctx, dx, dy - 10, 16, 11, '#facc15', 0, 2.2);
    fillStrokeCircle(ctx, dx - 6, dy - 22, 10, '#facc15', 2.2);
    fillStrokeEllipse(ctx, dx - 16, dy - 21, 6, 3.5, '#f97316', 0, 1.8);
    fillStrokeCircle(ctx, dx - 8, dy - 24, 2, INK, 0);
  }

  // 10. DIFF 6: Woven Bread Basket vs Dapper Tuxedo Penguin (Swap) at (114, 548)
  const px = 114;
  const py = 562;
  softShadow(ctx, px, py + 62, 54, 14, 0.25);
  if (isOdd) {
    // Dapper Penguin in a Tuxedo + Red Bowtie!
    const waddle = Math.sin(t * 2.6) * 0.05;
    ctx.save();
    ctx.translate(px, py + 54);
    ctx.rotate(waddle);
    ctx.translate(-px, -(py + 54));
    // Orange feet
    fillStrokeEllipse(ctx, px - 18, py + 58, 16, 8, '#f97316', 0, 2.5);
    fillStrokeEllipse(ctx, px + 18, py + 58, 16, 8, '#f97316', 0, 2.5);
    // Black tuxedo body
    fillStrokeEllipse(ctx, px, py + 6, 44, 56, '#1e293b', 0, 3);
    // Crisp white shirt front
    fillStrokeEllipse(ctx, px, py + 12, 26, 42, '#ffffff', 0, 2.2);
    // Flippers
    fillStrokeEllipse(ctx, px - 44, py + 10, 12, 30, '#1e293b', 0.28, 2.6);
    fillStrokeEllipse(ctx, px + 44, py + 10, 12, 30, '#1e293b', -0.28, 2.6);
    // Head
    fillStrokeCircle(ctx, px, py - 46, 28, '#1e293b', 3);
    // White cheeks
    fillStrokeCircle(ctx, px - 10, py - 44, 10, '#ffffff', 0);
    fillStrokeCircle(ctx, px + 10, py - 44, 10, '#ffffff', 0);
    // Eyes
    const pblink = isBlinking(t, 3.1);
    drawEye(ctx, px - 10, py - 48, 5.2, pblink);
    drawEye(ctx, px + 10, py - 48, 5.2, pblink);
    // Orange beak
    ctx.fillStyle = '#f97316';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(px - 8, py - 38);
    ctx.lineTo(px + 8, py - 38);
    ctx.lineTo(px, py - 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Bright Red Bowtie!
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(px, py - 18);
    ctx.lineTo(px - 16, py - 26);
    ctx.lineTo(px - 16, py - 10);
    ctx.closePath();
    ctx.moveTo(px, py - 18);
    ctx.lineTo(px + 16, py - 26);
    ctx.lineTo(px + 16, py - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    fillStrokeCircle(ctx, px, py - 18, 4.5, '#ef4444', 2);
    // Tuxedo buttons
    fillStrokeCircle(ctx, px, py + 2, 3, INK, 0);
    fillStrokeCircle(ctx, px, py + 16, 3, INK, 0);
    ctx.restore();
  } else {
    // Original wicker grocery basket with baguettes & greens
    fillStrokeEllipse(ctx, px - 16, py - 10, 11, 34, '#d97706', -0.25, 2.5);
    fillStrokeEllipse(ctx, px + 6, py - 14, 11, 36, '#f59e0b', 0.15, 2.5);
    fillStrokeCircle(ctx, px + 24, py - 4, 16, '#22c55e', 2.4);
    fillStrokeRect(ctx, px - 42, py + 4, 84, 54, '#b45309', 12, 3);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 2;
    for (let y = py + 18; y < py + 54; y += 12) {
      ctx.beginPath();
      ctx.moveTo(px - 38, y);
      ctx.lineTo(px + 38, y);
      ctx.stroke();
    }
  }

  // 11. Foreground Breakfast Island (right) + DIFF 8: Missing Tiered Strawberry Cake (Missing)
  const ix = 408;
  const iy = 548;
  softShadow(ctx, ix + 92, 636, 98, 12, 0.25);
  fillStrokeRect(ctx, ix + 8, iy + 14, 168, 72, '#0f766e', 8, 3);
  fillStrokeRect(ctx, ix + 22, iy + 28, 140, 44, '#14b8a6', 5, 2);
  fillStrokeRect(ctx, ix, iy, 184, 18, '#fffdf5', 6, 3);

  // Decorative coffee mug on island edge
  fillStrokeRect(ctx, ix + 18, iy - 22, 22, 22, '#ff5a36', 5, 2.2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(ix + 40, iy - 11, 6, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  // Cake stand at (504, 548)
  const cakeX = 508;
  fillStrokeRect(ctx, cakeX - 38, iy - 8, 76, 8, '#e2e8f0', 4, 2.2);
  fillStrokeRect(ctx, cakeX - 10, iy - 2, 20, 6, '#cbd5e1', 2, 2);

  if (!isOdd) {
    // Original lush tiered strawberry frosted cake!
    fillStrokeRect(ctx, cakeX - 32, iy - 38, 64, 30, '#fbcfe8', 6, 2.5);
    fillStrokeRect(ctx, cakeX - 22, iy - 62, 44, 24, '#f9a8d4', 6, 2.5);
    // White frosting drips
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cakeX - 20, iy - 36, 7, 0, Math.PI);
    ctx.arc(cakeX - 6, iy - 36, 7, 0, Math.PI);
    ctx.arc(cakeX + 8, iy - 36, 7, 0, Math.PI);
    ctx.arc(cakeX + 22, iy - 36, 7, 0, Math.PI);
    ctx.fill();
    // Bright red strawberries on top
    fillStrokeCircle(ctx, cakeX - 10, iy - 68, 7, '#ef4444', 2);
    fillStrokeCircle(ctx, cakeX + 10, iy - 68, 7, '#ef4444', 2);
    fillStrokeCircle(ctx, cakeX, iy - 74, 8, '#ef4444', 2);
  } else {
    // Odd: Cake completely VANISHED! Only tiny crumbs left on the stand.
    fillStrokeCircle(ctx, cakeX - 14, iy - 11, 2.5, '#f9a8d4', 1);
    fillStrokeCircle(ctx, cakeX + 6, iy - 10, 2.2, '#ef4444', 1);
    fillStrokeCircle(ctx, cakeX + 18, iy - 11, 2, '#f9a8d4', 1);
  }
}

// ============================================================================
// SCENE 2: MIDNIGHT LIBRARY (Prussian Navy & Warm Amber editorial palette)
// ============================================================================
function drawLibraryScene(ctx, isOdd, t) {
  // 1. Deep Prussian navy wallpaper with subtle gold diamond lattice
  ctx.fillStyle = '#1b2f52';
  ctx.fillRect(0, 0, PANEL_W, 470);
  ctx.strokeStyle = 'rgba(245, 183, 0, 0.16)';
  ctx.lineWidth = 1.4;
  for (let y = -40; y < 480; y += 44) {
    for (let x = -40; x < PANEL_W + 40; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x + 22, y);
      ctx.lineTo(x + 44, y + 22);
      ctx.lineTo(x + 22, y + 44);
      ctx.lineTo(x, y + 22);
      ctx.closePath();
      ctx.stroke();
    }
  }
  // Wood wainscoting molding
  fillStrokeRect(ctx, 0, 382, PANEL_W, 92, '#4a2518', 0, 2.5);
  fillStrokeRect(ctx, 0, 376, PANEL_W, 10, '#6d3924', 0, 2.5);

  // 2. Warm Herringbone / Plank Oak Floor + Burgundy Carpet
  ctx.fillStyle = '#8b512c';
  ctx.fillRect(0, 472, PANEL_W, 184);
  ctx.strokeStyle = '#5c3218';
  ctx.lineWidth = 2;
  for (let y = 472; y < PANEL_H; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PANEL_W, y);
    ctx.stroke();
  }
  for (let r = 0; r < 8; r++) {
    const off = (r % 2) * 58;
    for (let x = off; x < PANEL_W; x += 116) {
      ctx.beginPath();
      ctx.moveTo(x, 472 + r * 26);
      ctx.lineTo(x, 472 + (r + 1) * 26);
      ctx.stroke();
    }
  }
  // Ornate woven rug in center
  fillStrokeRect(ctx, 134, 514, 396, 118, '#9f1d35', 10, 3);
  fillStrokeRect(ctx, 152, 528, 360, 90, '#7c1428', 6, 2);
  ctx.strokeStyle = '#f5b700';
  ctx.lineWidth = 2.5;
  roundRect(ctx, 162, 536, 340, 74, 4);
  ctx.stroke();

  // 3. Left & Right Tall Walnut Bookcases packed with colorful books
  const bookPalette = ['#e63946', '#f59e0b', '#10b981', '#38bdf8', '#f472b6', '#facc15', '#a855f7'];
  const drawBookcase = (bx) => {
    fillStrokeRect(ctx, bx, 196, 174, 276, '#5c2d1d', 6, 3);
    for (let shelf = 0; shelf < 3; shelf++) {
      const sy = 210 + shelf * 84;
      fillStrokeRect(ctx, bx + 10, sy, 154, 72, '#3b1b11', 3, 2);
      let cx = bx + 14;
      let idx = shelf * 5 + (bx > 300 ? 3 : 0);
      while (cx < bx + 148) {
        const bw = 13 + ((idx * 7) % 9);
        const bh = 46 + ((idx * 11) % 20);
        if (cx + bw > bx + 162) break;
        fillStrokeRect(ctx, cx, sy + 72 - bh, bw, bh, bookPalette[idx % bookPalette.length], 2, 1.8);
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(cx + 3, sy + 72 - bh + 8, bw - 6, 3);
        cx += bw + 1;
        idx++;
      }
    }
  };
  drawBookcase(26);
  drawBookcase(424);

  // Brass wall sconces & overhead chandelier stem (non-difference props)
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(312, 0);
  ctx.lineTo(312, 34);
  ctx.moveTo(266, 34);
  ctx.lineTo(358, 34);
  ctx.stroke();
  [266, 312, 358].forEach((cx) => {
    fillStrokeCircle(ctx, cx, 26, 7, '#fef08a', 2);
  });
  [222, 402].forEach((sx) => {
    fillStrokeRect(ctx, sx - 6, 236, 12, 26, '#d97706', 4, 2);
    fillStrokeCircle(ctx, sx, 224, 12, '#fef08a', 2.2);
  });
  // Rolling brass library ladder leaning on right bookcase (non-difference prop)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(570, 206);
  ctx.lineTo(598, 468);
  ctx.moveTo(588, 206);
  ctx.lineTo(616, 468);
  ctx.stroke();
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  for (let r = 0; r < 6; r++) {
    const ry = 236 + r * 38;
    const rx = 573 + r * 4.2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 18, ry);
    ctx.stroke();
  }

  // 4. DIFF 1: Antique Globe vs Wizard Snowy Owl on Left Bookcase (Swap) at (112, 148)
  const gx = 112;
  const gy = 152;
  if (isOdd) {
    // Wide-eyed Snowy Owl wearing a Starry Wizard Hat!
    const bob = Math.sin(t * 2.5) * 2.5;
    ctx.save();
    ctx.translate(0, bob);
    // Feet
    fillStrokeEllipse(ctx, gx - 12, gy + 40, 8, 4, '#f59e0b', 0, 2);
    fillStrokeEllipse(ctx, gx + 12, gy + 40, 8, 4, '#f59e0b', 0, 2);
    // Plump white owl body
    fillStrokeEllipse(ctx, gx, gy + 8, 30, 34, '#f8fafc', 0, 2.8);
    // Speckled chest feathers
    ctx.fillStyle = '#94a3b8';
    [-12, 0, 12, -6, 6].forEach((fx, i) => {
      ctx.beginPath();
      ctx.arc(gx + fx, gy + 12 + (i > 2 ? 12 : 0), 3, 0, Math.PI * 2);
      ctx.fill();
    });
    // Wings
    fillStrokeEllipse(ctx, gx - 28, gy + 10, 9, 22, '#e2e8f0', 0.2, 2.4);
    fillStrokeEllipse(ctx, gx + 28, gy + 10, 9, 22, '#e2e8f0', -0.2, 2.4);
    // Big round eyes + golden beak
    const ob = isBlinking(t, 1.2);
    drawEye(ctx, gx - 11, gy - 8, 8, ob);
    drawEye(ctx, gx + 11, gy - 8, 8, ob);
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx - 5, gy - 2);
    ctx.lineTo(gx + 5, gy - 2);
    ctx.lineTo(gx, gy + 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pointy purple starry wizard hat!
    fillStrokeEllipse(ctx, gx, gy - 24, 34, 8, '#7c3aed', 0, 2.4);
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.moveTo(gx - 22, gy - 24);
    ctx.lineTo(gx + 4, gy - 70);
    ctx.lineTo(gx + 22, gy - 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    fillStrokeCircle(ctx, gx + 2, gy - 44, 4.5, '#facc15', 1.4);
    fillStrokeCircle(ctx, gx - 8, gy - 32, 3, '#facc15', 1.2);
    ctx.restore();
  } else {
    // Original antique brass globe
    fillStrokeRect(ctx, gx - 20, gy + 34, 40, 10, '#b45309', 4, 2.4);
    fillStrokeRect(ctx, gx - 5, gy + 20, 10, 16, '#d97706', 2, 2);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(gx, gy - 6, 32, -0.7, 2.2);
    ctx.stroke();
    fillStrokeCircle(ctx, gx, gy - 6, 26, '#38bdf8', 2.6);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(gx - 8, gy - 12, 10, 0, Math.PI * 2);
    ctx.arc(gx + 10, gy + 2, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. DIFF 2: Scholar Portrait vs Grumpy Monocle Cat Portrait (Pattern) at (312, 146)
  const px = 312;
  const py = 148;
  softShadow(ctx, px + 4, py + 6, 56, 66, 0.25);
  fillStrokeRect(ctx, px - 54, py - 64, 108, 128, '#d97706', 10, 3);
  fillStrokeRect(ctx, px - 42, py - 52, 84, 104, '#1e3a5f', 5, 2.2);
  if (isOdd) {
    // Grumpy Ginger Cat with Monocle & Cravat!
    fillStrokeEllipse(ctx, px, py + 30, 30, 22, '#991b1b', 0, 2.2); // velvet jacket
    // Cat ears
    ctx.fillStyle = '#f97316';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(px - 24, py - 14);
    ctx.lineTo(px - 28, py - 42);
    ctx.lineTo(px - 6, py - 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px + 24, py - 14);
    ctx.lineTo(px + 28, py - 42);
    ctx.lineTo(px + 6, py - 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cat face
    fillStrokeCircle(ctx, px, py - 4, 26, '#f97316', 2.6);
    fillStrokeEllipse(ctx, px, py + 4, 13, 9, '#ffedd5', 0, 1.8);
    drawEye(ctx, px - 10, py - 8, 5, isBlinking(t, 2.6));
    drawEye(ctx, px + 10, py - 8, 5, isBlinking(t, 2.6));
    // Golden monocle on right eye!
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(px + 10, py - 8, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px + 19, py - 6);
    ctx.lineTo(px + 24, py + 24);
    ctx.stroke();
    // Grumpy frown + whiskers
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py + 10, 6, Math.PI + 0.3, -0.3);
    ctx.stroke();
  } else {
    // Dignified Bearded Scholar Portrait
    fillStrokeEllipse(ctx, px, py + 32, 32, 22, '#0f766e', 0, 2.2);
    fillStrokeCircle(ctx, px, py - 6, 22, '#fde68a', 2.4);
    // White curly hair & beard
    fillStrokeCircle(ctx, px - 20, py - 10, 9, '#e2e8f0', 2);
    fillStrokeCircle(ctx, px + 20, py - 10, 9, '#e2e8f0', 2);
    fillStrokeEllipse(ctx, px, py + 12, 18, 14, '#e2e8f0', 0, 2);
    fillStrokeCircle(ctx, px - 7, py - 8, 2.5, INK, 0);
    fillStrokeCircle(ctx, px + 7, py - 8, 2.5, INK, 0);
  }

  // 6. DIFF 3: Stacked Books vs Hot-Pink Reading Flamingo on Right Bookcase (Swap) at (514, 148)
  const fx = 514;
  const fy = 152;
  if (isOdd) {
    // Hot-pink Flamingo perched on one leg holding an open book!
    const sway = Math.sin(t * 2.3) * 3;
    ctx.save();
    ctx.translate(sway, 0);
    // Long legs
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 10);
    ctx.lineTo(fx, fy + 44);
    ctx.moveTo(fx + 6, fy + 10);
    ctx.lineTo(fx + 22, fy + 24);
    ctx.lineTo(fx + 8, fy + 28);
    ctx.stroke();
    // Pink body
    fillStrokeEllipse(ctx, fx + 4, fy + 2, 26, 17, '#ec4899', -0.15, 2.6);
    // Curved neck
    ctx.strokeStyle = INK;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fx - 12, fy - 4);
    ctx.bezierCurveTo(fx - 26, fy - 24, fx + 12, fy - 38, fx - 6, fy - 50);
    ctx.stroke();
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 6.5;
    ctx.stroke();
    // Head + black-tipped beak
    fillStrokeCircle(ctx, fx - 10, fy - 52, 11, '#ec4899', 2.4);
    fillStrokeEllipse(ctx, fx - 22, fy - 48, 8, 4.5, '#1e293b', 0.4, 2);
    drawEye(ctx, fx - 12, fy - 54, 3.6, isBlinking(t, 0.7));
    // Open turquoise book under wing!
    fillStrokeRect(ctx, fx - 38, fy - 24, 26, 18, '#14b8a6', 3, 2);
    ctx.restore();
  } else {
    // Original neatly stacked antique books + hourglass
    fillStrokeRect(ctx, fx - 38, fy + 26, 68, 16, '#b91c1c', 3, 2.4);
    fillStrokeRect(ctx, fx - 32, fy + 10, 56, 16, '#0f766e', 3, 2.4);
    fillStrokeRect(ctx, fx - 24, fy - 6, 42, 16, '#f59e0b', 3, 2.4);
    // Brass hourglass
    fillStrokeRect(ctx, fx + 36, fy + 36, 22, 6, '#d97706', 2, 2);
    fillStrokeRect(ctx, fx + 36, fy + 2, 22, 6, '#d97706', 2, 2);
    fillStrokeEllipse(ctx, fx + 47, fy + 22, 8, 13, '#fef3c7', 0, 2);
  }

  // 7. Central Reading Desk (Emerald Felt Top)
  const dx = 186;
  const dy = 414;
  softShadow(ctx, dx + 136, 514, 146, 14, 0.25);
  fillStrokeRect(ctx, dx + 10, dy + 16, 252, 84, '#5c2d1d', 6, 3);
  fillStrokeRect(ctx, dx + 22, dy + 28, 72, 28, '#7c3f29', 4, 2);
  fillStrokeRect(ctx, dx + 22, dy + 62, 72, 28, '#7c3f29', 4, 2);
  fillStrokeRect(ctx, dx + 178, dy + 28, 72, 28, '#7c3f29', 4, 2);
  fillStrokeRect(ctx, dx + 178, dy + 62, 72, 28, '#7c3f29', 4, 2);
  // Desk top
  fillStrokeRect(ctx, dx, dy, 272, 20, '#15803d', 5, 3);

  // 8. DIFF 5: Open Atlas vs Snoozing Orange Baby Dragon on Desk (Swap) at (312, 392)
  const drX = 312;
  const drY = 408;
  if (isOdd) {
    // Cute snoozing orange baby dragon with green wings & smoke puffs!
    const breathe = Math.sin(t * 2.4) * 2;
    fillStrokeEllipse(ctx, drX + 22, drY - 22 + breathe, 18, 12, '#10b981', -0.4, 2.4); // wing
    fillStrokeEllipse(ctx, drX, drY - 10, 38, 22 + breathe * 0.6, '#f97316', 0, 2.8);
    // Curled tail with spade tip
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(drX + 32, drY - 6);
    ctx.quadraticCurveTo(drX + 58, drY - 12, drX + 52, drY - 30);
    ctx.stroke();
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    // Dragon head resting on paws
    fillStrokeEllipse(ctx, drX - 28, drY - 16, 20, 16, '#fb923c', 0, 2.6);
    // Horns
    fillStrokeCircle(ctx, drX - 18, drY - 32, 4.5, '#fde047', 1.8);
    fillStrokeCircle(ctx, drX - 28, drY - 33, 4.5, '#fde047', 1.8);
    // Closed happy sleeping eye
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(drX - 30, drY - 16, 5, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // Floating smoke ring
    const puff = (t * 18) % 28;
    ctx.strokeStyle = `rgba(226, 232, 240, ${1 - puff / 30})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(drX - 50, drY - 22 - puff, 5 + puff * 0.18, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Original open leather ledger + quill inkpot
    fillStrokeRect(ctx, drX - 44, drY - 14, 44, 16, '#fef3c7', 3, 2.2);
    fillStrokeRect(ctx, drX, drY - 14, 44, 16, '#fffbeb', 3, 2.2);
    fillStrokeCircle(ctx, drX + 52, drY - 8, 9, '#1e293b', 2);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(drX + 52, drY - 14);
    ctx.lineTo(drX + 66, drY - 38);
    ctx.stroke();
  }

  // 9. DIFF 6: Missing Emerald Banker's Lamp on Right Desk Edge (Missing) at (424, 386)
  const lx = 424;
  const ly = 414;
  if (!isOdd) {
    fillStrokeRect(ctx, lx - 16, ly - 8, 32, 8, '#d97706', 3, 2.2);
    fillStrokeRect(ctx, lx - 4, ly - 44, 8, 38, '#f59e0b', 2, 2);
    // Iconic green glass banker shade
    fillStrokeRect(ctx, lx - 24, ly - 60, 48, 20, '#10b981', 8, 2.6);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.beginPath();
    ctx.moveTo(lx - 20, ly - 40);
    ctx.lineTo(lx - 34, ly);
    ctx.lineTo(lx + 34, ly);
    ctx.lineTo(lx + 20, ly - 40);
    ctx.closePath();
    ctx.fill();
  } else {
    // Lamp vanished — empty felt coaster remains
    fillStrokeEllipse(ctx, lx, ly - 2, 16, 4, '#0f5132', 0, 1.6);
  }

  // 10. DIFF 4: Velvet Reading Armchair Color Shift (Color) at (104, 488)
  const ax = 104;
  const ay = 492;
  const chairMain = isOdd ? '#84cc16' : '#dc2626';
  const chairDark = isOdd ? '#4d7c0f' : '#991b1b';
  softShadow(ctx, ax, ay + 66, 62, 14, 0.28);
  // Chair legs
  fillStrokeRect(ctx, ax - 44, ay + 40, 12, 26, '#3b1b11', 3, 2.2);
  fillStrokeRect(ctx, ax + 32, ay + 40, 12, 26, '#3b1b11', 3, 2.2);
  // High wingback
  fillStrokeRect(ctx, ax - 48, ay - 62, 96, 86, chairMain, 22, 3);
  fillStrokeRect(ctx, ax - 32, ay - 46, 64, 58, chairDark, 14, 2);
  // Seat cushion
  fillStrokeRect(ctx, ax - 54, ay + 4, 108, 40, chairMain, 12, 3);
  // Rolled armrests
  fillStrokeCircle(ctx, ax - 48, ay + 8, 16, chairDark, 2.6);
  fillStrokeCircle(ctx, ax + 48, ay + 8, 16, chairDark, 2.6);

  // 11. DIFF 7: Footstool Teacup Bloated 3x (Size) at (232, 578)
  const mx = 232;
  const my = 594;
  softShadow(ctx, mx, my + 24, 44, 10, 0.24);
  fillStrokeRect(ctx, mx - 38, my, 76, 22, '#6d3924', 6, 2.6);
  if (isOdd) {
    // GIANT cauldron-sized steaming porcelain mug!
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(mx + 34, my - 30, 18, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    fillStrokeRect(ctx, mx - 36, my - 64, 72, 64, '#38bdf8', 12, 3);
    fillStrokeRect(ctx, mx - 36, my - 40, 72, 14, '#fef08a', 0, 2);
    // Animated steam curls
    const st = (t * 16) % 20;
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx - 12, my - 70 - st * 0.4);
    ctx.lineTo(mx - 12, my - 88 - st * 0.4);
    ctx.moveTo(mx + 12, my - 74 - st * 0.4);
    ctx.lineTo(mx + 12, my - 92 - st * 0.4);
    ctx.stroke();
  } else {
    // Normal tiny teacup on saucer
    fillStrokeEllipse(ctx, mx, my - 2, 18, 4, '#f8fafc', 0, 1.8);
    fillStrokeRect(ctx, mx - 12, my - 18, 24, 16, '#38bdf8', 5, 2.2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(mx + 13, my - 10, 5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  }

  // 12. DIFF 8: Tied Newspaper Stack vs Waving Astronaut on Carpet (Swap) at (474, 558)
  const sx = 474;
  const sy = 568;
  softShadow(ctx, sx, sy + 52, 46, 12, 0.28);
  if (isOdd) {
    // White-suited Astronaut waving from the library rug!
    const floatY = Math.sin(t * 2.5) * 4;
    ctx.save();
    ctx.translate(0, floatY);
    // Boots
    fillStrokeRect(ctx, sx - 24, sy + 32, 18, 16, '#334155', 5, 2.4);
    fillStrokeRect(ctx, sx + 6, sy + 32, 18, 16, '#334155', 5, 2.4);
    // Backpack
    fillStrokeRect(ctx, sx - 32, sy - 24, 64, 46, '#cbd5e1', 10, 2.4);
    // White spacesuit torso
    fillStrokeRect(ctx, sx - 24, sy - 20, 48, 54, '#f8fafc', 12, 2.8);
    // Chest control panel
    fillStrokeRect(ctx, sx - 12, sy - 6, 24, 16, '#334155', 4, 2);
    fillStrokeCircle(ctx, sx - 5, sy + 2, 3, '#ef4444', 0);
    fillStrokeCircle(ctx, sx + 5, sy + 2, 3, '#22c55e', 0);
    // Waving arm
    ctx.strokeStyle = INK;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx + 24, sy - 8);
    ctx.lineTo(sx + 44, sy - 30 + Math.sin(t * 5) * 6);
    ctx.stroke();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 8;
    ctx.stroke();
    // Big round helmet + golden reflective visor!
    fillStrokeCircle(ctx, sx, sy - 42, 25, '#f8fafc', 2.8);
    fillStrokeEllipse(ctx, sx, sy - 42, 18, 14, '#f59e0b', 0, 2.4);
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.ellipse(sx - 6, sy - 46, 5, 3, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Original neatly tied stack of vintage newspapers
    fillStrokeRect(ctx, sx - 38, sy + 24, 76, 16, '#e2e8f0', 3, 2.4);
    fillStrokeRect(ctx, sx - 34, sy + 10, 68, 14, '#f1f5f9', 3, 2.4);
    fillStrokeRect(ctx, sx - 30, sy - 4, 60, 14, '#fef3c7', 3, 2.4);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 6);
    ctx.lineTo(sx, sy + 42);
    ctx.stroke();
  }
}

// ============================================================================
// SCENE 3: SUNNY BOARDWALK (Turquoise Sea & Golden Sand editorial palette)
// ============================================================================
function drawBoardwalkScene(ctx, isOdd, t) {
  // 1. Crisp turquoise summer sky with horizontal sunbeam stripes
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, 0, PANEL_W, 210);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  for (let y = 18; y < 200; y += 32) {
    ctx.fillRect(0, y, PANEL_W, 12);
  }
  // Radiant golden sun (top-right decorative)
  fillStrokeCircle(ctx, 548, 86, 32, '#facc15', 2.8);
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + t * 0.25;
    ctx.beginPath();
    ctx.moveTo(548 + Math.cos(a) * 38, 86 + Math.sin(a) * 38);
    ctx.lineTo(548 + Math.cos(a) * 48, 86 + Math.sin(a) * 48);
    ctx.stroke();
  }
  // Fluffy clouds (center decorative)
  ctx.fillStyle = '#ffffff';
  [258, 412].forEach((cx, idx) => {
    const cy = idx === 0 ? 74 : 104;
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy - 6, 22, 0, Math.PI * 2);
    ctx.arc(cx + 44, cy, 16, 0, Math.PI * 2);
    ctx.fill();
  });

  // 2. Deep turquoise ocean with animated white wave crests
  ctx.fillStyle = '#0d9488';
  ctx.fillRect(0, 206, PANEL_W, 114);
  ctx.strokeStyle = '#99f6e4';
  ctx.lineWidth = 3;
  for (let row = 0; row < 3; row++) {
    const wy = 230 + row * 32;
    const shift = Math.sin(t * 2 + row) * 8;
    for (let x = 20; x < PANEL_W; x += 96) {
      ctx.beginPath();
      ctx.arc(x + shift, wy, 18, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
  }
  // Distant sailboat & seagulls (decorative)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  [[322, 66], [352, 54], [472, 134]].forEach(([gx, gy]) => {
    ctx.beginPath();
    ctx.arc(gx - 7, gy, 7, Math.PI * 1.15, Math.PI * 1.9);
    ctx.arc(gx + 7, gy, 7, Math.PI * 1.1, Math.PI * 1.85);
    ctx.stroke();
  });
  fillStrokeRect(ctx, 212, 198, 42, 12, '#ef4444', 4, 2);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(232, 198);
  ctx.lineTo(232, 162);
  ctx.lineTo(256, 194);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Small striped lifeguard hut on far-left shoreline (decorative)
  fillStrokeRect(ctx, 22, 276, 56, 46, '#fffdf5', 4, 2.4);
  fillStrokeRect(ctx, 36, 276, 14, 46, '#0ea5e9', 0, 1.6);
  fillStrokeRect(ctx, 64, 276, 14, 46, '#0ea5e9', 0, 1.6);
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(14, 278);
  ctx.lineTo(50, 246);
  ctx.lineTo(86, 278);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 3. Golden dotted sand beach
  ctx.fillStyle = '#f4c974';
  ctx.fillRect(0, 316, PANEL_W, 178);
  ctx.fillStyle = 'rgba(180, 83, 9, 0.22)';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 18; c++) {
      ctx.beginPath();
      ctx.arc(16 + c * 36 + (r % 2) * 18, 332 + r * 28, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // White shoreline foam
  ctx.fillStyle = '#fffdf5';
  for (let x = 0; x <= PANEL_W; x += 48) {
    ctx.beginPath();
    ctx.arc(x, 318, 26, 0, Math.PI);
    ctx.fill();
  }

  // 4. Weathered Wooden Boardwalk Deck (bottom foreground)
  ctx.fillStyle = '#a16236';
  ctx.fillRect(0, 494, PANEL_W, 162);
  ctx.strokeStyle = '#5c3218';
  ctx.lineWidth = 2.4;
  for (let y = 494; y < PANEL_H; y += 27) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PANEL_W, y);
    ctx.stroke();
  }
  for (let x = 52; x < PANEL_W; x += 104) {
    ctx.beginPath();
    ctx.moveTo(x, 494);
    ctx.lineTo(x, PANEL_H);
    ctx.stroke();
  }
  // Boardwalk railing posts
  fillStrokeRect(ctx, 0, 486, PANEL_W, 12, '#c27b48', 0, 2.6);
  for (let x = 22; x < PANEL_W; x += 145) {
    fillStrokeRect(ctx, x, 468, 16, 34, '#8b4d24', 3, 2.2);
  }
  // Decorative striped beach ball + starfish
  fillStrokeCircle(ctx, 224, 460, 18, '#ffffff', 2.2);
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(224, 460, 17, -0.5, 0.9);
  ctx.lineTo(224, 460);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3b82f6';
  ctx.beginPath();
  ctx.arc(224, 460, 17, 1.8, 3.1);
  ctx.lineTo(224, 460);
  ctx.closePath();
  ctx.fill();

  // 5. DIFF 1: Hot Air Balloon vs Chrome UFO with Alien (Swap) at (118, 118)
  const ux = 118;
  const uy = 116 + Math.sin(t * 2.4) * 5;
  if (isOdd) {
    // Chrome Flying Saucer + Waving Lime Alien!
    // Tractor glow beam (flat crisp polygon)
    ctx.fillStyle = 'rgba(134, 239, 172, 0.35)';
    ctx.beginPath();
    ctx.moveTo(ux - 22, uy + 14);
    ctx.lineTo(ux - 42, uy + 62);
    ctx.lineTo(ux + 42, uy + 62);
    ctx.lineTo(ux + 22, uy + 14);
    ctx.closePath();
    ctx.fill();
    // Glass dome + green alien
    fillStrokeCircle(ctx, ux, uy - 12, 24, '#bae6fd', 2.6);
    fillStrokeCircle(ctx, ux, uy - 10, 12, '#4ade80', 2);
    fillStrokeCircle(ctx, ux - 4, uy - 12, 3, INK, 0);
    fillStrokeCircle(ctx, ux + 4, uy - 12, 3, INK, 0);
    // Metallic saucer rim
    fillStrokeEllipse(ctx, ux, uy + 6, 48, 16, '#94a3b8', 0, 2.8);
    // Blinking rim lights
    [-26, 0, 26].forEach((lx, i) => {
      fillStrokeCircle(ctx, ux + lx, uy + 6, 5, i % 2 === 0 ? '#facc15' : '#ef4444', 1.6);
    });
  } else {
    // Classic Red & Yellow Striped Hot Air Balloon
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ux - 10, uy + 18);
    ctx.lineTo(ux - 8, uy + 36);
    ctx.moveTo(ux + 10, uy + 18);
    ctx.lineTo(ux + 8, uy + 36);
    ctx.stroke();
    fillStrokeRect(ctx, ux - 12, uy + 34, 24, 16, '#b45309', 4, 2.2);
    fillStrokeCircle(ctx, ux, uy - 10, 34, '#ef4444', 2.8);
    fillStrokeEllipse(ctx, ux, uy - 10, 14, 34, '#facc15', 0, 2.2);
  }

  // 6. DIFF 2: Floating Buoy vs Grinning Shark in Shades (Swap) at (508, 250)
  const sx = 508;
  const sy = 262;
  if (isOdd) {
    // Huge Grinning Steel-Blue Shark wearing Neon Red Sunglasses!
    const bob = Math.sin(t * 2.8) * 4;
    ctx.save();
    ctx.translate(0, bob);
    // Dorsal fin behind
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(sx + 20, sy - 10);
    ctx.lineTo(sx + 54, sy - 46);
    ctx.lineTo(sx + 48, sy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Shark head emerging vertically
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.arc(sx, sy - 8, 42, Math.PI, 0);
    ctx.lineTo(sx + 42, sy + 20);
    ctx.lineTo(sx - 42, sy + 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // White belly & open grinning jaws
    fillStrokeEllipse(ctx, sx, sy + 6, 30, 18, '#f8fafc', 0, 2.2);
    fillStrokeEllipse(ctx, sx, sy + 4, 24, 12, '#991b1b', 0, 2);
    // Zigzag sharp white teeth
    ctx.fillStyle = '#ffffff';
    for (let z = -16; z <= 12; z += 8) {
      ctx.beginPath();
      ctx.moveTo(sx + z, sy - 5);
      ctx.lineTo(sx + z + 4, sy + 3);
      ctx.lineTo(sx + z + 8, sy - 5);
      ctx.closePath();
      ctx.fill();
    }
    // Cool Neon Red Sunglasses!
    fillStrokeRect(ctx, sx - 32, sy - 30, 28, 16, '#ef4444', 4, 2.4);
    fillStrokeRect(ctx, sx + 4, sy - 30, 28, 16, '#ef4444', 4, 2.4);
    fillStrokeRect(ctx, sx - 4, sy - 25, 8, 5, INK, 0, 0);
    // Splash ring
    fillStrokeEllipse(ctx, sx, sy + 20, 52, 9, '#e0f2fe', 0, 2);
    ctx.restore();
  } else {
    // Original red-and-white striped navigation buoy
    const tilt = Math.sin(t * 2) * 0.06;
    ctx.save();
    ctx.translate(sx, sy + 14);
    ctx.rotate(tilt);
    fillStrokeEllipse(ctx, 0, 4, 34, 12, '#ef4444', 0, 2.6);
    fillStrokeRect(ctx, -18, -32, 36, 36, '#ffffff', 6, 2.6);
    fillStrokeRect(ctx, -18, -20, 36, 12, '#ef4444', 0, 2);
    fillStrokeCircle(ctx, 0, -40, 8, '#facc15', 2.2);
    ctx.restore();
  }

  // 7. DIFF 3: Beach Umbrella Pattern Swap (Stripes vs Purple Polka-Dots) at (270, 274)
  const bx = 270;
  const by = 282;
  // Pole
  fillStrokeRect(ctx, bx - 4, by, 8, 108, '#e2e8f0', 2, 2.2);
  ctx.save();
  ctx.beginPath();
  ctx.arc(bx, by + 6, 76, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = isOdd ? '#9333ea' : '#ef4444';
  ctx.fill();
  ctx.clip();
  if (isOdd) {
    // Vivid Yellow Polka Dots!
    ctx.fillStyle = '#facc15';
    [
      [-48, -16], [-18, -42], [20, -44], [50, -16], [-18, -10], [22, -12], [0, -28]
    ].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(bx + dx, by + dy, 10, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Classic Red & Cream Stripes
    ctx.fillStyle = '#fffdf5';
    ctx.beginPath();
    ctx.moveTo(bx, by - 72);
    ctx.lineTo(bx - 32, by + 10);
    ctx.lineTo(bx - 8, by + 10);
    ctx.closePath();
    ctx.moveTo(bx, by - 72);
    ctx.lineTo(bx + 8, by + 10);
    ctx.lineTo(bx + 32, by + 10);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(bx, by + 6, 76, Math.PI, 0);
  ctx.closePath();
  ctx.stroke();
  fillStrokeCircle(ctx, bx, by - 72, 6, '#facc15', 2);

  // 8. DIFF 4: Picnic Cooler Color Shift (Cobalt Blue -> Electric Lime) at (114, 396)
  const cx = 114;
  const cy = 398;
  softShadow(ctx, cx, cy + 36, 54, 10, 0.22);
  const coolerBody = isOdd ? '#84cc16' : '#2563eb';
  fillStrokeRect(ctx, cx - 44, cy - 16, 88, 52, coolerBody, 8, 2.8);
  fillStrokeRect(ctx, cx - 48, cy - 28, 96, 16, '#ffffff', 6, 2.8);
  fillStrokeRect(ctx, cx - 14, cy - 12, 28, 9, '#cbd5e1', 3, 2);
  // Decorative soda can on top
  fillStrokeRect(ctx, cx + 16, cy - 48, 16, 22, '#ef4444', 3, 2);

  // 9. DIFF 5: Sandcastle vs Medieval Silver Knight (Swap) at (358, 412)
  const kx = 358;
  const ky = 424;
  softShadow(ctx, kx, ky + 34, 58, 12, 0.22);
  // Sandcastle base wall (shared)
  fillStrokeRect(ctx, kx - 48, ky - 4, 96, 38, '#e6b15c', 4, 2.6);
  fillStrokeRect(ctx, kx - 14, ky + 8, 28, 26, '#78350f', 10, 2.2);
  if (isOdd) {
    // Shiny Silver Medieval Knight with Red Plume standing atop the castle!
    const bob = Math.sin(t * 2.5) * 2.5;
    ctx.save();
    ctx.translate(0, bob);
    // Shield & Sword
    fillStrokeRect(ctx, kx - 48, ky - 44, 26, 36, '#ef4444', 8, 2.4);
    fillStrokeRect(ctx, kx - 40, ky - 34, 10, 16, '#facc15', 2, 1.6);
    // Sword raised
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(kx + 36, ky - 16);
    ctx.lineTo(kx + 50, ky - 64);
    ctx.stroke();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    // Armor chest
    fillStrokeRect(ctx, kx - 22, ky - 44, 44, 44, '#94a3b8', 8, 2.8);
    // Knight helmet + red feather plume
    fillStrokeEllipse(ctx, kx, ky - 82, 20, 10, '#ef4444', -0.2, 2.4);
    fillStrokeRect(ctx, kx - 20, ky - 74, 40, 34, '#cbd5e1', 10, 2.8);
    fillStrokeRect(ctx, kx - 14, ky - 60, 28, 6, INK, 2, 0);
    ctx.restore();
  } else {
    // Original three sandcastle turrets with little flags
    fillStrokeRect(ctx, kx - 44, ky - 36, 26, 34, '#eab863', 3, 2.4);
    fillStrokeRect(ctx, kx + 18, ky - 36, 26, 34, '#eab863', 3, 2.4);
    fillStrokeRect(ctx, kx - 16, ky - 54, 32, 52, '#f2c777', 3, 2.4);
    // Red triangular flags
    [-31, 0, 31].forEach((fx, i) => {
      const fy = i === 1 ? ky - 54 : ky - 36;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(kx + fx, fy);
      ctx.lineTo(kx + fx, fy - 24);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(kx + fx, fy - 24);
      ctx.lineTo(kx + fx + 18, fy - 18);
      ctx.lineTo(kx + fx, fy - 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
  }

  // 10. DIFF 6: Tiny Beach Crab Bloated to Giant Crab (Size) at (520, 424)
  const crX = 520;
  const crY = 432;
  if (isOdd) {
    // MASSIVE 3x Red Crab snapping giant claws!
    const snap = Math.sin(t * 4) * 4;
    softShadow(ctx, crX, crY + 26, 56, 12, 0.24);
    // Legs
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    [-1, 1].forEach((side) => {
      for (let l = 0; l < 3; l++) {
        ctx.beginPath();
        ctx.moveTo(crX + side * 32, crY + l * 8);
        ctx.lineTo(crX + side * 56, crY + 8 + l * 9);
        ctx.stroke();
      }
    });
    // Giant snapping claws
    fillStrokeCircle(ctx, crX - 44, crY - 34 + snap, 18, '#ef4444', 2.8);
    fillStrokeCircle(ctx, crX + 44, crY - 34 - snap, 18, '#ef4444', 2.8);
    // Huge shell
    fillStrokeEllipse(ctx, crX, crY, 44, 28, '#ef4444', 0, 3);
    // Tall eye stalks
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(crX - 14, crY - 24);
    ctx.lineTo(crX - 18, crY - 44);
    ctx.moveTo(crX + 14, crY - 24);
    ctx.lineTo(crX + 18, crY - 44);
    ctx.stroke();
    drawEye(ctx, crX - 18, crY - 46, 7, isBlinking(t, 1.8));
    drawEye(ctx, crX + 18, crY - 46, 7, isBlinking(t, 1.8));
  } else {
    // Cute tiny red crab + blue sand pail
    fillStrokeRect(ctx, crX + 16, crY - 12, 28, 28, '#38bdf8', 5, 2.2);
    fillStrokeEllipse(ctx, crX - 14, crY + 8, 15, 10, '#ef4444', 0, 2.2);
    fillStrokeCircle(ctx, crX - 24, crY - 2, 5, '#ef4444', 1.8);
    fillStrokeCircle(ctx, crX - 4, crY - 2, 5, '#ef4444', 1.8);
    fillStrokeCircle(ctx, crX - 18, crY + 4, 2, INK, 0);
    fillStrokeCircle(ctx, crX - 10, crY + 4, 2, INK, 0);
  }

  // 11. DIFF 7: Missing Yellow Surfboard on Boardwalk (Missing) at (120, 566)
  const sfx = 120;
  const sfy = 568;
  if (!isOdd) {
    softShadow(ctx, sfx, sfy + 42, 74, 12, 0.25);
    fillStrokeEllipse(ctx, sfx, sfy, 78, 24, '#facc15', -0.08, 3);
    ctx.strokeStyle = '#ff5a36';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(sfx - 68, sfy + 5);
    ctx.lineTo(sfx + 68, sfy - 5);
    ctx.stroke();
    fillStrokeCircle(ctx, sfx, sfy, 9, '#0d9488', 2);
  } else {
    // Only a pair of tiny flip-flops left where the surfboard sat!
    fillStrokeEllipse(ctx, sfx - 12, sfy + 22, 12, 6, '#ff5a36', 0.2, 2);
    fillStrokeEllipse(ctx, sfx + 14, sfy + 24, 12, 6, '#ff5a36', -0.2, 2);
  }

  // 12. DIFF 8: Beach Deck Chair vs Ice-Cream Eating Llama (Swap) at (438, 560)
  const lx = 438;
  const ly = 566;
  softShadow(ctx, lx, ly + 56, 62, 14, 0.26);
  if (isOdd) {
    // Fluffy White Llama wearing a straw sunhat eating a giant triple-scoop cone!
    const bob = Math.sin(t * 2.6 + 0.5) * 3;
    ctx.save();
    ctx.translate(0, bob);
    // Legs
    fillStrokeRect(ctx, lx - 34, ly + 18, 14, 38, '#fef3c7', 5, 2.5);
    fillStrokeRect(ctx, lx + 16, ly + 18, 14, 38, '#fef3c7', 5, 2.5);
    // Fluffy wool body
    fillStrokeEllipse(ctx, lx - 4, ly + 8, 44, 28, '#fffdf5', 0, 2.8);
    // Tall fluffy neck
    fillStrokeRect(ctx, lx - 42, ly - 58, 28, 66, '#fffdf5', 12, 2.8);
    // Tall llama ears
    fillStrokeEllipse(ctx, lx - 36, ly - 76, 6, 15, '#fffdf5', -0.2, 2.4);
    fillStrokeEllipse(ctx, lx - 20, ly - 76, 6, 15, '#fffdf5', 0.2, 2.4);
    // Head + snout
    fillStrokeEllipse(ctx, lx - 32, ly - 56, 22, 16, '#fffdf5', 0, 2.6);
    drawEye(ctx, lx - 36, ly - 58, 4.5, isBlinking(t, 2.2));
    // Straw sunhat!
    fillStrokeEllipse(ctx, lx - 28, ly - 72, 28, 7, '#f59e0b', -0.1, 2.2);
    fillStrokeEllipse(ctx, lx - 28, ly - 78, 14, 8, '#f59e0b', -0.1, 2.2);
    // Colorful saddle blanket
    fillStrokeRect(ctx, lx - 16, ly - 16, 40, 24, '#ec4899', 6, 2.2);
    fillStrokeRect(ctx, lx - 16, ly - 6, 40, 6, '#facc15', 0, 0);
    // Giant Ice Cream Cone right next to snout!
    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(lx - 68, ly - 32);
    ctx.lineTo(lx - 52, ly - 32);
    ctx.lineTo(lx - 60, ly - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    fillStrokeCircle(ctx, lx - 60, ly - 38, 11, '#f472b6', 2);
    fillStrokeCircle(ctx, lx - 60, ly - 52, 10, '#34d399', 2);
    ctx.restore();
  } else {
    // Original striped wooden beach deck chair
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(lx - 46, ly + 52);
    ctx.lineTo(lx + 42, ly - 34);
    ctx.moveTo(lx + 46, ly + 52);
    ctx.lineTo(lx - 26, ly - 10);
    ctx.stroke();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 4;
    ctx.stroke();
    // Striped canvas sling
    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(lx - 38, ly + 18);
    ctx.lineTo(lx + 38, ly - 38);
    ctx.lineTo(lx + 54, ly - 22);
    ctx.lineTo(lx - 22, ly + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

// ============================================================================
// SCENE 4: LANTERN NIGHT MARKET (Deep Plum & Crimson editorial palette)
// ============================================================================
function drawMarketScene(ctx, isOdd, t) {
  // 1. Deep plum starry night sky
  ctx.fillStyle = '#261438';
  ctx.fillRect(0, 0, PANEL_W, 240);
  // Crisp stars
  ctx.fillStyle = '#fef08a';
  [
    [44, 52], [186, 42], [248, 78], [386, 48], [462, 66], [568, 44], [520, 112], [202, 126]
  ].forEach(([sx, sy], i) => {
    const r = i % 2 === 0 ? 3.2 : 2.2;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Distant purple market rooftops silhouette
  ctx.fillStyle = '#3b2154';
  ctx.fillRect(0, 174, PANEL_W, 100);
  fillStrokeRect(ctx, 20, 152, 180, 40, '#4c2a6b', 4, 2);
  fillStrokeRect(ctx, 412, 146, 192, 46, '#4c2a6b', 4, 2);

  // 2. Market brick backdrop + warm cobblestone alley floor
  ctx.fillStyle = '#3d244f';
  ctx.fillRect(0, 236, PANEL_W, 244);
  ctx.fillStyle = '#4f3a5e';
  ctx.fillRect(0, 478, PANEL_W, 178);
  // Cobblestone grid texture
  ctx.strokeStyle = '#2d1c3b';
  ctx.lineWidth = 2;
  for (let r = 0; r < 7; r++) {
    const y = 478 + r * 26;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PANEL_W, y);
    ctx.stroke();
    const off = (r % 2) * 28;
    for (let x = off; x < PANEL_W; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 26);
      ctx.stroke();
    }
  }

  // 3. DIFF 1: Glowing Crescent Moon vs Round Swiss Cheese Moon (Pattern) at (106, 98)
  const mx = 106;
  const my = 98;
  if (isOdd) {
    // Round Yellow Swiss Cheese Moon with holes!
    fillStrokeCircle(ctx, mx, my, 38, '#facc15', 2.8);
    // Cheese holes
    [
      [-14, -10, 8], [12, -14, 6], [14, 10, 9], [-10, 16, 5.5], [2, 2, 5]
    ].forEach(([hx, hy, hr]) => {
      fillStrokeCircle(ctx, mx + hx, my + hy, hr, '#ca8a04', 1.8);
    });
  } else {
    // Luminous Cream Crescent Moon
    fillStrokeCircle(ctx, mx, my, 36, '#fef3c7', 2.6);
    ctx.fillStyle = '#261438';
    ctx.beginPath();
    ctx.arc(mx + 14, my - 8, 30, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Festooned Lantern String + DIFF 2: Center Lantern Color Shift (Crimson -> Electric Cyan) at (312, 118)
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 74);
  ctx.quadraticCurveTo(312, 128, PANEL_W, 74);
  ctx.stroke();

  const drawLantern = (lx, ly, color, swayOff) => {
    const sway = Math.sin(t * 2 + swayOff) * 0.08;
    ctx.save();
    ctx.translate(lx, ly - 32);
    ctx.rotate(sway);
    fillStrokeRect(ctx, -10, 0, 20, 8, '#f59e0b', 2, 2);
    fillStrokeEllipse(ctx, 0, 32, 28, 28, color, 0, 2.8);
    ctx.strokeStyle = 'rgba(20, 24, 36, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 32, 13, 28, 0, 0, Math.PI * 2);
    ctx.stroke();
    fillStrokeRect(ctx, -10, 56, 20, 8, '#f59e0b', 2, 2);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(0, 82);
    ctx.stroke();
    ctx.restore();
  };
  drawLantern(196, 122, '#e63946', 0);
  drawLantern(312, 132, isOdd ? '#06b6d4' : '#e63946', 1.2);
  drawLantern(428, 122, '#e63946', 2.4);

  // 5. Left & Right Night Market Stalls with Striped Awnings
  const drawStall = (sx, bodyColor, awningA, awningB) => {
    // Support poles
    fillStrokeRect(ctx, sx + 12, 250, 12, 232, '#78350f', 2, 2.4);
    fillStrokeRect(ctx, sx + 196, 250, 12, 232, '#78350f', 2, 2.4);
    // Striped awning
    for (let i = 0; i < 6; i++) {
      fillStrokeRect(ctx, sx + i * 37, 212, 37, 42, i % 2 === 0 ? awningA : awningB, 4, 2.4);
    }
    // Counter base
    fillStrokeRect(ctx, sx, 384, 222, 100, bodyColor, 6, 3);
    fillStrokeRect(ctx, sx - 6, 372, 234, 16, '#fef3c7', 4, 2.8);
  };
  drawStall(18, '#0f766e', '#e63946', '#fef3c7');
  drawStall(384, '#b91c1c', '#f59e0b', '#fef3c7');

  // Center beverage stand counter
  fillStrokeRect(ctx, 248, 428, 128, 56, '#7c3aed', 6, 2.8);
  fillStrokeRect(ctx, 242, 418, 140, 14, '#fde68a', 4, 2.4);

  // Decorative steaming bowls & menu boards on market stall fronts
  fillStrokeRect(ctx, 42, 404, 174, 58, '#134e4a', 5, 2);
  fillStrokeRect(ctx, 60, 418, 62, 10, '#facc15', 3, 0);
  fillStrokeRect(ctx, 60, 436, 98, 8, '#99f6e4', 3, 0);
  fillStrokeRect(ctx, 408, 404, 174, 58, '#7f1d1d', 5, 2);
  fillStrokeRect(ctx, 426, 418, 74, 10, '#fde047', 3, 0);
  fillStrokeRect(ctx, 426, 436, 106, 8, '#fecaca', 3, 0);

  // 6. DIFF 5: Missing Vertical Saffron Market Banner (Missing) at (312, 280)
  const bnx = 312;
  const bny = 250;
  fillStrokeRect(ctx, bnx - 36, bny - 6, 72, 8, '#78350f', 3, 2.2);
  if (!isOdd) {
    // Bright Saffron-and-Red hanging dumpling banner!
    fillStrokeRect(ctx, bnx - 28, bny + 2, 56, 86, '#f59e0b', 4, 2.6);
    fillStrokeCircle(ctx, bnx, bny + 44, 20, '#e63946', 2.2);
    fillStrokeEllipse(ctx, bnx, bny + 44, 12, 8, '#fffdf5', 0, 1.8);
  }

  // 7. DIFF 4: Bamboo Steamers vs Ramen-Slurping Panda (Swap) at (128, 326)
  const pdx = 128;
  const pdy = 336;
  if (isOdd) {
    // Chubby Panda holding chopsticks & slurping noodles!
    const bob = Math.sin(t * 2.8) * 2.5;
    ctx.save();
    ctx.translate(0, bob);
    // Ears
    fillStrokeCircle(ctx, pdx - 24, pdy - 46, 12, '#1e293b', 2.4);
    fillStrokeCircle(ctx, pdx + 24, pdy - 46, 12, '#1e293b', 2.4);
    // Body + arms
    fillStrokeEllipse(ctx, pdx, pdy + 14, 38, 28, '#1e293b', 0, 2.8);
    fillStrokeEllipse(ctx, pdx, pdy + 14, 24, 20, '#ffffff', 0, 2);
    // Round white panda head
    fillStrokeCircle(ctx, pdx, pdy - 24, 30, '#ffffff', 2.8);
    // Black eye patches + eyes
    fillStrokeEllipse(ctx, pdx - 12, pdy - 26, 9, 11, '#1e293b', -0.2, 1.6);
    fillStrokeEllipse(ctx, pdx + 12, pdy - 26, 9, 11, '#1e293b', 0.2, 1.6);
    drawEye(ctx, pdx - 12, pdy - 26, 4.2, isBlinking(t, 1.4));
    drawEye(ctx, pdx + 12, pdy - 26, 4.2, isBlinking(t, 1.4));
    fillStrokeEllipse(ctx, pdx, pdy - 14, 5, 3.5, '#1e293b', 0, 0);
    // Red ramen bowl + yellow noodles!
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(pdx - 4, pdy - 8);
    ctx.lineTo(pdx - 6, pdy + 18);
    ctx.moveTo(pdx + 4, pdy - 8);
    ctx.lineTo(pdx + 6, pdy + 18);
    ctx.stroke();
    fillStrokeRect(ctx, pdx - 28, pdy + 14, 56, 22, '#e63946', 8, 2.6);
    ctx.restore();
  } else {
    // Stacked steaming bamboo baskets
    for (let i = 0; i < 3; i++) {
      fillStrokeRect(ctx, pdx - 36, pdy + 14 - i * 20, 72, 20, '#d97706', 4, 2.4);
      fillStrokeRect(ctx, pdx - 36, pdy + 18 - i * 20, 72, 5, '#92400e', 0, 0);
    }
    // Steam
    const st = (t * 14) % 18;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pdx - 12, pdy - 32 - st * 0.4);
    ctx.lineTo(pdx - 12, pdy - 48 - st * 0.4);
    ctx.moveTo(pdx + 12, pdy - 36 - st * 0.4);
    ctx.lineTo(pdx + 12, pdy - 52 - st * 0.4);
    ctx.stroke();
  }

  // 8. DIFF 3: Lucky Cat vs Retro Chrome Robot Wok Chef (Swap) at (498, 326)
  const rbx = 498;
  const rby = 332;
  if (isOdd) {
    // Boxy Retro Chrome Robot flipping a pan!
    const bob = Math.sin(t * 3.2) * 2.5;
    ctx.save();
    ctx.translate(0, bob);
    // Antenna
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rbx, rby - 58);
    ctx.lineTo(rbx, rby - 74);
    ctx.stroke();
    fillStrokeCircle(ctx, rbx, rby - 76, 6, '#ef4444', 2);
    // Torso
    fillStrokeRect(ctx, rbx - 28, rby - 14, 56, 52, '#94a3b8', 6, 2.8);
    fillStrokeRect(ctx, rbx - 16, rby - 2, 32, 20, '#0f172a', 4, 2);
    fillStrokeCircle(ctx, rbx - 6, rby + 8, 4, '#22c55e', 0);
    fillStrokeCircle(ctx, rbx + 6, rby + 8, 4, '#facc15', 0);
    // Head + glowing cyan visor eyes
    fillStrokeRect(ctx, rbx - 24, rby - 58, 48, 40, '#cbd5e1', 8, 2.8);
    fillStrokeRect(ctx, rbx - 16, rby - 46, 32, 14, '#06b6d4', 4, 2);
    // Spatula arm
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(rbx - 28, rby + 2);
    ctx.lineTo(rbx - 54, rby - 18);
    ctx.stroke();
    fillStrokeRect(ctx, rbx - 66, rby - 34, 18, 18, '#f59e0b', 3, 2);
    ctx.restore();
  } else {
    // Terracotta Golden Lucky Cat + Teapot
    fillStrokeEllipse(ctx, rbx - 12, rby + 12, 24, 28, '#fef3c7', 0, 2.6);
    fillStrokeCircle(ctx, rbx - 12, rby - 22, 20, '#fef3c7', 2.6);
    fillStrokeCircle(ctx, rbx - 24, rby - 38, 7, '#e63946', 2);
    fillStrokeCircle(ctx, rbx, rby - 38, 7, '#e63946', 2);
    fillStrokeRect(ctx, rbx - 24, rby - 4, 24, 7, '#e63946', 3, 1.8);
    fillStrokeCircle(ctx, rbx - 12, rby + 4, 6, '#facc15', 1.8);
    // Ceramic teapot beside it
    fillStrokeCircle(ctx, rbx + 36, rby + 20, 18, '#10b981', 2.4);
    fillStrokeCircle(ctx, rbx + 36, rby + 2, 6, '#10b981', 2);
  }

  // 9. DIFF 6: Small Boba Cup Bloated to Giant Barrel Size (Size) at (312, 406)
  const bbx = 312;
  const bby = 418;
  if (isOdd) {
    // MASSIVE 3x Boba Milk Tea Barrel with giant straw!
    fillStrokeRect(ctx, bbx + 4, bby - 102, 14, 48, '#f43f5e', 4, 2.4); // giant straw
    fillStrokeRect(ctx, bbx - 34, bby - 64, 68, 64, '#fde68a', 10, 3);
    fillStrokeRect(ctx, bbx - 40, bby - 72, 80, 14, '#f43f5e', 6, 2.6);
    // Big tapioca pearls at bottom
    [-20, -6, 8, 22, -14, 2, 16].forEach((px, i) => {
      fillStrokeCircle(ctx, bbx + px, bby - 10 - (i > 3 ? 11 : 0), 5.5, '#1e293b', 1.2);
    });
  } else {
    // Regular modest boba cup
    fillStrokeRect(ctx, bbx + 2, bby - 38, 5, 16, '#f43f5e', 2, 1.8);
    fillStrokeRect(ctx, bbx - 13, bby - 24, 26, 24, '#fde68a', 5, 2.2);
    fillStrokeRect(ctx, bbx - 16, bby - 28, 32, 6, '#f43f5e', 3, 2);
    fillStrokeCircle(ctx, bbx - 5, bby - 5, 2.5, '#1e293b', 0);
    fillStrokeCircle(ctx, bbx + 5, bby - 5, 2.5, '#1e293b', 0);
  }

  // 10. DIFF 7: Orange Produce Crate vs Red Fox on Teal Scooter (Swap) at (136, 560)
  const fx = 136;
  const fy = 568;
  softShadow(ctx, fx, fy + 48, 64, 12, 0.28);
  if (isOdd) {
    // Cool Red Fox wearing Goggles on a Vintage Teal Moped!
    const bounce = Math.sin(t * 4) * 2;
    ctx.save();
    ctx.translate(0, bounce);
    // Wheels
    fillStrokeCircle(ctx, fx - 38, fy + 34, 18, '#1e293b', 2.8);
    fillStrokeCircle(ctx, fx - 38, fy + 34, 8, '#cbd5e1', 2);
    fillStrokeCircle(ctx, fx + 38, fy + 34, 18, '#1e293b', 2.8);
    fillStrokeCircle(ctx, fx + 38, fy + 34, 8, '#cbd5e1', 2);
    // Teal scooter chassis
    fillStrokeRect(ctx, fx - 44, fy + 10, 88, 22, '#14b8a6', 10, 2.8);
    fillStrokeRect(ctx, fx + 24, fy - 24, 14, 42, '#14b8a6', 5, 2.6);
    fillStrokeCircle(ctx, fx + 44, fy - 16, 8, '#fef08a', 2);
    // Red Fox Rider!
    fillStrokeEllipse(ctx, fx - 6, fy - 10, 22, 24, '#f97316', 0, 2.6);
    // Pointy ears + head + fox muzzle
    fillStrokeCircle(ctx, fx + 2, fy - 42, 20, '#f97316', 2.6);
    fillStrokeEllipse(ctx, fx + 12, fy - 34, 12, 7, '#fffdf5', 0, 2);
    fillStrokeCircle(ctx, fx + 23, fy - 35, 3.6, INK, 0);
    fillStrokeEllipse(ctx, fx - 12, fy - 60, 7, 14, '#f97316', -0.25, 2.2);
    fillStrokeEllipse(ctx, fx + 12, fy - 60, 7, 14, '#f97316', 0.25, 2.2);
    // Aviator Goggles!
    fillStrokeCircle(ctx, fx - 4, fy - 45, 7, '#38bdf8', 2.2);
    fillStrokeCircle(ctx, fx + 12, fy - 45, 7, '#38bdf8', 2.2);
    // Fluffy white-tipped tail
    fillStrokeEllipse(ctx, fx - 38, fy - 8, 22, 10, '#f97316', -0.3, 2.4);
    fillStrokeCircle(ctx, fx - 54, fy - 14, 7, '#fffdf5', 2);
    ctx.restore();
  } else {
    // Wooden crate overflowing with bright oranges
    [-22, 0, 22, -10, 12].forEach((ox, i) => {
      fillStrokeCircle(ctx, fx + ox, fy - 8 - (i > 2 ? 12 : 0), 13, '#f97316', 2.2);
    });
    fillStrokeRect(ctx, fx - 44, fy - 2, 88, 48, '#b45309', 6, 2.8);
    fillStrokeRect(ctx, fx - 44, fy + 16, 88, 8, '#92400e', 0, 1.8);
  }

  // 11. DIFF 8: Painted Ceramic Vases vs Friendly Scarf-Wearing Ghost (Swap) at (488, 560)
  const ghx = 488;
  const ghy = 562;
  softShadow(ctx, ghx, ghy + 54, 48, 12, 0.28);
  if (isOdd) {
    // Cheerful floating white ghost wearing a red night-market scarf!
    const hover = Math.sin(t * 2.8) * 6;
    ctx.save();
    ctx.translate(0, hover);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(ghx, ghy - 18, 36, Math.PI, 0);
    ctx.lineTo(ghx + 36, ghy + 32);
    ctx.quadraticCurveTo(ghx + 24, ghy + 44, ghx + 12, ghy + 32);
    ctx.quadraticCurveTo(ghx, ghy + 44, ghx - 12, ghy + 32);
    ctx.quadraticCurveTo(ghx - 24, ghy + 44, ghx - 36, ghy + 32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Red winter scarf!
    fillStrokeRect(ctx, ghx - 32, ghy + 2, 64, 12, '#e63946', 5, 2.2);
    fillStrokeRect(ctx, ghx + 12, ghy + 10, 14, 24, '#e63946', 4, 2.2);
    // Happy eyes & cheeks
    drawEye(ctx, ghx - 12, ghy - 18, 5.5, isBlinking(t, 0.6));
    drawEye(ctx, ghx + 12, ghy - 18, 5.5, isBlinking(t, 0.6));
    fillStrokeCircle(ctx, ghx - 22, ghy - 8, 5, '#fca5a5', 0);
    fillStrokeCircle(ctx, ghx + 22, ghy - 8, 5, '#fca5a5', 0);
    ctx.restore();
  } else {
    // Pair of painted porcelain market vases on woven mat
    fillStrokeEllipse(ctx, ghx, ghy + 44, 52, 12, '#ca8a04', 0, 2.2);
    fillStrokeEllipse(ctx, ghx - 18, ghy + 12, 20, 32, '#38bdf8', 0, 2.6);
    fillStrokeRect(ctx, ghx - 28, ghy - 26, 20, 12, '#0284c7', 4, 2.2);
    fillStrokeEllipse(ctx, ghx + 20, ghy + 20, 16, 24, '#f43f5e', 0, 2.6);
    fillStrokeRect(ctx, ghx + 12, ghy - 10, 16, 10, '#be123c', 4, 2.2);
  }
}

export const SCENES = [
  {
    id: 'kitchen',
    name: '1. Breakfast Kitchen',
    shortName: 'Kitchen',
    tagline: '8 intruders crashed breakfast. Bust them all.',
    accent: '#ff5a36',
    draw: drawKitchenScene,
    differences: [
      { id: 'giraffe', x: 122, y: 170, r: 58, kind: 'Swap', label: 'Giraffe peeking in the window?!' },
      { id: 'pizza_clock', x: 526, y: 146, r: 50, kind: 'Pattern', label: 'Pizza replaced the wall clock!' },
      { id: 'kettle_color', x: 172, y: 352, r: 46, kind: 'Color', label: 'Yellow kettle turned hot magenta!' },
      { id: 'octopus', x: 318, y: 344, r: 56, kind: 'Swap', label: 'Octopus stirring the soup pot?!' },
      { id: 'trex', x: 504, y: 318, r: 62, kind: 'Swap', label: 'T-Rex pastry chef with a whisk?!' },
      { id: 'penguin', x: 114, y: 554, r: 60, kind: 'Swap', label: 'Penguin in a tuxedo?!' },
      { id: 'duck', x: 296, y: 534, r: 58, kind: 'Size', label: 'Tiny duck ballooned with glasses!' },
      { id: 'missing_cake', x: 508, y: 516, r: 50, kind: 'Missing', label: 'Strawberry cake vanished!' },
    ],
  },
  {
    id: 'library',
    name: '2. Midnight Library',
    shortName: 'Library',
    tagline: '8 oddballs snuck into the quiet reading room.',
    accent: '#f59e0b',
    draw: drawLibraryScene,
    differences: [
      { id: 'owl_wizard', x: 112, y: 148, r: 54, kind: 'Swap', label: 'Wizard owl perched on the bookcase?!' },
      { id: 'portrait_cat', x: 312, y: 148, r: 58, kind: 'Pattern', label: 'Scholar portrait turned into a monocle cat!' },
      { id: 'flamingo_lamp', x: 514, y: 148, r: 56, kind: 'Swap', label: 'Pink flamingo reading a novel?!' },
      { id: 'chair_color', x: 104, y: 492, r: 62, kind: 'Color', label: 'Crimson armchair turned electric lime!' },
      { id: 'dragon_desk', x: 312, y: 396, r: 56, kind: 'Swap', label: 'Baby dragon napping on the desk?!' },
      { id: 'missing_lamp', x: 424, y: 382, r: 46, kind: 'Missing', label: 'Emerald banker lamp vanished!' },
      { id: 'giant_mug', x: 232, y: 572, r: 52, kind: 'Size', label: 'Teacup swelled to cauldron size!' },
      { id: 'astronaut_rug', x: 474, y: 558, r: 58, kind: 'Swap', label: 'Astronaut browsing the carpet?!' },
    ],
  },
  {
    id: 'boardwalk',
    name: '3. Sunny Boardwalk',
    shortName: 'Boardwalk',
    tagline: '8 bizarre beachgoers crashed the boardwalk.',
    accent: '#0ea5a4',
    draw: drawBoardwalkScene,
    differences: [
      { id: 'ufo_cloud', x: 118, y: 116, r: 54, kind: 'Swap', label: 'Tiny UFO hovering over the bay?!' },
      { id: 'shark_sand', x: 508, y: 256, r: 58, kind: 'Swap', label: 'Grinning shark wearing red shades?!' },
      { id: 'umbrella_pattern', x: 270, y: 258, r: 62, kind: 'Pattern', label: 'Striped umbrella turned polka-dot!' },
      { id: 'cooler_color', x: 114, y: 396, r: 52, kind: 'Color', label: 'Blue picnic cooler turned neon lime!' },
      { id: 'knight_castle', x: 358, y: 392, r: 58, kind: 'Swap', label: 'Medieval knight on the sandcastle?!' },
      { id: 'giant_crab', x: 520, y: 422, r: 58, kind: 'Size', label: 'Little beach crab swelled to monster size!' },
      { id: 'missing_surfboard', x: 120, y: 566, r: 58, kind: 'Missing', label: 'Yellow surfboard vanished off the deck!' },
      { id: 'llama_icecream', x: 438, y: 552, r: 62, kind: 'Swap', label: 'Llama eating a triple-scoop cone?!' },
    ],
  },
  {
    id: 'market',
    name: '4. Lantern Night Market',
    shortName: 'Night Market',
    tagline: '8 midnight misfits slipped into the lantern alley.',
    accent: '#e63946',
    draw: drawMarketScene,
    differences: [
      { id: 'moon_cheese', x: 106, y: 98, r: 48, kind: 'Pattern', label: 'Crescent moon turned into Swiss cheese!' },
      { id: 'lantern_color', x: 312, y: 132, r: 50, kind: 'Color', label: 'Crimson lantern turned electric cyan!' },
      { id: 'missing_banner', x: 312, y: 290, r: 48, kind: 'Missing', label: 'Saffron dumpling banner vanished!' },
      { id: 'panda_noodles', x: 128, y: 332, r: 58, kind: 'Swap', label: 'Panda slurping a hot ramen bowl?!' },
      { id: 'robot_chef', x: 498, y: 326, r: 58, kind: 'Swap', label: 'Retro robot flipping market snacks?!' },
      { id: 'giant_boba', x: 312, y: 382, r: 56, kind: 'Size', label: 'Boba tea cup swelled to barrel size!' },
      { id: 'fox_scooter', x: 136, y: 556, r: 60, kind: 'Swap', label: 'Red fox cruising on a teal moped?!' },
      { id: 'ghost_vases', x: 488, y: 560, r: 56, kind: 'Swap', label: 'Friendly ghost in a red market scarf?!' },
    ],
  },
];
