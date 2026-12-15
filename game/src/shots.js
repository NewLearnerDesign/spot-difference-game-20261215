// Screenshot states. Each is a state real play reaches: the finds,
// chain, score and clock all agree with each other, and the sequence
// moves forward (market -> harbour -> glasshouse -> atlas).

import { createGame } from './engine.js';

function midGame(level, foundCount, chain, score, timeLeft, progress) {
  const game = createGame(level);
  // spread the finds across the panel, as a player's would be
  const order = [...game.lv.diffs].sort((a, b) => (a.x + a.y) - (b.x + b.y));
  const picks = [];
  for (let i = 0; i < foundCount; i++) {
    picks.push(order[Math.floor((i * order.length) / foundCount)]);
  }
  for (const d of picks) game.found.add(d.id);
  game.chain = chain;
  game.bestChain = chain;
  game.chainT = 6.5;
  game.score = score;
  game.timeLeft = timeLeft;
  game.progress = progress;
  return game;
}

export function applyShot(n) {
  if (n === 1) {
    // Cover: Pasar Pagi, level 5 — 7 differences, 3 found, 4 left,
    // chain x3 lit (100+200+300 = 600), clock healthy.
    const game = midGame(4, 3, 3, 600, 107, { 0: 3, 1: 2, 2: 3, 3: 2 });
    game.message = 'CHAIN x3  +300';
    game.messageT = 1.6;
    return game;
  }
  if (n === 2) {
    // Twin Harbour at dusk, level 9 — 9 differences, 2 found, 7 left,
    // magnifier lens open on the twin.
    const game = midGame(8, 2, 2, 300, 128,
      { 0: 3, 1: 2, 2: 3, 3: 3, 4: 2, 5: 2, 6: 3, 7: 1 });
    const target = game.lv.diffs
      .filter((d) => !game.found.has(d.id))
      .sort((a, b) => Math.hypot(a.x - 400, a.y - 340) - Math.hypot(b.x - 400, b.y - 340))[0];
    game.lens = { panel: 1, x: Math.max(110, Math.min(502, target.x)), y: Math.max(110, Math.min(466, target.y)) };
    return game;
  }
  if (n === 3) {
    // The Glasshouse, level 19 — 10 differences, 6 found, 4 left,
    // chain capped at x4 (100+200+300+400+400+400 = 1800).
    const game = midGame(18, 6, 4, 1800, 74,
      Object.fromEntries(Array.from({ length: 18 }, (_, i) => [i, 2 + (i % 2)])));
    game.message = 'CHAIN x4  +400';
    game.messageT = 1.6;
    return game;
  }
  // Shot 4: the atlas itself — six worlds, thirty levels, stars earned.
  const game = createGame(18);
  game.screen = 'atlas';
  game.progress = Object.fromEntries(
    Array.from({ length: 18 }, (_, i) => [i, 2 + (i % 2)]));
  return game;
}
