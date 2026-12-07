// Lamplight — mouse, touch and keyboard input: clicking a hotspot sends Maren
// there and uses it when she arrives, clicking Maren talks to her, clicking an
// inventory slot selects it, and hovering names what answers back.

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  GROUND_Y,
  HOTSPOTS,
  INVENTORY_SLOTS,
  MAREN_RADIUS,
} from './config.js';
import { deselectItem, selectItem, talkToMaren, walkToHotspot } from './world.js';

// attachInput(canvas, world, onEvent) wires the canvas up. onEvent(name) is
// called with 'pickup' | 'use' | 'light' | 'talk' | 'select' when the world
// reports one, so the caller can play the matching sound.
export function attachInput(canvas, world, onEvent) {
  canvas.addEventListener('click', (event) => {
    const point = toCanvasPoint(canvas, event);
    if (clickInventory(world, point)) return;
    const hit = hitTest(world, point);
    if (hit === 'maren') {
      talkToMaren(world);
    } else if (hit) {
      walkToHotspot(world, hit);
    } else {
      deselectItem(world);
    }
    if (onEvent) onEvent(world.lastEvent);
  });

  canvas.addEventListener('mousemove', (event) => {
    const point = toCanvasPoint(canvas, event);
    const hit = hitTest(world, point);
    const overSlot = INVENTORY_SLOTS.some((slot) => inRect(point, slotRect(slot)));
    world.hovered = hit;
    canvas.style.cursor = hit || overSlot ? 'pointer' : 'default';
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === '1') selectItem(world, 'oil');
    else if (event.key === '2') selectItem(world, 'matches');
    else if (event.key === 'Escape') deselectItem(world);
    else return;
    if (onEvent) onEvent(world.lastEvent);
  });
}

// toCanvasPoint converts a mouse event to canvas pixels, whatever size the
// canvas is shown at on the page.
function toCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

// hitTest(world, point) names what the point is over: 'maren', a hotspot key,
// or null. Maren is checked first — she walks in front of the hut.
function hitTest(world, point) {
  const dx = point.x - world.marenX;
  const dy = point.y - (GROUND_Y - 42);
  if (dx * dx + dy * dy <= MAREN_RADIUS * MAREN_RADIUS) return 'maren';
  for (const key of Object.keys(HOTSPOTS)) {
    const spot = HOTSPOTS[key];
    if (inRect(point, spot)) return key;
  }
  return null;
}

// clickInventory(world, point) selects the slot clicked, if any.
function clickInventory(world, point) {
  for (const slot of INVENTORY_SLOTS) {
    if (inRect(point, slotRect(slot))) {
      selectItem(world, slot.key);
      return true;
    }
  }
  return false;
}

function slotRect(slot) {
  return { x: slot.x, y: slot.y, w: slot.size, h: slot.size };
}

function inRect(point, rect) {
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.w &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.h
  );
}
