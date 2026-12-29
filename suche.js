/* Website-Suche mit Kerstin und Miu. Erzeugt von ~/Skripte/website-suche/suche_bauen.py, nicht von Hand ändern.
   Alles läuft im Browser: Beim ersten Tippen lädt die Seite ihre eigene Suchliste. Diese Abrufe enthalten das Suchwort nicht,
   es landet auch nicht in der Adresse, in Cookies, localStorage oder sessionStorage. Treffer werden nur als Text eingesetzt, nie als HTML. */
(function () {
  'use strict';
  var wurzel = document.getElementById('kerstin-suche');
  if (!wurzel || !window.fetch) { if (wurzel) wurzel.parentNode.removeChild(wurzel); return; }
  var EN = document.documentElement.lang === 'en', SPRACHE = EN ? 'en' : 'de', JE_SEITE = 8;
  var T = EN ? {
    feld: 'Search this website', platz: 'Ask Kerstin …', leeren: 'Clear the field', mehr: 'Show more', imText: 'Look also inside the texts',
    ruhe: 'Kerstin searches. Behind it is no AI, only a well sorted list. It runs only in your browser.',
    laedt: 'One moment, Commander. I open the list.', fehler: 'The list does not load, Commander. Please try it again later.',
    nichts: 'I have found nothing, Commander. Miu has looked also.', abschnitt: 'Section: ', erwaehnt: 'Mentioned in the text',
    aehnlich: 'I do not have this word, Commander. But I have found something similar.',
    zahlen: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
    treffer: function (n, z) { return 'I have found ' + z + (n === 1 ? ' page' : ' pages') + ', Commander.' + (n > JE_SEITE ? ' The best eight come first.' : ''); }
  } : {
    feld: 'Website durchsuchen', platz: 'Kerstin fragen …', leeren: 'Feld leeren', mehr: 'Mehr zeigen', imText: 'Auch in den Texten nachsehen',
    ruhe: 'Kerstin sucht. Keine KI dahinter, nur eine sortierte Liste. Läuft nur in deinem Browser.',
    laedt: 'Einen Moment, Commander. Ich hole die Liste.', fehler: 'Die Liste lädt nicht, Commander. Bitte später noch einmal versuchen.',
    nichts: 'Nichts gefunden, Commander. Miu hat auch nachgesehen.', abschnitt: 'Abschnitt: ', erwaehnt: 'Im Text erwähnt',
    aehnlich: 'Das Wort kenne ich nicht, Commander. Aber etwas Ähnliches habe ich gefunden.',
    zahlen: ['', 'Ein', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn', 'Elf', 'Zwölf'],
    treffer: function (n, z) { return z + ' Treffer, Commander.' + (n > JE_SEITE ? ' Die besten acht zuerst.' : ''); }
  };
  /* Aktienseite (data-nur="analysen"): Es zählt nur, was dort in der Liste verlinkt ist. Eine neue Analyse ist damit von selbst dabei. */
  var NUR = null, AKTIE = {};
  if (wurzel.getAttribute('data-nur') === 'analysen') {
    NUR = {};
    Array.prototype.forEach.call(document.querySelectorAll('.article-list a'), function (a, n) { NUR[a.pathname] = n + 1; });
    if (EN) {
      T.feld = 'Search the stock analyses'; T.platz = 'Company, ticker or topic …';
      T.ruhe = 'Kerstin searches the analyses. Behind it is no AI. It runs only in your browser.';
      T.nichts = 'I have no analysis about this, Commander. You can suggest one directly below.';
      T.nurErwaehnt = 'I have no own analysis about this, Commander. It is only mentioned here.';
      T.treffer = function (n, z) { return 'I have found ' + z + (n === 1 ? ' analysis' : ' analyses') + ', Commander.' + (n > JE_SEITE ? ' The best eight come first.' : ''); };
      T.beides = function (z, n, zn) { return 'I have found ' + z + (z === 'one' ? ' analysis' : ' analyses') + ' and ' + zn + (n === 1 ? ' mention' : ' mentions') + ', Commander.'; };
      T.vielleicht = 'This could fit, Commander.';
      T.alle = function (n) { return 'These are all ' + n + ' analyses, Commander.'; };
    } else {
      T.feld = 'Aktienanalysen durchsuchen'; T.platz = 'Firma, Kürzel oder Thema …';
      T.ruhe = 'Kerstin durchsucht die Analysen. Keine KI dahinter. Läuft nur in deinem Browser.';
      T.nichts = 'Dazu habe ich keine Analyse, Commander. Vorschlagen können Sie eine direkt hier drunter.';
      T.nurErwaehnt = 'Eine eigene Analyse habe ich dazu nicht, Commander. Erwähnt wird es nur hier.';
      T.treffer = function (n, z) { return (n === 1 ? 'Eine Analyse' : z + ' Analysen') + ', Commander.' + (n > JE_SEITE ? ' Die besten acht zuerst.' : ''); };
      T.beides = function (z, n, zn) { return (z === 'Ein' ? 'Eine Analyse' : z + ' Analysen') + ' und ' + (n === 1 ? 'eine Erwähnung' : zn.toLowerCase() + ' Erwähnungen') + ', Commander.'; };
      T.vielleicht = 'Das könnte passen, Commander.';
      T.alle = function (n) { return 'Das sind alle ' + n + ' Analysen, Commander.'; };
    }
  }
  var FUELL = {};
  (EN ? 'a about all also am an and any are as at be been but by can do does for from get has have how i if in into is it its just me more my no not of on or our so that the their them then there these they this to use was we what when where which who why with without you your' : 'aber alle als also am an auch auf aus bei bin bis bist da damit dann das dass dein deine deinen deiner dem den denn der des dich die dies diese dieser dir doch dort du durch ein eine einem einen einer eines er es etwas fuer gibt haben hat hier ich ihr im immer in ist ja kann kannst kein keine man mehr mein meine mich mir mit muss nach nicht noch nur ob oder ohne sein sich sie sind so soll ueber um und uns unter vom von vor war warum was wann wenn wer werden wie will wir wird wo zu zum zur').split(' ').forEach(function (w) { FUELL[w] = 1; });
  /* „Roche Aktie“ meint auf der Aktienseite nur Roche, „Aktien“ allein meint alle */
  if (NUR) (EN ? 'all stock stocks share shares analysis analyses' : 'alle aktie aktien aktienanalyse aktienanalysen analyse analysen').split(' ').forEach(function (w) { FUELL[w] = AKTIE[w] = 1; });

  /* ---------- Aufbau ---------- */
  function neu(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text) e.textContent = text;
    return e;
  }
  function icon(pfade) {
    var h = neu('span');
    h.innerHTML = '<svg class="ks-icon" viewBox="0 0 24 24" aria-hidden="true">' + pfade + '</svg>';
    return h.firstChild;
  }
  var szene = wurzel.getAttribute('data-miu') === 'szene' ? document.querySelector('.vv-hero') : null;
  var feld = neu('div', 'ks-feld'), eingabe = neu('input', 'ks-eingabe'), lupe = neu('span', 'ks-lupe'), leeren = neu('button', 'ks-leeren');
  var zeile = neu('p', 'ks-kerstin'), liste = neu('ol', 'ks-liste'), mehr = neu('button', 'ks-mehr', T.mehr), imText = neu('button', 'ks-mehr', T.imText);
  wurzel.setAttribute('role', 'search');
  wurzel.setAttribute('aria-label', T.feld);
  /* kein name, kein Formular: Es gibt nichts, was abgeschickt werden könnte. spellcheck aus, weil manche Browser dafür Text verschicken. */
  [['type', 'text'], ['aria-label', T.feld], ['placeholder', T.platz], ['maxlength', '80'], ['autocomplete', 'off'], ['autocorrect', 'off'],
    ['autocapitalize', 'off'], ['spellcheck', 'false'], ['inputmode', 'search'], ['enterkeyhint', 'search'], ['aria-describedby', 'ks-kerstin']]
    .forEach(function (a) { eingabe.setAttribute(a[0], a[1]); });
  eingabe.value = '';
  lupe.appendChild(icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3l5.2 5.2"/>'));
  leeren.type = mehr.type = imText.type = 'button';
  leeren.setAttribute('aria-label', T.leeren);
  leeren.appendChild(icon('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'));
  leeren.hidden = liste.hidden = mehr.hidden = imText.hidden = true;
  zeile.id = 'ks-kerstin';
  zeile.setAttribute('role', 'status');
  feld.appendChild(eingabe); feld.appendChild(lupe); feld.appendChild(leeren);
  if (!szene) {
    var h = neu('div');
    h.innerHTML = '<svg class="ks-miu" viewBox="0 -21 52 45" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" shape-rendering="crispEdges"><g class="ks-liegt"><path fill="#6b4020" d="M41 21h5v1h-5zM38 22h12v1h-12z"/><path fill="#a9bab8" d="M44 18h2v1h-2z"/><path fill="#eaf4f2" d="M43 19h4v1h-4zM43 20h1v1h-1zM46 20h2v1h-2zM43 21h1v1h-1zM46 21h2v1h-2zM43 22h5v1h-5z"/><path fill="#7a4a26" d="M42 20h1v1h-1zM42 21h1v1h-1zM42 22h1v1h-1z"/><path fill="#00ffcc" d="M44 20h2v1h-2zM44 21h2v1h-2z"/></g><g class="ks-becher"><path fill="#7a4a26" d="M33 -5h4v1h-4z"/><path fill="#eaf4f2" d="M33 -4h4v1h-4zM33 -3h1v1h-1zM36 -3h1v1h-1zM33 -2h1v1h-1zM36 -2h1v1h-1zM33 -1h4v1h-4z"/><path fill="#a9bab8" d="M37 -4h1v1h-1zM38 -3h1v1h-1zM38 -2h1v1h-1zM37 -1h1v1h-1z"/><path fill="#00ffcc" d="M34 -3h2v1h-2zM34 -2h2v1h-2z"/></g><path fill="#434b54" d="M9 -4h2v1h-2zM9 -1h2v1h-2z"/><path fill="#9ba5ae" d="M9 -3h2v1h-2zM9 -2h2v1h-2zM9 0h2v1h-2z"/><path fill="#cdd5db" d="M9 1h2v1h-2z"/><g class="ks-tapp-ort"><g class="ks-tatze"><path fill="#434b54" d="M17 -4h2v1h-2zM17 -1h2v1h-2z"/><path fill="#9ba5ae" d="M17 -3h2v1h-2zM17 -2h2v1h-2zM17 0h2v1h-2z"/><path fill="#cdd5db" d="M17 1h2v1h-2z"/></g></g><g class="ks-pfote"><path fill="#434b54" d="M3 -2h1v1h-1zM6 -2h1v1h-1zM9 -2h1v1h-1zM12 -2h1v1h-1zM15 -2h1v1h-1zM18 -2h1v1h-1zM21 -2h1v1h-1zM24 -2h1v1h-1zM3 -1h1v1h-1zM6 -1h1v1h-1zM9 -1h1v1h-1zM12 -1h1v1h-1zM15 -1h1v1h-1zM18 -1h1v1h-1zM21 -1h1v1h-1zM24 -1h1v1h-1z"/><path fill="#9ba5ae" d="M4 -2h2v1h-2zM7 -2h2v1h-2zM10 -2h2v1h-2zM13 -2h2v1h-2zM16 -2h2v1h-2zM19 -2h2v1h-2zM22 -2h2v1h-2zM25 -2h1v1h-1zM4 -1h2v1h-2zM7 -1h2v1h-2zM10 -1h2v1h-2zM13 -1h2v1h-2zM16 -1h2v1h-2zM19 -1h2v1h-2zM22 -1h2v1h-2zM25 -1h1v1h-1z"/><path fill="#cdd5db" d="M26 -2h1v1h-1zM26 -1h1v1h-1z"/></g><path fill="#434b54" d="M7 -8h2v1h-2zM11 -8h2v1h-2zM7 -7h2v1h-2zM11 -7h2v1h-2zM15 -7h1v1h-1zM5 -6h2v1h-2zM9 -6h2v1h-2zM13 -6h2v1h-2zM17 -6h2v1h-2zM4 -5h2v1h-2zM8 -5h2v1h-2zM12 -5h2v1h-2zM16 -5h2v1h-2zM3 -4h2v1h-2zM7 -4h2v1h-2zM11 -4h2v1h-2zM15 -4h2v1h-2zM3 -3h2v1h-2zM7 -3h2v1h-2zM11 -3h2v1h-2zM15 -3h2v1h-2zM1 -2h3v1h-3zM5 -2h2v1h-2zM8 -2h2v1h-2zM11 -2h2v1h-2zM14 -2h2v1h-2zM2 -1h2v1h-2zM5 -1h2v1h-2zM8 -1h2v1h-2zM11 -1h2v1h-2zM14 -1h2v1h-2z"/><path fill="#9ba5ae" d="M9 -8h2v1h-2zM13 -8h1v1h-1zM5 -7h2v1h-2zM9 -7h2v1h-2zM13 -7h2v1h-2zM16 -7h1v1h-1zM3 -6h2v1h-2zM7 -6h2v1h-2zM11 -6h2v1h-2zM15 -6h2v1h-2zM2 -5h2v1h-2zM6 -5h2v1h-2zM10 -5h2v1h-2zM14 -5h2v1h-2zM18 -5h1v1h-1zM2 -4h1v1h-1zM5 -4h2v1h-2zM9 -4h2v1h-2zM13 -4h2v1h-2zM17 -4h2v1h-2zM1 -3h2v1h-2zM5 -3h2v1h-2zM9 -3h2v1h-2zM13 -3h2v1h-2zM17 -3h2v1h-2zM4 -2h1v1h-1zM7 -2h1v1h-1zM10 -2h1v1h-1zM13 -2h1v1h-1zM17 -2h2v1h-2zM1 -1h1v1h-1zM4 -1h1v1h-1zM7 -1h1v1h-1zM10 -1h1v1h-1zM13 -1h1v1h-1zM17 -1h2v1h-2z"/><path fill="#cdd5db" d="M16 -2h1v1h-1zM16 -1h1v1h-1z"/><g class="ks-ohr"><path fill="#434b54" d="M28 -10h1v1h-1zM26 -9h1v1h-1zM28 -9h1v1h-1z"/><path fill="#9ba5ae" d="M27 -9h1v1h-1z"/></g><path fill="#434b54" d="M17 -10h1v1h-1zM17 -9h1v1h-1zM19 -9h1v1h-1zM17 -8h1v1h-1zM21 -8h4v1h-4zM28 -8h1v1h-1zM17 -7h1v1h-1zM20 -7h1v1h-1zM25 -7h1v1h-1zM28 -7h1v1h-1zM17 -6h1v1h-1zM19 -6h1v1h-1zM22 -6h2v1h-2zM26 -6h1v1h-1zM28 -6h1v1h-1zM17 -4h1v1h-1zM28 -4h1v1h-1zM17 -3h1v1h-1zM28 -3h1v1h-1zM18 -2h1v1h-1zM27 -2h1v1h-1zM19 -1h1v1h-1zM26 -1h1v1h-1z"/><path fill="#9ba5ae" d="M18 -9h1v1h-1zM19 -8h2v1h-2zM25 -8h2v1h-2zM18 -7h2v1h-2zM21 -7h4v1h-4zM26 -7h2v1h-2zM18 -6h1v1h-1zM20 -6h2v1h-2zM24 -6h2v1h-2zM27 -6h1v1h-1zM17 -5h12v1h-12zM18 -4h1v1h-1zM22 -4h2v1h-2zM27 -4h1v1h-1zM18 -3h4v1h-4zM24 -3h4v1h-4zM19 -2h2v1h-2zM25 -2h2v1h-2zM20 -1h1v1h-1zM25 -1h1v1h-1z"/><path fill="#7d6a70" d="M18 -8h1v1h-1zM27 -8h1v1h-1z"/><path fill="#14181c" d="M19 -4h3v1h-3zM24 -4h3v1h-3z"/><path fill="#5f686f" d="M22 -3h2v1h-2z"/><path fill="#f6f9fa" d="M21 -2h4v1h-4zM21 -1h4v1h-4z"/><g class="ks-auge"><path fill="#59d86b" d="M24 -5h1v1h-1zM26 -5h1v1h-1zM24 -4h1v1h-1zM26 -4h1v1h-1z"/><path fill="#14181c" d="M25 -5h1v1h-1zM25 -4h1v1h-1z"/></g><path fill="#434b54" d="M0 -1h2v1h-2zM0 0h1v1h-1zM2 1h1v1h-1zM1 2h2v1h-2zM0 3h2v1h-2zM0 4h1v1h-1zM2 5h3v1h-3zM2 6h2v1h-2z"/><path fill="#9ba5ae" d="M2 -1h1v1h-1zM1 0h2v1h-2zM0 1h2v1h-2zM0 2h1v1h-1zM2 3h1v1h-1zM1 4h3v1h-3zM1 5h1v1h-1z"/><g class="ks-z" fill="#d7e6ff"><path d="M28 -15h4v1h-4zM30 -14h1v1h-1zM29 -13h1v1h-1zM28 -12h4v1h-4z"/><path d="M34 -21h5v1h-5zM37 -20h1v1h-1zM36 -19h1v1h-1zM35 -18h1v1h-1zM34 -17h5v1h-5z"/></g></svg>';
    feld.appendChild(h.firstChild);
  }
  [feld, zeile, liste, mehr, imText].forEach(function (e) { wurzel.appendChild(e); });
  var miu = szene || feld.querySelector('.ks-miu');
  function kerstin(satz) {
    var voll = satz || T.ruhe;
    if (zeile.getAttribute('data-satz') === voll) return;
    zeile.setAttribute('data-satz', voll);
    zeile.textContent = '';
    if (satz) { zeile.appendChild(neu('strong', 'ks-name', 'Kerstin: ')); }
    zeile.appendChild(document.createTextNode(voll));
  }
  kerstin('');
  wurzel.hidden = false;

  /* ---------- Listen laden ---------- */
  var kopf = null, woerter = null, laden = {}, dabei = null, nameWorte = {};
  function hole(datei, frisch) {
    return fetch('/suche/' + datei + '.json', { cache: frisch ? 'reload' : 'default', credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function (r) {
      if (!r.ok) throw new Error('Status ' + r.status);
      return r.json();
    });
  }
  function einmal(name, holen) {
    if (!laden[name]) laden[name] = holen().catch(function (e) { laden[name] = null; throw e; });
    return laden[name];
  }
  function kopfFertig(d) {
    dabei = null;
    kopf = { stand: d.stand, seiten: d.seiten.map(function (s, n) {
      var namen = s[6] || '';                    /* „Exxon, XOM | Chevron, CVX“ */
      if (NUR) s[4] += ' ' + (s[5] || '') + ' ' + namen;      /* Land und Branche, stören in der Suche über die ganze Website */
      return { nr: n, url: s[0], titel: s[1], text: s[2], koepfe: s[3], fTitel: falten(s[1]), fWort: falten(s[4]), fText: falten(s[2]), fKoepfe: s[3].map(falten),
        namen: namen ? namen.split('|').map(function (f) { return f.split(',').map(falten); }) : [], eng: (falten(s[1]) + '|' + falten(s[4])).replace(/ /g, '') };
    }).filter(function (s) { return !NUR || NUR[s.url]; }) };
    nameWorte = {};
    kopf.seiten.forEach(function (s) { s.namen.join(' ').split(/[ ,]+/).forEach(function (w) { nameWorte[w] = 1; }); });
  }
  function ladeKopf() {
    return einmal('kopf', function () {
      return hole(SPRACHE).then(function (d) { return NUR && !d.seiten.some(function (s) { return s[6]; }) ? hole(SPRACHE, true) : d; }).then(kopfFertig);      /* alte Liste ohne Namen im Zwischenspeicher */
    });
  }
  /* Seitennummern (je zwei Zeichen) auf die Seiten kürzen, in denen gesucht wird */
  function nurDabei(nummern) {
    if (!NUR) return nummern;
    if (!dabei) { dabei = {}; kopf.seiten.forEach(function (s) { dabei[s.nr] = 1; }); }
    return (nummern.match(/../g) || []).filter(function (n) { return dabei[parseInt(n, 36)]; }).join('');
  }
  function ladeWoerter() {
    return einmal('woerter', function () {
      return hole(SPRACHE + '-text').then(function (d) {
        if (d.stand === kopf.stand) return d;
        /* Die Website wurde gerade erneuert und eine der Listen kam noch aus dem Zwischenspeicher */
        return Promise.all([hole(SPRACHE, true), hole(SPRACHE + '-text', true)]).then(function (b) {
          if (b[0].stand !== b[1].stand) throw new Error('Stand');
          kopfFertig(b[0]);
          return b[1];
        });
      }).then(function (d) {
        woerter = d.woerter.split('\n').map(function (z) {
          var t = z.split(' '), s = t[1].split('.');
          return [t[0], nurDabei(s[0]), nurDabei(s[1] || '')];
        }).filter(function (w) { return w[1] || w[2]; });
      });
    });
  }

  /* ---------- Suchen ---------- */
  function falten(s) {
    if (s.normalize) s = s.normalize('NFC');           /* aus PDFs kopiert steht ü oft als u plus Punkte */
    s = s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    /* bitcoin's wird bitcoin, don't wird dont, S&P wird sp, P/E wird pe */
    s = s.replace(/['‘’]s(?![a-z0-9])/g, '').replace(/['‘’]/g, '').replace(/(^|[^a-z0-9])([a-z])[&\/.]([a-z])(?![a-z0-9])/g, '$1$2$3');
    return ' ' + s.replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  }
  /* 1 = ganzes Wort, .75 = Wortanfang, .45 = mitten im Wort (erst ab vier Buchstaben, sonst steckt „tor“ in „Investor“).
     Einzelne Buchstaben und Zahlen bis 99 zählen nur als ganzes Wort, zwei Buchstaben auch, wenn danach noch ein Wort kommt (P/E ratio) */
  var NUR_GANZ = /^(.|\d\d)$/;
  function guete(text, wort, genau) {
    if (text.indexOf(' ' + wort + ' ') >= 0) return 1;
    if (genau || NUR_GANZ.test(wort)) return 0;
    if (text.indexOf(' ' + wort) >= 0) return .75;
    return wort.length > 3 && text.indexOf(wort) >= 0 ? .45 : 0;
  }
  function kopfPunkte(s, wort, genau) {
    var p = Math.max(10 * guete(s.fTitel, wort, genau), 9 * guete(s.fWort, wort, genau), 3 * guete(s.fText, wort, genau), wort.length > 6 && s.eng.indexOf(wort) >= 0 ? 5 : 0), k = 0, wo = -1, n = 0;
    s.fKoepfe.forEach(function (t, nr) {
      var g = guete(t, wort, genau);
      if (g) n++;
      if (g > k) { k = g; wo = nr; }
    });
    return { punkte: Math.max(p, 4 * k) + Math.min(n, 4) * .4, stelle: wo, imTitel: guete(s.fTitel, wort, genau) > 0 };
  }
  function textPunkte(wort, genau) {
    var aus = {}, ganz = genau || NUR_GANZ.test(wort);
    woerter.forEach(function (w) {
      var g = w[0] === wort ? 1 : ganz ? 0 : w[0].indexOf(wort) === 0 ? .75 : wort.length > 3 && w[0].indexOf(wort) > 0 ? .45 : 0, j, nr;
      if (!g) return;
      for (j = 0; j < w[1].length; j += 2) { nr = parseInt(w[1].substr(j, 2), 36); aus[nr] = Math.max(aus[nr] || 0, 2 * g); }
      for (j = 0; j < w[2].length; j += 2) { nr = parseInt(w[2].substr(j, 2), 36); aus[nr] = Math.max(aus[nr] || 0, g); }
    });
    return aus;
  }
  /* „graphene os“ oder „multi sig“: getrennt getippt, auf der Website ein Wort */
  function verbinden(worte, auchTexte) {
    var aus = [], n, eins;
    function bekannt(w) {
      return kopf.seiten.some(function (s) { return (s.fTitel + s.fWort + s.fKoepfe.join('')).indexOf(' ' + w + ' ') >= 0; }) || !!auchTexte && woerter.some(function (b) { return b[0] === w; });
    }
    for (n = 0; n < worte.length; n++) {
      eins = worte[n] + (worte[n + 1] || '');
      if (worte[n + 1] && eins.length > (auchTexte ? 3 : 5) && bekannt(eins)) { aus.push(eins); n++; } else aus.push(worte[n]);
    }
    return aus;
  }
  function zerlegen(frage) {
    var alle = falten(frage).trim().replace(/(^| )([a-z]) ([a-z])(?= |$)/g, '$1$2$3').split(' ').filter(Boolean), ohne = alle.filter(function (w) { return !FUELL[w]; });
    if (!ohne.length && alle.some(function (w) { return AKTIE[w]; })) return alle.filter(function (w) { return AKTIE[w]; });
    return (ohne.length ? ohne : alle).slice(0, 8);
  }
  function suche(worte, mitText) {
    var phrase = ' ' + worte.join(' ') + ' ', kurz = worte.map(function (w, n) { return w.length < 3 && n < worte.length - 1; });
    var texte = mitText ? worte.map(function (w, n) { return textPunkte(w, kurz[n]); }) : null, treffer = [];
    kopf.seiten.forEach(function (s) {
      var summe = 0, stelle = -1, nurText = true, alle = worte.every(function (w, n) {
        var k = kopfPunkte(s, w, kurz[n]), t = texte ? texte[n][s.nr] || 0 : 0;
        if (k.punkte) { nurText = false; if (stelle < 0 && !k.imTitel) stelle = k.stelle; }
        summe += Math.max(k.punkte, t);
        return k.punkte || t;
      });
      if (!alle) return;
      if (worte.length > 1) summe += s.fTitel.indexOf(phrase) >= 0 ? 6 : (s.fWort + '|' + s.fKoepfe.join('|')).indexOf(phrase) >= 0 ? 3 : 0;
      treffer.push({ seite: s, punkte: summe, stelle: stelle, nurText: nurText });
    });
    return treffer.sort(function (a, b) { return b.punkte - a.punkte || a.seite.nr - b.seite.nr; });
  }
  /* Mit den Texten. „bip 39“ sucht dabei auch als „bip39“, es gilt, was mehr findet */
  function tief(worte) {
    var getrennt = suche(worte, true), eins = verbinden(worte, true), zusammen = eins.length < worte.length ? suche(eins, true) : [];
    return zusammen.length > getrennt.length ? zusammen : getrennt;
  }
  /* ---------- Aktienseite ----------
     Eine eigene Analyse ist es, wenn die Frage einen eingetragenen Namen der Seite enthält („Dividende Google“) oder alle Wörter im Kopf der Seite stehen
     (Titel, Suchwörter, Beschreibung, Überschriften). Alles andere ist eine Erwähnung: „Deutsche Bank“ ist nicht Munich Re, „Intel“ nicht „Intelligenz“. */
  function firmen(s, passt) { return s.namen.filter(function (firma) { return firma.some(passt); }).length; }
  /* Mine und Minen, Phosphate und Phosphat, commodity und commodities */
  function formen(w) {
    var aus = [w];
    if (w.length < 4 || /\d/.test(w)) return aus;
    ['e', 'en', 'n', 'er', 'es', 's'].forEach(function (e) {
      aus.push(w + e);
      if (w.length - e.length > 3 && w.slice(-e.length) === e) aus.push(w.slice(0, -e.length));
    });
    if (/y$/.test(w)) aus.push(w.slice(0, -1) + 'ies');
    if (/ies$/.test(w)) aus.push(w.slice(0, -3) + 'y');
    return aus;
  }
  function themaPunkte(s, w) {
    var best = { punkte: 0, stelle: -1, imTitel: false };
    /* „Chemie“ findet „Bauchemie“, aber „Eaton“ nicht „Wheaton“ */
    function ende(t) { return w.length > 4 && t.indexOf(w + ' ') >= 0 && t.split(' ').some(function (x) { return x.length > w.length && x.slice(-w.length) === w && !nameWorte[x]; }); }
    formen(w).forEach(function (f) { var k = kopfPunkte(s, f, true); if (k.punkte > best.punkte) best = k; });
    if (!best.punkte && (ende(s.fTitel + s.fWort) || ende(s.fText))) best = { punkte: ende(s.fTitel + s.fWort) ? 4 : 2, stelle: -1, imTitel: true };
    if (!best.punkte) s.fKoepfe.forEach(function (t, nr) { if (!best.punkte && ende(t)) best = { punkte: 2, stelle: nr, imTitel: false }; });
    return best;
  }
  /* „cash flow“ und „cashflow“: beide Schreibweisen zählen */
  function schreibweisen(worte) { var eins = verbinden(worte, !!woerter); return eins.length < worte.length ? [worte, eins] : [worte]; }
  function ordnen(treffer) { return treffer.sort(function (a, b) { return b.punkte - a.punkte || NUR[a.seite.url] - NUR[b.seite.url]; }); }
  /* Sammelt je Seite das Beste aus allen Schreibweisen. punkte(s, w, n, worte) = 0 heißt: Das Wort fehlt, die Seite zählt nicht. */
  function sammeln(worte, punkte, nurText) {
    var aus = [];
    kopf.seiten.forEach(function (s) {
      var best = null;
      schreibweisen(worte).forEach(function (v) {
        var summe = 0, stelle = -1, text = true;
        if (!v.every(function (w, n) { var k = punkte(s, w, n, v); if (!k.text) text = false; if (stelle < 0 && !k.imTitel) stelle = k.stelle; summe += k.punkte; return k.punkte; })) return;
        if (v.length > 1 && (s.fTitel + '|' + s.fWort + '|' + s.fKoepfe.join('|')).indexOf(' ' + v.join(' ') + ' ') >= 0) summe += 6;
        if (!best || summe > best.punkte) best = { seite: s, punkte: summe, stelle: nurText ? -1 : stelle, nurText: nurText || text };
      });
      if (best) aus.push(best);
    });
    return ordnen(aus);
  }
  function eigeneAnalysen(worte) {
    var aus = [], frage = ' ' + worte.join(' ') + ' ';
    kopf.seiten.forEach(function (s) {
      var n = firmen(s, function (name) { return frage.indexOf(name) >= 0; }), stelle = -1, summe = 0;
      /* mehr genannte Firmen zuerst, bei einer Firma die Einzelanalyse vor dem Vergleich */
      if (!n) return;
      worte.forEach(function (w) { var k = themaPunkte(s, w); summe += k.punkte; if (stelle < 0 && !k.imTitel) stelle = k.stelle; });
      aus.push({ seite: s, stelle: stelle, nurText: false, punkte: 1000 * n - 100 * s.namen.length + summe });
    });
    return aus.length ? ordnen(aus) : sammeln(worte, themaPunkte, false);
  }
  /* Seitennummern mit Punkten für ein Wort in den Texten, anfang = auch als Wortanfang */
  function textFinder(anfang) {
    var merker = {};
    return function (s, w) {
      if (!woerter) return 0;
      if (!merker[w]) {
        merker[w] = {};
        formen(w).forEach(function (f) { var p = textPunkte(f, true); Object.keys(p).forEach(function (nr) { merker[w][nr] = Math.max(merker[w][nr] || 0, p[nr]); }); });
        if (anfang && w.length > 5) woerter.forEach(function (b) { if (b[0].indexOf(w) === 0) ((b[1] + b[2]).match(/../g) || []).forEach(function (nr) { nr = parseInt(nr, 36); merker[w][nr] = merker[w][nr] || .5; }); });
      }
      return merker[w][s.nr] || 0;
    };
  }
  function erwaehnungen(worte, eigene) {
    var schon = {}, imText = textFinder(false);
    eigene.forEach(function (t) { schon[t.seite.nr] = 1; });
    return sammeln(worte, function (s, w) { return { punkte: Math.max(themaPunkte(s, w).punkte, imText(s, w)), stelle: -1, imTitel: true }; }, true).filter(function (t) { return !schon[t.seite.nr]; });
  }
  /* Noch nicht fertig getippt oder nur der Anfang eines längeren Wortes: „Versich“, „Atomkraft“. Das könnte passen, mehr behauptet Kerstin nicht.
     Beginnt ein Firmenname so („Berksh“), geht der vor. */
  function nameBeginnt(worte) {
    var frage = ' ' + worte.join(' ');
    return frage.length < 4 ? [] : ordnen(kopf.seiten.filter(function (s) { return firmen(s, function (name) { return name.indexOf(frage) === 0; }); }).map(function (s) {
      return { seite: s, stelle: -1, nurText: false, punkte: -s.namen.length };
    }));
  }
  function angefangen(worte) {
    var namen = nameBeginnt(worte), imText = textFinder(true);
    return namen.length ? namen : sammeln(worte, function (s, w, n, v) {
      var k = themaPunkte(s, w), t;
      if (!k.punkte && w.length > (n < v.length - 1 ? 3 : 2)) [s.fTitel + s.fWort + s.fText].concat(s.fKoepfe).forEach(function (kopfText, nr) {
        if (!k.punkte && guete(kopfText, w) >= .75) k = { punkte: nr ? 1 : 3, stelle: nr - 1, imTitel: !nr };
      });
      if (!k.punkte && (t = imText(s, w))) k = { punkte: t, stelle: -1, imTitel: true, text: true };
      return k;
    }, false);
  }
  /* Abstand zweier Wörter (vertauschte Nachbarn zählen als ein Fehler), bricht über max ab */
  function abstand(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var vor = [], alt = [], j, z, k, neu2, klein;
    for (j = 0; j <= b.length; j++) alt[j] = j;
    for (z = 1; z <= a.length; z++) {
      neu2 = [z]; klein = z;
      for (j = 1; j <= b.length; j++) {
        k = Math.min(alt[j] + 1, neu2[j - 1] + 1, alt[j - 1] + (a[z - 1] === b[j - 1] ? 0 : 1));
        if (z > 1 && j > 1 && a[z - 1] === b[j - 2] && a[z - 2] === b[j - 1]) k = Math.min(k, vor[j - 2] + 1);
        neu2[j] = k; if (k < klein) klein = k;
      }
      if (klein > max) return max + 1;
      vor = alt; alt = neu2;
    }
    return alt[b.length];
  }
  /* Tippfehler: für jedes unbekannte Wort das nächste bekannte. Wörter aus Titeln gehen vor Wörtern aus den Texten.
     Zahlen bleiben, wie sie sind: Wer 2023 sucht, meint nicht 2020. */
  function berichtigen(worte) {
    var kopfWorte = {}, geaendert = false;
    /* Aktienseite: nur Titel, Namen und Suchwörter, sonst würde aus „Visa“ ein „via“ */
    kopf.seiten.forEach(function (s) { (s.fTitel + s.fWort + (NUR ? '' : s.fText + s.fKoepfe.join(''))).split(' ').forEach(function (w) { if (w.length > (NUR ? 3 : 2) && !(NUR && FUELL[w])) kopfWorte[w] = 1; }); });
    if (NUR) Object.keys(AKTIE).forEach(function (w) { kopfWorte[w] = 1; });
    var bekannt = Object.keys(kopfWorte), aus = worte.map(function (w) {
      if (w.length < 4 || /^\d+$/.test(w) || bekannt.some(function (b) { return b.indexOf(w) >= 0; }) || woerter.some(function (b) { return b[0].indexOf(w) >= 0; })) return w;
      var max = w.length < 8 ? 1 : 2, best = max + 1, wort = w;
      function pruefe(b) { var d = abstand(w, b, Math.min(max, best)); if (d < best) { best = d; wort = b; } }
      bekannt.forEach(pruefe);
      if (best > 1 && !NUR) woerter.forEach(function (b) { pruefe(b[0]); });
      if (wort !== w) geaendert = true;
      return wort;
    });
    return geaendert ? aus : null;
  }

  /* ---------- Anzeigen ---------- */
  var gezeigt = 0, aktuell = [], uhr = 0, warte = 0, mitTexten = false;
  var gezeigtZu = null, springen = false;      /* zu welcher Eingabe die Liste gehört; Enter gedrückt, bevor sie fertig war */
  function eintrag(t) {
    var li = neu('li'), a = neu('a'), s = t.seite;
    a.href = s.url;
    a.appendChild(neu('span', 'ks-titel', s.titel));
    if (t.stelle >= 0) a.appendChild(neu('span', 'ks-stelle', T.abschnitt + s.koepfe[t.stelle]));
    else if (t.nurText) a.appendChild(neu('span', 'ks-stelle', T.erwaehnt));
    if (s.text) a.appendChild(neu('span', 'ks-text', s.text));
    li.appendChild(a);
    return li;
  }
  function weitere() {
    var ab = gezeigt;
    aktuell.slice(gezeigt, gezeigt + JE_SEITE).forEach(function (t) { liste.appendChild(eintrag(t)); });
    gezeigt = Math.min(aktuell.length, gezeigt + JE_SEITE);
    mehr.hidden = gezeigt >= aktuell.length;
    return liste.children[ab];
  }
  function zeigen(treffer, satz, texteAnbieten, vorlaeufig) {
    var drin = liste.contains(document.activeElement);
    aktuell = treffer; gezeigt = 0;
    liste.textContent = '';
    weitere();
    liste.hidden = !treffer.length;
    imText.hidden = !texteAnbieten;
    kerstin(satz);
    if (vorlaeufig) { if (drin) eingabe.focus(); return; }
    if (springen || drin) (liste.querySelector('a') || eingabe).focus();
    springen = false; gezeigtZu = eingabe.value;
    if (!treffer.length) reaktion('blinzel', 950);
  }
  function zahl(n) { return T.zahlen[n] || String(n); }
  function satzZu(n) { return n ? T.treffer(n, zahl(n)) : T.nichts; }
  function leer() { aktuell = []; gezeigt = 0; gezeigtZu = null; springen = false; liste.textContent = ''; liste.hidden = mehr.hidden = imText.hidden = true; kerstin(''); }
  function suchen() {
    var frage = eingabe.value, worte = zerlegen(frage);
    clearTimeout(warte);
    if (!worte.length && frage.trim()) { zeigen([], T.nichts, false); return; }      /* nur Zeichen, die in keiner Liste stehen */
    if (worte.join('').length < 2) { leer(); return; }
    if (!kopf) kerstin(T.laedt);
    function nochAktuell() { return eingabe.value === frage; }
    ladeKopf().then(function () {
      if (!nochAktuell()) return;
      if (NUR) return suchenAnalysen(worte, nochAktuell);
      worte = verbinden(worte);
      var ganz = mitTexten && woerter, treffer = ganz ? tief(worte) : suche(worte);
      if (treffer.length >= 3) { zeigen(treffer, satzZu(treffer.length), !ganz); return; }
      /* Dauert die zweite Liste, stehen solange die Treffer aus der ersten da, nicht die der vorigen Eingabe */
      if (!woerter) warte = setTimeout(function () { if (nochAktuell()) zeigen(treffer, T.laedt, false, true); }, 150);
      return ladeWoerter().then(function () {
        clearTimeout(warte);
        if (!nochAktuell()) return;
        treffer = tief(worte);
        var besser = treffer.length ? null : berichtigen(worte), aehnlich = besser ? suche(besser, true) : [];
        if (!treffer.length && !aehnlich.length && worte.length === 2 && (besser = berichtigen([worte.join('')]))) aehnlich = suche(besser, true);
        if (aehnlich.length) zeigen(aehnlich, T.aehnlich, false);
        else zeigen(treffer, satzZu(treffer.length), false);
      }, function (e) {
        clearTimeout(warte);
        /* Wortliste fehlt: lieber die wenigen Treffer aus der ersten Liste als gar keine */
        if (!treffer.length) throw e;
        if (nochAktuell()) zeigen(treffer, satzZu(treffer.length), false);
      });
    }).catch(function () { if (nochAktuell()) { leer(); kerstin(T.fehler); } });
  }

  /* Aktienseite: Eine eigene Analyse reicht, Erwähnungen in den anderen zeigt der Knopf. Sonst entscheiden die Texte. */
  function suchenAnalysen(worte, nochAktuell) {
    function nurAktie(liste) { return liste.every(function (w) { return AKTIE[w]; }); }
    function alle(satz) { zeigen(ordnen(kopf.seiten.map(function (s) { return { seite: s, stelle: -1, punkte: 0 }; })), satz, false); }
    function aehnliche(besser) {
      if (!besser) return [];
      besser = besser.filter(function (w) { return !AKTIE[w]; });
      var treffer = eigeneAnalysen(besser);
      return treffer.length ? treffer : angefangen(besser);
    }
    if (nurAktie(worte)) { alle(T.alle(kopf.seiten.length)); return; }
    var eigene = eigeneAnalysen(worte), halb;
    if (eigene.length && !mitTexten) { zeigen(eigene, satzZu(eigene.length), true); return; }
    halb = eigene.length ? eigene : nameBeginnt(worte);
    if (halb.length && !mitTexten) { zeigen(halb, T.vielleicht, true); return; }
    if (!halb.length) halb = angefangen(worte);
    if (!woerter) warte = setTimeout(function () { if (nochAktuell()) zeigen(halb, T.laedt, false, true); }, 150);
    return ladeWoerter().then(function () {
      clearTimeout(warte);
      if (!nochAktuell()) return;
      eigene = eigeneAnalysen(worte);
      var nur = erwaehnungen(worte, eigene), z = zahl(eigene.length), besser;
      if (eigene.length) { zeigen(eigene.concat(nur), nur.length ? T.beides(z, nur.length, zahl(nur.length)) : satzZu(eigene.length), false); return; }
      halb = nameBeginnt(worte);
      if (nur.length) { nur = erwaehnungen(worte, halb); zeigen(halb.concat(nur), halb.length ? T.vielleicht : T.nurErwaehnt, false); return; }
      if (!halb.length) halb = angefangen(worte);
      if (halb.length) { zeigen(halb, T.vielleicht, false); return; }
      besser = berichtigen(worte);
      if (besser && nurAktie(besser)) { alle(T.aehnlich); return; }
      halb = aehnliche(besser);
      if (!halb.length && worte.length === 2) halb = aehnliche(berichtigen([worte.join('')]));
      zeigen(halb, halb.length ? T.aehnlich : T.nichts, false);
    }, function (e) {
      clearTimeout(warte);
      if (!halb.length) throw e;
      if (nochAktuell()) zeigen(halb, eigene.length ? satzZu(eigene.length) : T.vielleicht, false);
    });
  }

  /* ---------- Miu ---------- */
  var KL = szene ? 'vv-' : 'ks-', wachBis = 0, zeiten = {}, messer = null;
  function klasse(name, an) { if (miu) miu.classList[an ? 'add' : 'remove'](KL + name); }
  function reaktion(name, dauer) {
    if (!miu || Date.now() < wachBis) return;
    clearTimeout(zeiten[name]);
    klasse(name, false);
    miu.getBoundingClientRect();           /* sonst startet die Bewegung nicht neu */
    klasse(name, true);
    zeiten[name] = setTimeout(function () { klasse(name, false); }, dauer);
  }
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function aufwachen() {
    if (!miu || wachBis || ruhig) return;
    wachBis = Date.now() + 2600;
    klasse('wach', true);
    setTimeout(function () { klasse('verschuettet', true); klasse('wach', false); }, 2600);
  }
  /* Die Vorderpfote tappt nach dem Cursor, sobald er in Reichweite kommt: Textbreite bis zum Cursor in Pixelkästchen zu je 3 px.
     Brust und Kopf beginnen bei Kästchen 17, weiter links hinge die Pfote am Hinterbein. */
  function tappen() {
    if (szene || ruhig || Date.now() < wachBis) return;
    if (!messer) { messer = document.createElement('canvas').getContext('2d'); messer.font = getComputedStyle(eingabe).font || '17px Arial'; }
    var x = 18 + messer.measureText(eingabe.value.slice(0, eingabe.selectionStart || 0)).width - eingabe.scrollLeft, k = Math.round(x / 3) - 1;
    if (k < 13 || k > 27) return;
    miu.querySelector('.ks-tapp-ort').style.transform = 'translateX(' + (Math.max(17, k) - 17) + 'px)';
    reaktion('tapp', 260);
  }

  /* ---------- Bedienung ---------- */
  eingabe.addEventListener('input', function () {
    var da = !!eingabe.value;
    leeren.hidden = !da; lupe.hidden = da;
    mitTexten = springen = false;
    clearTimeout(uhr); clearTimeout(warte);
    if (!da) { leer(); return; }
    if (wachBis) { reaktion('zuck', 360); tappen(); } else aufwachen();
    ladeKopf().catch(function () {});
    uhr = setTimeout(suchen, 220);
  });
  function leermachen() { eingabe.value = ''; leeren.hidden = true; lupe.hidden = false; clearTimeout(uhr); clearTimeout(warte); leer(); eingabe.focus(); }
  leeren.addEventListener('click', leermachen);
  mehr.addEventListener('click', function () { var li = weitere(); if (li) li.firstChild.focus(); });
  imText.addEventListener('click', function () {
    mitTexten = true; imText.hidden = true;
    if (!woerter) kerstin(T.laedt);
    ladeWoerter().then(suchen, function () { imText.hidden = false; kerstin(T.fehler); });
    eingabe.focus();
  });
  wurzel.addEventListener('keydown', function (e) {
    var links = liste.querySelectorAll('a'), nr = Array.prototype.indexOf.call(links, document.activeElement), los = document.activeElement === eingabe && (e.key === 'Enter' || e.key === 'ArrowDown');
    if (e.key === 'Escape' && eingabe.value) { e.preventDefault(); leermachen(); }
    else if (los && eingabe.value && gezeigtZu !== eingabe.value) { e.preventDefault(); springen = true; clearTimeout(uhr); suchen(); }
    else if (los && links[0]) { e.preventDefault(); links[0].focus(); }
    else if (e.key === 'ArrowDown' && nr >= 0 && links[nr + 1]) { e.preventDefault(); links[nr + 1].focus(); }
    else if (e.key === 'ArrowUp' && nr >= 0) { e.preventDefault(); (nr ? links[nr - 1] : eingabe).focus(); }
  });
})();
