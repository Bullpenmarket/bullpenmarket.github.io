/* Live Auctions */
document.addEventListener('DOMContentLoaded', () => {
  const { esc, icon, countdown, ext, byId } = window.BPM;
  const A = window.BPM_AUCTIONS;
  const $ = (s) => document.querySelector(s);
  const ev = () => { $('#events').innerHTML = A.events.slice().sort((a, b) => new Date(a.ends) - new Date(b.ends)).map((a) => {
    const ms = new Date(a.ends) - Date.now();
    return `<a class="panel auction ${ms < 3 * 864e5 ? 'urgent' : ''}" href="${a.url}" ${ext}><span class="go">${icon('out')}</span><span class="house">${esc(a.house)}</span><span class="name">${esc(a.name)}</span><span class="muted" style="font-size:var(--text-sm)">${esc(a.type)} · ends ${esc(a.endsLabel)}</span><span class="countdown"><small>Closes in</small>${countdown(a.ends)}</span></a>`;
  }).join(''); };
  ev(); setInterval(ev, 60000);
  $('#lots').innerHTML = A.lots.map((l) => `<li class="lot"><span><b>${esc(l.title)}</b><span class="sub">${esc(l.grade)} · Lot ${esc(l.lot)} · ${esc(l.house)}${l.card && byId[l.card] ? ` · <button class="linklike" data-card="${l.card}" style="color:var(--gold);text-decoration:underline;font-size:inherit">Compare to our board card</button>` : ''}</span></span><span class="muted mono lot-ends" style="font-size:12px">${esc(l.ends)}</span><a class="btn" href="${l.url}" ${ext}>View ${icon('out')}</a></li>`).join('');
  $('#recurring').innerHTML = A.recurring.map((r) => `<li><span class="house">${esc(r.house)}</span><span><b>${esc(r.name)}</b><span class="sub muted" style="display:block;font-size:var(--text-xs)">${esc(r.schedule)}</span></span><a class="btn" href="${r.url}" ${ext}>Open ${icon('out')}</a></li>`).join('');
  function build(q) {
    const e = encodeURIComponent(q.trim());
    const noGrade = encodeURIComponent(q.replace(/\b(PSA|BGS|SGC|CGC)\s*\d+(\.\d)?\b/gi, '').trim());
    const L = [
      ['eBay live auctions', `https://www.ebay.com/sch/i.html?_nkw=${e}&LH_Auction=1&_sop=1`],
      ['eBay sold comps', `https://www.ebay.com/sch/i.html?_nkw=${e}&LH_Sold=1&LH_Complete=1`],
      ['Goldin', `https://goldin.co/buy?search=${noGrade}`],
      ['Fanatics Collect', `https://www.fanaticscollect.com/weekly-auction?q=${noGrade}&type=WEEKLY`],
      ['Heritage', `https://sports.ha.com/c/search-results.zx?N=0&Ntt=${noGrade}`],
      ['Pristine', 'https://www.pristineauction.com/auction/category/trading-cards'],
      ['Card Ladder', 'https://app.cardladder.com/'],
    ];
    $('#finder-links').innerHTML = q.trim() ? L.map(([n, u]) => `<a class="btn" href="${u}" ${ext}>${n} ${icon('out')}</a>`).join('') : '<p class="note">Type a card to build the links.</p>';
  }
  $('#finder').addEventListener('submit', (e) => { e.preventDefault(); build($('#fq').value); });
  build($('#fq').value);
});
