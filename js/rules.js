/* Accept community rules */
(function () {
  const $ = (s) => document.querySelector(s);
  const next = new URLSearchParams(location.search).get('next');
  window.BPM_AUTH.onReady(async (A) => {
    if (!A.enabled || !A.client) { $('#accept-text').textContent = 'Accounts open soon. You’ll be able to accept the rules and join the Clubhouse then.'; $('#accept-join').hidden = true; return; }
    if (!A.session || !A.profile) return;
    $('#accept-join').hidden = true;
    const p = A.profile;
    if (p.rules_accepted_at) {
      $('#accept-text').textContent = `You accepted these rules on ${new Date(p.rules_accepted_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.`;
      if (next) { $('#accept-join').hidden = false; $('#accept-join').textContent = 'Go to the Clubhouse'; $('#accept-join').href = 'community.html'; }
      return;
    }
    $('#accept-text').textContent = `Signed in as @${p.username}. By accepting, you agree to follow every rule on this page.`;
    const b = $('#accept-btn'); b.hidden = false;
    b.addEventListener('click', async () => {
      b.disabled = true;
      const { error } = await A.client.from('profiles').update({ rules_accepted_at: new Date().toISOString() }).eq('id', A.user.id);
      const m = $('#accept-msg');
      if (error) { m.className = 'form-msg err'; m.textContent = error.message; b.disabled = false; return; }
      location.href = 'community.html';
    });
  });
})();
