/* Card Search (members): full Card Hedge catalog through the "cards" edge function */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const usd = (n) => (n == null || isNaN(n) ? '' : '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: n < 100 ? 2 : 0 }));
  let A, page = 1, pages = 0, rows = [], saved = new Set(), last = null;

  async function loadSaved() {
    const { data } = await A.client.from('watch_items').select('card_ref').like('card_ref', 'ch:%');
    saved = new Set((data || []).map((r) => r.card_ref));
  }
  function render() {
    $('#cs-results').innerHTML = rows.map((c, i) => `<li><button type="button" class="panel cs-card" data-i="${i}">
      ${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="cs-noimg">No photo</span>'}
      <span class="cs-meta"><b>${esc(c.player || c.description)}</b><span>${esc(c.set || '')}${c.number ? ' #' + esc(c.number) : ''}</span>${c.variant && c.variant !== 'Base' ? `<span class="chip">${esc(c.variant)}</span>` : ''}
      <span class="cs-sub">${c.rookie ? '<span class="chip gold">RC</span> ' : ''}${c.sales30 != null ? esc(c.sales30) + ' sales in 30 days' : ''}</span></span></button></li>`).join('');
    $('#cs-more').hidden = page >= pages;
  }
  async function run(more) {
    const q = $('#cs-q').value.trim(), cat = $('#cs-cat').value;
    if (q.length < 2) return;
    if (!more) { page = 1; rows = []; render(); }
    $('#cs-status').textContent = 'Searching…';
    const r = await A.cards('search', { q, category: cat || undefined, page });
    if (r.error) { $('#cs-status').textContent = r.error; return; }
    pages = r.pages || 0; rows = rows.concat(r.cards || []);
    $('#cs-status').textContent = rows.length ? `${(r.count || rows.length).toLocaleString('en-US')} cards match. Tap one for sales, graph and Add to my vault.` : 'No cards match. Try fewer words, or the player and year.';
    render();
    const u = new URL(location.href); u.searchParams.set('q', q); cat ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat'); history.replaceState(null, '', u);
  }
  window.BPM_AUTH.onReady(async (auth) => {
    A = auth;
    if (!A.enabled || !A.client || !A.session) { $('#need-login').hidden = false; return; }
    $('#cs-ui').hidden = false;
    loadSaved();
    A.cards('categories').then((r) => {
      const groups = {}; (r.categories || []).forEach((c) => (groups[c.group] = groups[c.group] || []).push(c.name));
      $('#cs-cat').innerHTML = '<option value="">All categories</option>' + Object.entries(groups).map(([g, l]) => `<optgroup label="${esc(g)}">${l.map((n) => `<option>${esc(n)}</option>`).join('')}</optgroup>`).join('');
      const pc = new URLSearchParams(location.search).get('cat'); if (pc) $('#cs-cat').value = pc;
    });
    $('#cs-form').addEventListener('submit', (e) => { e.preventDefault(); run(false); });
    $('#cs-more').addEventListener('click', () => { page++; run(true); });
    $('#cs-results').addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]'); if (!b) return;
      const c = rows[Number(b.dataset.i)];
      const link = Number(new URLSearchParams(location.search).get('link')) || null;
      window.BPM_CARDVIEW.open({ card_id: c.card_id, card: c, saved, linkItem: link });
    });
    document.addEventListener('bpm:item-saved', loadSaved);
    const q = new URLSearchParams(location.search).get('q');
    if (q) { $('#cs-q').value = q; run(false); }
    if (new URLSearchParams(location.search).get('link')) $('#cs-status').insertAdjacentHTML('beforebegin', '<p class="note"><b>Linking a vault card.</b> Pick the exact card and grade, then tap “Link this card to your vault item.”</p>');
  });
})();
