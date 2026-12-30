// Grafiki i rolka z HTML. Użycie: node render.js [grafiki|rolka]. Wymaga playwright, ffmpeg i python3 z Pillow.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), os = require('os'), { execFileSync: run } = require('child_process');
const S = path.join(__dirname, '../social'), url = f => 'file://' + path.join(__dirname, f), co = process.argv[2] || 'wszystko';
(async () => {
  const b = await chromium.launch();
  if (co !== 'rolka') {
    const p = await b.newPage({ viewport: { width: 1700, height: 1000 } }); await p.goto(url('grafiki.html'));
    const zle = await p.evaluate(() => dopasuj());
    const G = await p.evaluate(() => G.map(({ id, w, h }) => ({ id, w, h })));
    if (zle.length) console.log('PRZEPEŁNIENIE:', zle);
    for (const { id } of G) await p.locator('#' + id).screenshot({ path: `${S}/${id}.png` });
    fs.copyFileSync(S + '/og.png', S + '/../strona/img/og.png');
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', S + '/profil-avatar.png', '-vf', 'scale=256:256', S + '/../strona/img/ikona.png']);
    console.log(G.length, 'grafik');
  }
  if (co !== 'grafiki') {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rolka-')), F = 30;
    await Promise.all([0, 1, 2, 3].map(async k => {
      const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.goto(url('rolka.html'));
      await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
      const n = Math.round(await p.evaluate(() => DL) * F);
      for (let i = k; i < n; i += 4) { await p.evaluate(t => seek(t), i / F); await p.screenshot({ path: `${d}/${String(i).padStart(4, '0')}.jpg`, quality: 93, type: 'jpeg' }); }
    }));
    run('python3', [path.join(__dirname, 'dzwiek.py'), d + '/a.wav']);
    run('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', F, '-i', d + '/%04d.jpg', '-i', d + '/a.wav', '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', S + '/rolka.mp4']);
    fs.rmSync(d, { recursive: true }); console.log('rolka');
  }
  await b.close();
})();
