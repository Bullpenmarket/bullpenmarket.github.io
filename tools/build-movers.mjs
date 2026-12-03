// Weekly Movers (Mondays): 10 risers and 10 fallers each for Sports, TCG and Non-sport, from Card Hedge.
//   Sports     players, ranked by the 7-day % change in their Card Hedge player index (market-cap-weighted
//              average of their top-10 cards). Pool = the most-traded players this week in each sport
//              plus the hobby's staple names, so legends and hot rookies are both covered.
//   TCG        single cards (Pokemon, One Piece, Magic, Yu-Gi-Oh, Lorcana, ...), ranked by Card Hedge's
//   Non-sport  7-day market-price change at the grade each card trades most (Disney, Marvel, Star Wars,
//              Garbage Pail Kids, movie and TV cards, ...). Only cards that actually trade are ranked.
// Also reads the Card Hedge category indexes (Baseball, Basketball, Football, Hockey, Pokemon, Soccer).
// Writes js/data-cards.js. Then run build-topcards.mjs for the board ids (topcards-weekly.sh does both).
//   (from site/) node tools/build-movers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ch } from './ch.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
global.window = {};
await import(path.join(ROOT, 'js/data-cards.js'));
const OLD = window.BPM_CARDS?.cards || [];
const slug = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const norm = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : null; };
const r1 = (v) => (v == null ? null : Math.round(v * 10) / 10);
const img = (u) => (typeof u === 'string' && u ? (u.startsWith('//') ? 'https:' + u : u) : null);
const TOP = 10;

const SPORTS = ['Baseball', 'Basketball', 'Football', 'Hockey', 'Soccer'];
const TCG = ['Pokemon', 'One Piece', 'Magic', 'Yu-Gi-Oh', 'Lorcana', 'Dragon Ball', 'Digimon', 'Flesh and Blood', 'Gundam', 'Riftbound'];
const NONSPORT = ['Disney', 'Marvel', 'Star Wars', 'DC Comics', 'Garbage Pail Kids', 'Pop Culture', 'Stranger Things', 'Simpsons', 'Star Trek', 'Naruto', 'Fortnite', 'History & Politics', 'VeeFriends'];
const LABEL = { Pokemon: 'Pokémon', 'Yu-Gi-Oh': 'Yu-Gi-Oh!', Magic: 'Magic: The Gathering' };
// Staple names always checked, whatever this week's volume (legends move less but anchor the hobby).
const STAPLES = {
  Baseball: ['Mickey Mantle', 'Babe Ruth', 'Ken Griffey Jr.', 'Shohei Ohtani', 'Aaron Judge', 'Paul Skenes', 'Mike Trout', 'Derek Jeter', 'Juan Soto', 'Elly De La Cruz'],
  Basketball: ['Michael Jordan', 'LeBron James', 'Kobe Bryant', 'Victor Wembanyama', 'Cooper Flagg', 'Luka Doncic', 'Stephen Curry', 'Caitlin Clark', 'Anthony Edwards', 'Shai Gilgeous-Alexander'],
  Football: ['Tom Brady', 'Patrick Mahomes', 'Josh Allen', 'Joe Burrow', 'Jayden Daniels', 'Caleb Williams', 'Drake Maye', 'Jaxson Dart', 'Brock Purdy', 'Lamar Jackson'],
  Hockey: ['Wayne Gretzky', 'Connor McDavid', 'Connor Bedard', 'Sidney Crosby', 'Mario Lemieux', 'Macklin Celebrini'],
  Soccer: ['Lionel Messi', 'Cristiano Ronaldo', 'Lamine Yamal', 'Erling Haaland', 'Kylian Mbappe', 'Jude Bellingham'],
};
const PER_SPORT = 14; // most-traded names this week per sport, on top of the staples

// 1. Category indexes: one request.
const ci = await ch('category-index-search', {});
const indexes = (ci.body?.indexes || []).filter((i) => i.latest).map((i) => ({
  key: i.slug, label: LABEL[i.name] || i.name, d1: i.changes?.['1d']?.pct ?? null, d7: i.changes?.['7d']?.pct ?? null,
  d30: i.changes?.['30d']?.pct ?? null, y1: i.changes?.['365d']?.pct ?? null, cards: i.latest.card_count, asOf: i.latest.as_of,
}));
console.log('indexes', indexes.map((i) => i.label + ' ' + i.d7).join(', '));

// 2. Sports: pool of players, then each one's player index.
const pool = [];
for (const sp of SPORTS) {
  const r = await ch('search-cards-wsort', { category: sp, sort_by: 'sales_7day', sort_order: 'desc', page_size: 100 });
  const vol = new Map();
  for (const c of r.body?.cards || []) { if (!c.player || /\//.test(c.player)) continue; vol.set(c.player, (vol.get(c.player) || 0) + (c['7 Day Sales'] || 0)); }
  const hot = [...vol.entries()].sort((a, b) => b[1] - a[1]).slice(0, PER_SPORT).map((x) => x[0]);
  const names = [...new Set([...(STAPLES[sp] || []), ...hot])];
  names.forEach((n) => { if (!pool.some((p) => norm(p.name) === norm(n))) pool.push({ name: n, sport: sp }); });
}
console.log('sports pool', pool.length);
const players = [];
for (const p of pool) {
  let r = await ch('player-index', { name: p.name, category: p.sport, include_constituents: true });
  if (r.code === 409 && r.body?.candidates?.length) r = await ch('player-index', { player_id: r.body.candidates[0].player_id, include_constituents: true });
  if (r.code === 404) {
    const q = await ch('player-search', { search: p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), category: p.sport, count: 5 });
    const hit = (q.body?.players || []).find((x) => norm(x.name) === norm(p.name) && x.index?.has_index !== false);
    if (hit) r = await ch('player-index', { player_id: hit.player_id, include_constituents: true });
  }
  const b = r.body, ix = b?.index;
  if (r.code !== 200 || !ix || ix.value == null || ix.status !== 'current' || b.integrity?.verdict !== 'ok') { console.log('skip', p.name, r.code, ix?.status, b?.integrity?.verdict); continue; }
  if ((ix.volume_30d || 0) < 30 || ix.value < 20) { console.log('thin', p.name, ix.volume_30d, ix.value); continue; }
  const d7 = ix.changes?.['7d']?.pct; if (d7 == null) continue;
  players.push({ p, b, ix, d7 });
}
// Keep the ids the rest of the site already links to (News, archive) when a player was on the old board.
const oldId = Object.fromEntries(OLD.flatMap((c) => [[norm(c.player), c.id], [norm(c.clPlayer), c.id]]).filter((x) => x[0]));
const playerEntry = ({ p, b, ix }) => ({
  id: oldId[norm(b.player.name)] || oldId[norm(p.name)] || 'p-' + slug(p.name), era: 'sports', kind: 'player', sport: p.sport,
  player: p.name, chId: b.player.player_id, team: p.sport, title: p.sport, grade: '', year: '', value: null, series: [],
  change: { d1: r1(ix.changes?.['1d']?.pct), d7: r1(ix.changes?.['7d']?.pct), d30: r1(ix.changes?.['30d']?.pct), d90: r1(ix.changes?.['90d']?.pct) },
  y1: r1(ix.changes?.['365d']?.pct), idx: { cards: ix.card_count, vol30: ix.volume_30d, base: ix.methodology?.base_grade || null, read: ix.as_of },
});
const sportsRise = players.filter((x) => x.d7 > 0.05).sort((a, b) => b.d7 - a.d7).slice(0, TOP);
const sportsFall = players.filter((x) => x.d7 < -0.05).sort((a, b) => a.d7 - b.d7).slice(0, TOP);

// Daily sale prices (180 days, same request the card pages use), with outlier days removed: a day more
// than 2x or under half the median of the days around it is skipped.
const VERIFY = 25;
const DAY = 864e5, NOW = Date.now();
async function verified(card_id, grade) {
  const r = await ch('prices-by-card', { card_id, grade, days: 180 });
  const m = new Map();
  for (const p of (r.body?.prices || [])) { const v = num(p.price); if (v != null && v > 0) m.set(String(p.closing_date).slice(0, 10), v); }
  const pts = [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const med = (a) => { const b = [...a].sort((x, y) => x - y), i = b.length >> 1; return b.length % 2 ? b[i] : (b[i - 1] + b[i]) / 2; };
  const clean = pts.filter(([, v], i) => {
    const near = pts.slice(Math.max(0, i - 5), i).concat(pts.slice(i + 1, i + 6)).map((x) => x[1]);
    if (near.length < 3) return true;
    const md = med(near); return v <= 2 * md && v >= 0.5 * md;
  });
  const at = (days) => { const cut = new Date(NOW - days * DAY).toISOString().slice(0, 10); const a = clean.filter((x) => x[0] <= cut).slice(-3); return a.length === 3 ? a.reduce((t, x) => t + x[1], 0) / 3 : null; };
  if (!clean.length || NOW - new Date(clean[clean.length - 1][0] + 'T12:00:00Z').getTime() > 10 * DAY) return null;
  const now = at(0), w = at(7), mo = at(30);
  if (now == null || w == null) return null;
  return { d7: (now / w - 1) * 100, d30: mo ? (now / mo - 1) * 100 : null };
}

// 3. TCG and Non-sport: single cards that trade, ranked by Card Hedge's 7-day price change.
async function cardMovers(cats, group, minSales) {
  const all = [];
  for (const cat of cats) {
    const r = await ch('search-cards-wsort', { category: cat, sort_by: 'sales_7day', sort_order: 'desc', page_size: 100 });
    if (r.code !== 200) { console.log('no category', cat, r.code); continue; }
    for (const c of r.body?.cards || []) {
      const grade = c.stats_grade || (c.prices || [])[0]?.grade; const pr = (c.prices || []).find((x) => x.grade === grade);
      const price = num(pr?.price), g7 = num(c.gain), g30 = num(c.gain_30day);
      if (!grade || price == null || price < 15 || g7 == null || Math.abs(g7) < 0.05 || Math.abs(g7) > 300 || (c['7 Day Sales'] || 0) < minSales) continue;
      all.push({ c, cat, grade, g7, g30 });
    }
  }
  // Same character + set moving both ways (different versions) is a mixed signal: keep it off both lists.
  const key = (x) => norm(String(x.c.player || '').replace(/\s+ex$/i, '')) + '|' + norm(x.c.set);
  const mixed = new Set();  // filled from the verified numbers below
  const pick = (arr) => { const seen = new Set(mixed), out = []; for (const x of arr) { const k = key(x); if (seen.has(k)) continue; seen.add(k); out.push(x); if (out.length === TOP) break; } return out; };
  // Card Hedge's own weekly "gain" swings on single odd sales, so it only picks the candidates. The ranking
  // uses our own number: average of the last 3 sale days now vs a week ago, with outlier days removed.
  const cand = [...all.filter((x) => x.g7 > 0).sort((a, b) => b.g7 - a.g7).slice(0, VERIFY),
    ...all.filter((x) => x.g7 < 0).sort((a, b) => a.g7 - b.g7).slice(0, VERIFY)];
  const ok = [];
  for (const x of cand) {
    const v = await verified(x.c.card_id, x.grade);
    if (!v || v.d7 == null || Math.abs(v.d7) < 3 || Math.abs(v.d7) > 300) continue;
    ok.push({ ...x, g7: v.d7, g30: v.d30 });
  }
  const upV = new Set(ok.filter((x) => x.g7 > 0).map(key));
  ok.filter((x) => x.g7 < 0).map(key).forEach((k) => { if (upV.has(k)) mixed.add(k); });
  const rise = pick(ok.filter((x) => x.g7 > 0).sort((a, b) => b.g7 - a.g7));
  const fall = pick(ok.filter((x) => x.g7 < 0).sort((a, b) => a.g7 - b.g7));
  console.log(group, 'cards ranked', all.length, 'verified', ok.length, 'risers', rise.length, 'fallers', fall.length);
  return [...rise, ...fall].map(({ c, cat, grade, g7, g30 }) => ({
    id: 'k-' + slug(c.description + ' ' + (c.number || '') + ' ' + grade), era: group, kind: 'card', sport: LABEL[cat] || cat,
    player: c.player || c.description, team: LABEL[cat] || cat, title: [c.set, c.number ? '#' + c.number : '', c.variant && c.variant !== 'Base' ? c.variant : ''].filter(Boolean).join(' '),
    desc: c.description, set: c.set, number: c.number || null, variant: c.variant || null, rookie: !!c.rookie, grade, card_id: c.card_id, image: img(c.image),
    sales7: c['7 Day Sales'] ?? null, sales30: c['30 Day Sales'] ?? null, year: '', value: null, series: [],
    change: { d1: null, d7: r1(g7), d30: r1(g30), d90: null }, y1: null, idx: null,
  }));
}
const tcg = await cardMovers(TCG, 'tcg', 10);
const non = await cardMovers(NONSPORT, 'nonsport', 3);

const cards = [...sportsRise, ...sportsFall].map(playerEntry).concat(tcg, non);
const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
const asOf = today.toISOString().slice(0, 10);
const asOfLabel = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const DATA = { mode: 'players', weekly: true, sample: false, asOf, weekOf: asOf, asOfLabel, source: 'ch', groups: { sports: 'Sports', tcg: 'TCG', nonsport: 'Non-sport' }, cards, indexes };
fs.writeFileSync(path.join(ROOT, 'js/data-cards.js'), `// Weekly Movers: 10 risers and 10 fallers each for Sports, TCG and Non-sport. Built by tools/build-movers.mjs
// (Mondays). Sports = 7-day % change in each player's index; TCG / Non-sport = 7-day market-price change of
// single cards at the grade each trades most. No dollar values here; prices live in data/topcards/<id>.json.
window.BPM_CARDS = ${JSON.stringify(DATA)};
`);
console.log('board', cards.length, '| sports', sportsRise.length, '+', sportsFall.length, '| tcg', tcg.length, '| non-sport', non.length);
