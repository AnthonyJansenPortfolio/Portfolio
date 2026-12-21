// Smoke test on the owner's iPhone 16 Pro screen (402×874 points), portrait and landscape: loads the game, plays a few seconds, takes a weapon pick,
// opens and closes the pause and close dialogs, ends the run, and reports any page errors.
// Usage: node spire/tools/smoke.js [screenshot folder]   (screenshots are skipped if no folder is given)
// Never point the screenshot folder inside the repo.
const path = require('path');
const { chromium } = require('playwright');
const out = process.argv[2];
const url = 'file://' + path.resolve(__dirname, '../index.html');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const shot = async n => { if (out) await p.screenshot({ path: path.join(out, n + '.png') }); };
  const ok = (name, cond) => { console.log((cond ? 'PASS ' : 'FAIL ') + name); if (!cond) process.exitCode = 1; };
  await p.goto(url);
  await p.waitForTimeout(500);
  ok('menu shows version', /\d+\.\d+\.\d+/.test(await p.textContent('.vnum')));
  await shot('menu');
  await p.tap('#bPlay');
  await p.waitForTimeout(2000);
  await shot('run');
  await p.tap('#bPause'); await p.waitForTimeout(200);
  ok('pause opens', await p.isVisible('#pause'));
  await p.tap('#bResume'); await p.waitForTimeout(200);
  await p.tap('#bClose'); await p.waitForTimeout(200);
  ok('close dialog opens', await p.isVisible('#quit'));
  await p.tap('#bQNo'); await p.waitForTimeout(200);
  ok('keep playing resumes', !(await p.isVisible('#quit')));
  // Turn the phone sideways: upgrades move to a right-hand column and the arena rim must clear the corner buttons.
  await p.setViewportSize({ width: 874, height: 402 }); await p.waitForTimeout(500);
  await shot('landscape');
  const land = await p.evaluate(() => {
    const st = document.querySelector('#stage').getBoundingClientRect(), pn = document.querySelector('#panel').getBoundingClientRect();
    return { side: pn.left >= st.right - 1, tall: pn.height > 350 };
  });
  ok('landscape puts upgrades on the right', land.side && land.tall);
  await p.setViewportSize({ width: 402, height: 874 }); await p.waitForTimeout(500);
  await p.tap('#bSpeed'); await p.tap('#bSpeed'); await p.tap('#bAuto');
  await p.waitForFunction(() => document.querySelector('#pick.show'), null, { timeout: 90000 }).catch(() => {});
  ok('weapon pick appears by wave 3', await p.isVisible('#pick'));
  await shot('pick');
  if (await p.isVisible('#pick')) await p.tap('#pkOpts .opt');
  await p.waitForTimeout(1500);
  await p.tap('#bClose'); await p.waitForTimeout(200);
  await p.tap('#bQYes'); await p.waitForTimeout(300);
  ok('run summary shows', await p.isVisible('#over'));
  await shot('over');
  ok('no page errors', errs.length === 0);
  if (errs.length) console.log(errs.slice(0, 5));
  await b.close();
})();
