/* Bullpen 10: monthly pick-10 contest (play money) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, moneyFull, countdown } = window.BPM;
  let A, C = null, entry = null, picks = [], P = {};
  const pctTxt = (v) => (v == null ? '—' : `<span class="${v > 0.005 ? 'up' : v < -0.005 ? 'down' : ''}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(2)}%</span>`);
  const when = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET';
  const friendly = (e) => (/row-level security|violates/i.test(e.message) ? 'Entries are closed for this contest right now. Refresh the page for the latest status.' : e.message);
  const LABEL = { upcoming: 'Coming up', open: 'Entries open', live: 'Live', final: 'Final' };
  const sampleNote = () => (Object.values(P).some((p) => p.source === 'sample') ? '<p class="note" style="margin-top:8px">Prices marked Sample are preview numbers, not real sales, until live Card Ladder values are loaded.</p>' : '');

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
          <ul class="pf-list" role="list">${n ? picks.map((p) => { const cp = P[p.card_ref] || {}; return `<li class="slim"><div class="t"><b>${esc(cp.title || p.card_ref)}</b><span>${esc(cp.grade || '')}${cp.source === 'sample' ? ' · Sample' : ''}</span></div><div class="num price"><b class="mono">${cp.value != null ? moneyFull(cp.value) : '—'}</b><span class="sub">30D ${pctTxt(cp.chg_30d)}</span></div><div class="acts"><button class="icon-btn" data-drop="${esc(p.card_ref)}" aria-label="Drop ${esc(cp.title || '')}" title="Drop">${window.BPM.icon('x')}</button></div></li>`; }).join('')
            : '<li class="empty"><b>No picks yet.</b><p class="note" style="margin-top:6px">Search for cards on the right and tap Add.</p></li>'}</ul>
          <div style="padding:14px 18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><span class="note">Each pick gets $1,000 in Bullpen Bucks. You can change picks until they lock.</span><button class="btn" id="ct-withdraw" style="min-height:36px;padding:6px 12px">Withdraw entry</button></div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>Find cards</h3><span class="note">Worth $${Number(C.min_value).toLocaleString()}+ on Card Ladder</span></div>
          <div style="padding:14px 18px"><input class="input" id="ct-q" placeholder="Search player, set or grade" style="width:100%" ${n >= 10 ? 'disabled' : ''}></div>
          <ul class="pick-list inline" id="ct-results"></ul>
        </div>
      </div>
      <p class="form-msg" role="status" id="ct-msg" style="margin-top:12px"></p>${sampleNote()}`;
    const q = $('#ct-q'); let t;
    const search = async () => {
      if (A.pricesPaused) { q.disabled = true; $('#ct-results').innerHTML = '<li class="note" style="padding:10px 18px">Card prices are paused while we set up an accurate price source, so picks and scoring for the Bullpen 10 are on hold. Nothing you entered is lost.</li>'; return; }
      const rows = await A.searchCards(q.value, Number(C.min_value));
      const have = new Set(picks.map((p) => p.card_ref));
      $('#ct-results').innerHTML = rows.length ? rows.map((r) => `<li><button type="button" data-add="${esc(r.card_ref)}" ${have.has(r.card_ref) || n >= 10 ? 'disabled' : ''}><span>${esc(r.title)} <span class="muted">${esc(r.grade || '')}</span></span><span class="mono">${moneyFull(r.value)} ${pctTxt(r.chg_30d)}</span><span class="add">${have.has(r.card_ref) ? 'Picked' : 'Add'}</span></button></li>`).join('')
        : '<li class="note" style="padding:10px 18px">No tracked cards match.</li>';
    };
    q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(search, 250); });
    search();
    main.onclick = async (e) => {
      const add = e.target.closest('[data-add]'), drop = e.target.closest('[data-drop]');
      const m = $('#ct-msg');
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
        <div class="panel-head"><h3>${C.status === 'final' ? 'Final standings' : 'Leaderboard'}</h3><span class="note">${C.status === 'final' ? 'Prices as of the finish' : 'Live, from the latest Card Ladder values'}</span></div>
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
