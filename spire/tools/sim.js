// Balance simulator. Plays full auto runs headlessly and prints the wave each run reached.
// Usage: node spire/tools/sim.js [sector 0-4] [coins,coins,...] [runs per budget]
// Example: node spire/tools/sim.js 0 0,100,500,2000,10000 3
// "coins" is how many Workshop coins are spent (greedily, cheapest first) before the run.
// Needs Playwright (preinstalled in Claude Code cloud sessions: require('playwright')).
const path = require('path');
const { chromium } = require('playwright');
const sec = +(process.argv[2] || 0);
const budgets = (process.argv[3] || '0,100,500,2000,10000').split(',').map(Number);
const runs = +(process.argv[4] || 2);
const url = 'file://' + path.resolve(__dirname, '../index.html') + '?sim';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(url);
  await p.waitForTimeout(300);
  for (const c of budgets) {
    const waves = [];
    for (let i = 0; i < runs; i++) waves.push((await p.evaluate(([c, s]) => window.__sim(c, 200, { sec: s }), [c, sec])).wave);
    console.log(`sector ${sec}  coins ${c}  waves ${waves.join(' / ')}`);
  }
  if (errs.length) console.log('page errors:', errs.slice(0, 5));
  await b.close();
})();
