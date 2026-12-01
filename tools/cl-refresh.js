// Weekly Movers refresh from Card Ladder card pages.
// 1) For every card in js/data-cards.js, fetch its clUrl as raw HTML and save it to <dir>/card-<id>.html
// 2) node tools/cl-refresh.js <dir> <YYYY-MM-DD>
// Reads window.__NUXT__ from each page. A card whose page can't be read, or whose label doesn't match
// clName, is REMOVED (never estimated). Prints a report; check it before pushing.
const fs = require('fs'), vm = require('vm'), path = require('path');
const [dir, day] = process.argv.slice(2);
if (!dir || !/^\d{4}-\d{2}-\d{2}$/.test(day || '')) { console.error('usage: node tools/cl-refresh.js <htmlDir> <YYYY-MM-DD>'); process.exit(1); }
const F = path.join(__dirname, '..', 'js', 'data-cards.js');
global.window = {}; eval(fs.readFileSync(F, 'utf8')); const D = window.BPM_CARDS;
const pc = (x) => (x == null ? null : Math.round(x * 1000) / 10), r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);
const fmtD = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const load = (id) => { const f = path.join(dir, 'card-' + id + '.html'); if (!fs.existsSync(f)) return null; const h = fs.readFileSync(f, 'utf8'); const i = h.indexOf('window.__NUXT__='); if (i < 0) return null; const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(h.slice(i, h.indexOf('</script>', i)), ctx, { timeout: 3000 }); return (ctx.window.__NUXT__.data || []).map((d) => d && d.card).find(Boolean) || null; };
const [Y, M, Dd] = day.split('-').map(Number), end = Date.UTC(Y, M - 1, Dd), start = end - 89 * 864e5;
const keep = [], dropped = [];
for (const c of D.cards) {
  const k = load(c.id);
  if (!k || !k.stats || k.stats.currentValue == null || (c.clName && k.label !== c.clName)) { dropped.push(c.id + (k ? ' (label: ' + k.label + ')' : ' (no data)')); continue; }
  const s = k.stats, md = (s.salesData || {}).oneMonthData || {};
  c.value = r2(s.currentValue);
  c.change = { d1: pc(s.dailyPercentChange), d7: pc(s.weeklyPercentChange), d30: pc(s.monthlyPercentChange), d90: pc(s.quarterlyPercentChange) };
  const ds = Object.entries(k.dailySales || {}).map(([d, v]) => { const [m, dd, y] = d.split('/'); return [Date.UTC(+y, m - 1, +dd), v.p]; }).sort((a, b) => a[0] - b[0]);
  let last = null, j = 0; const ser = [];
  for (let t = start; t <= end; t += 864e5) { while (j < ds.length && ds[j][0] <= t) { last = ds[j][1]; j++; } if (last != null) ser.push(r2(last)); }
  c.series = ser.length >= 2 ? ser : [];
  c.cl = { avg30: r2(md.averagePrice), n30: md.numSales || 0, lastSold: s.newestSale ? r2(s.newestSale.price) : null, lastSoldDate: s.newestSale && s.newestSale.date ? fmtD(s.newestSale.date) : null, y1: pc(s.annualPercentChange), read: day };
  c.sample = false; c.noData = false; c.idVerified = true;
  keep.push(c); console.log(c.id.padEnd(14), String(c.value).padStart(11), 'd7', c.change.d7, 'd30', c.change.d30, '|', k.label);
}
D.cards = keep; D.sample = false; D.weekly = true; D.asOf = D.weekOf = D.seriesEnd = D.clRead = day; D.asOfLabel = fmtD(day + 'T12:00:00Z');
fs.writeFileSync(F, "// Weekly Movers watchlist. Updated weekly (Mondays), not daily.\n// value and change are Card Ladder values read from each card's Card Ladder page on asOf.\n// series = Card Ladder daily sale prices over 90 days, forward-filled on days with no sale.\n// Only cards with a confirmed Card Ladder page are listed. Never add a card without one.\nwindow.BPM_CARDS = " + JSON.stringify(D) + ";\n");
console.log('kept', keep.length, 'dropped', dropped.length ? dropped.join(', ') : 'none');
