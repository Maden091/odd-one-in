// Odd One In! — 4 Vivid Editorial Risograph Worlds (20+ props & 8 comical oddities each)

export const SCENE_W = 640;
export const SCENE_H = 520;
const INK = '#1D1A17';

// Shared risograph drawing helpers
function setInk(ctx, lw = 2.5) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
}

function fillStrokeRect(ctx, x, y, w, h, fill, lw = 2.5) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  if (lw > 0) {
    setInk(ctx, lw);
    ctx.strokeRect(x, y, w, h);
  }
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function fillStrokeRoundRect(ctx, x, y, w, h, r, fill, lw = 2.5) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    setInk(ctx, lw);
    ctx.stroke();
  }
}

function fillStrokeCircle(ctx, x, y, r, fill, lw = 2.5) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    setInk(ctx, lw);
    ctx.stroke();
  }
}

function fillStrokeEllipse(ctx, x, y, rx, ry, fill, lw = 2.5, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    setInk(ctx, lw);
    ctx.stroke();
  }
}

function shadowOval(ctx, x, y, rx, ry, alpha = 0.18) {
  ctx.save();
  ctx.fillStyle = `rgba(29, 26, 23, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStarPath(ctx, cx, cy, outerR, innerR, points = 5, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / points;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawSteam(ctx, x, y, t, color = 'rgba(255, 250, 240, 0.78)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const ox = x + (i - 1) * 11;
    const phase = t * 2.1 + i * 1.3;
    ctx.beginPath();
    ctx.moveTo(ox, y);
    ctx.bezierCurveTo(
      ox - 6 + Math.sin(phase) * 4, y - 10,
      ox + 6 + Math.cos(phase) * 4, y - 20,
      ox + Math.sin(phase + 1) * 5, y - 32,
    );
    ctx.stroke();
  }
  ctx.restore();
}

// Subtle risograph halftone dot texture cached offscreen for crisp performance
let paperGrainCanvas = null;
function getPaperGrain() {
  if (paperGrainCanvas) return paperGrainCanvas;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(29, 26, 23, 0.032)';
  for (let y = 2; y < 64; y += 8) {
    for (let x = 2; x < 64; x += 8) {
      g.beginPath();
      g.arc(x + ((y / 8) % 2) * 4, y, 1.1, 0, Math.PI * 2);
      g.fill();
    }
  }
  paperGrainCanvas = c;
  return c;
}

function applyRisoFinish(ctx) {
  const pat = ctx.createPattern(getPaperGrain(), 'repeat');
  if (pat) {
    ctx.save();
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);
    ctx.restore();
  }
  // Soft editorial inset print frame
  ctx.save();
  ctx.strokeStyle = 'rgba(29, 26, 23, 0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, SCENE_W - 4, SCENE_H - 4);
  ctx.restore();
}

// ============================================================================
// WORLD 1: SUNNYSIDE BREAKFAST KITCHEN
// ============================================================================
function drawKitchenScene(ctx, isDiff, t) {
  // 1. Warm cream butter wall with subtle vertical editorial stripe wallpaper
  ctx.fillStyle = '#FCECC7';
  ctx.fillRect(0, 0, SCENE_W, 330);
  ctx.fillStyle = '#F7DFAB';
  for (let x = 0; x < SCENE_W; x += 28) {
    ctx.fillRect(x, 0, 12, 330);
  }

  // 2. Mint ceramic tile backsplash
  fillStrokeRect(ctx, 0, 218, SCENE_W, 112, '#CDECE2', 0);
  ctx.strokeStyle = 'rgba(29, 26, 23, 0.18)';
  ctx.lineWidth = 1.4;
  for (let y = 218; y <= 330; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_W, y);
    ctx.stroke();
  }
  for (let row = 0; row < 4; row++) {
    const off = (row % 2) * 20;
    for (let x = off; x < SCENE_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 218 + row * 28);
      ctx.lineTo(x, 218 + (row + 1) * 28);
      ctx.stroke();
    }
  }
  setInk(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(0, 218);
  ctx.lineTo(SCENE_W, 218);
  ctx.stroke();

  // 3. Checkered linoleum floor (lower strip)
  const floorY = 448;
  for (let y = floorY; y < SCENE_H; y += 36) {
    for (let x = 0; x < SCENE_W; x += 40) {
      const dark = ((Math.floor(x / 40) + Math.floor((y - floorY) / 36)) % 2) === 0;
      ctx.fillStyle = dark ? '#2B6E68' : '#FAF2E1';
      ctx.fillRect(x, y, 40, 36);
    }
  }

  // 4. Sunlit Window (top-left) with clouds, curtains & ODDITY 7: Songbird
  fillStrokeRect(ctx, 28, 30, 186, 152, '#86D6EC', 3);
  // Bright morning sun & drifting cloud (clean outline silhouette, no inner rings)
  const cloudDrift = Math.sin(t * 0.6) * 6;
  fillStrokeCircle(ctx, 72, 68, 20, '#FFD449', 2.2);
  ctx.save();
  ctx.translate(152 + cloudDrift, 78);
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.moveTo(-26, 10);
  ctx.arc(-18, 0, 12, Math.PI * 0.5, Math.PI * 1.65);
  ctx.arc(0, -8, 16, Math.PI * 1.15, Math.PI * 1.9);
  ctx.arc(18, 0, 11, Math.PI * 1.35, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();
  ctx.restore();

  // Distant green backyard hills
  ctx.fillStyle = '#5EB078';
  ctx.beginPath();
  ctx.moveTo(28, 182);
  ctx.quadraticCurveTo(95, 134, 155, 162);
  ctx.quadraticCurveTo(190, 145, 214, 160);
  ctx.lineTo(214, 182);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();

  // Window mullions
  setInk(ctx, 2.8);
  ctx.beginPath();
  ctx.moveTo(121, 30);
  ctx.lineTo(121, 182);
  ctx.moveTo(28, 106);
  ctx.lineTo(214, 106);
  ctx.stroke();

  // Coral gingham curtains on sides
  ctx.fillStyle = '#EA6852';
  ctx.beginPath();
  ctx.moveTo(28, 30);
  ctx.lineTo(66, 30);
  ctx.quadraticCurveTo(56, 110, 34, 178);
  ctx.lineTo(28, 178);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.4);
  ctx.stroke();

  ctx.fillStyle = '#EA6852';
  ctx.beginPath();
  ctx.moveTo(214, 30);
  ctx.lineTo(176, 30);
  ctx.quadraticCurveTo(186, 110, 208, 178);
  ctx.lineTo(214, 178);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.4);
  ctx.stroke();

  // Window frame & wide sill
  setInk(ctx, 3);
  ctx.strokeRect(28, 30, 186, 152);
  fillStrokeRoundRect(ctx, 18, 176, 206, 16, 4, '#FFF6E3', 2.6);

  // Potted basil on left sill
  fillStrokeRoundRect(ctx, 42, 154, 28, 22, 4, '#D9643A', 2.2);
  fillStrokeCircle(ctx, 50, 145, 10, '#3C9E5E', 2);
  fillStrokeCircle(ctx, 62, 146, 10, '#50B772', 2);
  fillStrokeCircle(ctx, 56, 138, 9, '#3C9E5E', 2);

  // ODDITY 7: Bright blue songbird on windowsill (present Left, missing Right)
  if (!isDiff) {
    const bob = Math.sin(t * 3.2) * 1.6;
    ctx.save();
    ctx.translate(166, 162 + bob);
    // Tail feathers
    ctx.fillStyle = '#1E7BC8';
    ctx.beginPath();
    ctx.moveTo(14, 2);
    ctx.lineTo(30, -8);
    ctx.lineTo(26, 6);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.2);
    ctx.stroke();
    // Plump body
    fillStrokeEllipse(ctx, 0, 0, 18, 14, '#2A93E8', 2.4);
    // Wing
    fillStrokeEllipse(ctx, 4, 2, 10, 7, '#1B6BB0', 2);
    // Yellow belly patch
    fillStrokeEllipse(ctx, -6, 5, 8, 6, '#FFD24C', 0);
    // Beak
    ctx.fillStyle = '#F79D1E';
    ctx.beginPath();
    ctx.moveTo(-16, -4);
    ctx.lineTo(-27, 0);
    ctx.lineTo(-16, 4);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2);
    ctx.stroke();
    // Eye
    fillStrokeCircle(ctx, -8, -4, 3, INK, 0);
    fillStrokeCircle(ctx, -9, -5, 1, '#FFF', 0);
    // Tiny legs
    setInk(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(-4, 13);
    ctx.lineTo(-6, 16);
    ctx.moveTo(4, 13);
    ctx.lineTo(4, 16);
    ctx.stroke();
    ctx.restore();
  }

  // 5. Upper wooden shelf with spice jars & cookbooks (top center-right)
  fillStrokeRoundRect(ctx, 398, 72, 118, 12, 3, '#C77E41', 2.4);
  // Cookbook stack
  fillStrokeRoundRect(ctx, 408, 36, 14, 36, 2, '#D93829', 2);
  fillStrokeRoundRect(ctx, 422, 42, 13, 30, 2, '#1F7A73', 2);
  fillStrokeRoundRect(ctx, 435, 38, 14, 34, 2, '#EAB026', 2);
  // Spice jars
  fillStrokeRoundRect(ctx, 460, 48, 18, 24, 5, '#F4A236', 2);
  fillStrokeRect(ctx, 462, 43, 14, 6, '#5C3A21', 1.8);
  fillStrokeRoundRect(ctx, 484, 50, 18, 22, 5, '#D94336', 2);
  fillStrokeRect(ctx, 486, 45, 14, 6, '#5C3A21', 1.8);

  // Hanging copper rail + pan + colander
  setInk(ctx, 3);
  ctx.beginPath();
  ctx.moveTo(400, 110);
  ctx.lineTo(506, 110);
  ctx.stroke();
  // Copper skillet
  fillStrokeRect(ctx, 422, 110, 6, 26, '#5A3A28', 2);
  fillStrokeCircle(ctx, 425, 152, 20, '#D97B48', 2.4);
  fillStrokeCircle(ctx, 425, 152, 13, '#B85D2F', 1.8);
  // Teal pot
  fillStrokeRoundRect(ctx, 464, 126, 30, 26, 6, '#288C82', 2.2);
  fillStrokeRect(ctx, 461, 122, 36, 6, '#1F6B64', 2);

  // 6. ODDITY 2: Wall Clock vs Pepperoni Pizza (x: 316, y: 146) — big, clear, hilarious!
  ctx.save();
  ctx.translate(316, 146);
  shadowOval(ctx, 4, 6, 42, 42, 0.16);
  if (!isDiff) {
    // Mint vintage retro wall clock
    fillStrokeCircle(ctx, 0, 0, 42, '#28988E', 3);
    fillStrokeCircle(ctx, 0, 0, 33, '#FFFDF7', 2.4);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      setInk(ctx, i % 3 === 0 ? 2.6 : 1.5);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
      ctx.lineTo(Math.cos(a) * 29, Math.sin(a) * 29);
      ctx.stroke();
    }
    // Clock hands
    setInk(ctx, 3.2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-14, -14);
    ctx.moveTo(0, 0);
    ctx.lineTo(20, -6);
    ctx.stroke();
    fillStrokeCircle(ctx, 0, 0, 4.5, '#D93829', 2);
  } else {
    // Giant pepperoni pizza masquerading as the wall clock!
    fillStrokeCircle(ctx, 0, 0, 43, '#DF963F', 3); // golden crust
    fillStrokeCircle(ctx, 0, 0, 34, '#FFD14B', 2.2); // melted cheese
    // Slice lines
    ctx.strokeStyle = 'rgba(180, 92, 24, 0.45)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -33, Math.sin(a) * -33);
      ctx.lineTo(Math.cos(a) * 33, Math.sin(a) * 33);
      ctx.stroke();
    }
    // Big bright pepperoni discs
    const peps = [[-15, -14], [14, -16], [19, 8], [-18, 12], [2, 20], [-2, -22]];
    peps.forEach(([px, py]) => fillStrokeCircle(ctx, px, py, 6.5, '#D93829', 2));
    // Green basil leaves
    fillStrokeEllipse(ctx, -6, 3, 5, 3, '#3B9E57', 1.6, 0.5);
    fillStrokeEllipse(ctx, 10, -2, 5, 3, '#3B9E57', 1.6, -0.4);
    // Same clock hands right on top of the pizza!
    setInk(ctx, 3.2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-14, -14);
    ctx.moveTo(0, 0);
    ctx.lineTo(20, -6);
    ctx.stroke();
    fillStrokeCircle(ctx, 0, 0, 4.5, INK, 1.5);
  }
  ctx.restore();

  // 7. ODDITY 8: Hanging Apron on Wall Hook (top-right, x: 568, y: 126)
  ctx.save();
  ctx.translate(568, 118);
  fillStrokeCircle(ctx, 0, -52, 5, '#786F63', 2);
  // Neck strap
  setInk(ctx, 3);
  ctx.beginPath();
  ctx.arc(0, -34, 16, Math.PI, 0);
  ctx.stroke();
  // Apron body
  ctx.fillStyle = isDiff ? '#F4B63D' : '#268C7D';
  ctx.beginPath();
  ctx.moveTo(-22, -32);
  ctx.lineTo(22, -32);
  ctx.lineTo(24, -4);
  ctx.lineTo(36, 4);
  ctx.lineTo(36, 62);
  ctx.lineTo(-36, 62);
  ctx.lineTo(-36, 4);
  ctx.lineTo(-24, -4);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.5);
  ctx.stroke();
  if (!isDiff) {
    // Classic pocket + wooden spoon
    fillStrokeRoundRect(ctx, -18, 16, 36, 26, 6, '#1D6B60', 2.2);
    // Wooden spoon handle & bowl sticking up
    fillStrokeRoundRect(ctx, -4, -12, 8, 28, 3, '#D4914D', 2);
    fillStrokeEllipse(ctx, 0, -16, 9, 12, '#D4914D', 2.2);
  } else {
    // Big bright vermilion heart pocket + giant whisk!
    ctx.fillStyle = '#D93829';
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.bezierCurveTo(-24, 34, -26, 12, -10, 12);
    ctx.bezierCurveTo(-2, 12, 0, 18, 0, 20);
    ctx.bezierCurveTo(0, 18, 2, 12, 10, 12);
    ctx.bezierCurveTo(26, 12, 24, 34, 0, 46);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.2);
    ctx.stroke();
    // Whisk sticking up
    fillStrokeRoundRect(ctx, -4, -4, 8, 22, 3, '#D93829', 2);
    setInk(ctx, 2);
    ctx.beginPath();
    ctx.ellipse(0, -18, 10, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(0, -18, 5, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 8. Kitchen Countertop & Base Cabinets
  fillStrokeRect(ctx, 0, 326, SCENE_W, 20, '#E39D56', 2.6); // warm oak butcher block
  fillStrokeRect(ctx, 0, 346, SCENE_W, 106, '#EA644D', 2.6); // vivid coral cabinet base
  // Cabinet door panels & brass pulls
  [24, 164, 304, 444].forEach((cx) => {
    fillStrokeRoundRect(ctx, cx, 362, 122, 74, 6, '#DC5640', 2.2);
    fillStrokeCircle(ctx, cx + 104, 398, 5, '#FFD14B', 2);
  });

  // 9. Stove range on far right + ODDITY 6: Kettle (x: 566, y: 276)
  fillStrokeRoundRect(ctx, 514, 316, 114, 16, 4, '#3A3531', 2.4);
  ctx.save();
  ctx.translate(568, 286);
  shadowOval(ctx, 0, 28, 36, 8, 0.2);
  // Kettle handle
  setInk(ctx, 4);
  ctx.beginPath();
  ctx.arc(0, -18, 22, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  // Spout
  ctx.fillStyle = isDiff ? '#246BCE' : '#D93829';
  ctx.beginPath();
  ctx.moveTo(-26, 4);
  ctx.lineTo(-44, -14);
  ctx.lineTo(-36, -20);
  ctx.lineTo(-22, -6);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.4);
  ctx.stroke();
  // Kettle body
  ctx.beginPath();
  ctx.moveTo(-30, 24);
  ctx.quadraticCurveTo(-34, -16, 0, -18);
  ctx.quadraticCurveTo(34, -16, 30, 24);
  ctx.closePath();
  ctx.fillStyle = isDiff ? '#246BCE' : '#D93829';
  ctx.fill();
  if (!isDiff) {
    // Cream polka dots on red kettle
    ctx.fillStyle = '#FFF7E4';
    [[-14, 2], [0, -2], [14, 4], [-8, 14], [10, 15]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Bold marigold stripes on cobalt kettle
    ctx.fillStyle = '#FFD14B';
    ctx.fillRect(-28, -2, 56, 8);
    ctx.fillRect(-30, 12, 60, 7);
  }
  setInk(ctx, 2.6);
  ctx.beginPath();
  ctx.moveTo(-30, 24);
  ctx.quadraticCurveTo(-34, -16, 0, -18);
  ctx.quadraticCurveTo(34, -16, 30, 24);
  ctx.closePath();
  ctx.stroke();
  fillStrokeCircle(ctx, 0, -21, 6, '#FAF2E1', 2.2);
  drawSteam(ctx, -42, -24, t + 1.1);
  ctx.restore();

  // 10. ODDITY 1: Chef Cat on Counter (x: 174, y: 278) — Chef Toque vs Golden Crown!
  ctx.save();
  ctx.translate(174, 294);
  shadowOval(ctx, 0, 32, 42, 10, 0.22);
  // Curled striped tail
  setInk(ctx, 9);
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(24, 22);
  ctx.bezierCurveTo(56, 22, 58, -14, 40, -18);
  ctx.stroke();
  ctx.strokeStyle = '#F28E36';
  ctx.lineWidth = 5;
  ctx.stroke();
  // Chubby tabby body
  fillStrokeEllipse(ctx, 0, 10, 34, 28, '#F28E36', 2.8);
  // Cream tummy patch
  fillStrokeEllipse(ctx, 0, 16, 18, 16, '#FFF4DC', 0);
  // Cute front paws
  fillStrokeEllipse(ctx, -14, 30, 10, 7, '#FFF4DC', 2.4);
  fillStrokeEllipse(ctx, 14, 30, 10, 7, '#FFF4DC', 2.4);
  // Red neckerchief
  ctx.fillStyle = '#D93829';
  ctx.beginPath();
  ctx.moveTo(-18, -6);
  ctx.lineTo(18, -6);
  ctx.lineTo(0, 10);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();
  // Cat head
  fillStrokeEllipse(ctx, 0, -24, 28, 23, '#F28E36', 2.8);
  // Ears
  ctx.fillStyle = '#F28E36';
  ctx.beginPath();
  ctx.moveTo(-22, -38);
  ctx.lineTo(-27, -56);
  ctx.lineTo(-8, -44);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(22, -38);
  ctx.lineTo(27, -56);
  ctx.lineTo(8, -44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Cheek stripes
  setInk(ctx, 2);
  ctx.beginPath();
  ctx.moveTo(-26, -24);
  ctx.lineTo(-18, -24);
  ctx.moveTo(-25, -18);
  ctx.lineTo(-17, -19);
  ctx.moveTo(26, -24);
  ctx.lineTo(18, -24);
  ctx.moveTo(25, -18);
  ctx.lineTo(17, -19);
  ctx.stroke();
  // Expressive eyes (stay bright and wide on initial load, gentle occasional blink)
  const blink = t > 2.2 && Math.sin(t * 1.4) > 0.988;
  if (blink) {
    setInk(ctx, 2.5);
    ctx.beginPath();
    ctx.moveTo(-14, -26);
    ctx.lineTo(-6, -26);
    ctx.moveTo(6, -26);
    ctx.lineTo(14, -26);
    ctx.stroke();
  } else {
    fillStrokeCircle(ctx, -10, -26, 4.4, INK, 0);
    fillStrokeCircle(ctx, 10, -26, 4.4, INK, 0);
    fillStrokeCircle(ctx, -11.5, -27.5, 1.6, '#FFF', 0);
    fillStrokeCircle(ctx, 8.5, -27.5, 1.6, '#FFF', 0);
  }
  // Pink nose & smile
  fillStrokeEllipse(ctx, 0, -19, 4, 2.8, '#EA6464', 1.6);
  setInk(ctx, 2);
  ctx.beginPath();
  ctx.arc(-4, -15, 4, 0, Math.PI * 0.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4, -15, 4, Math.PI * 0.1, Math.PI);
  ctx.stroke();

  // HAT SWAP: Tall White Chef Toque vs Glittering Golden Crown!
  if (!isDiff) {
    // Tall puffy white chef toque (clean cloud-puff silhouette)
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(-19, -58);
    ctx.arc(-14, -67, 13, Math.PI * 0.65, Math.PI * 1.72);
    ctx.arc(0, -74, 15, Math.PI * 1.12, Math.PI * 1.88);
    ctx.arc(14, -67, 13, Math.PI * 1.28, Math.PI * 0.35);
    ctx.lineTo(19, -58);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.6);
    ctx.stroke();
    fillStrokeRoundRect(ctx, -19, -61, 38, 17, 4, '#FFFDF7', 2.6);
    // Pleat lines
    setInk(ctx, 1.8);
    ctx.beginPath();
    ctx.moveTo(-8, -59);
    ctx.lineTo(-8, -46);
    ctx.moveTo(8, -59);
    ctx.lineTo(8, -46);
    ctx.stroke();
  } else {
    // Royal golden crown with vermilion & teal jewels!
    ctx.fillStyle = '#FFD13B';
    ctx.beginPath();
    ctx.moveTo(-24, -44);
    ctx.lineTo(-28, -76);
    ctx.lineTo(-10, -60);
    ctx.lineTo(0, -82);
    ctx.lineTo(10, -60);
    ctx.lineTo(28, -76);
    ctx.lineTo(24, -44);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.8);
    ctx.stroke();
    // Velvet crimson base band
    fillStrokeRect(ctx, -23, -52, 46, 8, '#D93829', 2.2);
    // Jewels
    fillStrokeCircle(ctx, 0, -62, 5, '#D93829', 2);
    fillStrokeCircle(ctx, -14, -58, 3.8, '#1F9E92', 1.8);
    fillStrokeCircle(ctx, 14, -58, 3.8, '#1F9E92', 1.8);
    fillStrokeCircle(ctx, 0, -84, 4, '#FFD13B', 2);
  }
  ctx.restore();

  // 11. ODDITY 3: Chrome Toaster (x: 452, y: 298) — Toast Slices vs Rubber Duck!
  ctx.save();
  ctx.translate(452, 304);
  shadowOval(ctx, 0, 26, 44, 9, 0.2);
  if (!isDiff) {
    // Two crisp golden toast slices with pats of butter
    fillStrokeRoundRect(ctx, -28, -42, 26, 36, 8, '#E6A04B', 2.5);
    fillStrokeRoundRect(ctx, -23, -36, 16, 22, 4, '#F9D68A', 0);
    fillStrokeRoundRect(ctx, 2, -46, 26, 40, 8, '#E6A04B', 2.5);
    fillStrokeRoundRect(ctx, 7, -40, 16, 24, 4, '#F9D68A', 0);
    fillStrokeRect(ctx, 10, -32, 9, 8, '#FFF4B5', 1.8);
  } else {
    // Hilarious bright yellow Rubber Duck popping right out of the toaster!
    const bob = Math.sin(t * 4) * 2.2;
    ctx.save();
    ctx.translate(0, bob);
    // Duck body
    fillStrokeEllipse(ctx, 2, -16, 28, 20, '#FFE033', 2.6);
    // Wing
    fillStrokeEllipse(ctx, 8, -14, 13, 8, '#F2C018', 2.2);
    // Duck head
    fillStrokeCircle(ctx, -10, -40, 18, '#FFE033', 2.6);
    // Bright orange bill
    fillStrokeEllipse(ctx, -28, -37, 11, 6, '#F26419', 2.4);
    // Big cheerful eye
    fillStrokeCircle(ctx, -14, -44, 3.6, INK, 0);
    fillStrokeCircle(ctx, -15, -45.5, 1.3, '#FFF', 0);
    // Top tuft
    setInk(ctx, 2.4);
    ctx.beginPath();
    ctx.moveTo(-10, -58);
    ctx.quadraticCurveTo(-4, -67, 2, -60);
    ctx.stroke();
    ctx.restore();
  }
  // Retro mint-chrome toaster body
  fillStrokeRoundRect(ctx, -40, -14, 80, 40, 12, '#73C7BD', 2.8);
  // Chrome shine stripe
  ctx.fillStyle = '#B8EDE6';
  ctx.fillRect(-30, -8, 12, 28);
  // Toaster dial & side lever
  fillStrokeCircle(ctx, 22, 10, 7, '#FFF6E3', 2);
  fillStrokeRoundRect(ctx, 38, -2, 11, 7, 3, '#D93829', 2);
  ctx.restore();

  // 12. Breakfast Foreground Table (bottom center-left) with checkered runner
  // Steaming coffee mug (decoy prop)
  ctx.save();
  ctx.translate(356, 314);
  shadowOval(ctx, 0, 16, 18, 5, 0.2);
  setInk(ctx, 3);
  ctx.beginPath();
  ctx.arc(15, 0, 8, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();
  fillStrokeRoundRect(ctx, -14, -14, 28, 28, 5, '#FFFDF7', 2.4);
  fillStrokeRect(ctx, -14, -4, 28, 8, '#EAB026', 1.8);
  drawSteam(ctx, 0, -18, t);
  ctx.restore();

  // Cutting board with croissants (decoy prop)
  fillStrokeRoundRect(ctx, 220, 312, 54, 15, 5, '#C48142', 2.2);
  fillStrokeEllipse(ctx, 246, 307, 17, 9, '#E89C3C', 2.2);

  // Foreground serving table
  fillStrokeRoundRect(ctx, 36, 396, 568, 92, 10, '#FFF5E1', 2.8);
  // Red gingham table strip
  ctx.fillStyle = '#E65A48';
  for (let x = 44; x < 596; x += 28) {
    ctx.fillRect(x, 456, 14, 28);
  }
  setInk(ctx, 2.4);
  ctx.beginPath();
  ctx.moveTo(36, 456);
  ctx.lineTo(604, 456);
  ctx.stroke();

  // 13. ODDITY 5: Pancake Stack (bottom-left on table, x: 118, y: 406)
  ctx.save();
  ctx.translate(118, 424);
  shadowOval(ctx, 0, 18, 56, 12, 0.18);
  fillStrokeEllipse(ctx, 0, 12, 54, 14, '#FAF7EE', 2.5);
  const layers = isDiff ? 6 : 3;
  for (let i = 0; i < layers; i++) {
    const py = 4 - i * 11;
    fillStrokeEllipse(ctx, 0, py, 38 - i * 1.2, 11, '#E69F45', 2.4);
    fillStrokeEllipse(ctx, 0, py - 2, 33 - i * 1.2, 7, '#F7C26B', 0);
  }
  // Golden maple syrup drip
  const topY = 4 - (layers - 1) * 11;
  ctx.fillStyle = '#B85A18';
  ctx.beginPath();
  ctx.ellipse(0, topY - 2, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!isDiff) {
    // Classic butter pat
    fillStrokeRoundRect(ctx, -10, topY - 12, 20, 11, 2, '#FFE76E', 2.2);
  } else {
    // Big whipped cream dollop + bright cherry on towering stack!
    fillStrokeCircle(ctx, 0, topY - 12, 12, '#FFFDF7', 2.2);
    fillStrokeCircle(ctx, 0, topY - 24, 8, '#D93829', 2.2);
    setInk(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(2, topY - 31);
    ctx.quadraticCurveTo(10, topY - 40, 16, topY - 36);
    ctx.stroke();
  }
  ctx.restore();

  // 14. ODDITY 4: Milk Carton vs MEOW Carton (table center-left, x: 268, y: 392)
  ctx.save();
  ctx.translate(268, 404);
  shadowOval(ctx, 0, 32, 30, 8, 0.2);
  const bodyCol = isDiff ? '#F0759C' : '#4EA7DE';
  const topCol = isDiff ? '#FCE0E9' : '#EBF6FC';
  // Carton body
  fillStrokeRoundRect(ctx, -24, -22, 48, 54, 4, bodyCol, 2.6);
  // Gable roof
  ctx.fillStyle = topCol;
  ctx.beginPath();
  ctx.moveTo(-24, -22);
  ctx.lineTo(0, -40);
  ctx.lineTo(24, -22);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.6);
  ctx.stroke();
  fillStrokeRect(ctx, -24, -46, 48, 8, topCol, 2.4);
  // White label badge
  fillStrokeRoundRect(ctx, -19, -12, 38, 34, 4, '#FFFDF7', 2);
  ctx.fillStyle = INK;
  ctx.font = '900 11px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  if (!isDiff) {
    ctx.fillText('MILK', 0, 2);
    // Cute black cow spot
    fillStrokeCircle(ctx, -6, 12, 5, INK, 0);
    fillStrokeCircle(ctx, 7, 14, 3.5, INK, 0);
  } else {
    ctx.fillStyle = '#C72B5E';
    ctx.fillText('MEOW', 0, 2);
    // Cute cat face icon
    fillStrokeCircle(ctx, 0, 14, 6.5, '#F28E36', 1.6);
  }
  ctx.restore();

  // 15. Fruit bowl + salt/pepper shakers on table right (rich decoy props)
  ctx.save();
  ctx.translate(502, 418);
  shadowOval(ctx, 0, 22, 48, 9, 0.18);
  // Apples, oranges & crisp crescent banana
  fillStrokeCircle(ctx, -18, -7, 13, '#D93829', 2.2);
  fillStrokeCircle(ctx, 2, -11, 14, '#F59A23', 2.2);
  fillStrokeCircle(ctx, 20, -6, 13, '#6AB04C', 2.2);
  ctx.fillStyle = '#FFD449';
  ctx.beginPath();
  ctx.moveTo(-18, -16);
  ctx.quadraticCurveTo(2, -32, 24, -15);
  ctx.quadraticCurveTo(2, -18, -18, -16);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();
  // Ceramic bowl
  ctx.fillStyle = '#248078';
  ctx.beginPath();
  ctx.moveTo(-42, -4);
  ctx.lineTo(42, -4);
  ctx.quadraticCurveTo(36, 22, 0, 22);
  ctx.quadraticCurveTo(-36, 22, -42, -4);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.6);
  ctx.stroke();
  ctx.restore();

  // Salt & pepper shakers
  fillStrokeRoundRect(ctx, 378, 412, 14, 24, 4, '#FFFDF7', 2);
  fillStrokeRect(ctx, 379, 408, 12, 5, '#B8B0A2', 1.8);
  fillStrokeRoundRect(ctx, 400, 412, 14, 24, 4, '#3B3632', 2);
  fillStrokeRect(ctx, 401, 408, 12, 5, '#B8B0A2', 1.8);

  applyRisoFinish(ctx);
}

// ============================================================================
// WORLD 2: MIDNIGHT OWL LIBRARY
// ============================================================================
function drawLibraryScene(ctx, isDiff, t) {
  // 1. Rich indigo-plum patterned Victorian wallpaper
  ctx.fillStyle = '#2E2B4F';
  ctx.fillRect(0, 0, SCENE_W, 382);
  ctx.strokeStyle = 'rgba(235, 198, 118, 0.14)';
  ctx.lineWidth = 1.4;
  for (let y = 0; y < 382; y += 36) {
    for (let x = 0; x < SCENE_W; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x + 18, y);
      ctx.lineTo(x + 36, y + 18);
      ctx.lineTo(x + 18, y + 36);
      ctx.lineTo(x, y + 18);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // 2. Warm honey-oak floorboards
  fillStrokeRect(ctx, 0, 382, SCENE_W, 138, '#8E5332', 2.5);
  ctx.strokeStyle = 'rgba(29, 26, 23, 0.25)';
  ctx.lineWidth = 1.6;
  for (let y = 408; y < SCENE_H; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_W, y);
    ctx.stroke();
  }

  // 3. Tall Gothic Arched Window (top-left) + ODDITY 6: Crescent vs Full Smiling Moon
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(36, 260);
  ctx.lineTo(36, 110);
  ctx.arc(106, 110, 70, Math.PI, 0);
  ctx.lineTo(176, 260);
  ctx.closePath();
  ctx.fillStyle = '#151936';
  ctx.fill();
  ctx.clip();

  // Twinkling stars
  const stars = [[62, 74], [148, 86], [78, 152], [150, 168], [122, 62], [60, 198]];
  stars.forEach(([sx, sy], i) => {
    const pulse = 2.2 + Math.sin(t * 2.8 + i) * 0.9;
    fillStrokeCircle(ctx, sx, sy, pulse, '#FFE588', 0);
  });

  // ODDITY 6: Golden Crescent Moon vs Big Smiling Full Moon!
  if (!isDiff) {
    fillStrokeCircle(ctx, 108, 114, 28, '#FFD452', 2.4);
    ctx.fillStyle = '#151936';
    ctx.beginPath();
    ctx.arc(122, 106, 25, 0, Math.PI * 2);
    ctx.fill();
  } else {
    fillStrokeCircle(ctx, 108, 116, 34, '#FFE066', 2.8);
    fillStrokeCircle(ctx, 94, 108, 5, '#EAB026', 0);
    fillStrokeCircle(ctx, 124, 126, 7, '#EAB026', 0);
    // Cute smiling face on full moon
    fillStrokeCircle(ctx, 98, 112, 3, INK, 0);
    fillStrokeCircle(ctx, 118, 112, 3, INK, 0);
    setInk(ctx, 2.2);
    ctx.beginPath();
    ctx.arc(108, 118, 9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // Distant dark pine treetops
  ctx.fillStyle = '#1F3A3D';
  ctx.beginPath();
  ctx.moveTo(30, 260);
  ctx.lineTo(68, 212);
  ctx.lineTo(106, 240);
  ctx.lineTo(146, 204);
  ctx.lineTo(182, 260);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Arched window wooden frame & panes
  setInk(ctx, 3.5);
  ctx.beginPath();
  ctx.moveTo(36, 260);
  ctx.lineTo(36, 110);
  ctx.arc(106, 110, 70, Math.PI, 0);
  ctx.lineTo(176, 260);
  ctx.closePath();
  ctx.stroke();
  setInk(ctx, 2.6);
  ctx.beginPath();
  ctx.moveTo(106, 40);
  ctx.lineTo(106, 260);
  ctx.moveTo(36, 178);
  ctx.lineTo(176, 178);
  ctx.stroke();
  fillStrokeRoundRect(ctx, 28, 258, 156, 14, 4, '#6B3D24', 2.5);

  // Potted botanical fern on window sill (clean, unobstructed decoy prop)
  fillStrokeRoundRect(ctx, 52, 236, 30, 22, 4, '#C9633B', 2.2);
  ctx.fillStyle = '#409E66';
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.translate(67, 236);
    ctx.rotate(i * 0.34);
    fillStrokeEllipse(ctx, 0, -14, 5, 14, i % 2 === 0 ? '#409E66' : '#58BA7D', 1.8);
    ctx.restore();
  }

  // 4. Tall Mahogany Bookcases (center & right) packed with colorful books
  const drawBookcase = (bx, bw) => {
    fillStrokeRect(ctx, bx, 36, bw, 346, '#5A2E1B', 2.8);
    fillStrokeRect(ctx, bx - 6, 26, bw + 12, 14, '#733D24', 2.6);
    const colors = ['#D94A38', '#258A7E', '#EAB026', '#4E7BC8', '#C95A82', '#649E48', '#F28B38'];
    for (let shelf = 0; shelf < 4; shelf++) {
      const sy = 104 + shelf * 68;
      fillStrokeRect(ctx, bx + 6, sy, bw - 12, 9, '#7D4428', 2);
      let cx = bx + 12;
      let idx = shelf * 5 + Math.floor(bx / 40);
      while (cx < bx + bw - 22) {
        const w = 13 + (idx % 3) * 4;
        const h = 42 + (idx % 4) * 5;
        fillStrokeRect(ctx, cx, sy - h, w, h, colors[idx % colors.length], 1.8);
        cx += w + 2;
        idx++;
      }
    }
  };
  drawBookcase(452, 164);

  // Lower wainscoted shelves in middle behind portrait
  fillStrokeRect(ctx, 214, 214, 220, 168, '#5A2E1B', 2.6);
  fillStrokeRect(ctx, 220, 278, 208, 9, '#7D4428', 2);
  const midColors = ['#EAB026', '#258A7E', '#D94A38', '#5B7BC0', '#E07A5F', '#4A9E6A'];
  for (let i = 0; i < 11; i++) {
    const h = 40 + (i % 3) * 6;
    fillStrokeRect(ctx, 228 + i * 17, 278 - h, 15, h, midColors[i % midColors.length], 1.8);
  }

  // 5. ODDITY 3: Framed Portrait Painting (top-center, x: 326, y: 120) — Professor vs Monocle Cat!
  ctx.save();
  ctx.translate(326, 120);
  shadowOval(ctx, 4, 8, 56, 66, 0.22);
  fillStrokeRoundRect(ctx, -56, -68, 112, 136, 8, '#E3AB36', 3); // ornate gold frame
  fillStrokeRect(ctx, -44, -56, 88, 112, '#355E58', 2.2); // teal portrait canvas
  if (!isDiff) {
    // Stern Victorian Professor
    fillStrokeEllipse(ctx, 0, 38, 34, 28, '#282529', 2.2); // coat
    // White cravat
    fillStrokeRect(ctx, -8, 18, 16, 22, '#FAF4E4', 1.8);
    // Head & bald dome
    fillStrokeEllipse(ctx, 0, -10, 22, 26, '#F2C6A0', 2.4);
    // Side hair tufts
    fillStrokeCircle(ctx, -22, -12, 8, '#EAE4D8', 2);
    fillStrokeCircle(ctx, 22, -12, 8, '#EAE4D8', 2);
    // Bushy handlebar mustache
    ctx.fillStyle = '#EAE4D8';
    ctx.beginPath();
    ctx.ellipse(-10, 4, 14, 6, -0.2, 0, Math.PI * 2);
    ctx.ellipse(10, 4, 14, 6, 0.2, 0, Math.PI * 2);
    ctx.fill();
    setInk(ctx, 2);
    ctx.stroke();
    // Eyes & stern brows
    fillStrokeCircle(ctx, -8, -14, 2.8, INK, 0);
    fillStrokeCircle(ctx, 8, -14, 2.8, INK, 0);
    setInk(ctx, 2.4);
    ctx.beginPath();
    ctx.moveTo(-15, -21);
    ctx.lineTo(-3, -19);
    ctx.moveTo(15, -21);
    ctx.lineTo(3, -19);
    ctx.stroke();
  } else {
    // Posh Tuxedo Cat wearing a golden monocle & crimson bow tie!
    fillStrokeEllipse(ctx, 0, 38, 32, 26, '#232024', 2.4);
    // White tuxedo bib
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(-14, 18);
    ctx.lineTo(14, 18);
    ctx.lineTo(0, 48);
    ctx.closePath();
    ctx.fill();
    // Red bow tie
    ctx.fillStyle = '#D93829';
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.lineTo(-14, 14);
    ctx.lineTo(-14, 30);
    ctx.closePath();
    ctx.moveTo(0, 22);
    ctx.lineTo(14, 14);
    ctx.lineTo(14, 30);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2);
    ctx.stroke();
    // Tuxedo cat head & pointed ears
    fillStrokeCircle(ctx, 0, -10, 24, '#232024', 2.4);
    ctx.fillStyle = '#232024';
    ctx.beginPath();
    ctx.moveTo(-20, -24);
    ctx.lineTo(-24, -46);
    ctx.lineTo(-6, -32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(20, -24);
    ctx.lineTo(24, -46);
    ctx.lineTo(6, -32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // White muzzle
    fillStrokeEllipse(ctx, 0, -2, 13, 9, '#FFFDF7', 0);
    fillStrokeCircle(ctx, 0, -4, 3, '#EA6464', 1.4);
    // Golden monocle + chain!
    fillStrokeCircle(ctx, -9, -13, 4.5, '#FFD452', 1.5);
    fillStrokeCircle(ctx, -9, -13, 2, INK, 0);
    fillStrokeCircle(ctx, 10, -13, 9, 'rgba(200, 245, 255, 0.38)', 2.4);
    ctx.strokeStyle = '#FFD452';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(10, -13, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(19, -12);
    ctx.quadraticCurveTo(28, 4, 22, 22);
    ctx.stroke();
  }
  ctx.restore();

  // 6. Rolling Wooden Library Ladder + ODDITY 1: Owl Eyewear (x: 192, y: 214)
  setInk(ctx, 5);
  ctx.strokeStyle = '#B8763C';
  ctx.beginPath();
  ctx.moveTo(182, 50);
  ctx.lineTo(156, 382);
  ctx.moveTo(222, 50);
  ctx.lineTo(196, 382);
  ctx.stroke();
  setInk(ctx, 2.2);
  for (let r = 0; r < 8; r++) {
    const ry = 82 + r * 38;
    const rx = 180 - r * 3;
    fillStrokeRect(ctx, rx, ry, 40, 6, '#C98446', 1.8);
  }

  // Wise Brown Owl perched on ladder!
  ctx.save();
  ctx.translate(192, 214);
  // Plump feathered body
  fillStrokeEllipse(ctx, 0, 12, 27, 32, '#8F5834', 2.6);
  fillStrokeEllipse(ctx, 0, 18, 17, 22, '#E8CCA2', 2);
  // Belly chevron feathers
  setInk(ctx, 1.8);
  for (let row = 0; row < 3; row++) {
    ctx.beginPath();
    ctx.arc(-6, 12 + row * 9, 4, 0, Math.PI);
    ctx.arc(6, 12 + row * 9, 4, 0, Math.PI);
    ctx.stroke();
  }
  // Wings
  fillStrokeEllipse(ctx, -24, 14, 8, 22, '#6E4022', 2.2, 0.12);
  fillStrokeEllipse(ctx, 24, 14, 8, 22, '#6E4022', 2.2, -0.12);
  // Head & ear tufts
  fillStrokeCircle(ctx, 0, -18, 23, '#8F5834', 2.6);
  ctx.fillStyle = '#6E4022';
  ctx.beginPath();
  ctx.moveTo(-18, -32);
  ctx.lineTo(-26, -48);
  ctx.lineTo(-6, -38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18, -32);
  ctx.lineTo(26, -48);
  ctx.lineTo(6, -38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Beak
  ctx.fillStyle = '#F2A324';
  ctx.beginPath();
  ctx.moveTo(-5, -14);
  ctx.lineTo(5, -14);
  ctx.lineTo(0, -4);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2);
  ctx.stroke();

  // EYEWEAR SWAP: Round Gold Spectacles vs Turquoise Star-Shaped Sunglasses!
  if (!isDiff) {
    fillStrokeCircle(ctx, -10, -21, 9, '#FFFDF7', 2.4);
    fillStrokeCircle(ctx, 10, -21, 9, '#FFFDF7', 2.4);
    fillStrokeCircle(ctx, -10, -21, 4, INK, 0);
    fillStrokeCircle(ctx, 10, -21, 4, INK, 0);
    ctx.strokeStyle = '#EAB026';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(-10, -21, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10, -21, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, -21);
    ctx.lineTo(1, -21);
    ctx.stroke();
  } else {
    // Huge funky turquoise star sunglasses!
    ctx.fillStyle = '#1CD4C4';
    setInk(ctx, 2.4);
    drawStarPath(ctx, -12, -21, 15, 7, 5);
    ctx.fill();
    ctx.stroke();
    drawStarPath(ctx, 12, -21, 15, 7, 5);
    ctx.fill();
    ctx.stroke();
    // Bright white lens glint
    ctx.strokeStyle = '#FFFDF7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-16, -24);
    ctx.lineTo(-9, -18);
    ctx.moveTo(8, -24);
    ctx.lineTo(15, -18);
    ctx.stroke();
  }
  ctx.restore();

  // 7. ODDITY 7: Parlor Rug on Floor (bottom center, x: 320, y: 458)
  ctx.save();
  ctx.translate(320, 458);
  if (!isDiff) {
    fillStrokeEllipse(ctx, 0, 0, 168, 42, '#F3E5C8', 2.8);
    fillStrokeEllipse(ctx, 0, 0, 140, 30, '#248078', 2.2);
    fillStrokeEllipse(ctx, 0, 0, 106, 20, '#F3E5C8', 2);
  } else {
    fillStrokeEllipse(ctx, 0, 0, 168, 42, '#D93829', 2.8);
    fillStrokeEllipse(ctx, 0, 0, 140, 30, '#EAB026', 2.2);
    fillStrokeEllipse(ctx, 0, 0, 106, 20, '#D93829', 2);
    ctx.fillStyle = '#FFE066';
    drawStarPath(ctx, 0, 0, 26, 12, 8);
    ctx.fill();
    setInk(ctx, 2);
    ctx.stroke();
  }
  ctx.restore();

  // 8. Velvet Winged Armchair (left) + ODDITY 8: Wax-Sealed Scroll (x: 102, y: 374)
  ctx.save();
  ctx.translate(98, 368);
  shadowOval(ctx, 0, 44, 56, 12, 0.24);
  fillStrokeRoundRect(ctx, -46, -54, 92, 82, 18, '#B8333D', 2.8);
  fillStrokeRoundRect(ctx, -56, -8, 22, 46, 8, '#9C2831', 2.6);
  fillStrokeRoundRect(ctx, 34, -8, 22, 46, 8, '#9C2831', 2.6);
  fillStrokeRoundRect(ctx, -38, 12, 76, 26, 8, '#D1444E', 2.5);
  fillStrokeRect(ctx, -38, 38, 10, 16, '#4D2818', 2);
  fillStrokeRect(ctx, 28, 38, 10, 16, '#4D2818', 2);
  // ODDITY 8: Rolled Parchment Scroll resting on seat (present Left, missing Right)
  if (!isDiff) {
    ctx.save();
    ctx.translate(4, 4);
    ctx.rotate(-0.18);
    fillStrokeRoundRect(ctx, -30, -10, 60, 20, 8, '#FCECC9', 2.4);
    fillStrokeCircle(ctx, -28, 0, 8, '#EAD2A2', 2.2);
    fillStrokeRect(ctx, -4, -10, 8, 20, '#248078', 2);
    fillStrokeCircle(ctx, 0, 2, 7, '#FFD14B', 2);
    ctx.restore();
  }
  ctx.restore();

  // 9. Central Oak Study Desk + ODDITY 5: Banker's Lamp + ODDITY 2: Globe vs Giant Yarn Ball!
  shadowOval(ctx, 354, 412, 134, 14, 0.24);
  fillStrokeRoundRect(ctx, 226, 332, 256, 18, 4, '#A66235', 2.8);
  fillStrokeRect(ctx, 238, 350, 58, 62, '#7D4424', 2.6);
  fillStrokeRect(ctx, 412, 350, 58, 62, '#7D4424', 2.6);
  fillStrokeCircle(ctx, 267, 376, 4.5, '#EAB026', 1.8);
  fillStrokeCircle(ctx, 441, 376, 4.5, '#EAB026', 1.8);

  // Inkwell & white feather quill (decoy prop)
  fillStrokeRoundRect(ctx, 336, 314, 20, 18, 4, '#242733', 2.2);
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.moveTo(348, 316);
  ctx.quadraticCurveTo(366, 282, 378, 274);
  ctx.quadraticCurveTo(366, 304, 352, 316);
  ctx.fill();
  setInk(ctx, 2);
  ctx.stroke();

  // ODDITY 5: Banker's Lamp (x: 274, y: 298) — Emerald Green vs Bright Tangerine Shade!
  ctx.save();
  ctx.translate(274, 304);
  // Warm glow pool on desk
  ctx.fillStyle = isDiff ? 'rgba(255, 138, 61, 0.24)' : 'rgba(130, 235, 180, 0.22)';
  ctx.beginPath();
  ctx.moveTo(-26, -12);
  ctx.lineTo(26, -12);
  ctx.lineTo(44, 28);
  ctx.lineTo(-44, 28);
  ctx.closePath();
  ctx.fill();
  // Brass stem & base
  fillStrokeRect(ctx, -4, -18, 8, 42, '#E0A834', 2.2);
  fillStrokeRoundRect(ctx, -20, 20, 40, 9, 4, '#E0A834', 2.4);
  // Glass shade
  ctx.fillStyle = isDiff ? '#FF6A2B' : '#1E9E6E';
  ctx.beginPath();
  ctx.moveTo(-30, -8);
  ctx.quadraticCurveTo(-28, -32, 0, -32);
  ctx.quadraticCurveTo(28, -32, 30, -8);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.6);
  ctx.stroke();
  ctx.restore();

  // ODDITY 2: Desk Globe vs Giant Magenta Yarn Ball with Knitting Needles (x: 424, y: 294)
  ctx.save();
  ctx.translate(424, 294);
  if (!isDiff) {
    // Classic brass & teal world globe
    fillStrokeRoundRect(ctx, -20, 30, 40, 8, 3, '#D49A2A', 2.2);
    fillStrokeRect(ctx, -4, 18, 8, 14, '#D49A2A', 2);
    // Meridian arc
    setInk(ctx, 3.2);
    ctx.beginPath();
    ctx.arc(0, -4, 32, -Math.PI * 0.42, Math.PI * 0.62);
    ctx.stroke();
    // Globe sphere
    fillStrokeCircle(ctx, 0, -4, 26, '#3AA7B5', 2.6);
    // Continents
    ctx.fillStyle = '#E8C574';
    ctx.beginPath();
    ctx.ellipse(-8, -10, 10, 8, -0.3, 0, Math.PI * 2);
    ctx.ellipse(10, 4, 9, 10, 0.2, 0, Math.PI * 2);
    ctx.fill();
    setInk(ctx, 1.8);
    ctx.stroke();
  } else {
    // Giant Magenta Knitted Yarn Ball with two golden knitting needles!
    // Knitting needles poking diagonally through
    setInk(ctx, 3.6);
    ctx.beginPath();
    ctx.moveTo(-36, -34);
    ctx.lineTo(34, 24);
    ctx.moveTo(36, -34);
    ctx.lineTo(-34, 24);
    ctx.stroke();
    fillStrokeCircle(ctx, -37, -35, 6, '#FFD13B', 2.2);
    fillStrokeCircle(ctx, 37, -35, 6, '#FFD13B', 2.2);
    // Plump yarn sphere
    fillStrokeCircle(ctx, 0, 2, 30, '#E0488A', 2.8);
    // Yarn wrap arcs
    setInk(ctx, 2.2);
    ctx.beginPath();
    ctx.arc(-6, 0, 22, -0.8, 1.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8, 6, 20, 2.0, 4.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-24, -10);
    ctx.quadraticCurveTo(0, -2, 26, -8);
    ctx.moveTo(-24, 12);
    ctx.quadraticCurveTo(0, 22, 24, 8);
    ctx.stroke();
    // Loose yarn tail trailing on desk
    ctx.strokeStyle = '#E0488A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(22, 24);
    ctx.bezierCurveTo(38, 36, 18, 42, 40, 38);
    ctx.stroke();
  }
  ctx.restore();

  // 10. Side Table (far right) + ODDITY 4: Stack of Books vs Triple Cheeseburger (x: 562, y: 342)
  fillStrokeRoundRect(ctx, 514, 370, 96, 14, 4, '#A66235', 2.5);
  fillStrokeRect(ctx, 526, 384, 10, 48, '#7D4424', 2.2);
  fillStrokeRect(ctx, 588, 384, 10, 48, '#7D4424', 2.2);

  ctx.save();
  ctx.translate(562, 344);
  if (!isDiff) {
    // Neat stack of emerald & navy encyclopedias
    fillStrokeRoundRect(ctx, -34, 10, 68, 16, 3, '#1F7A73', 2.4);
    fillStrokeRect(ctx, -28, 14, 56, 8, '#FAF2E1', 1.6);
    fillStrokeRoundRect(ctx, -30, -8, 60, 18, 3, '#335B9E', 2.4);
    fillStrokeRect(ctx, -22, -2, 44, 6, '#EAB026', 1.6);
    fillStrokeRoundRect(ctx, -26, -24, 52, 16, 3, '#258A5E', 2.4);
  } else {
    // Comical giant triple-decker cheeseburger right on the library table!
    // Bottom bun
    fillStrokeRoundRect(ctx, -32, 12, 64, 14, 6, '#E8A24A', 2.4);
    // Juicy patty + melted cheddar triangles
    fillStrokeRoundRect(ctx, -35, 2, 70, 12, 5, '#6E3622', 2.4);
    ctx.fillStyle = '#FFD13B';
    ctx.beginPath();
    ctx.moveTo(-30, 2);
    ctx.lineTo(30, 2);
    ctx.lineTo(14, 14);
    ctx.lineTo(0, 4);
    ctx.lineTo(-16, 14);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2);
    ctx.stroke();
    // Tomato & wavy lettuce
    fillStrokeRoundRect(ctx, -32, -6, 64, 8, 3, '#D93829', 2);
    fillStrokeRoundRect(ctx, -36, -12, 72, 7, 4, '#56B856', 2);
    // Domed sesame top bun
    ctx.fillStyle = '#E8A24A';
    ctx.beginPath();
    ctx.arc(0, -12, 32, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.5);
    ctx.stroke();
    // Sesame seeds
    ctx.fillStyle = '#FFF7DF';
    [[-14, -26], [0, -32], [14, -25], [-5, -20], [10, -18]].forEach(([sx, sy]) => {
      fillStrokeEllipse(ctx, sx, sy, 3.2, 1.8, '#FFF7DF', 0, 0.3);
    });
    // Olive toothpick on top
    setInk(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(0, -56);
    ctx.stroke();
    fillStrokeCircle(ctx, 0, -52, 5, '#6AB04C', 2);
  }
  ctx.restore();

  // 11. Flickering brass candelabra on bookcase top (decoy prop)
  ctx.save();
  ctx.translate(534, 24);
  const flicker = Math.sin(t * 9) * 1.4;
  fillStrokeCircle(ctx, -18, -14 + flicker * 0.4, 5, '#FFD452', 1.5);
  fillStrokeCircle(ctx, 0, -18 - flicker * 0.4, 5.5, '#FFD452', 1.5);
  fillStrokeCircle(ctx, 18, -14 + flicker * 0.3, 5, '#FFD452', 1.5);
  fillStrokeRect(ctx, -21, -8, 6, 12, '#FFFDF7', 1.8);
  fillStrokeRect(ctx, -3, -12, 6, 16, '#FFFDF7', 1.8);
  fillStrokeRect(ctx, 15, -8, 6, 12, '#FFFDF7', 1.8);
  ctx.restore();

  applyRisoFinish(ctx);
}

// ============================================================================
// WORLD 3: SUNSET PIER BOARDWALK
// ============================================================================
function drawBoardwalkScene(ctx, isDiff, t) {
  // 1. Vibrant sunset sky bands (editorial risograph flat bands — crisp, warm, alive!)
  ctx.fillStyle = '#FF8A5B';
  ctx.fillRect(0, 0, SCENE_W, 86);
  ctx.fillStyle = '#FFB26B';
  ctx.fillRect(0, 86, SCENE_W, 68);
  ctx.fillStyle = '#FFE08A';
  ctx.fillRect(0, 154, SCENE_W, 56);

  // Giant warm sun disc setting over horizon
  fillStrokeCircle(ctx, 356, 186, 56, '#FFF1A8', 2.4);

  // Soft editorial clouds (clean closed silhouette)
  const drift = Math.sin(t * 0.5) * 8;
  const drawCloud = (cx, cy, s) => {
    ctx.save();
    ctx.translate(cx + drift, cy);
    ctx.scale(s, s);
    ctx.fillStyle = '#FFF5E1';
    ctx.beginPath();
    ctx.moveTo(-28, 12);
    ctx.arc(-18, 0, 14, Math.PI * 0.5, Math.PI * 1.65);
    ctx.arc(2, -9, 19, Math.PI * 1.15, Math.PI * 1.9);
    ctx.arc(22, 0, 13, Math.PI * 1.35, Math.PI * 0.5);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.2);
    ctx.stroke();
    ctx.restore();
  };
  drawCloud(152, 54, 0.9);
  drawCloud(488, 68, 1.05);

  // Distant flying gulls (decoy props)
  setInk(ctx, 2.2);
  [[370, 62], [412, 46], [438, 80]].forEach(([gx, gy], i) => {
    const flap = Math.sin(t * 4 + i * 1.4) * 3;
    ctx.beginPath();
    ctx.moveTo(gx - 12, gy + flap);
    ctx.quadraticCurveTo(gx - 6, gy - 8, gx, gy);
    ctx.quadraticCurveTo(gx + 6, gy - 8, gx + 12, gy + flap);
    ctx.stroke();
  });

  // 2. Turquoise Ocean with Scalloped Waves
  fillStrokeRect(ctx, 0, 206, SCENE_W, 108, '#1FA3A0', 2.4);
  ctx.fillStyle = '#188587';
  ctx.fillRect(0, 248, SCENE_W, 66);
  // Wave crests
  ctx.strokeStyle = '#A8F0E8';
  ctx.lineWidth = 2.4;
  for (let row = 0; row < 3; row++) {
    const wy = 224 + row * 28;
    const shift = Math.sin(t * 1.6 + row) * 6;
    for (let wx = 18; wx < SCENE_W; wx += 88) {
      ctx.beginPath();
      ctx.arc(wx + shift, wy, 14, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  }

  // 3. ODDITY 4: Coastal Lighthouse (top-left, x: 84, y: 158) — Lantern Dome vs Giant Pineapple!
  ctx.save();
  ctx.translate(84, 198);
  // Rocky headland
  ctx.fillStyle = '#5D534B';
  ctx.beginPath();
  ctx.moveTo(-64, 18);
  ctx.quadraticCurveTo(0, -14, 64, 18);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.4);
  ctx.stroke();
  // Tapered red & cream striped lighthouse tower
  ctx.fillStyle = '#FAF2E1';
  ctx.beginPath();
  ctx.moveTo(-24, 10);
  ctx.lineTo(-16, -78);
  ctx.lineTo(16, -78);
  ctx.lineTo(24, 10);
  ctx.closePath();
  ctx.fill();
  // Red bands
  ctx.fillStyle = '#D93829';
  ctx.fillRect(-20, -24, 40, 18);
  ctx.fillRect(-17, -62, 34, 18);
  setInk(ctx, 2.6);
  ctx.beginPath();
  ctx.moveTo(-24, 10);
  ctx.lineTo(-16, -78);
  ctx.lineTo(16, -78);
  ctx.lineTo(24, 10);
  ctx.closePath();
  ctx.stroke();
  // Gallery balcony
  fillStrokeRoundRect(ctx, -24, -86, 48, 9, 3, '#2D3036', 2.2);

  if (!isDiff) {
    // Classic lantern room & crimson cupola dome
    fillStrokeRect(ctx, -14, -108, 28, 22, '#FFF3A8', 2.4);
    ctx.fillStyle = '#D93829';
    ctx.beginPath();
    ctx.arc(0, -108, 16, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.4);
    ctx.stroke();
    setInk(ctx, 2.4);
    ctx.beginPath();
    ctx.moveTo(0, -124);
    ctx.lineTo(0, -134);
    ctx.stroke();
  } else {
    // Giant Golden Pineapple sitting right on top of the lighthouse!
    // Spiky green crown leaves
    ctx.fillStyle = '#33A357';
    ctx.beginPath();
    ctx.moveTo(0, -124);
    ctx.lineTo(-20, -156);
    ctx.lineTo(-8, -136);
    ctx.lineTo(0, -166);
    ctx.lineTo(8, -136);
    ctx.lineTo(20, -156);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.4);
    ctx.stroke();
    // Plump pineapple fruit body
    fillStrokeEllipse(ctx, 0, -110, 22, 26, '#F7B529', 2.8);
    // Criss-cross diamond texture
    setInk(ctx, 1.8);
    for (let d = -12; d <= 12; d += 12) {
      ctx.beginPath();
      ctx.moveTo(d - 12, -124);
      ctx.lineTo(d + 12, -94);
      ctx.moveTo(d + 12, -124);
      ctx.lineTo(d - 12, -94);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 4. ODDITY 5: Carnival Ferris Wheel (center-left, x: 254, y: 136)
  ctx.save();
  ctx.translate(254, 134);
  const wheelRot = t * 0.18;
  // A-frame support legs
  setInk(ctx, 4.5);
  ctx.strokeStyle = '#35312E';
  ctx.beginPath();
  ctx.moveTo(-36, 78);
  ctx.lineTo(0, 0);
  ctx.lineTo(36, 78);
  ctx.stroke();
  // Outer rim & spokes
  setInk(ctx, 3);
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = wheelRot + (i * Math.PI) / 4;
    setInk(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 62, Math.sin(a) * 62);
    ctx.stroke();
    const gx = Math.cos(a) * 62;
    const gy = Math.sin(a) * 62;
    const cabCol = isDiff
      ? (i % 2 === 0 ? '#D93829' : '#61E294')
      : (i % 2 === 0 ? '#1F7A73' : '#F2B830');
    fillStrokeRoundRect(ctx, gx - 8, gy - 6, 16, 13, 4, cabCol, 2);
  }
  if (!isDiff) {
    fillStrokeCircle(ctx, 0, 0, 11, '#FFFDF7', 2.4);
    fillStrokeCircle(ctx, 0, 0, 4, '#1F7A73', 0);
  } else {
    // Big bright vermilion heart at the Ferris wheel hub!
    ctx.fillStyle = '#D93829';
    ctx.beginPath();
    ctx.moveTo(0, 16);
    ctx.bezierCurveTo(-22, 4, -22, -16, -9, -16);
    ctx.bezierCurveTo(-2, -16, 0, -10, 0, -8);
    ctx.bezierCurveTo(0, -10, 2, -16, 9, -16);
    ctx.bezierCurveTo(22, -16, 22, 4, 0, 16);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.4);
    ctx.stroke();
  }
  ctx.restore();

  // 5. ODDITY 6: Harbor Sailboat (right ocean, x: 422, y: 228) — Cream Sail vs Yellow-Navy Striped Sail!
  ctx.save();
  ctx.translate(422, 232 + Math.sin(t * 2.2) * 3);
  // Mast
  setInk(ctx, 3);
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.lineTo(0, -56);
  ctx.stroke();
  // Main sail
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(2, -52);
  ctx.lineTo(36, 4);
  ctx.lineTo(2, 4);
  ctx.closePath();
  ctx.fillStyle = isDiff ? '#FFD13B' : '#FFFDF7';
  ctx.fill();
  if (isDiff) {
    ctx.clip();
    ctx.fillStyle = '#233D7A';
    ctx.fillRect(0, -38, 40, 10);
    ctx.fillRect(0, -16, 40, 10);
  }
  ctx.restore();
  setInk(ctx, 2.4);
  ctx.beginPath();
  ctx.moveTo(2, -52);
  ctx.lineTo(36, 4);
  ctx.lineTo(2, 4);
  ctx.closePath();
  ctx.stroke();
  // Jib sail
  ctx.fillStyle = isDiff ? '#D93829' : '#FCE4B8';
  ctx.beginPath();
  ctx.moveTo(-3, -44);
  ctx.lineTo(-26, 4);
  ctx.lineTo(-3, 4);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();
  // Boat hull
  ctx.fillStyle = '#D93829';
  ctx.beginPath();
  ctx.moveTo(-34, 8);
  ctx.lineTo(42, 8);
  ctx.lineTo(28, 22);
  ctx.lineTo(-22, 22);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.5);
  ctx.stroke();
  ctx.restore();

  // 6. Timber Boardwalk Deck & Railing Posts
  fillStrokeRect(ctx, 0, 310, SCENE_W, 210, '#D99B58', 2.6);
  // Perspective wooden plank grooves
  ctx.strokeStyle = 'rgba(29, 26, 23, 0.28)';
  ctx.lineWidth = 1.8;
  for (let y = 336; y < SCENE_H; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_W, y);
    ctx.stroke();
  }
  for (let x = 36; x < SCENE_W; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 310);
    ctx.lineTo(x - 18, SCENE_H);
    ctx.stroke();
  }

  // Pier wooden railing along edge
  fillStrokeRect(ctx, 0, 276, SCENE_W, 12, '#A86734', 2.4);
  [30, 152, 274, 396, 518, 616].forEach((px) => {
    fillStrokeRect(ctx, px, 268, 16, 52, '#8F5428', 2.4);
  });

  // Festive Pennant Bunting across top
  setInk(ctx, 2);
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.quadraticCurveTo(320, 68, SCENE_W, 22);
  ctx.stroke();
  const penCols = ['#D93829', '#FFD13B', '#1F7A73', '#FFFDF7'];
  for (let i = 0; i < 12; i++) {
    const px = 26 + i * 54;
    const py = 24 + Math.sin((i / 11) * Math.PI) * 22;
    ctx.fillStyle = penCols[i % penCols.length];
    ctx.beginPath();
    ctx.moveTo(px - 12, py);
    ctx.lineTo(px + 12, py + 2);
    ctx.lineTo(px, py + 22);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 1.8);
    ctx.stroke();
  }

  // 7. ODDITY 2: Lifebuoy Ring vs Giant Watermelon Ring (on railing, x: 288, y: 298)
  ctx.save();
  ctx.translate(288, 298);
  shadowOval(ctx, 2, 34, 30, 7, 0.22);
  if (!isDiff) {
    // Classic red & white striped lifebuoy
    fillStrokeCircle(ctx, 0, 0, 32, '#FFFDF7', 2.8);
    ctx.fillStyle = '#D93829';
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 - 0.3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 32, a, a + 0.6);
      ctx.closePath();
      ctx.fill();
    }
    setInk(ctx, 2.8);
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.stroke();
    fillStrokeCircle(ctx, 0, 0, 14, '#A86734', 2.5);
  } else {
    // Giant sliced green & crimson watermelon ring with black seeds!
    fillStrokeCircle(ctx, 0, 0, 34, '#2C994C', 2.8);
    fillStrokeCircle(ctx, 0, 0, 28, '#EBF7D4', 1.8);
    fillStrokeCircle(ctx, 0, 0, 24, '#F04A56', 2);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      fillStrokeEllipse(ctx, Math.cos(a) * 18, Math.sin(a) * 18, 3.2, 1.8, INK, 0, a);
    }
    fillStrokeCircle(ctx, 0, 0, 11, '#A86734', 2.4);
  }
  ctx.restore();

  // 8. ODDITY 1: Plump Seagull on Wooden Bollard (left, x: 102, y: 364) — Fish vs Pink Donut!
  ctx.save();
  ctx.translate(102, 386);
  shadowOval(ctx, 0, 44, 36, 9, 0.22);
  // Mooring bollard + coiled rope
  fillStrokeRoundRect(ctx, -20, 6, 40, 42, 6, '#6E4A35', 2.6);
  fillStrokeRoundRect(ctx, -26, 0, 52, 12, 5, '#593A28', 2.6);
  // Seagull legs
  setInk(ctx, 2.8);
  ctx.strokeStyle = '#F28E2B';
  ctx.beginPath();
  ctx.moveTo(-6, -12);
  ctx.lineTo(-8, 2);
  ctx.moveTo(6, -12);
  ctx.lineTo(8, 2);
  ctx.stroke();
  // Chubby white seagull body & slate wing
  fillStrokeEllipse(ctx, -2, -26, 28, 20, '#FFFDF7', 2.6);
  fillStrokeEllipse(ctx, -10, -24, 18, 11, '#8FA1B3', 2.2, -0.15);
  // Head
  fillStrokeCircle(ctx, 14, -46, 15, '#FFFDF7', 2.6);
  fillStrokeCircle(ctx, 18, -48, 3, INK, 0);
  // Orange beak
  ctx.fillStyle = '#F28E2B';
  ctx.beginPath();
  ctx.moveTo(26, -48);
  ctx.lineTo(44, -44);
  ctx.lineTo(26, -38);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();

  // CATCH SWAP: Silver Fish vs Giant Pink Frosted Donut!
  if (!isDiff) {
    ctx.save();
    ctx.translate(46, -38);
    ctx.rotate(0.28);
    fillStrokeEllipse(ctx, 0, 0, 20, 9, '#7FC6E8', 2.2);
    ctx.fillStyle = '#7FC6E8';
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(28, -9);
    ctx.lineTo(28, 9);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2);
    ctx.stroke();
    fillStrokeCircle(ctx, -10, -2, 2.2, INK, 0);
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(48, -38);
    fillStrokeCircle(ctx, 0, 0, 18, '#E6A357', 2.4);
    fillStrokeCircle(ctx, 0, 0, 14, '#FF70A6', 2);
    fillStrokeCircle(ctx, 0, 0, 6, '#D99B58', 2);
    // Colorful sprinkles
    const spr = [[-8, -7, '#FFF'], [8, -6, '#FFD13B'], [9, 6, '#28C7B7'], [-7, 7, '#FFD13B'], [0, -10, '#28C7B7']];
    spr.forEach(([sx, sy, sc]) => {
      ctx.strokeStyle = sc;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(sx - 2, sy - 1);
      ctx.lineTo(sx + 2, sy + 1);
      ctx.stroke();
    });
    ctx.restore();
  }
  ctx.restore();

  // 9. ODDITY 8: Brass Pier Telescope (left-center boardwalk, x: 212, y: 392) — Present vs Missing!
  if (!isDiff) {
    ctx.save();
    ctx.translate(212, 396);
    shadowOval(ctx, 0, 56, 24, 7, 0.22);
    fillStrokeRoundRect(ctx, -18, 44, 36, 12, 4, '#4C5661', 2.4);
    fillStrokeRect(ctx, -6, -12, 12, 58, '#6B7885', 2.4);
    ctx.rotate(-0.18);
    fillStrokeRoundRect(ctx, -28, -28, 56, 22, 8, '#EAB026', 2.6);
    fillStrokeCircle(ctx, 26, -17, 10, '#78D6E8', 2.2);
    ctx.restore();
  }

  // 10. Snack Counter & ODDITY 3: Ice Cream Cone vs Potted Cactus (right, x: 544, y: 318)
  fillStrokeRoundRect(ctx, 484, 356, 132, 88, 8, '#FFF5E1', 2.6);
  // Coral & cream awning stripes
  for (let i = 0; i < 6; i++) {
    fillStrokeRect(ctx, 484 + i * 22, 356, 22, 20, i % 2 === 0 ? '#D93829' : '#FFF5E1', 2);
  }
  fillStrokeRoundRect(ctx, 476, 344, 148, 16, 4, '#B86E38', 2.5);
  // Starfish decoy prop on boardwalk
  ctx.save();
  ctx.translate(318, 466);
  ctx.fillStyle = '#F26430';
  drawStarPath(ctx, 0, 0, 20, 9, 5);
  ctx.fill();
  setInk(ctx, 2.2);
  ctx.stroke();
  ctx.restore();

  // ODDITY 3: Triple-Scoop Ice Cream Cone vs Blooming Cactus in a Cone!
  ctx.save();
  ctx.translate(548, 314);
  // Waffle cone base in holder
  ctx.fillStyle = '#E6A04B';
  ctx.beginPath();
  ctx.moveTo(-20, -14);
  ctx.lineTo(20, -14);
  ctx.lineTo(0, 32);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.5);
  ctx.stroke();
  fillStrokeRect(ctx, -18, 22, 36, 10, '#1F7A73', 2);

  if (!isDiff) {
    // Three lush ice cream scoops + cherry!
    fillStrokeCircle(ctx, -12, -24, 16, '#FF8AA8', 2.4); // strawberry
    fillStrokeCircle(ctx, 12, -24, 16, '#7FE3BE', 2.4); // mint
    fillStrokeCircle(ctx, 0, -44, 16, '#FFF2B2', 2.4); // vanilla
    fillStrokeCircle(ctx, 0, -63, 7, '#D93829', 2.2); // cherry
  } else {
    // Prickly blooming green saguaro cactus stuffed into the waffle cone!
    fillStrokeRoundRect(ctx, -14, -68, 28, 58, 14, '#369E54', 2.6);
    // Left & right cactus arms
    fillStrokeRoundRect(ctx, -32, -46, 20, 14, 7, '#369E54', 2.4);
    fillStrokeRoundRect(ctx, -32, -62, 13, 24, 6, '#369E54', 2.4);
    fillStrokeRoundRect(ctx, 12, -42, 20, 14, 7, '#369E54', 2.4);
    fillStrokeRoundRect(ctx, 19, -58, 13, 24, 6, '#369E54', 2.4);
    // Bright coral cactus flower on top
    fillStrokeCircle(ctx, 0, -72, 9, '#FF5E7E', 2.2);
    fillStrokeCircle(ctx, 0, -72, 3.5, '#FFD13B', 0);
  }
  ctx.restore();

  // 11. ODDITY 7: Big Pier Sun Umbrella (bottom center-right, x: 406, y: 408)
  ctx.save();
  ctx.translate(406, 408);
  shadowOval(ctx, 0, 74, 58, 12, 0.22);
  // Pole
  fillStrokeRect(ctx, -4, -14, 8, 88, '#FFF5E1', 2.4);
  if (!isDiff) {
    // Coral & cream striped canopy
    ctx.beginPath();
    ctx.arc(0, 0, 74, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#E85D4A';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#FFF5E1';
    ctx.fillRect(-38, -76, 24, 78);
    ctx.fillRect(14, -76, 24, 78);
    ctx.restore();
    setInk(ctx, 2.8);
    ctx.beginPath();
    ctx.arc(0, 0, 74, Math.PI, 0);
    ctx.closePath();
    ctx.stroke();
  } else {
    // Bright teal canopy with giant golden polka dots!
    ctx.beginPath();
    ctx.arc(0, 0, 74, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#1B8F8A';
    ctx.fill();
    ctx.save();
    ctx.clip();
    [[-46, -18], [-18, -42], [20, -44], [46, -18], [0, -16]].forEach(([dx, dy]) => {
      fillStrokeCircle(ctx, dx, dy, 12, '#FFD13B', 2);
    });
    ctx.restore();
    setInk(ctx, 2.8);
    ctx.beginPath();
    ctx.arc(0, 0, 74, Math.PI, 0);
    ctx.closePath();
    ctx.stroke();
  }
  fillStrokeCircle(ctx, 0, -76, 6, '#FFD13B', 2.2);
  ctx.restore();

  applyRisoFinish(ctx);
}

// ============================================================================
// WORLD 4: LANTERN NIGHT MARKET
// ============================================================================
function drawMarketScene(ctx, isDiff, t) {
  // 1. Deep twilight teal night sky + distant alleyway backdrop (fills cleanly to cobbles at y=370)
  ctx.fillStyle = '#142938';
  ctx.fillRect(0, 0, SCENE_W, 372);
  // Distant dim alley wall behind the market stalls
  ctx.fillStyle = '#1C3546';
  ctx.fillRect(0, 216, SCENE_W, 156);
  // Warm distant alley windows
  fillStrokeRect(ctx, 154, 242, 34, 42, '#E8B65A', 2);
  fillStrokeRect(ctx, 468, 250, 24, 38, '#E8B65A', 2);

  const stars = [[66, 36], [122, 62], [244, 34], [386, 48], [468, 28], [590, 52], [312, 68]];
  stars.forEach(([sx, sy], i) => {
    const r = 2 + Math.sin(t * 2.5 + i) * 0.8;
    fillStrokeCircle(ctx, sx, sy, r, '#FFE588', 0);
  });
  // Glowing moon
  fillStrokeCircle(ctx, 496, 56, 20, '#FFE485', 2);
  ctx.fillStyle = '#142938';
  ctx.beginPath();
  ctx.arc(505, 50, 17, 0, Math.PI * 2);
  ctx.fill();

  // Side shop facades & warm shoji glowing windows with wooden lattice grids
  fillStrokeRect(ctx, 0, 146, 138, 224, '#243D4D', 2.4);
  fillStrokeRect(ctx, 488, 118, 152, 252, '#243D4D', 2.4);
  fillStrokeRect(ctx, 24, 174, 48, 56, '#F7C96B', 2.2);
  setInk(ctx, 1.6);
  ctx.beginPath();
  ctx.moveTo(48, 174); ctx.lineTo(48, 230);
  ctx.moveTo(24, 202); ctx.lineTo(72, 202);
  ctx.stroke();

  fillStrokeRect(ctx, 528, 198, 66, 54, '#F7C96B', 2.2);
  setInk(ctx, 1.6);
  ctx.beginPath();
  ctx.moveTo(550, 198); ctx.lineTo(550, 252);
  ctx.moveTo(572, 198); ctx.lineTo(572, 252);
  ctx.moveTo(528, 225); ctx.lineTo(594, 225);
  ctx.stroke();

  // Roof cat silhouette (decoy charm)
  fillStrokeCircle(ctx, 546, 108, 9, '#11161C', 0);
  fillStrokeEllipse(ctx, 562, 112, 14, 9, '#11161C', 0);

  // 2. Cobblestone night-market alleyway
  fillStrokeRect(ctx, 0, 370, SCENE_W, 150, '#3D4852', 2.5);
  ctx.strokeStyle = 'rgba(29, 26, 23, 0.35)';
  ctx.lineWidth = 1.8;
  for (let row = 0; row < 5; row++) {
    const cy = 370 + row * 30;
    const off = (row % 2) * 28;
    for (let cx = off - 28; cx < SCENE_W; cx += 56) {
      ctx.fillStyle = ((row + Math.floor(cx / 56)) % 3 === 0) ? '#4A5763' : '#3A444E';
      fillStrokeRoundRect(ctx, cx + 2, cy + 2, 52, 26, 6, ctx.fillStyle, 1.8);
    }
  }

  // 3. Central Wooden Street-Food Stall
  // Tiled dark eaves roof
  ctx.fillStyle = '#2B3540';
  ctx.beginPath();
  ctx.moveTo(188, 166);
  ctx.lineTo(486, 166);
  ctx.lineTo(464, 126);
  ctx.lineTo(210, 126);
  ctx.closePath();
  ctx.fill();
  setInk(ctx, 2.8);
  ctx.stroke();

  // Warm illuminated interior of stall
  fillStrokeRect(ctx, 212, 166, 250, 206, '#FFE3A8', 2.8);
  // Back wall wooden shelf & bottles + menu chalkboard with chalk doodles
  fillStrokeRect(ctx, 224, 248, 226, 8, '#8C4E28', 2);
  fillStrokeRoundRect(ctx, 238, 222, 14, 26, 3, '#3D9E8A', 1.8);
  fillStrokeRoundRect(ctx, 258, 226, 14, 22, 3, '#E89B38', 1.8);
  fillStrokeRect(ctx, 404, 258, 48, 44, '#243330', 2.2); // menu chalkboard
  ctx.strokeStyle = '#FFF5E1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(412, 270); ctx.lineTo(442, 270);
  ctx.moveTo(412, 280); ctx.lineTo(436, 280);
  ctx.moveTo(412, 290); ctx.lineTo(444, 290);
  ctx.stroke();
  // Timber support posts
  fillStrokeRect(ctx, 208, 166, 16, 206, '#7D4222', 2.6);
  fillStrokeRect(ctx, 452, 166, 16, 206, '#7D4222', 2.6);
  // Stall wooden counter
  fillStrokeRoundRect(ctx, 198, 344, 280, 18, 4, '#C27438', 2.6);
  fillStrokeRect(ctx, 206, 362, 264, 48, '#8C4E28', 2.6);

  // 4. ODDITY 5: Noren Stall Curtain (center, x: 338, y: 204) — Indigo Waves vs Vermilion Moons!
  for (let i = 0; i < 3; i++) {
    const nx = 230 + i * 74;
    const sway = Math.sin(t * 2 + i * 0.8) * 2;
    ctx.save();
    ctx.translate(nx, 168);
    fillStrokeRoundRect(ctx, sway, 0, 68, 72, 4, isDiff ? '#D93829' : '#25437A', 2.5);
    if (!isDiff) {
      // Crisp white wave crest arcs
      ctx.strokeStyle = '#FFFDF7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(34 + sway, 46, 18, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(34 + sway, 58, 11, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
    } else {
      // Bold golden crescent moon on vermilion cloth
      fillStrokeCircle(ctx, 34 + sway, 38, 16, '#FFD449', 2);
      ctx.fillStyle = '#D93829';
      ctx.beginPath();
      ctx.arc(41 + sway, 34, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 5. Overhead Lantern Garland (decoy warm lights)
  setInk(ctx, 2.4);
  ctx.beginPath();
  ctx.moveTo(0, 82);
  ctx.quadraticCurveTo(320, 136, SCENE_W, 86);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const lx = 44 + i * 68;
    const ly = 90 + Math.sin((i / 8) * Math.PI) * 24;
    if (i === 1) continue; // reserve space for giant Oddity 3 lantern
    fillStrokeCircle(ctx, lx, ly + 10, 11, i % 2 === 0 ? '#FF6B4A' : '#FFD449', 2);
  }

  // 6. ODDITY 3: Giant Hanging Paper Lantern (top-left, x: 146, y: 142) — Vermilion Kanji vs Winking Smiley!
  ctx.save();
  const lSway = Math.sin(t * 2.1) * 0.05;
  ctx.translate(146, 94);
  ctx.rotate(lSway);
  setInk(ctx, 2.6);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 16);
  ctx.stroke();
  if (!isDiff) {
    // Classic tall vermilion pleated lantern
    fillStrokeEllipse(ctx, 0, 54, 34, 40, '#E03D2F', 2.8);
    fillStrokeRect(ctx, -18, 12, 36, 9, '#24201C', 2.2);
    fillStrokeRect(ctx, -18, 90, 36, 9, '#24201C', 2.2);
    // Decorative cream calligraphy band
    fillStrokeRect(ctx, -20, 36, 40, 36, '#FFF4DC', 2);
    setInk(ctx, 3);
    ctx.beginPath();
    ctx.moveTo(-8, 46);
    ctx.lineTo(8, 46);
    ctx.moveTo(0, 42);
    ctx.lineTo(0, 64);
    ctx.moveTo(-10, 56);
    ctx.lineTo(10, 56);
    ctx.stroke();
  } else {
    // Bright Sunny Yellow Round Lantern with cheeky winking smiley face!
    fillStrokeCircle(ctx, 0, 54, 38, '#FFD83B', 2.8);
    fillStrokeRect(ctx, -18, 13, 36, 9, '#24201C', 2.2);
    fillStrokeRect(ctx, -18, 88, 36, 9, '#24201C', 2.2);
    // Rosy cheeks
    fillStrokeCircle(ctx, -19, 58, 6, '#FF7B7B', 0);
    fillStrokeCircle(ctx, 19, 58, 6, '#FF7B7B', 0);
    // Open eye + winking eye + big grin
    fillStrokeCircle(ctx, -12, 46, 4.5, INK, 0);
    setInk(ctx, 3.2);
    ctx.beginPath();
    ctx.arc(12, 47, 6, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 56, 13, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // Tassel
  setInk(ctx, 3);
  ctx.strokeStyle = '#FFD449';
  ctx.beginPath();
  ctx.moveTo(0, 99);
  ctx.lineTo(0, 120);
  ctx.stroke();
  ctx.restore();

  // 7. ODDITY 8: Hanging Eave Signboard (top-right, x: 566, y: 146) — Gold Moon vs Coral Star!
  ctx.save();
  ctx.translate(566, 146);
  fillStrokeRoundRect(ctx, -34, -46, 68, 92, 10, '#1D2938', 2.8);
  fillStrokeRoundRect(ctx, -26, -38, 52, 76, 6, isDiff ? '#331E29' : '#243C54', 2);
  if (!isDiff) {
    // Warm gold crescent moon emblem
    fillStrokeCircle(ctx, 0, 0, 22, '#FFD449', 2.4);
    ctx.fillStyle = '#243C54';
    ctx.beginPath();
    ctx.arc(9, -6, 18, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Bright coral 5-point star emblem!
    ctx.fillStyle = '#FF5C5C';
    drawStarPath(ctx, 0, 0, 26, 12, 5);
    ctx.fill();
    setInk(ctx, 2.4);
    ctx.stroke();
    fillStrokeCircle(ctx, 0, 0, 6, '#FFD449', 1.8);
  }
  ctx.restore();

  // 8. ODDITY 6: Large Stall Parasol (left, x: 96, y: 312) — Teal vs Vivid Marigold Sunburst!
  ctx.save();
  ctx.translate(96, 304);
  shadowOval(ctx, 0, 118, 50, 10, 0.25);
  fillStrokeRect(ctx, -5, 0, 10, 118, '#7A4626', 2.4);
  ctx.beginPath();
  ctx.moveTo(-78, 12);
  ctx.quadraticCurveTo(0, -54, 78, 12);
  ctx.closePath();
  ctx.fillStyle = isDiff ? '#F7B529' : '#1E8A82';
  ctx.fill();
  // Rib lines
  setInk(ctx, 2.2);
  for (let rx = -48; rx <= 48; rx += 24) {
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(rx, 12);
    ctx.stroke();
  }
  setInk(ctx, 2.8);
  ctx.beginPath();
  ctx.moveTo(-78, 12);
  ctx.quadraticCurveTo(0, -54, 78, 12);
  ctx.closePath();
  ctx.stroke();
  fillStrokeCircle(ctx, 0, -24, 7, '#D93829', 2);
  ctx.restore();

  // Stacked red plastic street-food stools (decoy props)
  [178, 254, 330].forEach((sx) => {
    fillStrokeRoundRect(ctx, sx - 18, 418, 36, 12, 4, '#D93829', 2.2);
    fillStrokeRect(ctx, sx - 14, 430, 6, 36, '#B82B1E', 2);
    fillStrokeRect(ctx, sx + 8, 430, 6, 36, '#B82B1E', 2);
  });

  // 9. ODDITY 1: Ramen Bowl vs Goldfish Bowl on Counter (x: 266, y: 326)
  ctx.save();
  ctx.translate(266, 326);
  if (!isDiff) {
    // Steaming red ramen bowl with chopsticks & naruto fishcake!
    drawSteam(ctx, 0, -18, t);
    // Chopsticks resting across
    setInk(ctx, 3);
    ctx.strokeStyle = '#52341F';
    ctx.beginPath();
    ctx.moveTo(-36, -12);
    ctx.lineTo(38, -22);
    ctx.moveTo(-34, -6);
    ctx.lineTo(40, -14);
    ctx.stroke();
    // Broth & toppings
    fillStrokeEllipse(ctx, 0, -4, 30, 9, '#F2B84B', 2.2);
    fillStrokeCircle(ctx, -10, -6, 7, '#FFFDF7', 1.8);
    fillStrokeCircle(ctx, -10, -6, 3, '#FF7597', 0);
    fillStrokeCircle(ctx, 10, -5, 6, '#3C9E5E', 1.6);
    // Red bowl
    ctx.fillStyle = '#D93829';
    ctx.beginPath();
    ctx.moveTo(-32, -4);
    ctx.lineTo(32, -4);
    ctx.quadraticCurveTo(26, 20, 0, 20);
    ctx.quadraticCurveTo(-26, 20, -32, -4);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 2.5);
    ctx.stroke();
  } else {
    // Clear glass goldfish bowl with a cheeky bright orange goldfish inside!
    fillStrokeCircle(ctx, 0, -6, 28, '#B8EEF7', 2.6);
    // Water fill bottom half
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -6, 25, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#53C7E0';
    ctx.fillRect(-30, -8, 60, 34);
    ctx.restore();
    // Cute orange goldfish swimming
    const swim = Math.sin(t * 3.5) * 3;
    fillStrokeEllipse(ctx, -2 + swim, 0, 12, 8, '#FF7A21', 2);
    ctx.fillStyle = '#FF7A21';
    ctx.beginPath();
    ctx.moveTo(8 + swim, 0);
    ctx.lineTo(18 + swim, -7);
    ctx.lineTo(18 + swim, 7);
    ctx.closePath();
    ctx.fill();
    setInk(ctx, 1.8);
    ctx.stroke();
    fillStrokeCircle(ctx, -8 + swim, -2, 2.2, INK, 0);
    // Bubbles
    fillStrokeCircle(ctx, -12, -16, 3.5, '#FFFDF7', 1.4);
    fillStrokeCircle(ctx, -6, -24, 2.5, '#FFFDF7', 1.4);
    // Bowl rim
    fillStrokeEllipse(ctx, 0, -30, 18, 5, '#E4FAFF', 2.2);
  }
  ctx.restore();

  // 10. ODDITY 2: Lucky Cat (Maneki-neko) on Counter (x: 356, y: 318) — Gold Coin vs Glowing Smartphone!
  ctx.save();
  ctx.translate(356, 320);
  // Chubby white porcelain body
  fillStrokeEllipse(ctx, 0, 8, 22, 20, '#FFFDF7', 2.5);
  // Red bib collar & gold bell
  fillStrokeRoundRect(ctx, -16, -6, 32, 8, 4, '#D93829', 2);
  fillStrokeCircle(ctx, 0, 2, 4.5, '#FFD449', 1.6);
  // Head & ears
  fillStrokeCircle(ctx, 0, -18, 18, '#FFFDF7', 2.5);
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.moveTo(-14, -28);
  ctx.lineTo(-18, -42);
  ctx.lineTo(-4, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, -28);
  ctx.lineTo(18, -42);
  ctx.lineTo(4, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Happy curved eyes
  setInk(ctx, 2.2);
  ctx.beginPath();
  ctx.arc(-6, -20, 4, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(6, -20, 4, Math.PI, 0);
  ctx.stroke();
  // Waving paw
  fillStrokeEllipse(ctx, 18, -14, 7, 12, '#FFFDF7', 2.2, 0.2);

  if (!isDiff) {
    // Classic golden Koban coin on belly
    fillStrokeEllipse(ctx, -8, 12, 9, 13, '#FFD13B', 2.2);
    setInk(ctx, 1.8);
    ctx.beginPath();
    ctx.moveTo(-8, 6);
    ctx.lineTo(-8, 18);
    ctx.stroke();
  } else {
    // Holding up a glowing teal smartphone taking a selfie!
    ctx.save();
    ctx.translate(24, -26);
    ctx.rotate(0.18);
    fillStrokeRoundRect(ctx, -11, -18, 22, 34, 4, '#242933', 2.4);
    fillStrokeRoundRect(ctx, -8, -14, 16, 24, 2, '#5CF2E6', 1.6);
    // Tiny selfie icon on screen
    fillStrokeCircle(ctx, 0, -4, 4, '#FFFDF7', 1.2);
    ctx.restore();
  }
  ctx.restore();

  // 11. ODDITY 7: Bamboo Steamer Stack of Bao Buns (counter right, x: 432, y: 320) — Present vs Missing!
  if (!isDiff) {
    ctx.save();
    ctx.translate(432, 326);
    drawSteam(ctx, 0, -24, t + 2);
    fillStrokeRoundRect(ctx, -24, 2, 48, 18, 4, '#E0A85C', 2.4);
    fillStrokeRoundRect(ctx, -24, -14, 48, 16, 4, '#E8B872', 2.4);
    // Fluffy white bao buns peeking out top
    fillStrokeCircle(ctx, -11, -18, 9, '#FFFDF7', 2);
    fillStrokeCircle(ctx, 11, -18, 9, '#FFFDF7', 2);
    fillStrokeCircle(ctx, 0, -22, 10, '#FFFDF7', 2);
    ctx.restore();
  }

  // 12. Parked Vintage Mint Scooter (bottom-right) + ODDITY 4: Crate of Oranges vs Snoozing Shiba Inu!
  ctx.save();
  ctx.translate(534, 412);
  shadowOval(ctx, 0, 56, 76, 12, 0.28);
  // Tires
  fillStrokeCircle(ctx, -44, 42, 20, '#22262B', 2.6);
  fillStrokeCircle(ctx, -44, 42, 9, '#DDD6C8', 2);
  fillStrokeCircle(ctx, 46, 42, 20, '#22262B', 2.6);
  fillStrokeCircle(ctx, 46, 42, 9, '#DDD6C8', 2);
  // Mint scooter chassis
  fillStrokeRoundRect(ctx, -56, 4, 110, 34, 14, '#6ED6C4', 2.8);
  fillStrokeRoundRect(ctx, -54, -46, 18, 60, 8, '#6ED6C4', 2.6);
  // Headlight
  fillStrokeCircle(ctx, -58, -32, 10, '#FFE47A', 2.4);
  // Leather saddle seat
  fillStrokeRoundRect(ctx, -12, -8, 48, 16, 7, '#6E3B22', 2.4);

  // CARGO SWAP on rear rack (x: +26, y: -32): Crate of Oranges vs Snoozing Shiba Inu!
  ctx.save();
  ctx.translate(22, -32);
  if (!isDiff) {
    // Wooden crate overflowing with bright tangerines/oranges
    fillStrokeCircle(ctx, -18, -14, 11, '#FF8C1A', 2.2);
    fillStrokeCircle(ctx, 0, -18, 12, '#FF7B0F', 2.2);
    fillStrokeCircle(ctx, 18, -14, 11, '#FF8C1A', 2.2);
    fillStrokeCircle(ctx, -8, -8, 11, '#FFA62B', 2.2);
    fillStrokeCircle(ctx, 10, -8, 11, '#FFA62B', 2.2);
    // Crate slats
    fillStrokeRoundRect(ctx, -32, -8, 64, 34, 4, '#C98340', 2.6);
    setInk(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(-32, 4);
    ctx.lineTo(32, 4);
    ctx.moveTo(-32, 16);
    ctx.lineTo(32, 16);
    ctx.stroke();
  } else {
    // Chubby Snoozing Shiba Inu wearing a cozy red scarf!
    // Basket rim
    fillStrokeRoundRect(ctx, -32, 2, 64, 24, 6, '#B87436', 2.6);
    // Shiba body & head
    fillStrokeEllipse(ctx, 4, -8, 26, 18, '#E89B42', 2.6);
    fillStrokeCircle(ctx, -12, -20, 20, '#E89B42', 2.6);
    // Cream cheeks
    fillStrokeEllipse(ctx, -12, -12, 15, 10, '#FFF5E1', 0);
    // Pointed Shiba ears
    ctx.fillStyle = '#E89B42';
    ctx.beginPath();
    ctx.moveTo(-26, -32);
    ctx.lineTo(-28, -48);
    ctx.lineTo(-14, -38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, -32);
    ctx.lineTo(6, -48);
    ctx.lineTo(-8, -38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cozy red scarf fluttering
    fillStrokeRoundRect(ctx, -24, -4, 32, 10, 4, '#D93829', 2.2);
    fillStrokeRoundRect(ctx, 0, -2, 18, 9, 4, '#D93829', 2);
    // Closed snoozing eyes & button nose
    setInk(ctx, 2.2);
    ctx.beginPath();
    ctx.arc(-19, -20, 4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-5, -20, 4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    fillStrokeCircle(ctx, -12, -14, 3.2, INK, 0);
    // Floating Zzz
    ctx.fillStyle = '#FFF5E1';
    ctx.font = '900 13px "Trebuchet MS", sans-serif';
    ctx.fillText('zZ', 16, -36 + Math.sin(t * 2.5) * 3);
  }
  ctx.restore();
  ctx.restore();

  // Potted bamboo decoy prop (bottom-left)
  fillStrokeRoundRect(ctx, 18, 434, 34, 34, 5, '#2E6E6B', 2.4);
  fillStrokeRect(ctx, 28, 378, 7, 56, '#4EAD5B', 2);
  fillStrokeRect(ctx, 38, 392, 6, 42, '#62C46E', 2);

  applyRisoFinish(ctx);
}

// ============================================================================
// SCENE REGISTRY (4 Worlds × 8 Oddities = 32 Oddities)
// ============================================================================
export const SCENES = [
  {
    id: 'kitchen',
    number: 1,
    shortName: 'Kitchen',
    title: 'Sunnyside Kitchen',
    caseCode: 'CASE FILE #01 · SUNNYSIDE KITCHEN',
    draw: drawKitchenScene,
    differences: [
      {
        id: 'chef-crown',
        x: 174,
        y: 232,
        r: 44,
        label: 'Royal Chef Cat',
        callout: 'The tabby chef traded his tall toque for a glittering golden crown',
      },
      {
        id: 'pizza-clock',
        x: 316,
        y: 146,
        r: 48,
        label: 'Pepperoni O’Clock',
        callout: 'The mint wall clock turned into a hot pepperoni pizza',
      },
      {
        id: 'duck-toaster',
        x: 452,
        y: 268,
        r: 46,
        label: 'Toaster Quack',
        callout: 'Someone swapped buttered sourdough for a bright yellow rubber duck',
      },
      {
        id: 'meow-carton',
        x: 268,
        y: 400,
        r: 40,
        label: 'Meow Carton',
        callout: 'Blue MILK carton mysteriously rebranded into pink MEOW milk',
      },
      {
        id: 'pancake-tower',
        x: 118,
        y: 392,
        r: 48,
        label: 'Pancake Skyscraper',
        callout: 'A humble short stack doubled into a cherry-topped tower',
      },
      {
        id: 'kettle-paint',
        x: 564,
        y: 286,
        r: 44,
        label: 'Kettle Repaint',
        callout: 'Red polka-dot kettle went cobalt blue with bold marigold stripes',
      },
      {
        id: 'missing-bird',
        x: 166,
        y: 160,
        r: 36,
        label: 'Flown Songbird',
        callout: 'The blue morning songbird vanished from the sunny windowsill',
      },
      {
        id: 'heart-apron',
        x: 568,
        y: 132,
        r: 44,
        label: 'Whisk & Heart Apron',
        callout: 'Teal apron swapped to marigold with a giant heart pocket and whisk',
      },
    ],
  },
  {
    id: 'library',
    number: 2,
    shortName: 'Library',
    title: 'Midnight Owl Library',
    caseCode: 'CASE FILE #02 · MIDNIGHT OWL LIBRARY',
    draw: drawLibraryScene,
    differences: [
      {
        id: 'owl-shades',
        x: 192,
        y: 194,
        r: 40,
        label: 'Superstar Owl',
        callout: 'The studious owl ditched round spectacles for turquoise star shades',
      },
      {
        id: 'yarn-globe',
        x: 424,
        y: 292,
        r: 48,
        label: 'Planet Yarn',
        callout: 'The antique desk globe became a magenta yarn ball with knitting needles',
      },
      {
        id: 'cat-portrait',
        x: 326,
        y: 120,
        r: 56,
        label: 'Sir Whiskers',
        callout: 'A monocled tuxedo cat hijacked the Victorian professor portrait',
      },
      {
        id: 'book-burger',
        x: 562,
        y: 340,
        r: 46,
        label: 'Library Cheeseburger',
        callout: 'Three classic encyclopedias turned into a triple cheeseburger',
      },
      {
        id: 'orange-lamp',
        x: 274,
        y: 290,
        r: 40,
        label: 'Tangerine Lamp',
        callout: 'Emerald banker lamp shade switched to vivid tangerine glass',
      },
      {
        id: 'smiling-moon',
        x: 108,
        y: 116,
        r: 42,
        label: 'Grinning Full Moon',
        callout: 'The thin crescent moon inflated into a cheerful smiling full moon',
      },
      {
        id: 'star-rug',
        x: 320,
        y: 458,
        r: 56,
        label: 'Starburst Rug',
        callout: 'Cream diamond parlor rug flipped to crimson with a golden star',
      },
      {
        id: 'missing-scroll',
        x: 102,
        y: 372,
        r: 40,
        label: 'Missing Scroll',
        callout: 'The wax-sealed parchment scroll disappeared from the velvet armchair',
      },
    ],
  },
  {
    id: 'boardwalk',
    number: 3,
    shortName: 'Boardwalk',
    title: 'Sunset Pier Boardwalk',
    caseCode: 'CASE FILE #03 · SUNSET PIER BOARDWALK',
    draw: drawBoardwalkScene,
    differences: [
      {
        id: 'donut-gull',
        x: 146,
        y: 348,
        r: 42,
        label: 'Donut Bandit Gull',
        callout: 'The harbor seagull traded its silver fish for a pink frosted donut',
      },
      {
        id: 'melon-buoy',
        x: 288,
        y: 298,
        r: 42,
        label: 'Watermelon Lifebuoy',
        callout: 'The safety lifebuoy ring became a giant seeded watermelon slice',
      },
      {
        id: 'cactus-cone',
        x: 548,
        y: 280,
        r: 48,
        label: 'Prickly Soft Serve',
        callout: 'Three ice cream scoops swapped into a blooming saguaro cactus',
      },
      {
        id: 'pineapple-tower',
        x: 84,
        y: 88,
        r: 44,
        label: 'Pineapple Lighthouse',
        callout: 'A giant golden pineapple replaced the red lighthouse lantern dome',
      },
      {
        id: 'heart-wheel',
        x: 254,
        y: 134,
        r: 48,
        label: 'Heart Ferris Wheel',
        callout: 'The carnival Ferris wheel gained a vermilion heart hub and new cabins',
      },
      {
        id: 'striped-sail',
        x: 432,
        y: 214,
        r: 42,
        label: 'Striped Harbor Sail',
        callout: 'Plain cream sailboat sail switched to bold yellow-and-navy stripes',
      },
      {
        id: 'dot-umbrella',
        x: 406,
        y: 374,
        r: 56,
        label: 'Polka-Dot Parasol',
        callout: 'Coral striped sun umbrella swapped to teal with golden polka dots',
      },
      {
        id: 'missing-viewer',
        x: 212,
        y: 388,
        r: 40,
        label: 'Vanished Telescope',
        callout: 'The coin-operated brass pier viewer went missing from the deck',
      },
    ],
  },
  {
    id: 'market',
    number: 4,
    shortName: 'Market',
    title: 'Lantern Night Market',
    caseCode: 'CASE FILE #04 · LANTERN NIGHT MARKET',
    draw: drawMarketScene,
    differences: [
      {
        id: 'goldfish-ramen',
        x: 266,
        y: 320,
        r: 42,
        label: 'Goldfish Ramen',
        callout: 'A steaming ramen bowl turned into a clear glass goldfish bowl',
      },
      {
        id: 'selfie-cat',
        x: 374,
        y: 306,
        r: 42,
        label: 'Selfie Lucky Cat',
        callout: 'The waving Maneki-neko swapped its gold coin for a glowing smartphone',
      },
      {
        id: 'smiley-lantern',
        x: 146,
        y: 148,
        r: 46,
        label: 'Winking Lantern',
        callout: 'Tall vermilion calligraphy lantern became a sunny winking smiley',
      },
      {
        id: 'shiba-scooter',
        x: 556,
        y: 372,
        r: 48,
        label: 'Scooter Shiba',
        callout: 'A snoozing Shiba Inu in a red scarf replaced the crate of oranges',
      },
      {
        id: 'moon-noren',
        x: 338,
        y: 204,
        r: 56,
        label: 'Crimson Moon Curtain',
        callout: 'Indigo wave noren curtain flipped to vermilion with golden moons',
      },
      {
        id: 'gold-parasol',
        x: 96,
        y: 294,
        r: 54,
        label: 'Sunburst Parasol',
        callout: 'Oiled-paper teal stall umbrella transformed into bright marigold',
      },
      {
        id: 'missing-bao',
        x: 432,
        y: 322,
        r: 40,
        label: 'Stolen Bao Buns',
        callout: 'The steaming bamboo basket of fluffy bao buns vanished from the counter',
      },
      {
        id: 'star-sign',
        x: 566,
        y: 146,
        r: 44,
        label: 'Coral Star Sign',
        callout: 'Hanging gold crescent eave signboard swapped to a bright coral star',
      },
    ],
  },
];
