// plan.js -> CSV i Markdown
const fs = require('fs'), path = require('path'), { PLAN, PROFILE } = require('./plan.js'), S = path.join(__dirname, '../social');
const dz = d => new Date(d + 'T12:00Z').toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
for (const p of PLAN) for (const f of p.f) if (!fs.existsSync(path.join(S, f))) console.log('BRAK PLIKU', f);
const uzyte = new Set(PLAN.flatMap(p => p.f)); console.log('nieużyte:', fs.readdirSync(S).filter(f => /png|mp4|pdf/.test(f) && !uzyte.has(f)).join(', '));
const q = s => '"' + s.replace(/"/g, '""') + '"';
fs.writeFileSync(S + '/plan-publikacji.csv', '\ufeff' + [['Data', 'Godzina', 'Kanał', 'Pliki', 'Tekst'], ...PLAN.map(p => [p.d, p.g, p.k, p.f.join(' '), p.t])].map(r => r.map(q).join(';')).join('\r\n'));
fs.writeFileSync(S + '/teksty.md', '# Niebawem: teksty do publikacji\n\n## Profile\n\n' + PROFILE.map(([a, b]) => `**${a}**\n\n${b.replace(/\n/g, '  \n')}\n`).join('\n') + '\n## Plan 14 dni\n\n' + PLAN.map(p => `### ${dz(p.d)}, ${p.g}: ${p.k}\n\nPliki: ${p.f.join(', ')}\n\n${p.t.replace(/^#/gm, '\\#')}\n`).join('\n'));
