// Daily ticker (top of every page): the biggest 1-day moves in Card Hedge player indexes.
// Same player pool and quality checks as the Weekly Movers sports list (tools/build-movers.mjs):
// index current, integrity ok, 30+ sales in 30 days, index value $20+. The index must have been
// read within the last 2 days so a stale number never shows as "today".
// Writes js/data-ticker.js. Every name on the ticker opens its top cards, so names that don't have
// card data yet are built with build-topcards.mjs (topcards-weekly.sh --daily does both and publishes).
//   (from site/) node tools/build-ticker.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ch } from './ch.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
global.window = {};
await import(path.join(ROOT, 'js/data-cards.js'));
const BOARD = window.BPM_CARDS?.cards || [];
const slug = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const norm = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const r1 = (v) => (v == null ? null : Math.round(v * 10) / 10);
const PER_SIDE = 12;
const MIN_MOVE = 0.1; // % — smaller moves are rounding noise

const SPORTS = ['Baseball', 'Basketball', 'Football', 'Hockey', 'Soccer'];
const STAPLES = {
  Baseball: ['Mickey Mantle', 'Babe Ruth', 'Ken Griffey Jr.', 'Shohei Ohtani', 'Aaron Judge', 'Paul Skenes', 'Mike Trout', 'Derek Jeter', 'Juan Soto', 'Elly De La Cruz'],
  Basketball: ['Michael Jordan', 'LeBron James', 'Kobe Bryant', 'Victor Wembanyama', 'Cooper Flagg', 'Luka Doncic', 'Stephen Curry', 'Caitlin Clark', 'Anthony Edwards', 'Shai Gilgeous-Alexander'],
  Football: ['Tom Brady', 'Patrick Mahomes', 'Josh Allen', 'Joe Burrow', 'Jayden Daniels', 'Caleb Williams', 'Drake Maye', 'Jaxson Dart', 'Brock Purdy', 'Lamar Jackson'],
  Hockey: ['Wayne Gretzky', 'Connor McDavid', 'Connor Bedard', 'Sidney Crosby', 'Mario Lemieux', 'Macklin Celebrini'],
  Soccer: ['Lionel Messi', 'Cristiano Ronaldo', 'Lamine Yamal', 'Erling Haaland', 'Kylian Mbappe', 'Jude Bellingham'],
};
const PER_SPORT = 14;

// Pool: staples + this week's most-traded names per sport, plus everyone on the sports board.
const pool = [];
const add = (name, sport, chId) => { if (name && !pool.some((p) => norm(p.name) === norm(name))) pool.push({ name, sport, chId }); };
BOARD.filter((c) => c.era === 'sports').forEach((c) => add(c.player, c.sport, c.chId));
for (const sp of SPORTS) {
  const r = await ch('search-cards-wsort', { category: sp, sort_by: 'sales_7day', sort_order: 'desc', page_size: 100 });
  const vol = new Map();
  for (const c of r.body?.cards || []) { if (!c.player || /\//.test(c.player)) continue; vol.set(c.player, (vol.get(c.player) || 0) + (c['7 Day Sales'] || 0)); }
  const hot = [...vol.entries()].sort((a, b) => b[1] - a[1]).slice(0, PER_SPORT).map((x) => x[0]);
  [...(STAPLES[sp] || []), ...hot].forEach((n) => add(n, sp));
}
console.log('pool', pool.length);

const today = new Date().toISOString().slice(0, 10);
const fresh = (d) => d && (Date.parse(today) - Date.parse(d)) / 864e5 <= 2;
const rows = [];
for (const p of pool) {
  let r = p.chId ? await ch('player-index', { player_id: p.chId, include_constituents: true }) : await ch('player-index', { name: p.name, category: p.sport, include_constituents: true });
  if (r.code === 409 && r.body?.candidates?.length) r = await ch('player-index', { player_id: r.body.candidates[0].player_id, include_constituents: true });
  if (r.code === 404) {
    const q = await ch('player-search', { search: p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), category: p.sport, count: 5 });
    const hit = (q.body?.players || []).find((x) => norm(x.name) === norm(p.name) && x.index?.has_index !== false);
    if (hit) r = await ch('player-index', { player_id: hit.player_id, include_constituents: true });
  }
  const b = r.body, ix = b?.index;
  if (r.code !== 200 || !ix || ix.value == null || ix.status !== 'current' || b.integrity?.verdict !== 'ok') continue;
  if ((ix.volume_30d || 0) < 30 || ix.value < 20 || !fresh(ix.as_of)) continue;
  const d1 = ix.changes?.['1d']?.pct;
  if (d1 == null || Math.abs(d1) < MIN_MOVE) continue;
  rows.push({ p, b, ix, d1 });
}
const boardId = Object.fromEntries(BOARD.flatMap((c) => [[norm(c.player), c.id], [norm(c.clPlayer), c.id]]).filter((x) => x[0]));
const entry = ({ p, b, ix }) => ({
  id: boardId[norm(b.player.name)] || boardId[norm(p.name)] || 'p-' + slug(p.name), era: 'sports', kind: 'player', sport: p.sport,
  player: p.name, chId: b.player.player_id, team: p.sport, title: p.sport, grade: '', year: '', value: null, series: [],
  change: { d1: r1(ix.changes?.['1d']?.pct), d7: r1(ix.changes?.['7d']?.pct), d30: r1(ix.changes?.['30d']?.pct), d90: r1(ix.changes?.['90d']?.pct) },
  y1: r1(ix.changes?.['365d']?.pct), idx: { cards: ix.card_count, vol30: ix.volume_30d, base: ix.methodology?.base_grade || null, read: ix.as_of },
});
const up = rows.filter((x) => x.d1 > 0).sort((a, b) => b.d1 - a.d1).slice(0, PER_SIDE);
const down = rows.filter((x) => x.d1 < 0).sort((a, b) => a.d1 - b.d1).slice(0, PER_SIDE);
// Alternate risers and fallers so the tape reads as a market, not two blocks.
const items = [];
for (let i = 0; i < Math.max(up.length, down.length); i++) { if (up[i]) items.push(entry(up[i])); if (down[i]) items.push(entry(down[i])); }
if (items.length < 6) { console.log('too few daily moves (' + items.length + '), keeping the current ticker'); process.exit(2); }
const asOf = items.map((x) => x.idx.read).sort().pop();
const label = new Date(asOf + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const out = { asOf, label, built: today, items };
fs.writeFileSync(path.join(ROOT, 'js/data-ticker.js'),
  '// Daily ticker: biggest 1-day moves in player indexes. Built by tools/build-ticker.mjs each morning.\n' +
  'window.BPM_TICKER = ' + JSON.stringify(out) + ';\n');
console.log('ticker', items.length, '| up', up.length, '| down', down.length, '| as of', asOf);
console.log(items.map((x) => x.player + ' ' + x.change.d1).join(', '));
