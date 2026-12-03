/* Card & Player of the Week */
document.addEventListener('DOMContentLoaded', () => {
  const { esc, icon, ext, cardId } = window.BPM;
  const W = window.BPM_WEEK;
  const $ = (s) => document.querySelector(s);
  $('#week-label').textContent = W.week;
  $('#week-picks').innerHTML = W.picks.map((p) => `<article class="panel week-pick">
    <div class="wk-badge"><span class="chip gold">${esc(p.type)}</span><span class="chip">${esc(p.league)}</span></div>
    <h2>${esc(p.title)}</h2>
    <p class="muted wk-team">${esc(p.teamName)}</p>
    <dl class="wk-stats">${p.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd class="mono">${esc(v)}</dd></div>`).join('')}</dl>
    <h3 class="dd-title">Why this pick</h3>
    <ul class="wk-why">${p.why.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
    <div class="card-angle risk"><div class="dd-title">${icon('alert')} The risk</div><p>${esc(p.risk)}</p></div>
    <div class="wk-ch">${/card/i.test(p.type) ? `<button type="button" class="btn primary" data-ch="${cardId(p.title)}" data-label="${esc(p.title)}" data-ch-only hidden>See this card: recent sales and graph</button>` : ''}<button type="button" class="btn${/card/i.test(p.type) ? '' : ' primary'}" data-player="${esc(p.player)}" data-ch-only hidden>${esc(p.player)}: top cards</button></div>
    <div class="linkrow">${p.links.map((l) => `<a href="${esc(l.url)}" ${/^https?:/.test(l.url) ? ext : ''}>${esc(l.label)}${/^https?:/.test(l.url) ? icon('out') : ''}</a>`).join('')}</div>
    <p class="drop-src">Sources: ${p.sources.map((s) => `<a href="${esc(s.url)}" ${ext}>${esc(s.name)}</a>`).join(' · ')}</p>
  </article>`).join('');
});
