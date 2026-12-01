// Weekly Movers refresh from Card Ladder index pages (percent changes only, never prices).
// 1) For each entry in js/data-cards.js, fetch https://www.cardladder.com/players/<encodeURIComponent(clPlayer)>
//    as raw HTML (cache off, about 5 at a time) and save it to <dir>/<id>.html
//    Also fetch https://www.cardladder.com/indexes and save it to <dir>/indexes.html
// 2) node tools/cl-players.js <dir> <YYYY-MM-DD>
// An entry whose page doesn't hold that exact player/character index is REMOVED, never estimated.
const fs = require('fs'), vm = require('vm'), path = require('path');
const [dir, day] = process.argv.slice(2);
if (!dir || !/^\d{4}-\d{2}-\d{2}$/.test(day || '')) { console.error('usage: node tools/cl-players.js <htmlDir> <YYYY-MM-DD>'); process.exit(1); }
const F = path.join(__dirname, '..', 'js', 'data-cards.js');
global.window = {}; eval(fs.readFileSync(F, 'utf8')); const D = window.BPM_CARDS;
const pc = (x) => (x == null || isNaN(x) ? null : Math.round(x * 1000) / 10);
const nuxt = (f) => { try { const h = fs.readFileSync(path.join(dir, f), 'utf8'); const i = h.indexOf('window.__NUXT__='); if (i < 0) return null; const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(h.slice(i, h.indexOf('</script>', i)), ctx, { timeout: 3000 }); return ctx.window.__NUXT__.data[0]; } catch (e) { return null; } };
const keep = [], dropped = [];
for (const c of D.cards) {
  const d = nuxt(c.id + '.html'), p = d && d.player;
  if (!p || typeof p !== 'object' || p.player !== c.clPlayer || pc(p.weeklyPercentChange) == null) { dropped.push(c.id); continue; }
  c.change = { d1: null, d7: pc(p.weeklyPercentChange), d30: pc(p.monthlyPercentChange), d90: pc(p.quarterlyPercentChange) };
  c.y1 = pc(p.annualPercentChange);
  c.idx = { cards: p.numCardsCountedTowardsIndex, url: 'https://www.cardladder.com/players/' + encodeURIComponent(c.clPlayer), read: day };
  keep.push(c); console.log(c.player.padEnd(26), '7D', c.change.d7, '30D', c.change.d30);
}
const S = (nuxt('indexes.html') || {}).snapshot;
if (S) D.indexes = (D.indexes || []).filter((i) => S[i.key] && pc(S[i.key].weeklyPercentChange) != null).map((i) => ({ ...i, d7: pc(S[i.key].weeklyPercentChange), d30: pc(S[i.key].monthlyPercentChange) }));
else { console.log('indexes.html missing: category indexes removed'); D.indexes = []; }
D.cards = keep; D.asOf = D.weekOf = day;
D.asOfLabel = new Date(day + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
fs.writeFileSync(F, "// Weekly Movers: Card Ladder PLAYER / TCG index % changes. Updated weekly (Mondays), not daily.\n// No dollar values are shown. change.d7/d30/d90 = weekly/monthly/quarterly % change of each\n// Card Ladder index (cardladder.com/players/<name>), read on asOf. Never estimate a number.\nwindow.BPM_CARDS = " + JSON.stringify(D) + ";\n");
console.log('kept', keep.length, 'dropped', dropped.join(', ') || 'none', '| category indexes', D.indexes.length);
