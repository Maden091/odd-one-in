/**
 * Procedural editorial-illustration renderer for Odd One In.
 * Logical canvas space: 600 x 560.
 * Every drawing routine is 100% deterministic so Original and Odd panels align sub-pixel tight.
 */

export const CANVAS_W = 600;
export const CANVAS_H = 560;

const INK = "#1C1917";

/* ---------- Shared Drawing Primitives ---------- */

function inkStyle(ctx, lw = 2.6) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
}

function roundRect(ctx, x, y, w, h, r = 8) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function fillStrokeRect(ctx, x, y, w, h, fill, r = 0, lw = 2.5) {
  if (r > 0) {
    roundRect(ctx, x, y, w, h, r);
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lw > 0) {
    inkStyle(ctx, lw);
    ctx.stroke();
  }
}

function fillStrokeEllipse(ctx, cx, cy, rx, ry, fill, lw = 2.5, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lw > 0) {
    inkStyle(ctx, lw);
    ctx.stroke();
  }
}

function groundShadow(ctx, cx, cy, rx, ry, alpha = 0.16) {
  ctx.save();
  ctx.fillStyle = `rgba(28, 25, 23, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawEye(ctx, x, y, r = 4.2, pupilDx = 0.8, pupilDy = 0) {
  fillStrokeEllipse(ctx, x, y, r, r, "#FFFFFF", 1.8);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + pupilDx, y + pupilDy, r * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(x + pupilDx - 0.9, y + pupilDy - 0.9, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawStarSparkle(ctx, cx, cy, size, fill = "#FFF7CC") {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? size : size * 0.34;
    const px = cx + Math.cos(a) * rad;
    const py = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  inkStyle(ctx, 1.4);
  ctx.stroke();
  ctx.restore();
}

/* ==========================================================================
   SCENE 1 — TROPICAL KITCHEN
   ========================================================================== */

function drawKitchenBase(ctx, isOdd) {
  // Warm cream plaster upper wall
  ctx.fillStyle = "#FAF2DF";
  ctx.fillRect(0, 0, CANVAS_W, 360);

  // Subtle tile backsplash behind counter
  ctx.save();
  ctx.fillStyle = "#F4E9CE";
  ctx.fillRect(0, 240, CANVAS_W, 120);
  ctx.strokeStyle = "rgba(28, 25, 23, 0.11)";
  ctx.lineWidth = 1.2;
  for (let y = 240; y <= 360; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  for (let row = 0; row < 5; row++) {
    const offset = row % 2 === 0 ? 0 : 24;
    for (let x = offset; x <= CANVAS_W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 240 + row * 24);
      ctx.lineTo(x, 240 + (row + 1) * 24);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Warm terracotta tiled floor
  ctx.fillStyle = "#D87C56";
  ctx.fillRect(0, 420, CANVAS_W, 140);
  ctx.save();
  ctx.strokeStyle = "rgba(28, 25, 23, 0.16)";
  ctx.lineWidth = 1.5;
  for (let y = 455; y < 560; y += 35) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  for (let x = -40; x <= CANVAS_W + 40; x += 68) {
    ctx.beginPath();
    ctx.moveTo(x, 420);
    ctx.lineTo(x - 28, 560);
    ctx.stroke();
  }
  ctx.restore();

  // Wide sunlit kitchen window (center)
  fillStrokeRect(ctx, 210, 122, 180, 134, "#79C7E7", 6, 3);
  // Sky band & distant hill
  ctx.save();
  roundRect(ctx, 212, 124, 176, 130, 4);
  ctx.clip();
  ctx.fillStyle = "#A4DDF3";
  ctx.fillRect(212, 188, 176, 68);
  ctx.fillStyle = "#62A86E";
  ctx.beginPath();
  ctx.ellipse(300, 266, 120, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Diff #3: Palm & Sun vs Nosy Giraffe in Window
  if (!isOdd) {
    // Sunny sky + palm fronds
    fillStrokeEllipse(ctx, 344, 158, 18, 18, "#FFD147", 2.2);
    // Palm trunk & leaves on left
    ctx.fillStyle = "#9C6940";
    ctx.beginPath();
    ctx.moveTo(222, 256);
    ctx.quadraticCurveTo(234, 206, 254, 182);
    ctx.lineTo(266, 187);
    ctx.quadraticCurveTo(248, 212, 238, 256);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.stroke();
    const fronds = [
      [258, 184, 218, 166],
      [258, 184, 232, 146],
      [258, 184, 276, 146],
      [258, 184, 304, 166],
      [258, 184, 294, 198],
    ];
    fronds.forEach(([x1, y1, x2, y2]) => {
      ctx.fillStyle = "#3E9C5C";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 16, x2, y2);
      ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 4, x1, y1);
      ctx.fill();
      inkStyle(ctx, 2);
      ctx.stroke();
    });
  } else {
    // Giant Nosy Giraffe leaning straight across the window!
    ctx.fillStyle = "#F4B83D";
    ctx.beginPath();
    ctx.moveTo(224, 260);
    ctx.lineTo(262, 188);
    ctx.lineTo(298, 196);
    ctx.lineTo(266, 260);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Giraffe spots
    ctx.fillStyle = "#9A5524";
    [
      [252, 240, 9, 7],
      [268, 216, 8, 6],
      [278, 236, 7, 6],
    ].forEach(([sx, sy, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
    // Ears & Ossicones
    fillStrokeEllipse(ctx, 266, 168, 12, 6, "#F4B83D", 2.2, -0.5);
    fillStrokeEllipse(ctx, 314, 166, 12, 6, "#F4B83D", 2.2, 0.45);
    inkStyle(ctx, 3.2);
    ctx.beginPath();
    ctx.moveTo(282, 164);
    ctx.lineTo(278, 142);
    ctx.moveTo(300, 164);
    ctx.lineTo(304, 142);
    ctx.stroke();
    fillStrokeEllipse(ctx, 278, 140, 5.5, 5.5, "#8E4B20", 2);
    fillStrokeEllipse(ctx, 304, 140, 5.5, 5.5, "#8E4B20", 2);
    // Giraffe head & snout
    fillStrokeEllipse(ctx, 294, 186, 28, 24, "#F4B83D", 2.6);
    fillStrokeEllipse(ctx, 316, 198, 24, 16, "#FCE2A8", 2.5);
    // Nostrils & goofy grin
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(312, 194, 2.3, 0, Math.PI * 2);
    ctx.arc(324, 194, 2.3, 0, Math.PI * 2);
    ctx.fill();
    // Chewing a green leaf!
    ctx.fillStyle = "#48A856";
    ctx.beginPath();
    ctx.ellipse(344, 206, 14, 7, 0.25, 0, Math.PI * 2);
    ctx.fill();
    inkStyle(ctx, 2);
    ctx.stroke();
    // Big googly eyes
    drawEye(ctx, 284, 179, 6.2, 1.5, 0.5);
    drawEye(ctx, 302, 179, 6.2, 1.5, 0.5);
  }
  ctx.restore();

  // Window mullions & sill
  inkStyle(ctx, 2.6);
  ctx.strokeRect(210, 122, 180, 134);
  ctx.beginPath();
  ctx.moveTo(300, 122);
  ctx.lineTo(300, 256);
  ctx.stroke();
  fillStrokeRect(ctx, 200, 252, 200, 12, "#FAF6ED", 4, 2.6);

  // Upper right wooden spice shelf (identical in both)
  fillStrokeRect(ctx, 434, 144, 134, 12, "#C98D4F", 3, 2.4);
  // Three neat spice jars
  fillStrokeRect(ctx, 448, 114, 24, 30, "#E7A440", 5, 2.2);
  fillStrokeRect(ctx, 452, 108, 16, 7, "#FAF6ED", 2, 2);
  fillStrokeRect(ctx, 484, 118, 24, 26, "#4D9E83", 5, 2.2);
  fillStrokeRect(ctx, 488, 112, 16, 7, "#FAF6ED", 2, 2);
  fillStrokeRect(ctx, 520, 110, 26, 34, "#D96652", 5, 2.2);
  fillStrokeRect(ctx, 524, 104, 18, 7, "#FAF6ED", 2, 2);

  // Lower Kitchen Cabinetry (left + center) & Retro Stove (right)
  fillStrokeRect(ctx, 18, 356, 376, 86, "#3E9B8C", 4, 2.8);
  // Cabinet door panels & brass knobs
  fillStrokeRect(ctx, 32, 372, 82, 58, "#35897B", 4, 2);
  fillStrokeRect(ctx, 126, 372, 82, 58, "#35897B", 4, 2);
  fillStrokeRect(ctx, 336, 372, 46, 58, "#35897B", 4, 2);
  fillStrokeEllipse(ctx, 102, 398, 4.5, 4.5, "#F2C14E", 1.8);
  fillStrokeEllipse(ctx, 138, 398, 4.5, 4.5, "#F2C14E", 1.8);
  fillStrokeEllipse(ctx, 348, 398, 4.5, 4.5, "#F2C14E", 1.8);

  // White farmhouse apron sink basin
  fillStrokeRect(ctx, 224, 356, 102, 50, "#FAF8F2", 6, 2.6);
  // Chrome faucet neck
  ctx.save();
  inkStyle(ctx, 6);
  ctx.strokeStyle = "#C8D3D8";
  ctx.beginPath();
  ctx.moveTo(275, 346);
  ctx.lineTo(275, 314);
  ctx.arc(285, 314, 10, Math.PI, 0, false);
  ctx.stroke();
  inkStyle(ctx, 2.2);
  ctx.beginPath();
  ctx.moveTo(272, 346);
  ctx.lineTo(272, 314);
  ctx.arc(285, 314, 13, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();

  // Butcher-block countertop
  fillStrokeRect(ctx, 12, 344, 214, 16, "#CD8E4F", 4, 2.6);
  fillStrokeRect(ctx, 326, 344, 72, 16, "#CD8E4F", 4, 2.6);

  // Retro Cream Stove on Right
  fillStrokeRect(ctx, 398, 346, 184, 96, "#F7EFE0", 5, 2.8);
  // Control knobs
  for (let i = 0; i < 4; i++) {
    fillStrokeEllipse(ctx, 424 + i * 26, 362, 6, 6, "#E3472B", 2);
  }
  // Oven window
  fillStrokeRect(ctx, 420, 380, 140, 48, "#3B3734", 6, 2.4);
  fillStrokeRect(ctx, 444, 374, 92, 6, "#D8CFC0", 3, 2);
  // Stove burner grates
  fillStrokeRect(ctx, 412, 340, 156, 7, "#3B3734", 3, 2);

  // Braided oval kitchen rug (bottom left)
  fillStrokeEllipse(ctx, 162, 508, 126, 38, "#E8BA55", 2.6);
  fillStrokeEllipse(ctx, 162, 508, 102, 28, "#D46446", 2);
  fillStrokeEllipse(ctx, 162, 508, 72, 18, "#FAF2DF", 2);

  /* ---- DIFF #2: Ceiling Pendant Lamp vs Disco Ball (300, 74) ---- */
  inkStyle(ctx, 2.6);
  ctx.beginPath();
  ctx.moveTo(300, 0);
  ctx.lineTo(300, 46);
  ctx.stroke();
  if (!isOdd) {
    // Warm woven rattan dome lamp
    ctx.fillStyle = "#D48844";
    ctx.beginPath();
    ctx.arc(300, 82, 36, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Woven ribs
    inkStyle(ctx, 1.8);
    ctx.beginPath();
    ctx.moveTo(282, 51);
    ctx.lineTo(276, 82);
    ctx.moveTo(300, 46);
    ctx.lineTo(300, 82);
    ctx.moveTo(318, 51);
    ctx.lineTo(324, 82);
    ctx.stroke();
    // Warm glowing bulb underside
    fillStrokeEllipse(ctx, 300, 83, 14, 7, "#FFF3B0", 2.2);
  } else {
    // Silver Mirror Disco Ball + colorful sparkle rays!
    fillStrokeEllipse(ctx, 300, 78, 32, 32, "#D5DFE8", 2.6);
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 78, 30.5, 0, Math.PI * 2);
    ctx.clip();
    // Mirror facet grid
    const facetCols = ["#FFFFFF", "#9EDCF5", "#F7A8D4", "#DCE7F0", "#FFE787"];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        ctx.fillStyle = facetCols[(row * 3 + col * 2) % facetCols.length];
        ctx.fillRect(268 + col * 11, 46 + row * 11, 10, 10);
      }
    }
    ctx.strokeStyle = "rgba(28, 25, 23, 0.35)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(268 + i * 11, 46);
      ctx.lineTo(268 + i * 11, 112);
      ctx.moveTo(268, 46 + i * 11);
      ctx.lineTo(334, 46 + i * 11);
      ctx.stroke();
    }
    ctx.restore();
    fillStrokeEllipse(ctx, 300, 78, 32, 32, null, 2.6);
    drawStarSparkle(ctx, 256, 62, 11, "#FFF176");
    drawStarSparkle(ctx, 344, 68, 12, "#80DEEA");
    drawStarSparkle(ctx, 336, 104, 9, "#FF80AB");
    drawStarSparkle(ctx, 266, 102, 8, "#FFFFFF");
  }

  /* ---- DIFF #6: Mint Wall Clock vs Pepperoni Pizza Clock (108, 134) ---- */
  if (!isOdd) {
    fillStrokeEllipse(ctx, 108, 134, 38, 38, "#3E9B8C", 2.8);
    fillStrokeEllipse(ctx, 108, 134, 30, 30, "#FAF7EF", 2.2);
    // Hour ticks
    inkStyle(ctx, 2.2);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(108 + Math.cos(a) * 23, 134 + Math.sin(a) * 23);
      ctx.lineTo(108 + Math.cos(a) * 27, 134 + Math.sin(a) * 27);
      ctx.stroke();
    }
    // Clock hands (10:10)
    inkStyle(ctx, 3);
    ctx.beginPath();
    ctx.moveTo(108, 134);
    ctx.lineTo(94, 122);
    ctx.moveTo(108, 134);
    ctx.lineTo(124, 122);
    ctx.stroke();
    fillStrokeEllipse(ctx, 108, 134, 4, 4, "#E3472B", 1.8);
  } else {
    // Whole Cheesy Pepperoni Pizza nailed on the wall!
    fillStrokeEllipse(ctx, 108, 134, 40, 40, "#D68A3E", 2.8);
    fillStrokeEllipse(ctx, 108, 134, 32, 32, "#F9CB48", 2.2);
    // Dripping cheese goo at bottom
    ctx.fillStyle = "#F9CB48";
    ctx.beginPath();
    ctx.moveTo(96, 168);
    ctx.quadraticCurveTo(100, 186, 106, 174);
    ctx.quadraticCurveTo(112, 190, 118, 170);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.stroke();
    // Slice lines
    ctx.strokeStyle = "rgba(180, 95, 25, 0.45)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(108 - Math.cos(a) * 32, 134 - Math.sin(a) * 32);
      ctx.lineTo(108 + Math.cos(a) * 32, 134 + Math.sin(a) * 32);
      ctx.stroke();
    }
    // Pepperoni discs
    [
      [94, 120],
      [120, 118],
      [124, 142],
      [94, 146],
      [108, 133],
      [108, 112],
      [109, 154],
    ].forEach(([px, py]) => {
      fillStrokeEllipse(ctx, px, py, 6.2, 6.2, "#C93322", 1.8);
    });
    // Green basil flecks
    fillStrokeEllipse(ctx, 88, 133, 4.5, 2.5, "#3E9C5C", 1.4, 0.5);
    fillStrokeEllipse(ctx, 126, 131, 4.5, 2.5, "#3E9C5C", 1.4, -0.4);
  }

  /* ---- DIFF #1: Pineapple vs Emperor Penguin on Counter (112, 306) ---- */
  // Shared cutting board
  fillStrokeRect(ctx, 56, 336, 112, 10, "#E6BE86", 4, 2.4);
  if (!isOdd) {
    // Lush Golden Pineapple
    // Leafy green crown
    const leaves = [
      [112, 272, 82, 232],
      [112, 272, 96, 218],
      [112, 272, 112, 212],
      [112, 272, 128, 218],
      [112, 272, 142, 232],
    ];
    leaves.forEach(([x1, y1, x2, y2]) => {
      ctx.fillStyle = "#3F9E52";
      ctx.beginPath();
      ctx.moveTo(x1 - 7, y1);
      ctx.quadraticCurveTo(x2, y2, x1 + 7, y1);
      ctx.closePath();
      ctx.fill();
      inkStyle(ctx, 2.3);
      ctx.stroke();
    });
    // Pineapple body
    fillStrokeEllipse(ctx, 112, 304, 30, 38, "#F2B632", 2.8);
    // Criss-cross diamond texture
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(112, 304, 28.5, 36.5, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = "#B87314";
    ctx.lineWidth = 2;
    for (let d = -50; d <= 50; d += 14) {
      ctx.beginPath();
      ctx.moveTo(112 + d - 40, 264);
      ctx.lineTo(112 + d + 40, 344);
      ctx.moveTo(112 + d + 40, 264);
      ctx.lineTo(112 + d - 40, 344);
      ctx.stroke();
    }
    ctx.restore();
    fillStrokeEllipse(ctx, 112, 304, 30, 38, null, 2.8);
  } else {
    // Plump Emperor Penguin in a crisp Red Bow Tie!
    // Orange webbed feet
    fillStrokeEllipse(ctx, 96, 336, 13, 6, "#F08C2E", 2.3);
    fillStrokeEllipse(ctx, 128, 336, 13, 6, "#F08C2E", 2.3);
    // Flippers
    fillStrokeEllipse(ctx, 76, 300, 10, 24, "#232933", 2.6, 0.35);
    fillStrokeEllipse(ctx, 148, 300, 10, 24, "#232933", 2.6, -0.35);
    // Black tuxedo torso
    fillStrokeEllipse(ctx, 112, 298, 34, 41, "#232933", 2.8);
    // White belly
    fillStrokeEllipse(ctx, 112, 304, 23, 31, "#FAF8F2", 2.2);
    // Head
    fillStrokeEllipse(ctx, 112, 250, 24, 22, "#232933", 2.8);
    // Golden ear patches
    fillStrokeEllipse(ctx, 96, 254, 7, 10, "#F7C548", 0);
    fillStrokeEllipse(ctx, 128, 254, 7, 10, "#F7C548", 0);
    // Eyes
    drawEye(ctx, 103, 246, 5, 0.8, 0);
    drawEye(ctx, 121, 246, 5, -0.8, 0);
    // Orange beak
    ctx.fillStyle = "#F08C2E";
    ctx.beginPath();
    ctx.moveTo(104, 254);
    ctx.lineTo(120, 254);
    ctx.lineTo(112, 266);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.stroke();
    // Dapper red bow tie
    ctx.fillStyle = "#E3472B";
    ctx.beginPath();
    ctx.moveTo(112, 276);
    ctx.lineTo(97, 269);
    ctx.lineTo(97, 283);
    ctx.closePath();
    ctx.moveTo(112, 276);
    ctx.lineTo(127, 269);
    ctx.lineTo(127, 283);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2);
    ctx.stroke();
    fillStrokeEllipse(ctx, 112, 276, 4.5, 4.5, "#E3472B", 2);
  }

  /* ---- DIFF #5: Soapy Bubbles vs Shark Fin in Sink (286, 344) ---- */
  if (!isOdd) {
    // Cheerful foam bubbles + yellow sponge
    fillStrokeEllipse(ctx, 250, 344, 15, 13, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 270, 336, 19, 17, "#F0F9FF", 2.2);
    fillStrokeEllipse(ctx, 294, 340, 17, 15, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 282, 322, 11, 10, "#E3F5FF", 2);
    fillStrokeRect(ctx, 298, 341, 24, 13, "#F5D042", 3, 2.2);
  } else {
    // Tall Grey Shark Fin slicing through blue waves!
    ctx.fillStyle = "#4A90B8";
    ctx.beginPath();
    ctx.moveTo(232, 355);
    ctx.quadraticCurveTo(250, 342, 266, 353);
    ctx.quadraticCurveTo(286, 340, 304, 353);
    ctx.quadraticCurveTo(314, 346, 322, 355);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.stroke();
    // Shark dorsal fin
    ctx.fillStyle = "#6B7C8C";
    ctx.beginPath();
    ctx.moveTo(260, 352);
    ctx.quadraticCurveTo(268, 306, 302, 298);
    ctx.quadraticCurveTo(292, 326, 304, 352);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.8);
    ctx.stroke();
    // Dramatic white splash droplets
    fillStrokeEllipse(ctx, 250, 332, 5, 4, "#FFFFFF", 1.8);
    fillStrokeEllipse(ctx, 314, 328, 5, 4, "#FFFFFF", 1.8);
  }

  /* ---- DIFF #4: Steaming Soup Pot vs Octopus in Soup Pot (482, 290) ---- */
  if (!isOdd) {
    // Gentle white steam curls
    inkStyle(ctx, 3.2);
    ctx.strokeStyle = "#FFFFFF";
    [462, 484, 506].forEach((sx, idx) => {
      ctx.beginPath();
      ctx.moveTo(sx, 288);
      ctx.bezierCurveTo(sx - 10, 266, sx + 12, 250, sx - 2, 228 + idx * 5);
      ctx.stroke();
    });
    // Wooden ladle handle sticking out
    ctx.save();
    ctx.translate(514, 286);
    ctx.rotate(0.45);
    fillStrokeRect(ctx, -4, -36, 9, 44, "#C78B48", 4, 2.2);
    ctx.restore();
  } else {
    // Giant Magenta-Purple Octopus erupting from the soup pot!
    const tentaclePts = [
      [446, 304, 412, 282, 418, 254],
      [454, 296, 428, 256, 444, 236],
      [512, 296, 548, 276, 540, 246],
      [518, 306, 558, 304, 552, 280],
    ];
    tentaclePts.forEach(([x1, y1, cx1, cy1, x2, y2]) => {
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 15;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx1, cy1, x2, y2);
      ctx.stroke();

      ctx.strokeStyle = "#B8479E";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx1, cy1, x2, y2);
      ctx.stroke();
      ctx.restore();
    });
    // Wooden ladle held aloft by right tentacle!
    ctx.save();
    ctx.translate(544, 244);
    ctx.rotate(0.32);
    fillStrokeRect(ctx, -4, -34, 8, 44, "#C78B48", 3, 2.2);
    fillStrokeEllipse(ctx, 0, -34, 11, 7, "#C78B48", 2.2);
    ctx.restore();
    // Big round octopus dome head
    fillStrokeEllipse(ctx, 484, 266, 34, 30, "#B8479E", 2.8);
    // Cute purple head spots
    fillStrokeEllipse(ctx, 468, 252, 6, 4, "#DF7FC7", 0);
    fillStrokeEllipse(ctx, 500, 250, 5, 4, "#DF7FC7", 0);
    // Expressive eyes + grin
    drawEye(ctx, 472, 268, 6.2, 0.5, 0);
    drawEye(ctx, 496, 268, 6.2, -0.5, 0);
    inkStyle(ctx, 2.4);
    ctx.beginPath();
    ctx.arc(484, 276, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // Shared Cherry-Red Enamel Soup Pot
  fillStrokeRect(ctx, 434, 296, 100, 46, "#D94336", 10, 2.8);
  fillStrokeRect(ctx, 428, 290, 112, 11, "#E85C4E", 4, 2.6);
  // Pot side handles
  inkStyle(ctx, 4.5);
  ctx.beginPath();
  ctx.arc(432, 314, 9, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(536, 314, 9, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();

  /* ---- DIFF #7: Sleeping Ginger Cat vs Chef T-Rex on Rug (150, 488) ---- */
  groundShadow(ctx, 152, 514, 46, 11, 0.18);
  if (!isOdd) {
    // Cozy sleeping ginger cat curled on the rug
    // Curled tail
    ctx.strokeStyle = INK;
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(178, 498, 20, -0.4, 1.4);
    ctx.stroke();
    ctx.strokeStyle = "#E8873A";
    ctx.lineWidth = 8.5;
    ctx.stroke();
    // Cat body
    fillStrokeEllipse(ctx, 152, 498, 36, 22, "#E8873A", 2.6);
    // Stripes
    inkStyle(ctx, 2.4);
    ctx.strokeStyle = "#B35518";
    [140, 154, 168].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, 478);
      ctx.lineTo(sx - 4, 490);
      ctx.stroke();
    });
    // Ears + Head
    ctx.fillStyle = "#E8873A";
    ctx.beginPath();
    ctx.moveTo(106, 486);
    ctx.lineTo(102, 464);
    ctx.lineTo(120, 476);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(128, 476);
    ctx.lineTo(140, 464);
    ctx.lineTo(142, 486);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    fillStrokeEllipse(ctx, 122, 492, 21, 18, "#E8873A", 2.6);
    // Closed sleepy eyes + tiny pink nose
    inkStyle(ctx, 2.2);
    ctx.beginPath();
    ctx.arc(114, 492, 4.5, 0.1, Math.PI - 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(129, 492, 4.5, 0.1, Math.PI - 0.1);
    ctx.stroke();
    fillStrokeEllipse(ctx, 121, 497, 3.2, 2.2, "#F28B82", 1.5);
  } else {
    // Cheerful Green Baby T-Rex wearing a tall White Chef's Hat!
    // Tail
    ctx.fillStyle = "#5BA64B";
    ctx.beginPath();
    ctx.moveTo(176, 494);
    ctx.quadraticCurveTo(212, 494, 216, 474);
    ctx.quadraticCurveTo(198, 514, 168, 512);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Body + yellow belly
    fillStrokeEllipse(ctx, 152, 490, 28, 30, "#5BA64B", 2.8);
    fillStrokeEllipse(ctx, 144, 494, 15, 21, "#D8E88E", 2);
    // Feet
    fillStrokeEllipse(ctx, 136, 516, 14, 7, "#5BA64B", 2.4);
    fillStrokeEllipse(ctx, 164, 516, 14, 7, "#5BA64B", 2.4);
    // Big blocky T-Rex head
    fillStrokeRect(ctx, 110, 444, 54, 34, "#5BA64B", 12, 2.8);
    // Grinning teeth
    ctx.fillStyle = "#FFFFFF";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(116 + i * 8, 469);
      ctx.lineTo(120 + i * 8, 476);
      ctx.lineTo(124 + i * 8, 469);
      ctx.closePath();
      ctx.fill();
    }
    inkStyle(ctx, 2.2);
    ctx.beginPath();
    ctx.moveTo(112, 469);
    ctx.lineTo(148, 469);
    ctx.stroke();
    drawEye(ctx, 134, 456, 5.5, -1, 0);
    // Tall puffy White Chef's Hat!
    fillStrokeRect(ctx, 128, 434, 26, 12, "#FFFFFF", 3, 2.4);
    fillStrokeEllipse(ctx, 132, 426, 12, 11, "#FFFFFF", 2.4);
    fillStrokeEllipse(ctx, 148, 426, 12, 11, "#FFFFFF", 2.4);
    fillStrokeEllipse(ctx, 140, 420, 13, 11, "#FFFFFF", 2.4);
    // Tiny arms holding a silver fork!
    inkStyle(ctx, 3);
    ctx.beginPath();
    ctx.moveTo(128, 488);
    ctx.lineTo(110, 484);
    ctx.stroke();
    ctx.strokeStyle = "#8B959E";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(110, 496);
    ctx.lineTo(110, 468);
    ctx.moveTo(105, 474);
    ctx.lineTo(105, 464);
    ctx.moveTo(110, 474);
    ctx.lineTo(110, 464);
    ctx.moveTo(115, 474);
    ctx.lineTo(115, 464);
    ctx.stroke();
  }

  /* ---- DIFF #8: Wooden Step Stool vs Oversized Sunglasses Rubber Duck (476, 470) ---- */
  groundShadow(ctx, 478, 514, 46, 11, 0.2);
  if (!isOdd) {
    // Neat Wooden Kitchen Step Stool with folded teal towel
    fillStrokeRect(ctx, 444, 464, 12, 50, "#B8773B", 3, 2.5);
    fillStrokeRect(ctx, 502, 464, 12, 50, "#B8773B", 3, 2.5);
    fillStrokeRect(ctx, 446, 492, 66, 10, "#A6672E", 2, 2.2);
    fillStrokeRect(ctx, 434, 452, 90, 15, "#D19152", 5, 2.6);
    // Folded kitchen towel on top
    fillStrokeRect(ctx, 452, 439, 54, 14, "#FAF6ED", 4, 2.2);
    ctx.fillStyle = "#3E9B8C";
    ctx.fillRect(462, 440, 8, 12);
    ctx.fillRect(488, 440, 8, 12);
  } else {
    // Giant Bright Yellow Rubber Duck wearing dark sunglasses!
    // Duck body
    fillStrokeEllipse(ctx, 482, 486, 44, 30, "#FFD426", 2.8);
    // Tail tuft
    ctx.fillStyle = "#FFD426";
    ctx.beginPath();
    ctx.moveTo(516, 474);
    ctx.lineTo(536, 458);
    ctx.lineTo(526, 488);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Wing arc
    ctx.beginPath();
    ctx.arc(488, 486, 20, 0.2, Math.PI - 0.1);
    ctx.stroke();
    // Duck head
    fillStrokeEllipse(ctx, 458, 446, 26, 24, "#FFD426", 2.8);
    // Orange bill
    fillStrokeEllipse(ctx, 430, 452, 16, 9, "#F27B29", 2.5);
    // Cool black sunglasses!
    fillStrokeRect(ctx, 434, 436, 18, 12, "#1C1917", 3, 2);
    fillStrokeRect(ctx, 456, 436, 18, 12, "#1C1917", 3, 2);
    inkStyle(ctx, 2.6);
    ctx.beginPath();
    ctx.moveTo(452, 441);
    ctx.lineTo(456, 441);
    ctx.moveTo(474, 441);
    ctx.lineTo(484, 442);
    ctx.stroke();
    // Lens glint
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(438, 444);
    ctx.lineTo(444, 438);
    ctx.moveTo(460, 444);
    ctx.lineTo(466, 438);
    ctx.stroke();
  }
}

/* ==========================================================================
   SCENE 2 — QUIET LIBRARY
   ========================================================================== */

function drawLibraryBase(ctx, isOdd) {
  // Ivory plaster wall
  ctx.fillStyle = "#F4EBDC";
  ctx.fillRect(0, 0, CANVAS_W, 430);

  // Decorative recessed center arch
  ctx.fillStyle = "#E8DEC9";
  ctx.beginPath();
  ctx.moveTo(212, 430);
  ctx.lineTo(212, 130);
  ctx.arc(300, 130, 88, Math.PI, 0, false);
  ctx.lineTo(388, 430);
  ctx.closePath();
  ctx.fill();
  inkStyle(ctx, 2.4);
  ctx.stroke();

  // Warm walnut floorboards + Forest-green library rug
  ctx.fillStyle = "#8C5A38";
  ctx.fillRect(0, 424, CANVAS_W, 136);
  // Green carpet
  fillStrokeRect(ctx, 46, 442, 508, 102, "#2D6B55", 10, 2.6);
  fillStrokeRect(ctx, 60, 454, 480, 78, "#357B63", 6, 1.8);

  // Left & Right Walnut Bookcases
  fillStrokeRect(ctx, 18, 52, 174, 374, "#6D442B", 4, 2.8);
  fillStrokeRect(ctx, 408, 52, 174, 374, "#6D442B", 4, 2.8);

  // Shelves interior
  [66, 198, 286].forEach((sy, idx) => {
    const h = idx === 0 ? 118 : 76;
    fillStrokeRect(ctx, 30, sy, 150, h, "#4E2F1D", 2, 2);
    fillStrokeRect(ctx, 420, sy, 150, h, "#4E2F1D", 2, 2);
  });

  // Lower shelf books (shared on both sides)
  const bookColors = ["#C94C38", "#3E7D6E", "#E0A43E", "#46688A", "#9E4663", "#6B8B4D"];
  function drawBookRow(startX, y, height, count, seed) {
    let bx = startX;
    for (let i = 0; i < count; i++) {
      const bw = 15 + ((i * 7 + seed) % 9);
      const bh = height - ((i * 5 + seed) % 14);
      if (bx + bw > startX + 144) break;
      fillStrokeRect(ctx, bx, y + (height - bh), bw, bh, bookColors[(i + seed) % bookColors.length], 2, 2);
      bx += bw + 1;
    }
  }
  drawBookRow(34, 206, 66, 8, 1);
  drawBookRow(34, 294, 66, 8, 4);
  drawBookRow(424, 206, 66, 7, 2);
  drawBookRow(424, 294, 66, 7, 5);

  /* ---- DIFF #1: Encyclopedias vs Retro Space Rocket on Left Top Shelf (106, 152) ---- */
  if (!isOdd) {
    drawBookRow(34, 88, 94, 8, 0);
  } else {
    // Bookends of books on far sides, leaving big center bay for Rocket!
    fillStrokeRect(ctx, 34, 108, 20, 74, "#46688A", 2, 2);
    fillStrokeRect(ctx, 154, 106, 20, 76, "#3E7D6E", 2, 2);
    // Exhaust puff
    fillStrokeEllipse(ctx, 96, 178, 14, 7, "#E8E2D5", 2);
    fillStrokeEllipse(ctx, 116, 178, 14, 7, "#E8E2D5", 2);
    // Red rocket fins
    ctx.fillStyle = "#E3472B";
    ctx.beginPath();
    ctx.moveTo(86, 146);
    ctx.lineTo(66, 174);
    ctx.lineTo(88, 168);
    ctx.closePath();
    ctx.moveTo(126, 146);
    ctx.lineTo(146, 174);
    ctx.lineTo(124, 168);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    // White rocket fuselage
    ctx.fillStyle = "#FAF8F2";
    ctx.beginPath();
    ctx.moveTo(106, 76);
    ctx.quadraticCurveTo(132, 108, 126, 166);
    ctx.lineTo(86, 166);
    ctx.quadraticCurveTo(80, 108, 106, 76);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Red nose cone
    ctx.fillStyle = "#E3472B";
    ctx.beginPath();
    ctx.moveTo(106, 76);
    ctx.quadraticCurveTo(118, 90, 121, 104);
    ctx.lineTo(91, 104);
    ctx.quadraticCurveTo(94, 90, 106, 76);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    // Blue porthole window
    fillStrokeEllipse(ctx, 106, 128, 12, 12, "#6AC4E8", 2.4);
    fillStrokeEllipse(ctx, 102, 124, 3.5, 3.5, "#FFFFFF", 0);
  }

  /* ---- DIFF #6: Antique World Globe vs Giant Salted Pretzel (476, 148) ---- */
  // Shared brass cradle base
  fillStrokeRect(ctx, 456, 172, 46, 10, "#D9A844", 3, 2.2);
  fillStrokeRect(ctx, 474, 160, 10, 14, "#D9A844", 2, 2.2);
  if (!isOdd) {
    // Antique Blue & Ochre World Globe
    fillStrokeEllipse(ctx, 479, 126, 33, 33, "#58A6C7", 2.6);
    // Continents
    ctx.fillStyle = "#D4B16A";
    ctx.beginPath();
    ctx.ellipse(468, 118, 12, 15, 0.3, 0, Math.PI * 2);
    ctx.ellipse(494, 134, 10, 12, -0.2, 0, Math.PI * 2);
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.beginPath();
    ctx.arc(479, 126, 37, -Math.PI * 0.65, Math.PI * 0.55);
    ctx.stroke();
  } else {
    // Giant Glossy Bavarian Pretzel mounted on the brass cradle!
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const drawPretzelPath = () => {
      ctx.beginPath();
      ctx.moveTo(462, 158);
      ctx.bezierCurveTo(432, 142, 434, 92, 479, 94);
      ctx.bezierCurveTo(524, 92, 526, 142, 496, 158);
      ctx.moveTo(454, 114);
      ctx.quadraticCurveTo(479, 132, 504, 152);
      ctx.moveTo(504, 114);
      ctx.quadraticCurveTo(479, 132, 454, 152);
    };
    ctx.strokeStyle = INK;
    ctx.lineWidth = 19;
    drawPretzelPath();
    ctx.stroke();
    ctx.strokeStyle = "#C9752B";
    ctx.lineWidth = 13;
    drawPretzelPath();
    ctx.stroke();
    ctx.restore();
    // White coarse salt crystals
    [
      [452, 104],
      [479, 94],
      [506, 106],
      [448, 134],
      [510, 134],
      [479, 130],
    ].forEach(([sx, sy]) => {
      fillStrokeRect(ctx, sx - 2.5, sy - 2.5, 5, 5, "#FFFFFF", 1, 1.2);
    });
  }

  /* ---- DIFF #2: Classical Marble Bust vs Newspaper-Reading Owl (300, 114) ---- */
  // Pedestal shelf in the center arch
  fillStrokeRect(ctx, 250, 152, 100, 12, "#6D442B", 3, 2.5);
  if (!isOdd) {
    // Classical Marble Bust Statue
    fillStrokeRect(ctx, 282, 140, 36, 12, "#E5E1D8", 3, 2.2);
    ctx.fillStyle = "#F5F2EB";
    ctx.beginPath();
    ctx.moveTo(270, 140);
    ctx.quadraticCurveTo(272, 118, 290, 114);
    ctx.lineTo(310, 114);
    ctx.quadraticCurveTo(328, 118, 330, 140);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    // Marble head + curls
    fillStrokeEllipse(ctx, 300, 96, 18, 22, "#F5F2EB", 2.5);
    fillStrokeEllipse(ctx, 286, 82, 7, 7, "#E8E4DA", 2);
    fillStrokeEllipse(ctx, 300, 76, 8, 7, "#E8E4DA", 2);
    fillStrokeEllipse(ctx, 314, 82, 7, 7, "#E8E4DA", 2);
  } else {
    // Wide-Eyed Barn Owl wearing specs reading an open newspaper!
    fillStrokeEllipse(ctx, 300, 124, 24, 28, "#B68452", 2.6);
    fillStrokeEllipse(ctx, 300, 128, 16, 20, "#F2E2C4", 2);
    // Ear tufts
    ctx.fillStyle = "#8C5D34";
    ctx.beginPath();
    ctx.moveTo(278, 92);
    ctx.lineTo(272, 74);
    ctx.lineTo(290, 84);
    ctx.closePath();
    ctx.moveTo(322, 92);
    ctx.lineTo(328, 74);
    ctx.lineTo(310, 84);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    // Owl head
    fillStrokeEllipse(ctx, 300, 96, 22, 19, "#B68452", 2.6);
    drawEye(ctx, 291, 94, 6.2, 0, 1);
    drawEye(ctx, 309, 94, 6.2, 0, 1);
    // Reading glasses rims
    inkStyle(ctx, 1.8);
    ctx.beginPath();
    ctx.arc(291, 94, 8.5, 0, Math.PI * 2);
    ctx.moveTo(299.5, 94);
    ctx.lineTo(300.5, 94);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(309, 94, 8.5, 0, Math.PI * 2);
    ctx.stroke();
    // Beak
    ctx.fillStyle = "#F0A830";
    ctx.beginPath();
    ctx.moveTo(296, 100);
    ctx.lineTo(304, 100);
    ctx.lineTo(300, 108);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 1.8);
    ctx.stroke();
    // Open folded Newspaper held in front!
    ctx.fillStyle = "#FAF7EF";
    ctx.beginPath();
    ctx.moveTo(260, 114);
    ctx.lineTo(300, 120);
    ctx.lineTo(340, 114);
    ctx.lineTo(336, 152);
    ctx.lineTo(300, 156);
    ctx.lineTo(264, 152);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(300, 120);
    ctx.lineTo(300, 156);
    ctx.stroke();
    // Tiny headline lines on paper
    ctx.strokeStyle = "#6E685F";
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(268, 126 + i * 8);
      ctx.lineTo(292, 128 + i * 8);
      ctx.moveTo(308, 128 + i * 8);
      ctx.lineTo(332, 126 + i * 8);
      ctx.stroke();
    }
  }

  // Central Oak Reading Desk (middle-right)
  fillStrokeRect(ctx, 260, 344, 260, 16, "#B57942", 4, 2.8);
  fillStrokeRect(ctx, 276, 360, 16, 74, "#8F5A2E", 2, 2.5);
  fillStrokeRect(ctx, 488, 360, 16, 74, "#8F5A2E", 2, 2.5);

  /* ---- DIFF #5: Open Dictionary vs Mini Campfire on Library Desk (316, 314) ---- */
  if (!isOdd) {
    // Open heavy leather dictionary + brass magnifying glass
    fillStrokeRect(ctx, 274, 326, 86, 18, "#8A2E2E", 4, 2.4);
    ctx.fillStyle = "#FAF6EB";
    ctx.beginPath();
    ctx.moveTo(278, 326);
    ctx.quadraticCurveTo(298, 314, 317, 326);
    ctx.quadraticCurveTo(336, 314, 356, 326);
    ctx.lineTo(356, 338);
    ctx.lineTo(278, 338);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.stroke();
    // Brass magnifying glass resting next to it
    inkStyle(ctx, 4);
    ctx.beginPath();
    ctx.moveTo(366, 332);
    ctx.lineTo(384, 342);
    ctx.stroke();
    fillStrokeEllipse(ctx, 358, 324, 11, 11, "#C5E8F5", 2.4);
  } else {
    // Blazing Mini Campfire + Marshmallow Stick on the library desk!
    // Crossed logs
    ctx.save();
    ctx.translate(318, 336);
    ctx.rotate(0.22);
    fillStrokeRect(ctx, -32, -6, 64, 12, "#7C4A28", 4, 2.4);
    ctx.rotate(-0.44);
    fillStrokeRect(ctx, -32, -6, 64, 12, "#8E552E", 4, 2.4);
    ctx.restore();
    // Outer orange flame
    ctx.fillStyle = "#F06423";
    ctx.beginPath();
    ctx.moveTo(290, 334);
    ctx.quadraticCurveTo(286, 294, 318, 272);
    ctx.quadraticCurveTo(348, 296, 344, 334);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Inner golden flame
    ctx.fillStyle = "#FFD54F";
    ctx.beginPath();
    ctx.moveTo(302, 334);
    ctx.quadraticCurveTo(304, 308, 318, 292);
    ctx.quadraticCurveTo(332, 308, 334, 334);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2);
    ctx.stroke();
    // Roasting marshmallow on twig!
    inkStyle(ctx, 2.6);
    ctx.beginPath();
    ctx.moveTo(376, 314);
    ctx.lineTo(330, 292);
    ctx.stroke();
    fillStrokeRect(ctx, 320, 282, 16, 13, "#FFFFFF", 4, 2.2);
  }

  /* ---- DIFF #3: Green Banker's Lamp vs Orange Traffic Cone (486, 272) ---- */
  // Brass lamp base shared
  fillStrokeRect(ctx, 464, 334, 46, 10, "#D9A844", 4, 2.4);
  fillStrokeRect(ctx, 483, 294, 8, 42, "#D9A844", 2, 2.2);
  if (!isOdd) {
    // Classic green-glass Banker's Lamp shade
    ctx.fillStyle = "#2E8B57";
    ctx.beginPath();
    ctx.moveTo(454, 296);
    ctx.lineTo(466, 266);
    ctx.lineTo(508, 266);
    ctx.lineTo(520, 296);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    // Warm inner glow strip
    fillStrokeRect(ctx, 462, 295, 50, 7, "#FFF3B0", 2, 2);
  } else {
    // Bright Orange-and-White Road Traffic Cone plopped on the desk!
    fillStrokeRect(ctx, 452, 328, 70, 14, "#F26419", 4, 2.6);
    ctx.fillStyle = "#F26419";
    ctx.beginPath();
    ctx.moveTo(462, 330);
    ctx.lineTo(480, 246);
    ctx.lineTo(494, 246);
    ctx.lineTo(512, 330);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.8);
    ctx.stroke();
    // Reflective white stripes
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(474, 274);
    ctx.lineTo(500, 274);
    ctx.lineTo(504, 290);
    ctx.lineTo(470, 290);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(468, 302);
    ctx.lineTo(506, 302);
    ctx.lineTo(509, 316);
    ctx.lineTo(465, 316);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  /* ---- DIFF #4: Burgundy Leather Armchair + Throw Blanket vs Astronaut (152, 370) ---- */
  groundShadow(ctx, 152, 444, 72, 14, 0.22);
  // Armchair back
  fillStrokeRect(ctx, 88, 304, 128, 118, "#8F2D34", 20, 2.8);
  // Chair wooden legs
  fillStrokeRect(ctx, 94, 418, 12, 26, "#5C3720", 3, 2.4);
  fillStrokeRect(ctx, 198, 418, 12, 26, "#5C3720", 3, 2.4);
  if (!isOdd) {
    // Cozy mustard plaid throw blanket & stacked books on seat
    fillStrokeRect(ctx, 98, 382, 108, 38, "#A63740", 8, 2.6);
    // Draped plaid blanket over right armrest
    fillStrokeRect(ctx, 142, 344, 52, 54, "#E6B44C", 8, 2.5);
    ctx.strokeStyle = "#8F2D34";
    ctx.lineWidth = 2;
    for (let x = 152; x <= 186; x += 11) {
      ctx.beginPath();
      ctx.moveTo(x, 346);
      ctx.lineTo(x, 396);
      ctx.stroke();
    }
    // Small stack of books on cushion
    fillStrokeRect(ctx, 104, 368, 46, 13, "#3D7E6E", 3, 2.2);
    fillStrokeRect(ctx, 108, 355, 40, 13, "#4A6E94", 3, 2.2);
  } else {
    // Full White-Suited Astronaut chilling in the library armchair!
    // Seat cushion
    fillStrokeRect(ctx, 98, 384, 108, 36, "#A63740", 8, 2.6);
    // Astronaut boots
    fillStrokeRect(ctx, 118, 414, 24, 18, "#D9E0E6", 6, 2.4);
    fillStrokeRect(ctx, 162, 414, 24, 18, "#D9E0E6", 6, 2.4);
    // Astronaut legs & plump suit body
    fillStrokeRect(ctx, 118, 386, 24, 32, "#F6F8FA", 8, 2.5);
    fillStrokeRect(ctx, 162, 386, 24, 32, "#F6F8FA", 8, 2.5);
    fillStrokeRect(ctx, 114, 336, 76, 58, "#F6F8FA", 16, 2.8);
    // Suit chest control panel
    fillStrokeRect(ctx, 136, 350, 32, 20, "#D3DCE3", 4, 2);
    fillStrokeEllipse(ctx, 144, 360, 3.5, 3.5, "#E3472B", 1.4);
    fillStrokeEllipse(ctx, 158, 360, 3.5, 3.5, "#3E9B8C", 1.4);
    // Helmet & reflective gold visor
    fillStrokeEllipse(ctx, 152, 310, 28, 26, "#F6F8FA", 2.8);
    fillStrokeEllipse(ctx, 152, 312, 20, 16, "#EBA823", 2.4);
    // Visor shine
    ctx.strokeStyle = "#FFF7D6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(152, 312, 13, -2.5, -1.5);
    ctx.stroke();
    // Tiny red book held in gloved hands
    fillStrokeRect(ctx, 134, 372, 36, 22, "#E3472B", 3, 2.2);
    fillStrokeEllipse(ctx, 132, 384, 9, 8, "#D9E0E6", 2.2);
    fillStrokeEllipse(ctx, 172, 384, 9, 8, "#D9E0E6", 2.2);
  }
  // Chair armrests (front layer)
  fillStrokeRect(ctx, 76, 364, 28, 58, "#A63740", 12, 2.8);
  fillStrokeRect(ctx, 200, 364, 28, 58, "#A63740", 12, 2.8);

  /* ---- DIFF #7: Leather Footstool vs Submarine Periscope in Rug (322, 488) ---- */
  if (!isOdd) {
    groundShadow(ctx, 322, 514, 48, 12, 0.22);
    fillStrokeRect(ctx, 290, 496, 10, 18, "#5C3720", 2, 2.2);
    fillStrokeRect(ctx, 344, 496, 10, 18, "#5C3720", 2, 2.2);
    fillStrokeRect(ctx, 276, 466, 92, 34, "#B57845", 14, 2.8);
    // Tufted button dimples
    fillStrokeEllipse(ctx, 304, 480, 3.5, 3.5, "#6E4220", 1.5);
    fillStrokeEllipse(ctx, 340, 480, 3.5, 3.5, "#6E4220", 1.5);
  } else {
    // Yellow Submarine Periscope popping through a bolted steel rug hatch!
    fillStrokeEllipse(ctx, 322, 508, 44, 15, "#5A6975", 2.8);
    fillStrokeEllipse(ctx, 322, 508, 32, 10, "#2C353D", 2.2);
    // Yellow periscope tube
    ctx.fillStyle = "#F5C42F";
    ctx.beginPath();
    ctx.moveTo(312, 510);
    ctx.lineTo(312, 446);
    ctx.quadraticCurveTo(312, 434, 326, 434);
    ctx.lineTo(356, 434);
    ctx.lineTo(356, 456);
    ctx.lineTo(332, 456);
    ctx.lineTo(332, 510);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.8);
    ctx.stroke();
    // Glowing lens hood
    fillStrokeEllipse(ctx, 356, 445, 7, 13, "#7AD7F0", 2.5);
    // Collar ring
    fillStrokeRect(ctx, 306, 482, 32, 8, "#E3472B", 3, 2.2);
  }

  /* ---- DIFF #8: Umbrella Stand vs Pink Lawn Flamingo (516, 456) ---- */
  groundShadow(ctx, 518, 518, 34, 10, 0.22);
  if (!isOdd) {
    // Two tidy rolled umbrellas sticking out
    inkStyle(ctx, 5);
    ctx.strokeStyle = "#3E6B89";
    ctx.beginPath();
    ctx.moveTo(508, 466);
    ctx.lineTo(498, 404);
    ctx.stroke();
    inkStyle(ctx, 4);
    ctx.strokeStyle = "#8C5A38";
    ctx.beginPath();
    ctx.arc(491, 404, 7, Math.PI, 0, false);
    ctx.stroke();

    inkStyle(ctx, 5);
    ctx.strokeStyle = "#B83B3B";
    ctx.beginPath();
    ctx.moveTo(526, 466);
    ctx.lineTo(536, 412);
    ctx.stroke();
    inkStyle(ctx, 4);
    ctx.strokeStyle = "#D9A844";
    ctx.beginPath();
    ctx.arc(542, 412, 6, Math.PI, 0, false);
    ctx.stroke();
  } else {
    // Bright Pink Lawn Flamingo standing inside the umbrella stand!
    // Thin leg
    inkStyle(ctx, 3.2);
    ctx.strokeStyle = "#E87A9E";
    ctx.beginPath();
    ctx.moveTo(518, 470);
    ctx.lineTo(518, 434);
    ctx.stroke();
    // Flamingo body
    fillStrokeEllipse(ctx, 518, 424, 24, 16, "#FF69A5", 2.6, -0.15);
    // S-curved neck
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(500, 420);
    ctx.bezierCurveTo(486, 406, 516, 386, 496, 376);
    ctx.stroke();
    ctx.strokeStyle = "#FF69A5";
    ctx.lineWidth = 8.5;
    ctx.stroke();
    ctx.restore();
    // Head + iconic hooked black-tipped beak
    fillStrokeEllipse(ctx, 492, 376, 11, 9, "#FF69A5", 2.4);
    ctx.fillStyle = "#1C1917";
    ctx.beginPath();
    ctx.moveTo(482, 375);
    ctx.quadraticCurveTo(468, 378, 470, 390);
    ctx.lineTo(482, 382);
    ctx.closePath();
    ctx.fill();
    drawEye(ctx, 492, 374, 3.2, -0.6, 0);
  }
  // Shared Brass Umbrella Stand Cylinder
  fillStrokeRect(ctx, 494, 456, 48, 60, "#D6A33E", 6, 2.8);
  fillStrokeRect(ctx, 490, 452, 56, 9, "#E8BA58", 4, 2.5);
}

/* ==========================================================================
   SCENE 3 — COZY LAUNDROMAT
   ========================================================================== */

function drawLaundromatBase(ctx, isOdd) {
  // Retro powder-blue tiled wall
  ctx.fillStyle = "#CBE3EA";
  ctx.fillRect(0, 0, CANVAS_W, 415);
  ctx.save();
  ctx.strokeStyle = "rgba(28, 25, 23, 0.1)";
  ctx.lineWidth = 1.2;
  for (let x = 0; x <= CANVAS_W; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 415);
    ctx.stroke();
  }
  for (let y = 0; y <= 415; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  ctx.restore();

  // Checkered retro cream & sage linoleum floor
  ctx.fillStyle = "#F4ECDB";
  ctx.fillRect(0, 415, CANVAS_W, 145);
  ctx.save();
  ctx.fillStyle = "#DCE5DC";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 10; c++) {
      if ((r + c) % 2 === 0) {
        ctx.fillRect(c * 60, 415 + r * 38, 60, 38);
      }
    }
  }
  ctx.restore();
  inkStyle(ctx, 2.4);
  ctx.beginPath();
  ctx.moveTo(0, 415);
  ctx.lineTo(CANVAS_W, 415);
  ctx.stroke();

  /* ---- DIFF #6: High Transom Window — Clouds vs UFO (482, 110) ---- */
  fillStrokeRect(ctx, 410, 62, 152, 92, "#7AC7E8", 6, 3);
  ctx.save();
  roundRect(ctx, 412, 64, 148, 88, 4);
  ctx.clip();
  if (!isOdd) {
    // Fluffy white clouds
    fillStrokeEllipse(ctx, 464, 108, 26, 16, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 488, 102, 22, 18, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 510, 110, 20, 14, "#FFFFFF", 2.2);
  } else {
    // Bright Lime-Green Flying Saucer UFO beaming a tractor ray!
    ctx.fillStyle = "rgba(255, 232, 92, 0.72)";
    ctx.beginPath();
    ctx.moveTo(472, 110);
    ctx.lineTo(444, 154);
    ctx.lineTo(526, 154);
    ctx.lineTo(498, 110);
    ctx.closePath();
    ctx.fill();
    // Glass dome
    fillStrokeEllipse(ctx, 485, 92, 22, 16, "#B3F28B", 2.4);
    // Silver saucer rim
    fillStrokeEllipse(ctx, 485, 104, 44, 13, "#9BA8B4", 2.6);
    // Glowing lights
    [456, 475, 495, 514].forEach((lx) => {
      fillStrokeEllipse(ctx, lx, 104, 4, 4, "#FFE14D", 1.5);
    });
  }
  ctx.restore();
  inkStyle(ctx, 2.8);
  ctx.strokeRect(410, 62, 152, 92);

  /* ---- DIFF #5: Beige Coin/Soap Dispenser vs 777 Slot Machine (300, 126) ---- */
  if (!isOdd) {
    fillStrokeRect(ctx, 252, 72, 96, 104, "#EAE1CC", 8, 2.8);
    fillStrokeRect(ctx, 266, 86, 68, 28, "#3B7A8C", 4, 2.2);
    fillStrokeRect(ctx, 268, 128, 26, 30, "#C9C0AD", 4, 2);
    fillStrokeRect(ctx, 306, 128, 26, 30, "#C9C0AD", 4, 2);
    fillStrokeEllipse(ctx, 281, 142, 5, 5, "#5A554C", 1.6);
    fillStrokeEllipse(ctx, 319, 142, 5, 5, "#5A554C", 1.6);
  } else {
    // Flashy Red-and-Gold 777 Slot Machine!
    // Lever arm on right
    inkStyle(ctx, 4.5);
    ctx.beginPath();
    ctx.moveTo(352, 134);
    ctx.lineTo(368, 134);
    ctx.lineTo(368, 92);
    ctx.stroke();
    fillStrokeEllipse(ctx, 368, 88, 9, 9, "#E3472B", 2.4);
    // Machine body
    fillStrokeRect(ctx, 248, 70, 104, 108, "#D93B2B", 12, 2.8);
    fillStrokeRect(ctx, 258, 78, 84, 18, "#F5C438", 5, 2.2);
    // Three white reel windows with big red 7-7-7
    [260, 288, 316].forEach((rx) => {
      fillStrokeRect(ctx, rx, 104, 24, 34, "#FFFFFF", 3, 2.2);
      ctx.fillStyle = "#E3472B";
      ctx.font = "900 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("7", rx + 12, 128);
    });
    // Coin tray
    fillStrokeRect(ctx, 264, 148, 72, 20, "#F5C438", 4, 2.2);
  }

  // Three Chunky Front-Loading Washers (118, 300, 482)
  const washerXs = [36, 218, 400];
  washerXs.forEach((wx) => {
    fillStrokeRect(ctx, wx, 194, 164, 222, "#ECEFF1", 10, 2.8);
    // Top control strip
    fillStrokeRect(ctx, wx + 10, 204, 144, 30, "#D3DDE3", 5, 2.2);
    fillStrokeEllipse(ctx, wx + 132, 219, 9, 9, "#E3472B", 2);
    fillStrokeRect(ctx, wx + 22, 212, 46, 14, "#3B4A54", 3, 1.8);
    // Outer chrome door rim
    fillStrokeEllipse(ctx, wx + 82, 314, 58, 58, "#B4C2CB", 2.8);
  });

  /* ---- DIFF #4: Detergent Jug vs Blooming Saguaro Cactus on Washer #1 (116, 142) ---- */
  if (!isOdd) {
    // Blue Detergent Jug + Yellow Powder Box
    fillStrokeRect(ctx, 64, 128, 46, 66, "#3C8DAD", 10, 2.6);
    fillStrokeRect(ctx, 76, 114, 22, 16, "#E3472B", 4, 2.2);
    fillStrokeRect(ctx, 72, 148, 30, 22, "#FAF7EF", 3, 1.8);
    fillStrokeRect(ctx, 118, 144, 48, 50, "#F2C14E", 4, 2.6);
    fillStrokeEllipse(ctx, 142, 168, 12, 12, "#FFFFFF", 2);
  } else {
    // Tall Blooming Saguaro Cactus in Terracotta Pot!
    // Terracotta pot
    ctx.fillStyle = "#CE6342";
    ctx.beginPath();
    ctx.moveTo(92, 194);
    ctx.lineTo(86, 162);
    ctx.lineTo(146, 162);
    ctx.lineTo(140, 194);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    fillStrokeRect(ctx, 82, 154, 68, 11, "#DF7654", 3, 2.5);
    // Cactus arms & trunk
    fillStrokeRect(ctx, 102, 78, 28, 78, "#479953", 14, 2.6);
    fillStrokeRect(ctx, 74, 104, 28, 18, "#479953", 8, 2.5);
    fillStrokeRect(ctx, 74, 88, 16, 30, "#479953", 8, 2.5);
    fillStrokeRect(ctx, 130, 114, 26, 18, "#479953", 8, 2.5);
    fillStrokeRect(ctx, 140, 96, 16, 32, "#479953", 8, 2.5);
    // Pink cactus blossom on top!
    fillStrokeEllipse(ctx, 116, 74, 10, 8, "#FF6B9D", 2.2);
    fillStrokeEllipse(ctx, 116, 74, 4, 4, "#FFE14D", 1.5);
  }

  /* ---- DIFF #1: Washer #1 Window — Clothes vs Medieval Knight Helmet (118, 314) ---- */
  ctx.save();
  ctx.beginPath();
  ctx.arc(118, 314, 46, 0, Math.PI * 2);
  ctx.fillStyle = "#5B7585";
  ctx.fill();
  ctx.clip();
  if (!isOdd) {
    // Swirling pastel laundry
    fillStrokeEllipse(ctx, 98, 326, 28, 20, "#F4A261", 2.4, 0.4);
    fillStrokeEllipse(ctx, 134, 322, 26, 22, "#76C7B7", 2.4, -0.3);
    fillStrokeEllipse(ctx, 116, 294, 22, 14, "#FFFFFF", 2);
  } else {
    // Shiny Silver Medieval Knight Helmet with Red Plume!
    // Red plume crest
    ctx.fillStyle = "#E3472B";
    ctx.beginPath();
    ctx.moveTo(118, 282);
    ctx.quadraticCurveTo(100, 260, 136, 264);
    ctx.quadraticCurveTo(148, 276, 128, 288);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.2);
    ctx.stroke();
    // Steel dome helmet
    fillStrokeRect(ctx, 88, 282, 60, 68, "#C6D2DB", 22, 2.6);
    // Dark visor slit + breathing vents
    fillStrokeRect(ctx, 96, 308, 44, 10, "#1C1917", 3, 2);
    drawEye(ctx, 108, 313, 3.6, 0.4, 0);
    drawEye(ctx, 128, 313, 3.6, -0.4, 0);
    // Vertical grill slits
    inkStyle(ctx, 2.4);
    for (let gx = 104; gx <= 132; gx += 7) {
      ctx.beginPath();
      ctx.moveTo(gx, 326);
      ctx.lineTo(gx, 340);
      ctx.stroke();
    }
  }
  ctx.restore();
  fillStrokeEllipse(ctx, 118, 314, 46, 46, null, 2.8);

  /* ---- DIFF #2: Washer #2 Window — Suds vs Goldfish Aquarium (300, 314) ---- */
  ctx.save();
  ctx.beginPath();
  ctx.arc(300, 314, 46, 0, Math.PI * 2);
  ctx.fillStyle = isOdd ? "#4BB4DE" : "#4E7896";
  ctx.fill();
  ctx.clip();
  if (!isOdd) {
    // Blue jeans + foamy white soap suds
    fillStrokeEllipse(ctx, 296, 332, 34, 20, "#355C8A", 2.4);
    fillStrokeEllipse(ctx, 276, 304, 18, 16, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 302, 298, 20, 18, "#F2FAFF", 2.2);
    fillStrokeEllipse(ctx, 326, 308, 16, 15, "#FFFFFF", 2.2);
  } else {
    // Bright Orange Goldfish + Seaweed Aquarium!
    // Green seaweed ribbons
    inkStyle(ctx, 6);
    ctx.strokeStyle = "#3AA863";
    [274, 326].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, 362);
      ctx.quadraticCurveTo(sx - 10, 334, sx + 4, 308);
      ctx.stroke();
    });
    // Goldfish tail
    ctx.fillStyle = "#FF851B";
    ctx.beginPath();
    ctx.moveTo(318, 314);
    ctx.lineTo(342, 296);
    ctx.lineTo(340, 332);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    // Goldfish body
    fillStrokeEllipse(ctx, 298, 314, 24, 17, "#FF851B", 2.6);
    drawEye(ctx, 286, 310, 4.8, -0.5, 0);
    // Air bubbles
    fillStrokeEllipse(ctx, 276, 292, 5, 5, "#D9F5FF", 1.8);
    fillStrokeEllipse(ctx, 284, 280, 3.5, 3.5, "#D9F5FF", 1.6);
  }
  ctx.restore();
  fillStrokeEllipse(ctx, 300, 314, 46, 46, null, 2.8);

  /* ---- DIFF #3: Washer #3 Window — Towels vs Grizzly Bear in Shades (482, 314) ---- */
  ctx.save();
  ctx.beginPath();
  ctx.arc(482, 314, 46, 0, Math.PI * 2);
  ctx.fillStyle = "#5B7585";
  ctx.fill();
  ctx.clip();
  if (!isOdd) {
    // Striped pastel towels tumbling
    fillStrokeEllipse(ctx, 474, 322, 30, 22, "#F2C14E", 2.4, -0.2);
    fillStrokeEllipse(ctx, 498, 308, 24, 20, "#E07A5F", 2.4, 0.3);
    fillStrokeEllipse(ctx, 464, 296, 18, 12, "#FAF6ED", 2);
  } else {
    // Big Brown Grizzly Bear Face wearing Cool Sunglasses!
    fillStrokeEllipse(ctx, 452, 286, 14, 14, "#7B4B2A", 2.5);
    fillStrokeEllipse(ctx, 512, 286, 14, 14, "#7B4B2A", 2.5);
    fillStrokeEllipse(ctx, 482, 318, 38, 36, "#7B4B2A", 2.8);
    fillStrokeEllipse(ctx, 482, 330, 18, 14, "#D4A373", 2.2);
    fillStrokeEllipse(ctx, 482, 324, 8, 5.5, "#1C1917", 1.6);
    // Cool black sunglasses
    fillStrokeRect(ctx, 452, 300, 26, 15, "#1C1917", 4, 2);
    fillStrokeRect(ctx, 486, 300, 26, 15, "#1C1917", 4, 2);
    inkStyle(ctx, 3);
    ctx.beginPath();
    ctx.moveTo(478, 306);
    ctx.lineTo(486, 306);
    ctx.stroke();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(458, 310);
    ctx.lineTo(466, 303);
    ctx.moveTo(492, 310);
    ctx.lineTo(500, 303);
    ctx.stroke();
  }
  ctx.restore();
  fillStrokeEllipse(ctx, 482, 314, 46, 46, null, 2.8);

  /* ---- DIFF #7: Rolling Laundry Cart — Clothes vs Giant Ice Cream Cone (174, 474) ---- */
  groundShadow(ctx, 172, 526, 56, 10, 0.2);
  if (!isOdd) {
    // Heaped folded clothes inside cart
    fillStrokeEllipse(ctx, 154, 456, 26, 16, "#E37D66", 2.4);
    fillStrokeEllipse(ctx, 192, 456, 26, 16, "#5FA8A0", 2.4);
    fillStrokeEllipse(ctx, 174, 444, 24, 14, "#F5D061", 2.4);
  } else {
    // Giant Triple-Scoop Ice Cream Cone poking out of the laundry cart!
    // Waffle cone
    ctx.fillStyle = "#D9954B";
    ctx.beginPath();
    ctx.moveTo(148, 466);
    ctx.lineTo(196, 466);
    ctx.lineTo(172, 514);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    // Scoops (mint, vanilla, strawberry)
    fillStrokeEllipse(ctx, 156, 456, 20, 18, "#8AE0B4", 2.5);
    fillStrokeEllipse(ctx, 188, 456, 20, 18, "#FFF4D1", 2.5);
    fillStrokeEllipse(ctx, 172, 434, 22, 20, "#FF85A2", 2.6);
    // Bright cherry on top!
    fillStrokeEllipse(ctx, 172, 412, 8, 8, "#E3472B", 2.2);
    inkStyle(ctx, 2.2);
    ctx.beginPath();
    ctx.moveTo(172, 404);
    ctx.quadraticCurveTo(178, 392, 186, 396);
    ctx.stroke();
  }
  // Yellow rolling wire cart basket + wheels
  fillStrokeRect(ctx, 122, 460, 100, 48, "#F2C14E", 8, 2.8);
  inkStyle(ctx, 2);
  for (let cx = 142; cx <= 202; cx += 20) {
    ctx.beginPath();
    ctx.moveTo(cx, 462);
    ctx.lineTo(cx, 506);
    ctx.stroke();
  }
  fillStrokeEllipse(ctx, 140, 518, 10, 10, "#2E3338", 2.4);
  fillStrokeEllipse(ctx, 204, 518, 10, 10, "#2E3338", 2.4);

  /* ---- DIFF #8: Coral Waiting Bench — Towels vs Retro Tin Robot Reading (436, 466) ---- */
  groundShadow(ctx, 438, 524, 96, 11, 0.2);
  // Coral bench legs & seat
  fillStrokeRect(ctx, 356, 486, 12, 36, "#2E3338", 3, 2.4);
  fillStrokeRect(ctx, 508, 486, 12, 36, "#2E3338", 3, 2.4);
  fillStrokeRect(ctx, 344, 474, 188, 18, "#D9533F", 6, 2.8);
  if (!isOdd) {
    // Neat folded towel stack & canvas tote
    fillStrokeRect(ctx, 368, 456, 62, 18, "#FAF6ED", 4, 2.4);
    fillStrokeRect(ctx, 372, 440, 54, 16, "#7AC7C4", 4, 2.4);
    fillStrokeRect(ctx, 446, 438, 52, 36, "#E8BA55", 5, 2.5);
    inkStyle(ctx, 3);
    ctx.beginPath();
    ctx.arc(472, 438, 13, Math.PI, 0, false);
    ctx.stroke();
  } else {
    // Boxy Retro Tin Robot calmly reading a magazine on the bench!
    // Robot legs dangling
    fillStrokeRect(ctx, 412, 488, 14, 28, "#8E9CA8", 4, 2.4);
    fillStrokeRect(ctx, 448, 488, 14, 28, "#8E9CA8", 4, 2.4);
    // Robot torso
    fillStrokeRect(ctx, 404, 426, 66, 52, "#9FB0BD", 8, 2.8);
    fillStrokeRect(ctx, 416, 438, 42, 22, "#35444F", 4, 2);
    // Glowing antenna
    inkStyle(ctx, 2.8);
    ctx.beginPath();
    ctx.moveTo(437, 394);
    ctx.lineTo(437, 376);
    ctx.stroke();
    fillStrokeEllipse(ctx, 437, 374, 6, 6, "#E3472B", 2);
    // Robot head
    fillStrokeRect(ctx, 414, 394, 46, 32, "#B7C6D1", 7, 2.8);
    fillStrokeEllipse(ctx, 428, 410, 5.5, 5.5, "#FFE14D", 2);
    fillStrokeEllipse(ctx, 446, 410, 5.5, 5.5, "#FFE14D", 2);
    // Open bright turquoise magazine held in robot hands!
    fillStrokeRect(ctx, 404, 448, 66, 30, "#3FB6A8", 4, 2.4);
    inkStyle(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(437, 448);
    ctx.lineTo(437, 478);
    ctx.stroke();
    fillStrokeEllipse(ctx, 402, 464, 8, 7, "#8E9CA8", 2.2);
    fillStrokeEllipse(ctx, 472, 464, 8, 7, "#8E9CA8", 2.2);
  }
}

/* ==========================================================================
   SCENE 4 — ROOFTOP GREENHOUSE
   ========================================================================== */

function drawGreenhouseBase(ctx, isOdd) {
  // Bright sky behind conservatory glass
  ctx.fillStyle = "#A5D8EE";
  ctx.fillRect(0, 0, CANVAS_W, 355);
  ctx.fillStyle = "#C7E8F5";
  ctx.fillRect(0, 170, CANVAS_W, 185);

  /* ---- DIFF #1: Clouds vs Striped Hot-Air Balloon Outside Roof (150, 96) ---- */
  if (!isOdd) {
    fillStrokeEllipse(ctx, 126, 98, 30, 18, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 156, 90, 26, 20, "#FFFFFF", 2.2);
    fillStrokeEllipse(ctx, 180, 100, 22, 15, "#FFFFFF", 2.2);
  } else {
    // Bold Red-and-Gold Striped Hot-Air Balloon floating right past the glass!
    // Basket & ropes
    inkStyle(ctx, 2);
    ctx.beginPath();
    ctx.moveTo(140, 126);
    ctx.lineTo(144, 140);
    ctx.moveTo(164, 126);
    ctx.lineTo(160, 140);
    ctx.stroke();
    fillStrokeRect(ctx, 140, 138, 24, 16, "#B57842", 3, 2.2);
    // Balloon envelope
    fillStrokeEllipse(ctx, 152, 86, 38, 42, "#E3472B", 2.8);
    // Gold center stripe
    fillStrokeEllipse(ctx, 152, 86, 17, 41, "#F5C438", 2.2);
    fillStrokeRect(ctx, 140, 122, 24, 7, "#B5361F", 2, 2);
  }

  // Sage-green iron greenhouse roof frame & mullions
  inkStyle(ctx, 6);
  ctx.strokeStyle = "#48765C";
  ctx.beginPath();
  ctx.moveTo(0, 162);
  ctx.lineTo(CANVAS_W, 162);
  ctx.moveTo(0, 348);
  ctx.lineTo(CANVAS_W, 348);
  for (let x = 100; x < CANVAS_W; x += 100) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 348);
  }
  ctx.stroke();
  inkStyle(ctx, 2.4);
  ctx.beginPath();
  ctx.moveTo(0, 165);
  ctx.lineTo(CANVAS_W, 165);
  ctx.stroke();

  // Warm brick knee-wall & stone floor
  ctx.fillStyle = "#C77454";
  ctx.fillRect(0, 348, CANVAS_W, 74);
  ctx.fillStyle = "#DCD4C4";
  ctx.fillRect(0, 422, CANVAS_W, 138);
  // Stepping stone slabs
  [48, 186, 326, 466].forEach((sx) => {
    fillStrokeRect(ctx, sx, 444, 108, 44, "#CBC2B0", 8, 2);
    fillStrokeRect(ctx, sx - 24, 500, 118, 46, "#C2B9A6", 8, 2);
  });

  // Upper right wooden glasshouse shelf
  fillStrokeRect(ctx, 424, 146, 150, 11, "#C89452", 3, 2.5);

  /* ---- DIFF #3: Seed Packets vs Goofy White Pelican on Shelf (492, 124) ---- */
  if (!isOdd) {
    // Colorful seed packets + hand trowel
    fillStrokeRect(ctx, 438, 108, 28, 38, "#F2C14E", 3, 2.2);
    fillStrokeEllipse(ctx, 452, 124, 8, 8, "#E3472B", 1.8);
    fillStrokeRect(ctx, 474, 106, 28, 40, "#6EB370", 3, 2.2);
    fillStrokeEllipse(ctx, 488, 122, 8, 8, "#FFF4B0", 1.8);
    fillStrokeRect(ctx, 510, 110, 28, 36, "#E37D66", 3, 2.2);
    fillStrokeEllipse(ctx, 524, 126, 7, 7, "#FFFFFF", 1.8);
  } else {
    // Goofy White Pelican with huge Orange Bill Pouch perched on shelf!
    fillStrokeEllipse(ctx, 514, 126, 26, 20, "#FAF8F2", 2.6);
    fillStrokeEllipse(ctx, 500, 96, 15, 14, "#FAF8F2", 2.6);
    // Giant orange pelican pouch!
    ctx.fillStyle = "#F59C2F";
    ctx.beginPath();
    ctx.moveTo(490, 94);
    ctx.lineTo(442, 98);
    ctx.quadraticCurveTo(450, 128, 492, 110);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    drawEye(ctx, 498, 94, 4.5, -0.8, 0);
    // Orange feet
    inkStyle(ctx, 3);
    ctx.strokeStyle = "#F59C2F";
    ctx.beginPath();
    ctx.moveTo(506, 144);
    ctx.lineTo(504, 148);
    ctx.moveTo(520, 144);
    ctx.lineTo(522, 148);
    ctx.stroke();
  }

  /* ---- DIFF #2: Hanging Fern Basket vs Crystal Ballroom Chandelier (332, 98) ---- */
  inkStyle(ctx, 2.6);
  ctx.beginPath();
  ctx.moveTo(332, 0);
  ctx.lineTo(332, 54);
  ctx.stroke();
  if (!isOdd) {
    // Macrame rope & terracotta pot with trailing green fern fronds
    inkStyle(ctx, 2.2);
    ctx.beginPath();
    ctx.moveTo(332, 54);
    ctx.lineTo(306, 86);
    ctx.moveTo(332, 54);
    ctx.lineTo(358, 86);
    ctx.stroke();
    // Trailing fern leaves
    const fronds = [
      [304, 86, 274, 108],
      [310, 82, 286, 124],
      [332, 84, 332, 134],
      [354, 82, 378, 124],
      [360, 86, 390, 108],
    ];
    fronds.forEach(([x1, y1, x2, y2]) => {
      ctx.fillStyle = "#489B58";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, y1 - 8, x2, y2);
      ctx.quadraticCurveTo((x1 + x2) / 2, y2 + 6, x1, y1);
      ctx.fill();
      inkStyle(ctx, 2);
      ctx.stroke();
    });
    fillStrokeRect(ctx, 304, 82, 56, 26, "#CE6642", 8, 2.6);
  } else {
    // Ornate Gold Ballroom Chandelier with glowing candles!
    inkStyle(ctx, 3.2);
    ctx.strokeStyle = "#D4A037";
    ctx.beginPath();
    ctx.moveTo(332, 52);
    ctx.lineTo(332, 116);
    ctx.moveTo(286, 86);
    ctx.quadraticCurveTo(308, 118, 332, 104);
    ctx.quadraticCurveTo(356, 118, 378, 86);
    ctx.stroke();
    // Glowing white candles + flames
    [286, 310, 354, 378].forEach((cx) => {
      fillStrokeRect(ctx, cx - 4, 68, 8, 20, "#FFF9EB", 2, 1.8);
      fillStrokeEllipse(ctx, cx, 61, 4.5, 7, "#FFD147", 1.6);
    });
    // Hanging crystal drops
    [300, 332, 364].forEach((cx) => {
      fillStrokeEllipse(ctx, cx, 122, 6, 10, "#E3F8FF", 1.8);
    });
    drawStarSparkle(ctx, 332, 54, 9, "#FFF7CC");
  }

  // Left Wooden Plant Stand
  fillStrokeRect(ctx, 56, 338, 116, 14, "#C78E4E", 4, 2.6);
  fillStrokeRect(ctx, 72, 352, 12, 66, "#9E6C36", 2, 2.4);
  fillStrokeRect(ctx, 144, 352, 12, 66, "#9E6C36", 2, 2.4);

  /* ---- DIFF #4: Potted Monstera Plant vs Cheerful Snowman (114, 286) ---- */
  if (!isOdd) {
    // Lush Monstera leaves
    const leaves = [
      [114, 294, 72, 246, -0.5],
      [114, 294, 154, 246, 0.5],
      [114, 294, 114, 226, 0],
      [114, 294, 84, 274, -0.8],
      [114, 294, 144, 274, 0.8],
    ];
    leaves.forEach(([x1, y1, x2, y2, rot]) => {
      inkStyle(ctx, 3);
      ctx.strokeStyle = "#2E6F40";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      fillStrokeEllipse(ctx, x2, y2, 22, 16, "#3C9654", 2.5, rot);
    });
    // Clay planter
    ctx.fillStyle = "#CE6342";
    ctx.beginPath();
    ctx.moveTo(86, 338);
    ctx.lineTo(78, 294);
    ctx.lineTo(150, 294);
    ctx.lineTo(142, 338);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
    fillStrokeRect(ctx, 74, 288, 80, 12, "#DF7654", 4, 2.5);
  } else {
    // Cheerful Snowman with Top Hat, Carrot Nose, and Red Scarf!
    fillStrokeEllipse(ctx, 114, 314, 34, 26, "#FAFBFD", 2.8);
    fillStrokeEllipse(ctx, 114, 274, 26, 22, "#FAFBFD", 2.8);
    fillStrokeEllipse(ctx, 114, 240, 19, 17, "#FAFBFD", 2.8);
    // Stick arms
    inkStyle(ctx, 3.2);
    ctx.strokeStyle = "#6D442B";
    ctx.beginPath();
    ctx.moveTo(88, 272);
    ctx.lineTo(62, 256);
    ctx.moveTo(140, 272);
    ctx.lineTo(166, 256);
    ctx.stroke();
    // Red scarf
    fillStrokeRect(ctx, 94, 252, 40, 10, "#E3472B", 4, 2.2);
    fillStrokeRect(ctx, 122, 260, 11, 22, "#E3472B", 3, 2.2);
    // Black top hat
    fillStrokeRect(ctx, 92, 220, 44, 7, "#242220", 3, 2.2);
    fillStrokeRect(ctx, 100, 196, 28, 24, "#242220", 3, 2.4);
    fillStrokeRect(ctx, 100, 214, 28, 5, "#E3472B", 1, 1.5);
    // Coal eyes & buttons
    fillStrokeEllipse(ctx, 107, 236, 3, 3, "#1C1917", 0);
    fillStrokeEllipse(ctx, 121, 236, 3, 3, "#1C1917", 0);
    fillStrokeEllipse(ctx, 114, 274, 3.2, 3.2, "#1C1917", 0);
    fillStrokeEllipse(ctx, 114, 288, 3.2, 3.2, "#1C1917", 0);
    // Bright orange carrot nose!
    ctx.fillStyle = "#F58220";
    ctx.beginPath();
    ctx.moveTo(114, 240);
    ctx.lineTo(138, 244);
    ctx.lineTo(114, 248);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2);
    ctx.stroke();
  }

  // Center Honey-Cedar Potting Bench
  fillStrokeRect(ctx, 214, 344, 184, 16, "#D49B56", 4, 2.8);
  fillStrokeRect(ctx, 228, 360, 14, 62, "#A8743A", 2, 2.4);
  fillStrokeRect(ctx, 368, 360, 14, 62, "#A8743A", 2, 2.4);

  /* ---- DIFF #5: Watering Can & Pots vs Bowling Ball & Pins (302, 314) ---- */
  if (!isOdd) {
    // Classic green metal watering can
    fillStrokeRect(ctx, 252, 294, 54, 50, "#3E8F60", 8, 2.6);
    // Handle & spout
    inkStyle(ctx, 4.5);
    ctx.strokeStyle = "#3E8F60";
    ctx.beginPath();
    ctx.arc(250, 316, 15, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    inkStyle(ctx, 2.5);
    ctx.beginPath();
    ctx.moveTo(306, 328);
    ctx.lineTo(334, 298);
    ctx.lineTo(328, 290);
    ctx.lineTo(306, 314);
    ctx.closePath();
    ctx.fillStyle = "#3E8F60";
    ctx.fill();
    ctx.stroke();
    fillStrokeEllipse(ctx, 336, 292, 9, 6, "#F2C14E", 2.2, 0.6);
    // Two small clay pots
    fillStrokeRect(ctx, 344, 316, 26, 28, "#CE6342", 4, 2.4);
    fillStrokeRect(ctx, 362, 322, 22, 22, "#DF7654", 4, 2.4);
  } else {
    // Glossy Black Bowling Ball + Three White Red-Striped Pins!
    [324, 346, 368].forEach((px, idx) => {
      const py = idx === 1 ? 302 : 308;
      fillStrokeEllipse(ctx, px, py + 24, 10, 16, "#FAF8F2", 2.4);
      fillStrokeEllipse(ctx, px, py, 7, 8, "#FAF8F2", 2.4);
      fillStrokeRect(ctx, px - 6, py + 7, 12, 4, "#E3472B", 1, 1.4);
    });
    // Heavy black bowling ball with 3 finger holes!
    fillStrokeEllipse(ctx, 266, 314, 30, 30, "#24272B", 2.8);
    fillStrokeEllipse(ctx, 256, 304, 4, 4, "#6A727D", 0);
    fillStrokeEllipse(ctx, 268, 300, 4, 4, "#6A727D", 0);
    fillStrokeEllipse(ctx, 265, 312, 4, 4, "#6A727D", 0);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(266, 314, 21, -2.5, -1.8);
    ctx.stroke();
  }

  /* ---- DIFF #6: Sunflower in Pot vs City Fire Hydrant in Pot (494, 272) ---- */
  // Right stand + terracotta planter (shared)
  fillStrokeRect(ctx, 434, 338, 124, 14, "#C78E4E", 4, 2.6);
  fillStrokeRect(ctx, 448, 352, 12, 66, "#9E6C36", 2, 2.4);
  fillStrokeRect(ctx, 532, 352, 12, 66, "#9E6C36", 2, 2.4);
  ctx.fillStyle = "#CE6342";
  ctx.beginPath();
  ctx.moveTo(466, 338);
  ctx.lineTo(458, 294);
  ctx.lineTo(530, 294);
  ctx.lineTo(522, 338);
  ctx.closePath();
  ctx.fill();
  inkStyle(ctx, 2.6);
  ctx.stroke();
  fillStrokeRect(ctx, 454, 288, 80, 11, "#DF7654", 4, 2.5);
  if (!isOdd) {
    // Tall Sunny Sunflower!
    inkStyle(ctx, 6);
    ctx.strokeStyle = "#3E8F50";
    ctx.beginPath();
    ctx.moveTo(494, 288);
    ctx.lineTo(494, 224);
    ctx.stroke();
    fillStrokeEllipse(ctx, 478, 266, 15, 8, "#4AA65C", 2.2, -0.4);
    fillStrokeEllipse(ctx, 510, 262, 15, 8, "#4AA65C", 2.2, 0.4);
    // Yellow petals
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10;
      fillStrokeEllipse(ctx, 494 + Math.cos(a) * 24, 218 + Math.sin(a) * 24, 11, 7, "#FFD13B", 2, a);
    }
    fillStrokeEllipse(ctx, 494, 218, 17, 17, "#6E3F20", 2.6);
  } else {
    // Bright Red Street Fire Hydrant planted right in the flower pot!
    fillStrokeRect(ctx, 474, 222, 40, 68, "#E33B2B", 6, 2.8);
    fillStrokeEllipse(ctx, 494, 222, 22, 16, "#E33B2B", 2.6);
    fillStrokeRect(ctx, 488, 200, 12, 10, "#C92D1E", 3, 2.2);
    // Side nozzles
    fillStrokeRect(ctx, 460, 240, 16, 18, "#D9D4C9", 4, 2.4);
    fillStrokeRect(ctx, 512, 240, 16, 18, "#D9D4C9", 4, 2.4);
    fillStrokeEllipse(ctx, 494, 250, 9, 9, "#D9D4C9", 2.2);
    fillStrokeRect(ctx, 470, 226, 48, 8, "#C92D1E", 3, 2.2);
  }

  /* ---- DIFF #7: Garden Wheelbarrow vs Pirate Treasure Chest (166, 480) ---- */
  groundShadow(ctx, 168, 526, 68, 12, 0.2);
  if (!isOdd) {
    // Classic olive-green garden wheelbarrow filled with soil
    // Wheel + handles
    fillStrokeEllipse(ctx, 226, 510, 18, 18, "#3B3E42", 2.8);
    fillStrokeEllipse(ctx, 226, 510, 7, 7, "#D4A037", 2);
    inkStyle(ctx, 4.5);
    ctx.strokeStyle = "#8C5A34";
    ctx.beginPath();
    ctx.moveTo(96, 472);
    ctx.lineTo(222, 506);
    ctx.moveTo(132, 496);
    ctx.lineTo(132, 524);
    ctx.stroke();
    // Mound of dark soil
    fillStrokeEllipse(ctx, 166, 466, 42, 18, "#6E472B", 2.5);
    // Green metal tray
    ctx.fillStyle = "#4F8A5B";
    ctx.beginPath();
    ctx.moveTo(118, 466);
    ctx.lineTo(216, 466);
    ctx.lineTo(202, 502);
    ctx.lineTo(130, 502);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.8);
    ctx.stroke();
  } else {
    // Open Wooden Pirate Treasure Chest overflowing with Gold Coins!
    // Open lid behind
    fillStrokeRect(ctx, 114, 434, 108, 34, "#8E5528", 12, 2.8);
    fillStrokeRect(ctx, 114, 444, 108, 9, "#D9A434", 2, 2);
    // Gleaming pile of gold coins & red/cyan gems!
    [
      [136, 468],
      [152, 462],
      [168, 458],
      [184, 462],
      [198, 468],
      [146, 472],
      [174, 470],
    ].forEach(([cx, cy]) => {
      fillStrokeEllipse(ctx, cx, cy, 10, 8, "#FFD43B", 2);
    });
    drawStarSparkle(ctx, 166, 452, 10, "#FFFFFF");
    // Chest base box
    fillStrokeRect(ctx, 114, 468, 108, 54, "#9E602E", 6, 2.8);
    fillStrokeRect(ctx, 114, 488, 108, 10, "#D9A434", 2, 2.2);
    fillStrokeRect(ctx, 158, 474, 20, 22, "#F2C14E", 4, 2.4);
    fillStrokeEllipse(ctx, 168, 485, 3.5, 3.5, "#1C1917", 0);
  }

  /* ---- DIFF #8: Garden Gnome vs Friendly Three-Eyed Green Alien (456, 476) ---- */
  groundShadow(ctx, 456, 526, 42, 11, 0.22);
  if (!isOdd) {
    // Cozy Red-Capped Garden Gnome
    fillStrokeEllipse(ctx, 442, 520, 12, 7, "#2E2B28", 2.2);
    fillStrokeEllipse(ctx, 470, 520, 12, 7, "#2E2B28", 2.2);
    fillStrokeRect(ctx, 430, 474, 52, 46, "#3C6E8F", 12, 2.6);
    fillStrokeRect(ctx, 430, 496, 52, 9, "#2E2B28", 2, 2);
    fillStrokeRect(ctx, 450, 495, 12, 11, "#F2C14E", 2, 1.8);
    // Face + fluffy white beard
    fillStrokeEllipse(ctx, 456, 464, 18, 16, "#FAD3B5", 2.5);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(436, 468);
    ctx.quadraticCurveTo(456, 504, 476, 468);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.4);
    ctx.stroke();
    fillStrokeEllipse(ctx, 456, 466, 7, 5.5, "#F2A88B", 2);
    // Pointy red gnome hat
    ctx.fillStyle = "#E3472B";
    ctx.beginPath();
    ctx.moveTo(434, 456);
    ctx.lineTo(456, 412);
    ctx.lineTo(478, 456);
    ctx.closePath();
    ctx.fill();
    inkStyle(ctx, 2.6);
    ctx.stroke();
  } else {
    // Friendly Three-Eyed Green Alien waving from the stone path!
    // Antennae
    inkStyle(ctx, 3);
    ctx.strokeStyle = "#4FB848";
    ctx.beginPath();
    ctx.moveTo(444, 436);
    ctx.lineTo(432, 414);
    ctx.moveTo(468, 436);
    ctx.lineTo(480, 414);
    ctx.stroke();
    fillStrokeEllipse(ctx, 432, 412, 6, 6, "#FFE14D", 2.2);
    fillStrokeEllipse(ctx, 480, 412, 6, 6, "#FFE14D", 2.2);
    // Waving arms
    inkStyle(ctx, 6);
    ctx.strokeStyle = "#5BC754";
    ctx.beginPath();
    ctx.moveTo(434, 486);
    ctx.lineTo(412, 460);
    ctx.moveTo(478, 486);
    ctx.lineTo(500, 462);
    ctx.stroke();
    // Silver space suit body + legs
    fillStrokeRect(ctx, 440, 508, 12, 16, "#4FB848", 4, 2.4);
    fillStrokeRect(ctx, 460, 508, 12, 16, "#4FB848", 4, 2.4);
    fillStrokeRect(ctx, 434, 474, 44, 38, "#7D62B8", 12, 2.6);
    fillStrokeEllipse(ctx, 456, 492, 8, 8, "#FFE14D", 2);
    // Big Alien Head with THREE big eyes!
    fillStrokeEllipse(ctx, 456, 452, 28, 22, "#5BC754", 2.8);
    drawEye(ctx, 440, 452, 5.4, 0, 0);
    drawEye(ctx, 456, 446, 5.8, 0, 0);
    drawEye(ctx, 472, 452, 5.4, 0, 0);
    // Cheerful smile
    inkStyle(ctx, 2.4);
    ctx.beginPath();
    ctx.arc(456, 460, 9, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
}

/* ==========================================================================
   SCENE MANIFEST (4 Scenes x 8 Giant Differences = 32 Absurd Intruders)
   ========================================================================== */

export const SCENES = [
  {
    id: "kitchen",
    number: "01",
    name: "Tropical Kitchen",
    subtitle: "Spot 8 absurd intruders crashing breakfast",
    timeLimit: 120,
    draw: drawKitchenBase,
    differences: [
      { id: "penguin", x: 112, y: 294, r: 54, label: "Dapper Penguin", quip: "Tuxedo penguin replaced the pineapple!" },
      { id: "disco", x: 300, y: 76, r: 46, label: "Disco Ball Lamp", quip: "Rattan lamp turned into a mirror disco ball!" },
      { id: "giraffe", x: 300, y: 194, r: 52, label: "Nosy Giraffe", quip: "A giraffe is snacking right outside the window!" },
      { id: "octopus", x: 484, y: 274, r: 54, label: "Soup Octopus", quip: "An octopus hijacked the soup pot and ladle!" },
      { id: "shark", x: 284, y: 332, r: 44, label: "Sink Shark", quip: "Shark fin patrolling the dish sink!" },
      { id: "pizza", x: 108, y: 134, r: 46, label: "Pizza Clock", quip: "Someone nailed a pepperoni pizza over the clock!" },
      { id: "trex", x: 152, y: 482, r: 56, label: "Chef T-Rex", quip: "A tiny T-Rex chef stole the cat's rug!" },
      { id: "duck", x: 478, y: 472, r: 54, label: "Cool Rubber Duck", quip: "Giant sunglasses duck replaced the step stool!" },
    ],
  },
  {
    id: "library",
    number: "02",
    name: "Quiet Library",
    subtitle: "8 noisy interlopers violating the silence policy",
    timeLimit: 120,
    draw: drawLibraryBase,
    differences: [
      { id: "rocket", x: 106, y: 134, r: 52, label: "Shelf Rocket", quip: "Retro space rocket wedged in the encyclopedias!" },
      { id: "owl", x: 300, y: 116, r: 48, label: "Newspaper Owl", quip: "A bespectacled owl took the marble bust's spot!" },
      { id: "cone", x: 486, y: 294, r: 50, label: "Traffic Cone Lamp", quip: "Road traffic cone impersonating the banker's lamp!" },
      { id: "astronaut", x: 152, y: 368, r: 58, label: "Armchair Astronaut", quip: "An astronaut claimed the leather reading chair!" },
      { id: "campfire", x: 320, y: 312, r: 50, label: "Desk Campfire", quip: "Roasting marshmallows right on the library desk!" },
      { id: "pretzel", x: 478, y: 130, r: 46, label: "Globe Pretzel", quip: "Bavarian pretzel mounted in the globe stand!" },
      { id: "periscope", x: 326, y: 478, r: 50, label: "Rug Periscope", quip: "Submarine periscope poking up through the carpet!" },
      { id: "flamingo", x: 510, y: 432, r: 52, label: "Stand Flamingo", quip: "Pink lawn flamingo nested in the umbrella stand!" },
    ],
  },
  {
    id: "laundromat",
    number: "03",
    name: "Cozy Laundromat",
    subtitle: "8 uninvited guests tumbling on the gentle cycle",
    timeLimit: 120,
    draw: drawLaundromatBase,
    differences: [
      { id: "knight", x: 118, y: 314, r: 52, label: "Spin-Cycle Knight", quip: "A medieval knight is stuck in Washer #1!" },
      { id: "goldfish", x: 300, y: 314, r: 52, label: "Washer Aquarium", quip: "Washer #2 became a goldfish aquarium!" },
      { id: "bear", x: 482, y: 314, r: 52, label: "Shades Grizzly", quip: "A grizzly bear in sunglasses is inside Washer #3!" },
      { id: "cactus", x: 116, y: 140, r: 50, label: "Detergent Cactus", quip: "Blooming saguaro cactus replaced the detergent!" },
      { id: "slot", x: 302, y: 124, r: 52, label: "777 Slot Machine", quip: "Soap dispenser swapped for a jackpot slot machine!" },
      { id: "ufo", x: 484, y: 108, r: 50, label: "Window UFO", quip: "A flying saucer is beaming outside the window!" },
      { id: "icecream", x: 172, y: 458, r: 56, label: "Ice Cream Cart", quip: "Giant triple-scoop cone hijacked the laundry cart!" },
      { id: "robot", x: 438, y: 452, r: 58, label: "Reading Robot", quip: "A retro tin robot is reading on the waiting bench!" },
    ],
  },
  {
    id: "greenhouse",
    number: "04",
    name: "Rooftop Greenhouse",
    subtitle: "8 bizarre specimens sprouting among the ferns",
    timeLimit: 120,
    draw: drawGreenhouseBase,
    differences: [
      { id: "balloon", x: 152, y: 98, r: 52, label: "Hot-Air Balloon", quip: "Striped hot-air balloon drifting past the glass roof!" },
      { id: "chandelier", x: 332, y: 94, r: 52, label: "Crystal Chandelier", quip: "Ballroom chandelier replaced the hanging fern!" },
      { id: "pelican", x: 492, y: 114, r: 48, label: "Shelf Pelican", quip: "A pelican perched where the seed packets belong!" },
      { id: "snowman", x: 114, y: 274, r: 56, label: "Tropical Snowman", quip: "A snowman is somehow chilling in the greenhouse!" },
      { id: "bowling", x: 312, y: 312, r: 56, label: "Bench Bowling", quip: "Bowling ball and pins set up on the potting bench!" },
      { id: "hydrant", x: 494, y: 254, r: 52, label: "Potted Hydrant", quip: "Red street fire hydrant planted in the flower pot!" },
      { id: "treasure", x: 168, y: 478, r: 58, label: "Treasure Chest", quip: "Pirate gold chest swapped for the wheelbarrow!" },
      { id: "alien", x: 456, y: 470, r: 54, label: "Three-Eyed Alien", quip: "A three-eyed alien replaced the garden gnome!" },
    ],
  },
];
