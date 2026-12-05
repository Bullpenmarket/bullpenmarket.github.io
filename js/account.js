/* Account page: join, sign in, reset, profile */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc } = window.BPM;
  const params = new URLSearchParams(location.search);
  const next = params.get('next');
  const safeNext = next && /^[a-z0-9_-]+\.html(\?[\w%.~=&+-]{0,300})?(#[\w-]+)?$/i.test(next) ? next : 'portfolio.html';
  const msg = (form, text, kind = 'err') => { const m = form.querySelector('.form-msg'); m.className = 'form-msg ' + kind; m.textContent = text; };
  const friendly = (e) => {
    const t = (e && e.message) || 'Something went wrong. Try again.';
    if (/duplicate key|profiles_username_key|already registered|User already|Database error saving new user/i.test(t)) return 'That username or email is already taken.';
    if (/not authorized|rate limit|sending|smtp/i.test(t)) return 'We couldn’t send your confirmation email right now. Please try again in a little while.';
    if (/Invalid login/i.test(t)) return 'Email or password is incorrect.';
    if (/Email not confirmed/i.test(t)) return 'Please confirm your email first. Check your inbox for the link, and your spam or junk folder if you don’t see it.';
    return t;
  };

  function showTab(name) {
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === name));
    document.querySelectorAll('[data-form]').forEach((f) => (f.hidden = f.dataset.form !== name));
    $('#acct-title').textContent = name === 'signin' ? 'Welcome back' : name === 'reset' || name === 'newpass' ? 'Reset your password' : 'Join Bullpen Market';
  }

  window.BPM_AUTH.onReady(async (A) => {
    if (!A.enabled || !A.client) { $('#soon').hidden = false; return; }
    const sb = A.client;

    // Password recovery link lands here
    if (A.recovery) {
      $('#auth-ui').hidden = false;
      document.querySelector('.tabs').hidden = true;
      showTab('newpass');
    } else if (A.session) {
      return renderAccount(A);
    } else {
      $('#auth-ui').hidden = false;
      const linkErr = window.BPM_AUTH_LINK_ERROR;
      showTab(linkErr || params.get('tab') === 'signin' || next ? 'signin' : 'join');
      if (linkErr) msg($('#f-signin'), 'That email link has expired or was already used. Sign in below, or use Forgot password for a new link.');
    }

    document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

    $('#f-join').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target, d = Object.fromEntries(new FormData(f));
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      const { data: taken } = await sb.rpc('username_taken', { u: d.username }).then((r) => r, () => ({ data: false }));
      if (taken) { btn.disabled = false; return msg(f, 'That username is taken. Try another.'); }
      const { data, error } = await sb.auth.signUp({
        email: d.email, password: d.password,
        options: { data: { username: d.username }, emailRedirectTo: location.origin + '/account.html?next=' + encodeURIComponent(safeNext) },
      });
      btn.disabled = false;
      if (error) return msg(f, friendly(error));
      if (data.session) { location.href = safeNext; return; }
      msg(f, 'Check your email to confirm your account, then sign in. If it isn’t in your inbox within a few minutes, look in your spam or junk folder and mark it “Not spam.”', 'ok');
      f.reset();
    });

    $('#f-signin').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target, d = Object.fromEntries(new FormData(f));
      const { error } = await sb.auth.signInWithPassword({ email: d.email, password: d.password });
      if (error) return msg(f, friendly(error));
      location.href = safeNext;
    });

    $('#f-reset').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target, d = Object.fromEntries(new FormData(f));
      const { error } = await sb.auth.resetPasswordForEmail(d.email, { redirectTo: location.origin + '/account.html' });
      if (error) return msg(f, friendly(error));
      msg(f, 'If that email has an account, a reset link is on its way.', 'ok');
    });

    $('#f-newpass').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target, d = Object.fromEntries(new FormData(f));
      const { error } = await sb.auth.updateUser({ password: d.password });
      if (error) return msg(f, friendly(error));
      msg(f, 'Password updated. You’re signed in.', 'ok');
      setTimeout(() => (location.href = 'account.html'), 1200);
    });
  });

  async function renderAccount(A) {
    const p = await A.reloadProfile();
    $('#acct-ui').hidden = false;
    $('#acct-title').textContent = 'Your account';
    if (!p) { $('#acct-meta').textContent = A.user.email; return; }
    $('#acct-meta').innerHTML = `<b>@${esc(p.username)}</b> · ${esc(A.user.email)} · member since ${new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`;
    if (p.role === 'admin') $('#acct-admin').hidden = false;
    const f = $('#f-profile');
    f.display_name.value = p.display_name || '';
    f.bio.value = p.bio || '';
    $('#acct-plan').innerHTML = A.isPro()
      ? `<span class="chip gold">Pro</span> Active${p.pro_until ? ' · renews ' + new Date(p.pro_until).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}`
      : `Free plan. <a href="pro.html">Upgrade to Pro</a> for an unlimited portfolio and Buy/Sell/Trade posting.`;
    $('#acct-rules').innerHTML = p.rules_accepted_at
      ? `Accepted ${new Date(p.rules_accepted_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}. <a href="rules.html">Review the rules</a>.`
      : `Not accepted yet. <a href="rules.html">Read and accept the rules</a> to post in the Clubhouse.`;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { error } = await A.client.from('profiles').update({ display_name: f.display_name.value.trim() || null, bio: f.bio.value.trim() || null }).eq('id', A.user.id);
      msg(f, error ? friendly(error) : 'Saved.', error ? 'err' : 'ok');
    });
    const TP = window.BPM_TEAMPICK;
    const paintTeams = (keys) => { $('#acct-teams').innerHTML = keys.length ? keys.map((k) => `<span class="team-tag on">${esc(TP.NAME[k] || k)}</span>`).join('') : '<span class="muted">None yet. Your teams\u2019 news shows up first on Today and News.</span>'; };
    paintTeams(await A.getTeams());
    $('#acct-pick').addEventListener('click', () => TP.open(paintTeams));
    $('#signout').addEventListener('click', () => A.signOut());
  }
})();
