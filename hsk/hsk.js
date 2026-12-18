// Word-list pages: play a recording, and filter the list as the reader types.
(function () {
  var base = document.currentScript.src.replace(/hsk\.js.*$/, 'audio/'), audio = null, on = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.play');
    if (!b) return;
    if (audio) audio.pause();
    if (on) on.classList.remove('on');
    audio = new Audio(base + b.dataset.a + '.m4a');
    on = b; b.classList.add('on');
    audio.addEventListener('ended', function () { b.classList.remove('on'); });
    audio.play().catch(function () { b.classList.remove('on'); });
  });
  var input = document.getElementById('filter');
  if (!input) return;
  var rows = null, lists = document.querySelectorAll('.words'), offers = document.querySelectorAll('main > .cta'), nothing = document.getElementById('nothing');
  var plain = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };
  input.addEventListener('input', function () {
    if (!rows) rows = [].map.call(document.querySelectorAll('.words li'), function (li) {
      var q = function (c) { var el = li.querySelector(c); return el ? el.textContent : ''; };
      return { li: li, text: plain(q('.z') + ' ' + q('.py') + ' ' + q('.m')) };
    });
    var want = plain(input.value.trim()), shown = 0;
    rows.forEach(function (r) { var show = !want || r.text.indexOf(want) >= 0; r.li.hidden = !show; if (show) shown++; });
    // While filtering, the offers between the lists would break the results apart.
    [].forEach.call(offers, function (o, i) { o.hidden = !!want && i < offers.length - 1; });
    [].forEach.call(lists, function (l) { l.hidden = !!want && !l.querySelector('li:not([hidden])'); });
    nothing.hidden = shown > 0;
  });
})();
