// Lamplight — the four staged screenshots: deterministic states for ?shot=.
// A point-and-click has no autopilot, so each shot sets the state directly:
// inventory, flags, Maren's spot, the dialogue line and the beam angle. The
// main loop renders one frozen frame for a shot, so the image never drifts.

import { LINES } from './dialogue.js';

// stageShot(name, world) puts the world into the named shot's state.
export function stageShot(name, world) {
  if (name === 'start') {
    // The opening: Maren by the hut door, her first line, both slots empty,
    // the lamp out and the freighter on the horizon.
    world.dialogue = LINES.opening;
    return;
  }
  if (name === 'ready') {
    // The cover: both objects in hand, the "That's the pair." line, Maren
    // mid-scene on her way to the stairs, every hotspot label forced on,
    // and the lamp room still dark — the goal still visible.
    world.hasOil = true;
    world.hasMatches = true;
    world.dialogue = LINES.gotBoth;
    world.marenX = 470;
    world.labelsForced = true;
    return;
  }
  if (name === 'light') {
    // The lamp igniting: the glass glowing warm, the beam just starting to
    // sweep, the freighter answering, both items dimmed as used.
    world.hasOil = true;
    world.hasMatches = true;
    world.oiled = true;
    world.lit = true;
    world.usedOil = true;
    world.usedMatches = true;
    world.freighterAnswered = true;
    world.beamAngle = -0.22;
    world.time = 1.2;
    world.litAt = 0;
    world.dialogue = LINES.lampLit;
    return;
  }
  if (name === 'end') {
    // The ending: the beam sweeping, the freighter's light answering,
    // and the end banner over the scene.
    world.hasOil = true;
    world.hasMatches = true;
    world.oiled = true;
    world.lit = true;
    world.usedOil = true;
    world.usedMatches = true;
    world.freighterAnswered = true;
    world.endBanner = true;
    world.beamAngle = -0.1;
    world.time = 2.4;
    world.litAt = 0;
    world.dialogue = LINES.lampLit;
    return;
  }
  // An unknown ?shot= is ignored: the game just starts.
}
