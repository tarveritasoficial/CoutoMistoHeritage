// Browser smoke test. Needs Node and Playwright with Chromium:  node tests/smoke.js
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.mp4': 'video/mp4' };
// Test-only hook, appended inside game.js's closure while serving it.
const HOOK = `window.__t={update,step(n){for(let i=0;i<n;i++){update(1/30);if(runtimeError)break}draw()},
 get s(){return {state,wave,score,fortress,cannonCooldown,hp:player.hp,enemies:enemies.length,walls:walls.filter(w=>w.hp>0).length,camps:camps.filter(c=>!c.destroyed).length}},
 god(){player.hp=100;fortress=100},kill(){player.hp=0},clear(){enemies.length=0},breach(){walls.forEach(w=>damageWall(w,1e6))},
 win(){wave=10;camps.forEach(c=>damageCamp(c,1e6))},cannon:fireCannon};\n`;
const server = http.createServer((req, res) => {
  const file = req.url.split('?')[0].replace(/\/$/, '/index.html');
  try {
    let body = fs.readFileSync(path.join(root, file));
    if (file === '/game.js') body = body.toString().replace('reset();\nsetTimeout(', HOOK + 'reset();\nsetTimeout(');
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' }); res.end(body);
  } catch (e) { res.writeHead(404); res.end(); }
});
let failed = 0;
const check = (name, ok) => { console.log((ok ? 'ok   ' : 'FAIL ') + name); if (!ok) failed++; };

(async () => {
  await new Promise(done => server.listen(0, done));
  const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  for (const [name, width, height, touch] of [['portrait', 360, 740, true], ['landscape', 915, 412, true], ['desktop', 1366, 768, false]]) {
    console.log('--- ' + name);
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, serviceWorkers: 'block' });
    await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const boot = async () => { await page.goto(url); await page.waitForTimeout(1000); await page.click('#trailer-skip'); };
    const state = () => page.evaluate(() => __t.s);
    await boot();
    const noSideScroll = () => page.evaluate(() => [document.documentElement, document.getElementById('menu')].every(e => e.scrollWidth <= e.clientWidth));
    check('menu has no horizontal scroll', await noSideScroll());
    if (touch) {
      check('sections start folded', !(await page.isVisible('#wall-count')));
      await page.click('[data-fold=garrison]>summary');
    }
    await page.click('[data-preset="45,10,25"]'); await page.click('[data-diff="2"]');
    await page.click('#start-btn');
    check('battle starts', (await state()).state === 'playing' && (await state()).wave === 1);
    check('touch controls match device', (await page.isVisible('#touch-fire')) === touch);
    check('canvas fills the width', await page.evaluate(() => document.getElementById('game').clientWidth === innerWidth));
    if (touch) {
      await page.click('#map-toggle'); check('map opens', (await page.getAttribute('#map-toggle', 'aria-expanded')) === 'true');
      await page.click('#camp-toggle');
      check('camp list opens and closes the map', (await page.isVisible('.camp-objective-list')) && (await page.getAttribute('#map-toggle', 'aria-expanded')) === 'false');
      await page.click('#camp-toggle'); check('camp list folds', !(await page.isVisible('.camp-objective-list')));
    } else {
      check('desktop keeps camp list and has no map button', (await page.isVisible('.camp-objective-list')) && !(await page.isVisible('#map-toggle')));
    }
    await page.evaluate(() => __t.cannon());
    await page.click('#pause-btn'); await page.click('#restart-btn');
    check('restart resets the run', await page.evaluate(() => { const s = __t.s; return s.wave === 1 && s.score === 0 && s.cannonCooldown === 0 && s.walls === 20 && s.camps === 4; }));
    await page.evaluate(() => { __t.clear(); __t.god(); __t.step(150); });
    check('next wave arrives', (await state()).wave === 2);
    await page.evaluate(() => { for (let i = 0; i < 60; i++) { __t.god(); __t.step(60); } });
    check('two simulated minutes of battle', (await state()).state === 'playing');
    await page.evaluate(() => { __t.breach(); for (let i = 0; i < 20; i++) { __t.god(); __t.step(60); } });
    check('battle survives every wall breached', (await state()).state === 'playing');
    await page.evaluate(() => { __t.kill(); __t.step(1); });
    check('defeat screen', (await state()).state === 'over' && await page.isVisible('#gameover'));
    await page.click('#again-btn');
    await page.evaluate(() => { __t.win(); for (let i = 0; i < 10; i++) { __t.god(); __t.step(15); } });
    check('victory after four camps', (await state()).state === 'victory');
    // The video may already have failed over to the results panel.
    if (await page.isVisible('#victory-skip')) await page.click('#victory-skip');
    await page.click('#victory-menu');
    check('back to menu', await page.isVisible('#menu'));
    await boot();
    check('garrison, difficulty and records are restored', await page.evaluate(() => document.getElementById('wall-count').value === '45' && document.querySelector('[data-diff="2"]').classList.contains('on') && /VICTORIES 1/.test(document.getElementById('best-record').textContent)));
    if (touch) check('fold state is remembered', await page.isVisible('#wall-count'));
    check('no page errors ' + errors.join(' | '), errors.length === 0);
    await context.close();
  }

  console.log('--- pwa');
  const context = await browser.newContext(), page = await context.newPage();
  await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await page.goto(url); await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(1500);
  const cdp = await context.newCDPSession(page);
  check('installable', (await cdp.send('Page.getInstallabilityErrors')).installabilityErrors.length === 0);
  check('manifest parses', (await cdp.send('Page.getAppManifest')).errors.length === 0);
  await context.setOffline(true); server.closeAllConnections();
  await page.reload(); await page.waitForTimeout(1200);
  check('boots offline', await page.evaluate(() => !!window.__t && document.getElementById('loading').classList.contains('hidden')));
  await browser.close(); server.close();
  console.log(failed ? failed + ' check(s) failed' : 'all checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
