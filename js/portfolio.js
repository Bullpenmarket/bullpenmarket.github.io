/* Portfolio: saved cards and players */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, money, moneyFull, byId, CARDS, pill, signal, signalLabel, icon } = window.BPM;
  const CFG = window.BPM_CONFIG || {};
  let items = [], filter = 'all', A;

  const boardCard = (it) => (it.card_ref && byId[it.card_ref]) || null;
  const playerOnBoard = (name) => CARDS.filter((c) => c.player.toLowerCase().includes(String(name || '').toLowerCase().trim()) && name);
  const STATUS = { own: 'Own', buying: 'Buying', watching: 'Watching' };

  function render() {
    const own = items.filter((i) => i.kind === 'card' && i.status === 'own');
    const cost = own.reduce((s, i) => s + (Number(i.cost) || 0) * i.qty, 0);
    const valued = own.filter(boardCard);
    const value = valued.reduce((s, i) => s + boardCard(i).value * i.qty, 0);
    const limit = A.isPro() ? '∞' : CFG.freeWatchLimit || 25;
    $('#pf-summary').innerHTML = `
      <div><div class="lbl">Saved</div><div class="v">${items.length}<span class="muted" style="font-size:.9rem"> / ${limit}</span></div></div>
      <div><div class="lbl">Cards owned</div><div class="v">${own.reduce((s, i) => s + i.qty, 0)}</div></div>
      <div><div class="lbl">Cost basis</div><div class="v">${cost ? money(cost) : '—'}</div></div>
      <div><div class="lbl">Board value</div><div class="v">${valued.length ? money(value) : '—'}</div></div>`;
    $('#pf-note').innerHTML = (valued.length ? `Board value counts only owned cards that are on today’s board (${valued.length} of ${own.length}). ` : '') +
      (A.isPro() ? '' : `Free accounts can save ${CFG.freeWatchLimit || 25} items. <a href="pro.html">Go Pro</a> for unlimited.`);

    const list = items.filter((i) => filter === 'all' || (filter === 'player' ? i.kind === 'player' : i.kind === 'card' && i.status === filter));
    if (!list.length) {
      $('#pf-list').innerHTML = `<li style="display:block;text-align:center;padding:32px"><b>${items.length ? 'Nothing in this view.' : 'Your portfolio is empty.'}</b><p class="note" style="margin:6px auto 0">Open any card on <a href="board.html">The Board</a> and tap “Add to watchlist,” or add one here.</p></li>`;
      return;
    }
    $('#pf-list').innerHTML = list.map((i) => {
      const bc = boardCard(i);
      let right = '<span class="muted" style="font-size:var(--text-sm)">Not on today’s board</span>';
      if (i.kind === 'player') {
        const on = playerOnBoard(i.player || i.title);
        right = on.length ? on.slice(0, 2).map((c) => `<a href="board.html#${c.id}" class="card-chip" data-card="${c.id}">${esc(c.year.slice(0, 4))} ${pill(signal(c))}</a>`).join(' ') : right;
      } else if (bc) {
        right = `<span><b class="mono">${moneyFull(bc.value)}</b> ${pill(signal(bc))} <span class="note">${signalLabel(bc)}</span></span>`;
      }
      const gain = i.kind === 'card' && i.status === 'own' && bc && i.cost ? (bc.value - i.cost) / i.cost * 100 : null;
      return `<li>
        <div class="t"><b>${esc(i.title)}</b><span><span class="chip" style="font-size:10px;padding:2px 6px">${i.kind === 'player' ? 'Player' : STATUS[i.status]}</span>
          ${i.qty > 1 ? ' ×' + i.qty : ''}${i.cost ? ' · paid ' + moneyFull(i.cost) : ''}${i.target_price ? ' · target ' + moneyFull(i.target_price) : ''}${gain != null ? ` · <span class="${gain >= 0 ? 'up' : 'down'}">${gain >= 0 ? '+' : '−'}${Math.abs(gain).toFixed(1)}%</span>` : ''}${i.notes ? ' · ' + esc(i.notes) : ''}</span></div>
        <div class="num">${right}</div>
        <div class="num cost">${bc ? `<button class="btn" data-card="${bc.id}" style="min-height:36px;padding:6px 10px">Details</button>` : ''}</div>
        <button class="icon-btn" data-del="${i.id}" aria-label="Remove ${esc(i.title)}">${icon('x')}</button>
      </li>`;
    }).join('');
  }

  async function load() {
    const { data, error } = await A.client.from('watch_items').select('*').order('created_at', { ascending: false });
    if (error) { $('#pf-note').textContent = error.message; return; }
    items = data || [];
    render();
  }

  window.BPM_AUTH.onReady(async (auth) => {
    A = auth;
    if (!A.enabled || !A.client) { $('#soon').hidden = false; return; }
    if (!A.session) { $('#need-login').hidden = false; return; }
    $('#pf-ui').hidden = false;
    await load();

    $('#pf-filter').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filter = b.dataset.v;
      $('#pf-filter').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      render();
    });
    const form = $('#f-add');
    const syncKind = () => {
      const card = form.kind.value === 'card';
      form.querySelectorAll('[data-card-only]').forEach((r) => (r.hidden = !card));
      form.status.disabled = !card;
      $('[data-kind-label]').textContent = card ? 'Card' : 'Player';
      $('[data-kind-hint]').textContent = card ? 'Year, set, number and player, e.g. 2024 Topps Chrome Update Paul Skenes #USC88' : 'Player name, e.g. Paul Skenes';
    };
    form.kind.addEventListener('change', syncKind);
    $('#pf-add-btn').addEventListener('click', () => { $('#pf-add').hidden = false; form.title.focus(); });
    $('#pf-cancel').addEventListener('click', () => { $('#pf-add').hidden = true; form.reset(); syncKind(); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const card = form.kind.value === 'card';
      const row = {
        kind: form.kind.value, status: card ? form.status.value : 'watching', title: d.title.trim(),
        player: card ? null : d.title.trim(), grade: card ? d.grade || null : null, qty: card ? Number(d.qty) || 1 : 1,
        cost: card && d.cost ? Number(d.cost) : null, target_price: card && d.target_price ? Number(d.target_price) : null, notes: d.notes || null,
      };
      const { error } = await A.client.from('watch_items').insert(row);
      const m = form.querySelector('.form-msg');
      if (error) { m.className = 'form-msg err'; m.textContent = error.message; return; }
      m.textContent = ''; form.reset(); syncKind(); $('#pf-add').hidden = true;
      load();
    });
    $('#pf-list').addEventListener('click', async (e) => {
      const b = e.target.closest('[data-del]'); if (!b) return;
      await A.client.from('watch_items').delete().eq('id', b.dataset.del);
      items = items.filter((i) => String(i.id) !== b.dataset.del);
      render();
    });
  });
})();
