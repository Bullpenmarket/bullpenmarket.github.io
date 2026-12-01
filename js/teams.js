/* Favorite-team picker (shared by News, Today and Account). */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const G = window.BPM_TEAMS || [];
  const NAME = Object.fromEntries(G.flatMap((g) => g.teams.map((t) => [t.key, t.name])));
  const SPORTS = ['NFL', 'NBA', 'MLB', 'NHL', 'Soccer', 'College', 'WNBA', 'Golf'];
  let dlg = null, sel = new Set(), cb = null, sport = 'NFL', q = '';

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'drawer team-dlg';
    dlg.setAttribute('aria-labelledby', 'tp-h');
    dlg.innerHTML = `<div class="tp-head"><div><p class="kicker">Personalize</p><h2 id="tp-h">Pick your teams</h2><p class="muted tp-sub">Your teams' news shows up first on Today and News.</p></div><button class="btn icon-btn" type="button" data-close aria-label="Close">✕</button></div>
      <div class="tp-tools"><div class="seg tp-sports" role="group" aria-label="Sport">${SPORTS.map((s) => `<button type="button" data-sport="${s}" aria-pressed="${s === sport}">${s}</button>`).join('')}</div>
      <label class="sr-only" for="tp-q">Search teams</label><input class="input" id="tp-q" type="search" placeholder="Search any team or club"></div>
      <div class="tp-body" id="tp-body"></div>
      <div class="tp-foot"><span class="muted mono" id="tp-count"></span><p class="note" id="tp-where"></p><button class="btn primary" type="button" id="tp-save">Save my teams</button></div>`;
    document.body.appendChild(dlg);
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) return dlg.close();
      const sb = e.target.closest('[data-sport]'); if (sb) { sport = sb.dataset.sport; q = ''; dlg.querySelector('#tp-q').value = ''; paint(); return; }
      const t = e.target.closest('[data-team]'); if (t) { const k = t.dataset.team; sel.has(k) ? sel.delete(k) : sel.add(k); t.setAttribute('aria-pressed', sel.has(k)); count(); }
    });
    dlg.querySelector('#tp-q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); paint(); });
    dlg.querySelector('#tp-save').addEventListener('click', async () => {
      const b = dlg.querySelector('#tp-save'); b.disabled = true; b.textContent = 'Saving…';
      const A = window.BPM_AUTH; const r = A ? await A.setTeams([...sel]) : (localStorage.setItem('bpm_fav_teams', JSON.stringify([...sel])), { ok: true });
      b.disabled = false; b.textContent = 'Save my teams';
      if (r && r.ok === false) { dlg.querySelector('#tp-where').textContent = 'Could not save: ' + r.error; return; }
      dlg.close(); cb && cb([...sel]);
    });
  }
  function count() { dlg.querySelector('#tp-count').textContent = `${sel.size} selected`; }
  function paint() {
    dlg.querySelectorAll('[data-sport]').forEach((b) => b.setAttribute('aria-pressed', !q && b.dataset.sport === sport));
    const groups = G.filter((g) => q ? true : g.sport === sport).map((g) => ({ ...g, teams: g.teams.filter((t) => !q || t.name.toLowerCase().includes(q)) })).filter((g) => g.teams.length);
    dlg.querySelector('#tp-body').innerHTML = groups.map((g) => `<div class="tp-group"><h3>${esc(g.sport === 'Soccer' ? 'Soccer · ' + g.league : g.league)}</h3><div class="tp-chips">${g.teams.map((t) => `<button type="button" class="tp-chip" data-team="${t.key}" aria-pressed="${sel.has(t.key)}">${esc(t.name)}</button>`).join('')}</div></div>`).join('') || '<p class="muted">No teams match.</p>';
    count();
  }
  async function open(onSave) {
    if (!dlg) build();
    cb = onSave;
    const A = window.BPM_AUTH;
    sel = new Set(A ? await A.getTeams() : []);
    dlg.querySelector('#tp-where').textContent = A && A.user ? 'Saved to your account.' : 'Saved on this device. Sign in to keep your teams on every device.';
    paint(); dlg.showModal();
  }
  async function get() { const A = window.BPM_AUTH; return A ? A.getTeams() : []; }
  function whenReady(f) { const A = window.BPM_AUTH; A && A.enabled ? A.onReady(f) : f(); }
  window.BPM_TEAMPICK = { open, get, whenReady, NAME };
})();
