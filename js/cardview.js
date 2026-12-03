/* Card view for Card Hedge cards (members): photo, grade picker, avg of last 3 sales with the 3 sales,
   price graph (1M / 3M / 6M / 1Y / All) and Add to vault. Used by Card Search and the portfolio. */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const usd = (n) => (n == null ? '—' : '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n < 100 ? 2 : 0, maximumFractionDigits: n < 100 ? 2 : 0 }));
  const day = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '');
  const RANGES = [['1m', '1M'], ['3m', '3M'], ['6m', '6M'], ['1y', '1Y'], ['all', 'All']];
  const ref = (id, g) => `ch:${id}|${g}`;
  let dlg, st = {};

  function ensure() {
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.className = 'drawer cv';
    dlg.setAttribute('aria-labelledby', 'cv-title');
    document.body.appendChild(dlg);
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-cv-close]')) dlg.close(); });
    dlg.addEventListener('change', (e) => { if (e.target.id === 'cv-grade') loadGrade(e.target.value); });
    dlg.addEventListener('click', (e) => {
      const r = e.target.closest('[data-range]'); if (r) loadChart(r.dataset.range);
      if (e.target.closest('[data-cv-add]')) add();
    });
    return dlg;
  }

  function chart(points) {
    if (!points || points.length < 2) return '<p class="note cv-empty">Not enough sales in this time frame to draw a graph.</p>';
    const W = 520, H = 200, L = 52, R = 10, T = 12, B = 26;
    const xs = points.map((p) => new Date(p.d + 'T12:00:00').getTime()), ys = points.map((p) => p.v);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), lo = Math.min(...ys), hi = Math.max(...ys);
    const pad = (hi - lo) * 0.08 || hi * 0.1 || 1, y0 = Math.max(0, lo - pad), y1 = hi + pad;
    const X = (t) => L + ((t - x0) / (x1 - x0 || 1)) * (W - L - R), Y = (v) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
    const line = points.map((p, i) => `${i ? 'L' : 'M'}${X(xs[i]).toFixed(1)},${Y(p.v).toFixed(1)}`).join('');
    const up = ys[ys.length - 1] >= ys[0];
    const ticks = [y0 + (y1 - y0) * 0.1, (y0 + y1) / 2, y1 - (y1 - y0) * 0.1];
    const fmtT = (t) => new Date(t).toLocaleDateString('en-US', (x1 - x0) > 400 * 864e5 ? { month: 'short', year: '2-digit' } : { month: 'short', day: 'numeric' });
    const col = up ? '#22B573' : '#F06A6E';
    const hv = esc(JSON.stringify({ c: col, t: T, b: H - B, p: points.map((p, i) => [+X(xs[i]).toFixed(1), +Y(p.v).toFixed(1), day(p.d), usd(p.v)]) }));
    return `<svg viewBox="0 0 ${W} ${H}" role="img" data-hover="${hv}" aria-label="Price graph, ${points.length} sale days, from ${usd(ys[0])} to ${usd(ys[ys.length - 1])}. Drag across the graph to see each sale day.">
      ${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(201,207,212,.12)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" fill="#8A97A3" font-size="10.5" font-family="JetBrains Mono, monospace">${usd(v)}</text>`).join('')}
      <text x="${L}" y="${H - 6}" fill="#8A97A3" font-size="10.5" font-family="JetBrains Mono, monospace">${fmtT(x0)}</text>
      <text x="${W - R}" y="${H - 6}" text-anchor="end" fill="#8A97A3" font-size="10.5" font-family="JetBrains Mono, monospace">${fmtT(x1)}</text>
      <path d="${line} L${X(x1)},${H - B} L${X(x0)},${H - B} Z" fill="${col}" opacity=".10"/>
      <path d="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${points.length <= 60 ? points.map((p, i) => `<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="2.2" fill="${col}"/>`).join('') : ''}
    </svg>`;
  }

  function priceBlock(p) {
    if (!p || p.value == null) return '<p class="note">No recorded sales for this grade yet. Try another grade.</p>';
    const sales = p.sales || [];
    return `<div class="price-line"><span class="big">${usd(p.value)}</span><span class="muted" style="font-size:var(--text-sm)">avg of last ${sales.length} sale${sales.length === 1 ? '' : 's'}</span>${p.thin ? '<span class="chip outline-gold" title="The oldest of these sales is over 30 days old, or there are fewer than 3">Thin market</span>' : ''}</div>
      <ul class="cv-sales" role="list">${sales.map((s) => `<li><span class="mono">${usd(s.price)}</span><span class="muted">${esc(day(s.date))}</span><span>${esc(s.venue || '')}</span>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">View sale</a>` : '<span></span>'}</li>`).join('')}</ul>`;
  }

  function paint() {
    const c = st.card, A = window.BPM_AUTH;
    const inVault = st.saved && st.saved.has(ref(c.card_id, st.grade));
    dlg.innerHTML = `
      <div class="drawer-head">
        <div>
          <span class="chip">${esc(c.category || '')}${c.rookie ? ' · Rookie' : ''}</span>
          <h2 id="cv-title" style="margin-top:10px">${esc(c.player || c.description)}</h2>
          <p class="sub">${esc(c.set || '')}${c.number ? ' #' + esc(c.number) : ''}${c.variant && c.variant !== 'Base' ? ' · ' + esc(c.variant) : ''}${c.subset && c.subset !== 'Base Set' ? ' · ' + esc(c.subset) : ''}</p>
        </div>
        <button class="close-btn" data-cv-close aria-label="Close card">${window.BPM ? window.BPM.icon('x') : '×'}</button>
      </div>
      <div class="drawer-body">
        <div class="cv-top">
          ${c.image ? `<img class="cv-img" src="${esc(c.image)}" alt="${esc(c.description)}" loading="lazy" referrerpolicy="no-referrer">` : '<div class="cv-img cv-noimg">No photo</div>'}
          <div class="cv-side">
            <label class="cv-grade-l">Grade<select class="select input" id="cv-grade">${(st.grades.length ? st.grades : [st.grade]).map((g) => `<option ${g === st.grade ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></label>
            <div id="cv-price">${st.loadingPrice ? '<p class="note">Loading sales…</p>' : priceBlock(st.price)}</div>
          </div>
        </div>
        <div>
          <div class="cv-chart-head"><span class="dd-title" style="margin:0">Price history · ${esc(st.grade)}</span><div class="seg" role="group" aria-label="Time frame">${RANGES.map(([k, l]) => `<button type="button" data-range="${k}" aria-pressed="${k === st.range}">${l}</button>`).join('')}</div></div>
          <div class="chart-wrap" id="cv-chart">${st.loadingChart ? '<p class="note cv-empty">Loading graph…</p>' : chart(st.points)}</div>
          <p class="note" style="margin-top:6px">Each point is a day with a recorded sale at this grade. Hover or drag across the graph to see the date and price.</p>
        </div>
        <div class="cv-add">
          ${inVault ? '<p class="note"><b>In your vault.</b> Its value updates from the latest sales.</p>' : st.linkItem ? '<button class="btn primary" type="button" data-cv-add>Link this card and grade to your vault item</button>' : `
          <div class="row2"><label>Status<select class="select input" id="cv-status"><option value="own">Own</option><option value="watching">Watching</option><option value="buying">Buying</option></select></label>
          <label>Quantity<input class="input" id="cv-qty" type="number" min="1" max="999" value="1"></label></div>
          <label>What you paid (each) <span class="hint">Optional, private to you</span><input class="input" id="cv-cost" type="number" min="0" step="0.01" placeholder="$"></label>
          <button class="btn primary" type="button" data-cv-add>Add to my vault</button>`}
          <p class="form-msg" id="cv-msg" role="status"></p>
        </div>
        <p class="note">Price is the average of the last 3 recorded sales for this card and grade. Check the linked sales before you buy or sell.</p>
      </div>`;
  }

  async function loadGrade(g) {
    const A = window.BPM_AUTH;
    st.grade = g; st.loadingPrice = true; paint();
    const r = await A.cards('price', { card_id: st.card.card_id, grade: g });
    st.loadingPrice = false; st.price = r.price || null;
    if (r.error) { paint(); document.getElementById('cv-msg').textContent = r.error; return; }
    paint(); loadChart(st.range);
  }
  async function loadChart(range) {
    const A = window.BPM_AUTH;
    st.range = range; st.loadingChart = true; paint();
    const key = st.card.card_id + '|' + st.grade + '|' + range;
    st.cache = st.cache || {};
    const r = st.cache[key] || await A.cards('history', { card_id: st.card.card_id, grade: st.grade, range });
    if (!r.error) st.cache[key] = r;
    st.loadingChart = false; st.points = r.points || [];
    paint();
    if (r.error) document.getElementById('cv-msg').textContent = r.error;
  }

  async function add() {
    const A = window.BPM_AUTH, c = st.card, m = document.getElementById('cv-msg');
    const btn = dlg.querySelector('[data-cv-add]'); btn.disabled = true;
    const title = (c.description + (st.grade ? ' ' + st.grade : '')).slice(0, 140);
    let res;
    if (st.linkItem) {
      res = await A.client.from('watch_items').update({ card_ref: ref(c.card_id, st.grade), title, grade: st.grade, player: c.player, my_value: null }).eq('id', st.linkItem);
    } else {
      const qty = Math.max(1, Math.min(999, Number(document.getElementById('cv-qty').value) || 1));
      const cost = document.getElementById('cv-cost').value;
      res = await A.client.from('watch_items').insert({ kind: 'card', status: document.getElementById('cv-status').value, card_ref: ref(c.card_id, st.grade), title, player: c.player, grade: st.grade, qty, cost: cost ? Number(cost) : null });
    }
    if (res.error) { btn.disabled = false; m.className = 'form-msg err'; m.textContent = /items/.test(res.error.message) ? res.error.message + ' ' : res.error.message; return; }
    (st.saved = st.saved || new Set()).add(ref(c.card_id, st.grade));
    paint();
    document.dispatchEvent(new CustomEvent('bpm:item-saved'));
    if (st.linkItem) dlg.close();
  }

  // open({card_id, grade?, card?, saved?: Set of refs, linkItem?: watch_item id})
  async function open(o) {
    const A = window.BPM_AUTH;
    ensure();
    st = { card: o.card || { card_id: o.card_id, description: 'Loading…' }, grade: o.grade || 'PSA 10', grades: [], range: '1y', points: [], loadingPrice: true, loadingChart: true, saved: o.saved || new Set(), linkItem: o.linkItem || null };
    paint();
    if (!dlg.open) dlg.showModal();
    const r = await A.cards('card', { card_id: o.card_id, grade: o.grade || '' });
    if (r.error) { st.loadingPrice = st.loadingChart = false; paint(); document.getElementById('cv-msg').textContent = r.error; return; }
    st.card = r.card; st.grades = r.grades || []; st.grade = r.grade; st.price = r.price; st.loadingPrice = false;
    paint();
    loadChart('1y');
  }
  window.BPM_CARDVIEW = { open };
})();
