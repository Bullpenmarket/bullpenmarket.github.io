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

  async function loadProfile() {
    profile = null;
    if (!session) return;
    const { data } = await client.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
    profile = data;
  }

  function isPro() {
    return !!(profile && profile.is_pro && (!profile.pro_until || new Date(profile.pro_until) > new Date()));
  }

  function paintHeader() {
    const a = document.getElementById('acct-link');
    if (!a) return;
    if (session && profile) {
      a.textContent = '@' + profile.username;
      a.href = 'portfolio.html';
      a.classList.remove('primary');
      if (isPro()) a.insertAdjacentHTML('beforeend', ' <span class="chip gold pro-chip">Pro</span>');
    } else {
      a.textContent = 'Sign in';
      a.href = 'account.html';
    }
  }

  function done() {
    ready = true;
    paintHeader();
    waiters.splice(0).forEach((f) => f(api));
  }

  async function init() {
    if (!enabled) return done();
    try {
      await loadSdk();
      client = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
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
    const { error } = await client.from('watch_items').insert({
      kind: 'card', status, card_ref: card.id, title: card.title + ' ' + card.grade, player: card.player, grade: card.grade,
    });
    return { error };
  }

  // Card Ladder prices (card_prices table, refreshed daily)
  async function prices(refs) {
    const list = [...new Set((refs || []).filter(Boolean))];
    if (!client || !list.length) return {};
    const { data } = await client.from('card_prices').select('*').in('card_ref', list);
    return Object.fromEntries((data || []).map((r) => [r.card_ref, r]));
  }
  async function searchCards(q, minValue = 0) {
    if (!client) return [];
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

  const api = {
    enabled,
    get client() { return client; },
    get session() { return session; },
    get user() { return session && session.user; },
    get profile() { return profile; },
    isPro,
    reloadProfile: async () => { await loadProfile(); paintHeader(); return profile; },
    onReady(f) { ready ? f(api) : waiters.push(f); },
    saveCard,
    prices,
    searchCards,
    photoUrls,
    paintHeader,
  };
  window.BPM_AUTH = api;
  document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0));
})();
