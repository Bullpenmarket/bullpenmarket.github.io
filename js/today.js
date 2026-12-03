/* Today's Report page */
document.addEventListener('DOMContentLoaded', () => {
  const { eraTag, CARDS, ED, byId, icon, esc, money, moneyFull, dir, pct, pill, signal, short, spark, countdown, ext } = window.BPM;
  const $ = (s) => document.querySelector(s);
  document.querySelectorAll('[data-icon]').forEach((h) => h.insertAdjacentHTML('afterbegin', icon(h.dataset.icon)));

  // First-visit intro banner (hidden for good once dismissed)
  const intro = $('#intro');
  if (intro) {
    let closed = false; try { closed = localStorage.getItem('bpm_intro_closed') === '1'; } catch (e) {}
    if (!closed) intro.hidden = false;
    intro.addEventListener('click', (e) => {
      if (e.target.closest('[data-intro-close]')) { intro.hidden = true; try { localStorage.setItem('bpm_intro_closed', '1'); } catch (er) {} }
      if (e.target.closest('[data-intro-pick]')) { const b = document.querySelector('#home-teams [data-pick]'); if (b) b.click(); else if (window.BPM_TEAMPICK) window.BPM_TEAMPICK.open(() => location.reload()); }
    });
  }

  // Masthead
  $('#edition-line').innerHTML = `<span class="chip gold">Edition No. ${String(ED.number).padStart(3, '0')}</span><span>${esc(ED.dateLabel)}</span><span class="dot"></span><span>${ED.readMinutes} min read</span><span class="dot"></span><span>Morning edition</span>`;
  $('#headline').textContent = ED.headline;
  $('#dek').textContent = ED.dek;
  const linkrow = (ls) => `<div class="linkrow">${ls.map((l) => `<a href="${l.url}" ${ext}>${esc(l.label)}${icon('out')}</a>`).join('')}</div>`;
  $('#quick').innerHTML = ED.quick.map((q) => `<div class="quick-item"><div><span class="chip" style="margin-bottom:8px">${esc(q.tag)}</span><p>${esc(q.text)}</p>${linkrow(q.links)}</div></div>`).join('');

  // Snapshot
  $('#indexes').innerHTML = ED.indexes.map((i) => `<a class="idx" href="${i.url}" ${ext}><div class="idx-name">${esc(i.name)}</div><div class="idx-val ${dir(i.value)}">${icon(i.value >= 0 ? 'tri_up' : 'tri_down')}${pct(i.value)}</div><div class="idx-sub">${esc(i.source)}</div></a>`).join('');
  const c = ED.composite, v = ED.volume;
  $('#composite').innerHTML = `
    <div class="composite"><div><div class="idx-name">${esc(c.name)}</div><div class="big">${esc(c.level)}</div></div><div style="text-align:right">${pill(c.value)}<div class="idx-sub" style="margin-top:4px">${esc(c.window)}</div></div></div>
    <p class="note" style="padding:10px 0;border-bottom:1px solid var(--line)">${esc(c.note)} <a href="${c.url}" ${ext}>${esc(c.source)}</a></p>
    <div class="snap-row"><span class="muted">${esc(v.label)}</span><span><span class="mono">${esc(v.value)}</span> <span class="muted">· ${esc(v.sub)}</span></span></div>
    <p class="note">Source: <a href="${v.url}" ${ext}>${esc(v.source)}</a></p>`;
  const ups = CARDS.filter((x) => signal(x) > 0.05).length, downs = CARDS.filter((x) => signal(x) < -0.05).length;
  $('#breadth').innerHTML = `<div class="snap-row" style="border:0;padding-bottom:0"><span class="muted">Weekly breadth</span><span class="mono"><span class="up">${ups} up</span> · <span class="down">${downs} down</span></span></div><div class="breadth-bar" aria-hidden="true"><span style="width:${(ups / CARDS.length) * 100}%"></span><span style="width:${(downs / CARDS.length) * 100}%"></span></div>`;

  // Movers
  function renderMovers(f) {
    const pool = CARDS.filter((x) => f === 'all' || x.era === f);
    const risers = pool.filter((x) => signal(x) > 0.05).sort((a, b) => signal(b) - signal(a)).slice(0, 12);
    const fallers = pool.filter((x) => signal(x) < -0.05).sort((a, b) => signal(a) - signal(b)).slice(0, 5);
    const row = (x, i) => `<li><button class="row${x.value == null ? ' pl' : ''}" data-card="${x.id}" aria-label="${esc(x.player)} ${esc(x.title)} details"><span class="rank">${String(i + 1).padStart(2, '0')}</span><span class="who"><b>${esc(x.player)}</b><span><span class="era-tag">${eraTag(x)}</span>${esc(x.title)}${x.grade ? ' · ' + esc(x.grade) : ''}</span></span>${pill(signal(x))}</button></li>`;
    $('#risers').innerHTML = risers.length ? risers.map(row).join('') : '<li class="empty">No risers in this group today. That happens in a cold tape.</li>';
    $('#fallers').innerHTML = fallers.length ? fallers.map(row).join('') : '<li class="empty">Nothing down in this group today.</li>';
    $('#risers-count').textContent = `${risers.length} shown`;
    $('#fallers-count').textContent = `Top ${fallers.length}`;
  }
  renderMovers('all');
  $('#show-more').addEventListener('click', () => $('#risers').classList.remove('collapsed'));
  const avg = (arr0) => { const arr = arr0.filter((v) => v != null); return arr.reduce((a, b) => a + b, 0) / (arr.length || 1); };
  const vin = CARDS.filter((x) => x.era === 'vintage'), mod = CARDS.filter((x) => x.era === 'modern'), tcg = CARDS.filter((x) => x.era === 'tcg');
  const best = CARDS.filter((x) => signal(x) != null).sort((a, b) => signal(b) - signal(a))[0];
  $('#averages').innerHTML = `<div class="panel-head"><h3>Group Averages</h3><span class="chip">Card Ladder</span></div>
    <div style="padding:4px 18px 10px">
      <div class="snap-row"><span>Vintage <span class="muted">· 7-day avg</span></span>${pill(avg(vin.map(signal)))}</div>
      <div class="snap-row"><span>Modern <span class="muted">· 7-day avg</span></span>${pill(avg(mod.map(signal)))}</div>
      ${tcg.length ? `<div class="snap-row"><span>TCG <span class="muted">· 7-day avg</span></span>${pill(avg(tcg.map(signal)))}</div>` : ''}
      <div class="snap-row"><span>Hottest player</span><button class="card-chip" data-card="${best.id}">${esc(best.player)} <span class="mono up">${pct(signal(best))}</span></button></div>
    </div>`;
  $('#mover-seg').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $('#mover-seg').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    renderMovers(b.dataset.f);
  });

  // Why it moved
  const effLabel = { bullish: '▲ Likely up', bearish: '▼ Likely down', mixed: '● Mixed', watch: '● Watch' };
  const chips = (ids) => ids.filter((id) => byId[id]).map((id) => { const x = byId[id]; return `<button class="card-chip" data-card="${id}">${esc(short(x))}${x.sample || signal(x) == null ? '' : ` <span class="mono ${dir(signal(x))}">${pct(signal(x))}</span>`}</button>`; }).join('');
  $('#why').innerHTML = ED.why.map((w, i) => `
    <article class="panel why">
      <div style="display:grid;gap:14px;align-content:start">
        <span class="why-num">0${i + 1} / WHY IT MOVED</span>
        <h3>${esc(w.title)}</h3>
        <p>${esc(w.body)}</p>
        ${linkrow(w.links)}
      </div>
      <div style="display:grid;gap:14px;align-content:start">
        <div class="effect-box"><span class="effect ${w.effect}">${effLabel[w.effect]}</span><p>${esc(w.effectText)}</p></div>
        ${w.cards.length ? `<div><p class="note" style="margin-bottom:8px">Cards on the board</p><div class="card-chips">${chips(w.cards)}</div></div>` : ''}
      </div>
    </article>`).join('');

  // News
  const sports = ['All', ...new Set(ED.news.map((n) => n.sport))];
  $('#news-filter').innerHTML = sports.map((s, i) => `<button aria-pressed="${i === 0}" data-s="${s}">${s}<span>${s === 'All' ? ED.news.length : ED.news.filter((n) => n.sport === s).length}</span></button>`).join('');
  function renderNews(s) {
    $('#news').innerHTML = ED.news.filter((n) => s === 'All' || n.sport === s).map((n) => `
      <li class="news-item">
        <div class="news-meta"><span class="sport">${esc(n.sport)}</span><span>${esc(n.type)}</span><span>${esc(n.time)}</span></div>
        <div class="news-body">
          <h3 class="h4">${esc(n.title)}</h3>
          <p>${esc(n.what)}</p>
          <div class="effect-line"><span class="effect ${n.effect}">${effLabel[n.effect]}</span><span>${esc(n.effectText)}</span></div>
          ${n.cards.length ? `<div class="affects">Cards affected <div class="card-chips">${chips(n.cards)}</div></div>` : ''}
          ${linkrow(n.links)}
        </div>
      </li>`).join('');
  }
  renderNews('All');
  $('#news-filter').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $('#news-filter').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    renderNews(b.dataset.s);
  });

  // Sales
  $('#sales tbody').innerHTML = ED.sales.map((s) => `<tr><td><a href="${s.url}" ${ext}><b>${esc(s.title)}</b></a><span class="sub">${esc([s.grade, s.date, s.note].filter(Boolean).join(' · '))}</span></td><td class="muted">${esc(s.venue)}</td><td class="num ${s.down ? 'down' : ''}">${moneyFull(s.price)}</td></tr>`).join('');

  // Watch + releases
  $('#watch').innerHTML = ED.watch.map((w) => `<li><span class="when">${esc(w.when)}</span><span>${esc(w.what)}<span class="why2">${esc(w.why)}</span></span></li>`).join('');
  const mon = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = (d) => new Date(d + 'T12:00:00').getDate();
  $('#releases').innerHTML = ED.releases.map((r) => `<li><span class="rel-date">${mon(r.date)}<b>${day(r.date)}</b></span><span>${esc(r.name)}</span>${r.hot ? '<span class="chip outline-gold">Big one</span>' : '<span></span>'}</li>`).join('');
  $('#rel-src').href = ED.releasesSource.url;
  $('#rel-src').textContent = 'Source: ' + ED.releasesSource.label.split(' ')[0] + ' ' + ED.releasesSource.label.split(' ')[1];

  // Auctions
  const A = window.BPM_AUCTIONS;
  const renderAuctions = () => {
    $('#auctions').innerHTML = A.events.slice().sort((a, b) => new Date(a.ends) - new Date(b.ends)).map((a) => {
      const ms = new Date(a.ends) - Date.now();
      return `<a class="panel auction ${ms < 3 * 864e5 ? 'urgent' : ''}" href="${a.url}" ${ext}><span class="go">${icon('out')}</span><span class="house">${esc(a.house)}</span><span class="name">${esc(a.name)}</span><span class="muted" style="font-size:var(--text-sm)">${esc(a.type)} · ends ${esc(a.endsLabel)}</span><span class="countdown"><small>Closes in</small>${countdown(a.ends)}</span></a>`;
    }).join('') ;
  };
  renderAuctions();
  setInterval(renderAuctions, 60000);

  // Product drops teaser
  const DR = window.BPM_DROPS;
  if (DR && document.getElementById('home-drops')) {
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const dd = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
    const nd = (p) => Math.round((dd(p.date) - t0) / 864e5);
    const soon = DR.products.filter((p) => nd(p) > 0).sort((a, b) => dd(a.date) - dd(b.date)).slice(0, 3);
    const out = DR.products.filter((p) => nd(p) <= 0).sort((a, b) => dd(b.date) - dd(a.date)).slice(0, 5 - soon.length);
    document.getElementById('home-drops').innerHTML = [...soon, ...out].map((p) => {
      const n = nd(p);
      return `<a class="cal-item" href="drops.html#${p.id}"><span class="cal-date mono">${n > 0 ? 'Drops ' : 'Out '}${esc(dd(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}</span><span class="cal-name">${esc(p.name)}</span><span class="muted cal-sub">${esc(p.company)} · Chase: ${esc(p.chase[0] ? p.chase[0].card : 'TBA')}</span></a>`;
    }).join('');
  }
});

/* Today & tonight's games (Today page) */
document.addEventListener('DOMContentLoaded', () => {
  const { ED, byId, esc, ext, icon, short, dir, pct, signal } = window.BPM;
  const L = window.BPM_LIVE || {};
  const etDay = (d) => d.toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  const etHour = (d) => Number(d.toLocaleString('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: 'America/New_York' }));
  const today = etDay(new Date());
  // The afternoon update can refresh tonight's list in BPM_LIVE.tonight; otherwise use the morning edition's.
  const T = (L.tonight && L.tonight.date === today && Array.isArray(L.tonight.games) && L.tonight.games.length) ? L.tonight : ED.tonight;
  const S = (L.scores && L.scores.date === today && Array.isArray(L.scores.items) && L.scores.items.length) ? L.scores : null;
  const sec = document.getElementById('tonight-sec'), box = document.getElementById('tonight'), sbox = document.getElementById('scores');
  if (!sec || ((!T || !Array.isArray(T.games) || !T.games.length) && !S)) return;
  // From 3 PM ET, move scores & tonight's games up to sit right under Happening Now.
  if (etHour(new Date()) >= 15) {
    const anchor = document.getElementById('live-sec');
    if (anchor) anchor.after(sec);
    document.getElementById('tonight-h').textContent = S ? 'Today’s Scores & Tonight’s Games' : 'Tonight’s Games That Move Cards';
    sec.classList.add('tonight-up');
  }
  if (S && sbox) {
    const asOf = new Date(S.asOf);
    sbox.hidden = false;
    sbox.innerHTML = `<div class="scores-head"><h3>Today’s results</h3>${isNaN(asOf) ? '' : `<span class="note">Final scores as of ${asOf.toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })} ET</span>`}</div>
      <ul class="scores-list" role="list">${S.items.map((r) => {
        const aw = Number(r.awayScore) > Number(r.homeScore), hw = Number(r.homeScore) > Number(r.awayScore);
        return `<li class="score">
          <div class="score-top"><span class="chip">${esc(r.league)}</span><span class="score-status mono">${esc(r.status || 'Final')}</span></div>
          <div class="score-row${aw ? ' win' : ''}"><span>${esc(r.away)}</span><b class="mono">${esc(r.awayScore)}</b></div>
          <div class="score-row${hw ? ' win' : ''}"><span>${esc(r.home)}</span><b class="mono">${esc(r.homeScore)}</b></div>
          ${r.note ? `<p class="score-note">${esc(r.note)}</p>` : ''}
          ${r.url ? `<a class="score-src" href="${r.url}" ${ext}>${esc(r.source || 'Recap')}${icon('out')}</a>` : ''}
        </li>`; }).join('')}</ul>`;
  }
  if (!T || !Array.isArray(T.games)) { sec.hidden = false; box.hidden = true; return; }
  const TP = window.BPM_TEAMPICK;
  const LIVE_MS = 4 * 36e5; // keep a game up for about 4 hours after it starts
  let mine = new Set();
  function paint() {
    const now = Date.now();
    const games = T.games.map((g, i) => ({ ...g, i, t: g.start ? new Date(g.start).getTime() : null }))
      .filter((g) => g.t == null || g.t + LIVE_MS > now)
      .map((g) => ({ ...g, mine: (g.teams || []).some((k) => mine.has(k)) }))
      .sort((a, b) => (b.mine - a.mine) || ((a.t || 0) - (b.t || 0)) || (a.i - b.i));
    sec.hidden = false;
    if (T.label) document.getElementById('tonight-kicker').textContent = T.label;
    if (!games.length) {
      box.innerHTML = '<p class="muted">Tonight’s games are done. Results and card moves will be in the next edition.</p>';
      return;
    }
    box.innerHTML = games.map((g) => {
      const live = g.t != null && g.t <= now;
      const chips = (g.cards || []).filter((id) => byId[id]).map((id) => { const x = byId[id]; return `<button class="card-chip" data-card="${id}">${esc(short(x))}${x.sample || signal(x) == null ? '' : ` <span class="mono ${dir(signal(x))}">${pct(signal(x))}</span>`}</button>`; }).join('');
      return `<article class="panel tg${g.mine ? ' tg-mine' : ''}">
        <div class="tg-top"><span class="chip">${esc(g.league)}</span>${g.mine ? '<span class="chip gold">Your team</span>' : ''}<span class="tg-time mono">${live ? 'Under way' : esc(g.time || '')}</span></div>
        <h3 class="tg-game">${esc(g.game)}</h3>
        ${g.tv || g.stakes ? `<p class="tg-meta">${esc([g.tv, g.stakes].filter(Boolean).join(' · '))}</p>` : ''}
        ${g.players && g.players.length ? `<p class="tg-players"><span class="muted">Watch:</span> ${g.players.map((x) => `<span class="ch-name" data-player="${esc(x)}">${esc(x)}</span>`).join(', ')}</p>` : ''}
        <p class="tg-angle">${esc(g.angle || '')}</p>
        ${chips ? `<div class="card-chips">${chips}</div>` : ''}
        ${(g.links || []).length ? `<div class="linkrow">${g.links.map((l) => `<a href="${l.url}" ${ext}>${esc(l.label)}${icon('out')}</a>`).join('')}</div>` : ''}
      </article>`;
    }).join('');
  }
  paint();
  setInterval(paint, 5 * 60000);
  if (TP) TP.whenReady(async () => { mine = new Set(await TP.get()); paint(); });
});

/* Your teams + weekly picks (Today page) */
document.addEventListener('DOMContentLoaded', () => {
  const { esc } = window.BPM;
  const N = window.BPM_NEWS, W = window.BPM_WEEK, TP = window.BPM_TEAMPICK;
  const box = document.getElementById('home-teams');
  if (box && N && TP) {
    const paint = (mine) => {
      const set = new Set(mine);
      const hits = N.items.filter((n) => n.teams.some((t) => set.has(t)));
      if (!mine.length) {
        box.innerHTML = `<div class="panel-head" style="margin:0"><h3>Your teams</h3><button class="btn" type="button" data-pick>Pick your teams</button></div><p class="muted" style="font-size:var(--text-sm)">Pick your NFL, NBA, MLB, NHL, WNBA, college and soccer teams and your favorite golfers (soccer covers the Premier League, La Liga, Serie A, Bundesliga, Ligue 1 and more). Their news will show up here first.</p>`;
      } else {
        box.innerHTML = `<div class="panel-head" style="margin:0"><h3>Your teams</h3><button class="btn" type="button" data-pick>Edit teams</button></div>${hits.length ? `<ul role="list">${hits.slice(0, 4).map((n) => `<li><a href="news.html#${n.id}"><b>${esc(n.headline)}</b><span>${esc(n.league)} · ${esc(n.teams.filter((t) => set.has(t)).map((t) => TP.NAME[t]).join(', '))}</span></a></li>`).join('')}</ul><a class="note" href="news.html#mine">All of your teams' news →</a>` : '<p class="muted" style="font-size:var(--text-sm)">No news on your teams from last night. The full rundown is on <a href="news.html">Player &amp; Team News</a>.</p>'}`;
      }
    };
    box.addEventListener('click', (e) => { if (e.target.closest('[data-pick]')) TP.open(paint); });
    paint([]);
    TP.whenReady(async () => paint(await TP.get()));
  }
  const wk = document.getElementById('home-week');
  if (wk && W) wk.innerHTML = W.picks.map((p) => `<a class="panel" href="week.html"><span class="chip gold" style="justify-self:start">${esc(p.type)}</span><b>${esc(p.title)}</b><span class="muted" style="font-size:var(--text-sm)">${esc(p.why[0])}</span></a>`).join('');
});

/* Happening Now strip (js/data-live.js, refreshed during the day) */
(function () {
  const L = window.BPM_LIVE; const sec = document.getElementById('live-sec');
  if (!L || !sec) return;
  const hasItems = !!(L.items && L.items.length);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let mine = new Set(); try { mine = new Set(JSON.parse(localStorage.getItem('bpm_fav_teams') || '[]')); } catch (e) {}
  const items = (L.items || []).map((x, i) => ({ ...x, i, m: (x.teams || []).some((t) => mine.has(t)) })).sort((a, b) => (b.m - a.m) || (a.i - b.i));
  const u = new Date(L.updated);
  document.getElementById('live-upd').textContent = isNaN(u) ? '' : 'Updated ' + u.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET';
  if (!hasItems) document.getElementById('live').hidden = true;
  document.getElementById('live').innerHTML = items.map((x) => `<li class="live-item"><div class="live-meta"><span class="chip gold">${esc(x.sport)}</span>${x.m ? '<span class="chip outline-gold">Your team</span>' : ''}<span class="muted">${esc(x.when)}</span></div><a class="live-title" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>${x.cardAngle ? `<p class="live-angle">${esc(x.cardAngle)}</p>` : ''}<span class="live-src">${esc(x.source)}</span></li>`).join('');
  const golfShown = renderGolf(L.golf, mine, esc);
  if (hasItems || golfShown) sec.hidden = false;
})();

/* Golf leaderboard row for tournament weeks (BPM_LIVE.golf). A snapshot from news coverage, not live scoring. */
function renderGolf(G, mine, esc) {
  const box = document.getElementById('golf-tape');
  if (!box || !Array.isArray(G) || !G.length) return false;
  const etDay = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  const shift = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const slug = (n) => 'golf-' + String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const evs = G.filter((e) => e.start && e.end && etDay >= shift(e.start, -2) && etDay <= shift(e.end, 1))
    .map((e, i) => ({ ...e, i, m: (e.teams || []).some((t) => mine.has(t)) || (e.leaders || []).some((p) => mine.has(slug(p.name))) }))
    .sort((a, b) => (b.m - a.m) || (a.i - b.i));
  if (!evs.length) return false;
  const cls = (v) => { const s = String(v).trim(); return /^-/.test(s) ? 'up' : /^\+/.test(s) ? 'down' : ''; };
  const asOf = (s) => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET'; };
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const group = (e) => {
    const st = e.status === 'final' ? 'Final' : e.status === 'live' ? [e.round, 'as of ' + asOf(e.asOf)].filter(Boolean).join(' · ') : 'Preview';
    const body = (e.status === 'upcoming' || !(e.leaders || []).length)
      ? (e.notes || []).map((n) => `<span class="gt-note">${esc(n)}</span>`).join('')
      : e.leaders.slice(0, 10).map((p) => `<span class="gt-p${mine.has(slug(p.name)) ? ' gt-mine' : ''}"><i>${esc(p.pos)}</i>${esc(p.name)}<b class="${cls(p.toPar)}">${esc(p.toPar)}</b>${p.thru ? `<em>${esc(p.thru)}</em>` : ''}</span>`).join('');
    return `<span class="gt-ev"><a href="${esc(e.board || e.url)}" ${ext}><b>${esc(e.event.toUpperCase())}</b></a><span class="gt-st">${esc(e.tour)} · ${esc(st)}</span></span>${body}<a class="gt-src" href="${esc(e.url)}" ${ext}>via ${esc(e.source)}</a>`;
  };
  const html = evs.map(group).join('<span class="gt-sep" aria-hidden="true"></span>');
  const len = html.replace(/<[^>]+>/g, '').length;
  box.innerHTML = `<span class="tape-label">GOLF</span><div class="gt-view"><div class="gt-track" style="animation-duration:${Math.max(40, Math.round(len * 0.22))}s"><div class="gt-run">${html}</div><div class="gt-run" aria-hidden="true">${html}</div></div></div>`;
  box.querySelectorAll('.gt-run[aria-hidden] a').forEach((a) => a.setAttribute('tabindex', '-1'));
  box.hidden = false;
  return true;
}

/* Final scores ticker (BPM_LIVE.scores items + more). Today's finals; before 3 PM ET, last night's. Snapshot, not live. */
(function () {
  const L = window.BPM_LIVE, box = document.getElementById('scores-tape');
  if (!L || !box || !L.scores) return;
  const S = L.scores, now = new Date();
  const etDay = (d) => d.toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  const hr = Number(now.toLocaleString('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: 'America/New_York' }));
  const today = etDay(now), yest = etDay(new Date(now.getTime() - 864e5));
  const label = S.date === today ? 'FINALS' : (S.date === yest && hr < 15 ? 'LAST NIGHT' : null);
  const rows = [...(S.items || []), ...(S.more || [])].filter((r) => r && r.away && r.home && r.awayScore != null && r.homeScore != null);
  if (!label || !rows.length) return;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const leagues = []; const by = {};
  rows.forEach((r) => { const k = r.league || 'Other'; if (!by[k]) { by[k] = []; leagues.push(k); } by[k].push(r); });
  const one = (r) => {
    const a = Number(r.awayScore), h = Number(r.homeScore);
    const inner = `<span class="${a > h ? 'st-w' : ''}">${esc(r.away)} ${esc(r.awayScore)}</span><span class="st-at">${S.atSep || ','}</span><span class="${h > a ? 'st-w' : ''}">${esc(r.home)} ${esc(r.homeScore)}</span><em>${esc(r.status || 'Final')}</em>`;
    return r.url ? `<a class="st-g" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<span class="st-g">${inner}</span>`;
  };
  const html = leagues.map((k) => `<span class="st-lg">${esc(k)}</span>${by[k].map(one).join('<span class="st-dot" aria-hidden="true">·</span>')}`).join('<span class="gt-sep" aria-hidden="true"></span>');
  const len = rows.length * 40 + leagues.length * 12;
  const asOf = new Date(S.asOf);
  const when = isNaN(asOf) ? '' : `<span class="st-asof">as of ${asOf.toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })} ET</span>`;
  box.innerHTML = `<span class="tape-label">${label}</span><div class="gt-view"><div class="gt-track" style="animation-duration:${Math.max(60, Math.round(len * 0.45))}s"><div class="gt-run">${when}${html}</div><div class="gt-run" aria-hidden="true">${when}${html}</div></div></div>`;
  box.querySelectorAll('.gt-run[aria-hidden] a').forEach((a) => a.setAttribute('tabindex', '-1'));
  box.hidden = false;
})();
