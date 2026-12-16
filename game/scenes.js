// Odd One In — 4 Saturated Comic Worlds with 32 Large Absurd Oddities
// Canvas logical dimensions: 600 x 620 per panel

const INK = '#171622';

function setupInk(ctx, lw = 3) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
}

function fillStroke(ctx, fill, lw = 3) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lw > 0) {
    setupInk(ctx, lw);
    ctx.stroke();
  }
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function inkRect(ctx, x, y, w, h, fill, lw = 3) {
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  fillStroke(ctx, fill, lw);
}

function inkRoundRect(ctx, x, y, w, h, r, fill, lw = 3) {
  roundRectPath(ctx, x, y, w, h, r);
  fillStroke(ctx, fill, lw);
}

function inkCircle(ctx, x, y, r, fill, lw = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  fillStroke(ctx, fill, lw);
}

function inkEllipse(ctx, x, y, rx, ry, fill, lw = 3, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  fillStroke(ctx, fill, lw);
}

function shadowEllipse(ctx, x, y, rx, ry, alpha = 0.24) {
  ctx.save();
  ctx.fillStyle = `rgba(18, 16, 30, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStarShape(ctx, cx, cy, outerR, innerR, points, fill, lw = 2.5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const ang = (i * Math.PI) / points - Math.PI / 2;
    const px = cx + Math.cos(ang) * r;
    const py = cy + Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  fillStroke(ctx, fill, lw);
}

function drawSteam(ctx, x, y, t, color = 'rgba(255,255,255,0.78)', count = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const ox = (i - (count - 1) / 2) * 14;
    const phase = t * 2.2 + i * 1.4;
    ctx.beginPath();
    ctx.moveTo(x + ox, y);
    ctx.bezierCurveTo(
      x + ox + Math.sin(phase) * 8,
      y - 16,
      x + ox - Math.sin(phase) * 8,
      y - 32,
      x + ox + Math.sin(phase + 0.8) * 6,
      y - 46
    );
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// WORLD 1: SUNNYSIDE KITCHEN
// Saturated morning yellow + cerulean sky + turquoise tiles + crimson accents
// ============================================================================

function drawKitchenScene(ctx, variant, t) {
  const isMod = variant === 1;

  // 1. Saturated sunny butter-yellow wallpaper with diamond trellis pattern
  ctx.fillStyle = '#FFD94A';
  ctx.fillRect(0, 0, 600, 390);
  ctx.save();
  ctx.strokeStyle = 'rgba(227, 148, 0, 0.32)';
  ctx.lineWidth = 2;
  for (let y = -20; y < 380; y += 34) {
    for (let x = -20; x < 620; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x + 17, y);
      ctx.lineTo(x + 34, y + 17);
      ctx.lineTo(x + 17, y + 34);
      ctx.lineTo(x, y + 17);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();

  // 2. Turquoise-teal glossy subway tile backsplash
  ctx.fillStyle = '#15A8A8';
  ctx.fillRect(0, 232, 600, 148);
  ctx.save();
  ctx.strokeStyle = '#0D787C';
  ctx.lineWidth = 2;
  for (let row = 0; row < 6; row++) {
    const ty = 232 + row * 25;
    ctx.beginPath();
    ctx.moveTo(0, ty);
    ctx.lineTo(600, ty);
    ctx.stroke();
    const offset = row % 2 === 0 ? 0 : 25;
    for (let x = -offset; x < 620; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, ty);
      ctx.lineTo(x, ty + 25);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(x + 4, ty + 4, 18, 4);
    }
  }
  ctx.restore();
  // Trim rail
  inkRect(ctx, 0, 224, 600, 10, '#FFF6DA', 3);

  // 3. Arched Morning Window with vivid cerulean sky, clouds, sun, hills
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(206, 224);
  ctx.lineTo(206, 98);
  ctx.arc(300, 98, 94, Math.PI, 0);
  ctx.lineTo(394, 224);
  ctx.closePath();
  ctx.save();
  ctx.clip();

  // Vivid cerulean blue sky
  const skyGrad = ctx.createLinearGradient(0, 8, 0, 224);
  skyGrad.addColorStop(0, '#0E8AE6');
  skyGrad.addColorStop(1, '#58D1FF');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(200, 0, 200, 226);

  // Smiling sun upper-left of window
  const sunX = 242;
  const sunY = 66;
  ctx.save();
  ctx.strokeStyle = '#FFE44D';
  ctx.lineWidth = 3.5;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + t * 0.25;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * 20, sunY + Math.sin(a) * 20);
    ctx.lineTo(sunX + Math.cos(a) * 28, sunY + Math.sin(a) * 28);
    ctx.stroke();
  }
  ctx.restore();
  inkCircle(ctx, sunX, sunY, 16, '#FFD21F', 2.5);

  // Drifting puffy cream clouds
  const cloudDrift = Math.sin(t * 0.6) * 8;
  ctx.fillStyle = '#FFFDF5';
  ctx.beginPath();
  ctx.arc(332 + cloudDrift, 72, 16, 0, Math.PI * 2);
  ctx.arc(350 + cloudDrift, 68, 20, 0, Math.PI * 2);
  ctx.arc(368 + cloudDrift, 75, 14, 0, Math.PI * 2);
  ctx.fill();

  // Lush emerald garden hills outside
  ctx.fillStyle = '#2BB656';
  ctx.beginPath();
  ctx.arc(250, 232, 74, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#1E9645';
  ctx.beginPath();
  ctx.arc(352, 236, 70, Math.PI, 0);
  ctx.fill();

  // Red gingham side curtains
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.beginPath();
    if (side === -1) {
      ctx.moveTo(206, 4);
      ctx.lineTo(246, 4);
      ctx.quadraticCurveTo(234, 108, 218, 218);
      ctx.lineTo(206, 218);
    } else {
      ctx.moveTo(394, 4);
      ctx.lineTo(354, 4);
      ctx.quadraticCurveTo(366, 108, 382, 218);
      ctx.lineTo(394, 218);
    }
    ctx.closePath();
    fillStroke(ctx, '#E63946', 2.5);
    ctx.restore();
  }
  ctx.restore(); // end clip

  // Window frame mullions
  setupInk(ctx, 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(300, 12);
  ctx.lineTo(300, 224);
  ctx.moveTo(206, 118);
  ctx.lineTo(394, 118);
  setupInk(ctx, 4);
  ctx.stroke();
  ctx.restore();

  // Window sill
  inkRoundRect(ctx, 192, 214, 216, 18, 6, '#FFF7E2', 3);

  // 4. Upper-left wooden shelf + hanging copper pot rack
  inkRoundRect(ctx, 22, 162, 162, 14, 5, '#B86228', 3);
  inkRect(ctx, 44, 176, 12, 18, '#8C4317', 2.5);
  inkRect(ctx, 152, 176, 12, 18, '#8C4317', 2.5);

  // Small spice jars & flour tin on left shelf
  inkRoundRect(ctx, 32, 118, 34, 44, 6, '#FF6B35', 3);
  inkRoundRect(ctx, 36, 108, 26, 12, 4, '#FFF6DC', 2.5);
  inkRect(ctx, 38, 130, 22, 16, '#FFF8E6', 2);

  // Hanging copper skillet & ladle beneath shelf
  inkRect(ctx, 36, 194, 132, 6, '#3B4252', 2.5);
  // Skillet
  inkRect(ctx, 56, 200, 6, 22, '#D97236', 2.5);
  inkCircle(ctx, 59, 240, 20, '#E87A3C', 3);
  inkCircle(ctx, 59, 240, 13, '#C75820', 2);
  // Blue colander
  inkRect(ctx, 118, 200, 6, 16, '#2678B2', 2.5);
  ctx.beginPath();
  ctx.arc(121, 228, 19, 0, Math.PI);
  ctx.closePath();
  fillStroke(ctx, '#2E93D1', 3);

  // 5. Right-side kitchen memo board & hanging apron
  inkRoundRect(ctx, 412, 202, 76, 48, 6, '#D99B52', 3);
  inkRect(ctx, 420, 210, 24, 26, '#FFFDF5', 2);
  inkRect(ctx, 450, 214, 28, 22, '#FFE066', 2);
  inkCircle(ctx, 432, 212, 4, '#E63946', 1.5);
  inkCircle(ctx, 464, 216, 4, '#1D84B5', 1.5);

  // Hanging striped oven mitt right wall
  inkRoundRect(ctx, 518, 214, 34, 44, 14, '#FF5D73', 3);
  inkCircle(ctx, 518, 242, 10, '#FF5D73', 3);
  inkRect(ctx, 520, 216, 30, 8, '#FFF7E2', 2);

  // 6. Checkered crimson-and-cream linoleum floor (lower third)
  ctx.save();
  ctx.fillStyle = '#FFF6DF';
  ctx.fillRect(0, 462, 600, 158);
  const tileW = 46;
  const tileH = 34;
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 15; c++) {
      if ((r + c) % 2 === 0) {
        ctx.fillStyle = '#DF3642';
        ctx.fillRect(c * tileW - 10, 462 + r * tileH, tileW, tileH);
      }
    }
  }
  ctx.restore();
  // Floor horizon line
  setupInk(ctx, 3.5);
  ctx.beginPath();
  ctx.moveTo(0, 462);
  ctx.lineTo(600, 462);
  ctx.stroke();

  // Warm teal woven oval kitchen rug center-bottom
  shadowEllipse(ctx, 305, 560, 128, 34, 0.22);
  inkEllipse(ctx, 305, 556, 124, 32, '#1393A8', 3);
  inkEllipse(ctx, 305, 556, 98, 22, '#FFD23F', 2.5);
  inkEllipse(ctx, 305, 556, 68, 13, '#F2545B', 2.5);

  // 7. Kitchen Countertop & Cream/Red Cabinets
  inkRect(ctx, 0, 384, 600, 84, '#FFF2CC', 3);
  // Cabinet doors
  for (let i = 0; i < 4; i++) {
    const cx = 18 + i * 144;
    inkRoundRect(ctx, cx, 396, 128, 62, 6, i === 1 ? '#20A4B8' : '#FFE49E', 2.5);
    inkCircle(ctx, cx + 64, 412, 5, '#E63946', 2);
  }
  // Oak countertop slab
  inkRoundRect(ctx, -6, 362, 612, 26, 6, '#D98236', 3.5);
  ctx.fillStyle = 'rgba(255,235,190,0.38)';
  ctx.fillRect(0, 366, 600, 6);

  // Stove burner pad under teapot
  inkRoundRect(ctx, 64, 356, 128, 12, 5, '#333C4A', 3);

  // Ceramic mug + rolling pin + salt/pepper shakers on counter
  inkRoundRect(ctx, 212, 336, 32, 28, 5, '#22B5B8', 3);
  ctx.beginPath();
  ctx.arc(246, 350, 8, -Math.PI / 2, Math.PI / 2);
  setupInk(ctx, 3);
  ctx.stroke();
  // Rolling pin
  inkRoundRect(ctx, 364, 348, 56, 14, 6, '#F2C185', 2.5);
  inkRoundRect(ctx, 354, 351, 12, 8, 3, '#E63946', 2);
  inkRoundRect(ctx, 418, 351, 12, 8, 3, '#E63946', 2);

  // ================= 8 BIG COMICAL ODDITIES (KITCHEN) =================

  // ODDITY 1 (k1): Cookie Jar on upper-left shelf (x:126, y:126)
  // Original: Red polka-dot cookie jar closed | Mod: Lime-green jar with giant purple octopus tentacle grabbing a cookie!
  shadowEllipse(ctx, 126, 162, 34, 7, 0.2);
  if (!isMod) {
    inkRoundRect(ctx, 94, 96, 64, 66, 16, '#E63946', 3.5);
    // White polka dots
    for (const [dx, dy] of [[110, 118], [136, 114], [122, 140], [146, 142], [106, 146]]) {
      inkCircle(ctx, dx, dy, 6, '#FFFDF5', 2);
    }
    inkRoundRect(ctx, 88, 86, 76, 15, 7, '#FFF6DA', 3);
    inkCircle(ctx, 126, 78, 9, '#FFD21F', 3);
  } else {
    inkRoundRect(ctx, 94, 98, 64, 64, 16, '#48D14A', 3.5);
    // Tilted lid popped open cleanly to the left
    ctx.save();
    ctx.translate(92, 84);
    ctx.rotate(-0.52);
    inkRoundRect(ctx, -32, -8, 64, 13, 6, '#FFF6DA', 3);
    inkCircle(ctx, 0, -15, 7.5, '#FFD21F', 2.5);
    ctx.restore();
    // Giant purple octopus tentacle curling out cleanly to the right holding a chocolate chip cookie!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(120, 100);
    ctx.bezierCurveTo(116, 56, 148, 36, 170, 62);
    ctx.bezierCurveTo(178, 72, 162, 82, 154, 72);
    ctx.bezierCurveTo(144, 58, 132, 72, 136, 100);
    ctx.closePath();
    fillStroke(ctx, '#9B38D9', 3.5);
    // Suction cups
    for (const [sx, sy] of [[124, 74], [134, 58], [150, 54]]) {
      inkCircle(ctx, sx, sy, 4, '#FF9CE6', 1.5);
    }
    // Cookie in tentacle tip
    inkCircle(ctx, 170, 68, 14, '#E09B4B', 3);
    inkCircle(ctx, 165, 64, 2.5, '#4A2611', 0);
    inkCircle(ctx, 174, 65, 2.5, '#4A2611', 0);
    inkCircle(ctx, 169, 73, 2.5, '#4A2611', 0);
    ctx.restore();
    // Peeking cartoon eyes inside jar rim
    inkCircle(ctx, 114, 126, 9, '#FFFDF5', 2.5);
    inkCircle(ctx, 136, 126, 9, '#FFFDF5', 2.5);
    inkCircle(ctx, 116, 126, 4, INK, 0);
    inkCircle(ctx, 138, 126, 4, INK, 0);
  }

  // ODDITY 2 (k2): Potted Cactus on sunny windowsill (x:300, y:168)
  // Original: Flowering green cactus | Mod: Cactus wearing giant hot-pink sunglasses & handlebar mustache!
  shadowEllipse(ctx, 300, 214, 30, 6, 0.2);
  // Terracotta pot
  ctx.beginPath();
  ctx.moveTo(276, 184);
  ctx.lineTo(324, 184);
  ctx.lineTo(316, 216);
  ctx.lineTo(284, 216);
  ctx.closePath();
  fillStroke(ctx, '#E0623B', 3);
  inkRoundRect(ctx, 271, 174, 58, 12, 4, '#F07A4B', 3);
  // Cactus body & arms
  inkRoundRect(ctx, 282, 116, 36, 62, 18, '#28B85B', 3.5);
  inkRoundRect(ctx, 260, 136, 24, 15, 7, '#28B85B', 3);
  inkRoundRect(ctx, 260, 118, 14, 28, 7, '#28B85B', 3);
  inkRoundRect(ctx, 316, 144, 24, 15, 7, '#28B85B', 3);
  inkRoundRect(ctx, 326, 126, 14, 28, 7, '#28B85B', 3);
  if (!isMod) {
    // Pink cactus flowers on top
    inkCircle(ctx, 290, 114, 9, '#FF5E99', 2.5);
    inkCircle(ctx, 310, 114, 9, '#FF5E99', 2.5);
    inkCircle(ctx, 300, 106, 10, '#FF85B3', 2.5);
    inkCircle(ctx, 300, 112, 5, '#FFD21F', 2);
  } else {
    // Giant hot-pink sunglasses
    inkRoundRect(ctx, 270, 126, 28, 20, 6, '#FF2E93', 3);
    inkRoundRect(ctx, 302, 126, 28, 20, 6, '#FF2E93', 3);
    inkRect(ctx, 296, 132, 8, 5, INK, 0);
    // White lens shine
    ctx.strokeStyle = '#FFFDF5';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(276, 132);
    ctx.lineTo(284, 140);
    ctx.moveTo(308, 132);
    ctx.lineTo(316, 140);
    ctx.stroke();
    // Big black handlebar mustache!
    ctx.beginPath();
    ctx.moveTo(300, 156);
    ctx.bezierCurveTo(288, 148, 272, 166, 264, 154);
    ctx.bezierCurveTo(268, 174, 292, 168, 300, 162);
    ctx.bezierCurveTo(308, 168, 332, 174, 336, 154);
    ctx.bezierCurveTo(328, 166, 312, 148, 300, 156);
    ctx.closePath();
    fillStroke(ctx, '#1C1B29', 2);
  }

  // ODDITY 3 (k3): Wall Cuckoo Clock (x:496, y:118)
  // Original: Wooden cuckoo bird | Mod: Bright green frog in giant red bowtie popping out!
  // Pendulum & pine weights
  const pendSwing = Math.sin(t * 2.8) * 10;
  setupInk(ctx, 3);
  ctx.beginPath();
  ctx.moveTo(496, 158);
  ctx.lineTo(496 + pendSwing, 198);
  ctx.stroke();
  inkCircle(ctx, 496 + pendSwing, 198, 10, '#FFD21F', 2.5);
  // Chalet clock house
  inkRoundRect(ctx, 448, 78, 96, 86, 8, '#A65426', 3.5);
  // Pitched roof
  ctx.beginPath();
  ctx.moveTo(436, 84);
  ctx.lineTo(496, 38);
  ctx.lineTo(556, 84);
  ctx.closePath();
  fillStroke(ctx, '#E63946', 3.5);
  // Clock face below door
  inkCircle(ctx, 496, 136, 20, '#FFFDF5', 3);
  setupInk(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(496, 136);
  ctx.lineTo(496, 122);
  ctx.moveTo(496, 136);
  ctx.lineTo(508, 136);
  ctx.stroke();
  // Open cuckoo doorway
  inkRoundRect(ctx, 476, 74, 40, 36, 14, '#2A1812', 3);
  if (!isMod) {
    // Classic sky-blue wooden cuckoo bird
    inkCircle(ctx, 496, 94, 15, '#3AA7E8', 3);
    ctx.beginPath();
    ctx.moveTo(508, 90);
    ctx.lineTo(524, 95);
    ctx.lineTo(508, 100);
    ctx.closePath();
    fillStroke(ctx, '#FFD21F', 2.5);
    inkCircle(ctx, 500, 90, 3, INK, 0);
  } else {
    // Giant bright green frog with bulging eyes & red bowtie popping out!
    inkEllipse(ctx, 496, 96, 24, 17, '#3AD948', 3.5);
    inkCircle(ctx, 482, 80, 10, '#3AD948', 3);
    inkCircle(ctx, 510, 80, 10, '#3AD948', 3);
    inkCircle(ctx, 482, 80, 5, '#FFFDF5', 1.5);
    inkCircle(ctx, 510, 80, 5, '#FFFDF5', 1.5);
    inkCircle(ctx, 483, 80, 2.5, INK, 0);
    inkCircle(ctx, 511, 80, 2.5, INK, 0);
    // Wide grin
    ctx.beginPath();
    ctx.arc(496, 96, 13, 0.15, Math.PI - 0.15);
    setupInk(ctx, 2.5);
    ctx.stroke();
    // Red bowtie
    ctx.beginPath();
    ctx.moveTo(496, 111);
    ctx.lineTo(480, 104);
    ctx.lineTo(480, 118);
    ctx.closePath();
    ctx.moveTo(496, 111);
    ctx.lineTo(512, 104);
    ctx.lineTo(512, 118);
    ctx.closePath();
    fillStroke(ctx, '#FF2442', 2.5);
    inkCircle(ctx, 496, 111, 4, '#FFD21F', 2);
  }

  // ODDITY 4 (k4): Giant Crimson Teapot on Stove (x:126, y:304)
  // Original: Brass dome lid knob + steam | Mod: Blue-striped snorkel & diving goggles popping out of the lid!
  drawSteam(ctx, 184, 286, t);
  // Handle & spout
  ctx.beginPath();
  ctx.arc(78, 314, 24, Math.PI * 0.5, Math.PI * 1.5);
  setupInk(ctx, 7);
  ctx.stroke();
  ctx.strokeStyle = '#FFD21F';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(164, 322);
  ctx.quadraticCurveTo(188, 312, 192, 290);
  ctx.lineTo(180, 288);
  ctx.quadraticCurveTo(174, 304, 158, 308);
  ctx.closePath();
  fillStroke(ctx, '#E63946', 3.5);
  // Teapot round belly
  inkEllipse(ctx, 124, 324, 48, 36, '#E63946', 3.5);
  // Gloss highlight
  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  ctx.beginPath();
  ctx.ellipse(104, 310, 14, 7, -0.45, 0, Math.PI * 2);
  ctx.fill();
  // Lid rim
  inkEllipse(ctx, 124, 292, 32, 10, '#FFF6DA', 3);
  if (!isMod) {
    inkCircle(ctx, 124, 280, 10, '#FFD21F', 3);
  } else {
    // Diving goggles + striped blue snorkel tube emerging from teapot!
    // Snorkel tube
    ctx.beginPath();
    ctx.moveTo(148, 286);
    ctx.lineTo(156, 242);
    ctx.lineTo(174, 242);
    ctx.lineTo(174, 253);
    ctx.lineTo(165, 253);
    ctx.lineTo(159, 288);
    ctx.closePath();
    fillStroke(ctx, '#1DA1F2', 3);
    inkRect(ctx, 166, 239, 12, 17, '#FFD21F', 2.5);
    // Diving goggles on teapot upper front
    inkRoundRect(ctx, 94, 272, 60, 28, 12, '#00D2FF', 3.5);
    inkRoundRect(ctx, 100, 278, 48, 16, 8, '#C8F6FF', 2.5);
    inkCircle(ctx, 114, 286, 5, INK, 0);
    inkCircle(ctx, 136, 286, 5, INK, 0);
  }

  // ODDITY 5 (k5): Tall Stack of Pancakes (x:304, y:330)
  // Original: Butter pat + red strawberry | Mod: Bright yellow rubber ducky perched on top!
  inkEllipse(ctx, 304, 362, 54, 12, '#FFFDF5', 3);
  for (let i = 0; i < 4; i++) {
    const py = 354 - i * 10;
    inkEllipse(ctx, 304, py, 40 - i * 2, 10, '#F5A631', 3);
  }
  // Golden syrup drips
  ctx.beginPath();
  ctx.moveTo(276, 324);
  ctx.quadraticCurveTo(304, 316, 332, 324);
  ctx.lineTo(328, 342);
  ctx.quadraticCurveTo(322, 348, 318, 336);
  ctx.quadraticCurveTo(304, 346, 294, 334);
  ctx.quadraticCurveTo(286, 348, 280, 336);
  ctx.closePath();
  fillStroke(ctx, '#B54B12', 2.5);
  if (!isMod) {
    // Melting butter pat + strawberry
    inkRoundRect(ctx, 292, 310, 24, 14, 4, '#FFE95C', 2.5);
    ctx.beginPath();
    ctx.arc(316, 308, 10, 0, Math.PI * 2);
    fillStroke(ctx, '#E63946', 2.5);
  } else {
    // Cheerful bright yellow rubber ducky perched on pancakes!
    inkEllipse(ctx, 304, 308, 24, 15, '#FFE01B', 3);
    inkCircle(ctx, 318, 290, 14, '#FFE01B', 3);
    // Orange duck beak
    inkEllipse(ctx, 334, 292, 9, 5, '#FF6B1A', 2.5);
    inkCircle(ctx, 322, 287, 3.2, INK, 0);
    // Wing detail
    ctx.beginPath();
    ctx.arc(298, 308, 10, 0.2, Math.PI - 0.3);
    setupInk(ctx, 2.5);
    ctx.stroke();
  }

  // ODDITY 6 (k6): Retro Chrome Toaster (x:488, y:322)
  // Original: Two golden toast slices | Mod: Two mismatched colorful argyle socks popping out!
  if (!isMod) {
    // Two golden toast slices
    inkRoundRect(ctx, 456, 278, 34, 42, 10, '#E89B42', 3);
    inkRoundRect(ctx, 492, 282, 34, 40, 10, '#F2AE52', 3);
  } else {
    // Left bright magenta sock with yellow toe & stripes
    ctx.save();
    ctx.translate(472, 286);
    ctx.rotate(-0.22);
    inkRoundRect(ctx, -14, -34, 26, 46, 10, '#FF2E93', 3);
    inkRoundRect(ctx, -14, -34, 26, 10, 4, '#FFD21F', 2.5);
    inkEllipse(ctx, 10, -28, 12, 9, '#00D2FF', 2.5);
    ctx.restore();
    // Right vivid lime sock with purple stripes
    ctx.save();
    ctx.translate(510, 286);
    ctx.rotate(0.26);
    inkRoundRect(ctx, -12, -36, 26, 48, 10, '#36D954', 3);
    inkRoundRect(ctx, -12, -24, 26, 9, 2, '#9B38D9', 2);
    inkEllipse(ctx, 12, -30, 12, 9, '#FF6B35', 2.5);
    ctx.restore();
  }
  // Toaster glossy aqua body
  inkRoundRect(ctx, 444, 306, 92, 58, 16, '#22C1D6', 3.5);
  inkRect(ctx, 456, 316, 12, 36, 'rgba(255,255,255,0.45)', 0);
  // Lever
  inkRoundRect(ctx, 534, 326, 14, 10, 4, '#E63946', 2.5);
  inkCircle(ctx, 464, 348, 7, '#FFFDF5', 2.5);

  // ODDITY 7 (k7): Ginger Cat on Stool (x:108, y:516)
  // Original: Sleepy curled ginger cat | Mod: Wide-eyed ginger cat wearing a tall white chef toque & holding a wooden spoon!
  shadowEllipse(ctx, 108, 594, 52, 12, 0.25);
  // Wooden kitchen stool
  inkRect(ctx, 74, 536, 12, 58, '#A65426', 3);
  inkRect(ctx, 130, 536, 12, 58, '#A65426', 3);
  inkRect(ctx, 76, 566, 64, 9, '#8A4219', 2.5);
  inkRoundRect(ctx, 60, 524, 96, 16, 7, '#E38B3A', 3.5);
  // Ginger cat body
  inkEllipse(ctx, 108, 504, 36, 26, '#FF8C24', 3.5);
  // Curled tail
  ctx.beginPath();
  ctx.arc(146, 506, 14, -Math.PI * 0.6, Math.PI * 0.7);
  setupInk(ctx, 9);
  ctx.stroke();
  ctx.strokeStyle = '#FF8C24';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Cat head & ears
  inkCircle(ctx, 108, 474, 24, '#FF8C24', 3.5);
  ctx.beginPath();
  ctx.moveTo(88, 462); ctx.lineTo(84, 440); ctx.lineTo(102, 454); ctx.closePath();
  fillStroke(ctx, '#FF8C24', 3);
  ctx.beginPath();
  ctx.moveTo(128, 462); ctx.lineTo(132, 440); ctx.lineTo(114, 454); ctx.closePath();
  fillStroke(ctx, '#FF8C24', 3);
  if (!isMod) {
    // Sleepy closed happy arcs
    setupInk(ctx, 2.8);
    ctx.beginPath();
    ctx.arc(99, 474, 5, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(117, 474, 5, 0, Math.PI);
    ctx.stroke();
    inkCircle(ctx, 108, 480, 3.5, '#FF5C8A', 1.5);
  } else {
    // Tall puffy white Chef Toque hat!
    inkCircle(ctx, 94, 434, 15, '#FFFDF5', 3);
    inkCircle(ctx, 108, 426, 17, '#FFFDF5', 3);
    inkCircle(ctx, 122, 434, 15, '#FFFDF5', 3);
    inkRoundRect(ctx, 88, 442, 40, 16, 4, '#FFFDF5', 3);
    inkRect(ctx, 88, 452, 40, 5, '#E63946', 2);
    // Wide alert eyes
    inkCircle(ctx, 99, 473, 6, '#FFFDF5', 2);
    inkCircle(ctx, 117, 473, 6, '#FFFDF5', 2);
    inkCircle(ctx, 100, 473, 3, INK, 0);
    inkCircle(ctx, 118, 473, 3, INK, 0);
    // Wooden spoon raised in paw!
    ctx.save();
    ctx.translate(148, 478);
    ctx.rotate(0.35);
    inkRoundRect(ctx, -4, -18, 8, 52, 3, '#C77A34', 2.5);
    inkEllipse(ctx, 0, -24, 11, 15, '#E0974F', 3);
    ctx.restore();
  }

  // ODDITY 8 (k8): Side Table & Fruit Bowl (x:494, y:516)
  // Original: Purple grapes & oranges | Mod: Giant golden pineapple wearing a bright red royal crown!
  shadowEllipse(ctx, 494, 594, 58, 12, 0.25);
  inkRect(ctx, 458, 540, 12, 54, '#247BA0', 3);
  inkRect(ctx, 520, 540, 12, 54, '#247BA0', 3);
  inkRoundRect(ctx, 440, 528, 108, 16, 7, '#2FA4C9', 3.5);
  // Bowl
  ctx.beginPath();
  ctx.arc(494, 504, 38, 0, Math.PI);
  ctx.closePath();
  fillStroke(ctx, '#FFFDF5', 3.5);
  inkRect(ctx, 462, 514, 64, 7, '#E63946', 2);
  if (!isMod) {
    // Oranges & bunch of purple grapes
    inkCircle(ctx, 476, 496, 15, '#FF8811', 3);
    inkCircle(ctx, 512, 496, 15, '#FF9F1C', 3);
    for (const [gx, gy] of [[488, 488], [500, 488], [494, 478], [494, 498]]) {
      inkCircle(ctx, gx, gy, 9, '#8E3BD9', 2.5);
    }
  } else {
    // Giant golden pineapple wearing a bright red royal crown!
    // Spiky green pineapple leaves
    ctx.beginPath();
    ctx.moveTo(494, 466); ctx.lineTo(474, 444); ctx.lineTo(488, 458);
    ctx.lineTo(494, 434); ctx.lineTo(500, 458); ctx.lineTo(514, 444);
    ctx.closePath();
    fillStroke(ctx, '#28B85B', 3);
    // Pineapple body
    inkEllipse(ctx, 494, 488, 25, 30, '#FFD21F', 3.5);
    // Crisscross lines
    setupInk(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(476, 476); ctx.lineTo(512, 502);
    ctx.moveTo(476, 502); ctx.lineTo(512, 476);
    ctx.stroke();
    // Bright crimson royal crown perched atop leaves!
    ctx.beginPath();
    ctx.moveTo(472, 456);
    ctx.lineTo(468, 432);
    ctx.lineTo(482, 444);
    ctx.lineTo(494, 426);
    ctx.lineTo(506, 444);
    ctx.lineTo(520, 432);
    ctx.lineTo(516, 456);
    ctx.closePath();
    fillStroke(ctx, '#E63946', 3);
    inkCircle(ctx, 494, 446, 5, '#00E5FF', 2);
  }
}

// ============================================================================
// WORLD 2: MIDNIGHT LIBRARY
// Deep royal violet + midnight indigo + glowing brass gold + emerald accents
// ============================================================================

function drawLibraryScene(ctx, variant, t) {
  const isMod = variant === 1;

  // 1. Saturated royal violet walls with subtle damask vertical stripes
  ctx.fillStyle = '#3B1E6E';
  ctx.fillRect(0, 0, 600, 460);
  ctx.fillStyle = '#4B288A';
  for (let x = 0; x < 600; x += 36) {
    ctx.fillRect(x, 0, 18, 460);
  }

  // 2. Gothic Starry Midnight Window (center-left)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(148, 286);
  ctx.lineTo(148, 108);
  ctx.quadraticCurveTo(148, 26, 224, 18);
  ctx.quadraticCurveTo(300, 26, 300, 108);
  ctx.lineTo(300, 286);
  ctx.closePath();
  ctx.save();
  ctx.clip();
  const nightGrad = ctx.createLinearGradient(0, 18, 0, 286);
  nightGrad.addColorStop(0, '#0C1445');
  nightGrad.addColorStop(1, '#26388C');
  ctx.fillStyle = nightGrad;
  ctx.fillRect(145, 16, 160, 272);
  // Glowing crescent moon
  inkCircle(ctx, 202, 78, 22, '#FFE45E', 2.5);
  ctx.fillStyle = '#131D59';
  ctx.beginPath();
  ctx.arc(212, 72, 18, 0, Math.PI * 2);
  ctx.fill();
  // Twinkling gold stars
  const stars = [[258, 62, 6], [176, 128, 5], [270, 140, 7], [228, 114, 4.5], [188, 178, 5.5]];
  stars.forEach(([sx, sy, sr], idx) => {
    const pulse = 0.8 + 0.25 * Math.sin(t * 3 + idx * 1.3);
    drawStarShape(ctx, sx, sy, sr * pulse, sr * 0.45 * pulse, 4, '#FFD43B', 1.5);
  });
  ctx.restore();
  setupInk(ctx, 4);
  ctx.stroke();
  // Gothic mullions
  ctx.beginPath();
  ctx.moveTo(224, 22); ctx.lineTo(224, 286);
  ctx.moveTo(148, 128); ctx.lineTo(300, 128);
  ctx.moveTo(148, 208); ctx.lineTo(300, 208);
  setupInk(ctx, 3.5);
  ctx.stroke();
  ctx.restore();

  // Velvet plum window drapes with gold tiebacks
  for (const side of [-1, 1]) {
    ctx.beginPath();
    if (side === -1) {
      ctx.moveTo(136, 16); ctx.lineTo(176, 16);
      ctx.quadraticCurveTo(164, 150, 146, 288); ctx.lineTo(132, 288);
    } else {
      ctx.moveTo(312, 16); ctx.lineTo(272, 16);
      ctx.quadraticCurveTo(284, 150, 302, 288); ctx.lineTo(316, 288);
    }
    ctx.closePath();
    fillStroke(ctx, '#9D1F5A', 3);
  }

  // 3. Towering Mahogany Bookshelves (left & right walls)
  const bookColors = ['#E63946', '#FFB703', '#2EC4B6', '#FF6B35', '#7B2CBF', '#38B000', '#3A86FF'];
  function drawBookcase(bx, by, bw, bh, rows) {
    inkRoundRect(ctx, bx, by, bw, bh, 6, '#592614', 3.5);
    const rowH = (bh - 16) / rows;
    for (let r = 0; r < rows; r++) {
      const sy = by + 10 + r * rowH;
      inkRect(ctx, bx + 8, sy, bw - 16, rowH - 8, '#36160B', 2);
      // Colorful books
      let curX = bx + 11;
      let bIdx = r * 5 + Math.floor(bx / 30);
      while (curX < bx + bw - 22) {
        const w = 10 + ((bIdx * 7) % 8);
        const h = rowH - 14 - ((bIdx * 5) % 10);
        inkRect(ctx, curX, sy + rowH - 8 - h, w, h, bookColors[bIdx % bookColors.length], 2);
        curX += w + 1;
        bIdx++;
      }
    }
  }
  drawBookcase(14, 34, 118, 396, 5);
  drawBookcase(468, 224, 118, 206, 3);

  // Rolling brass-and-oak library ladder on left bookshelf
  setupInk(ctx, 4.5);
  ctx.beginPath();
  ctx.moveTo(46, 54); ctx.lineTo(22, 434);
  ctx.moveTo(96, 54); ctx.lineTo(72, 434);
  ctx.strokeStyle = '#E09F3E';
  ctx.stroke();
  setupInk(ctx, 2.5);
  for (let i = 0; i < 8; i++) {
    const ry = 88 + i * 44;
    const rx = 44 - i * 2.8;
    inkRect(ctx, rx, ry, 50, 7, '#F4C152', 2);
  }

  // 4. Warm polished walnut floorboards + ornate crimson-gold Persian rug
  ctx.fillStyle = '#6E371B';
  ctx.fillRect(0, 432, 600, 188);
  setupInk(ctx, 2);
  for (let y = 432; y < 620; y += 26) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
  }
  // Ornate Persian Rug
  shadowEllipse(ctx, 315, 558, 220, 44, 0.25);
  inkRoundRect(ctx, 112, 488, 410, 116, 12, '#B81D3A', 3.5);
  inkRoundRect(ctx, 128, 500, 378, 92, 8, '#FFD166', 2.5);
  inkRoundRect(ctx, 142, 510, 350, 72, 6, '#7E1730', 2.5);
  // Central medallion on rug
  inkEllipse(ctx, 317, 546, 70, 22, '#22A699', 2.5);

  // 5. Grand Mahogany Library Reading Desk (center)
  inkRoundRect(ctx, 152, 348, 304, 108, 8, '#7A3519', 3.5);
  inkRoundRect(ctx, 166, 368, 78, 72, 5, '#5E2712', 2.5);
  inkRoundRect(ctx, 364, 368, 78, 72, 5, '#5E2712', 2.5);
  inkCircle(ctx, 205, 404, 5, '#FFD21F', 2);
  inkCircle(ctx, 403, 404, 5, '#FFD21F', 2);
  // Green leather desk top
  inkRoundRect(ctx, 140, 332, 328, 22, 6, '#964320', 3.5);
  inkRect(ctx, 168, 335, 272, 10, '#1B8A5A', 2);

  // Brass hourglass + teacup + scrolls on desk
  inkRoundRect(ctx, 252, 308, 20, 26, 4, '#FFD21F', 2.5);
  inkCircle(ctx, 262, 321, 5, '#5CE1E6', 1.5);

  // ================= 8 BIG COMICAL ODDITIES (LIBRARY) =================

  // ODDITY 1 (l1): Barn Owl perched atop ladder (x:94, y:102)
  // Original: Scholarly round glasses | Mod: Giant neon-orange DJ headphones & vinyl record!
  inkEllipse(ctx, 94, 122, 28, 32, '#D99B52', 3.5);
  inkEllipse(ctx, 94, 128, 18, 22, '#FFF3D6', 2);
  inkCircle(ctx, 94, 92, 24, '#E8B268', 3.5);
  // Owl eyes
  inkCircle(ctx, 84, 90, 9, '#FFFDF5', 2.5);
  inkCircle(ctx, 104, 90, 9, '#FFFDF5', 2.5);
  inkCircle(ctx, 84, 90, 4, INK, 0);
  inkCircle(ctx, 104, 90, 4, INK, 0);
  // Beak
  ctx.beginPath();
  ctx.moveTo(90, 98); ctx.lineTo(98, 98); ctx.lineTo(94, 106); ctx.closePath();
  fillStroke(ctx, '#FF9F1C', 2);
  if (!isMod) {
    // Classic brass spectacles
    ctx.strokeStyle = '#FFD21F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(84, 90, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(104, 90, 11, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Giant neon-orange headphones + spinning vinyl record!
    ctx.beginPath();
    ctx.arc(94, 88, 28, Math.PI * 1.05, Math.PI * 1.95);
    setupInk(ctx, 7);
    ctx.stroke();
    ctx.strokeStyle = '#FF5500';
    ctx.lineWidth = 4;
    ctx.stroke();
    inkRoundRect(ctx, 60, 78, 13, 28, 6, '#FF5500', 3);
    inkRoundRect(ctx, 115, 78, 13, 28, 6, '#FF5500', 3);
    // Vinyl record held in right wing
    inkCircle(ctx, 130, 126, 20, '#1B1C28', 3);
    inkCircle(ctx, 130, 126, 8, '#FF2E93', 2);
    inkCircle(ctx, 130, 126, 2.5, '#FFFDF5', 0);
  }

  // ODDITY 2 (l2): Framed Wizard Portrait on upper wall (x:388, y:108)
  // Original: Bearded wizard portrait | Mod: Smiling tuxedo penguin holding a steaming coffee mug!
  inkRoundRect(ctx, 336, 48, 104, 124, 8, '#E0A422', 4);
  inkRoundRect(ctx, 348, 60, 80, 100, 4, '#241B4D', 2.5);
  if (!isMod) {
    // Classic wizard portrait
    inkCircle(ctx, 388, 114, 20, '#F5CBA7', 2.5);
    // Pointy blue wizard hat
    ctx.beginPath();
    ctx.moveTo(360, 104); ctx.lineTo(388, 62); ctx.lineTo(416, 104); ctx.closePath();
    fillStroke(ctx, '#2979FF', 3);
    // Long white beard
    ctx.beginPath();
    ctx.moveTo(370, 120); ctx.lineTo(388, 156); ctx.lineTo(406, 120); ctx.closePath();
    fillStroke(ctx, '#FFFDF5', 2.5);
    inkCircle(ctx, 381, 110, 2.8, INK, 0);
    inkCircle(ctx, 395, 110, 2.8, INK, 0);
  } else {
    // Cheerful tuxedo penguin holding a red coffee mug!
    inkEllipse(ctx, 388, 126, 26, 30, '#1B2030', 3);
    inkEllipse(ctx, 388, 132, 16, 22, '#FFFDF5', 2);
    inkCircle(ctx, 388, 96, 20, '#1B2030', 3);
    inkCircle(ctx, 380, 94, 5, '#FFFDF5', 1.5);
    inkCircle(ctx, 396, 94, 5, '#FFFDF5', 1.5);
    inkCircle(ctx, 381, 94, 2.5, INK, 0);
    inkCircle(ctx, 397, 94, 2.5, INK, 0);
    // Orange beak
    ctx.beginPath();
    ctx.moveTo(382, 101); ctx.lineTo(394, 101); ctx.lineTo(388, 110); ctx.closePath();
    fillStroke(ctx, '#FF8C00', 2);
    // Red bowtie
    inkRect(ctx, 380, 114, 16, 7, '#E63946', 2);
    // Yellow coffee mug
    inkRoundRect(ctx, 404, 122, 18, 22, 4, '#FFD21F', 2.5);
  }

  // ODDITY 3 (l3): Marble Philosopher Bust on alcove shelf (x:526, y:134)
  // Original: Classical laurel wreath | Mod: Bright yellow-red propeller beanie cap & pink bubblegum bubble!
  inkRoundRect(ctx, 476, 186, 104, 16, 5, '#7A3519', 3);
  // Pedestal base
  inkRoundRect(ctx, 502, 164, 50, 22, 4, '#DCE2EC', 3);
  // Bust shoulders & head
  inkEllipse(ctx, 527, 158, 30, 18, '#F2F5FA', 3);
  inkCircle(ctx, 527, 122, 24, '#F2F5FA', 3.5);
  inkCircle(ctx, 519, 120, 3, INK, 0);
  inkCircle(ctx, 535, 120, 3, INK, 0);
  if (!isMod) {
    // Green laurel leaves crown
    for (let i = -2; i <= 2; i++) {
      inkEllipse(ctx, 527 + i * 9, 100 + Math.abs(i) * 3, 7, 4, '#2EC463', 2, i * 0.35);
    }
  } else {
    // Colorful propeller beanie cap!
    ctx.beginPath();
    ctx.arc(527, 112, 25, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#FFD21F', 3);
    ctx.beginPath();
    ctx.arc(527, 112, 25, Math.PI * 1.35, Math.PI * 1.65);
    ctx.lineTo(527, 112);
    ctx.closePath();
    fillStroke(ctx, '#2979FF', 2.5);
    // Spinning propeller blades
    inkRect(ctx, 524, 78, 6, 12, '#E63946', 2);
    inkEllipse(ctx, 527, 78, 26, 5, '#E63946', 2.5);
    // Giant pink bubblegum bubble!
    inkCircle(ctx, 540, 134, 15, '#FF66B2', 3);
    inkCircle(ctx, 545, 128, 4, '#FFD6EB', 0);
  }

  // ODDITY 4 (l4): Inkwell & Quill on desk left (x:188, y:294)
  // Original: White feather quill | Mod: Bright pink flamingo ornament sticking out of inkpot!
  inkRoundRect(ctx, 170, 308, 34, 28, 8, '#1B2238', 3);
  inkRect(ctx, 176, 302, 22, 8, '#FFD21F', 2.5);
  if (!isMod) {
    // White feather quill
    ctx.save();
    ctx.translate(188, 302);
    ctx.rotate(0.32);
    inkEllipse(ctx, 0, -28, 11, 30, '#FFFDF5', 3);
    setupInk(ctx, 2);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -54); ctx.stroke();
    ctx.restore();
  } else {
    // Bright hot-pink flamingo ornament perched in inkpot!
    setupInk(ctx, 4);
    ctx.beginPath(); ctx.moveTo(188, 302); ctx.lineTo(188, 276); ctx.stroke();
    inkEllipse(ctx, 184, 272, 22, 13, '#FF4DA6', 3);
    // Curved flamingo neck & head
    ctx.beginPath();
    ctx.moveTo(202, 268);
    ctx.bezierCurveTo(216, 250, 198, 232, 214, 234);
    setupInk(ctx, 8);
    ctx.stroke();
    ctx.strokeStyle = '#FF4DA6';
    ctx.lineWidth = 4;
    ctx.stroke();
    inkCircle(ctx, 214, 236, 8, '#FF4DA6', 2.5);
    // Black-tipped beak
    ctx.beginPath();
    ctx.moveTo(220, 235); ctx.lineTo(232, 241); ctx.lineTo(219, 243); ctx.closePath();
    fillStroke(ctx, '#161822', 2);
  }

  // ODDITY 5 (l5): Classic Banker's Lamp on desk center (x:316, y:286)
  // Original: Emerald green glass shade | Mod: Spotted red-and-white giant toadstool mushroom cap!
  // Warm glow cone on desk
  ctx.save();
  ctx.fillStyle = 'rgba(255, 224, 102, 0.22)';
  ctx.beginPath();
  ctx.moveTo(286, 294); ctx.lineTo(346, 294);
  ctx.lineTo(372, 336); ctx.lineTo(260, 336);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  inkRoundRect(ctx, 296, 326, 40, 10, 4, '#FFD21F', 3);
  inkRect(ctx, 312, 292, 8, 36, '#E0A422', 2.5);
  if (!isMod) {
    // Classic emerald banker's shade
    ctx.beginPath();
    ctx.moveTo(282, 296);
    ctx.lineTo(294, 268);
    ctx.lineTo(338, 268);
    ctx.lineTo(350, 296);
    ctx.closePath();
    fillStroke(ctx, '#00C875', 3.5);
  } else {
    // Spotted crimson-and-white toadstool mushroom shade!
    ctx.beginPath();
    ctx.arc(316, 296, 42, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#E63946', 3.5);
    inkCircle(ctx, 296, 282, 7, '#FFFDF5', 2);
    inkCircle(ctx, 318, 268, 8, '#FFFDF5', 2);
    inkCircle(ctx, 338, 284, 6, '#FFFDF5', 2);
  }

  // ODDITY 6 (l6): Antique Brass Globe on right side of desk (x:420, y:286)
  // Original: Painted map globe | Mod: Glistening silver-and-cyan Disco Ball with sparkle rays!
  inkRoundRect(ctx, 400, 326, 40, 10, 4, '#D99B00', 3);
  inkRect(ctx, 416, 314, 8, 14, '#D99B00', 2.5);
  // Brass arc
  ctx.beginPath();
  ctx.arc(420, 284, 34, -Math.PI * 0.35, Math.PI * 0.72);
  setupInk(ctx, 5);
  ctx.stroke();
  if (!isMod) {
    // Vintage teal & green world globe
    inkCircle(ctx, 420, 284, 28, '#2CC4D6', 3.5);
    inkEllipse(ctx, 412, 276, 12, 9, '#57CC64', 2, 0.3);
    inkEllipse(ctx, 430, 294, 10, 7, '#57CC64', 2, -0.2);
  } else {
    // Shiny faceted Disco Ball casting bright sparkles!
    inkCircle(ctx, 420, 284, 28, '#D6E4F0', 3.5);
    ctx.save();
    ctx.beginPath();
    ctx.arc(420, 284, 26, 0, Math.PI * 2);
    ctx.clip();
    const discoPalette = ['#FFFFFF', '#64DFDF', '#FF70A6', '#FFE66D', '#B8C5D6'];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.fillStyle = discoPalette[(r * 3 + c * 2) % discoPalette.length];
        ctx.fillRect(392 + c * 10, 256 + r * 10, 9, 9);
      }
    }
    ctx.restore();
    // Sparkle rays around disco ball
    drawStarShape(ctx, 386, 258, 10, 4, 4, '#FFE66D', 1.8);
    drawStarShape(ctx, 452, 260, 9, 3.5, 4, '#64DFDF', 1.8);
    drawStarShape(ctx, 454, 304, 8, 3, 4, '#FF70A6', 1.8);
  }

  // ODDITY 7 (l7): Stack of Ancient Tomes bottom-left (x:94, y:524)
  // Original: Stack of leather spellbooks | Mod: Top book replaced by a giant triple-decker cheeseburger!
  shadowEllipse(ctx, 94, 578, 56, 12, 0.25);
  inkRoundRect(ctx, 42, 548, 104, 26, 5, '#1D70B8', 3.5);
  inkRect(ctx, 50, 554, 88, 6, '#FFD21F', 1.5);
  inkRoundRect(ctx, 48, 522, 94, 26, 5, '#8F2D56', 3.5);
  if (!isMod) {
    // Leather spellbook with gold star clasp
    inkRoundRect(ctx, 52, 496, 86, 26, 5, '#2E933C', 3.5);
    drawStarShape(ctx, 95, 509, 9, 4, 5, '#FFD21F', 2);
  } else {
    // Giant comical cheeseburger stacked on the books!
    inkRoundRect(ctx, 54, 508, 82, 14, 6, '#E89B42', 3); // bottom bun
    inkRoundRect(ctx, 50, 496, 90, 13, 6, '#6E3219', 3); // patty
    // Melting yellow cheese triangles
    ctx.beginPath();
    ctx.moveTo(54, 496); ctx.lineTo(136, 496); ctx.lineTo(120, 508); ctx.lineTo(95, 498); ctx.lineTo(72, 508);
    ctx.closePath();
    fillStroke(ctx, '#FFD21F', 2.5);
    // Lettuce + tomato
    inkRoundRect(ctx, 52, 488, 86, 9, 4, '#38D958', 2.5);
    inkRoundRect(ctx, 58, 482, 74, 8, 4, '#E63946', 2.5);
    // Sesame dome top bun
    ctx.beginPath();
    ctx.arc(95, 484, 40, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#F2A649', 3.5);
    for (const [sx, sy] of [[78, 466], [96, 458], [114, 468], [88, 474], [106, 474]]) {
      inkEllipse(ctx, sx, sy, 3.5, 2, '#FFFDF5', 0, 0.3);
    }
  }

  // ODDITY 8 (l8): Library Hound on Persian Rug bottom-right (x:470, y:536)
  // Original: Sleeping hound with bone | Mod: Hound in blue striped pajamas reading a bright comic book!
  shadowEllipse(ctx, 472, 576, 64, 14, 0.24);
  if (!isMod) {
    // Sleeping brown dog curled up with white bone
    inkEllipse(ctx, 472, 548, 46, 26, '#C4773B', 3.5);
    inkCircle(ctx, 434, 534, 22, '#D98C4E', 3.5);
    inkEllipse(ctx, 424, 542, 10, 16, '#87491D', 3);
    // Closed eyes
    setupInk(ctx, 2.5);
    ctx.beginPath(); ctx.arc(432, 530, 5, 0, Math.PI); ctx.stroke();
    // Bone in front
    inkRoundRect(ctx, 376, 558, 36, 12, 5, '#FFFDF5', 2.5);
    inkCircle(ctx, 376, 558, 6, '#FFFDF5', 2.5);
    inkCircle(ctx, 376, 570, 6, '#FFFDF5', 2.5);
    inkCircle(ctx, 412, 558, 6, '#FFFDF5', 2.5);
    inkCircle(ctx, 412, 570, 6, '#FFFDF5', 2.5);
  } else {
    // Hound sitting up in sky-blue striped pajamas reading a yellow-red comic book!
    inkEllipse(ctx, 480, 546, 40, 28, '#38B6FF', 3.5);
    // Pajama stripes
    for (let sx = 456; sx <= 504; sx += 12) {
      inkRect(ctx, sx, 524, 5, 44, '#FFFDF5', 0);
    }
    inkEllipse(ctx, 480, 546, 40, 28, null, 3.5);
    // Nightcap & awake head
    inkCircle(ctx, 456, 514, 22, '#D98C4E', 3.5);
    // Blue striped nightcap with pom-pom
    ctx.beginPath();
    ctx.moveTo(438, 502); ctx.quadraticCurveTo(466, 468, 496, 488); ctx.lineTo(476, 504); ctx.closePath();
    fillStroke(ctx, '#38B6FF', 3);
    inkCircle(ctx, 498, 488, 7, '#FFFDF5', 2.5);
    inkCircle(ctx, 448, 510, 4.5, '#FFFDF5', 2);
    inkCircle(ctx, 447, 510, 2, INK, 0);
    // Bright open comic book held in paws!
    ctx.beginPath();
    ctx.moveTo(400, 520); ctx.lineTo(426, 514); ctx.lineTo(434, 560); ctx.lineTo(406, 566); ctx.closePath();
    fillStroke(ctx, '#FFD21F', 3);
    ctx.beginPath();
    ctx.moveTo(426, 514); ctx.lineTo(450, 522); ctx.lineTo(444, 566); ctx.lineTo(434, 560); ctx.closePath();
    fillStroke(ctx, '#FF4D6D', 3);
    drawStarShape(ctx, 415, 538, 8, 3.5, 5, '#E63946', 1.5);
  }
}

// ============================================================================
// WORLD 3: SUNSET BOARDWALK
// Vivid tangerine-coral-magenta sky + turquoise sea + cedar planks
// ============================================================================

function drawBoardwalkScene(ctx, variant, t) {
  const isMod = variant === 1;

  // 1. Saturated Sunset Sky (tangerine -> hot coral -> magenta-violet top)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 290);
  skyGrad.addColorStop(0, '#FF4D8D');
  skyGrad.addColorStop(0.45, '#FF7B3D');
  skyGrad.addColorStop(1, '#FFD23F');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 600, 290);

  // Giant golden setting sun on horizon
  inkCircle(ctx, 310, 274, 62, '#FFF275', 3);

  // Distant Ferris Wheel silhouette (center-left background)
  ctx.save();
  ctx.strokeStyle = '#731D58';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(218, 198, 66, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + t * 0.2;
    const gx = 218 + Math.cos(a) * 66;
    const gy = 198 + Math.sin(a) * 66;
    ctx.beginPath(); ctx.moveTo(218, 198); ctx.lineTo(gx, gy); ctx.stroke();
    inkRoundRect(ctx, gx - 7, gy - 5, 14, 11, 3, i % 2 === 0 ? '#FFD21F' : '#2EC4B6', 2);
  }
  // A-frame support legs
  ctx.strokeStyle = '#571442';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(218, 198); ctx.lineTo(186, 292);
  ctx.moveTo(218, 198); ctx.lineTo(250, 292);
  ctx.stroke();
  ctx.restore();

  // Distant striped lighthouse on right headland
  inkRect(ctx, 514, 206, 22, 74, '#FFFDF5', 3);
  inkRect(ctx, 514, 224, 22, 14, '#E63946', 2);
  inkRect(ctx, 514, 252, 22, 14, '#E63946', 2);
  inkRoundRect(ctx, 510, 192, 30, 16, 4, '#FFD21F', 2.5);
  ctx.beginPath();
  ctx.moveTo(508, 192); ctx.lineTo(525, 174); ctx.lineTo(542, 192); ctx.closePath();
  fillStroke(ctx, '#E63946', 2.5);

  // 2. Electric Turquoise Ocean Waves + golden sunset reflections
  ctx.fillStyle = '#00B4D8';
  ctx.fillRect(0, 276, 600, 130);
  // Sun reflection bars on water
  ctx.fillStyle = '#FFE45E';
  for (let i = 0; i < 6; i++) {
    const rw = 88 - i * 11;
    const shift = Math.sin(t * 2 + i) * 5;
    ctx.fillRect(310 - rw / 2 + shift, 286 + i * 15, rw, 6);
  }
  // Sailboat bobbing on water
  const bob = Math.sin(t * 2.4) * 3;
  ctx.beginPath();
  ctx.moveTo(372, 304 + bob); ctx.lineTo(408, 304 + bob); ctx.lineTo(400, 316 + bob); ctx.lineTo(380, 316 + bob);
  ctx.closePath();
  fillStroke(ctx, '#E63946', 2.5);
  ctx.beginPath();
  ctx.moveTo(390, 302 + bob); ctx.lineTo(390, 268 + bob); ctx.lineTo(408, 298 + bob); ctx.closePath();
  fillStroke(ctx, '#FFFDF5', 2.5);

  // 3. Warm Golden Sandy Beach strip
  ctx.beginPath();
  ctx.moveTo(0, 396);
  ctx.quadraticCurveTo(220, 368, 600, 390);
  ctx.lineTo(600, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  fillStroke(ctx, '#FFD166', 3);

  // 4. Cedar Boardwalk Planks & White Pier Railing (foreground lower band)
  // White boardwalk fence rail
  inkRect(ctx, 0, 412, 600, 10, '#FFFDF5', 3);
  inkRect(ctx, 0, 444, 600, 8, '#FFFDF5', 2.5);
  for (let px = 22; px < 600; px += 72) {
    inkRect(ctx, px, 404, 12, 66, '#FFFDF5', 3);
  }
  // Cedar boardwalk floor
  ctx.fillStyle = '#C97B3A';
  ctx.fillRect(0, 466, 600, 154);
  setupInk(ctx, 2.5);
  for (let y = 466; y < 620; y += 26) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
  }
  for (let x = 40; x < 600; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 466); ctx.lineTo(x - 18, 620); ctx.stroke();
  }

  // 5. Candy-striped Ice Cream Booth (left-mid)
  inkRoundRect(ctx, 26, 250, 134, 156, 8, '#FFF8E8', 3.5);
  inkRect(ctx, 42, 296, 102, 54, '#241B4D', 3);
  inkRoundRect(ctx, 32, 344, 122, 14, 4, '#2EC4B6', 3);
  // Red-and-white striped awning
  for (let i = 0; i < 6; i++) {
    inkRoundRect(ctx, 18 + i * 25, 250, 26, 36, 8, i % 2 === 0 ? '#E63946' : '#FFFDF5', 3);
  }

  // Festive carnival bunting string across top sky
  setupInk(ctx, 2.5);
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.quadraticCurveTo(300, 82, 600, 24);
  ctx.stroke();
  const flagCols = ['#FFE01B', '#00E5FF', '#FF2E93', '#38D958', '#FF6B35'];
  for (let i = 0; i < 11; i++) {
    const fx = 34 + i * 52;
    const fy = 36 + Math.sin((i / 10) * Math.PI) * 26;
    ctx.beginPath();
    ctx.moveTo(fx - 12, fy); ctx.lineTo(fx + 12, fy); ctx.lineTo(fx, fy + 22); ctx.closePath();
    fillStroke(ctx, flagCols[i % flagCols.length], 2.5);
  }

  // ================= 8 BIG COMICAL ODDITIES (BOARDWALK) =================

  // ODDITY 1 (b1): Giant Ice Cream Cone Roof Sign (x:94, y:194)
  // Original: Pink, vanilla & mint scoops | Mod: Three fuzzy neon-green tennis balls stacked with a red cherry!
  ctx.beginPath();
  ctx.moveTo(72, 212); ctx.lineTo(116, 212); ctx.lineTo(94, 256); ctx.closePath();
  fillStroke(ctx, '#F2A649', 3.5);
  if (!isMod) {
    inkCircle(ctx, 82, 198, 17, '#FF70A6', 3);
    inkCircle(ctx, 106, 198, 17, '#5CE1E6', 3);
    inkCircle(ctx, 94, 174, 17, '#FFFDF5', 3);
    inkCircle(ctx, 94, 156, 7, '#E63946', 2.5);
  } else {
    // 3 stacked bright chartreuse tennis balls with white curved seams!
    const balls = [[82, 198], [106, 198], [94, 172]];
    for (const [bx, by] of balls) {
      inkCircle(ctx, bx, by, 17, '#C4F500', 3);
      ctx.strokeStyle = '#FFFDF5';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(bx - 12, by, 12, -0.8, 0.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx + 12, by, 12, Math.PI - 0.8, Math.PI + 0.8);
      ctx.stroke();
    }
    inkCircle(ctx, 94, 152, 7, '#E63946', 2.5);
  }

  // ODDITY 2 (b2): Hot Air Balloon in Sunset Sky (x:462, y:118)
  // Original: Striped hot air balloon | Mod: Giant floating Yellow Rubber Duck balloon!
  const floatY = Math.sin(t * 1.6) * 5;
  // Wicker basket
  inkRoundRect(ctx, 450, 166 + floatY, 24, 18, 4, '#B86228', 2.5);
  setupInk(ctx, 2);
  ctx.beginPath();
  ctx.moveTo(454, 166 + floatY); ctx.lineTo(448, 150 + floatY);
  ctx.moveTo(470, 166 + floatY); ctx.lineTo(476, 150 + floatY);
  ctx.stroke();
  if (!isMod) {
    // Classic red/yellow/teal hot air balloon
    inkCircle(ctx, 462, 114 + floatY, 38, '#E63946', 3.5);
    inkEllipse(ctx, 462, 114 + floatY, 22, 37, '#FFD21F', 3);
    inkEllipse(ctx, 462, 114 + floatY, 9, 37, '#00B4D8', 2.5);
  } else {
    // Giant yellow rubber duck hot air balloon!
    inkEllipse(ctx, 456, 126 + floatY, 40, 26, '#FFE01B', 3.5);
    inkCircle(ctx, 480, 96 + floatY, 22, '#FFE01B', 3.5);
    inkEllipse(ctx, 504, 100 + floatY, 13, 7, '#FF6B1A', 3);
    inkCircle(ctx, 486, 92 + floatY, 4.5, INK, 0);
    ctx.beginPath();
    ctx.arc(448, 126 + floatY, 16, 0.2, Math.PI - 0.3);
    setupInk(ctx, 3);
    ctx.stroke();
  }

  // ODDITY 3 (b3): Beach Umbrella mid-right (x:508, y:366)
  // Original: Turquoise & yellow stripes | Mod: Giant Pepperoni Pizza slice canopy!
  setupInk(ctx, 5);
  ctx.beginPath(); ctx.moveTo(508, 366); ctx.lineTo(508, 444); ctx.stroke();
  if (!isMod) {
    ctx.beginPath();
    ctx.arc(508, 372, 54, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#00D2FF', 3.5);
    ctx.beginPath();
    ctx.moveTo(508, 318); ctx.lineTo(478, 372); ctx.lineTo(538, 372); ctx.closePath();
    fillStroke(ctx, '#FFD21F', 3);
  } else {
    // Giant cheesy pepperoni pizza canopy with crust rim!
    ctx.beginPath();
    ctx.arc(508, 372, 56, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#E08E3B', 3.5); // crust
    ctx.beginPath();
    ctx.arc(508, 372, 46, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#FFD43B', 3); // cheese
    // Pepperoni slices
    for (const [px, py] of [[480, 358], [500, 342], [524, 346], [540, 360], [510, 360]]) {
      inkCircle(ctx, px, py, 8, '#D92626', 2.5);
    }
  }

  // ODDITY 4 (b4): Life Preserver Ring hanging on central railing (x:300, y:434)
  // Original: Red & white lifebuoy | Mod: Giant pink-frosted sprinkled donut!
  if (!isMod) {
    inkCircle(ctx, 300, 434, 34, '#FFFDF5', 3.5);
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2);
      ctx.beginPath();
      ctx.arc(300, 434, 34, a - 0.3, a + 0.3);
      ctx.arc(300, 434, 15, a + 0.3, a - 0.3, true);
      ctx.closePath();
      fillStroke(ctx, '#E63946', 2.5);
    }
    inkCircle(ctx, 300, 434, 15, '#FFD166', 3);
  } else {
    // Giant pink-frosted donut with rainbow sprinkles!
    inkCircle(ctx, 300, 434, 35, '#E89B42', 3.5);
    inkCircle(ctx, 300, 434, 29, '#FF5CA8', 3);
    inkCircle(ctx, 300, 434, 13, '#FFD166', 3);
    const sprinkles = [
      [284, 418, '#FFD21F'], [312, 414, '#00E5FF'], [322, 436, '#38D958'],
      [308, 454, '#FFFDF5'], [280, 446, '#FFE01B'], [276, 430, '#00E5FF'],
    ];
    for (const [sx, sy, col] of sprinkles) {
      inkRoundRect(ctx, sx - 5, sy - 2, 10, 5, 2, col, 1.5);
    }
  }

  // ODDITY 5 (b5): Sandcastle on beach (x:372, y:396)
  // Original: Red paper flags | Mod: Tiny hovering green UFO saucer beaming up a sand bucket!
  inkRoundRect(ctx, 342, 384, 62, 32, 4, '#F5B841', 3);
  inkRect(ctx, 346, 366, 20, 22, '#F5B841', 3);
  inkRect(ctx, 380, 366, 20, 22, '#F5B841', 3);
  inkRoundRect(ctx, 364, 394, 18, 22, 8, '#7A421D', 2.5);
  if (!isMod) {
    setupInk(ctx, 2.5);
    ctx.beginPath(); ctx.moveTo(356, 366); ctx.lineTo(356, 342); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(356, 342); ctx.lineTo(374, 348); ctx.lineTo(356, 354); ctx.closePath();
    fillStroke(ctx, '#E63946', 2);
  } else {
    // Glowing tractor beam + mini hovering UFO saucer!
    ctx.save();
    ctx.fillStyle = 'rgba(72, 255, 168, 0.45)';
    ctx.beginPath();
    ctx.moveTo(362, 336); ctx.lineTo(384, 336); ctx.lineTo(398, 378); ctx.lineTo(348, 378);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Tiny floating blue sand bucket in beam
    inkRoundRect(ctx, 365, 354 + Math.sin(t * 4) * 3, 16, 14, 3, '#2979FF', 2.5);
    // Silver & neon-green UFO saucer
    inkEllipse(ctx, 373, 332, 28, 10, '#C8D6E5', 3);
    ctx.beginPath();
    ctx.arc(373, 328, 14, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#38FF88', 2.5);
  }

  // ODDITY 6 (b6): Seagull perched on left boardwalk post (x:94, y:438)
  // Original: Eyeing a french fry | Mod: Wearing a Navy Captain's peaked cap & golden binoculars!
  inkRoundRect(ctx, 76, 466, 36, 56, 4, '#8A4E22', 3.5);
  // Seagull body
  inkEllipse(ctx, 96, 444, 30, 20, '#FFFDF5', 3.5);
  inkEllipse(ctx, 102, 446, 20, 11, '#A9BCD0', 2.5);
  inkCircle(ctx, 84, 418, 17, '#FFFDF5', 3.5);
  // Yellow beak
  ctx.beginPath();
  ctx.moveTo(70, 416); ctx.lineTo(50, 422); ctx.lineTo(70, 426); ctx.closePath();
  fillStroke(ctx, '#FFB703', 2.5);
  inkCircle(ctx, 79, 415, 3, INK, 0);
  if (!isMod) {
    // Holding a golden french fry in beak
    inkRoundRect(ctx, 38, 422, 28, 8, 3, '#FFD21F', 2.5);
  } else {
    // Navy Captain's hat with gold anchor badge!
    inkRoundRect(ctx, 64, 394, 42, 14, 5, '#FFFDF5', 3);
    inkRect(ctx, 66, 404, 38, 6, '#142850', 2);
    inkRoundRect(ctx, 56, 408, 28, 6, 3, '#142850', 2);
    inkCircle(ctx, 85, 400, 4.5, '#FFD21F', 1.5);
    // Golden binoculars held to eyes
    inkRoundRect(ctx, 52, 412, 22, 12, 4, '#FFD21F', 2.5);
    inkCircle(ctx, 54, 418, 5, '#00E5FF', 2);
  }

  // ODDITY 7 (b7): Red Crab on Boardwalk Foreground (x:220, y:556)
  // Original: Holding a cream seashell | Mod: Wearing TWO giant bright-red boxing gloves!
  shadowEllipse(ctx, 220, 584, 54, 12, 0.24);
  // Crab legs
  setupInk(ctx, 3.5);
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(220 + dir * 24, 558 + i * 6);
      ctx.lineTo(220 + dir * 48, 566 + i * 8);
      ctx.stroke();
    }
  }
  inkEllipse(ctx, 220, 560, 34, 22, '#F03A3A', 3.5);
  // Eye stalks
  inkCircle(ctx, 208, 534, 7, '#FFFDF5', 2.5);
  inkCircle(ctx, 232, 534, 7, '#FFFDF5', 2.5);
  inkCircle(ctx, 208, 534, 3, INK, 0);
  inkCircle(ctx, 232, 534, 3, INK, 0);
  if (!isMod) {
    // Classic crab claws + cream seashell
    inkCircle(ctx, 180, 536, 13, '#F03A3A', 3);
    inkCircle(ctx, 260, 536, 13, '#F03A3A', 3);
    inkEllipse(ctx, 262, 526, 12, 10, '#FFF3D6', 2.5);
  } else {
    // Giant yellow-cuffed crimson BOXING GLOVES!
    inkRoundRect(ctx, 162, 514, 32, 28, 12, '#D90429', 3.5);
    inkRect(ctx, 170, 538, 18, 9, '#FFD21F', 2.5);
    inkRoundRect(ctx, 246, 514, 32, 28, 12, '#D90429', 3.5);
    inkRect(ctx, 252, 538, 18, 9, '#FFD21F', 2.5);
    // White boxing highlight shine
    inkEllipse(ctx, 174, 524, 6, 4, '#FF99AC', 0);
    inkEllipse(ctx, 258, 524, 6, 4, '#FF99AC', 0);
  }

  // ODDITY 8 (b8): Boardwalk Arcade Claw Machine (x:516, y:512)
  // Original: Stuffed teddy bears inside | Mod: Giant tuxedo cat waving inside the glass!
  shadowEllipse(ctx, 516, 598, 58, 11, 0.25);
  inkRoundRect(ctx, 464, 426, 104, 170, 10, '#E63946', 3.5);
  inkRoundRect(ctx, 474, 434, 84, 20, 5, '#FFD21F', 2.5);
  // Glass cabinet window
  inkRoundRect(ctx, 474, 458, 84, 86, 6, '#B8F2FF', 3);
  // Claw crane at top
  setupInk(ctx, 2.5);
  ctx.beginPath(); ctx.moveTo(516, 458); ctx.lineTo(516, 474); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(506, 482); ctx.lineTo(516, 472); ctx.lineTo(526, 482); ctx.stroke();
  if (!isMod) {
    // Pile of colorful plush teddy bears
    inkCircle(ctx, 494, 526, 15, '#D98C4E', 2.5);
    inkCircle(ctx, 536, 526, 15, '#FF70A6', 2.5);
    inkCircle(ctx, 515, 516, 16, '#FFD21F', 2.5);
  } else {
    // Tuxedo cat sitting inside the claw machine waving paw at the glass!
    inkEllipse(ctx, 516, 528, 26, 20, '#1D2233', 3);
    inkEllipse(ctx, 516, 532, 14, 13, '#FFFDF5', 2);
    inkCircle(ctx, 516, 502, 20, '#1D2233', 3);
    ctx.beginPath(); ctx.moveTo(498, 492); ctx.lineTo(496, 474); ctx.lineTo(512, 486); ctx.closePath();
    fillStroke(ctx, '#1D2233', 2.5);
    ctx.beginPath(); ctx.moveTo(534, 492); ctx.lineTo(536, 474); ctx.lineTo(520, 486); ctx.closePath();
    fillStroke(ctx, '#1D2233', 2.5);
    inkCircle(ctx, 508, 500, 5, '#38FF88', 2);
    inkCircle(ctx, 524, 500, 5, '#38FF88', 2);
    inkCircle(ctx, 508, 500, 2, INK, 0);
    inkCircle(ctx, 524, 500, 2, INK, 0);
    // Waving white paw
    inkCircle(ctx, 544, 506, 10, '#FFFDF5', 2.5);
  }
  // Joystick & prize chute below
  inkRoundRect(ctx, 482, 556, 36, 28, 5, '#1D2233', 2.5);
  inkCircle(ctx, 538, 562, 8, '#FFD21F', 2.5);
}

// ============================================================================
// WORLD 4: LANTERN NIGHT MARKET
// Deep saturated teal evening sky + glowing vermilion & gold paper lanterns
// ============================================================================

function drawNightMarketScene(ctx, variant, t) {
  const isMod = variant === 1;

  // 1. Rich saturated deep teal-cerulean evening sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 320);
  skyGrad.addColorStop(0, '#073B4C');
  skyGrad.addColorStop(0.6, '#0E6B7D');
  skyGrad.addColorStop(1, '#1B9AAA');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 600, 320);

  // Glowing golden crescent moon & distant tiled pagoda roofs
  inkCircle(ctx, 526, 62, 26, '#FFE66D', 2.5);
  ctx.fillStyle = '#09495B';
  ctx.beginPath(); ctx.arc(538, 56, 22, 0, Math.PI * 2); ctx.fill();

  // Background pagoda eaves
  ctx.beginPath();
  ctx.moveTo(0, 220); ctx.lineTo(190, 220); ctx.lineTo(220, 198); ctx.lineTo(380, 198);
  ctx.lineTo(410, 220); ctx.lineTo(600, 220); ctx.lineTo(600, 340); ctx.lineTo(0, 340);
  ctx.closePath();
  fillStroke(ctx, '#093847', 3);

  // 2. Main Bamboo Night-Market Ramen & Dumpling Stall
  // Warm glowing interior
  inkRoundRect(ctx, 44, 196, 512, 234, 8, '#FFBA49', 3.5);
  inkRect(ctx, 58, 210, 484, 128, '#FFF0C2', 2.5);

  // Curved crimson tiled stall roof
  ctx.beginPath();
  ctx.moveTo(12, 212);
  ctx.quadraticCurveTo(300, 150, 588, 212);
  ctx.lineTo(568, 174);
  ctx.quadraticCurveTo(300, 122, 32, 174);
  ctx.closePath();
  fillStroke(ctx, '#D62828', 4);
  // Roof tile ribs
  setupInk(ctx, 2.5);
  for (let x = 68; x <= 532; x += 46) {
    ctx.beginPath(); ctx.moveTo(x, 162); ctx.lineTo(x - 6, 196); ctx.stroke();
  }

  // Indigo noren fabric curtains hanging under eaves
  for (let i = 0; i < 6; i++) {
    const nx = 68 + i * 78;
    inkRoundRect(ctx, nx, 206, 66, 48, 5, i % 2 === 0 ? '#1D3557' : '#264673', 3);
    inkCircle(ctx, nx + 33, 230, 11, '#FFFDF5', 2);
  }

  // Wooden Bamboo Counter
  inkRoundRect(ctx, 36, 336, 528, 26, 6, '#C86D27', 3.5);
  inkRect(ctx, 46, 362, 508, 72, '#964918', 3.5);
  // Vertical bamboo slats on counter front
  setupInk(ctx, 2);
  for (let x = 76; x < 540; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 362); ctx.lineTo(x, 434); ctx.stroke();
  }

  // Hanging red chili string & menu signboard inside stall
  inkRoundRect(ctx, 464, 258, 72, 68, 6, '#FFFDF5', 3);
  inkRect(ctx, 476, 268, 48, 8, '#E63946', 0);
  inkRect(ctx, 476, 284, 38, 6, '#1D3557', 0);
  inkRect(ctx, 476, 298, 44, 6, '#1D3557', 0);
  inkRect(ctx, 476, 310, 30, 6, '#E63946', 0);

  // 3. Glossy Wet Cobblestone Night Street + warm lantern reflections
  ctx.fillStyle = '#154454';
  ctx.fillRect(0, 434, 600, 186);
  // Cobblestone grid & colorful puddles
  ctx.fillStyle = '#1D5B6E';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 11; c++) {
      const cx = c * 58 + (r % 2) * 28 - 10;
      const cy = 442 + r * 30;
      inkRoundRect(ctx, cx, cy, 48, 22, 8, '#1C5669', 1.8);
    }
  }
  // Shimmering warm reflection pools
  ctx.fillStyle = 'rgba(255, 196, 61, 0.25)';
  ctx.beginPath(); ctx.ellipse(290, 566, 110, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255, 77, 109, 0.22)';
  ctx.beginPath(); ctx.ellipse(150, 520, 66, 11, 0, 0, Math.PI * 2); ctx.fill();

  // Red street stools in front of counter
  for (const sx of [224, 344]) {
    inkRect(ctx, sx - 16, 452, 8, 40, '#B01E28', 2.5);
    inkRect(ctx, sx + 8, 452, 8, 40, '#B01E28', 2.5);
    inkEllipse(ctx, sx, 448, 26, 10, '#E63946', 3);
  }

  // 4. Overhead Glowing Paper Lantern Garland String
  setupInk(ctx, 3);
  ctx.beginPath();
  ctx.moveTo(0, 46);
  ctx.quadraticCurveTo(300, 112, 600, 46);
  ctx.stroke();

  function drawPaperLantern(lx, ly, col, sway) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(sway);
    // Warm glow halo
    ctx.fillStyle = 'rgba(255, 220, 90, 0.22)';
    ctx.beginPath(); ctx.arc(0, 26, 32, 0, Math.PI * 2); ctx.fill();
    inkRect(ctx, -10, 0, 20, 8, '#171622', 2);
    inkEllipse(ctx, 0, 26, 22, 24, col, 3);
    inkRect(ctx, -9, 48, 18, 7, '#171622', 2);
    // Gold tassel
    setupInk(ctx, 3);
    ctx.strokeStyle = '#FFD21F';
    ctx.beginPath(); ctx.moveTo(0, 55); ctx.lineTo(0, 70); ctx.stroke();
    ctx.restore();
  }
  const sway = Math.sin(t * 1.8) * 0.06;
  drawPaperLantern(54, 58, '#FF4D4D', sway);
  drawPaperLantern(434, 68, '#FF9F1C', -sway);

  // ================= 8 BIG COMICAL ODDITIES (NIGHT MARKET) =================

  // ODDITY 1 (n1): Hero Paper Lantern (x:156, y:96)
  // Original: Vermilion paper lantern | Mod: Glowing smiling yellow Pufferfish hanging on the lantern string!
  if (!isMod) {
    drawPaperLantern(156, 68, '#FF2E63', sway * 1.1);
  } else {
    ctx.save();
    ctx.translate(156, 98);
    ctx.rotate(sway);
    // Spikes around pufferfish
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
      ctx.lineTo(Math.cos(a) * 36, Math.sin(a) * 36);
      ctx.lineTo(Math.cos(a + 0.22) * 24, Math.sin(a + 0.22) * 24);
      ctx.closePath();
      fillStroke(ctx, '#FF9F1C', 2);
    }
    inkCircle(ctx, 0, 0, 27, '#FFE033', 3.5);
    inkEllipse(ctx, 0, 10, 20, 13, '#FFF8D6', 0);
    // Cute puffer eyes & rosy cheeks
    inkCircle(ctx, -10, -5, 6, '#FFFDF5', 2);
    inkCircle(ctx, 10, -5, 6, '#FFFDF5', 2);
    inkCircle(ctx, -10, -5, 2.5, INK, 0);
    inkCircle(ctx, 10, -5, 2.5, INK, 0);
    inkCircle(ctx, 0, 6, 4.5, '#FF4D6D', 2);
    ctx.restore();
  }

  // ODDITY 2 (n2): Giant Steaming Ramen Bowl Roof Sign (x:300, y:120)
  // Original: Noodles, narutomaki & chopsticks | Mod: Cheerful purple octopus taking a soapy bubble bath in the ramen bowl!
  drawSteam(ctx, 300, 82, t, 'rgba(255,255,255,0.68)', 3);
  if (!isMod) {
    // Noodles & toppings peeking above bowl
    inkEllipse(ctx, 300, 118, 42, 16, '#FFE066', 3);
    inkCircle(ctx, 276, 110, 12, '#FFFDF5', 2.5);
    inkCircle(ctx, 276, 110, 5, '#FF5C8A', 2);
    inkEllipse(ctx, 322, 108, 12, 14, '#FFFDF5', 2.5);
    inkCircle(ctx, 322, 108, 6, '#FF9F1C', 1.5);
    // Chopsticks
    setupInk(ctx, 4);
    ctx.beginPath(); ctx.moveTo(260, 88); ctx.lineTo(348, 106); ctx.stroke();
  } else {
    // Purple octopus lounging in soapy bubbles inside the bowl!
    inkCircle(ctx, 300, 96, 26, '#9B38D9', 3.5);
    // Cute eyes & rubber bath sponge / bubbles
    inkCircle(ctx, 290, 96, 6, '#FFFDF5', 2);
    inkCircle(ctx, 310, 96, 6, '#FFFDF5', 2);
    inkCircle(ctx, 290, 96, 2.5, INK, 0);
    inkCircle(ctx, 310, 96, 2.5, INK, 0);
    // Tentacles draped over rim
    inkEllipse(ctx, 262, 118, 12, 7, '#9B38D9', 2.5, -0.4);
    inkEllipse(ctx, 338, 118, 12, 7, '#9B38D9', 2.5, 0.4);
    // Soap bubbles floating up!
    for (const [bx, by, br] of [[270, 86, 9], [332, 82, 10], [318, 66, 7], [282, 68, 6]]) {
      inkCircle(ctx, bx, by + Math.sin(t * 3 + bx) * 2, br, '#B8F6FF', 2);
    }
  }
  // Red lacquer ramen bowl
  ctx.beginPath();
  ctx.arc(300, 118, 48, 0, Math.PI);
  ctx.closePath();
  fillStroke(ctx, '#E63946', 3.5);
  inkRect(ctx, 262, 134, 76, 8, '#FFD21F', 2);

  // ODDITY 3 (n3): Koi Windsock Banner on right eaves (x:526, y:146)
  // Original: Red & white koi windsock | Mod: Giant flying yellow Banana wearing a crimson superhero cape!
  const windWave = Math.sin(t * 3) * 4;
  if (!isMod) {
    // Red-white koi fish windsock
    ctx.save();
    ctx.translate(524, 146 + windWave);
    inkEllipse(ctx, 0, 0, 38, 16, '#FF4D4D', 3);
    inkRect(ctx, -12, -14, 14, 28, '#FFFDF5', 2);
    inkCircle(ctx, -22, -3, 5, '#FFFDF5', 2);
    inkCircle(ctx, -23, -3, 2, INK, 0);
    ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(54, -14); ctx.lineTo(50, 14); ctx.closePath();
    fillStroke(ctx, '#FFD21F', 2.5);
    ctx.restore();
  } else {
    // Giant flying yellow Banana wearing a crimson superhero cape!
    ctx.save();
    ctx.translate(524, 146 + windWave);
    // Flowing red cape behind banana
    ctx.beginPath();
    ctx.moveTo(-10, -4); ctx.lineTo(48, -22); ctx.lineTo(42, 14); ctx.lineTo(-4, 8); ctx.closePath();
    fillStroke(ctx, '#E63946', 3);
    // Curved smiling banana
    ctx.beginPath();
    ctx.moveTo(-36, -12);
    ctx.quadraticCurveTo(0, -28, 34, 8);
    ctx.quadraticCurveTo(0, 26, -36, -12);
    ctx.closePath();
    fillStroke(ctx, '#FFE01B', 3.5);
    // Hero eye mask
    inkRect(ctx, -22, -12, 18, 8, '#1D3557', 2);
    inkCircle(ctx, -16, -8, 2, '#FFFDF5', 0);
    inkCircle(ctx, -9, -8, 2, '#FFFDF5', 0);
    ctx.restore();
  }

  // ODDITY 4 (n4): Maneki-Neko Lucky Cat on left counter (x:114, y:304)
  // Original: Waving paw + gold oval coin | Mod: Wearing gold DJ headphones & spinning a tiny turntable!
  inkEllipse(ctx, 114, 316, 26, 24, '#FFFDF5', 3.5);
  inkCircle(ctx, 114, 286, 22, '#FFFDF5', 3.5);
  ctx.beginPath(); ctx.moveTo(96, 274); ctx.lineTo(92, 256); ctx.lineTo(108, 268); ctx.closePath();
  fillStroke(ctx, '#E63946', 2.5);
  ctx.beginPath(); ctx.moveTo(132, 274); ctx.lineTo(136, 256); ctx.lineTo(120, 268); ctx.closePath();
  fillStroke(ctx, '#E63946', 2.5);
  inkRect(ctx, 98, 304, 32, 7, '#E63946', 2);
  if (!isMod) {
    // Classic happy waving paw & gold koban coin
    inkEllipse(ctx, 114, 322, 12, 15, '#FFD21F', 2.5);
    inkRoundRect(ctx, 134, 272, 14, 28, 7, '#FFFDF5', 3);
    setupInk(ctx, 2.5);
    ctx.beginPath(); ctx.arc(106, 284, 4, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(122, 284, 4, Math.PI, 0); ctx.stroke();
  } else {
    // Gold DJ headphones + sunglasses + mini turntable!
    ctx.beginPath(); ctx.arc(114, 284, 26, Math.PI * 1.05, Math.PI * 1.95);
    setupInk(ctx, 6); ctx.stroke();
    ctx.strokeStyle = '#FFD21F'; ctx.lineWidth = 3.5; ctx.stroke();
    inkRoundRect(ctx, 84, 276, 11, 22, 5, '#FFD21F', 2.5);
    inkRoundRect(ctx, 133, 276, 11, 22, 5, '#FFD21F', 2.5);
    inkRoundRect(ctx, 98, 280, 32, 10, 4, '#161822', 2);
    // Mini turntable on counter in front of cat
    inkRoundRect(ctx, 80, 322, 68, 18, 4, '#263248', 3);
    inkCircle(ctx, 106, 331, 9, '#00E5FF', 2);
    inkCircle(ctx, 134, 331, 5, '#FF2E93', 2);
  }

  // ODDITY 5 (n5): Bamboo Dumpling Steamer center counter (x:294, y:304)
  // Original: Steamed white bao buns | Mod: Three bright yellow peeking rubber/fluffy ducklings!
  inkRoundRect(ctx, 246, 304, 96, 34, 6, '#E8B268', 3.5);
  inkRect(ctx, 246, 318, 96, 6, '#B8762E', 2);
  if (!isMod) {
    // Three puffy white steamed bao buns
    inkEllipse(ctx, 270, 300, 18, 15, '#FFFDF5', 3);
    inkEllipse(ctx, 318, 300, 18, 15, '#FFFDF5', 3);
    inkEllipse(ctx, 294, 294, 20, 17, '#FFFDF5', 3);
  } else {
    // Three bright yellow chirping ducklings poking out of steamer!
    for (const [dx, dy] of [[268, 296], [294, 288], [320, 296]]) {
      inkCircle(ctx, dx, dy, 15, '#FFE01B', 3);
      inkCircle(ctx, dx - 5, dy - 3, 2.5, INK, 0);
      inkCircle(ctx, dx + 5, dy - 3, 2.5, INK, 0);
      inkEllipse(ctx, dx, dy + 4, 6, 4, '#FF6B1A', 2);
    }
  }

  // ODDITY 6 (n6): Chopstick Holder & Kettle right counter (x:428, y:304)
  // Original: Wooden chopsticks in ceramic jar | Mod: Bouquet of GIANT colorful swirl lollipops!
  inkRoundRect(ctx, 408, 296, 40, 42, 8, '#2EC4B6', 3.5);
  if (!isMod) {
    // Wooden chopsticks sticking out
    setupInk(ctx, 4.5);
    ctx.strokeStyle = '#C77A34';
    for (const dx of [-10, -3, 4, 11]) {
      ctx.beginPath(); ctx.moveTo(428 + dx * 0.6, 296); ctx.lineTo(428 + dx * 1.4, 256); ctx.stroke();
    }
  } else {
    // Bouquet of 3 GIANT swirl lollipops!
    const lolis = [[406, 260, '#FF2E93'], [428, 246, '#00E5FF'], [450, 262, '#FFD21F']];
    for (const [lx, ly, col] of lolis) {
      setupInk(ctx, 3.5);
      ctx.beginPath(); ctx.moveTo(428, 296); ctx.lineTo(lx, ly); ctx.stroke();
      inkCircle(ctx, lx, ly, 16, col, 3);
      ctx.strokeStyle = '#FFFDF5';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(lx, ly, 8, 0, Math.PI * 1.6); ctx.stroke();
    }
  }

  // ODDITY 7 (n7): Goldfish Scoop Tub foreground left (x:114, y:526)
  // Original: Swimming goldfish & green lily pads | Mod: Bright yellow Mini Submarine with periscope cruising in tub!
  shadowEllipse(ctx, 116, 566, 78, 22, 0.28);
  inkEllipse(ctx, 116, 540, 76, 36, '#B86228', 3.5);
  inkEllipse(ctx, 116, 534, 66, 28, '#2CE0E0', 3);
  if (!isMod) {
    // Lily pads & orange goldfish
    inkCircle(ctx, 88, 532, 13, '#2ECC71', 2.5);
    inkEllipse(ctx, 134, 536, 15, 8, '#FF6B1A', 2.5);
    inkCircle(ctx, 140, 534, 2, INK, 0);
  } else {
    // Bright yellow Mini Submarine with periscope & portholes!
    // Periscope
    setupInk(ctx, 4.5);
    ctx.beginPath(); ctx.moveTo(114, 514); ctx.lineTo(114, 488); ctx.lineTo(128, 488); ctx.stroke();
    inkRoundRect(ctx, 102, 506, 26, 14, 5, '#FFD21F', 3);
    inkEllipse(ctx, 116, 532, 42, 17, '#FFD21F', 3.5);
    // Red propeller fin
    inkRect(ctx, 68, 524, 10, 16, '#E63946', 2.5);
    // Three glowing blue portholes
    inkCircle(ctx, 100, 532, 6, '#00B4D8', 2);
    inkCircle(ctx, 116, 532, 6, '#00B4D8', 2);
    inkCircle(ctx, 132, 532, 6, '#00B4D8', 2);
  }

  // ODDITY 8 (n8): Street Delivery Scooter bottom-right (x:476, y:524)
  // Original: Parked empty scooter with helmet | Mod: Shiba Inu dog wearing aviator goggles & red scarf driving!
  shadowEllipse(ctx, 476, 588, 86, 14, 0.28);
  // Scooter wheels
  inkCircle(ctx, 424, 566, 22, '#222733', 3.5);
  inkCircle(ctx, 424, 566, 9, '#DCE2EC', 2.5);
  inkCircle(ctx, 526, 566, 22, '#222733', 3.5);
  inkCircle(ctx, 526, 566, 9, '#DCE2EC', 2.5);
  // Teal scooter frame & front shield
  inkRoundRect(ctx, 412, 534, 124, 30, 14, '#00C4CC', 3.5);
  inkRoundRect(ctx, 416, 482, 26, 62, 10, '#00C4CC', 3.5);
  // Headlight glow
  inkCircle(ctx, 410, 498, 10, '#FFF275', 3);
  // Seat & delivery box
  inkRoundRect(ctx, 456, 524, 54, 14, 6, '#3B2820', 3);
  inkRoundRect(ctx, 514, 492, 52, 42, 6, '#E63946', 3.5);
  inkRect(ctx, 522, 508, 36, 8, '#FFD21F', 2);
  if (!isMod) {
    // Plain white helmet resting on seat
    ctx.beginPath();
    ctx.arc(482, 524, 18, Math.PI, 0);
    ctx.closePath();
    fillStroke(ctx, '#FFFDF5', 3);
    inkRect(ctx, 466, 514, 16, 7, '#263248', 2);
  } else {
    // Shiba Inu dog in aviator goggles & fluttering red scarf riding the scooter!
    inkEllipse(ctx, 480, 510, 22, 24, '#F09838', 3.5);
    inkCircle(ctx, 472, 478, 22, '#F09838', 3.5);
    // Pointy shiba ears
    ctx.beginPath(); ctx.moveTo(456, 466); ctx.lineTo(452, 444); ctx.lineTo(468, 458); ctx.closePath();
    fillStroke(ctx, '#F09838', 3);
    ctx.beginPath(); ctx.moveTo(488, 466); ctx.lineTo(494, 444); ctx.lineTo(476, 458); ctx.closePath();
    fillStroke(ctx, '#F09838', 3);
    // Cream cheeks
    inkEllipse(ctx, 468, 486, 14, 10, '#FFF8E6', 2);
    inkCircle(ctx, 462, 484, 3.5, INK, 0);
    // Aviator goggles
    inkRoundRect(ctx, 452, 466, 36, 15, 6, '#7A421D', 2.5);
    inkCircle(ctx, 462, 473, 6, '#00E5FF', 2);
    inkCircle(ctx, 478, 473, 6, '#00E5FF', 2);
    // Flowing red scarf!
    inkRoundRect(ctx, 462, 496, 26, 9, 4, '#E63946', 2.5);
    ctx.beginPath();
    ctx.moveTo(486, 498); ctx.lineTo(518, 486); ctx.lineTo(514, 502); ctx.lineTo(486, 505);
    ctx.closePath();
    fillStroke(ctx, '#E63946', 2.5);
  }
}

export const WORLDS = [
  {
    id: 'kitchen',
    name: 'Sunnyside Kitchen',
    shortName: 'Kitchen',
    accent: '#FFD426',
    draw: drawKitchenScene,
    diffs: [
      { id: 'k1', x: 132, y: 112, r: 54, label: 'Octopus cookie heist!', note: 'Tentacle raiding the lime jar' },
      { id: 'k2', x: 300, y: 146, r: 48, label: 'Incognito cactus!', note: 'Shades & mustache on windowsill' },
      { id: 'k3', x: 496, y: 98, r: 48, label: 'Bowtie cuckoo frog!', note: 'Frog replaced the cuckoo bird' },
      { id: 'k4', x: 130, y: 282, r: 52, label: 'Scuba teapot!', note: 'Snorkel & goggles in the kettle' },
      { id: 'k5', x: 308, y: 302, r: 46, label: 'Duck on pancakes!', note: 'Rubber ducky stole the butter' },
      { id: 'k6', x: 490, y: 282, r: 50, label: 'Toasted argyle socks!', note: 'Mismatched socks in the toaster' },
      { id: 'k7', x: 112, y: 466, r: 54, label: 'Chef Ginger Cat!', note: 'Cat in toque with wooden spoon' },
      { id: 'k8', x: 494, y: 472, r: 52, label: 'King Pineapple!', note: 'Crowned pineapple in fruit bowl' },
    ],
  },
  {
    id: 'library',
    name: 'Midnight Library',
    shortName: 'Library',
    accent: '#A855F7',
    draw: drawLibraryScene,
    diffs: [
      { id: 'l1', x: 100, y: 104, r: 52, label: 'DJ Barn Owl!', note: 'Neon headphones & vinyl record' },
      { id: 'l2', x: 388, y: 112, r: 52, label: 'Coffee Penguin!', note: 'Wizard portrait became a penguin' },
      { id: 'l3', x: 528, y: 116, r: 50, label: 'Beanie Philosopher!', note: 'Propeller cap & bubblegum bust' },
      { id: 'l4', x: 196, y: 268, r: 48, label: 'Flamingo quill!', note: 'Pink flamingo dipped in inkpot' },
      { id: 'l5', x: 316, y: 282, r: 48, label: 'Toadstool lamp!', note: 'Mushroom cap on banker lamp' },
      { id: 'l6', x: 420, y: 284, r: 48, label: 'Disco ball globe!', note: 'Sparkling disco ball on desk' },
      { id: 'l7', x: 95, y: 492, r: 50, label: 'Cheeseburger tome!', note: 'Triple burger stacked on books' },
      { id: 'l8', x: 454, y: 530, r: 58, label: 'Comic-reading hound!', note: 'Dog in pajamas reading comics' },
    ],
  },
  {
    id: 'boardwalk',
    name: 'Sunset Boardwalk',
    shortName: 'Boardwalk',
    accent: '#FF6B35',
    draw: drawBoardwalkScene,
    diffs: [
      { id: 'b1', x: 94, y: 188, r: 48, label: 'Tennis-ball cone!', note: 'Three tennis balls on waffle cone' },
      { id: 'b2', x: 468, y: 118, r: 54, label: 'Giant duck balloon!', note: 'Rubber duck floating over sea' },
      { id: 'b3', x: 508, y: 354, r: 56, label: 'Pizza umbrella!', note: 'Pepperoni canopy on the beach' },
      { id: 'b4', x: 300, y: 434, r: 46, label: 'Donut lifebuoy!', note: 'Sprinkled donut on pier railing' },
      { id: 'b5', x: 373, y: 356, r: 48, label: 'UFO sand heist!', note: 'Mini saucer beaming up bucket' },
      { id: 'b6', x: 82, y: 416, r: 48, label: 'Captain Seagull!', note: 'Peaked cap & gold binoculars' },
      { id: 'b7', x: 220, y: 544, r: 56, label: 'Heavyweight crab!', note: 'Crab wearing red boxing gloves' },
      { id: 'b8', x: 516, y: 508, r: 52, label: 'Claw-machine cat!', note: 'Tuxedo cat waving inside glass' },
    ],
  },
  {
    id: 'market',
    name: 'Lantern Night Market',
    shortName: 'Night Market',
    accent: '#14B8A6',
    draw: drawNightMarketScene,
    diffs: [
      { id: 'n1', x: 156, y: 98, r: 48, label: 'Pufferfish lantern!', note: 'Smiling puffer on lantern string' },
      { id: 'n2', x: 300, y: 102, r: 54, label: 'Ramen bubble bath!', note: 'Octopus bathing in ramen sign' },
      { id: 'n3', x: 524, y: 146, r: 52, label: 'Super Banana!', note: 'Caped banana replaced koi sock' },
      { id: 'n4', x: 114, y: 298, r: 50, label: 'DJ Lucky Cat!', note: 'Gold headphones & turntable' },
      { id: 'n5', x: 294, y: 296, r: 50, label: 'Steamer ducklings!', note: 'Yellow ducklings in bao basket' },
      { id: 'n6', x: 428, y: 266, r: 48, label: 'Lollipop bouquet!', note: 'Giant lollipops in chopstick jar' },
      { id: 'n7', x: 116, y: 524, r: 54, label: 'Yellow submarine!', note: 'Mini sub in goldfish scoop tub' },
      { id: 'n8', x: 478, y: 492, r: 54, label: 'Aviator Shiba!', note: 'Goggled dog driving the scooter' },
    ],
  },
];
