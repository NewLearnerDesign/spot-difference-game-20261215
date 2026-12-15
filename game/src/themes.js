// Twin Atlas — the six worlds. Every world is a different place with its
// own architecture (stalls, dock, shelves, glasshouse, platform, barn),
// not one template in six palettes. Objects are drawn large (never under
// ~46px on a 600px panel) so a difference survives a thumbnail.

export const INK = '#26304a';

export const WORLDS = [
  {
    id: 'pasar', name: 'PASAR PAGI', sub: 'the morning market',
    sky: ['#ffd9a0', '#fff3d6'], ground: '#b5654d', accent: '#e4572e',
    frame: '#7a3b2e', backdrop: 'market',
    kinds: ['lantern', 'crate', 'umbrella', 'cat', 'teapot', 'jar', 'cake', 'hat',
      'bird', 'flowerpot', 'bell', 'basket', 'apple', 'bottle', 'kite', 'mug'],
  },
  {
    id: 'harbour', name: 'TWIN HARBOUR', sub: 'boats at dusk',
    sky: ['#35507e', '#e88ca0'], ground: '#2e5f73', accent: '#ffb454',
    frame: '#1d3550', backdrop: 'harbour',
    kinds: ['boat', 'fish', 'buoy', 'shell', 'starfish', 'lantern', 'seagull',
      'crate', 'bottle', 'anchor', 'hat', 'cat', 'bell', 'kite', 'mug', 'jar'],
  },
  {
    id: 'kitchen', name: "GRANDMA'S KITCHEN", sub: 'shelves of secrets',
    sky: ['#f7e3c3', '#fdf6e9'], ground: '#a9714b', accent: '#c94f4f',
    frame: '#6e4630', backdrop: 'kitchen',
    kinds: ['teapot', 'jar', 'cake', 'mug', 'clock', 'book', 'bottle', 'apple',
      'bread', 'egg', 'cat', 'flowerpot', 'bell', 'basket', 'hat', 'lantern'],
  },
  {
    id: 'glasshouse', name: 'THE GLASSHOUSE', sub: 'a garden under glass',
    sky: ['#bfe8d8', '#f2fbef'], ground: '#4e7d4a', accent: '#e56aa0',
    frame: '#2f5d3a', backdrop: 'glasshouse',
    kinds: ['flowerpot', 'sunflower', 'butterfly', 'bee', 'mushroom', 'wateringcan',
      'bird', 'cat', 'jar', 'basket', 'apple', 'lantern', 'egg', 'kite', 'mug', 'bell'],
  },
  {
    id: 'station', name: 'MIDNIGHT STATION', sub: 'the last train home',
    sky: ['#232a4d', '#4a4e7e'], ground: '#33395e', accent: '#ffd166',
    frame: '#171d38', backdrop: 'station',
    kinds: ['clock', 'suitcase', 'hat', 'lantern', 'book', 'mug', 'cat', 'bell',
      'umbrella', 'bottle', 'key', 'bird', 'basket', 'cake', 'balloon', 'jar'],
  },
  {
    id: 'farm', name: 'SUNRISE FARM', sub: 'first light on the fields',
    sky: ['#ffe3a3', '#fff7dd'], ground: '#7fa653', accent: '#e4572e',
    frame: '#4c6b35', backdrop: 'farm',
    kinds: ['pumpkin', 'sunflower', 'egg', 'milk', 'basket', 'apple', 'cat',
      'bird', 'wateringcan', 'crate', 'hat', 'bee', 'flowerpot', 'bread', 'kite', 'bell'],
  },
];

// Bright, mutually distant colours. A "colour" difference swaps one of
// these for a far-away entry, so it reads at a glance, never as a tint.
export const PALETTE = ['#e4572e', '#2a9d8f', '#e9c46a', '#7b5ea7', '#ef476f',
  '#118ab2', '#6abf4b', '#f4845f', '#4361ee', '#d62828'];

export const LEVELS_PER_WORLD = 5;
export const LEVEL_COUNT = WORLDS.length * LEVELS_PER_WORLD;

// 5,5,6,6,7,7,8,8,9,9, then 10 to the end: 270 in all.
export function differencesForLevel(level) {
  return Math.min(10, 5 + Math.floor(level / 2));
}
export function totalDifferences() {
  let n = 0;
  for (let i = 0; i < LEVEL_COUNT; i++) n += differencesForLevel(i);
  return n;
}
export function worldOfLevel(level) {
  return WORLDS[Math.floor(level / LEVELS_PER_WORLD)];
}
export function timeForLevel(level) {
  return 210 - Math.min(90, level * 3); // 3:30 down to 2:00
}
export function crowdForLevel(level) {
  return 18 + Math.min(4, Math.floor(level / 4)); // 18..22 objects; spare shelves stay empty for "extra" diffs
}
