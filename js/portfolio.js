/* Portfolio: saved cards with market prices, photos and collections (Card Vault) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, money, moneyFull, pill, icon } = window.BPM;
  const CFG = window.BPM_CONFIG || {};
  const LIMIT = CFG.freeWatchLimit || 15;
  let openCol = null, items = [], P = {}, photos = {}, cols = [], colItems = [], filter = 'all', A, photoFor = null;

  const STATUS = { own: 'Own', buying: 'Buying', watching: 'Watching' };
  const pctv = (a, b) => (a != null && b ? ((a - b) / b) * 100 : null);
  // Paid column: the price the member entered, then the up/down % from that price to today's market (or their own) value.
  const paidRows = (cost, now, basis) => `<span>Paid</span><span class="mono">${moneyFull(Number(cost))}</span><span title="Change from what you paid to ${basis === 'market price' ? 'today’s market price' : 'the value you entered'}">${basis === 'market price' ? 'Change' : 'Vs. your value'}</span>${pctTxt(pctv(now, Number(cost)))}`;
  const pctTxt = (v) => (v == null ? '—' : `<span class="${v > 0.05 ? 'up' : v < -0.05 ? 'down' : ''}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</span>`);
  const day = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '');
  const sampleChip = (p) => (p && p.source === 'sample' ? ' <span class="chip" style="font-size:9px;padding:1px 5px">Sample</span>' : '');
  const chImg = (i) => (P[i.card_ref] && P[i.card_ref].image_url) || '';
  const thumb = (i) => (i.photo_path && photos[i.photo_path] ? `<img src="${photos[i.photo_path]}" alt="">` : chImg(i) ? `<img src="${esc(chImg(i))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<span>${esc((i.player || i.title || '?').trim().charAt(0))}</span>`);
  const isCh = (i) => !!(i.card_ref && i.card_ref.startsWith('ch:'));
  const msg = (el, text, cls = '') => { el.className = 'form-msg ' + cls; el.textContent = text; };

  // Value: tracked market value first, otherwise the member's own value
  const tracked = (i) => !!(P[i.card_ref] && P[i.card_ref].value != null);
  const val = (i) => (tracked(i) ? P[i.card_ref].value : i.my_value != null ? Number(i.my_value) : null);
  const checkLinks = (i) => {
    const q = encodeURIComponent([i.title, i.grade && !String(i.title).includes(i.grade) ? i.grade : ''].join(' ').trim());
    return [
      ['eBay sold', `https://www.ebay.com/sch/i.html?_nkw=${q}&LH_Sold=1&LH_Complete=1`],
      ['SportsCardsPro', `https://www.sportscardspro.com/search-products?q=${q}&type=prices`],
      ['130point', 'https://130point.com/search?new=sold'],
      ['PSA prices', 'https://www.psacard.com/auctionprices'],
    ].map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join(' · ');
  };
  const youChip = ' <span class="chip" style="font-size:9px;padding:1px 5px">Your value</span>';

  function friendly(m) {
    if (/15 items/.test(m)) return `Free accounts can save ${LIMIT} items. Go Pro for unlimited.`;
    return m;
  }

  // ---------- My cards ----------
  function renderCards() {
    const own = items.filter((i) => i.kind === 'card' && i.status === 'own');
    const ownPriced = own.filter((i) => val(i) != null);
    const value = ownPriced.reduce((s, i) => s + val(i) * i.qty, 0);
    const costed = ownPriced.filter((i) => i.cost);
    const cost = costed.reduce((s, i) => s + Number(i.cost) * i.qty, 0);
    const costVal = costed.reduce((s, i) => s + val(i) * i.qty, 0);
    const manualN = ownPriced.filter((i) => !tracked(i)).length;
    const gain = cost ? ((costVal - cost) / cost) * 100 : null;
    $('#pf-summary').innerHTML = `
      <div><div class="lbl">Saved</div><div class="v">${items.length}<span class="muted" style="font-size:.9rem"> / ${A.isPro() ? '∞' : LIMIT}</span></div></div>
      <div><div class="lbl">Cards owned</div><div class="v">${own.reduce((s, i) => s + i.qty, 0)}</div></div>
      <div><div class="lbl">Market value</div><div class="v">${ownPriced.length ? money(value) : '—'}</div></div>
      <div><div class="lbl">Change from paid</div><div class="v">${gain == null ? '—' : pctTxt(gain)}</div></div>`;
    const anySample = Object.values(P).some((p) => p.source === 'sample');
    $('#pf-note').innerHTML = [
      'Values are the average of each card’s last 3 recorded sales. Tap a card for the sales and a price graph. “Paid” is the price you entered, and “Change” is how much today’s market price is up or down from it. Cards without a paid price show “Since saved,” the change from the value on the day you saved the card.',
      manualN ? `Market value includes ${manualN} card${manualN === 1 ? '' : 's'} at the value you entered (marked Your value).` : '',
      ownPriced.length < own.length ? `Market value counts ${ownPriced.length} of ${own.length} owned cards. For cards we don’t track, tap Edit and enter your own value.` : '',
      anySample ? 'Cards marked Sample show preview numbers, not real sales, until live market values are loaded.' : '',
      A.isPro() ? '' : `Free accounts can save ${LIMIT} items. <a href="pro.html">Go Pro</a> for unlimited.`,
    ].filter(Boolean).join(' ');

    const list = items.filter((i) => filter === 'all' || (filter === 'player' ? i.kind === 'player' : i.kind === 'card' && i.status === filter));
    if (!list.length) {
      $('#pf-list').innerHTML = `<li class="empty"><b>${items.length ? 'Nothing in this view.' : 'Your portfolio is empty.'}</b><p class="note" style="margin:6px auto 0">Open any card on <a href="board.html">The Board</a> and tap “Add to watchlist,” or use “Add a card or player.”</p></li>`;
      return;
    }
    $('#pf-list').innerHTML = list.map((i) => {
      const p = P[i.card_ref];
      const isCard = i.kind === 'card';
      const meta = [
        `<span class="chip" style="font-size:10px;padding:2px 6px">${isCard ? STATUS[i.status] : 'Player'}</span>`,
        i.grade && !String(i.title).includes(i.grade) ? esc(i.grade) : '',
        i.qty > 1 ? '×' + i.qty : '',
        i.target_price ? 'target ' + moneyFull(i.target_price) : '',
        i.notes ? esc(i.notes) : '',
      ].filter(Boolean).join(' · ');
      let priceCol, chgCol;
      if (isCard && isCh(i) && p && p.value != null) {
        const since = pctv(p.value, i.price_at_save);
        const vsPaid = i.cost ? pctv(p.value, Number(i.cost)) : null;
        const s0 = (p.sales || [])[0];
        priceCol = `<b class="mono">${moneyFull(p.value)}</b>${p.thin ? ' <span class="chip outline-gold" style="font-size:9px;padding:1px 5px">Thin market</span>' : ''}
          <span class="sub">Avg of last ${(p.sales || []).length || 3} sales${s0 ? ' · newest ' + day(s0.date) : ''}</span>`;
        chgCol = vsPaid != null ? `<div class="chg-grid">${paidRows(i.cost, p.value, 'market price')}</div>` : since != null ? `<div class="chg-grid"><span>Since saved</span>${pctTxt(since)}</div>` : '';
      } else if (isCard && isCh(i)) {
        priceCol = `<span class="muted" style="font-size:var(--text-sm)">${p ? 'No recorded sales at this grade yet' : 'Updating price…'}</span>`;
        chgCol = '';
      } else if (isCard && p && p.value != null) {
        const since = pctv(p.value, i.price_at_save);
        const vsPaid = i.cost ? pctv(p.value, Number(i.cost)) : null;
        priceCol = `<b class="mono">${moneyFull(p.value)}</b>${sampleChip(p)}
          <span class="sub">${p.last_sale ? `Last sale ${moneyFull(p.last_sale)}${p.last_sale_venue ? ' · ' + esc(p.last_sale_venue) : ''}${p.last_sale_date ? ' · ' + day(p.last_sale_date) : ''}` : 'No recent sale'}</span>`;
        chgCol = `<div class="chg-grid">
          <span>7D</span>${pctTxt(p.chg_7d)}<span>30D</span>${pctTxt(p.chg_30d)}
          ${vsPaid != null ? paidRows(i.cost, p.value, 'market price') : `<span>Since saved</span>${pctTxt(since)}`}</div>`;
      } else if (isCard && i.my_value != null) {
        const vsPaid = i.cost ? pctv(Number(i.my_value), Number(i.cost)) : null;
        priceCol = `<b class="mono">${moneyFull(Number(i.my_value))}</b>${youChip}
          <span class="sub">${i.my_value_at ? 'Set ' + new Date(i.my_value_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' · ' : ''}Check: ${checkLinks(i)}</span>`;
        chgCol = vsPaid != null ? `<div class="chg-grid">${paidRows(i.cost, Number(i.my_value), 'your value')}</div>` : '';
      } else if (isCard) {
        priceCol = `<span class="muted" style="font-size:var(--text-sm)">Not tracked yet · tap Edit to add your value</span><span class="sub">Check: ${checkLinks(i)}</span>`;
        chgCol = '';
      } else {
        priceCol = '<span class="muted" style="font-size:var(--text-sm)">Player</span>';
        chgCol = '';
      }
      return `<li>
        <div class="pf-thumb">${thumb(i)}</div>
        <div class="t">${isCh(i) ? `<button type="button" class="pf-link" data-cv="${esc(i.card_ref)}"><b>${esc(i.title)}</b></button>` : `<b>${esc(i.title)}</b>`}<span>${meta}</span></div>
        <div class="num price">${priceCol}</div>
        <div class="num">${chgCol}</div>
        <div class="acts">
          ${isCard ? `<button class="icon-btn" data-photo="${i.id}" aria-label="${i.photo_path ? 'Replace' : 'Add'} photo" title="${i.photo_path ? 'Replace' : 'Add'} photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></button>` : ''}
          ${isCh(i) ? `<button class="btn" data-cv="${esc(i.card_ref)}" style="min-height:36px;padding:6px 10px">Sales &amp; graph</button>` : isCard ? `<a class="btn" href="search.html?q=${encodeURIComponent(String(i.title).replace(/\b(PSA|BGS|SGC|CGC)\s*[\d.]+\b/gi, '').trim())}&link=${i.id}" style="min-height:36px;padding:6px 10px" title="Find this exact card in Card Search for live prices">Find exact card</a>` : ''}
          <button class="btn" data-edit="${i.id}" aria-label="Edit ${esc(i.title)}" style="min-height:36px;padding:6px 10px">Edit</button>
          <button class="icon-btn" data-del="${i.id}" aria-label="Remove ${esc(i.title)}" title="Remove">${icon('x')}</button>
        </div>
      </li>`;
    }).join('');
  }

  // ---------- Collections ----------
  function colStats(c) {
    const its = colItems.filter((x) => x.collection_id === c.id).map((x) => items.find((i) => i.id === x.item_id)).filter(Boolean);
    const value = its.reduce((s, i) => s + (val(i) != null ? val(i) * i.qty : 0), 0);
    return { its, value };
  }

  function renderCols() {
    const hash = location.hash.match(/col=(\d+)/);
    const open = hash && cols.find((c) => c.id === Number(hash[1]));
    openCol = null;
    if (open) return renderCol(open);
    const canMore = A.isPro() || cols.length < 3;
    $('#pf-cols').innerHTML = `
      <div class="section-head" style="margin-bottom:12px">
        <p class="muted" style="max-width:60ch">Group your cards into collections like “Spurs PC” or “1950s Topps.” ${A.isPro() ? 'Share any collection to the Vault for other Pro members to see.' : 'Free accounts get 3 private collections. <a href="pro.html">Go Pro</a> to share them in the Vault.'}</p>
        ${canMore ? '<button class="btn primary" id="col-new-btn">New collection</button>' : '<a class="btn" href="pro.html">Go Pro for more collections</a>'}
      </div>
      <div class="panel form-panel" id="col-new" hidden style="max-width:none;margin-bottom:16px">
        <form class="form" id="f-col">
          <label>Name<input class="input" name="name" required minlength="2" maxlength="60" placeholder="Spurs PC"></label>
          <label>Description <span class="hint">Optional. Shown in the Vault if you share it.</span><textarea class="input" name="description" maxlength="500" style="min-height:70px"></textarea></label>
          <label class="check"><input type="checkbox" name="shared" ${A.isPro() ? '' : 'disabled'}><span>Share to the Vault for Pro members${A.isPro() ? '' : ' (Pro feature)'}</span></label>
          <p class="form-msg" role="status"></p>
          <div style="display:flex;gap:10px"><button class="btn primary" type="submit">Create</button><button class="btn" type="button" id="col-cancel">Cancel</button></div>
        </form>
      </div>
      <div class="col-grid">${cols.length ? cols.map((c) => {
        const { its, value } = colStats(c);
        const cover = its.find((i) => i.photo_path && photos[i.photo_path]);
        return `<a class="panel col-tile" href="#col=${c.id}">
          <div class="cover">${cover ? `<img src="${photos[cover.photo_path]}" alt="">` : `<span>${esc(c.name.charAt(0))}</span>`}</div>
          <div class="body"><b>${esc(c.name)}</b><span class="note">${its.length} card${its.length === 1 ? '' : 's'}${value ? ' · ' + money(value) : ''}</span>
          <span>${c.shared ? '<span class="chip gold" style="font-size:9px;padding:1px 5px">Shared in Vault</span>' : '<span class="chip" style="font-size:9px;padding:1px 5px">Private</span>'}</span></div>
        </a>`;
      }).join('') : '<div class="panel soon" style="grid-column:1/-1"><b>No collections yet.</b><p class="note" style="margin-top:6px">Create one, then add cards from your portfolio.</p></div>'}</div>`;
    const nb = $('#col-new-btn');
    if (nb) nb.addEventListener('click', () => { $('#col-new').hidden = false; $('#f-col').name.focus(); });
    const f = $('#f-col');
    $('#col-cancel').addEventListener('click', () => { $('#col-new').hidden = true; f.reset(); });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { data, error } = await A.client.from('collections').insert({ name: f.name.value.trim(), description: f.description.value.trim() || null, shared: f.shared.checked }).select().single();
      if (error) return msg(f.querySelector('.form-msg'), error.message, 'err');
      cols.unshift(data);
      location.hash = 'col=' + data.id;
    });
  }

  function renderCol(c) {
    openCol = c;
    const { its, value } = colStats(c);
    const inIds = new Set(its.map((i) => i.id));
    const addable = items.filter((i) => i.kind === 'card' && !inIds.has(i.id));
    $('#pf-cols').innerHTML = `
      <p style="margin-bottom:12px"><a href="#cols">← All collections</a></p>
      <div class="section-head" style="margin-bottom:8px;align-items:flex-start">
        <div><h2 style="font-size:var(--text-xl)">${esc(c.name)}</h2>
          <p class="muted" style="margin-top:4px">${its.length} card${its.length === 1 ? '' : 's'}${value ? ' · ' + moneyFull(value) + ' value' : ''}${c.description ? ' · ' + esc(c.description) : ''}</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <label class="toggle"><input type="checkbox" id="col-share" ${c.shared ? 'checked' : ''} ${A.isPro() ? '' : 'disabled'}><span>Shared in Vault${A.isPro() ? '' : ' (Pro)'}</span></label>
          ${c.shared ? `<a class="btn" href="vault.html#c=${c.id}">View in Vault</a>` : ''}
          <button class="btn" id="col-del">Delete collection</button>
        </div>
      </div>
      <p class="form-msg" role="status" id="col-msg"></p>
      <div class="panel" style="margin-top:12px"><ul class="pf-list" role="list">${its.length ? its.map((i) => {
        const p = P[i.card_ref];
        return `<li class="slim"><div class="pf-thumb">${thumb(i)}</div><div class="t"><b>${esc(i.title)}</b><span>${i.qty > 1 ? '×' + i.qty + ' · ' : ''}${STATUS[i.status]}</span></div>
          <div class="num price">${p && p.value != null ? `<b class="mono">${moneyFull(p.value)}</b>${sampleChip(p)}<span class="sub">30D ${pctTxt(p.chg_30d)}</span>` : i.my_value != null ? `<b class="mono">${moneyFull(Number(i.my_value))}</b>${youChip}` : '<span class="muted">Not tracked yet</span>'}</div>
          <div class="acts"><button class="icon-btn" data-unlink="${i.id}" aria-label="Remove from collection" title="Remove from collection">${icon('x')}</button></div></li>`;
      }).join('') : '<li class="empty"><b>No cards in this collection yet.</b><p class="note" style="margin-top:6px">Add cards from your portfolio below.</p></li>'}</ul></div>
      <h3 style="font-size:1.2rem;margin:24px 0 10px">Add cards from your portfolio</h3>
      ${addable.length ? `<div class="panel"><ul class="pf-list" role="list">${addable.map((i) => `<li class="slim"><div class="pf-thumb">${thumb(i)}</div><div class="t"><b>${esc(i.title)}</b><span>${STATUS[i.status]}</span></div><div></div><div class="acts"><button class="btn" data-link="${i.id}" style="min-height:36px;padding:6px 12px">Add</button></div></li>`).join('')}</ul></div>`
        : '<p class="note">Every card in your portfolio is already here. Save more cards from <a href="board.html">The Board</a> or the My cards tab.</p>'}`;

    const m = $('#col-msg');
    $('#col-share').addEventListener('change', async (e) => {
      const { error } = await A.client.from('collections').update({ shared: e.target.checked }).eq('id', c.id);
      if (error) { e.target.checked = !e.target.checked; return msg(m, error.message, 'err'); }
      c.shared = e.target.checked; renderCol(c);
      msg($('#col-msg'), c.shared ? 'Shared. Pro members can now see this collection in the Vault (without what you paid or your notes).' : 'This collection is private again.', 'ok');
    });
    $('#col-del').addEventListener('click', async () => {
      if (!confirm(`Delete “${c.name}”? The cards stay in your portfolio.`)) return;
      const { error } = await A.client.from('collections').delete().eq('id', c.id);
      if (error) return msg(m, error.message, 'err');
      cols = cols.filter((x) => x.id !== c.id); colItems = colItems.filter((x) => x.collection_id !== c.id);
      location.hash = 'cols';
    });
  }

  // ---------- Data ----------
  async function load() {
    const [w, c, ci] = await Promise.all([
      A.client.from('watch_items').select('*').order('created_at', { ascending: false }),
      A.client.from('collections').select('*').order('updated_at', { ascending: false }),
      A.client.from('collection_items').select('collection_id,item_id'),
    ]);
    if (w.error) { $('#pf-note').textContent = w.error.message; return; }
    items = w.data || []; cols = c.data || []; colItems = ci.data || [];
    [P, photos] = await Promise.all([A.prices(items.map((i) => i.card_ref)), A.photoUrls(items.map((i) => i.photo_path))]);
    route();
    refreshVault();
  }
  // Ask the server to update saved Card Hedge cards older than 12 hours, a few at a time.
  let refreshing = false;
  async function refreshVault(round = 0) {
    const refs = [...new Set(items.filter(isCh).map((i) => i.card_ref))];
    if (!refs.length || refreshing || round > 12) return;
    refreshing = true;
    const r = await A.cards('vault', { refs });
    refreshing = false;
    if (r.refreshed) { P = { ...P, ...(await A.prices(refs)) }; route(); }
    if (r.more || r.error) setTimeout(() => refreshVault(round + 1), r.error ? 30000 : 8000);
  }

  function route() {
    const colsView = /^#col/.test(location.hash);
    $('#pf-tabs').querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String((b.dataset.tab === 'collections') === colsView)));
    $('#pf-cards').hidden = colsView;
    $('#pf-cols').hidden = !colsView;
    colsView ? renderCols() : renderCards();
  }

  window.BPM_AUTH.onReady(async (auth) => {
    A = auth;
    if (!A.enabled || !A.client) { $('#soon').hidden = false; return; }
    if (!A.session) { $('#need-login').hidden = false; return; }
    $('#pf-ui').hidden = false;
    await load();
    document.addEventListener('bpm:item-saved', () => load());
    window.addEventListener('hashchange', () => { if (/^#(col|cards|$)/.test(location.hash) || !location.hash) route(); });
    $('#pf-tabs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      location.hash = b.dataset.tab === 'collections' ? 'cols' : 'cards';
    });

    $('#pf-cols').addEventListener('click', async (e) => {
      const l = e.target.closest('[data-link]'), u = e.target.closest('[data-unlink]');
      const c = openCol;
      if ((!l && !u) || !c) return;
      (l || u).disabled = true;
      if (l) {
        const { error } = await A.client.from('collection_items').insert({ collection_id: c.id, item_id: Number(l.dataset.link) });
        if (error) { (l || u).disabled = false; return msg($('#col-msg'), error.message, 'err'); }
        colItems.push({ collection_id: c.id, item_id: Number(l.dataset.link) });
      } else {
        await A.client.from('collection_items').delete().eq('collection_id', c.id).eq('item_id', Number(u.dataset.unlink));
        colItems = colItems.filter((x) => !(x.collection_id === c.id && x.item_id === Number(u.dataset.unlink)));
      }
      renderCol(c);
    });

    $('#pf-filter').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filter = b.dataset.v;
      $('#pf-filter').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      renderCards();
    });

    // Add form with tracked-card search
    const form = $('#f-add');
    let picked = null, t = null;
    const sug = $('#add-suggest');
    const setPicked = (r) => {
      picked = r;
      $('#add-picked').innerHTML = r ? `Tracked card: <b>${esc(r.title)} ${esc(r.grade || '')}</b> · ${moneyFull(r.value)} · live prices on. <button type="button" class="linkish" id="unpick">Clear</button>` : '';
      if (r) { form.grade.value = r.grade || ''; sug.hidden = true; form.my_value.value = ''; }
      form.querySelector('[data-manual-only]').hidden = !!r || form.kind.value !== 'card';
    };
    const syncKind = () => {
      const card = form.kind.value === 'card';
      form.querySelectorAll('[data-card-only]').forEach((r) => (r.hidden = !card || (r.hasAttribute('data-manual-only') && !!picked)));
      form.status.disabled = !card;
      $('[data-kind-label]').textContent = card ? 'Card' : 'Player';
      $('[data-kind-hint]').textContent = card ? 'For live prices, use Search all cards instead' : 'Player name, e.g. Paul Skenes';
      if (!card) { setPicked(null); sug.hidden = true; }
    };
    form.kind.addEventListener('change', syncKind);
    form.title.addEventListener('input', () => {
      if (picked && form.title.value !== picked.title) setPicked(null);
      clearTimeout(t);
      if (form.kind.value !== 'card' || form.title.value.trim().length < 3) { sug.hidden = true; return; }
      t = setTimeout(async () => {
        const rows = await A.searchCards(form.title.value);
        sug.innerHTML = rows.length ? rows.map((r) => `<li><button type="button" data-ref="${esc(r.card_ref)}"><span>${esc(r.title)} <span class="muted">${esc(r.grade || '')}</span></span><span class="mono">${moneyFull(r.value)}</span></button></li>`).join('')
          : '<li class="note" style="padding:10px 12px">No tracked card matches. You can still save it; it just won’t have live prices yet.</li>';
        sug._rows = rows; sug.hidden = false;
      }, 250);
    });
    sug.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ref]'); if (!b) return;
      const r = sug._rows.find((x) => x.card_ref === b.dataset.ref);
      form.title.value = r.title; setPicked(r);
    });
    $('#add-picked').addEventListener('click', (e) => { if (e.target.id === 'unpick') setPicked(null); });
    $('#pf-add-btn').addEventListener('click', () => { $('#pf-add').hidden = false; form.title.focus(); });
    $('#pf-cancel').addEventListener('click', () => { $('#pf-add').hidden = true; form.reset(); setPicked(null); syncKind(); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const card = form.kind.value === 'card';
      const row = {
        kind: form.kind.value, status: card ? form.status.value : 'watching',
        title: picked ? (picked.title + (picked.grade ? ' ' + picked.grade : '')) : d.title.trim(),
        card_ref: card && picked ? picked.card_ref : null,
        player: card ? (picked ? picked.player : null) : d.title.trim(), grade: card ? d.grade || null : null, qty: card ? Number(d.qty) || 1 : 1,
        cost: card && d.cost ? Number(d.cost) : null, target_price: card && d.target_price ? Number(d.target_price) : null, notes: d.notes || null,
        my_value: card && !picked && d.my_value ? Number(d.my_value) : null,
      };
      const { error } = await A.client.from('watch_items').insert(row);
      const m = form.querySelector('.form-msg');
      if (error) return msg(m, friendly(error.message), 'err');
      m.textContent = ''; form.reset(); setPicked(null); syncKind(); $('#pf-add').hidden = true;
      load();
    });

    // Remove + photos
    $('#pf-list').addEventListener('click', async (e) => {
      const cv = e.target.closest('[data-cv]');
      if (cv) { const [id, g] = cv.dataset.cv.slice(3).split('|'); window.BPM_CARDVIEW.open({ card_id: id, grade: g, saved: new Set(items.filter(isCh).map((x) => x.card_ref)) }); return; }
      const ed = e.target.closest('[data-edit]');
      if (ed) { openEdit(items.find((i) => String(i.id) === ed.dataset.edit)); return; }
      const ph = e.target.closest('[data-photo]');
      if (ph) { photoFor = Number(ph.dataset.photo); $('#pf-photo').click(); return; }
      const b = e.target.closest('[data-del]'); if (!b) return;
      const it = items.find((i) => String(i.id) === b.dataset.del);
      if (!confirm(`Remove “${it.title}” from your portfolio?`)) return;
      await A.client.from('watch_items').delete().eq('id', b.dataset.del);
      if (it.photo_path) A.client.storage.from('card-photos').remove([it.photo_path]);
      items = items.filter((i) => i !== it);
      colItems = colItems.filter((x) => x.item_id !== it.id);
      renderCards();
    });
    // Edit
    const ef = $('#f-edit');
    let editing = null;
    function openEdit(it) {
      if (!it) return;
      editing = it;
      const card = it.kind === 'card';
      ef.querySelectorAll('[data-card-only]').forEach((r) => (r.hidden = !card));
      const manual = card && !tracked(it);
      ef.querySelector('[data-manual-only]').hidden = !manual;
      ef.my_value.value = it.my_value != null ? it.my_value : '';
      $('#edit-checks').innerHTML = manual ? checkLinks(it) : '';
      ef.comps.value = ''; $('#comp-out').innerHTML = '';
      $('#edit-title').textContent = it.title;
      ef.status.value = it.status; ef.qty.value = it.qty || 1;
      ef.cost.value = it.cost != null ? it.cost : ''; ef.target_price.value = it.target_price != null ? it.target_price : '';
      ef.grade.value = it.grade || ''; ef.notes.value = it.notes || '';
      msg(ef.querySelector('.form-msg'), '');
      $('#pf-add').hidden = true;
      $('#pf-edit').hidden = false;
      $('#pf-edit').scrollIntoView({ behavior: 'smooth', block: 'start' });
      (card ? ef.cost : ef.notes).focus({ preventScroll: true });
    }
    // Sold-price helper: member types prices they saw, we suggest the middle one
    function parseComps(txt) {
      const m = String(txt || '').match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g) || [];
      return m.map((x) => Number(x.replace(/,/g, ''))).filter((v) => v > 0 && v < 1e9).slice(0, 25);
    }
    function median(a) {
      const s = [...a].sort((x, y) => x - y), h = Math.floor(s.length / 2);
      return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
    }
    function paintComps() {
      const out = $('#comp-out'), v = parseComps(ef.comps.value);
      if (!v.length) { out.innerHTML = ''; return; }
      const mid = Math.round(median(v) * 100) / 100;
      const avg = Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 100) / 100;
      out.innerHTML = `<p class="note" style="margin:0"><b>${v.length} sale${v.length === 1 ? '' : 's'}</b> · Middle ${moneyFull(mid)} · Average ${moneyFull(avg)} · Range ${moneyFull(Math.min(...v))} to ${moneyFull(Math.max(...v))}${v.length < 3 ? ' · Add a few more sales for a steadier number.' : ''}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn" type="button" data-use-comp="${mid}" style="min-height:36px;padding:6px 12px">Use middle price</button><button class="btn" type="button" data-use-comp="${avg}" style="min-height:36px;padding:6px 12px">Use average</button></div>`;
    }
    ef.comps.addEventListener('input', paintComps);
    $('#comp-out').addEventListener('click', (e) => {
      const b = e.target.closest('[data-use-comp]'); if (!b) return;
      ef.my_value.value = b.dataset.useComp;
      ef.my_value.focus();
      msg(ef.querySelector('.form-msg'), `Your value set to ${moneyFull(Number(b.dataset.useComp))}. Tap Save changes to keep it.`);
    });

    const closeEdit = () => { editing = null; $('#pf-edit').hidden = true; ef.reset(); };
    $('#edit-cancel').addEventListener('click', closeEdit);
    ef.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!editing) return;
      const m = ef.querySelector('.form-msg');
      const card = editing.kind === 'card';
      const num = (v) => (v === '' ? null : Number(v));
      const patch = { notes: ef.notes.value.trim() || null };
      if (card) {
        const qty = Math.round(Number(ef.qty.value));
        if (!(qty >= 1 && qty <= 999)) return msg(m, 'Quantity must be between 1 and 999.', 'err');
        const cost = num(ef.cost.value), tp = num(ef.target_price.value);
        if ((cost != null && !(cost >= 0)) || (tp != null && !(tp >= 0))) return msg(m, 'Prices can’t be negative.', 'err');
        const mv = num(ef.my_value.value);
        if (mv != null && !(mv >= 0)) return msg(m, 'Prices can’t be negative.', 'err');
        Object.assign(patch, { status: ef.status.value, qty, cost, target_price: tp, grade: ef.grade.value.trim() || null });
        if (!tracked(editing)) patch.my_value = mv;
      }
      const btn = ef.querySelector('[type=submit]'); btn.disabled = true;
      const { data, error } = await A.client.from('watch_items').update(patch).eq('id', editing.id).select().single();
      btn.disabled = false;
      if (error) return msg(m, error.message, 'err');
      Object.assign(editing, data);
      const row = editing.id;
      closeEdit(); renderCards();
      const li = $(`[data-edit="${row}"]`); if (li) li.closest('li').scrollIntoView({ block: 'center' });
    });

    $('#pf-photo').addEventListener('change', async (e) => {
      const file = e.target.files[0]; e.target.value = '';
      const it = items.find((i) => i.id === photoFor);
      if (!file || !it) return;
      const note = $('#pf-note');
      if (file.size > 5 * 1024 * 1024) { note.textContent = 'Photos must be 5 MB or smaller.'; return; }
      const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z]/g, '');
      const path = `${A.user.id}/vault-${it.id}-${Date.now()}.${ext}`;
      const up = await A.client.storage.from('card-photos').upload(path, file, { contentType: file.type });
      if (up.error) { note.textContent = 'Photo upload failed: ' + up.error.message; return; }
      const { error } = await A.client.from('watch_items').update({ photo_path: path }).eq('id', it.id);
      if (error) { note.textContent = error.message; return; }
      if (it.photo_path) A.client.storage.from('card-photos').remove([it.photo_path]);
      it.photo_path = path;
      Object.assign(photos, await A.photoUrls([path]));
      renderCards();
    });
  });
})();
