/* Admin page: only works for accounts with the admin role. Every action is also checked by the database. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc } = window.BPM;
  const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—');
  const fmtTime = (d) => (d ? new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—');
  let sb, A;

  function toast(text, kind = 'ok') {
    const m = $('#adm-msg'); m.className = 'form-msg ' + kind; m.textContent = text;
    clearTimeout(toast.t); toast.t = setTimeout(() => (m.textContent = ''), 4000);
  }
  const friendly = (e) => (e && e.message) || 'Something went wrong. Try again.';

  function showTab(name) {
    document.querySelectorAll('[data-atab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.atab === name));
    document.querySelectorAll('[data-apanel]').forEach((p) => (p.hidden = p.dataset.apanel !== name));
    if (name === 'reports') loadReports();
    if (name === 'members') loadMembers();
    if (name === 'contests') loadStats();
  }

  // ---------- Overview ----------
  async function loadStats() {
    const { data, error } = await sb.rpc('admin_stats');
    if (error) return toast(friendly(error), 'err');
    const s = data;
    $('#adm-stats').innerHTML = [
      ['Members', s.members], ['New this week', s.new_7d], ['Pro', s.pro], ['Banned', s.banned],
      ['Open reports', s.open_reports], ['Threads this week', s.threads_7d], ['Replies this week', s.posts_7d],
    ].map(([l, v]) => `<div class="panel adm-stat"><span class="lbl">${l}</span><b class="mono">${Number(v).toLocaleString()}</b></div>`).join('');
    $('#tab-reports-n').textContent = s.open_reports ? ` (${s.open_reports})` : '';
    renderContests(s.contests || []);
  }

  // ---------- Reports ----------
  async function loadReports() {
    const showAll = $('#rep-all').checked;
    let q = sb.from('reports')
      .select('id,reason,resolved,created_at,thread_id,post_id,reporter:profiles!reports_reporter_fkey(username),thread:threads(id,title,category,removed,user_id),post:posts(id,body,removed,thread_id,user_id)')
      .order('created_at', { ascending: false }).limit(100);
    if (!showAll) q = q.eq('resolved', false);
    const { data, error } = await q;
    const box = $('#rep-list');
    if (error) { box.innerHTML = `<p class="empty">${esc(friendly(error))}</p>`; return; }
    if (!data.length) { box.innerHTML = '<p class="empty">No open reports. Nice and quiet.</p>'; return; }
    const ids = [...new Set(data.map((r) => (r.post ? r.post.user_id : r.thread && r.thread.user_id)).filter(Boolean))];
    const { data: authors } = ids.length ? await sb.from('profiles').select('id,username,is_banned,strikes').in('id', ids) : { data: [] };
    const AU = Object.fromEntries((authors || []).map((a) => [a.id, a]));
    box.innerHTML = data.map((r) => {
      const isPost = !!r.post;
      const item = isPost ? r.post : r.thread;
      const tid = isPost ? r.post.thread_id : r.thread_id;
      const au = item && AU[item.user_id];
      const preview = item ? (isPost ? item.body : item.title) : '(deleted)';
      return `<div class="panel adm-report${r.resolved ? ' done' : ''}">
        <div class="adm-report-top"><span class="chip">${isPost ? 'Reply' : 'Thread'}</span>${item && item.removed ? '<span class="chip outline-gold">Hidden</span>' : ''}${r.resolved ? '<span class="chip">Resolved</span>' : ''}<span class="note">${fmtTime(r.created_at)} · reported by @${esc((r.reporter && r.reporter.username) || 'member')}</span></div>
        <p><b>Reason:</b> ${esc(r.reason)}</p>
        <blockquote class="adm-quote">${esc(String(preview).slice(0, 400))}</blockquote>
        <p class="note">Author: ${au ? `@${esc(au.username)}${au.is_banned ? ' (banned)' : ''} · ${au.strikes} strike${au.strikes === 1 ? '' : 's'}` : '—'}${tid ? ` · <a href="community.html#t=${tid}" target="_blank" rel="noopener">Open thread</a>` : ''}</p>
        <div class="adm-actions">
          ${item ? `<button class="btn" data-hide="${isPost ? 'posts' : 'threads'}:${item.id}:${item.removed ? 0 : 1}">${item.removed ? 'Restore' : 'Hide'} ${isPost ? 'reply' : 'thread'}</button>` : ''}
          ${au ? `<button class="btn" data-strike="${au.id}:${au.strikes}">Add strike</button><button class="btn" data-ban="${au.id}:${au.is_banned ? 0 : 1}">${au.is_banned ? 'Unban' : 'Ban'} @${esc(au.username)}</button>` : ''}
          <button class="btn ${r.resolved ? '' : 'primary'}" data-resolve="${r.id}:${r.resolved ? 0 : 1}">${r.resolved ? 'Reopen' : 'Mark resolved'}</button>
        </div></div>`;
    }).join('');
  }

  async function act(promise, okText, reload) {
    const { error } = await promise;
    if (error) return toast(friendly(error), 'err');
    toast(okText); reload && reload(); loadStats();
  }

  // ---------- Members ----------
  async function loadMembers() {
    const { data, error } = await sb.rpc('admin_members', { q: $('#mem-q').value.trim(), lim: 200 });
    const body = $('#mem-rows');
    if (error) { body.innerHTML = `<tr><td colspan="7" class="empty">${esc(friendly(error))}</td></tr>`; return; }
    if (!data.length) { body.innerHTML = '<tr><td colspan="7" class="empty">No members match that search.</td></tr>'; return; }
    body.innerHTML = data.map((m) => {
      const me = m.id === A.user.id;
      const pro = m.is_pro && (!m.pro_until || new Date(m.pro_until) > new Date());
      return `<tr data-id="${m.id}">
        <td><b>@${esc(m.username)}</b>${me ? ' <span class="chip outline-gold">You</span>' : ''}<span class="sub">${esc(m.email || '')}${m.confirmed ? '' : ' · not confirmed'}</span></td>
        <td>${fmtDate(m.created_at)}<span class="sub">Last in ${fmtDate(m.last_sign_in_at)}</span></td>
        <td><select class="input adm-sel" data-role ${me ? 'disabled title="You can’t change your own role"' : ''}>${['member', 'mod', 'admin'].map((r) => `<option value="${r}"${m.role === r ? ' selected' : ''}>${r[0].toUpperCase() + r.slice(1)}</option>`).join('')}</select></td>
        <td><button class="btn adm-sm" data-pro="${pro ? 0 : 1}">${pro ? 'Pro · remove' : 'Make Pro'}</button>${pro && m.pro_until ? `<span class="sub">until ${fmtDate(m.pro_until)}</span>` : ''}</td>
        <td class="mono">${m.strikes}</td>
        <td>${me ? '—' : `<button class="btn adm-sm" data-mban="${m.is_banned ? 0 : 1}">${m.is_banned ? 'Unban' : 'Ban'}</button>`}</td>
      </tr>`;
    }).join('');
  }

  // ---------- Contests ----------
  function renderContests(list) {
    const box = $('#con-list');
    if (!list.length) { box.innerHTML = '<p class="empty">No contests yet. The next one is created automatically.</p>'; return; }
    box.innerHTML = list.map((c) => `<form class="panel adm-contest" data-cid="${c.id}">
      <div class="adm-report-top"><span class="chip ${c.status === 'live' || c.status === 'open' ? 'gold' : ''}">${esc(c.status)}</span><span class="note">Entries open ${fmtTime(c.opens_at)} · picks lock ${fmtTime(c.starts_at)} · ends ${fmtTime(c.ends_at)} · ${c.entries} entr${c.entries === 1 ? 'y' : 'ies'}</span></div>
      <div class="adm-contest-fields">
        <label>Title<input class="input" name="title" value="${esc(c.title)}" required maxlength="80"></label>
        <label>Prize<input class="input" name="prize" value="${esc(c.prize)}" required maxlength="160"></label>
        <label>Minimum card value ($)<input class="input" name="min_value" type="number" min="0" step="1" value="${Number(c.min_value)}" required></label>
      </div>
      <div class="adm-actions"><button class="btn primary" type="submit">Save contest</button></div>
    </form>`).join('');
  }

  function wire() {
    document.querySelectorAll('[data-atab]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.atab)));
    $('#rep-all').addEventListener('change', loadReports);
    $('#rep-list').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.resolve) { const [id, v] = b.dataset.resolve.split(':'); act(sb.from('reports').update({ resolved: v === '1' }).eq('id', id), v === '1' ? 'Report resolved.' : 'Report reopened.', loadReports); }
      if (b.dataset.hide) { const [t, id, v] = b.dataset.hide.split(':'); act(sb.from(t).update({ removed: v === '1' }).eq('id', id), v === '1' ? 'Hidden from members.' : 'Restored.', loadReports); }
      if (b.dataset.strike) { const [id, n] = b.dataset.strike.split(':'); act(sb.from('profiles').update({ strikes: Number(n) + 1 }).eq('id', id), 'Strike added.', loadReports); }
      if (b.dataset.ban) { const [id, v] = b.dataset.ban.split(':'); if (v === '1' && !confirm('Ban this member? They won’t be able to read or post in the Clubhouse.')) return; act(sb.from('profiles').update({ is_banned: v === '1' }).eq('id', id), v === '1' ? 'Member banned.' : 'Member unbanned.', loadReports); }
    });
    let t; $('#mem-q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(loadMembers, 300); });
    $('#mem-rows').addEventListener('change', (e) => {
      const s = e.target.closest('[data-role]'); if (!s) return;
      const id = s.closest('tr').dataset.id;
      if (s.value === 'admin' && !confirm('Make this member an admin? Admins can change roles, Pro and bans for everyone.')) { loadMembers(); return; }
      act(sb.from('profiles').update({ role: s.value }).eq('id', id), 'Role updated.', loadMembers);
    });
    $('#mem-rows').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const id = b.closest('tr').dataset.id;
      if (b.dataset.pro) act(sb.from('profiles').update(b.dataset.pro === '1' ? { is_pro: true, pro_until: null } : { is_pro: false, pro_until: null }).eq('id', id), b.dataset.pro === '1' ? 'Pro turned on (no end date).' : 'Pro removed.', loadMembers);
      if (b.dataset.mban) { if (b.dataset.mban === '1' && !confirm('Ban this member?')) return; act(sb.from('profiles').update({ is_banned: b.dataset.mban === '1' }).eq('id', id), b.dataset.mban === '1' ? 'Member banned.' : 'Member unbanned.', loadMembers); }
    });
    $('#con-list').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.target, d = Object.fromEntries(new FormData(f));
      act(sb.from('contests').update({ title: d.title.trim(), prize: d.prize.trim(), min_value: Number(d.min_value) }).eq('id', f.dataset.cid), 'Contest saved.');
    });
  }

  window.BPM_AUTH.onReady(async (auth) => {
    A = auth;
    const gate = $('#adm-gate');
    if (!A.enabled || !A.client || !A.session) { gate.hidden = false; return; }
    sb = A.client;
    const p = A.profile || (await A.reloadProfile());
    if (!p || p.role !== 'admin' || p.is_banned) { gate.hidden = false; return; }
    $('#adm-ui').hidden = false;
    wire();
    await loadStats();
    showTab('reports');
  });
})();
