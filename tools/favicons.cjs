// Makes the favicon set from the 466 px transparent logo mark (from the Canva logo, 17 Dec 2026).
// Tab icons keep a transparent background; phone home-screen icons put the mark on white with a margin.
const path = require('path');
const site = 'E:/Personal/LiteMindStudio/ssoi/ssoi-website';
const sharp = require(path.join(site, 'node_modules/sharp'));
const src = path.join(site, 'src/assets/uploads/logo-mark-hd.png');
const out = (n) => path.join(site, 'public', n);
const clear = { r: 0, g: 0, b: 0, alpha: 0 };

(async () => {
  for (const [size, name] of [[32, 'favicon-32.png'], [48, 'favicon-48.png'], [128, 'favicon.png']]) {
    await sharp(src).resize(size, size, { fit: 'contain', background: clear, kernel: 'lanczos3' }).png().toFile(out(name));
  }
  const pad = async (size, mark, name) => {
    const m = await sharp(src).resize(mark, mark, { fit: 'contain', background: clear, kernel: 'lanczos3' }).png().toBuffer();
    await sharp({ create: { width: size, height: size, channels: 3, background: '#ffffff' } })
      .composite([{ input: m, gravity: 'center' }]).png().toFile(out(name));
  };
  await pad(180, 136, 'apple-touch-icon.png');
  await pad(192, 144, 'icon-192.png');
  await pad(512, 384, 'icon-512.png');
  console.log('done');
})();
