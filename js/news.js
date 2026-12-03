/* Player & Team News: in-depth stories with league filters and My Teams */
document.addEventListener('DOMContentLoaded', () => {
  const { esc, icon, ext, cardId } = window.BPM;
  const N = window.BPM_NEWS, TP = window.BPM_TEAMPICK;
  const $ = (s) => document.querySelector(s);
  const enc = encodeURIComponent;
  const LEAGUES = ['All', 'My Teams', 'NFL', 'NBA', 'MLB', 'NHL', 'Soccer', 'Golf', 'WNBA', 'College', 'Market'];
  const state = { league: 'All', mine: [] };
  const fmt = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); };
  $('#news-updated').textContent = `${fmt(N.updated)} · ${N.window}`;
  $('#news-leagues').innerHTML = LEAGUES.map((l) => `<button type="button" data-l="${l}" aria-pressed="${l === 'All'}">${l === 'My Teams' ? '★ My Teams' : l}</button>`).join('');
  $('#news-leagues').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.league = b.dataset.l; render(); });
  if (location.hash === '#mine') state.league = 'My Teams';

  function story(n) {
    const mine = n.teams.some((t) => state.mine.includes(t));
    return `<article class="panel story" id="${n.id}">
      <div class="drop-tags"><span class="chip gold">${esc(n.league)}</span>${mine ? '<span class="chip outline-gold">★ Your team</span>' : ''}</div>
      <h3>${esc(n.headline)}</h3>
      <p class="news-dek">${esc(n.dek)}</p>
      <details class="news-more"${mine ? ' open' : ''}><summary>Read the full story</summary>
        ${n.body.map((p) => `<p>${esc(p)}</p>`).join('')}
      </details>
      <div class="card-angle"><div class="dd-title">${icon('bolt')} The card angle</div><p>${esc(n.cardAngle)}</p></div>
      ${(n.players || []).length ? `<div class="news-watch" data-ch-wrap hidden><span class="muted">Top cards:</span>${n.players.map((x) => `<button type="button" class="chip" data-player="${esc(x)}" data-ch-only hidden>${esc(x)}</button>`).join('')}</div>` : ''}
      ${n.watch.length ? `<div class="news-watch"><span class="muted">Cards to watch:</span>${n.watch.map((w) => `<a class="chip" href="https://www.ebay.com/sch/i.html?_nkw=${enc(w.q)}&LH_Sold=1&LH_Complete=1" ${ext} data-ch="${cardId(w.q)}" data-label="${esc(w.card)}">${esc(w.card)}</a>`).join('')}</div>` : ''}
      <div class="news-foot"><div class="news-teams">${n.teams.slice(0, 8).map((t) => `<span class="team-tag${state.mine.includes(t) ? ' on' : ''}">${esc(TP.NAME[t] || t)}</span>`).join('')}</div>
      <p class="drop-src">Sources: ${n.sources.map((s) => `<a href="${esc(s.url)}" ${ext}>${esc(s.name)}</a>`).join(' · ')}</p></div>
    </article>`;
  }
  function render() {
    document.querySelectorAll('#news-leagues button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === state.league));
    const mineSet = new Set(state.mine);
    let list = N.items.slice();
    if (state.league === 'My Teams') list = list.filter((n) => n.teams.some((t) => mineSet.has(t)));
    else if (state.league !== 'All') list = list.filter((n) => n.league === state.league);
    list.sort((a, b) => (b.teams.some((t) => mineSet.has(t)) - a.teams.some((t) => mineSet.has(t))));
    $('#news-count').textContent = `${list.length} ${list.length === 1 ? 'story' : 'stories'}`;
    $('#news-list').innerHTML = list.map(story).join('') || (state.league === 'My Teams'
      ? `<div class="panel empty-panel"><h3>${state.mine.length ? 'No stories on your teams today' : 'You haven’t picked any teams yet'}</h3><p class="muted">${state.mine.length ? 'Nothing from last night involved your teams. Check All for the full rundown.' : 'Pick your teams and their news will show up here first.'}</p><button class="btn primary" type="button" data-pick>Pick your teams</button></div>`
      : '<p class="note">No stories in this league today.</p>');
    const names = state.mine.map((k) => TP.NAME[k]).filter(Boolean);
    $('#my-teams').innerHTML = names.length ? `${names.slice(0, 12).map((n) => `<span class="team-tag on">${esc(n)}</span>`).join('')}${names.length > 12 ? `<span class="muted">+${names.length - 12} more</span>` : ''}` : '<span class="muted">No teams picked yet. Soccer clubs from England, Spain, Italy, Germany, France and more are included.</span>';
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-pick]')) TP.open((keys) => { state.mine = keys; if (keys.length) state.league = 'My Teams'; render(); }); });
  render();
  const jump = () => { const id = location.hash.slice(1); const el = id && id !== 'mine' && document.getElementById(id); if (el) { el.querySelector('details') && (el.querySelector('details').open = true); el.scrollIntoView(); } };
  jump();
  TP.whenReady(async () => { state.mine = await TP.get(); render(); jump(); });
});
