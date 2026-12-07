// Lamplight — boot: canvas setup, the game loop, ?shot= + ?seed= handling.
// The game is static files under game/ with no build step and no network request.

import { CANVAS_WIDTH, CANVAS_HEIGHT } from './config.js';
import { makeRandom } from './random.js';
import { createWorld, step } from './world.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';
import { SoundBank } from './sound.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || '1') || 1;
const shot = params.get('shot');

const world = createWorld();
const rng = makeRandom(seed);

// The early stars are placed by the seeded RNG, so the same ?seed= always
// draws the same sky.
for (let i = 0; i < 42; i++) {
  world.stars.push({
    x: 20 + rng() * (CANVAS_WIDTH - 40),
    y: 8 + rng() * 190,
    size: rng() < 0.25 ? 2 : 1,
  });
}

const sounds = new SoundBank();
canvas.addEventListener('pointerdown', () => sounds.ensure(), { once: true });
attachInput(canvas, world, (eventName) => {
  if (eventName) sounds.play(eventName);
});

// The world is exposed for play-testing in the browser console.
window.__lamplight = { world, canvas };

if (shot) {
  // A staged screenshot: set the state, draw one frozen frame, and stop.
  // Nothing animates, so the image is the same every time it is taken.
  stageShot(shot, world);
  render(ctx, world);
  document.title = `Lamplight — ${shot}`;
} else {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    step(world, dt);
    render(ctx, world);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

const status = document.getElementById('status');
if (status) status.textContent = 'Lamplight: a point and click game. Click the oil can, the matches, then the lamp room.';
