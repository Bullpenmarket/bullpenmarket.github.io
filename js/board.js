/* The Board */
document.addEventListener('DOMContentLoaded', () => {
  const { eraTag, eraName, CARDS, esc, money, dir, pct, pill, chg, signal, spark } = window.BPM;
  const B = window.BPM;
  const $ = (s) => document.querySelector(s);
  const st = { q: '', era: 'all', sport: 'all', win: 'sig', sort: 'win', desc: true };
  const sports = [...new Set(CARDS.map((c) => c.sport))];
  $('#sport').insertAdjacentHTML('beforeend', sports.map((s) => `<option value="${s}">${s}</option>`).join(''));
  const mv = (c) => (st.win === 'sig' ? signal(c) : c.change[st.win]);
  const winLabel = () => ({ sig: 'This week', d1: '1D', d7: '7D', d30: '30D', d90: '90D' }[st.win]);

  function summary() {
    const avg = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
    const nn = (a) => a.filter((v) => v != null);
    const ups = CARDS.filter((c) => signal(c) > 0.05).length, downs = CARDS.filter((c) => signal(c) < -0.05).length;
    const IX = window.BPM_CARDS.indexes || [];
    const ix = document.getElementById('cat-idx');
    if (ix) ix.innerHTML = IX.map((i) => `<div class="idx"><div class="idx-name">${esc(i.label)}</div><div class="idx-val ${dir(i.d7)}">${pct(i.d7)}</div><div class="idx-sub">7 days · 30D ${pct(i.d30)}</div></div>`).join('');
    const G = [['sports', 'Sports'], ['tcg', 'TCG'], ['nonsport', 'Non-sport']];
    const grp = (k) => { const a = CARDS.filter((c) => c.era === k); return { up: a.filter((c) => signal(c) > 0.05).length, down: a.filter((c) => signal(c) < -0.05).length, top: a.filter((c) => signal(c) != null).sort((x, y) => signal(y) - signal(x))[0] }; };
    $('#board-summary').innerHTML = G.map(([k, l]) => { const g = grp(k); return `<div><div class="lbl">${l} · biggest riser</div><div class="v ${g.top ? dir(signal(g.top)) : ''}">${g.top ? pct(signal(g.top)) : '—'}</div><div class="sub" style="font-size:var(--text-xs)">${g.top ? esc(g.top.player) : ''}</div></div>`; }).join('') +
      `<div><div class="lbl">Risers / Fallers</div><div class="v"><span class="up">${ups}</span> <span class="muted">/</span> <span class="down">${downs}</span></div></div>`;
  }
  function list() {
    const q = st.q.toLowerCase();
    let r = CARDS.filter((c) => (st.era === 'all' || c.era === st.era) && (st.sport === 'all' || c.sport === st.sport) && (!q || `${c.player} ${c.title} ${c.team} ${c.grade} ${c.sport}`.toLowerCase().includes(q)));
    const key = { player: (c) => c.player, sport: (c) => c.sport, d30: (c) => c.change.d30, d90: (c) => c.change.d90, win: mv }[st.sort];
    r.sort((a, b) => { const x = key(a), y = key(b); if (x == null || y == null) return x == null && y == null ? 0 : x == null ? 1 : -1; const o = typeof x === 'string' ? x.localeCompare(y) : x - y; return st.desc ? -o : o; });
    return r;
  }
  function render() {
    const r = list();
    $('#board-empty').hidden = r.length > 0;
    document.querySelector('[data-sort="win"]').textContent = winLabel() + (st.sort === 'win' ? (st.desc ? ' ▼' : ' ▲') : '');
    $('#board-body').innerHTML = r.map((c) => `<tr data-card="${c.id}" tabindex="0" aria-label="${esc(c.player)} ${esc(c.title)} details">
      <td><div class="bp-id"><div><b>${esc(c.player)}</b><span class="sub">${c.kind === 'card' ? esc(c.title) + ' · ' + esc(c.grade) : esc(c.sport) + ' player index'}</span></div></div></td>
      <td><span class="chip">${c.era === 'tcg' ? 'TCG' : c.era === 'nonsport' ? 'Non-sport' : 'Sports'}</span></td>
      <td class="muted">${esc(c.sport)}</td>
      <td class="r">${chg(c.change.d30)}</td><td class="r">${c.kind === 'card' ? '<span class="muted">' + (c.sales7 != null ? c.sales7 + ' sales' : '—') + '</span>' : chg(c.change.d90)}</td>
      <td class="r">${pill(mv(c))}</td></tr>`).join('');
    $('#board-cards').innerHTML = r.map((c) => `<li><button class="panel bcard" data-card="${c.id}"><span><b>${esc(c.player)}</b><br><span class="sub">${eraTag(c)} · ${c.kind === 'card' ? esc(c.title) + ' · ' + esc(c.grade) : esc(c.sport)}</span></span><span class="r">${pill(mv(c))}</span></button></li>`).join('');
  }
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.sort;
    if (st.sort === k) st.desc = !st.desc; else { st.sort = k; st.desc = !(k === 'player' || k === 'sport'); }
    document.querySelectorAll('[data-sort]').forEach((x) => x.dataset.active = x.dataset.sort === k);
    render();
  }));
  $('#q').addEventListener('input', (e) => { st.q = e.target.value; render(); });
  $('#sport').addEventListener('change', (e) => { st.sport = e.target.value; render(); });
  $('#win').addEventListener('change', (e) => { st.win = e.target.value; render(); });
  $('#era').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.era = b.dataset.v; $('#era').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); });
  $('#reset').addEventListener('click', () => { st.q = ''; st.era = 'all'; st.sport = 'all'; $('#q').value = ''; $('#sport').value = 'all'; $('#era').querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', i === 0)); render(); });
  document.addEventListener('keydown', (e) => { const t = e.target.closest && e.target.closest('tr[data-card]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); window.BPM.openCard(t.dataset.card); } });
  const bk = document.getElementById('board-kicker'); if (bk && window.BPM_CARDS.asOfLabel) bk.textContent = 'Updated Mondays · week of ' + window.BPM_CARDS.asOfLabel;
  summary(); render();
});
