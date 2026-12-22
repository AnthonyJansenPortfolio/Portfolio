// Playthrough simulator. Plays the whole game on full auto: tries the next uncleared sector, banks and spends the coins, repeats.
// Prints tries per clear (A1.2 = Ascension 1, sector 2), final boss fight length at 1x, and when every capped Workshop upgrade is maxed.
// Usage: node spire/tools/campaign.js [last Ascension 0-5] [max runs] [playthroughs] [file with a SPIRE1: save code to start from]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const [, , asc = 0, max = 60, n = 3, file] = process.argv;
const save = file ? JSON.parse(Buffer.from(fs.readFileSync(file, 'utf8').trim().slice(7), 'base64').toString()) : null;
(async () => {
  const b = await chromium.launch();
  await Promise.all(Array.from({ length: +n }, async () => {
    const p = await b.newPage();
    p.on('pageerror', e => console.log('page error:', e.message));
    await p.goto('file://' + path.resolve(__dirname, '../index.html') + '?sim');
    await p.waitForTimeout(300);
    const r = await p.evaluate(([s, a, m]) => window.__camp(s, a, m), [save, +asc, +max]);
    const full = r.rows.find(x => x.maxed >= 12);
    console.log(`${r.n} runs: ` + r.rows.map(x => `A${x.asc}.${x.sec + 1} ${x.tries}t ${x.boss}s`).join(', ') + (full ? `. All maxed by run ${full.runs}` : ''));
  }));
  await b.close();
})();
