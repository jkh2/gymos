import assert from 'node:assert/strict';
import { chromium } from 'playwright';

// Use a fresh localhost origin. This test installs the real worker in a disposable profile.
const base = process.env.GYMOS_URL || 'http://127.0.0.1:8765/';
const browser = await chromium.launch({executablePath:process.env.CHROME_BIN});
const ctx = await browser.newContext();
const page = await ctx.newPage();
try {
  await page.route('https://fonts.googleapis.com/**', route => route.fulfill({body:'',contentType:'text/css'}));
  await page.goto(base);
  await page.evaluate(async () => {
    await caches.open('unrelated-app');
    localStorage.setItem('gymos.v5',JSON.stringify({
      onboarded:true, settings:{units:'kg',voiceCmds:false}, calib:{curl:{open:153,closed:62}},
      plans:{curl:{sets:2,reps:8,rest:75}}, sessions:[]
    }));
    await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert.ok(await page.evaluate(()=>caches.has('unrelated-app')));
  const saved = await page.evaluate(()=>localStorage.getItem('gymos.v5'));
  await page.goto(base+'legacy/v5.1/');
  await page.click('#ob-skip');
  assert.equal(await page.evaluate(()=>localStorage.getItem('gymos.v5')),saved);
  await ctx.setOffline(true);
  await page.goto(base+'?ex=curl');
  assert.equal(await page.inputValue('#v-reps'),'8');
  assert.equal(await page.inputValue('#v-sets'),'2');
  assert.equal(await page.textContent('#cal-toggle'),'Re-learn');
  await page.click('#manual-btn');
  await page.locator('.manual-entry input').first().fill('7');
  await page.click('#manual-form button');
  await page.reload();
  const state = await page.evaluate(()=>Spotter.DB);
  assert.equal(state.sessions[0].totalReps,7);
  assert.equal(state.settings.units,'kg');
  assert.equal(state.calib.curl.open,153);
  console.log('✓ Archive isolation, cache isolation, v5 settings and calibration, offline QR setup, manual logging and reload');
} finally { await browser.close(); }
