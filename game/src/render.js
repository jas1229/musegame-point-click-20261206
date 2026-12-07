// Lamplight — all canvas drawing: the dusk scene, Maren, the hotspots, the
// dialogue box, the inventory strip and the end banner. All art is drawn in code
// with Canvas 2D; nothing is loaded from outside the game.

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  SCENE_HEIGHT,
  UI_TOP,
  GROUND_Y,
  COLOURS,
  HOTSPOTS,
  INVENTORY_SLOTS,
  MAREN_LABEL,
} from './config.js';
import { END_TITLE, END_SUB } from './dialogue.js';

// render(ctx, world) draws one whole frame: scene, then UI strip, then banner.
export function render(ctx, world) {
  drawSky(ctx, world);
  drawSea(ctx, world);
  drawFreighter(ctx, world);
  drawRocks(ctx);
  drawLighthouse(ctx, world);
  drawHut(ctx, world);
  drawCrate(ctx, world);
  drawGull(ctx);
  if (world.lit) drawBeam(ctx, world);
  drawMaren(ctx, world);
  drawHotspotOverlays(ctx, world);
  drawUiStrip(ctx, world);
  if (world.endBanner) drawEndBanner(ctx);
  drawTitle(ctx);
}

function drawSky(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, COLOURS.skyTop);
  sky.addColorStop(0.6, COLOURS.skyMid);
  sky.addColorStop(1, COLOURS.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 390);
  // Early stars, placed by the seeded RNG so every render agrees.
  ctx.fillStyle = 'rgba(255, 255, 240, 0.85)';
  for (const star of world.stars) {
    ctx.fillRect(star.x, star.y, star.size, star.size);
  }
  // A low pale moon.
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath();
  ctx.arc(880, 88, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(210, 195, 160, 0.7)';
  ctx.beginPath();
  ctx.arc(872, 82, 5, 0, Math.PI * 2);
  ctx.arc(890, 96, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawSea(ctx, world) {
  const sea = ctx.createLinearGradient(0, 380, 0, SCENE_HEIGHT);
  sea.addColorStop(0, '#1c3a58');
  sea.addColorStop(1, COLOURS.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 380, CANVAS_WIDTH, SCENE_HEIGHT - 380);
  // Three lighter wave lines, gently rippled.
  ctx.strokeStyle = COLOURS.seaLine;
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row++) {
    const y = 408 + row * 34;
    ctx.beginPath();
    for (let x = 0; x <= CANVAS_WIDTH; x += 16) {
      const yy = y + Math.sin(x / 90 + row * 2 + world.time * 0.6) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // A warm reflection of the horizon.
  ctx.fillStyle = 'rgba(232, 149, 90, 0.18)';
  ctx.fillRect(0, 382, CANVAS_WIDTH, 10);
}

function drawFreighter(ctx, world) {
  const x = 818;
  const y = 392;
  ctx.fillStyle = '#0d1a2b';
  ctx.fillRect(x, y, 92, 14);
  ctx.fillRect(x + 18, y - 12, 34, 12);
  ctx.fillRect(x + 56, y - 8, 6, 8);
  if (world.freighterAnswered) {
    // The freighter answers the beam with a bright light of its own.
    const glow = ctx.createRadialGradient(x + 46, y - 16, 2, x + 46, y - 16, 26);
    glow.addColorStop(0, 'rgba(255, 220, 140, 0.95)');
    glow.addColorStop(1, 'rgba(255, 220, 140, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + 46, y - 16, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(x + 46, y - 16, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(x + 46, y - 16, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRocks(ctx) {
  ctx.fillStyle = COLOURS.rock;
  // Rocks at the lighthouse base and along the bottom of the scene.
  rockShape(ctx, [[250, 520], [268, 486], [300, 492], [330, 478], [368, 490], [404, 482], [438, 494], [460, 520]]);
  rockShape(ctx, [[0, 520], [0, 496], [60, 484], [120, 494], [180, 486], [220, 500], [240, 520]]);
  rockShape(ctx, [[700, 520], [730, 492], [790, 500], [850, 488], [920, 498], [1000, 490], [1024, 500], [1024, 520]]);
  ctx.fillStyle = COLOURS.rockLight;
  ctx.fillRect(300, 492, 26, 5);
  ctx.fillRect(760, 496, 30, 5);
}

function rockShape(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function drawLighthouse(ctx, world) {
  // The tower: a white taper with one red band, the clear focal point of the scene.
  ctx.fillStyle = COLOURS.lighthouseWhite;
  ctx.beginPath();
  ctx.moveTo(300, GROUND_Y);
  ctx.lineTo(322, 130);
  ctx.lineTo(398, 130);
  ctx.lineTo(420, GROUND_Y);
  ctx.closePath();
  ctx.fill();
  // Red band.
  ctx.fillStyle = COLOURS.lighthouseRed;
  ctx.beginPath();
  ctx.moveTo(308, 336);
  ctx.lineTo(314, 300);
  ctx.lineTo(406, 300);
  ctx.lineTo(412, 336);
  ctx.closePath();
  ctx.fill();
  // Soft shading on the tower's right edge.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.10)';
  ctx.beginPath();
  ctx.moveTo(398, 130);
  ctx.lineTo(420, GROUND_Y);
  ctx.lineTo(392, GROUND_Y);
  ctx.lineTo(378, 130);
  ctx.closePath();
  ctx.fill();
  // Door at the base.
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.moveTo(348, GROUND_Y);
  ctx.lineTo(348, 452);
  ctx.quadraticCurveTo(363, 438, 378, 452);
  ctx.lineTo(378, GROUND_Y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLOURS.amber;
  ctx.fillRect(372, 474, 4, 4);
  drawLampRoom(ctx, world);
}

function drawLampRoom(ctx, world) {
  const x = 312;
  const y = 52;
  const w = 96;
  const h = 78;
  if (world.lit) {
    // Warm glow spilling out of the lit glass.
    const glow = ctx.createRadialGradient(360, 90, 8, 360, 90, 120);
    glow.addColorStop(0, 'rgba(255, 205, 110, 0.55)');
    glow.addColorStop(1, 'rgba(255, 205, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(360, 90, 120, 0, Math.PI * 2);
    ctx.fill();
  }
  // Gallery rail and roof.
  ctx.fillStyle = COLOURS.lampFrame;
  ctx.fillRect(x - 6, y + h, w + 12, 6);
  ctx.beginPath();
  ctx.moveTo(x - 8, y);
  ctx.lineTo(x + w / 2, y - 18);
  ctx.lineTo(x + w + 8, y);
  ctx.closePath();
  ctx.fill();
  // Glass panes: dark while the lamp is out, warm while it burns.
  ctx.fillStyle = world.lit ? '#ffd27a' : '#20242e';
  if (world.oiled && !world.lit) ctx.fillStyle = '#2e2a1e';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = COLOURS.lampFrame;
  ctx.fillRect(x + 30, y, 4, h);
  ctx.fillRect(x + 62, y, 4, h);
  ctx.fillRect(x, y + 36, w, 4);
  ctx.strokeStyle = COLOURS.lampFrame;
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  if (world.lit) {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(360, 90, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBeam(ctx, world) {
  // A translucent beam sweeping across the sea from the lamp room.
  ctx.save();
  ctx.translate(360, 90);
  ctx.rotate(world.beamAngle);
  const beam = ctx.createLinearGradient(0, 0, 680, 0);
  beam.addColorStop(0, 'rgba(255, 214, 130, 0.5)');
  beam.addColorStop(1, 'rgba(255, 214, 130, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(680, -70);
  ctx.lineTo(680, 70);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHut(ctx, world) {
  // Wooden hut right of the lighthouse; the matches sit on its windowsill.
  ctx.fillStyle = COLOURS.hutWood;
  ctx.fillRect(480, 430, 140, 70);
  ctx.fillStyle = COLOURS.hutRoof;
  ctx.beginPath();
  ctx.moveTo(470, 432);
  ctx.lineTo(550, 398);
  ctx.lineTo(630, 432);
  ctx.closePath();
  ctx.fill();
  // Plank lines.
  ctx.strokeStyle = COLOURS.hutWoodDark;
  ctx.lineWidth = 1;
  for (let y = 448; y < 500; y += 16) {
    ctx.beginPath();
    ctx.moveTo(480, y);
    ctx.lineTo(620, y);
    ctx.stroke();
  }
  // Door.
  ctx.fillStyle = '#2e2013';
  ctx.fillRect(516, 452, 42, 48);
  ctx.fillStyle = COLOURS.amber;
  ctx.fillRect(550, 476, 4, 4);
  // Window with a sill.
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(572, 444, 34, 28);
  ctx.strokeStyle = COLOURS.hutWoodDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(572, 444, 34, 28);
  ctx.beginPath();
  ctx.moveTo(589, 444);
  ctx.lineTo(589, 472);
  ctx.moveTo(572, 458);
  ctx.lineTo(606, 458);
  ctx.stroke();
  ctx.fillStyle = COLOURS.hutWoodDark;
  ctx.fillRect(568, 472, 42, 5);
  if (!world.hasMatches) drawMatchesIcon(ctx, 588, 462, 1);
}

function drawCrate(ctx, world) {
  // Wooden crate by the hut door; the oil can sits on it.
  ctx.fillStyle = COLOURS.crateWood;
  ctx.fillRect(630, 465, 60, 40);
  ctx.strokeStyle = '#6b4f2c';
  ctx.lineWidth = 2;
  ctx.strokeRect(630, 465, 60, 40);
  ctx.beginPath();
  ctx.moveTo(630, 465);
  ctx.lineTo(690, 505);
  ctx.moveTo(690, 465);
  ctx.lineTo(630, 505);
  ctx.stroke();
  if (!world.hasOil) drawOilCanIcon(ctx, 660, 448, 1);
}

function drawGull(ctx) {
  // A gull perched on a rock at the left, a simple dark shape.
  ctx.fillStyle = '#1c1f2a';
  ctx.beginPath();
  ctx.ellipse(120, 482, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(132, 474, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(136, 474);
  ctx.lineTo(144, 476);
  ctx.lineTo(136, 478);
  ctx.closePath();
  ctx.fill();
}

function drawMaren(ctx, world) {
  // Maren, the lighthouse keeper: a short round figure in a yellow oilskin coat
  // and a sou'wester hat, holding an unlit lantern. She reads by silhouette.
  const x = world.marenX;
  const bob = world.walking ? -Math.abs(Math.sin(world.bobPhase)) * 4 : 0;
  const feet = GROUND_Y + bob * 0.4;
  ctx.save();
  ctx.translate(x, 0);
  if (world.walking) ctx.rotate(Math.sin(world.bobPhase) * 0.03);
  // Coat: a round yellow bell.
  ctx.fillStyle = COLOURS.oilskin;
  ctx.beginPath();
  ctx.moveTo(-24, feet);
  ctx.quadraticCurveTo(-28, feet - 52, -14, feet - 58);
  ctx.lineTo(14, feet - 58);
  ctx.quadraticCurveTo(28, feet - 52, 24, feet);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLOURS.oilskinDark;
  ctx.fillRect(-24, feet - 12, 48, 4);
  // Buttons.
  ctx.fillStyle = '#7a5a10';
  ctx.fillRect(-2, feet - 46, 4, 4);
  ctx.fillRect(-2, feet - 32, 4, 4);
  // Head and sou'wester hat with its wide brim.
  ctx.fillStyle = COLOURS.skin;
  ctx.beginPath();
  ctx.arc(0, feet - 68, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLOURS.oilskin;
  ctx.beginPath();
  ctx.ellipse(0, feet - 76, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, feet - 78, 13, Math.PI, 0);
  ctx.fill();
  // The unlit lantern in her right hand.
  ctx.fillStyle = '#1a1a22';
  ctx.fillRect(24, feet - 34, 12, 18);
  ctx.strokeStyle = '#1a1a22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(30, feet - 36, 6, Math.PI, 0);
  ctx.stroke();
  ctx.restore();
}

function drawHotspotOverlays(ctx, world) {
  const pulse = 0.45 + 0.25 * Math.sin(world.time * 3);
  for (const key of Object.keys(HOTSPOTS)) {
    const spot = HOTSPOTS[key];
    const taken =
      (key === 'oilCan' && world.hasOil) || (key === 'matches' && world.hasMatches);
    const showLabel = world.labelsForced || world.hovered === key;
    if (!taken) {
      ctx.save();
      ctx.globalAlpha = world.hovered === key ? 0.95 : pulse;
      ctx.strokeStyle = COLOURS.amber;
      ctx.lineWidth = world.hovered === key ? 3 : 2;
      roundRect(ctx, spot.x - 4, spot.y - 4, spot.w + 8, spot.h + 8, 8);
      ctx.stroke();
      ctx.restore();
    }
    if (showLabel) drawLabelTag(ctx, spot.label, spot.x + spot.w / 2, spot.y - 10);
  }
  // Maren's own ring and label.
  const marenHovered = world.hovered === 'maren';
  if (marenHovered || world.labelsForced) {
    ctx.save();
    ctx.globalAlpha = marenHovered ? 0.95 : pulse;
    ctx.strokeStyle = COLOURS.amber;
    ctx.lineWidth = marenHovered ? 3 : 2;
    ctx.beginPath();
    ctx.arc(world.marenX, GROUND_Y - 42, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    drawLabelTag(ctx, MAREN_LABEL, world.marenX, GROUND_Y - 104);
  }
}

function drawLabelTag(ctx, text, cx, topY) {
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(text).width + 18;
  const x = Math.max(4, Math.min(CANVAS_WIDTH - w - 4, cx - w / 2));
  const y = Math.max(4, topY - 22);
  ctx.fillStyle = COLOURS.amber;
  roundRect(ctx, x, y, w, 22, 11);
  ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 12);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawUiStrip(ctx, world) {
  // The dark wooden bar across the bottom: dialogue on the left, inventory on the right.
  ctx.fillStyle = COLOURS.dialogueBg;
  ctx.fillRect(0, UI_TOP, CANVAS_WIDTH, CANVAS_HEIGHT - UI_TOP);
  ctx.fillStyle = COLOURS.amber;
  ctx.fillRect(0, UI_TOP, CANVAS_WIDTH, 2);
  drawDialogueBox(ctx, world);
  drawInventoryStrip(ctx, world);
}

function drawDialogueBox(ctx, world) {
  ctx.fillStyle = '#1c130b';
  roundRect(ctx, 16, 536, 684, 88, 10);
  ctx.fill();
  ctx.strokeStyle = COLOURS.dialogueBorder;
  ctx.lineWidth = 2;
  roundRect(ctx, 16, 536, 684, 88, 10);
  ctx.stroke();
  ctx.fillStyle = COLOURS.amber;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('Maren', 32, 560);
  ctx.fillStyle = COLOURS.ink;
  ctx.font = '20px Georgia, serif';
  const lines = wrapLines(ctx, world.dialogue, 652);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 32, 588 + i * 26);
  });
}

function drawInventoryStrip(ctx, world) {
  ctx.fillStyle = COLOURS.muted;
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('I N V E N T O R Y', 736, 534);
  for (const slot of INVENTORY_SLOTS) {
    const owned = slot.key === 'oil' ? world.hasOil : world.hasMatches;
    const used = slot.key === 'oil' ? world.usedOil : world.usedMatches;
    const selected = world.selected === slot.key;
    ctx.save();
    ctx.fillStyle = '#17100a';
    roundRect(ctx, slot.x, slot.y, slot.size, slot.size, 8);
    ctx.fill();
    ctx.setLineDash(owned ? [] : [5, 4]);
    ctx.strokeStyle = selected ? COLOURS.amber : COLOURS.dialogueBorder;
    ctx.lineWidth = selected ? 3 : 2;
    roundRect(ctx, slot.x, slot.y, slot.size, slot.size, 8);
    ctx.stroke();
    ctx.setLineDash([]);
    if (owned) {
      ctx.globalAlpha = used ? 0.35 : 1;
      if (slot.key === 'oil') drawOilCanIcon(ctx, slot.x + 32, slot.y + 30, 1.1);
      else drawMatchesIcon(ctx, slot.x + 32, slot.y + 30, 1.6);
      ctx.globalAlpha = 1;
      if (used) {
        ctx.strokeStyle = COLOURS.amber;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(slot.x + 44, slot.y + 46);
        ctx.lineTo(slot.x + 51, slot.y + 53);
        ctx.lineTo(slot.x + 60, slot.y + 40);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = COLOURS.muted;
      ctx.font = '20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('—', slot.x + 32, slot.y + 40);
      ctx.textAlign = 'left';
    }
    ctx.fillStyle = COLOURS.muted;
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(slot.label, slot.x + 32, slot.y + 80);
    ctx.textAlign = 'left';
    ctx.restore();
  }
}

function drawEndBanner(ctx) {
  ctx.fillStyle = 'rgba(16, 10, 6, 0.72)';
  roundRect(ctx, 212, 196, 600, 104, 12);
  ctx.fill();
  ctx.strokeStyle = COLOURS.amber;
  ctx.lineWidth = 2;
  roundRect(ctx, 212, 196, 600, 104, 12);
  ctx.stroke();
  ctx.fillStyle = COLOURS.ink;
  ctx.font = 'bold 32px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(END_TITLE, 512, 240);
  ctx.fillStyle = COLOURS.muted;
  ctx.font = '18px Georgia, serif';
  ctx.fillText(END_SUB, 512, 274);
  ctx.textAlign = 'left';
}

function drawTitle(ctx) {
  ctx.fillStyle = 'rgba(255, 243, 221, 0.8)';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('L A M P L I G H T', 16, 30);
}

// drawOilCanIcon draws the red oil can, centred on (cx, cy) at the given scale.
export function drawOilCanIcon(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#c23b2a';
  roundRect(ctx, -12, -8, 24, 18, 4);
  ctx.fill();
  ctx.fillStyle = '#8f2a1e';
  ctx.beginPath();
  ctx.moveTo(12, -4);
  ctx.lineTo(22, -12);
  ctx.lineTo(22, -6);
  ctx.lineTo(12, 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8f2a1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -12, 7, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#f5b942';
  ctx.fillRect(-8, 2, 16, 3);
  ctx.restore();
}

// drawMatchesIcon draws the matchbox with one match sticking out.
export function drawMatchesIcon(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(-13, -6, 26, 14);
  ctx.fillStyle = '#c23b2a';
  ctx.fillRect(-13, -6, 26, 5);
  ctx.fillStyle = '#7a5a10';
  ctx.fillRect(6, -16, 3, 12);
  ctx.fillStyle = '#c23b2a';
  ctx.beginPath();
  ctx.arc(7.5, -17, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}
