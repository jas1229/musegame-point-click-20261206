// Lamplight — every line Maren ever says, and which one the current state shows.
// Maren remembers what the player has done: the line changes with the inventory
// and with whether the lamp is oiled or lit.

export const LINES = {
  opening:
    "The lamp's gone out in the storm, and the freighter's due before dark. Take the oil can by the crate — and the matches from the sill. The lamp room's waiting.",
  gotOil: 'Good — the oil. Now the matches, on the windowsill.',
  gotBoth: "That's the pair. Up the stairs, and mind the last step — it creaks.",
  alreadyOil: "The crate's empty now — the oil's in your pocket.",
  alreadyMatches: 'The sill’s bare — the matches are with you.',
  lampDark: "The lamp room's dark. It needs oil first, then a light.",
  lampNeedsOil: "No oil yet — the wick's dry. Oil first.",
  lampOiled: "The lamp's oiled. Now it needs a light — the matches.",
  lampLit: "There she is. The beam's back — the freighter will see us. You did that, keeper.",
  lampAlreadyLit: "The beam's already sweeping — the freighter will see us tonight.",
};

export const END_TITLE = 'The End — the beam is back.';
export const END_SUB = 'The freighter answers with a light. Lamplight.';

// lineFor(state) is the line Maren gives when the player clicks on her: the
// memory line for the state the player is in.
export function lineFor(state) {
  if (state.lit) return LINES.lampLit;
  if (state.hasOil && state.hasMatches) return LINES.gotBoth;
  if (state.hasOil) return LINES.gotOil;
  return LINES.opening;
}
