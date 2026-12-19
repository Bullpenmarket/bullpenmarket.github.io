/* Bullpen Market — shared layout + helpers */
(function () {
  const CARDS = (window.BPM_CARDS && window.BPM_CARDS.cards) || [];
  const ED = window.BPM_EDITION || {};
  const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  // Daily ticker: 1-day player-index moves (js/data-ticker.js). Ticker names that aren't on the weekly board
  // still open their own panel; board names get today's 1-day move added to their panel.
  const TICK = window.BPM_TICKER && (Date.now() - Date.parse(window.BPM_TICKER.asOf + 'T12:00:00')) / 864e5 <= 4 ? window.BPM_TICKER : null;
  if (TICK) TICK.items.forEach((t) => { const c = byId[t.id]; if (c) { c.change = { ...c.change, d1: t.change.d1 }; c.d1Day = t.idx.read; } else byId[t.id] = { ...t, d1Day: t.idx.read, tickerOnly: true }; });

  const ICON = {
    out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    up: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    down: '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>',
    cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    tri_up: '<path d="M12 5l8 13H4z" fill="currentColor" stroke="none"/>',
    tri_down: '<path d="M12 19L4 6h16z" fill="currentColor" stroke="none"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const money = (n) => {
    if (n == null) return '—';
    if (n >= 1e6) return '$' + (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, '') + 'M';
    return '$' + Math.round(n).toLocaleString('en-US');
  };
  const moneyFull = (n) => (n == null ? '—' : '$' + Math.round(n).toLocaleString('en-US'));
  const dir = (v) => (v == null ? 'flat' : v > 0.05 ? 'up' : v < -0.05 ? 'down' : 'flat');
  const pct = (v) => (v == null ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%');
  const pill = (v) => (v == null ? '<span class="pill flat">—</span>' : `<span class="pill ${dir(v)}">${dir(v) === 'up' ? '▲' : dir(v) === 'down' ? '▼' : '■'} ${pct(v)}</span>`);
  const chg = (v) => `<span class="chg ${dir(v)}">${pct(v)}</span>`;
  // Signal window: modern moves on 7 days, vintage on 30 days
  const PLAYERS = !!(window.BPM_CARDS && window.BPM_CARDS.mode === 'players');
  const signal = (c) => (PLAYERS || c.era === 'modern' ? c.change.d7 : c.change.d30);
  const signalLabel = (c) => (PLAYERS || c.era === 'modern' ? '7D' : '30D');
  const eraName = (c) => (c.era === 'vintage' ? 'Vintage' : c.era === 'tcg' ? 'TCG · ' + c.sport : c.era === 'nonsport' ? 'Non-sport · ' + c.sport : c.era === 'sports' ? 'Sports' : 'Modern');
  const eraTag = (c) => (c.era === 'vintage' ? 'VIN' : c.era === 'tcg' ? 'TCG' : c.era === 'nonsport' ? 'NON' : c.era === 'sports' ? c.sport.slice(0, 3).toUpperCase() : 'MOD');
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const short = (c) => {
    const p = c.player;
    if (p.includes('/')) return 'Bird/Magic';
    if (p.includes('De La Cruz')) return 'De La Cruz';
    if (c.kind === 'card') return p.length <= 16 ? p : p.split(/[\s-]+/)[0];
    const parts = p.replace(/,?\s+(Jr\.?|Sr\.?|II|III|IV)$/, '').split(' ');
    return parts[parts.length - 1];
  };

  function spark(series, w = 84, h = 28, days = 30) {
    const s = (series || []).slice(-days);
    if (s.length < 2) return '<span class="muted" aria-hidden="true">—</span>';
    const min = Math.min(...s), max = Math.max(...s), r = max - min || 1;
    const pts = s.map((v, i) => [(i / (s.length - 1)) * w, h - 2 - ((v - min) / r) * (h - 4)]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const col = s[s.length - 1] >= s[0] ? 'var(--up)' : 'var(--down)';
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
  }

  // ---------- Deep-dive links ----------
  function links(c) {
    if (PLAYERS) {
      const q = encodeURIComponent(String(c.kind === 'card' ? c.desc : c.player).normalize('NFD').replace(/[\u0300-\u036f]/g, '')) + (c.kind === 'card' ? '' : '+card');
      return [
        { name: 'eBay sold', sub: 'Recent sold listings', url: `https://www.ebay.com/sch/i.html?_nkw=${q}&LH_Sold=1&LH_Complete=1` },
        { name: 'eBay live auctions', sub: 'Ending soonest', url: `https://www.ebay.com/sch/i.html?_nkw=${q}&LH_Auction=1&_sop=1` },
        { name: 'Goldin', sub: 'Search live lots', url: `https://goldin.co/buy?search=${q}` },
        { name: 'Fanatics Collect', sub: 'Weekly auction search', url: `https://www.fanaticscollect.com/weekly-auction?q=${q}&type=WEEKLY` },
        { name: 'Heritage', sub: 'Search lots & archives', url: `https://sports.ha.com/c/search-results.zx?N=0&Ntt=${q}` },
        { name: 'PSA Auction Prices', sub: 'Graded sale history', url: 'https://www.psacard.com/auctionprices' },
      ].filter((l) => c.kind !== 'card' || /eBay/.test(l.name));
    }
    const full = encodeURIComponent(c.query);
    const short = encodeURIComponent(`${c.player.split('/')[0].trim()} ${c.year.slice(0, 4)} ${c.set.replace(/\(.*\)/, '').trim()}`.trim());
    return [
      { name: 'eBay sold', sub: 'Recent sold listings', url: `https://www.ebay.com/sch/i.html?_nkw=${full}&LH_Sold=1&LH_Complete=1` },
      { name: 'eBay live auctions', sub: 'Ending soonest', url: `https://www.ebay.com/sch/i.html?_nkw=${full}&LH_Auction=1&_sop=1` },
      { name: 'Goldin', sub: 'Search live lots', url: `https://goldin.co/buy?search=${short}` },
      { name: 'Fanatics Collect', sub: 'Weekly auction search', url: `https://www.fanaticscollect.com/weekly-auction?q=${short}&type=WEEKLY` },
      { name: 'Heritage', sub: 'Search lots & archives', url: `https://sports.ha.com/c/search-results.zx?N=0&Ntt=${short}` },
      { name: 'Pristine', sub: 'Trading card auctions', url: 'https://www.pristineauction.com/auction/category/trading-cards' },
    ];
  }

  // ---------- Slab label tile ----------
  // A designed label, not a photo. Real images render only from a licensed source or our own photos (c.img + c.imgCredit).
  function slab(c, size = '') {
    const g = String(c.grade || '').split(' ');
    const grader = g[0] || '', num = g.slice(1).join(' ');
    if (c.img) return `<figure class="slab-photo ${size}"><img src="${esc(c.img)}" alt="${esc(c.player + ' ' + c.title + ' ' + c.grade)}" loading="lazy">${c.imgCredit ? `<figcaption>${esc(c.imgCredit)}</figcaption>` : ''}</figure>`;
    return `<div class="slab ${size} ${c.era === 'vintage' ? 'vin' : 'mod'}" role="img" aria-label="${esc(c.player + ', ' + c.title + ', ' + c.grade)}">
      <div class="slab-lbl"><span class="slab-meta"><b>${esc(c.year)} ${esc(c.set)}</b><span>${esc(c.player)}</span><span class="slab-par">${esc(c.parallel || 'Parallel pending')}${c.number ? ' &middot; #' + esc(c.number) : ''}</span></span><span class="slab-grade"><small>${esc(grader)}</small>${esc(num)}</span></div>
      <div class="slab-win"><span class="slab-sport">${esc(c.sport)}</span>${(() => { const n = c.player.split('/')[0].trim().split(' ').filter((w) => !/^(Jr\.?|Sr\.?|II|III)$/.test(w)).slice(-1)[0] || ''; const fs = Math.max(13, Math.min(26, Math.floor(200 / Math.max(n.length, 1)))); return `<span class="slab-name" style="font-size:${fs}px">${esc(n)}</span>`; })()}<span class="slab-yr">${esc(String(c.year).slice(0, 4))}</span></div>
    </div>`;
  }

  // ---------- Layout ----------
  const NAV = [
    ['index.html', 'Today'],
    ['search.html', 'Card Search'],
    ['Market', [['board.html', 'Weekly Movers', 'Player risers and fallers'], ['auctions.html', 'Live Auctions', 'Closing soon at every house'], ['archive.html', 'Archive', 'Past editions']]],
    ['News', [['news.html', 'Player & Team News', 'In-depth stories and your teams'], ['week.html', 'Card & Player of the Week', 'Our weekly pick']]],
    ['Product Drops', [['drops.html', 'New & Upcoming', 'Chase cards, checklists, odds'], ['wax.html', 'Sealed Wax', 'Box prices vs. MSRP']]],
    ['community.html', 'Community'],
    ['contest.html', 'Bullpen 10'],
    ['about.html', 'About'],
  ];
  const NAV_FLAT = NAV.flatMap(([h, l]) => Array.isArray(l) ? l.map(([a, b]) => [a, b]) : [[h, l]]);
  function header() {
    const page = document.body.dataset.page;
    const tick = (c, v) => `<a class="tape-item" href="board.html#${c.id}" data-card="${c.id}"><b>${esc(short(c).toUpperCase())}</b><span>${esc((c.year || '').slice(0, 4))}</span><span class="${dir(v)}">${v == null ? '' : dir(v) === 'up' ? '▲' : dir(v) === 'down' ? '▼' : '■'} ${pct(v)}</span></a>`;
    const tapeItems = TICK ? TICK.items.map((t) => tick(byId[t.id], t.change.d1)).join('') : CARDS.map((c) => tick(c, signal(c))).join('');
    const tapeLabel = TICK ? 'DAILY MOVERS · ' + esc(TICK.label.toUpperCase()) : 'WEEKLY MOVERS';
    const el = document.getElementById('site-header');
    el.outerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <div class="tape" role="region" aria-label="${TICK ? 'Daily movers ticker: 1-day change in player indexes' : 'Weekly Movers ticker'}"><span class="tape-label">${tapeLabel}${window.BPM_CARDS && window.BPM_CARDS.sample ? ' · SAMPLE' : ''}</span><div class="tape-track">${tapeItems}${tapeItems}</div></div>
      <header class="site-header">
        <div class="wrap header-row">
          <a class="brand" href="index.html" aria-label="Bullpen Market home"><img src="assets/logo.svg" alt="Bullpen Market" width="164" height="54"></a>
          <nav class="nav" id="nav" aria-label="Main">${NAV.map(([h, l], i) => Array.isArray(l)
            ? `<div class="nav-group"><button type="button" class="nav-top ${l.some(([a]) => a.startsWith(page)) ? 'current' : ''}" aria-expanded="false" aria-controls="nav-sub-${i}">${h}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="nav-sub" id="nav-sub-${i}">${l.map(([a, b, c]) => `<a href="${a}" ${a.startsWith(page) ? 'aria-current="page"' : ''}><b>${b}</b><span>${c}</span></a>`).join('')}</div></div>`
            : `<a href="${h}" ${h.startsWith(page) ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
          <a class="ig-link" href="https://www.instagram.com/bullpenmarket/" target="_blank" rel="noopener" aria-label="Bullpen Market on Instagram"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
          <div class="acct-wrap"><a class="btn primary acct-btn" id="acct-link" href="account.html">Sign in</a><div class="acct-menu" id="acct-menu" role="menu" hidden></div></div>
          <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
        </div>
      </header>${window.BPM_CARDS && window.BPM_CARDS.sample ? '<div class="preview-bar" role="note"><div class="wrap"><b>Preview:</b> card prices, charts and % moves on this site are sample numbers while we load live values. News, auction and release items are real and link to their sources.</div></div>' : ''}
      `;
    if (window.BPM_AUTH) window.BPM_AUTH.paintHeader();
    const btn = document.querySelector('.menu-btn');
    btn.addEventListener('click', () => {
      const nav = document.getElementById('nav');
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    const tops = document.querySelectorAll('.nav-top');
    const closeAll = (except) => tops.forEach((t) => { if (t !== except) t.setAttribute('aria-expanded', 'false'); });
    tops.forEach((t) => t.addEventListener('click', (e) => { e.stopPropagation(); const o = t.getAttribute('aria-expanded') === 'true'; closeAll(t); t.setAttribute('aria-expanded', String(!o)); }));
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav-group')) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const t = document.querySelector('.nav-top[aria-expanded="true"]'); closeAll(); if (t) t.focus(); } });
  }
  function footer() {
    const el = document.getElementById('site-footer');
    if (!el) return;
    el.outerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="foot-grid">
            <div>
              <img src="assets/logo.svg" alt="Bullpen Market" width="164" height="54">
              <p class="muted" style="font-size:var(--text-sm);max-width:44ch">The daily sports card market report: the news that moves cards, your teams, the auctions worth watching, and a weekly board of risers and fallers. A new edition most mornings.</p>
            </div>
            <div><h4>Read</h4><ul>${NAV_FLAT.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
            <div><h4>Members</h4><ul>
              <li><a href="account.html">Sign in / Join</a></li>
              <li><a href="portfolio.html">My Portfolio</a></li>
              <li><a href="vault.html">The Vault</a></li>
              <li><a href="contest.html">Bullpen 10 contest</a></li>
              <li><a href="pro.html">Bullpen Pro</a></li>
              <li><a href="rules.html">Community Rules</a></li>
              <li><a href="terms.html">Terms</a> · <a href="privacy.html">Privacy</a></li>
              <li><a href="#" data-cookie-settings>Cookie settings</a></li>
            </ul></div>
            <div><h4>Follow</h4><ul>
              <li><a class="foot-ig" href="https://www.instagram.com/bullpenmarket/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> Instagram @bullpenmarket</a></li>
              <li class="muted">YouTube, X, TikTok and Facebook are coming soon.</li>
              <li><a href="mailto:info@bullpenmarket.com">info@bullpenmarket.com</a></li>
            </ul></div>
          </div>
          <div class="disclaimer">
            <p>Bullpen Market is for information and entertainment only and is not financial advice. Weekly Movers shows weekly % changes in player indexes and card market prices; card prices are averages of recent recorded sales. Always check sold comps and the cert number before you buy.</p>
            <p>Bullpen Market is an independent publication. It is not affiliated with, endorsed by or sponsored by any league, team, player, card manufacturer, grading company, auction house, marketplace or price guide. Team names, player names and other trademarks belong to their owners and are used only to identify cards and news. Questions or copyright notices: <a href="mailto:info@bullpenmarket.com">info@bullpenmarket.com</a>.</p>
            <p>© 2026 Bullpen Market · bullpenmarket.com</p>
          </div>
        </div>
      </footer>`;
  }

  // ---------- Card drawer ----------
  let dlg;
  function ensureDrawer() {
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.className = 'drawer';
    dlg.setAttribute('aria-labelledby', 'drawer-title');
    document.body.appendChild(dlg);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { if (location.hash && byId[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search); });
    return dlg;
  }
  function bigChart(c, days = 90) {
    const s = (c.series || []).slice(-days);
    if (s.length < 2) return '<p class="note" style="padding:24px 0;text-align:center">No price history to chart yet.</p>';
    const W = 520, H = 180, pad = { l: 4, r: 56, t: 10, b: 20 };
    const min = Math.min(...s), max = Math.max(...s), r = max - min || 1;
    const x = (i) => pad.l + (i / (s.length - 1)) * (W - pad.l - pad.r);
    const y = (v) => pad.t + (1 - (v - min) / r) * (H - pad.t - pad.b);
    const line = s.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
    const area = line + ` L${x(s.length - 1)} ${H - pad.b} L${x(0)} ${H - pad.b} Z`;
    const up = s[s.length - 1] >= s[0];
    const col = up ? '#22B573' : '#E5484D';
    const ticks = [max, (max + min) / 2, min];
    const lbl = (v) => (v >= 10000 ? '$' + Math.round(v / 1000) + 'K' : '$' + Math.round(v).toLocaleString('en-US'));
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${days}-day chart of daily sale prices">
      <defs><linearGradient id="g-${c.id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
      ${ticks.map((t) => `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(t)}" y2="${y(t)}" stroke="rgba(243,240,232,.08)"/><text x="${W - pad.r + 8}" y="${y(t) + 4}" fill="#8A97A3" font-size="11" font-family="JetBrains Mono">${lbl(t)}</text>`).join('')}
      <path d="${area}" fill="url(#g-${c.id})"/>
      <path d="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="${x(s.length - 1)}" cy="${y(s[s.length - 1])}" r="3.5" fill="${col}"/>
      <text x="${pad.l}" y="${H - 4}" fill="#8A97A3" font-size="11" font-family="JetBrains Mono">${days} days ago</text>
      <text x="${W - pad.r}" y="${H - 4}" fill="#8A97A3" font-size="11" font-family="JetBrains Mono" text-anchor="end">Today</text>
    </svg>`;
  }
  // ---------- Your copy of this card (drawer) ----------
  const STATUS_TXT = { own: 'Own', buying: 'Buying', watching: 'Watching' };
  const saveRow = (c) => `<div class="save-row"><button class="btn primary" data-save="${c.id}" data-status="watching">Add to watchlist</button><button class="btn" data-save="${c.id}" data-status="own">I own this</button><span class="note save-msg" role="status"></span></div>`;
  let mine = null;
  async function loadMine(c) {
    const A = window.BPM_AUTH, box = document.getElementById('drawer-mine');
    if (!A || !A.client || !A.session || !box || box.dataset.ref !== c.id) return;
    const { data } = await A.client.from('watch_items').select('*').eq('kind', 'card').eq('card_ref', c.id).order('created_at').limit(1);
    if (box.dataset.ref !== c.id || !box.isConnected) return;
    if (data && data[0]) paintMine(c, data[0], false);
  }
  function paintMine(c, it, editing) {
    const box = document.getElementById('drawer-mine');
    if (!box || box.dataset.ref !== c.id) return;
    mine = it;
    const n = (v) => (v == null ? '' : v);
    const gain = it.cost && c.value ? ((c.value - Number(it.cost)) / Number(it.cost)) * 100 : null;
    const facts = [
      STATUS_TXT[it.status],
      'Qty ' + it.qty,
      it.cost ? 'Paid ' + moneyFull(Number(it.cost)) + ' each' : 'Paid: not entered',
      it.target_price ? 'Target ' + moneyFull(Number(it.target_price)) : '',
    ].filter(Boolean).join(' · ');
    box.innerHTML = `<div class="mine-box">
      <div class="mine-head"><div><div class="dd-title" style="margin:0">In your portfolio</div>
        <p class="note" style="margin:4px 0 0">${esc(facts)}${gain != null ? ` · <span class="${dir(gain)}">${gain > 0 ? 'Up ' : gain < 0 ? 'Down ' : 'Even, '}${Math.abs(gain).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% at today’s market price</span>` : ''}${it.qty > 1 && c.value ? ' · Worth ' + money(c.value * it.qty) : ''}</p></div>
        ${editing ? '' : '<button class="btn" type="button" data-mine-edit style="min-height:36px;padding:6px 12px">Edit</button>'}</div>
      ${editing ? `<form class="form mine-form" data-mine-form autocomplete="off">
        <div class="row2">
          <label>What you paid (each)<input class="input" name="cost" type="number" min="0" step="0.01" placeholder="$" value="${n(it.cost)}"></label>
          <label>Quantity<input class="input" name="qty" type="number" min="1" max="999" step="1" required value="${it.qty}"></label>
        </div>
        <div class="row2">
          <label>Status<select class="select input" name="status">${['own', 'buying', 'watching'].map((s) => `<option value="${s}"${s === it.status ? ' selected' : ''}>${STATUS_TXT[s]}</option>`).join('')}</select></label>
          <label>Target buy price<input class="input" name="target_price" type="number" min="0" step="0.01" placeholder="$" value="${n(it.target_price)}"></label>
        </div>
        <label>Notes <span class="hint">Private to you.</span><input class="input" name="notes" maxlength="500" value="${esc(it.notes || '')}"></label>
        <p class="form-msg" role="status"></p>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" data-mine-cancel>Cancel</button><a class="btn" href="portfolio.html" style="margin-left:auto">My portfolio</a></div>
      </form>` : ''}
    </div>`;
    if (editing) box.querySelector('[name=cost]').focus({ preventScroll: true });
  }
  document.addEventListener('submit', async (e) => {
    const f = e.target.closest('[data-mine-form]');
    if (!f || !mine) return;
    e.preventDefault();
    const m = f.querySelector('.form-msg'), c = byId[document.getElementById('drawer-mine').dataset.ref];
    const qty = Math.round(Number(f.qty.value));
    const num = (v) => (v === '' ? null : Number(v));
    const cost = num(f.cost.value), tp = num(f.target_price.value);
    const bad = (t) => { m.className = 'form-msg err'; m.textContent = t; };
    if (!(qty >= 1 && qty <= 999)) return bad('Quantity must be between 1 and 999.');
    if ((cost != null && !(cost >= 0)) || (tp != null && !(tp >= 0))) return bad('Prices can’t be negative.');
    const btn = f.querySelector('[type=submit]'); btn.disabled = true;
    const { data, error } = await window.BPM_AUTH.client.from('watch_items')
      .update({ cost, qty, status: f.status.value, target_price: tp, notes: f.notes.value.trim() || null })
      .eq('id', mine.id).select().single();
    btn.disabled = false;
    if (error) return bad(error.message);
    paintMine(c, data, false);
    document.dispatchEvent(new CustomEvent('bpm:item-saved', { detail: data }));
    const note = document.querySelector('#drawer-mine .note'); if (note) note.insertAdjacentHTML('beforeend', ' · <b>Saved</b>');
  });

  // ---------- Top Card Hedge cards behind a Weekly Movers name (data/topcards/<id>.json, weekly) ----------
  const TOP = {};
  const usd2 = (n) => (n == null ? '—' : '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n < 100 ? 2 : 0, maximumFractionDigits: n < 100 ? 2 : 0 }));
  const venueL = (v) => ({ ebay: 'eBay', fanatics: 'Fanatics', goldin: 'Goldin', heritage: 'Heritage', pwcc: 'PWCC', myslabs: 'MySlabs', alt: 'Alt' }[String(v || '').toLowerCase()] || v || '');
  const dayL = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '');
  function tcChart(series, days, big) {
    const cut = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    const pts = (series || []).filter((p) => p[0] >= cut);
    if (pts.length < 2) return big ? '<p class="note" style="padding:22px 0;text-align:center">Not enough sales in this time frame to draw a graph.</p>' : '<span class="tc-nochart">Few sales</span>';
    const W = big ? 500 : 120, H = big ? 180 : 40, L = big ? 52 : 2, R = big ? 8 : 2, T = big ? 10 : 4, B = big ? 24 : 4;
    const xs = pts.map((p) => new Date(p[0] + 'T12:00:00').getTime()), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), lo = Math.min(...ys), hi = Math.max(...ys);
    const pad = (hi - lo) * 0.08 || hi * 0.1 || 1, y0 = Math.max(0, lo - pad), y1 = hi + pad;
    const X = (t) => L + ((t - x0) / (x1 - x0 || 1)) * (W - L - R), Y = (v) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(xs[i]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
    const col = ys[ys.length - 1] >= ys[0] ? '#22B573' : '#E5484D';
    const hv = esc(JSON.stringify({ s: big ? 0 : 1, c: col, t: T, b: H - B, p: pts.map((p, i) => [+X(xs[i]).toFixed(1), +Y(p[1]).toFixed(1), dayL(p[0]), usd2(p[1])]) }));
    if (!big) return `<svg class="tc-spark" viewBox="0 0 ${W} ${H}" data-hover="${hv}" aria-hidden="true"><path d="${line}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    const ticks = [y0 + (y1 - y0) * 0.1, (y0 + y1) / 2, y1 - (y1 - y0) * 0.1];
    const fmt = (t) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" data-hover="${hv}" aria-label="Price graph, ${pts.length} sale days, ${usd2(ys[0])} to ${usd2(ys[ys.length - 1])}. Drag across the graph to see each sale day.">
      ${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(201,207,212,.12)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" fill="#8A97A3" font-size="10.5" font-family="JetBrains Mono, monospace">${usd2(v)}</text>`).join('')}
      <text x="${L}" y="${H - 6}" fill="#8A97A3" font-size="10.5" font-family="JetBrains Mono, monospace">${fmt(x0)}</text>
      <text x="${W - R}" y="${H - 6}" text-anchor="end" fill="#8A97A3" font-size="10.5" font-family="JetBrains Mono, monospace">${fmt(x1)}</text>
      <path d="${line} L${X(x1)},${H - B} L${X(x0)},${H - B} Z" fill="${col}" opacity=".10"/>
      <path d="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${pts.length <= 70 ? pts.map((p, i) => `<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="2.2" fill="${col}"/>`).join('') : ''}
    </svg>`;
  }
  function tcDetail(k, days) {
    return `<div class="tc-detail">
      <div class="cv-chart-head"><span class="dd-title" style="margin:0">Price history · ${esc(k.grade)}</span><div class="seg" role="group" aria-label="Time frame">${[[30, '1M'], [90, '3M'], [180, '6M']].map(([d, l]) => `<button type="button" data-tc-range="${d}" aria-pressed="${d === days}">${l}</button>`).join('')}</div></div>
      <div class="chart-wrap">${tcChart(k.series, days, true)}</div>
      <p class="note" style="margin-top:6px">Each point is a day with a recorded sale at this grade. Hover or drag across the graph to see the date and price.</p>
      <div class="dd-title" style="margin-top:12px">Last ${k.sales.length} sale${k.sales.length === 1 ? '' : 's'}</div>
      <ul class="cv-sales" role="list">${k.sales.map((s) => `<li><span class="mono">${usd2(s.price)}</span><span class="muted">${esc(dayL(s.date))}</span><span>${esc(venueL(s.venue))}</span>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">View sale</a>` : '<span></span>'}</li>`).join('')}</ul>
    </div>`;
  }
  function paintTop(box, rec) {
    if (!rec || !rec.cards || !rec.cards.length) { if (byId[box.dataset.id]) box.remove(); else box.innerHTML = '<p class="note">Sales for this one are still loading onto the site. Use the links below for now.</p>'; return; }
    box.innerHTML = `<div class="dd-title">${rec.kind === 'card' ? 'The card' : 'Top cards'}</div>
      <ol class="tc-list" role="list">${rec.cards.map((k, i) => `<li class="tc-item">
        <button type="button" class="tc-row" data-tc="${i}" aria-expanded="false">
          ${k.image ? `<img class="tc-img" src="${esc(k.image)}" alt="${esc(k.name)}" loading="lazy" referrerpolicy="no-referrer">` : '<span class="tc-img tc-noimg">No photo</span>'}
          <span class="tc-who"><b>${esc(k.name)}</b><span class="tc-meta">${k.number ? '#' + esc(k.number) + ' ' : ''}<span class="chip">${esc(k.grade)}</span>${k.rookie ? ' <span class="chip outline-gold">RC</span>' : ''}</span><span class="muted">${k.sales30 != null ? k.sales30.toLocaleString() + ' sales in 30 days, all grades' : ''}</span></span>
          <span class="tc-price"><b class="mono">${usd2(k.value)}</b><span class="muted">avg last ${k.sales.length || 3}${k.thin ? ' · thin' : ''}</span>${tcChart(k.series, 90, false)}</span>
        </button>
        <div class="tc-open" hidden></div>
      </li>`).join('')}</ol>
      <p class="note">${rec.kind === 'card' ? 'Price is the average of the last 3 recorded sales at this grade, with unusual outlier sales left out.' : `The key cards in ${esc(rec.chPlayer)}’s player index, each at the grade it trades most. Price is the average of the last 3 recorded sales, with unusual outlier sales left out.`} Tap a card for its graph and sales. Updated ${esc(dayL(rec.asOf))}.</p>`;
    box.onclick = (e) => {
      const rb = e.target.closest('[data-tc-range]');
      if (rb) { const li = rb.closest('.tc-item'), k = rec.cards[li.querySelector('[data-tc]').dataset.tc]; li.querySelector('.tc-open').innerHTML = tcDetail(k, Number(rb.dataset.tcRange)); return; }
      const b = e.target.closest('[data-tc]'); if (!b) return;
      const op = b.nextElementSibling, show = op.hidden;
      op.hidden = !show; b.setAttribute('aria-expanded', String(show));
      if (show && !op.innerHTML) op.innerHTML = tcDetail(rec.cards[b.dataset.tc], 90);
    };
  }
  async function loadTop(c) {
    const box = document.getElementById('drawer-top'); if (!box) return;
    let rec = null;
    try { rec = TOP[c.id] || (TOP[c.id] = await fetch('data/topcards/' + encodeURIComponent(c.id) + '.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null))); } catch (e) {}
    if (box.dataset.id === c.id && document.body.contains(box)) { paintTop(box, rec); if (rec && rec.kind === 'card' && byId[c.id]) { const b = box.querySelector('[data-tc="0"]'); if (b) b.click(); } }
  }

  // ---------- One panel for every card, player and ticker on the site ----------
  // data-player="Name" opens that player's top cards (the Weekly Movers panel if they're on the board);
  // data-ch="c-<slug>" opens one exact card. Elements whose data isn't built yet keep their normal link
  // (or stay hidden if they have none), so nothing on the site is a dead click.
  const chSlug = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  const chNorm = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const boardByName = {}; CARDS.forEach((c) => { boardByName[chNorm(c.player)] = c.id; if (c.clPlayer) boardByName[chNorm(c.clPlayer)] = c.id; });
  const playerId = (name) => boardByName[chNorm(name)] || 'p-' + chSlug(name);
  const cardId = (q) => 'c-' + chSlug(q);
  let CHIDX = null;
  const chReady = fetch('data/topcards/index.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : { ids: [] })).catch(() => ({ ids: [] })).then((j) => { CHIDX = new Set(j.ids || []); chSweep(document); return CHIDX; });
  const chHas = (id) => !!(CHIDX && CHIDX.has(id));
  function chSweep(root) {
    if (!CHIDX || !root.querySelectorAll) return;
    root.querySelectorAll('[data-player],[data-ch]').forEach((el) => {
      const id = el.dataset.ch || playerId(el.dataset.player);
      const ok = chHas(id) || (!!byId[id] && !el.dataset.ch);
      el.classList.toggle('ch-on', ok);
      if (el.hasAttribute('data-ch-only')) el.hidden = !ok;
    });
    root.querySelectorAll('[data-ch-wrap]').forEach((w) => { w.hidden = !w.querySelector('[data-player]:not([hidden]),[data-ch]:not([hidden])'); });
  }
  new MutationObserver((ms) => { if (CHIDX) ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { chSweep(n.parentNode || n); } })); }).observe(document.documentElement, { childList: true, subtree: true });
  async function openCH(id, label) {
    if (byId[id]) { openCard(id); return; }
    const d = ensureDrawer();
    d.innerHTML = `<div class="drawer-head"><div><span class="chip">${id.startsWith('c-') ? 'Card' : 'Player'}</span><h2 id="drawer-title" style="margin-top:10px">${esc(label || '')}</h2><p class="sub">Recent sales</p></div><button class="close-btn" aria-label="Close">${icon('x')}</button></div>
      <div class="drawer-body"><div id="drawer-top" data-id="${esc(id)}"><div class="dd-title">${id.startsWith('c-') ? 'The card' : 'Top cards'}</div><p class="note">Loading cards…</p></div></div>`;
    d.querySelector('.close-btn').addEventListener('click', () => d.close());
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    await loadTop({ id });
    const rec = TOP[id];
    if (rec) {
      const h = d.querySelector('#drawer-title'), sub = d.querySelector('.drawer-head .sub');
      if (rec.kind === 'card') { h.textContent = rec.player || label || ''; sub.textContent = rec.title; const b = d.querySelector('[data-tc="0"]'); if (b) b.click(); }
      else { h.textContent = rec.chPlayer || label || ''; }
      const name = rec.kind === 'card' ? rec.title : rec.chPlayer;
      d.querySelector('.drawer-body').insertAdjacentHTML('beforeend', `<div><div class="dd-title">Check prices and live auctions</div><div class="dd-links">
        <a href="https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(name)}&LH_Sold=1&LH_Complete=1" ${ext}><div>eBay sold<span>Every recent sale</span></div>${icon('out')}</a>
        <a href="https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(name)}&LH_Auction=1&_sop=1" ${ext}><div>eBay live auctions<span>Ending soonest</span></div>${icon('out')}</a></div></div>`);
    }
  }

  function openCard(id) {
    const c = byId[id];
    if (!c) return;
    const d = ensureDrawer();
    const news = (ED.news || []).filter((n) => (n.cards || []).includes(id)).concat((ED.why || []).filter((w) => (w.cards || []).includes(id)));
    if (PLAYERS) {
      d.innerHTML = `
      <div class="drawer-head">
        <div>
          <span class="chip ${c.era === 'vintage' ? 'outline-gold' : ''}">${eraName(c)}${c.era === 'tcg' || c.era === 'nonsport' ? '' : ' · ' + esc(c.sport)}</span>
          <h2 id="drawer-title" style="margin-top:10px">${esc(c.player)}</h2>
          <p class="sub">${c.kind === 'card' ? esc(c.title) + ' · ' + esc(c.grade) : c.era === 'sports' ? esc(c.sport) + ' player index' : c.era === 'tcg' ? 'Character index' : esc(c.team)}</p>
        </div>
        <button class="close-btn" aria-label="Close player details">${icon('x')}</button>
      </div>
      <div class="drawer-body">
        <div class="price-line">${c.d1Day && c.change.d1 != null ? `${pill(c.change.d1)}<span class="muted" style="font-size:var(--text-sm)">1 day</span>` : ''}${pill(c.change.d7)}<span class="muted" style="font-size:var(--text-sm)">this week</span></div>
        <div class="stat-grid">
          <div><div class="lbl">7 days</div><div class="v ${dir(c.change.d7)}">${pct(c.change.d7)}</div></div>
          <div><div class="lbl">30 days</div><div class="v ${dir(c.change.d30)}">${pct(c.change.d30)}</div></div>
          ${c.kind === 'card' ? `<div><div class="lbl">Sales, 7 days</div><div class="v">${c.sales7 != null ? c.sales7.toLocaleString() : '—'}</div></div>
          <div><div class="lbl">Sales, 30 days</div><div class="v">${c.sales30 != null ? c.sales30.toLocaleString() : '—'}</div></div>` : `<div><div class="lbl">90 days</div><div class="v ${dir(c.change.d90)}">${pct(c.change.d90)}</div></div>
          <div><div class="lbl">1 year</div><div class="v ${dir(c.y1)}">${pct(c.y1)}</div></div>`}
        </div>
        <p class="note">${c.kind === 'card' ? `% change in this card’s market price at ${esc(c.grade)}, the grade it trades most. Sales counts are all grades.` : c.idx && c.idx.url ? `These are % changes in ${esc(c.player)}’s <a href="${esc(c.idx.url)}" target="_blank" rel="noopener">player index</a>.` : `% changes in ${esc(c.player)}’s player index: a market-weighted average of their ${c.idx && c.idx.cards ? c.idx.cards : 10} most valuable cards${c.idx && c.idx.base ? ' (' + esc(c.idx.base) + ')' : ''}, with ${c.idx && c.idx.vol30 ? c.idx.vol30.toLocaleString() + ' sales' : 'their sales'} in the last 30 days.`} Updated ${esc(dayL((c.idx && c.idx.read) || (window.BPM_CARDS || {}).asOf))}.</p>
        <div id="drawer-top" data-id="${esc(c.id)}"><div class="dd-title">Top cards</div><p class="note">Loading cards…</p></div>
        ${news.length ? `<div><div class="dd-title">In today’s report</div><ul class="drawer-news">${news.map((n) => `<li><b>${esc(n.title)}</b><span class="muted">${esc(n.effectText || '')}</span></li>`).join('')}</ul></div>` : ''}
        <div>
          <div class="dd-title">Check prices and live auctions</div>
          <div class="dd-links">${links(c).map((l) => `<a href="${l.url}" ${ext}><div>${esc(l.name)}<span>${esc(l.sub)}</span></div>${icon('out')}</a>`).join('')}</div>
        </div>
      </div>`;
      d.querySelector('.close-btn').addEventListener('click', () => d.close());
      if (!d.open) d.showModal();
      d.scrollTop = 0;
      history.replaceState(null, '', '#' + id);
      loadTop(c);
      return;
    }
    d.innerHTML = `
      <div class="drawer-head">
        <div>
          <span class="chip ${c.era === 'vintage' ? 'outline-gold' : ''}">${eraName(c)}${c.era === 'tcg' ? '' : ' · ' + esc(c.sport)}</span>
          <h2 id="drawer-title" style="margin-top:10px">${esc(c.player)}</h2>
          <p class="sub">${esc(c.title)} · ${esc(c.grade)}${c.team ? ' · ' + esc(c.team) : ''}</p>
        </div>
        <button class="close-btn" aria-label="Close card details">${icon('x')}</button>
      </div>
      <div class="drawer-body">
        <div class="drawer-id">
          ${slab(c)}
          <dl class="id-list">
            <div><dt>Parallel</dt><dd>${esc(c.parallel || 'To be confirmed')}</dd></div>
            <div><dt>Card #</dt><dd>${c.number ? '#' + esc(c.number) : 'To be confirmed'}</dd></div>
            <div><dt>Grade</dt><dd>${esc(c.grade)}</dd></div>
          </dl>
        </div>
        <div>
          <div class="price-line"><span class="big">${money(c.value)}</span>${pill(signal(c))}<span class="muted" style="font-size:var(--text-sm)">${signalLabel(c)} change</span></div>
          ${c.noData ? '<p class="note" style="margin-top:6px">Value not loaded yet, so we show no price rather than a guess. Check the eBay sold link below.</p>' : '<p class="note" style="margin-top:6px">Market value from recent sales.</p>'}
        </div>
        ${c.cl && c.clUrl ? `<div class="cl-live" style="border:1px solid var(--color-border,#ddd);border-radius:8px;padding:10px 12px">
          <div class="lbl" style="font-size:var(--text-xs);text-transform:uppercase;letter-spacing:.06em;opacity:.75">Recent sales, read ${esc(c.cl.read)}</div>
          <div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:6px">
            <div><div class="lbl">Last sale</div><b class="mono">${moneyFull(c.cl.lastSold)}</b> <span class="muted" style="font-size:var(--text-xs)">${esc(c.cl.lastSoldDate || '')}</span></div>
            <div><div class="lbl">30-day avg sale</div><b class="mono">${c.cl.n30 ? moneyFull(c.cl.avg30) : 'No sales'}</b></div>
            <div><div class="lbl">Sales (30 days)</div><b class="mono">${(c.cl.n30 || 0).toLocaleString()}</b></div>
            <div><div class="lbl">1 year</div><b class="mono ${dir(c.cl.y1)}">${pct(c.cl.y1)}</b></div>
          </div>
          <p class="note" style="margin-top:6px">Chart shows daily sale prices, held flat on days with no sale.</p>
        </div>` : ''}
        <div id="drawer-mine" data-ref="${c.id}">${saveRow(c)}</div>
        <div class="chart-wrap">${bigChart(c)}</div>
        <div class="stat-grid">
          <div><div class="lbl">1 day</div><div class="v ${dir(c.change.d1)}">${pct(c.change.d1)}</div></div>
          <div><div class="lbl">7 days</div><div class="v ${dir(c.change.d7)}">${pct(c.change.d7)}</div></div>
          <div><div class="lbl">30 days</div><div class="v ${dir(c.change.d30)}">${pct(c.change.d30)}</div></div>
          <div><div class="lbl">90 days</div><div class="v ${dir(c.change.d90)}">${pct(c.change.d90)}</div></div>
        </div>
        ${news.length ? `<div><div class="dd-title">In today’s report</div><ul class="drawer-news">${news.map((n) => `<li><b>${esc(n.title)}</b><span class="muted">${esc(n.effectText || '')}</span></li>`).join('')}</ul></div>` : ''}
        <div>
          <div class="dd-title">Dive deeper</div>
          <div class="dd-links">${links(c).map((l) => `<a href="${l.url}" ${ext}><div>${esc(l.name)}<span>${esc(l.sub)}</span></div>${icon('out')}</a>`).join('')}</div>
        </div>
      </div>`;
    d.querySelector('.close-btn').addEventListener('click', () => d.close());
    if (window.BPM_AUTH) window.BPM_AUTH.onReady(() => loadMine(c));
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    history.replaceState(null, '', '#' + id);
  }
  document.addEventListener('click', async (e) => {
    const sv = e.target.closest('[data-save]');
    if (sv) {
      e.preventDefault();
      const msg = sv.parentElement.querySelector('.save-msg');
      if (!window.BPM_AUTH) return;
      sv.disabled = true;
      const r = await window.BPM_AUTH.saveCard(byId[sv.dataset.save], sv.dataset.status);
      sv.disabled = false;
      if (r.redirect) return;
      if (r.error) { msg.innerHTML = esc(r.error.message); return; }
      if (r.data) { document.dispatchEvent(new CustomEvent('bpm:item-saved', { detail: r.data })); paintMine(byId[sv.dataset.save], r.data, r.data.status === 'own'); return; }
      msg.innerHTML = 'Saved. <a href="portfolio.html">View portfolio</a>';
      return;
    }
    const me = e.target.closest('[data-mine-edit]'), mc = e.target.closest('[data-mine-cancel]');
    if ((me || mc) && mine) { paintMine(byId[document.getElementById('drawer-mine').dataset.ref], mine, !!me); return; }
    const pc = e.target.closest('[data-player],[data-ch]');
    if (pc) {
      const id = pc.dataset.ch || playerId(pc.dataset.player);
      if (chHas(id) || (byId[id] && !pc.dataset.ch)) { e.preventDefault(); openCH(id, pc.dataset.label || pc.dataset.player || pc.textContent.trim()); }
      return; // not built yet: normal link
    }
    const t = e.target.closest('[data-card]');
    if (!t) return;
    e.preventDefault();
    openCard(t.dataset.card);
  });

  // ---------- Countdown ----------
  function countdown(iso) {
    const ms = new Date(iso).getTime() - Date.now();
    if (ms <= 0) return 'Closed';
    const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    return d > 0 ? `${d}d ${h}h ${String(m).padStart(2, '0')}m` : `${h}h ${String(m).padStart(2, '0')}m`;
  }


  /* Cookie consent + Google Analytics 4. Nothing from Google loads until the visitor clicks Accept.
     The choice is stored on the device for 12 months; "Cookie settings" in the footer reopens the banner. */
  function consent() {
    const id = ((window.BPM_CONFIG || {}).gaId || '').trim();
    const KEY = 'bpm_consent', YEAR = 365 * 864e5;
    const read = () => { try { const c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && Date.now() - c.t < YEAR ? c.v : null; } catch (e) { return null; } };
    const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch (e) {} };
    let loaded = false;
    const load = () => {
      if (loaded || !/^G-[A-Z0-9]+$/.test(id)) return; loaded = true;
      window['ga-disable-' + id] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
      gtag('js', new Date());
      gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
      const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
      document.head.appendChild(s);
    };
    const wipe = () => {
      window['ga-disable-' + id] = true;
      const host = location.hostname.replace(/^www\./, '');
      document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n)).forEach((n) => {
        ['', ';domain=' + host, ';domain=.' + host].forEach((d) => { document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d; });
      });
    };
    let bar = null;
    const show = () => {
      if (bar) { bar.hidden = false; return; }
      bar = document.createElement('div');
      bar.className = 'consent'; bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-label', 'Cookie choice');
      bar.innerHTML = `<p>We’d like to use Google Analytics cookies to count visits and see which stories people read and for how long. No advertising cookies. You can change this any time under Cookie settings. <a href="privacy.html#cookies">Privacy Policy</a></p>
        <div class="consent-btns"><button type="button" class="btn" data-c="denied">Decline</button><button type="button" class="btn" data-c="granted">Accept</button></div>`;
      bar.addEventListener('click', (e) => {
        const b = e.target.closest('[data-c]'); if (!b) return;
        const v = b.dataset.c; save(v); bar.hidden = true;
        if (v === 'granted') load(); else wipe();
      });
      document.body.appendChild(bar);
    };
    document.addEventListener('click', (e) => { if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); if (id) show(); } });
    if (!id) { document.querySelectorAll('[data-cookie-settings]').forEach((a) => a.closest('li').remove()); return; }
    const v = read();
    if (v === 'granted') load(); else if (v === null) show();
  }

  window.BPM = { playerId, cardId, chReady, chHas, openCH, eraName, eraTag, PLAYERS, CARDS, ED, byId, icon, esc, money, moneyFull, dir, pct, pill, chg, signal, signalLabel, short, spark, links, slab, openCard, countdown, ext };

  document.addEventListener('DOMContentLoaded', () => {
    header();
    footer();
    consent();
    const h = location.hash.slice(1);
    if (h && byId[h]) setTimeout(() => openCard(h), 50);
  });
})();

// ---------- Graph hover / drag: date and price at each sale day ----------
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function setup(svg) {
    if (svg._hv) return svg._hv;
    let d; try { d = JSON.parse(svg.getAttribute('data-hover')); } catch (e) { return null; }
    if (!d || !d.p || !d.p.length) return null;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'hv-g'); g.style.pointerEvents = 'none';
    const ln = document.createElementNS(NS, 'line'); ln.setAttribute('y1', d.t); ln.setAttribute('y2', d.b); ln.setAttribute('stroke', 'rgba(243,240,232,.45)'); ln.setAttribute('stroke-dasharray', '3 3'); ln.setAttribute('vector-effect', 'non-scaling-stroke');
    const dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', d.s ? '3' : '4.5'); dot.setAttribute('fill', d.c); dot.setAttribute('stroke', '#0B1620'); dot.setAttribute('stroke-width', '2');
    g.append(ln, dot); svg.append(g); g.style.display = 'none';
    const wrap = svg.closest('.tc-row') || svg.parentNode; if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
    const tip = document.createElement('div'); tip.className = 'hv-tip'; tip.setAttribute('aria-hidden', 'true'); tip.hidden = true; wrap.append(tip);
    const live = document.createElement('span'); live.className = 'sr-only'; live.setAttribute('aria-live', 'polite'); wrap.append(live);
    if (!d.s) svg.setAttribute('tabindex', '0');
    return (svg._hv = { d, g, ln, dot, tip, live, wrap, i: d.p.length - 1 });
  }
  function show(svg, h, i) {
    const p = h.d.p[i]; h.i = i;
    h.ln.setAttribute('x1', p[0]); h.ln.setAttribute('x2', p[0]); h.dot.setAttribute('cx', p[0]); h.dot.setAttribute('cy', p[1]);
    h.g.style.display = '';
    h.tip.innerHTML = '<b>' + p[3] + '</b><span>' + p[2] + '</span>'; h.tip.hidden = false;
    const vb = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), wr = h.wrap.getBoundingClientRect();
    const px = r.left - wr.left + (p[0] / vb.width) * r.width, py = r.top - wr.top + (p[1] / vb.height) * r.height;
    const tw = h.tip.offsetWidth, th = h.tip.offsetHeight;
    let left = px - tw / 2; left = Math.max(4, Math.min(wr.width - tw - 4, left));
    let top = py - th - 12; if (top < 2) top = py + 14;
    h.tip.style.left = left + 'px'; h.tip.style.top = top + 'px';
    h.live.textContent = p[2] + ', ' + p[3];
  }
  function hide(h) { if (!h) return; h.g.style.display = 'none'; h.tip.hidden = true; }
  function at(svg, h, clientX) {
    const r = svg.getBoundingClientRect(), x = ((clientX - r.left) / r.width) * svg.viewBox.baseVal.width;
    let best = 0, bd = Infinity; h.d.p.forEach((p, i) => { const dd = Math.abs(p[0] - x); if (dd < bd) { bd = dd; best = i; } });
    return best;
  }
  const target = (e) => e.target.closest && e.target.closest('svg[data-hover]');
  document.addEventListener('pointermove', (e) => { const svg = target(e); if (!svg) return; const h = setup(svg); if (h) show(svg, h, at(svg, h, e.clientX)); });
  document.addEventListener('pointerdown', (e) => { const svg = target(e); if (!svg) return; const h = setup(svg); if (h) show(svg, h, at(svg, h, e.clientX)); });
  document.addEventListener('pointerout', (e) => { const svg = target(e); if (!svg || (e.relatedTarget && svg.contains(e.relatedTarget))) return; if (e.pointerType === 'mouse') hide(svg._hv); });
  document.addEventListener('pointerup', (e) => { const svg = target(e); if (svg && e.pointerType !== 'mouse') setTimeout(() => hide(svg._hv), 2500); });
  document.addEventListener('keydown', (e) => {
    const svg = document.activeElement && document.activeElement.matches && document.activeElement.matches('svg[data-hover]') ? document.activeElement : null; if (!svg) return;
    const h = setup(svg); if (!h) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); show(svg, h, Math.max(0, Math.min(h.d.p.length - 1, h.i + (e.key === 'ArrowRight' ? 1 : -1)))); }
    else if (e.key === 'Escape') hide(h);
  });
  document.addEventListener('focusin', (e) => { const svg = e.target.matches && e.target.matches('svg[data-hover]') ? e.target : null; if (svg) { const h = setup(svg); if (h) show(svg, h, h.i); } });
  document.addEventListener('focusout', (e) => { if (e.target.matches && e.target.matches('svg[data-hover]')) hide(e.target._hv); });
})();

/* Card Hedge serves some photos squeezed into fixed 705x1200 or 700x1050 files (narrower than a real
   2.5 x 3.5 in card). Stretch only those back to the true card shape; every other photo keeps its own shape. */
(function () {
  const SQUEEZED = { '705x1200': 1, '700x1050': 1 };
  const fix = (img) => {
    if (!img || img.tagName !== 'IMG' || !img.naturalWidth) return;
    if (!/cdn\.bubble\.io|supabase\.co\/storage/.test(img.currentSrc || img.src)) return;
    if (SQUEEZED[img.naturalWidth + 'x' + img.naturalHeight]) img.classList.add('img-fix');
  };
  document.addEventListener('load', (e) => fix(e.target), true);
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('img').forEach((i) => { if (i.complete) fix(i); }));
})();
