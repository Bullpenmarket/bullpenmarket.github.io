/* Bullpen Market — accounts (Supabase). Loads on every page. */
(function () {
  const CFG = window.BPM_CONFIG || {};
  const enabled = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  let client = null, session = null, profile = null;
  const waiters = [];
  let ready = false;

  function loadSdk() {
    return new Promise((res, rej) => {
      if (window.supabase) return res();
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  // Remember who's signed in so the header can show it right away on the next page (no "Sign in" flicker)
  const ME_LS = 'bpm_me';
  const TOKEN_KEY = enabled ? 'sb-' + new URL(CFG.supabaseUrl).hostname.split('.')[0] + '-auth-token' : '';
  function cachedMe() {
    try { return localStorage.getItem(TOKEN_KEY) ? JSON.parse(localStorage.getItem(ME_LS) || 'null') : null; } catch (e) { return null; }
  }

  async function loadProfile() {
    profile = null;
    if (!session) { localStorage.removeItem(ME_LS); return; }
    const { data } = await client.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
    profile = data;
    if (data) localStorage.setItem(ME_LS, JSON.stringify({ username: data.username, is_pro: data.is_pro, pro_until: data.pro_until, role: data.role }));
  }

  function isPro(p = profile) {
    return !!(p && p.is_pro && (!p.pro_until || new Date(p.pro_until) > new Date()));
  }

  function paintHeader() {
    const a = document.getElementById('acct-link');
    if (!a) return;
    const me = ready ? (session && profile) : cachedMe();
    const menu = document.getElementById('acct-menu');
    if (me) {
      a.innerHTML = '@' + String(me.username).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]) + (isPro(me) ? ' <span class="chip gold pro-chip">Pro</span>' : '') +
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
      a.href = 'account.html';
      a.classList.remove('primary');
      a.setAttribute('aria-haspopup', 'menu');
      a.setAttribute('aria-expanded', menu && !menu.hidden ? 'true' : 'false');
      a.dataset.signedIn = '1';
      if (menu) menu.innerHTML = `<a href="account.html" role="menuitem"><b>My account</b><span>Profile, membership, teams</span></a>
        <a href="portfolio.html" role="menuitem"><b>My portfolio</b><span>Cards and players you save</span></a>
        <a href="vault.html" role="menuitem"><b>Card Vault</b><span>Your collections</span></a>
        ${me.role === 'admin' ? '<a href="admin.html" role="menuitem"><b>Admin</b><span>Reports, members, contests</span></a>' : ''}
        <button type="button" role="menuitem" id="acct-signout"><b>Sign out</b></button>`;
    } else {
      a.textContent = 'Sign in';
      a.href = 'account.html';
      a.classList.add('primary');
      a.removeAttribute('aria-haspopup'); a.removeAttribute('aria-expanded');
      delete a.dataset.signedIn;
      if (menu) { menu.hidden = true; menu.innerHTML = ''; }
    }
  }

  async function signOut() {
    localStorage.removeItem(ME_LS);
    if (client) await client.auth.signOut();
    location.href = 'index.html';
  }

  // Account menu: tap your name to open it
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('acct-menu');
    const a = e.target.closest('#acct-link');
    if (e.target.closest('#acct-signout')) { e.preventDefault(); ready ? signOut() : waiters.push(signOut); return; }
    if (a && a.dataset.signedIn && menu) {
      e.preventDefault();
      menu.hidden = !menu.hidden;
      a.setAttribute('aria-expanded', String(!menu.hidden));
      return;
    }
    if (menu && !menu.hidden && !e.target.closest('#acct-menu')) {
      menu.hidden = true;
      const l = document.getElementById('acct-link'); if (l) l.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    const menu = document.getElementById('acct-menu');
    if (e.key === 'Escape' && menu && !menu.hidden) { menu.hidden = true; const l = document.getElementById('acct-link'); if (l) { l.setAttribute('aria-expanded', 'false'); l.focus(); } }
  });

  function done() {
    ready = true;
    paintHeader();
    waiters.splice(0).forEach((f) => f(api));
  }

  // Capture a password-recovery link before the SDK reads and clears the URL
  let recovery = /type=recovery/.test(location.hash) || /type=recovery/.test(location.search);

  async function init() {
    if (!enabled) return done();
    try {
      await loadSdk();
      client = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
      client.auth.onAuthStateChange((e) => { if (e === 'PASSWORD_RECOVERY') recovery = true; });
      // Email links point at bullpenmarket.com (?token_hash=...&type=...) instead of supabase.co,
      // which keeps the sender and link domains matched for spam filters. Verify the token here.
      const q = new URLSearchParams(location.search);
      if (q.get('token_hash') && q.get('type')) {
        const type = q.get('type');
        const { error } = await client.auth.verifyOtp({ token_hash: q.get('token_hash'), type });
        if (type === 'recovery' && !error) recovery = true;
        if (error) window.BPM_AUTH_LINK_ERROR = error.message || 'This link has expired.';
        ['token_hash', 'type'].forEach((k) => q.delete(k));
        history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
      }
      const { data } = await client.auth.getSession();
      session = data.session;
      await loadProfile();
      client.auth.onAuthStateChange(async (_e, s) => {
        const changed = (s && s.user.id) !== (session && session.user.id);
        session = s;
        if (changed) { await loadProfile(); paintHeader(); }
      });
    } catch (e) {
      console.error('Accounts unavailable', e);
      client = null;
    }
    done();
  }

  // Save a board card to the portfolio
  async function saveCard(card, status = 'watching') {
    if (!enabled) return { error: { message: 'Accounts are opening soon.' } };
    if (!session) { location.href = 'account.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.hash); return { redirect: true }; }
    const { data, error } = await client.from('watch_items').insert({
      kind: 'card', status, card_ref: card.id, title: card.title + ' ' + card.grade, player: card.player, grade: card.grade,
    }).select().single();
    return { error, data };
  }

  // Card prices are PAUSED: the card_prices table still holds preview numbers, so the site shows no
  // database prices until an accurate data source is in place. Set to false to turn them back on.
  const PRICES_PAUSED = true;
  // Card Hedge prices (card_ref 'ch:<id>|<grade>') are live for members: avg of the last 3 sales, with the sales listed.
  async function prices(refs) {
    const all = [...new Set((refs || []).filter(Boolean))];
    const chRefs = all.filter((r) => r.startsWith('ch:'));
    let out = {};
    if (client && chRefs.length) {
      const { data } = await client.from('card_prices').select('*').eq('source', 'cardhedge').in('card_ref', chRefs);
      out = Object.fromEntries((data || []).map((r) => [r.card_ref, r]));
    }
    if (PRICES_PAUSED) return out;
    const list = all.filter((r) => !r.startsWith('ch:'));
    if (!client || !list.length) return out;
    const { data } = await client.from('card_prices').select('*').in('card_ref', list);
    return { ...out, ...Object.fromEntries((data || []).map((r) => [r.card_ref, r])) };
  }
  // Members' Card Hedge requests go through the "cards" edge function, which holds the API key.
  async function cards(action, body = {}) {
    if (!client || !session) return { error: 'Sign in to search cards.', signin: true };
    const { data, error } = await client.functions.invoke('cards', { body: { action, ...body } });
    if (error) {
      let m = 'Card prices are unavailable right now. Try again in a minute.';
      try { const j = await error.context.json(); if (j && j.error) m = j.error; } catch (e) {}
      return { error: m };
    }
    return data || {};
  }
  async function searchCards(q, minValue = 0) {
    if (!client || PRICES_PAUSED) return [];
    const words = String(q || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/\s+/).filter((w) => w.length > 1).slice(0, 6);
    let qb = client.from('card_prices').select('*').gte('value', minValue).order('value', { ascending: false }).limit(300);
    const key = words.find((w) => !/^(psa|bgs|sgc|cgc|\d+)$/.test(w));
    if (key) qb = qb.ilike('title', `%${key.replace(/[%_]/g, '')}%`);
    const { data } = await qb;
    const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return (data || []).filter((r) => { const t = norm(r.title + ' ' + (r.grade || '')); return words.every((w) => t.includes(w)); }).slice(0, 12);
  }
  async function photoUrls(paths) {
    const list = (paths || []).filter(Boolean);
    if (!client || !list.length) return {};
    const { data } = await client.storage.from('card-photos').createSignedUrls(list, 3600);
    return Object.fromEntries((data || []).filter((d) => d.signedUrl).map((d) => [d.path, d.signedUrl]));
  }

  // Favorite teams: saved to the account when signed in, otherwise on this device
  const TEAM_LS = 'bpm_fav_teams';
  const localTeams = () => { try { return JSON.parse(localStorage.getItem(TEAM_LS) || '[]'); } catch (e) { return []; } };
  async function getTeams() {
    if (client && session) {
      const { data, error } = await client.from('favorite_teams').select('team_key');
      if (!error) {
        const keys = (data || []).map((r) => r.team_key);
        const loc = localTeams();
        if (!keys.length && loc.length) { await setTeams(loc); return loc; }
        localStorage.setItem(TEAM_LS, JSON.stringify(keys));
        return keys;
      }
    }
    return localTeams();
  }
  async function setTeams(keys) {
    keys = [...new Set(keys)].slice(0, 40);
    localStorage.setItem(TEAM_LS, JSON.stringify(keys));
    if (!(client && session)) return { ok: true, local: true };
    const uid = session.user.id;
    const { data } = await client.from('favorite_teams').select('team_key');
    const have = new Set((data || []).map((r) => r.team_key));
    const add = keys.filter((k) => !have.has(k)).map((k) => ({ user_id: uid, team_key: k }));
    const del = [...have].filter((k) => !keys.includes(k));
    if (del.length) { const r = await client.from('favorite_teams').delete().in('team_key', del); if (r.error) return { ok: false, error: r.error.message }; }
    if (add.length) { const r = await client.from('favorite_teams').insert(add); if (r.error) return { ok: false, error: r.error.message }; }
    return { ok: true };
  }

  const api = {
    enabled,
    get client() { return client; },
    get session() { return session; },
    get user() { return session && session.user; },
    get profile() { return profile; },
    get recovery() { return recovery; },
    isPro,
    reloadProfile: async () => { await loadProfile(); paintHeader(); return profile; },
    onReady(f) { ready ? f(api) : waiters.push(f); },
    saveCard,
    prices,
    searchCards,
    cards,
    pricesPaused: PRICES_PAUSED,
    photoUrls,
    paintHeader,
    signOut,
    getTeams,
    setTeams,
  };
  window.BPM_AUTH = api;
  document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0));
})();
