// yt-zwei-klick.js — Zwei-Klick-Lösung für YouTube (seit 29.11.2026, Datenschutzerklärung Abschnitt 6).
// Die Seite zeigt zuerst nur ein Vorschaubild von dieser Website. Erst ein Klick lädt den Player von
// youtube-nocookie.com. Ohne JavaScript führt der Link auf das Video bei YouTube.
// Markup (baut ~/Skripte/website-recht/yt_zwei_klick.py):
//   <div class="yt2" data-yt="<11 Zeichen>" data-title="…" [data-params="cc_load_policy=1&amp;cc_lang_pref=en"]>
//     <a class="yt2-start" href="https://www.youtube.com/watch?v=<id>" …><img …><span class="yt2-play"></span></a>
//     <p class="yt2-hinweis">… <a href="/datenschutz.html#youtube">Datenschutz</a></p>
//   </div>
(function () {
  'use strict';
  var ERLAUBT = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

  function starten(box) {
    var id = box.getAttribute('data-yt') || '';
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return false;
    var extra = box.getAttribute('data-params') || '';
    if (!/^[A-Za-z0-9_=&.-]*$/.test(extra)) extra = '';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1' + (extra ? '&' + extra : '');
    f.title = box.getAttribute('data-title') || 'YouTube';
    f.setAttribute('allow', ERLAUBT);
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('allowfullscreen', '');
    f.className = 'yt2-player';
    while (box.firstChild) box.removeChild(box.firstChild);
    box.appendChild(f);
    box.className += ' yt2-an';
    return true;
  }

  var boxen = document.querySelectorAll('.yt2');
  for (var i = 0; i < boxen.length; i++) {
    (function (box) {
      var a = box.querySelector('.yt2-start');
      if (!a) return;
      a.addEventListener('click', function (ev) {
        // Neuer Tab (Strg/Cmd/Umschalt, Mittelklick) bleibt der normale Link auf YouTube
        if (ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
        if (starten(box)) ev.preventDefault();
      });
    })(boxen[i]);
  }
})();
