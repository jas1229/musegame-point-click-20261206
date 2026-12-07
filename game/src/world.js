// Lamplight — the game state and its rules. No drawing and no browser calls here:
// this file only knows what Maren has, where she is, and what happens when the
// player uses something. The renderer reads this state; input calls these actions.

import { GROUND_Y, HOTSPOTS, MAREN_START_X, WALK_SPEED } from './config.js';
import { LINES, lineFor } from './dialogue.js';

// createWorld() starts a fresh game: Maren by the hut door, the lamp dark,
// both inventory slots empty, the opening line showing.
export function createWorld() {
  return {
    marenX: MAREN_START_X,
    walkTargetX: null,
    pendingAction: null,
    walking: false,
    bobPhase: 0,
    hasOil: false,
    hasMatches: false,
    oiled: false,
    lit: false,
    usedOil: false,
    usedMatches: false,
    selected: null,
    dialogue: LINES.opening,
    beamAngle: -0.4,
    time: 0,
    litAt: null,
    freighterAnswered: false,
    endBanner: false,
    labelsForced: false,
    hovered: null,
    lastEvent: null,
    stars: [],
  };
}

// step(world, dt) advances the walk and, once lit, the beam and the ending.
// Called once per animation frame with the seconds since the last frame.
export function step(world, dt) {
  world.time += dt;
  if (world.walkTargetX !== null) {
    const dx = world.walkTargetX - world.marenX;
    const stride = WALK_SPEED * dt;
    if (Math.abs(dx) <= stride) {
      world.marenX = world.walkTargetX;
      world.walkTargetX = null;
      world.walking = false;
      const action = world.pendingAction;
      world.pendingAction = null;
      if (action) action(world);
    } else {
      world.marenX += Math.sign(dx) * stride;
      world.walking = true;
      world.bobPhase += dt * 10;
    }
  }
  if (world.lit) {
    // The beam sweeps low across the sea, from just under the horizon down
    // to the water, never up into the sky.
    world.beamAngle = -0.15 + Math.sin(world.time * 0.45) * 0.35;
    if (world.litAt !== null) {
      const sinceLit = world.time - world.litAt;
      if (sinceLit > 0.8) world.freighterAnswered = true;
      if (sinceLit > 1.6) world.endBanner = true;
    }
  }
}

// walkToHotspot(world, key) sends Maren to a hotspot and runs its action when
// she arrives — walking and using answer at once.
export function walkToHotspot(world, key) {
  const spot = HOTSPOTS[key];
  if (!spot) return;
  world.pendingAction = HOTSPOT_ACTIONS[key];
  world.walkTargetX = spot.groundX;
  if (Math.abs(world.marenX - spot.groundX) < 1) {
    // Already standing there: the action fires on the next step.
    world.walkTargetX = spot.groundX;
  }
}

// talkToMaren(world) is what clicking Maren does: she says the line for the
// state the player is in — she remembers what has been done.
export function talkToMaren(world) {
  world.dialogue = lineFor(world);
  world.lastEvent = 'talk';
}

// selectItem(world, key) picks an inventory item (or unpicks it if already picked).
export function selectItem(world, key) {
  if (key !== 'oil' && key !== 'matches') return;
  const ownsIt = key === 'oil' ? world.hasOil : world.hasMatches;
  if (!ownsIt) return;
  world.selected = world.selected === key ? null : key;
  world.lastEvent = 'select';
}

export function deselectItem(world) {
  world.selected = null;
}

// itemForLamp(world) is the item the lamp room would use: the selected one, or,
// with nothing selected, the next thing the lamp still needs — oil first, then a light.
export function itemForLamp(world) {
  if (world.selected) return world.selected;
  return world.oiled ? 'matches' : 'oil';
}

// useLampRoom(world) is the goal: oil the lamp, then light it. The matches alone
// do nothing without oil, and the oil alone does nothing without a light — the
// puzzle is solved from the story, not by combining everything with everything.
export function useLampRoom(world) {
  if (world.lit) {
    world.dialogue = LINES.lampAlreadyLit;
    world.lastEvent = 'talk';
    return;
  }
  const item = itemForLamp(world);
  if (item === 'oil') {
    if (!world.hasOil) {
      world.dialogue = world.hasMatches ? LINES.lampNeedsOil : LINES.lampDark;
      world.lastEvent = 'talk';
      return;
    }
    world.oiled = true;
    world.usedOil = true;
    world.selected = world.hasMatches ? 'matches' : null;
    world.dialogue = LINES.lampOiled;
    world.lastEvent = 'use';
    return;
  }
  // item === 'matches'
  if (!world.oiled) {
    world.dialogue = LINES.lampNeedsOil;
    world.lastEvent = 'talk';
    return;
  }
  if (!world.hasMatches) {
    world.dialogue = LINES.lampOiled;
    world.lastEvent = 'talk';
    return;
  }
  world.lit = true;
  world.usedMatches = true;
  world.selected = null;
  world.litAt = world.time;
  world.dialogue = LINES.lampLit;
  world.lastEvent = 'light';
}

function takeOil(world) {
  if (world.hasOil) {
    world.dialogue = LINES.alreadyOil;
    world.lastEvent = 'talk';
    return;
  }
  world.hasOil = true;
  world.dialogue = LINES.gotOil;
  world.lastEvent = 'pickup';
}

function takeMatches(world) {
  if (world.hasMatches) {
    world.dialogue = LINES.alreadyMatches;
    world.lastEvent = 'talk';
    return;
  }
  world.hasMatches = true;
  world.dialogue = LINES.gotBoth;
  world.lastEvent = 'pickup';
}

const HOTSPOT_ACTIONS = {
  oilCan: takeOil,
  matches: takeMatches,
  lampRoom: useLampRoom,
};

// groundY is exported for the renderer and input so the ground line stays one number.
export const groundY = GROUND_Y;
