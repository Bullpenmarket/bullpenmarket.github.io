/* Bullpen 10: monthly pick-10 contest (play money) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, moneyFull, countdown } = window.BPM;
  let A, C = null, entry = null, picks = [], P = {};
  const pctTxt = (v) => (v == null ? '—' : `<span class="${v > 0.005 ? 'up' : v < -0.005 ? 'down' : ''}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(2)}%</span>`);
  const when = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET';
  const friendly = (e) => (/row-level security|violates/i.test(e.message) ? 'Entries are closed for this contest right now. Refresh the page for the latest status.' : e.message);
  const LABEL = { upcoming: 'Coming up', open: 'Entries open', live: 'Live', final: 'Final' };
  const sampleNote = () => (Object.values(P).some((p) => p.source === 'sample') ? '<p class="note" style="margin-top:8px">Prices marked Sample are preview numbers, not real sales, until live market values are loaded.</p>' : '');

  function status() {
    if (!C) { $('#ct-status').innerHTML = '<div class="panel ct-card"><p class="muted">The next Bullpen 10 will be posted soon.</p></div>'; return; }
    const next = C.status === 'upcoming' ? ['Entries open in', C.opens_at] : C.status === 'open' ? ['Picks lock in', C.starts_at] : C.status === 'live' ? ['Final in', C.ends_at] : null;
    $('#ct-status').innerHTML = `
      <div class="panel ct-card">
        <div class="ct-top">
          <div><span class="chip ${C.status === 'open' || C.status === 'live' ? 'gold' : ''}">${LABEL[C.status]}</span>
            <h2 style="font-size:var(--text-xl);margin-top:10px">${esc(C.title)}</h2>
            <p class="muted" style="margin-top:4px">Prize: <b style="color:var(--chalk)">${esc(C.prize)}</b></p></div>
          ${next ? `<div class="ct-count"><span class="lbl">${next[0]}</span><span class="v mono" data-until="${next[1]}">${countdown(next[1])}</span></div>` : ''}
        </div>
        <div class="ct-dates">
          <div><span class="lbl">Entries open</span>${when(C.opens_at)}</div>
          <div><span class="lbl">Picks lock</span>${when(C.starts_at)}</div>
          <div><span class="lbl">Final</span>${when(C.ends_at)}</div>
        </div>
      </div>`;
  }

  // ---------- Picker (Pro, entries open) ----------
  async function loadMine() {
    entry = null; picks = [];
    if (!A.session || !C) return;
    const { data } = await A.client.from('contest_entries').select('*').eq('contest_id', C.id).maybeSingle();
    entry = data;
    if (entry) {
      const r = await A.client.from('contest_picks').select('*').eq('entry_id', entry.id).order('added_at');
      picks = r.data || [];
      Object.assign(P, await A.prices(picks.map((p) => p.card_ref)));
    }
  }

  function picker() {
    const main = $('#ct-main');
    if (!entry) {
      main.innerHTML = `<div class="panel ct-card"><h3 style="font-size:1.3rem">You’re in the running</h3><p class="muted" style="margin:6px 0 14px">Start your entry, then pick 10 cards before picks lock.</p><button class="btn primary" id="ct-join">Start my entry</button><p class="form-msg" role="status"></p></div>`;
      $('#ct-join').addEventListener('click', async (e) => {
        e.target.disabled = true;
        const { data, error } = await A.client.from('contest_entries').insert({ contest_id: C.id }).select().single();
        if (error) { e.target.disabled = false; const m = main.querySelector('.form-msg'); m.className = 'form-msg err'; m.textContent = friendly(error); return; }
        entry = data; picker();
      });
      return;
    }
    const n = picks.length;
    main.innerHTML = `
      <div class="ct-pick">
        <div class="panel">
          <div class="panel-head"><h3>My 10 <span class="mono muted" style="font-size:1rem">${n}/10</span></h3>${n === 10 ? '<span class="chip gold">Entry complete</span>' : `<span class="note">${10 - n} to go</span>`}</div>
          <ul class="pf-list" role="list">${n ? picks.map((p) => { const cp = P[p.card_ref] || {}; return `<li class="slim"><div class="t"><b>${esc(cp.title || p.card_ref)}</b><span>${esc(cp.grade || '')}${cp.source === 'sample' ? ' · Sample' : ''}</span></div><div class="num price"><b class="mono">${cp.value != null ? moneyFull(cp.value) : '—'}</b><span class="sub">${cp.last_sale_date ? 'Last sale ' + esc(cp.last_sale_date) : ''}</span></div><div class="acts"><button class="icon-btn" data-drop="${esc(p.card_ref)}" aria-label="Drop ${esc(cp.title || '')}" title="Drop">${window.BPM.icon('x')}</button></div></li>`; }).join('')
            : '<li class="empty"><b>No picks yet.</b><p class="note" style="margin-top:6px">Search for a card on the right, choose its grade and tap Add.</p></li>'}</ul>
          <div style="padding:14px 18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><span class="note">Each pick gets $1,000 in Bullpen Bucks. You can change picks until they lock.</span><button class="btn" id="ct-withdraw" style="min-height:36px;padding:6px 12px">Withdraw entry</button></div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>Find cards</h3><span class="note">Market value $${Number(C.min_value).toLocaleString()}+</span></div>
          <div style="padding:14px 18px"><input class="input" id="ct-q" placeholder="Search player, set or grade" style="width:100%" ${n >= 10 ? 'disabled' : ''}></div>
          <ul class="pick-list inline" id="ct-results"></ul>
        </div>
      </div>
      <p class="form-msg" role="status" id="ct-msg" style="margin-top:12px"></p>${sampleNote()}`;
    const q = $('#ct-q'); let t, seq = 0;
    const have = () => new Set(picks.map((p) => p.card_ref));
    const res = () => $('#ct-results');
    const search = async () => {
      const v = q.value.trim(), my = ++seq;
      if (v.length < 3) { res().innerHTML = '<li class="note" style="padding:10px 18px">Type a player, set or year, for example “Flagg Topps Chrome” or “Charizard 1999”.</li>'; return; }
      res().innerHTML = '<li class="note" style="padding:10px 18px">Searching…</li>';
      const r = await A.cards('search', { q: v });
      if (my !== seq) return;
      if (r.error) { res().innerHTML = `<li class="note" style="padding:10px 18px">${esc(r.error)}</li>`; return; }
      const list = (r.cards || []).slice(0, 12);
      res().innerHTML = list.length ? list.map((c) => `<li><button type="button" data-pickcard="${esc(c.card_id)}"><span>${esc(c.description)}${c.number ? ' #' + esc(c.number) : ''} <span class="muted">${esc(c.category || '')}</span></span><span class="add">Choose grade</span></button></li>`).join('')
        : '<li class="note" style="padding:10px 18px">No cards match. Try fewer words.</li>';
    };
    // One card open at a time: pick a grade, see its price, then add it.
    const showCard = (li, card, grades, price) => {
      const mv = Number(C.min_value), h = have();
      const why = !price || price.value == null ? 'No recent sales for this grade.'
        : price.thin ? 'Too few recent sales for this grade to use in the contest.'
        : price.value < mv ? `Picks must be worth at least $${mv.toLocaleString()}.`
        : h.has(price.card_ref) ? 'Already in your 10.' : picks.length >= 10 ? 'You have 10 picks. Drop one to add another.' : '';
      li.innerHTML = `<div class="ct-sel" style="padding:12px 18px;border-top:1px solid var(--line);display:grid;gap:8px">
        <b>${esc(card.description)}${card.number ? ' #' + esc(card.number) : ''}</b>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <select class="input" data-grade="${esc(card.card_id)}" aria-label="Grade" style="width:auto;min-height:36px">${grades.map((g) => `<option${price && g === price.grade ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>
          <span class="mono"><b>${price && price.value != null ? moneyFull(price.value) : '—'}</b></span>
          <span class="note">${price && price.sales && price.sales.length ? `Avg of last ${price.sales.length} sales · latest ${esc(price.sales[0].date)}` : ''}</span>
        </div>
        ${why ? `<p class="note">${esc(why)}</p>` : `<button class="btn primary" type="button" data-add="${esc(price.card_ref)}" style="justify-self:start;min-height:36px;padding:6px 14px">Add to my 10</button>`}
      </div>`;
      li.dataset.grades = JSON.stringify(grades); li.dataset.card = JSON.stringify(card);
    };
    q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(search, 450); });
    search();
    main.onchange = async (e) => {
      const sel = e.target.closest('[data-grade]'); if (!sel) return;
      const li = sel.closest('li'); sel.disabled = true;
      const r = await A.cards('price', { card_id: sel.dataset.grade, grade: sel.value });
      if (r.error) { sel.disabled = false; $('#ct-msg').className = 'form-msg err'; $('#ct-msg').textContent = r.error; return; }
      showCard(li, JSON.parse(li.dataset.card), JSON.parse(li.dataset.grades), r.price);
    };
    main.onclick = async (e) => {
      const add = e.target.closest('[data-add]'), drop = e.target.closest('[data-drop]'), pc = e.target.closest('[data-pickcard]');
      const m = $('#ct-msg');
      if (pc) {
        const li = pc.closest('li'); pc.disabled = true; pc.querySelector('.add').textContent = 'Loading…';
        const r = await A.cards('card', { card_id: pc.dataset.pickcard });
        if (r.error) { m.className = 'form-msg err'; m.textContent = r.error; pc.disabled = false; pc.querySelector('.add').textContent = 'Choose grade'; return; }
        showCard(li, r.card, r.grades && r.grades.length ? r.grades : [r.grade], r.price);
        return;
      }
      if (add) {
        add.disabled = true;
        const { error } = await A.client.from('contest_picks').insert({ entry_id: entry.id, card_ref: add.dataset.add });
        if (error) { m.className = 'form-msg err'; m.textContent = friendly(error); add.disabled = false; return; }
      } else if (drop) {
        await A.client.from('contest_picks').delete().eq('entry_id', entry.id).eq('card_ref', drop.dataset.drop);
      } else if (e.target.id === 'ct-withdraw') {
        if (!confirm('Withdraw your entry and clear your picks?')) return;
        await A.client.from('contest_entries').delete().eq('id', entry.id);
        entry = null; picks = []; picker(); board(); return;
      } else return;
      await loadMine(); picker(); board();
    };
  }

  // ---------- Leaderboard ----------
  async function board() {
    const el = $('#ct-board');
    if (!C || !A.session) { el.innerHTML = ''; return; }
    const { data, error } = await A.client.rpc('contest_leaderboard', { cid: C.id });
    if (error) { el.innerHTML = `<p class="form-msg err">${esc(error.message)}</p>`; return; }
    if (C.status === 'upcoming' || C.status === 'open') {
      el.innerHTML = `<div class="panel" style="margin-top:20px"><div class="panel-head"><h3>Entered so far</h3><span class="mono muted">${data.length}</span></div>
        <p style="padding:14px 18px" class="muted">${data.length ? data.map((r) => `@${esc(r.username)}${r.is_me ? ' (you)' : ''}`).join(' · ') : 'No entries yet.'}</p>
        <p class="note" style="padding:0 18px 14px">Everyone’s picks are revealed when picks lock.</p></div>`;
      return;
    }
    const mine = data.find((r) => r.is_me);
    el.innerHTML = `
      ${mine ? `<div class="panel ct-card" style="margin-top:20px"><div class="ct-top"><div><span class="lbl">Your rank</span><div class="big mono">#${mine.rank} <span class="muted" style="font-size:1rem">of ${data.length}</span></div></div><div><span class="lbl">Your gain</span><div class="big mono">${pctTxt(Number(mine.pct))}</div></div><div><span class="lbl">Bullpen Bucks</span><div class="big mono">${moneyFull(mine.bucks)}</div></div></div></div>` : ''}
      <div class="panel" style="margin-top:20px">
        <div class="panel-head"><h3>${C.status === 'final' ? 'Final standings' : 'Leaderboard'}</h3><span class="note">${C.status === 'final' ? 'Prices as of the finish' : 'Live, from the latest market values'}</span></div>
        <ol class="lb">${data.length ? data.map((r) => `
          <li class="${r.is_me ? 'me' : ''}"><details><summary>
            <span class="rk mono">${r.rank}</span><span class="who"><b>@${esc(r.username)}</b>${r.rank == 1 ? ' <span class="chip gold" style="font-size:9px;padding:1px 5px">Leader</span>' : ''}</span>
            <span class="mono">${pctTxt(Number(r.pct))}</span><span class="mono muted bucks">${moneyFull(r.bucks)}</span></summary>
            <ul class="lb-picks">${(r.picks || []).map((p) => `<li><span>${esc(p.title)} <span class="muted">${esc(p.grade || '')}</span></span><span class="mono muted">${moneyFull(p.start)} → ${moneyFull(p.now)}</span><span class="mono">${pctTxt(Number(p.pct))}</span></li>`).join('')}</ul>
          </details></li>`).join('') : '<li class="note" style="padding:14px 18px">No complete entries this month.</li>'}</ol>
      </div>`;
  }

  function mainArea() {
    const main = $('#ct-main');
    main.onclick = null;
    if (!A.enabled || !A.client) { main.innerHTML = ''; return; }
    if (!A.session) {
      main.innerHTML = `<div class="panel soon"><h2>Sign in to play</h2><p class="muted" style="margin-bottom:16px">Bullpen 10 is free for every member. Sign in or create a free account to make your picks.</p><a class="btn primary" href="account.html?next=contest.html">Sign in or join free</a></div>`;
      return;
    }
    if (!C) { main.innerHTML = ''; return; }
    if (C.status === 'upcoming') {
      main.innerHTML = `<div class="panel soon"><h2>Entries open ${when(C.opens_at)}</h2><p class="muted">Come back then to make your 10 picks. Picks lock ${when(C.starts_at)}.</p></div>`;
      return;
    }
    if (C.status === 'open') return picker();
    main.innerHTML = '';
  }

  window.BPM_AUTH.onReady(async (auth) => {
    A = auth;
    if (A.client) {
      const { data } = await A.client.from('contests').select('*').order('month');
      const list = data || [];
      C = list.find((c) => c.status !== 'final') || list[list.length - 1] || null;
    }
    status();
    await loadMine();
    mainArea();
    board();
    setInterval(() => document.querySelectorAll('[data-until]').forEach((el) => (el.textContent = countdown(el.dataset.until))), 30000);
    if (location.hash === '#rules') $('#rules').open = true;
  });
})();
