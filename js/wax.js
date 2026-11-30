/* Sealed Wax: release price vs. market, plus every box price we track */
document.addEventListener('DOMContentLoaded', () => {
  const { esc, icon, ext } = window.BPM;
  const X = window.BPM_WAX, D = window.BPM_DROPS;
  const $ = (s) => document.querySelector(s);
  const enc = encodeURIComponent;
  const usd = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const day = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const short = (iso) => day(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  $('#wax-updated').textContent = `Prices updated ${day(X.updated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  const rows = X.watch.map((w) => ({ ...w, chg: (w.now - w.base) / w.base })).sort((a, b) => b.chg - a.chg);
  $('#wax-watch').innerHTML = rows.map((w) => {
    const up = w.chg >= 0;
    return `<li class="wax-row"><div class="wax-name"><b>${esc(w.product)}</b><span class="muted">${esc(w.baseLabel)} ${usd(w.base)} → ${esc(w.nowLabel)} ${usd(w.now)} · ${short(w.asOf)} · <a href="${esc(w.src.url)}" ${ext}>${esc(w.src.name)}</a></span></div>
      <span class="pill ${up ? 'up' : 'down'} mono">${up ? '▲ +' : '▼ '}${(w.chg * 100).toFixed(1)}%</span>
      <div class="wax-links"><a href="https://www.ebay.com/sch/i.html?_nkw=${enc(w.product + ' sealed')}&LH_Sold=1&LH_Complete=1" ${ext}>Sold</a>${w.drop ? `<a href="drops.html#${w.drop}">Guide</a>` : ''}</div></li>`;
  }).join('');
  const typeOf = (p) => /msrp/i.test(p) ? 'MSRP' : /presale|presell|pre-order|preorder/i.test(p) ? 'Pre-order' : /ebay ask|lowest/i.test(p) ? 'eBay ask' : /market|avg/i.test(p) ? 'Market' : 'Listed';
  const all = D.products.flatMap((p) => p.formats.filter((f) => f.price && /\d/.test(f.price)).map((f) => ({ p, f }))).sort((a, b) => day(b.p.date) - day(a.p.date));
  const cats = ['All', ...new Set(D.products.map((p) => p.category))];
  let cat = 'All';
  $('#wax-cats').innerHTML = cats.map((c) => `<button type="button" data-c="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)}</button>`).join('');
  $('#wax-cats').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; paint(); });
  function paint() {
    document.querySelectorAll('#wax-cats button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === cat));
    const list = all.filter(({ p }) => cat === 'All' || p.category === cat);
    $('#wax-table').innerHTML = list.map(({ p, f }) => `<tr><td><a href="drops.html#${p.id}"><b>${esc(p.name)}</b></a><span class="muted wax-co">${esc(p.company)} · ${esc(p.category)}</span></td><td>${esc(f.name)}</td><td class="mono">${short(p.date)}</td><td class="mono">${esc(f.price.replace(/\s*\(.*\)\s*/, ' ').trim())}</td><td><span class="chip">${typeOf(f.price)}</span></td><td class="wax-links"><a href="https://www.ebay.com/sch/i.html?_nkw=${enc(p.name + ' ' + f.name + ' sealed')}&LH_Sold=1&LH_Complete=1" ${ext}>Sold</a><a href="https://www.ebay.com/sch/i.html?_nkw=${enc(p.name + ' ' + f.name + ' sealed')}&LH_BIN=1&_sop=15" ${ext}>Buy now</a></td></tr>`).join('');
    $('#wax-count').textContent = `${list.length} box formats`;
  }
  paint();
});
