/* The Vault: collections shared by Pro members */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, money, moneyFull } = window.BPM;
  let A;
  const pctTxt = (v) => (v == null ? '—' : `<span class="${v > 0.05 ? 'up' : v < -0.05 ? 'down' : ''}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%</span>`);
  const day = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '');

  async function gallery() {
    const ui = $('#vault-ui');
    ui.innerHTML = '<p class="note">Loading the Vault…</p>';
    const { data, error } = await A.client.rpc('vault_list');
    if (error) { ui.innerHTML = `<p class="form-msg err">${esc(error.message)}</p>`; return; }
    const ph = await A.photoUrls(data.map((c) => c.cover_path));
    ui.innerHTML = `
      <div class="section-head" style="margin-bottom:14px"><p class="muted">${data.length} shared collection${data.length === 1 ? '' : 's'}</p><a class="btn" href="portfolio.html#cols">Share one of yours</a></div>
      <div class="col-grid">${data.length ? data.map((c) => `
        <a class="panel col-tile" href="#c=${c.id}">
          <div class="cover">${c.cover_path && ph[c.cover_path] ? `<img src="${ph[c.cover_path]}" alt="">` : `<span>${esc(c.name.charAt(0))}</span>`}</div>
          <div class="body"><b>${esc(c.name)}</b><span class="note">@${esc(c.username)}${c.is_mine ? ' (you)' : ''} · ${c.item_count} card${c.item_count == 1 ? '' : 's'}${c.total_value && !A.pricesPaused ? ' · ' + money(c.total_value) : ''}</span>
          ${c.description ? `<span class="note clamp2">${esc(c.description)}</span>` : ''}</div>
        </a>`).join('') : '<div class="panel soon" style="grid-column:1/-1"><b>The Vault is empty so far.</b><p class="note" style="margin-top:6px">Be the first: open a collection in your portfolio and switch on “Shared in Vault.”</p></div>'}</div>`;
  }

  async function detail(id) {
    const ui = $('#vault-ui');
    ui.innerHTML = '<p class="note">Loading…</p>';
    const { data: c, error } = await A.client.rpc('vault_collection', { cid: id });
    if (error) { ui.innerHTML = `<p style="margin-bottom:12px"><a href="#">← Back to the Vault</a></p><p class="form-msg err">${esc(error.message)}</p>`; return; }
    if (A.pricesPaused) c.items.forEach((i) => { i.value = null; i.chg_30d = null; i.last_sale = null; });
    const ph = await A.photoUrls(c.items.map((i) => i.photo_path));
    const total = c.items.reduce((s, i) => s + (i.value ? i.value * i.qty : 0), 0);
    ui.innerHTML = `
      <p style="margin-bottom:12px"><a href="#">← Back to the Vault</a></p>
      <div class="section-head" style="margin-bottom:16px;align-items:flex-start">
        <div><h2 style="font-size:var(--text-xl)">${esc(c.name)}</h2>
        <p class="muted" style="margin-top:4px">@${esc(c.username)} · ${c.items.length} card${c.items.length === 1 ? '' : 's'}${total ? ' · ' + moneyFull(total) + ' market value' : ''}</p>
        ${c.description ? `<p style="margin-top:8px;max-width:70ch">${esc(c.description)}</p>` : ''}</div>
        ${c.is_mine ? `<a class="btn" href="portfolio.html#col=${c.id}">Edit collection</a>` : ''}
      </div>
      <div class="vault-grid">${c.items.length ? c.items.map((i) => `
        <div class="panel vcard">
          <div class="cover">${i.photo_path && ph[i.photo_path] ? `<img src="${ph[i.photo_path]}" alt="${esc(i.title)}">` : `<span>${esc((i.player || i.title).charAt(0))}</span>`}</div>
          <div class="body"><b>${esc(i.title)}</b>${i.qty > 1 ? `<span class="note">×${i.qty}</span>` : ''}
            ${i.value != null ? `<div class="vrow"><span class="mono">${moneyFull(i.value)}</span><span class="note">30D ${pctTxt(i.chg_30d)}</span></div>
            ${i.last_sale ? `<span class="note">Last sale ${moneyFull(i.last_sale)}${i.last_sale_venue ? ' · ' + esc(i.last_sale_venue) : ''}${i.last_sale_date ? ' · ' + day(i.last_sale_date) : ''}</span>` : ''}` : '<span class="note">Value not tracked yet</span>'}
          </div>
        </div>`).join('') : '<p class="note">No cards in this collection yet.</p>'}</div>`;
  }

  function route() {
    const m = location.hash.match(/c=(\d+)/);
    m ? detail(Number(m[1])) : gallery();
    window.scrollTo(0, 0);
  }

  window.BPM_AUTH.onReady((auth) => {
    A = auth;
    if (!A.enabled || !A.client) { $('#soon').hidden = false; return; }
    if (!A.session) { $('#need-login').hidden = false; return; }
    if (!A.isPro() && !(A.profile && A.profile.role !== 'member')) { $('#need-pro').hidden = false; return; }
    $('#vault-ui').hidden = false;
    route();
    window.addEventListener('hashchange', route);
  });
})();
