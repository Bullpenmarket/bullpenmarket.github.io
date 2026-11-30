document.addEventListener('DOMContentLoaded', () => {
  const { esc } = window.BPM;
  document.getElementById('archive').innerHTML = (window.BPM_ARCHIVE || []).map((e, i) => `<li><a class="archive-item" href="index.html"><span class="no">No. ${String(e.number).padStart(3, '0')}<small>${esc(e.dateLabel)}</small></span><span><h3>${esc(e.headline)}</h3><span class="card-chips" style="margin-top:10px">${e.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</span></span><span class="btn">${i === 0 ? 'Today’s edition' : 'Read'} →</span></a></li>`).join('');
});
