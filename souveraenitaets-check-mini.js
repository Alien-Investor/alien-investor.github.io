/* Mini-Souveränitäts-Check: sieben Fragen, eine je Bereich, als Kasten auf Startseite und Blog.
   Läuft nur im Browser, sendet nichts, speichert nichts (kein Cookie, kein localStorage, kein Netz).
   Vorlage für check_online_bauen.py, das __DATEN__ durch die Texte beider Sprachen ersetzt und das Ergebnis als
   /souveraenitaets-check-mini.js ins Website-Repo schreibt. Nicht von Hand in der Website ändern.
   Der Kasten (#souveraenitaets-mini, data-lang="de" oder "en") steht in der Seite, ohne Skript zeigt er nur den Link. */
(function () {
  'use strict';
  var ALLE = {"de":{"ui":{"mini_pos":"Frage {n} von {total} · {b}","ja":"Ja","nein":"Nein","zurueck":"Zurück","skip":"Betrifft mich nicht","mini_ergebnis":"{n} von {m} mit Ja.","mini_nichts":"Du hast alle Fragen ausgelassen. Beantworte mindestens eine, dann zeigt dir der Check deinen Stand.","ausgelassen":"ausgelassen","mini_luecke":"Dein Startpunkt: {b}.","mini_passt":"Passt dazu:","mini_alles":"Alles mit Ja. Der volle Check prüft jeden Bereich mit fünf Fragen.","mini_voll":"Zum vollen Check (35 Fragen)","mini_nochmal":"Noch einmal"},"bereiche":[{"name":"Geld","frage":"Hast du Bargeld zu Hause, das für mindestens zwei Wochen Einkäufe reicht?","schritt":"Leg eine Bargeldreserve für zwei Wochen an und bewahre sie sicher zu Hause auf. Warum Bargeld als Ausweg zählt, zeigt der Artikel zum digitalen Euro.","empf":{"titel":"Artikel: Der digitale Euro","url":"/digitaler-euro-cbdc-kontrolle.html"}},{"name":"Bitcoin","frage":"Hältst nur du die Schlüssel zu deinen Bitcoin, statt sie einer Börse zu überlassen?","schritt":"Hol dir den kostenlosen Bitcoin-Einsteiger-Guide (Nr. 01). Er führt vom ersten Kauf bis zur eigenen Verwahrung, Schritt für Schritt.","empf":{"titel":"Guide Nr. 01: Bitcoin-Einsteiger-Guide","url":"/bitcoin-einsteiger-guide.html"}},{"name":"Aktien","frage":"Weißt du, wie dein Broker deine Aktien verwahrt und was bei seiner Pleite mit ihnen passiert?","schritt":"Frag deinen Broker, wie er deine Aktien verwahrt. Was dir im Depot gehört und wie dein Name ins Register kommt, zeigt der kostenlose Guide Nr. 03.","empf":{"titel":"Guide Nr. 03: Echtes Eigentum","url":"/echtes-eigentum-guide.html"}},{"name":"Handy","frage":"Nutzt du dein Handy ohne Google- oder Apple-Konto, zum Beispiel mit GrapheneOS?","schritt":"Geh heute die App-Berechtigungen durch und entzieh Standort und Mikrofon überall, wo sie nicht nötig sind. Der nächste große Schritt ist ein Handy mit GrapheneOS, der kostenlose Guide Nr. 02 führt dich hin.","empf":{"titel":"Guide Nr. 02: GrapheneOS-Einstieg","url":"/grapheneos-einstieg-guide.html"}},{"name":"Computer","frage":"Ist die Festplatte deines Computers verschlüsselt (Linux: LUKS, Mac: FileVault, Windows: BitLocker oder Geräteverschlüsselung)?","schritt":"Mach ein Backup, schalte dann die Festplattenverschlüsselung ein (unter Linux meist mit einer Neuinstallation) und bewahre den Wiederherstellungsschlüssel oder die Passphrase auf Papier auf. Welcher Browser Tracker blockiert, zeigt der Vergleich.","empf":{"titel":"Browser-Vergleich","url":"/privacy-browser-desktop-vergleich.html"}},{"name":"Kommunikation","frage":"Führst du private Gespräche über einen Messenger mit Ende-zu-Ende-Verschlüsselung als Standard, etwa Signal, Threema, SimpleX oder White Noise?","schritt":"Stell E-Mail und Börse von SMS-Codes auf eine Authenticator-App um und notiere die Wiederherstellungscodes auf Papier. Hol deine engsten Kontakte in einen verschlüsselten Messenger. Warum auch Metadaten zählen, erklärt der Artikel.","empf":{"titel":"Artikel: White Noise","url":"/white-noise-messenger-warum-signal-nicht-reicht-und-nostr-die-zukunft-ist.html"}},{"name":"Nachlass","frage":"Gibt es eine schriftliche Notfall-Anleitung, die ohne dich funktioniert und keine Seed Phrase im Klartext enthält?","schritt":"Erstelle deine Notfall-Unterlagen mit dem kostenlosen Nachlassplaner. Er läuft offline im Browser und speichert nichts auf einem Server.","empf":{"titel":"Nachlassplaner","url":"/nachlassplaner.html"}}],"vorrang":[1,6,3,5,0,2,4],"voll":"/souveraenitaets-check-online.html"},"en":{"ui":{"mini_pos":"Question {n} of {total} · {b}","ja":"Yes","nein":"No","zurueck":"Back","skip":"Does not apply to me","mini_ergebnis":"{n} of {m} answered Yes.","mini_nichts":"You skipped every question. Answer at least one, and the check will show you where you stand.","ausgelassen":"skipped","mini_luecke":"Your starting point: {b}.","mini_passt":"Related:","mini_alles":"All Yes. The full check asks five questions per area.","mini_voll":"To the full check (35 questions)","mini_nochmal":"Start over"},"bereiche":[{"name":"Money","frage":"Do you have cash at home that covers at least two weeks of everyday spending?","schritt":"Build up a cash reserve for two weeks and keep it safe at home. Why cash counts as a way out is explained in the article on the digital euro.","empf":{"titel":"Article: The digital euro","url":"/en/digitaler-euro-cbdc-kontrolle.html"}},{"name":"Bitcoin","frage":"Do you alone hold the keys to your Bitcoin, rather than leaving them with an exchange?","schritt":"Get the free Bitcoin Beginner Guide (No. 01). It takes you from your first purchase to self-custody, step by step.","empf":{"titel":"Guide No. 01: Bitcoin Beginner Guide","url":"/en/bitcoin-einsteiger-guide.html"}},{"name":"Stocks","frage":"Do you know how your broker holds your shares and what happens to them if the broker goes bankrupt?","schritt":"Ask your broker how it holds your shares. What you own in a brokerage account and how your name gets into the register is explained in the free Guide No. 03.","empf":{"titel":"Guide No. 03: True Ownership","url":"/en/echtes-eigentum-guide.html"}},{"name":"Phone","frage":"Do you use your phone without a Google or Apple account, for example with GrapheneOS?","schritt":"Go through your app permissions today and revoke location and microphone access wherever it is not needed. The next big step is a phone with GrapheneOS, and the free Guide No. 02 shows you the way.","empf":{"titel":"Guide No. 02: Getting Started with GrapheneOS","url":"/en/grapheneos-einstieg-guide.html"}},{"name":"Computer","frage":"Is your computer’s drive encrypted (Linux: LUKS, Mac: FileVault, Windows: BitLocker or Device Encryption)?","schritt":"Make a backup, then turn on disk encryption (on Linux usually with a fresh install) and keep the recovery key or passphrase on paper. The comparison shows which browser blocks trackers.","empf":{"titel":"Browser comparison","url":"/en/privacy-browser-desktop-comparison.html"}},{"name":"Communication","frage":"Do you use a messenger with end-to-end encryption by default for private conversations, such as Signal, Threema, SimpleX or White Noise?","schritt":"Switch your email and Bitcoin exchange accounts from SMS codes to an authenticator app and write the recovery codes down on paper. Get your closest contacts onto an encrypted messenger. The article explains why metadata matters too.","empf":{"titel":"Article: White Noise","url":"/en/white-noise-messenger-warum-signal-nicht-reicht-und-nostr-die-zukunft-ist.html"}},{"name":"Estate","frage":"Is there a written emergency guide that your heirs can follow without you and that does not contain the seed phrase in plain text?","schritt":"Create your emergency documents with the free Estate Planner. It runs offline in your browser and stores nothing on a server.","empf":{"titel":"Estate Planner","url":"/en/nachlassplaner.html"}}],"vorrang":[1,6,3,5,0,2,4],"voll":"/en/souveraenitaets-check-online.html"}};
  var box = document.getElementById('souveraenitaets-mini');
  if (!box) return;
  var D = box.getAttribute('data-lang') === 'en' ? ALLE.en : ALLE.de;
  var T = D.ui, B = D.bereiche, N = B.length;
  var body = box.querySelector('.smc-body');
  var a, i, frei = 0;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function fill(tpl, p) {
    return tpl.replace(/\{(\w+)\}/g, function (m, k) { return p[k] != null ? String(p[k]) : m; });
  }
  function knopf(text, cls, aktion, v) {
    var b = el('button', cls, text);
    b.type = 'button';
    b.setAttribute('data-smc', aktion);
    if (v != null) b.setAttribute('data-v', v);
    return b;
  }
  // Ohne Referer: Die Empfehlung hängt von den Antworten ab, „Startseite → Ziel“ im Server-Log verriete eine Nein-Antwort.
  function link(text, href, cls) {
    var l = el('a', cls, text);
    l.href = href;
    l.rel = 'noreferrer';
    l.referrerPolicy = 'no-referrer';
    return l;
  }

  function start(fokus) { a = B.map(function () { return null; }); i = 0; frage(fokus); }

  function frage(fokus) {
    body.textContent = '';
    body.appendChild(el('p', 'smc-pos', fill(T.mini_pos, { n: i + 1, total: N, b: B[i].name })));
    var bar = el('div', 'smc-bar'), fuell = el('div');
    fuell.style.width = (i / N * 100) + '%';
    bar.appendChild(fuell);
    bar.setAttribute('aria-hidden', 'true');
    body.appendChild(bar);
    var q = el('p', 'smc-frage', B[i].frage);
    q.id = 'smc-frage';
    q.tabIndex = -1;
    body.appendChild(q);
    var wahl = el('div', 'smc-wahl');
    wahl.setAttribute('role', 'group');
    wahl.setAttribute('aria-labelledby', 'smc-frage');
    wahl.appendChild(knopf(T.ja, 'smc-jn smc-ja', 'antwort', '1'));
    wahl.appendChild(knopf(T.nein, 'smc-jn smc-nein', 'antwort', '0'));
    body.appendChild(wahl);
    var unten = el('div', 'smc-unten');
    if (i > 0) unten.appendChild(knopf(T.zurueck, 'smc-text', 'zurueck'));
    unten.appendChild(knopf(T.skip, 'smc-text', 'skip'));
    body.appendChild(unten);
    if (fokus) q.focus({ preventScroll: true });
  }

  function weiter(wert) {
    a[i] = wert;
    frei = Date.now() + 350;   // Doppelklick beantwortet sonst gleich die nächste Frage mit
    if (i + 1 < N) { i++; frage(true); } else ergebnis();
  }

  function ergebnis() {
    body.textContent = '';
    var ja = 0, m = 0, k;
    for (k = 0; k < N; k++) if (a[k] !== null) { m++; if (a[k]) ja++; }
    var kopf = el('p', 'smc-ergebnis', m ? fill(T.mini_ergebnis, { n: ja, m: m }) : T.mini_nichts);
    kopf.tabIndex = -1;
    body.appendChild(kopf);
    var liste = el('ul', 'smc-punkte');
    B.forEach(function (b, k) {
      var st = a[k] === null ? 'aus' : (a[k] ? 'ja' : 'nein');
      var li = el('li', 'smc-p smc-p-' + st);
      li.appendChild(el('span', 'smc-dot'));
      li.appendChild(el('span', null, b.name));
      li.appendChild(el('span', 'smc-sr', ': ' + (st === 'aus' ? T.ausgelassen : (st === 'ja' ? T.ja : T.nein))));
      liste.appendChild(li);
    });
    body.appendChild(liste);
    var luecke = -1;
    for (k = 0; k < D.vorrang.length; k++) if (a[D.vorrang[k]] === false) { luecke = D.vorrang[k]; break; }
    if (luecke >= 0) {
      var b = B[luecke];
      body.appendChild(el('p', 'smc-luecke', fill(T.mini_luecke, { b: b.name })));
      body.appendChild(el('p', 'smc-schritt', b.schritt));
      if (b.empf) {
        var p = el('p', 'smc-passt', T.mini_passt + ' ');
        p.appendChild(link(b.empf.titel, b.empf.url));
        body.appendChild(p);
      }
    } else if (m) {
      body.appendChild(el('p', 'smc-luecke', T.mini_alles));
    }
    var aktionen = el('div', 'smc-aktionen');
    aktionen.appendChild(link(T.mini_voll, D.voll, 'smc-btn'));
    aktionen.appendChild(knopf(T.mini_nochmal, 'smc-btn smc-ghost', 'nochmal'));
    body.appendChild(aktionen);
    kopf.focus({ preventScroll: true });
  }

  box.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-smc]');
    if (!t || Date.now() < frei) return;
    var aktion = t.getAttribute('data-smc');
    if (aktion === 'antwort') weiter(t.getAttribute('data-v') === '1');
    else if (aktion === 'skip') weiter(null);
    else if (aktion === 'zurueck' && i > 0) { i--; frage(true); }
    else if (aktion === 'nochmal') start(true);
  });

  box.classList.add('smc-an');
  start(false);
})();
