// Lamplight — shared constants: canvas size, scene layout, colours, hotspots, walk speed.
// One place owns every magic number so the scene, the rules and the renderer agree.

export const CANVAS_WIDTH = 1024;
export const CANVAS_HEIGHT = 640;

// The scene (the painted picture) fills the top 520 px; the UI strip takes the bottom 120 px.
export const SCENE_HEIGHT = 520;
export const UI_TOP = 520;
export const GROUND_Y = 500;

// Maren walks along the ground line at this speed, so no crossing takes more than ~3 s.
export const WALK_SPEED = 140;

// Where Maren stands when the game opens: by the hut door.
export const MAREN_START_X = 540;

// The warm, limited palette of the whole game: indigo dusk, amber horizon, dark blue sea.
export const COLOURS = {
  skyTop: '#1b2350',
  skyMid: '#3a3a6e',
  horizon: '#e8955a',
  seaDeep: '#12263f',
  seaLine: '#3f6d8f',
  rock: '#2c2f3a',
  rockLight: '#3d4152',
  lighthouseWhite: '#f2ead8',
  lighthouseRed: '#b8452f',
  lampFrame: '#1a1a22',
  hutWood: '#6b4a2f',
  hutWoodDark: '#54371f',
  hutRoof: '#3c2a1a',
  crateWood: '#8a6a42',
  oilskin: '#f2c230',
  oilskinDark: '#d9a41f',
  skin: '#e8b98d',
  dialogueBg: '#241a10',
  dialogueBorder: '#8a6a42',
  amber: '#f5b942',
  ink: '#fff3dd',
  muted: '#c9b18a',
};

export const INVENTORY_SLOTS = [
  { key: 'oil', x: 736, y: 542, size: 64, label: 'Oil can' },
  { key: 'matches', x: 828, y: 542, size: 64, label: 'Matches' },
];

// The three usable hotspots: where they sit, what they are called, and where Maren
// stands on the ground line to use them. Maren herself is a fourth, moving hotspot.
export const HOTSPOTS = {
  oilCan: { x: 618, y: 414, w: 84, h: 62, label: 'Oil can', groundX: 656 },
  matches: { x: 560, y: 438, w: 56, h: 44, label: 'Matches', groundX: 586 },
  lampRoom: { x: 304, y: 44, w: 112, h: 86, label: 'Lamp room', groundX: 360 },
};

export const MAREN_RADIUS = 44;
export const MAREN_LABEL = 'Maren';
