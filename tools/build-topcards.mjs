// Builds data/topcards/<id>.json, the Card Hedge card data behind every card, player and ticker on the site:
//   <board id>   Weekly Movers names (top cards in the player's Card Hedge index)
//   p-<slug>     players named in News, tonight's games and Card/Player of the Week (same as above)
//   c-<slug>     specific cards (News "Cards to watch", Card of the Week), matched with card-match
// Ids use slug() below; js/app.js uses the same slug. Modes: (no args) everything; --new only ids with
// no file yet; or a list of ids.
// For each name: Card Hedge player index (its key cards + the grade each trades at), card photos,
// last 3 sales (avg) and a 180-day daily price series per card. Run weekly with the board:
//   (from site/) node tools/build-topcards.mjs        (all names)   node tools/build-topcards.mjs daniels-24p
// Paces itself under the API rate limit and caches every response in /tmp/chcache, so it can resume.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const HANDLE = process.env.CH_HANDLE || 'custom-cred:c1736a89-458a-47ee-b0ca-8f04b1eb8521@api.cardhedger.com';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'data/topcards');
const CACHE = '/tmp/chcache';
const PER_PLAYER = 6, GAP_MS = 6800, TTL_H = 20;
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(CACHE, { recursive: true });

global.window = {};
await import(path.join(ROOT, 'js/data-cards.js'));
const BOARD = window.BPM_CARDS.cards;
for (const f of ['data-news', 'data-edition', 'data-week']) await import(path.join(ROOT, 'js/' + f + '.js'));
const slug = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const LEAGUE = { NBA: 'Basketball', WNBA: 'Basketball', NFL: 'Football', MLB: 'Baseball', NHL: 'Hockey', Soccer: 'Soccer', Golf: 'Golf' };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
async function ch(p, body, method = 'POST') {
  const key = crypto.createHash('md5').update(p + JSON.stringify(body)).digest('hex');
  const f = path.join(CACHE, key + '.json');
  if (fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < TTL_H * 3600e3) return JSON.parse(fs.readFileSync(f, 'utf8'));
  for (let attempt = 0; attempt < 8; attempt++) {
    const wait = last + GAP_MS - Date.now(); if (wait > 0) await sleep(wait);
    last = Date.now();
    const url = 'https://api.cardhedger.com/v1/cards/' + p + (method === 'GET' && body ? '?' + new URLSearchParams(body) : '');
    const args = ['credentials', 'run', HANDLE, '--', 'curl', '-s', '-m', '40', '-w', '\n%{http_code}', '-X', method, url, '-H', 'Content-Type: application/json'];
    if (method === 'POST') args.push('-d', JSON.stringify(body));
    let out; try { out = execFileSync('pplx', args, { encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { out = '\n000'; }
    const i = out.lastIndexOf('\n'); const code = out.slice(i + 1).trim(), txt = out.slice(0, i);
    if (code === '429' || code === '000' || code.startsWith('5')) { await sleep(15000 * (attempt + 1)); continue; }
    let j = null; try { j = JSON.parse(txt); } catch (e) {}
    const res = { code: Number(code), body: j };
    fs.writeFileSync(f, JSON.stringify(res));
    return res;
  }
  throw new Error('Card Hedge kept refusing ' + p);
}

const CAT = { 'Pokémon': 'Pokemon', 'Yu-Gi-Oh!': 'Yu-Gi-Oh', 'Magic: The Gathering': 'Magic', 'Dragon Ball': 'Dragon Ball', 'One Piece': 'One Piece' };
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const img = (u) => (typeof u === 'string' && u ? (u.startsWith('//') ? 'https:' + u : u) : null);
const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : null; };

async function findPlayer(b) {
  const cat = b.sport ? (CAT[b.sport] || b.sport) : null;
  const tries = [b.player, plain(b.player), plain(b.player).replace(/\./g, '').replace(/\s+Jr$/, ' Jr.')];
  for (const name of [...new Set(tries)]) {
    const r = await ch('player-index', cat ? { name, category: cat, include_constituents: true } : { name, include_constituents: true });
    if (r.code === 200 && r.body?.constituents?.length) return r.body;
    if (r.code === 409 && r.body?.candidates?.length) {
      const c = r.body.candidates[0];
      const r2 = await ch('player-index', { player_id: c.player_id, include_constituents: true });
      if (r2.code === 200 && r2.body?.constituents?.length) return r2.body;
    }
  }
  const s = await ch('player-search', cat ? { search: plain(b.player).replace(/\./g, ' '), count: 5, category: cat } : { search: plain(b.player).replace(/\./g, ' '), count: 5 });
  for (const p of (s.body?.players || s.body?.results || []).filter((p) => plain(p.name || '').toLowerCase().replace(/[^a-z]/g, '') === plain(b.player).toLowerCase().replace(/[^a-z]/g, ''))) {
    const r = await ch('player-index', { player_id: p.player_id, include_constituents: true });
    if (r.code === 200 && r.body?.constituents?.length) return r.body;
  }
  return null;
}

async function last3(card_id, grade) {
  const r = await ch('comps', { card_id, grade, count: 10, include_raw_prices: true });
  const seen = new Set(), out = [];
  // Same outlier rule Card Hedge uses for its comp: drop sales outside the IQR fences of the recent sales.
  const ps = (r.body?.raw_prices || []).map((x) => num(x.price)).filter((v) => v != null && v > 0).sort((a, b) => a - b);
  const q = (f) => { const i = (ps.length - 1) * f, lo = Math.floor(i); return ps[lo] + (ps[Math.min(lo + 1, ps.length - 1)] - ps[lo]) * (i - lo); };
  const [f1, f3] = ps.length >= 4 ? [q(0.25), q(0.75)] : [null, null];
  const okP = (v) => f1 == null || (v >= f1 - 1.5 * (f3 - f1) && v <= f3 + 1.5 * (f3 - f1));
  for (const s of (r.body?.raw_prices || [])) {
    const k = (s.sale_url || '') + '|' + s.price + '|' + String(s.sale_date).slice(0, 10);
    if (seen.has(k)) continue; seen.add(k);
    const p = num(s.price); if (p == null || p <= 0 || !okP(p)) continue;
    out.push({ price: p, date: String(s.sale_date).slice(0, 10), venue: s.price_source || null, url: s.sale_url || null });
    if (out.length === 3) break;
  }
  if (!out.length) return null;
  const value = Math.round((out.reduce((a, s) => a + s.price, 0) / out.length) * 100) / 100;
  const thin = out.length < 3 || Date.now() - new Date(out[out.length - 1].date + 'T12:00:00Z').getTime() > 30 * 864e5;
  return { value, sales: out, thin };
}

async function series(card_id, grade) {
  const r = await ch('prices-by-card', { card_id, grade, days: 180 });
  const m = new Map();
  for (const p of (r.body?.prices || [])) { const v = num(p.price); if (v != null) m.set(String(p.closing_date).slice(0, 10), v); }
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

async function cardRec(card_id, grade, m, sales30) {
  const [p, ser] = [await last3(card_id, grade), await series(card_id, grade)];
  return {
    card_id, name: m.description, set: m.set || null, number: m.number || null, variant: m.variant || null,
    rookie: !!m.rookie, image: img(m.image), grade, sales30: sales30 ?? m['30 Day Sales'] ?? null,
    value: p?.value ?? null, sales: p?.sales || [], thin: p ? p.thin : true, series: ser,
  };
}

// A specific card: card-match picks the exact card; grade from the text (e.g. "PSA 10"), else PSA 10, else Raw.
async function buildCard(t) {
  const r = await ch('card-match', { query: t.query, ...(t.category ? { category: t.category } : {}), max_candidates: 8 });
  const m = r.body?.match || r.body?.card || r.body?.best_match || (r.body?.cards || [])[0];
  if (!m || !m.card_id || (r.body?.confidence ?? m.confidence ?? 1) < 0.7) { console.log('NO MATCH', t.id, t.query); return { id: t.id, missing: true }; }
  const g = (t.query.match(/\b(PSA|BGS|SGC|CGC)\s?\d+(\.5)?\b/i) || [])[0];
  let grade = g ? g.toUpperCase().replace(/^(PSA|BGS|SGC|CGC)\s?/, '$1 ') : 'PSA 10';
  let card = await cardRec(m.card_id, grade, m);
  if (card.value == null && !g) { const raw = await cardRec(m.card_id, 'Raw', m); if (raw.value != null) card = raw; }
  const rec = { id: t.id, kind: 'card', query: t.query, title: m.description, player: m.player || null, asOf: new Date().toISOString().slice(0, 10), confidence: r.body?.confidence ?? m.confidence ?? null, cards: [card] };
  fs.writeFileSync(path.join(OUT, t.id + '.json'), JSON.stringify(rec));
  console.log('OK', t.id, m.description, card.grade, card.value);
  return rec;
}

async function build(b) {
  if (b.kind === 'card') return buildCard(b);
  const pi = await findPlayer(b);
  if (!pi) { console.log('NO INDEX', b.id, b.player); return { id: b.id, missing: true }; }
  const cons = pi.constituents.filter((c) => c.owned_by_player !== false).slice(0, PER_PLAYER);
  const s = await ch('search-cards-wsort', { player: pi.player.name, sort_by: 'sales_30day', sort_order: 'desc', page_size: 100 });
  const meta = new Map((s.body?.cards || []).map((c) => [c.card_id, c]));
  const cards = [];
  for (const c of cons) {
    let m = meta.get(c.card_id);
    if (!m) { const d = await ch('card-details', { card_id: c.card_id }); m = d.body?.cards?.[0] || {}; }
    cards.push(await cardRec(c.card_id, c.grade, { ...m, description: m.description || c.card_name, set: m.set || c.set, variant: m.variant || c.variant }, c.volume_30d));
  }
  const rec = { id: b.id, kind: 'player', board: b.player, chPlayer: pi.player.name, chPlayerId: pi.player.player_id, asOf: new Date().toISOString().slice(0, 10), indexAsOf: pi.index?.as_of || null, cards };
  fs.writeFileSync(path.join(OUT, b.id + '.json'), JSON.stringify(rec));
  console.log('OK', b.id, pi.player.name, cards.length, cards.map((c) => c.value).join(','));
  return rec;
}

const norm = (x) => plain(String(x)).toLowerCase().replace(/[^a-z]/g, '');
const onBoard = new Set(BOARD.flatMap((b) => [norm(b.player), norm(b.clPlayer || '')]));
const T = BOARD.map((b) => ({ ...b, kind: 'player' }));
const seen = new Set(T.map((t) => t.id));
const addP = (name, league) => { const id = 'p-' + slug(name); if (!name || onBoard.has(norm(name)) || seen.has(id)) return; seen.add(id); T.push({ id, kind: 'player', player: name, sport: LEAGUE[league] || null }); };
const addC = (q, league) => { const id = 'c-' + slug(q); if (!q || seen.has(id)) return; seen.add(id); T.push({ id, kind: 'card', query: q, category: LEAGUE[league] || null }); };
for (const p of (window.BPM_WEEK?.picks || [])) { addP(p.player, p.league); if (/card/i.test(p.type)) addC(p.title, p.league); }
for (const n of (window.BPM_NEWS?.items || [])) { (n.players || []).forEach((x) => addP(x, n.league)); (n.watch || []).forEach((w) => addC(w.q, n.league)); }
for (const g of (window.BPM_EDITION?.tonight?.games || [])) (g.players || []).forEach((x) => addP(x, g.league));
const args = process.argv.slice(2), NEW = args.includes('--new'), only = args.filter((a) => !a.startsWith('--'));
const list = only.length ? T.filter((b) => only.includes(b.id)) : NEW ? T.filter((b) => !fs.existsSync(path.join(OUT, b.id + '.json'))) : T;
console.log('targets', list.length, 'of', T.length);
const writeIdx = () => fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify({ asOf: new Date().toISOString().slice(0, 10), ids: fs.readdirSync(OUT).filter((f) => f.endsWith('.json') && f !== 'index.json').map((f) => f.slice(0, -5)).sort() }));
const done = [];
for (const b of list) {
  try { const r = await build(b); done.push({ id: b.id, ok: !r.missing }); } catch (e) { console.log('FAIL', b.id, e.message); done.push({ id: b.id, ok: false }); }
  writeIdx();
}
writeIdx();
console.log('DONE', done.filter((d) => d.ok).length + '/' + done.length);
