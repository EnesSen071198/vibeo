// Renders the Vibeo launcher icons, notification icon and the 512px store icon with Playwright.
// Usage: node tools/make_icons.js   (run from the repo root; writes into app/src/main/res and store/)
const {chromium} = require('playwright');
const fs = require('fs');
const BG = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset=".55" stop-color="#e2336b"/><stop offset="1" stop-color="#6a4fd6"/></linearGradient></defs><rect width="108" height="108" fill="url(#g)"/><circle cx="86" cy="18" r="30" fill="#fff" fill-opacity=".10"/><circle cx="14" cy="98" r="26" fill="#000" fill-opacity=".08"/>`;
const V = (sw) => `<path d="M38 40l16 27 16-27" fill="none" stroke="#fff" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="72" cy="33" r="4.2" fill="#ffd84a"/>`;
const svg = (inner, size, rounded) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 108 108">${rounded ? `<clipPath id="c"><rect width="108" height="108" rx="${rounded}"/></clipPath><g clip-path="url(#c)">${inner}</g>` : inner}</svg>`;
const legacy = svg(`<g transform="translate(-14 -14) scale(1.26)">${BG}${V(9)}</g>`, 0, 24);
(async () => {
  const b = await chromium.launch();
  const shot = async (markup, size, path) => {
    const p = await b.newPage({viewport: {width: size, height: size}});
    await p.setContent(`<body style="margin:0;background:transparent">${markup.replace('width="0" height="0"', `width="${size}" height="${size}"`)}</body>`);
    await p.screenshot({path, omitBackground: true, clip: {x: 0, y: 0, width: size, height: size}});
    await p.close();
  };
  const dens = {mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4};
  for (const [d, f] of Object.entries(dens)) {
    fs.mkdirSync(`app/src/main/res/mipmap-${d}`, {recursive: true});
    await shot(legacy.replace('width="0" height="0"', 'width="0" height="0"'), 48 * f, `app/src/main/res/mipmap-${d}/ic_launcher.png`);
    await shot(svg(BG, 0, 0), 108 * f, `app/src/main/res/mipmap-${d}/ic_launcher_background.png`);
    await shot(svg(V(7.5), 0, 0), 108 * f, `app/src/main/res/mipmap-${d}/ic_launcher_foreground.png`);
  }
  fs.mkdirSync('app/src/main/res/mipmap-anydpi-v26', {recursive: true});
  fs.writeFileSync('app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n  <background android:drawable="@mipmap/ic_launcher_background"/>\n  <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n  <monochrome android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n');
  fs.mkdirSync('app/src/main/res/drawable-xxxhdpi', {recursive: true});
  await shot(`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" viewBox="0 0 24 24"><path d="M5 6.5l7 11 7-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`, 96, 'app/src/main/res/drawable-xxxhdpi/ic_notif.png');
  fs.mkdirSync('store', {recursive: true});
  await shot(svg(`<g transform="translate(-14 -14) scale(1.26)">${BG}${V(9)}</g>`, 0, 0), 512, 'store/icon-512.png');
  await b.close();
})();
