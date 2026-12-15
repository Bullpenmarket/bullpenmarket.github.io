/* Card Search (members): full Card Hedge catalog through the "cards" edge function */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const usd = (n) => (n == null || isNaN(n) ? '' : '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: n < 100 ? 2 : 0 }));
  let A, page = 1, pages = 0, cursor = null, rows = [], saved = new Set();
  const n = (v) => Number(v).toLocaleString('en-US');

  async function loadSaved() {
    const { data } = await A.client.from('watch_items').select('card_ref').like('card_ref', 'ch:%');
    saved = new Set((data || []).map((r) => r.card_ref));
  }
  function render() {
    $('#cs-results').innerHTML = rows.map((c, i) => `<li><button type="button" class="panel cs-card" data-i="${i}">
      ${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="cs-noimg">No photo</span>'}
      <span class="cs-meta"><b>${esc(c.player || c.description)}</b><span>${esc(c.set || '')}${c.number ? ' #' + esc(c.number) : ''}</span>${c.variant && c.variant !== 'Base' ? `<span class="chip">${esc(c.variant)}</span>` : ''}
      ${c.rookie ? '<span class="chip gold">RC</span>' : ''}
      <span class="cs-stats">${c.sales7 != null ? `<span><b>${n(c.sales7)}</b> sales 7d</span>` : ''}${c.sales30 != null ? `<span><b>${n(c.sales30)}</b> sales 30d</span>` : ''}</span></span></button></li>`).join('');
    $('#cs-more').hidden = $('#cs-sort').value ? !cursor : page >= pages;
  }
  async function run(more) {
    const q = $('#cs-q').value.trim(), cat = $('#cs-cat').value, sort = $('#cs-sort').value, rookie = $('#cs-rc').checked;
    if (q.length < 2) return;
    if (!more) { page = 1; cursor = null; rows = []; render(); }
    $('#cs-status').textContent = 'Searching…';
    const base = { q, category: cat || undefined, rookie: rookie || undefined };
    let r;
    if (!sort) {
      r = await A.cards('search', { ...base, page });
      if (r.error) { $('#cs-status').textContent = r.error; return; }
      pages = r.pages || 0; rows = rows.concat(r.cards || []);
      $('#cs-status').textContent = rows.length ? `${n(r.count || rows.length)} cards match. Tap one for sales, graph and Add to my vault.` : 'No cards match. Try fewer words, or the player and year.';
    } else {
      // Sorted results page by cursor. With "Rookie cards only", keep reading a little if a page had few rookies.
      let got = 0;
      for (let i = 0; i < 3; i++) {
        r = await A.cards('search', { ...base, sort, cursor: (more || i) ? cursor || undefined : undefined });
        if (r.error) { $('#cs-status').textContent = r.error; return; }
        cursor = r.cursor || null; rows = rows.concat(r.cards || []); got += (r.cards || []).length;
        if (!rookie || got >= 12 || !cursor) break;
      }
      $('#cs-status').textContent = rows.length ? `Showing ${n(rows.length)} cards. Tap one for sales, graph and Add to my vault.` : 'No cards match. Try fewer words, or the player and year.';
    }
    render();
    const u = new URL(location.href); u.searchParams.set('q', q);
    cat ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat');
    sort ? u.searchParams.set('sort', sort) : u.searchParams.delete('sort');
    rookie ? u.searchParams.set('rc', '1') : u.searchParams.delete('rc');
    history.replaceState(null, '', u);
  }
  window.BPM_AUTH.onReady(async (auth) => {
    A = auth;
    if (!A.enabled || !A.client || !A.session) { const sq = new URLSearchParams(location.search).get('q'); if (sq && !(window.BPM_CERT && window.BPM_CERT.looks(sq))) $('#need-login a').href = 'account.html?next=' + encodeURIComponent('search.html?q=' + encodeURIComponent(sq.slice(0, 120))); $('#need-login').hidden = false; return; }
    $('#cs-ui').hidden = false;
    loadSaved();
    A.cards('categories').then((r) => {
      const groups = {}; (r.categories || []).forEach((c) => (groups[c.group] = groups[c.group] || []).push(c.name));
      $('#cs-cat').innerHTML = '<option value="">All categories</option>' + Object.entries(groups).map(([g, l]) => `<optgroup label="${esc(g)}">${l.map((n) => `<option>${esc(n)}</option>`).join('')}</optgroup>`).join('');
      const pc = new URLSearchParams(location.search).get('cat'); if (pc) $('#cs-cat').value = pc;
    });
    $('#cs-form').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#cs-q').value; if (window.BPM_CERT && window.BPM_CERT.looks(v)) { window.BPM_CERT.fill(v); return; } run(false); });
    $('#cs-more').addEventListener('click', () => { page++; run(true); });
    const rerun = () => { if ($('#cs-q').value.trim().length >= 2) run(false); };
    $('#cs-sort').addEventListener('change', rerun);
    $('#cs-rc').addEventListener('change', rerun);
    const setView = (v) => {
      $('#cs-results').classList.toggle('list', v === 'list');
      $('#cs-view').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
      try { localStorage.setItem('bpm_cs_view', v); } catch (e) {}
    };
    let v0 = 'grid'; try { v0 = localStorage.getItem('bpm_cs_view') || 'grid'; } catch (e) {}
    setView(v0);
    $('#cs-view').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) setView(b.dataset.v); });
    const P = new URLSearchParams(location.search);
    if (P.get('sort') && $('#cs-sort').querySelector(`option[value="${CSS.escape(P.get('sort'))}"]`)) $('#cs-sort').value = P.get('sort');
    if (P.get('rc') === '1') $('#cs-rc').checked = true;
    $('#cs-results').addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]'); if (!b) return;
      const c = rows[Number(b.dataset.i)];
      const link = Number(new URLSearchParams(location.search).get('link')) || null;
      window.BPM_CARDVIEW.open({ card_id: c.card_id, card: c, saved, linkItem: link });
    });
    document.addEventListener('bpm:item-saved', loadSaved);
    const q = new URLSearchParams(location.search).get('q');
    if (q && !(window.BPM_CERT && window.BPM_CERT.looks(q))) { $('#cs-q').value = q; run(false); }
    if (new URLSearchParams(location.search).get('link')) $('#cs-status').insertAdjacentHTML('beforebegin', '<p class="note"><b>Linking a vault card.</b> Pick the exact card and grade, then tap “Link this card to your vault item.”</p>');
  });
})();
