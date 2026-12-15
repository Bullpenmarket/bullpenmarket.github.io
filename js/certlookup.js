/* Graded card cert verification: builds a link to the grading company's own lookup page. No data is sent to Bullpen Market. */
(function () {
  var form = document.getElementById('cert-form'); if (!form) return;
  var co = document.getElementById('cert-co'), inp = document.getElementById('cert-n'), hint = document.getElementById('cert-hint');
  var G = {
    psa: { name: 'PSA', re: /^[0-9]{7,10}$/, fmt: 'PSA cert numbers are usually 8 or 9 digits, on the front label under the grade.', url: function (n) { return 'https://www.psacard.com/cert/' + n; }, direct: true },
    cgc: { name: 'CGC', re: /^[0-9]{8,13}$/, fmt: 'CGC cert numbers are usually 10 digits, next to the barcode on the label.', url: function (n) { return 'https://www.cgccards.com/certlookup/' + n + '/'; }, direct: true },
    tag: { name: 'TAG', re: /^[A-Z][0-9]{7}$/, fmt: 'TAG cert numbers are usually 1 letter and 7 numbers, left of the QR code.', url: function (n) { return 'https://my.taggrading.com/card/' + n; }, direct: true },
    bgs: { name: 'Beckett', re: /^[0-9]{6,10}$/, fmt: 'Beckett serial numbers are usually 10 digits. Keep any zeros at the start.', url: function () { return 'https://www.beckett.com/grading/card-lookup'; }, direct: false },
    sgc: { name: 'SGC', re: /^([0-9]{7}|[0-9]{7}-[0-9]{3}|[0-9]{10})$/, fmt: 'SGC black labels use 7 digits; green and white labels use 11 characters, like 1234567-001.', url: function () { return 'https://gosgc.com/cert-code-lookup'; }, direct: false }
  };
  function showFmt() { hint.textContent = G[co.value].fmt; }
  function norm(q) { return String(q || '').toUpperCase().replace(/\s+/g, '').replace(/^(CERT|#|NO\.?)+/, ''); }
  function looks(q) { var n = norm(q); return /^[0-9]{7,13}$/.test(n) || /^[A-Z][0-9]{7}$/.test(n) || /^[0-9]{7}-[0-9]{3}$/.test(n); }
  function fill(q) {
    var n = norm(q); inp.value = n;
    var guess = /^[A-Z][0-9]{7}$/.test(n) ? 'tag' : /^[0-9]{7}-[0-9]{3}$/.test(n) ? 'sgc' : /^[0-9]{8,9}$/.test(n) ? 'psa' : '';
    if (guess) co.value = guess;
    hint.textContent = 'That looks like a cert number. ' + (guess ? 'We picked ' + G[guess].name + ' from its format. Change it if the slab is from another company, then press Verify.' : 'Pick the grading company on the slab, then press Verify.');
    var box = document.getElementById('cert'); if (box) box.scrollIntoView({ block: 'start' });
    co.focus({ preventScroll: true });
  }
  window.BPM_CERT = { looks: looks, fill: fill };
  co.addEventListener('change', showFmt); showFmt();
  var sq = new URLSearchParams(location.search).get('q'); if (sq && looks(sq)) fill(sq);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var g = G[co.value], n = (inp.value || '').toUpperCase().replace(/\s+/g, '');
    if (!/^[A-Z0-9-]{5,16}$/.test(n)) { hint.textContent = 'Use only the letters, numbers and dash printed on the label.'; inp.focus(); return; }
    var warn = g.re.test(n) ? '' : 'That doesn\u2019t look like a usual ' + g.name + ' number, but we\u2019ll try it. ';
    var url = g.direct ? g.url(encodeURIComponent(n)) : g.url();
    var w = window.open(url, '_blank', 'noopener');
    if (g.direct) { hint.textContent = warn + 'Opened ' + g.name + '\u2019s record for ' + n + ' in a new tab.'; }
    else {
      var copied = function () { hint.textContent = warn + 'Opened ' + g.name + '\u2019s lookup in a new tab. ' + n + ' is copied, so paste it into their search box.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(n).then(copied, function () { hint.textContent = warn + 'Opened ' + g.name + '\u2019s lookup in a new tab. Type ' + n + ' into their search box.'; });
      else hint.textContent = warn + 'Opened ' + g.name + '\u2019s lookup in a new tab. Type ' + n + ' into their search box.';
    }
    if (!w) hint.textContent = 'Your browser blocked the new tab. Allow pop-ups for this site, or open ' + url + ' yourself.';
  });
})();
