// Renders Play Store phone screenshots (1080x1920) in Turkish and English from the bundled app, with demo data.
// Usage: node tools/store_shots.js   (run from the repo root after python3 tools/build_assets.py)
const {chromium} = require('playwright');
const path = require('path');
const fs = require('fs');
const url = 'file://' + path.resolve('app/src/main/assets/index.html');
const day = i => { const d = new Date(); d.setDate(d.getDate() - i); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const now = Date.now(), H = 36e5;
const demo = ui => {
  const q = (s, d, mood, cat) => ({k: 'q:' + s + '|' + d, title: s.charAt(0).toUpperCase() + s.slice(1), url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s), sub: '', mood, cat});
  const tr = ui === 'tr';
  const favs = [q(tr ? 'müzik rahatlatıcı' : 'music relaxing', 'orta', 'yorgun', 'muzik'), q(tr ? 'belgesel nasıl çalışır' : 'documentary how it works', 'uzun', 'merakli', 'belgesel'), q(tr ? 'yemek tarifi eğlenceli' : 'cooking fun', 'kisa', 'mutlu', 'yemek'), q(tr ? 'gezi huzurlu' : 'travel peaceful', 'uzun', 'stresli', 'seyahat')]
    .map((f, i) => Object.assign(f, {sub: (tr ? 'YouTube araması' : 'YouTube search'), ts: now - i * 20 * H}));
  const hist = [q(tr ? 'bilim ilginç bilgiler' : 'science explained', 'orta', 'merakli', 'bilim'), q(tr ? 'egzersiz motivasyon' : 'workout motivation', 'kisa', 'motivasyon', 'spor'), q(tr ? 'müzik sakin' : 'music calm', 'uzun', 'yorgun', 'muzik'), q(tr ? 'komedi en iyi anlar' : 'comedy best moments', 'orta', 'sikilmis', 'komedi'), q(tr ? 'teknoloji derinlemesine' : 'technology deep dive', 'uzun', 'odak', 'teknoloji'), q(tr ? 'gezi doğa sesleri' : 'travel nature sounds', 'uzun', 'stresli', 'seyahat')]
    .map((h, i) => Object.assign(h, {sub: (tr ? 'YouTube araması' : 'YouTube search'), ts: now - i * 9 * H}));
  const log = {}; [['stresli', 'yorgun'], ['merakli'], ['stresli'], ['mutlu', 'motivasyon'], ['stresli', 'odak'], ['yorgun'], ['merakli', 'stresli']].forEach((m, i) => log[day(6 - i)] = m);
  return {lib: {favs, hist, log, ucats: [{id: 'u-otomasyon', name: tr ? 'Elektrik otomasyonu' : 'Industrial automation'}]},
    set: {moods: ['yorgun', 'stresli'], cats: ['muzik', 'seyahat', 'u-otomasyon'], mood: 'yorgun', cat: 'muzik', dur: 'orta', ui, clang: ui, theme: 'auto', hideSeen: false, seed: 0, smart: false, lastPick: now, rem: {on: true, h: 20, m: 30}}};
};
(async () => {
  const b = await chromium.launch();
  fs.mkdirSync('store/screenshots', {recursive: true});
  for (const ui of ['tr', 'en']) {
    const shots = [['kesfet', 'light'], ['kesfet-moods', 'light'], ['oneriler', 'light'], ['oneriler-dark', 'dark'], ['gecmis', 'light'], ['favoriler', 'dark'], ['ayarlar', 'light']];
    let n = 1;
    for (const [route, scheme] of shots) {
      const ctx = await b.newContext({viewport: {width: 360, height: 640}, deviceScaleFactor: 3, colorScheme: scheme, locale: ui === 'tr' ? 'tr-TR' : 'en-GB'});
      const d = demo(ui);
      await ctx.addInitScript(d => { localStorage.setItem('vs-lib', JSON.stringify(d.lib)); localStorage.setItem('vb-set', JSON.stringify(d.set)); }, d);
      const p = await ctx.newPage();
      await p.goto(url + '#' + route.replace('-dark', '').replace('-moods', ''));
      await p.waitForTimeout(700);
      if (route === 'oneriler-dark') await p.evaluate(() => window.scrollTo(0, 330));
      if (route === 'kesfet-moods') await p.evaluate(() => { const h = [...document.querySelectorAll('h2')][1]; window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 70); });
      if (route === 'gecmis') await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForTimeout(200);
      await p.screenshot({path: `store/screenshots/${ui}-${n++}-${route}.png`});
      await ctx.close();
    }
  }
  await b.close();
})();
