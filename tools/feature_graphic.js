// Renders the 1024x500 Play feature graphic (TR and EN) from the store icon and two screenshots.
const {chromium} = require('playwright');
const fs = require('fs');
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const T = {tr: ['Ruh haline göre video bul', 'Nasıl hissettiğini, ne izlemek istediğini ve ne kadar vaktin olduğunu seç.'],
           en: ['Videos that fit your mood', 'Pick how you feel, what you want to watch and how much time you have.']};
(async () => {
  const b = await chromium.launch();
  for (const l of ['tr', 'en']) {
    const p = await b.newPage({viewport: {width: 1024, height: 500}});
    const css = fs.readFileSync('app/src/main/assets/fonts/fonts.css', 'utf8').replace(/url\(([^)]+)\)/g, (m, f) => `url(${'data:font/woff2;base64,' + fs.readFileSync('app/src/main/assets/fonts/' + f).toString('base64')})`);
    await p.setContent(`<style>${css}
      body{margin:0;width:1024px;height:500px;overflow:hidden;background:linear-gradient(120deg,#ff8a3d 0%,#e2336b 52%,#6a4fd6 100%);font-family:Inter,sans-serif;color:#fff;position:relative}
      .txt{position:absolute;left:64px;top:96px;width:430px}
      .brand{display:flex;align-items:center;gap:16px;font:800 54px/1 Outfit,sans-serif;letter-spacing:-.02em}
      .brand img{width:76px;height:76px;border-radius:20px;box-shadow:0 0 0 3px rgba(255,255,255,.35)}
      h1{font:800 38px/1.08 Outfit,sans-serif;letter-spacing:-.02em;margin:34px 0 14px}
      p{font-size:19px;line-height:1.45;margin:0;opacity:.92}
      .ph{position:absolute;width:236px;border-radius:30px;border:7px solid #111;box-shadow:0 24px 50px rgba(0,0,0,.35);overflow:hidden;background:#111}
      .ph img{display:block;width:100%}
      .a{left:560px;top:58px;transform:rotate(-6deg)}.b{left:770px;top:110px;transform:rotate(5deg)}
      .ring{position:absolute;border-radius:50%;background:rgba(255,255,255,.09)}
    </style>
    <div class="ring" style="width:420px;height:420px;right:-120px;top:-160px"></div><div class="ring" style="width:300px;height:300px;left:-110px;bottom:-170px;background:rgba(0,0,0,.08)"></div>
    <div class="txt"><div class="brand"><img src="${b64('store/icon-512.png')}">Vibeo</div><h1>${T[l][0]}</h1><p>${T[l][1]}</p></div>
    <div class="ph a"><img src="${b64(`store/screenshots/${l}-2-kesfet-moods.png`)}"></div>
    <div class="ph b"><img src="${b64(`store/screenshots/${l}-3-oneriler.png`)}"></div>`);
    await p.waitForTimeout(400);
    await p.screenshot({path: `store/feature-graphic-${l}.png`});
    await p.close();
  }
  await b.close();
})();
