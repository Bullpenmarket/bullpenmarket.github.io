/* The Clubhouse: members-only forum + Buy/Sell/Trade */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const { esc, moneyFull } = window.BPM;
  const CATS = [
    { id: 'market', name: 'Market Talk', sub: 'Prices, trends, player news' },
    { id: 'showcase', name: 'Showcase', sub: 'Show off your pickups' },
    { id: 'trade', name: 'Buy / Sell / Trade', sub: 'Pro members · strict rules' },
    { id: 'general', name: 'General', sub: 'Everything else' },
  ];
  const catName = (id) => (CATS.find((c) => c.id === id) || {}).name || id;
  const LT = { sell: 'For sale', trade: 'For trade', buy: 'Wanted' };
  let A, sb;
  const route = () => Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
  const ago = (iso) => {
    const s = (Date.now() - new Date(iso)) / 1000;
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    if (s < 604800) return Math.floor(s / 86400) + 'd ago';
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  const who = (p) => p ? `<b>@${esc(p.username)}</b>${p.is_pro ? ' <span class="chip gold" style="font-size:9px;padding:1px 5px">Pro</span>' : ''}${p.role !== 'member' ? ' <span class="chip outline-gold" style="font-size:9px;padding:1px 5px">Mod</span>' : ''}` : '<b>member</b>';
  const isMod = () => A.profile && A.profile.role !== 'member';

  function cats(active) {
    $('#cats').innerHTML = CATS.map((c) => `<button aria-pressed="${c.id === active}" data-cat="${c.id}">${esc(c.name)}<span>${esc(c.sub)}</span></button>`).join('');
  }

  async function signed(paths) {
    if (!paths || !paths.length) return [];
    const { data } = await sb.storage.from('card-photos').createSignedUrls(paths, 3600);
    return (data || []).map((d) => d.signedUrl).filter(Boolean);
  }

  async function list(cat) {
    cats(cat);
    const main = $('#forum-main');
    main.innerHTML = `<div class="section-head" style="margin-bottom:12px"><h2 style="font-size:var(--text-xl)">${esc(catName(cat))}</h2><a class="btn primary" href="#new=${cat}">New ${cat === 'trade' ? 'listing' : 'post'}</a></div>
      ${cat === 'trade' ? '<p class="note" style="margin-bottom:12px">Every listing must follow the <a href="rules.html">trading rules</a>: in hand, timestamp photo, price shown, protected payment only. Bullpen Market is not a party to any deal.</p>' : ''}
      <div class="panel"><ul class="thread-list" role="list" id="tl"><li style="display:block;padding:24px" class="muted">Loading…</li></ul></div>`;
    const { data, error } = await sb.from('threads').select('id,title,category,listing_type,asking_price,status,reply_count,last_activity_at,created_at,author:profiles!threads_user_id_fkey(username,is_pro,role)').eq('category', cat).eq('removed', false).order('last_activity_at', { ascending: false }).limit(50);
    if (error) { $('#tl').innerHTML = `<li style="display:block;padding:24px">${esc(error.message)}</li>`; return; }
    $('#tl').innerHTML = (data || []).length ? data.map((t) => `<li>
        <div><a class="tt" href="#t=${t.id}">${esc(t.title)}</a>
          <div class="meta">${t.listing_type ? `<span class="chip ${t.listing_type === 'sell' ? 'gold' : ''}" style="font-size:10px;padding:2px 6px">${LT[t.listing_type]}</span>` : ''}${t.status !== 'open' ? `<span class="chip" style="font-size:10px;padding:2px 6px">${esc(t.status)}</span>` : ''}${t.asking_price != null ? `<span class="mono">${moneyFull(t.asking_price)}</span>` : ''}<span>${who(t.author)}</span><span>${ago(t.created_at)}</span></div></div>
        <div class="rc">${t.reply_count} ${t.reply_count === 1 ? 'reply' : 'replies'}<div class="note">${ago(t.last_activity_at)}</div></div></li>`).join('')
      : `<li style="display:block;text-align:center;padding:32px"><b>No posts yet.</b><p class="note" style="margin:6px auto 0">Be the first to start a conversation.</p></li>`;
  }

  async function thread(id) {
    const main = $('#forum-main');
    main.innerHTML = '<p class="muted">Loading…</p>';
    const { data: t, error } = await sb.from('threads').select('*,author:profiles!threads_user_id_fkey(id,username,is_pro,role)').eq('id', id).maybeSingle();
    if (error || !t) { main.innerHTML = '<div class="panel soon"><h2>Post not found</h2><p class="muted">It may have been removed.</p></div>'; return; }
    cats(t.category);
    const [{ data: posts }, photos, { data: rep }] = await Promise.all([
      sb.from('posts').select('*,author:profiles!posts_user_id_fkey(id,username,is_pro,role)').eq('thread_id', id).eq('removed', false).order('created_at'),
      signed(t.image_paths),
      t.category === 'trade' ? sb.from('member_rep').select('*').eq('user_id', t.user_id).maybeSingle() : Promise.resolve({ data: null }),
    ]);
    const mine = t.user_id === A.user.id;
    main.innerHTML = `
      <p style="margin-bottom:12px"><a href="#c=${t.category}" class="note">← ${esc(catName(t.category))}</a></p>
      <div class="panel">
        <article class="post">
          <div class="who">${who(t.author)}<span>${ago(t.created_at)}</span>${rep ? `<span class="mono"><span class="up">+${rep.positive}</span> / <span class="down">−${rep.negative}</span> feedback</span>` : ''}</div>
          <h2 style="font-size:var(--text-xl);margin-bottom:6px">${esc(t.title)}</h2>
          ${t.listing_type ? `<div class="listing-facts"><span class="chip ${t.listing_type === 'sell' ? 'gold' : ''}">${LT[t.listing_type]}</span>${t.asking_price != null ? `<span class="chip">${moneyFull(t.asking_price)}</span>` : ''}${t.cert_number ? `<span class="chip">Cert ${esc(t.cert_number)}</span>` : ''}<span class="chip">${esc(t.status)}</span></div>` : ''}
          <div class="body">${esc(t.body)}</div>
          ${photos.length ? `<div class="photo-grid">${photos.map((u) => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Photo from @${esc(t.author && t.author.username)}" loading="lazy"></a>`).join('')}</div>` : ''}
          <div class="acts">
            ${!mine ? `<button data-report-thread="${t.id}">Report</button>` : ''}
            ${(mine || isMod()) && t.category === 'trade' && t.status === 'open' ? `<button data-status="sold">Mark sold</button><button data-status="closed">Close listing</button>` : ''}
            ${isMod() ? `<button data-remove-thread="${t.id}">Remove (mod)</button>` : ''}
          </div>
        </article>
        ${(posts || []).map((p) => `<article class="post"><div class="who">${who(p.author)}<span>${ago(p.created_at)}</span></div><div class="body">${esc(p.body)}</div>
          <div class="acts">${p.user_id !== A.user.id ? `<button data-report-post="${p.id}">Report</button>` : ''}${isMod() ? `<button data-remove-post="${p.id}">Remove (mod)</button>` : ''}</div></article>`).join('')}
      </div>
      ${t.status === 'open' || t.category !== 'trade' ? `<form class="form panel form-panel" id="f-reply" style="max-width:none;margin-top:16px">
        <label>Reply<textarea class="input" name="body" required maxlength="3000" placeholder="${t.category === 'trade' ? 'Ask a question or make an offer. Keep deal terms in the thread.' : 'Add to the conversation'}"></textarea></label>
        <p class="form-msg" role="status"></p><div><button class="btn primary" type="submit">Post reply</button></div></form>` : '<p class="note" style="margin-top:12px">This listing is closed to new replies.</p>'}
      ${t.category === 'trade' && !mine && t.status === 'sold' && A.isPro() ? `<form class="form panel form-panel" id="f-fb" style="max-width:none;margin-top:16px"><b>Did you complete this deal with @${esc(t.author.username)}?</b>
        <div class="row2"><label>Rating<select class="select input" name="rating"><option value="1">Positive</option><option value="-1">Negative</option></select></label><label>Comment<input class="input" name="comment" maxlength="300"></label></div>
        <p class="form-msg" role="status"></p><div><button class="btn" type="submit">Leave feedback</button></div></form>` : ''}`;

    const rf = $('#f-reply');
    if (rf) rf.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { error } = await sb.from('posts').insert({ thread_id: t.id, body: rf.body.value.trim() });
      if (error) { const m = rf.querySelector('.form-msg'); m.className = 'form-msg err'; m.textContent = error.message; return; }
      thread(id);
    });
    const fb = $('#f-fb');
    if (fb) fb.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { error } = await sb.from('trade_feedback').insert({ thread_id: t.id, to_user: t.user_id, rating: Number(fb.rating.value), comment: fb.comment.value || null });
      const m = fb.querySelector('.form-msg'); m.className = 'form-msg ' + (error ? 'err' : 'ok');
      m.textContent = error ? (/duplicate/.test(error.message) ? 'You already left feedback for this deal.' : error.message) : 'Thanks. Feedback saved.';
    });
    main.querySelectorAll('[data-status]').forEach((b) => b.addEventListener('click', async () => { await sb.from('threads').update({ status: b.dataset.status }).eq('id', t.id); thread(id); }));
    main.querySelectorAll('[data-remove-thread]').forEach((b) => b.addEventListener('click', async () => { if (confirm('Remove this post?')) { await sb.from('threads').update({ removed: true }).eq('id', t.id); location.hash = 'c=' + t.category; } }));
    main.querySelectorAll('[data-remove-post]').forEach((b) => b.addEventListener('click', async () => { if (confirm('Remove this reply?')) { await sb.from('posts').update({ removed: true }).eq('id', b.dataset.removePost); thread(id); } }));
    main.querySelectorAll('[data-report-thread],[data-report-post]').forEach((b) => b.addEventListener('click', async () => {
      const reason = prompt('What rule does this break? Your report goes to the moderators.');
      if (!reason || reason.trim().length < 3) return;
      const row = b.dataset.reportThread ? { thread_id: Number(b.dataset.reportThread), reason } : { post_id: Number(b.dataset.reportPost), reason };
      const { error } = await sb.from('reports').insert(row);
      b.textContent = error ? 'Report failed' : 'Reported';
      b.disabled = true;
    }));
  }

  function compose(cat) {
    cats(cat);
    const trade = cat === 'trade';
    const main = $('#forum-main');
    if (trade && !A.isPro()) {
      main.innerHTML = `<div class="panel soon"><p class="kicker" style="justify-content:center">Bullpen Pro</p><h2>Listing is a Pro feature</h2><p class="muted" style="margin-bottom:16px">Free members can browse and reply. Pro members can post sell, trade and wanted listings.</p><a class="btn primary" href="pro.html">See Bullpen Pro</a></div>`;
      return;
    }
    main.innerHTML = `<p style="margin-bottom:12px"><a href="#c=${cat}" class="note">← ${esc(catName(cat))}</a></p>
      <form class="form panel form-panel" id="f-new" style="max-width:none">
        <h2 style="font-size:var(--text-xl)">${trade ? 'New listing' : 'New post'} in ${esc(catName(cat))}</h2>
        ${trade ? `<div class="row2"><label>Listing type<select class="select input" name="listing_type" required><option value="sell">For sale</option><option value="trade">For trade</option><option value="buy">Wanted</option></select></label>
          <label>Price <span class="hint">Required for sale listings</span><input class="input" name="asking_price" type="number" min="0" step="0.01"></label></div>
          <label>Grading company and cert number <span class="hint">Required for graded cards, e.g. PSA 12345678</span><input class="input" name="cert_number" maxlength="30"></label>` : ''}
        <label>Title<input class="input" name="title" required minlength="4" maxlength="120" placeholder="${trade ? '2024 Topps Chrome Update Paul Skenes #USC88 PSA 10' : ''}"></label>
        <label>${trade ? 'Details' : 'Post'} <span class="hint">${trade ? 'Condition, shipping, accepted payment (protected methods only)' : ''}</span><textarea class="input" name="body" required maxlength="5000"></textarea></label>
        ${cat === 'showcase' || trade ? `<label>Photos <span class="hint">${trade ? 'At least 2 for sell and trade listings, including one with your username and today’s date written next to the card.' : 'Up to 6 photos.'} JPG, PNG or WebP, 5 MB each.</span><input class="input" name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple style="padding:10px"></label>` : ''}
        ${trade ? '<label class="check"><input type="checkbox" required><span>This card is in hand, my photos are my own, and I will only accept protected payment methods.</span></label>' : ''}
        <p class="form-msg" role="status"></p>
        <div><button class="btn primary" type="submit">${trade ? 'Post listing' : 'Post'}</button></div>
      </form>`;
    const f = $('#f-new');
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const m = f.querySelector('.form-msg');
      const btn = f.querySelector('button[type=submit]');
      const files = f.photos ? [...f.photos.files].slice(0, 6) : [];
      if (files.some((x) => x.size > 5 * 1024 * 1024)) { m.className = 'form-msg err'; m.textContent = 'Each photo must be 5 MB or smaller.'; return; }
      btn.disabled = true; m.className = 'form-msg'; m.textContent = files.length ? 'Uploading photos…' : 'Posting…';
      const paths = [];
      for (const file of files) {
        const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z]/g, '');
        const path = `${A.user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error } = await sb.storage.from('card-photos').upload(path, file, { contentType: file.type });
        if (error) { btn.disabled = false; m.className = 'form-msg err'; m.textContent = 'Photo upload failed: ' + error.message; return; }
        paths.push(path);
      }
      const row = { category: cat, title: f.title.value.trim(), body: f.body.value.trim(), image_paths: paths };
      if (trade) {
        row.listing_type = f.listing_type.value;
        row.asking_price = f.asking_price.value ? Number(f.asking_price.value) : null;
        row.cert_number = f.cert_number.value.trim() || null;
      }
      const { data, error } = await sb.from('threads').insert(row).select('id').single();
      btn.disabled = false;
      if (error) {
        if (paths.length) sb.storage.from('card-photos').remove(paths);
        m.className = 'form-msg err'; m.textContent = error.message; return;
      }
      location.hash = 't=' + data.id;
    });
  }

  function go() {
    const r = route();
    if (r.t) return thread(Number(r.t));
    if (r.new) return compose(CATS.some((c) => c.id === r.new) ? r.new : 'market');
    list(CATS.some((c) => c.id === r.c) ? r.c : 'market');
  }

  window.BPM_AUTH.onReady((auth) => {
    A = auth; sb = A.client;
    if (!A.enabled || !sb) { $('#soon').hidden = false; return; }
    if (!A.session) { $('#need-login').hidden = false; return; }
    if (A.profile && A.profile.is_banned) { $('#need-login').hidden = false; $('#need-login').innerHTML = '<h2>Your account is suspended</h2><p class="muted">You can no longer view or post in the Clubhouse.</p>'; return; }
    if (A.profile && !A.profile.rules_accepted_at) { $('#need-rules').hidden = false; return; }
    $('#forum-ui').hidden = false;
    $('#cats').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) location.hash = 'c=' + b.dataset.cat; });
    window.addEventListener('hashchange', go);
    go();
  });
})();
