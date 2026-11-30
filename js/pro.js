/* Bullpen Pro checkout via Stripe Payment Links */
(function () {
  const $ = (s) => document.querySelector(s);
  const C = window.BPM_CONFIG || {};
  $('#pro-price').innerHTML = `${C.proMonthlyPrice || '$5.99'} <small>/ month</small>`;
  $('#pro-year').textContent = C.proYearlyPrice ? `or ${C.proYearlyPrice} / year` : '';
  window.BPM_AUTH.onReady((A) => {
    const box = $('#pro-buttons');
    if (!A.enabled || !A.client || !C.proMonthlyLink) { box.innerHTML = '<span class="chip outline-gold">Opening soon</span>'; return; }
    if (!A.session) { box.innerHTML = '<a class="btn primary" href="account.html?next=pro.html">Sign in to upgrade</a>'; return; }
    if (A.isPro()) { box.innerHTML = '<span class="chip gold">You’re Pro</span><a class="btn" href="account.html">Manage account</a>'; return; }
    const link = (u) => { const url = new URL(u); url.searchParams.set('client_reference_id', A.user.id); if (A.user.email) url.searchParams.set('prefilled_email', A.user.email); return url.toString(); };
    box.innerHTML = `<a class="btn primary" href="${link(C.proMonthlyLink)}">Go Pro monthly</a>${C.proYearlyLink ? `<a class="btn" href="${link(C.proYearlyLink)}">Go Pro yearly</a>` : ''}`;
  });
})();
