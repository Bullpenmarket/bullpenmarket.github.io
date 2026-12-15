/* Product Drops: recent and upcoming releases with chase cards, checklists and odds */
document.addEventListener('DOMContentLoaded', () => {
  const { esc, icon, ext } = window.BPM;
  const D = window.BPM_DROPS;
  const $ = (s) => document.querySelector(s);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const day = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmt = (iso) => day(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const daysTo = (iso) => Math.round((day(iso) - today) / 864e5);
  const isOut = (p) => daysTo(p.date) <= 0;
  const enc = encodeURIComponent;
  const state = { group: 'All', status: 'all', q: '' };
  const GROUPS = ['All', 'Topps', 'Panini', 'Upper Deck', 'TCG', 'Soccer'];

  $('#drops-updated').textContent = `Research updated ${fmt(D.updated)}`;

  // Upcoming calendar strip
  const upcoming = D.products.filter((p) => !isOut(p)).sort((a, b) => day(a.date) - day(b.date));
  $('#drop-cal').innerHTML = upcoming.map((p) => {
    const n = daysTo(p.date);
    return `<a class="cal-item" href="#${p.id}"><span class="cal-date mono">${esc(day(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}</span><span class="cal-name">${esc(p.name)}</span><span class="muted cal-sub">${esc(p.company)} · ${n === 1 ? 'tomorrow' : `in ${n} days`}</span></a>`;
  }).join('') || '<p class="note">No upcoming drops in this edition.</p>';

  // Filters
  $('#drop-groups').innerHTML = GROUPS.map((g) => `<button type="button" data-g="${g}" aria-pressed="${g === 'All'}">${g}</button>`).join('');
  $('#drop-groups').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.group = b.dataset.g; sync(); });
  $('#drop-status').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; state.status = b.dataset.s; sync(); });
  $('#drop-q').addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });

  function sync() {
    document.querySelectorAll('#drop-groups button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.g === state.group));
    document.querySelectorAll('#drop-status button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === state.status));
    render();
  }

  const sup = (p, i) => (p.sources && p.sources[i]) ? `<a class="src-ref" href="${esc(p.sources[i].url)}" ${ext} title="${esc(p.sources[i].name)}">${i + 1}</a>` : '';

  function card(p) {
    const n = daysTo(p.date);
    const status = n > 0 ? `<span class="chip outline-gold">Drops in ${n} day${n === 1 ? '' : 's'}</span>` : `<span class="chip">Out now</span>`;
    const chase = (p.chase || []).map((c) => (typeof c === 'string' ? { card: c, detail: '' } : c)).map((c) => `<li><div class="ch-main"><b>${esc(c.card)}</b><span class="muted">${esc(c.detail)}${sup(p, c.s)}</span></div></li>`).join('');
    const formats = p.formats.length ? `<table class="drop-table"><thead><tr><th scope="col">Format</th><th scope="col">Price</th><th scope="col">What's inside</th></tr></thead><tbody>${p.formats.map((f) => `<tr><td><b>${esc(f.name)}</b></td><td class="mono">${esc(f.price || 'n.a.')}</td><td>${esc(f.contents || 'n.a.')}${sup(p, f.s)}</td></tr>`).join('')}</tbody></table>` : '<p class="note">Formats not announced yet.</p>';
    const odds = p.odds.length ? `<ul class="odds-list" role="list">${p.odds.map((o) => `<li><span>${esc(o.item)}</span><span class="mono">${esc(o.odds)}${sup(p, o.s)}</span></li>`).join('')}</ul>` : '<p class="note">Pack odds have not been published yet.</p>';
    return `<article class="panel drop" id="${p.id}">
      <header class="drop-head">
        <div class="drop-tags"><span class="chip gold">${esc(p.company)}</span><span class="chip">${esc(p.category)}</span>${status}</div>
        <h3>${esc(p.name)}</h3>
        <p class="drop-date mono">${fmt(p.date)} <span class="muted">· ${esc(p.dateNote)}</span></p>
      </header>
      <p class="drop-sum">${esc(p.summary)}</p>
      <div class="drop-block"><h4>Chase cards</h4><ul class="chase-list" role="list">${chase}</ul><p class="note ch-note">Single-card prices are on <a href="board.html">The Board</a>. Product Drops covers sealed product only.</p></div>
      ${p.names.length ? `<div class="drop-block"><h4>${p.group === 'TCG' ? 'Featured' : 'Key rookies'}</h4><div class="name-chips">${p.names.map((x) => `<span class="chip">${esc(x.replace(/\s*\(.*\)/, ''))}</span>`).join('')}</div></div>` : ''}
      <details class="drop-more"><summary>Box formats and pack odds</summary>
        <div class="drop-block"><h4>Formats</h4>${formats}</div>
        <div class="drop-block"><h4>Key odds</h4>${odds}</div>
      </details>
      <div class="drop-actions">${p.checklist ? `<a class="btn primary" href="${esc(p.checklist)}" ${ext}>${p.checklistSrc === 'Beckett' ? 'Beckett checklist' : 'Full checklist'} ${icon('out')}</a>` : `<span class="note drop-nocl">Checklist not posted yet</span>`}${p.altChecklist && p.altChecklist !== p.oddsUrl ? `<a class="btn" href="${esc(p.altChecklist)}" ${ext}>More checklist details ${icon('out')}</a>` : ''}${p.oddsUrl && p.oddsUrl !== p.checklist ? `<a class="btn" href="${esc(p.oddsUrl)}" ${ext}>Pack odds ${icon('out')}</a>` : ''}<a class="btn" href="https://www.ebay.com/sch/i.html?_nkw=${enc(p.name + ' box sealed')}&LH_BIN=1" ${ext}>Sealed prices ${icon('out')}</a></div>
      <p class="drop-src">Sources: ${p.sources.map((s, i) => `<a href="${esc(s.url)}" ${ext}>${i + 1}. ${esc(s.name)}</a>`).join(' ')}</p>
    </article>`;
  }

  function render() {
    const list = D.products.filter((p) => (state.group === 'All' || p.group === state.group || (state.group === 'Soccer' && p.category === 'Soccer'))
      && (state.status === 'all' || (state.status === 'out' ? isOut(p) : !isOut(p)))
      && (!state.q || [p.name, p.company, p.category, ...p.names, ...p.chase.map((c) => c.card)].join(' ').toLowerCase().includes(state.q)))
      .sort((a, b) => (isOut(a) - isOut(b)) || (isOut(a) ? day(b.date) - day(a.date) : day(a.date) - day(b.date)));
    $('#drop-count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    $('#drops').innerHTML = list.map(card).join('') || '<p class="note">No products match those filters.</p>';
  }
  render();
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
});
