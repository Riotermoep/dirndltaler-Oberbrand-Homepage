// Lagerstand anzeigen: "Nur noch wenige" und "Ausverkauft" je Sorte und Größe.
// Kommt keine Antwort, bleibt die Seite wie sie ist.
(function () {
  var karten = document.querySelectorAll('[data-lager-karte]');
  var groessen = document.querySelectorAll('[data-lager]');
  if (!karten.length && !groessen.length) return;

  var TEXT = { wenige: 'Nur noch wenige', aus: 'Ausverkauft' };

  function marke(stufe) {
    var el = document.createElement('span');
    el.className = 'lager-marke lager-marke--' + stufe;
    el.textContent = TEXT[stufe];
    return el;
  }

  fetch('/api/lager')
    .then(function (r) {
      return r.ok ? r.json() : { stand: {} };
    })
    .then(function (daten) {
      var stand = (daten && daten.stand) || {};

      // Sortenkarten: Hinweis nur, wenn keine Größe mehr reichlich da ist.
      karten.forEach(function (karte) {
        var schluessel = (karte.getAttribute('data-lager-karte') || '').split(' ').filter(Boolean);
        if (!schluessel.length) return;
        var stufen = schluessel.map(function (s) {
          return stand[s];
        });
        if (stufen.some(function (s) { return !s || s === 'lager'; })) return;
        var stufe = stufen.every(function (s) { return s === 'aus'; }) ? 'aus' : 'wenige';
        var ziel = karte.querySelector('.karte__text');
        if (ziel) ziel.insertBefore(marke(stufe), ziel.firstChild);
      });

      // Produktseite: Hinweis je Größe, ausverkaufte Größen sperren.
      var formulare = [];
      groessen.forEach(function (zeile) {
        var stufe = stand[zeile.getAttribute('data-lager')];
        if (stufe !== 'wenige' && stufe !== 'aus') return;
        var menge = zeile.querySelector('.groesse__menge');
        if (menge) menge.appendChild(marke(stufe));
        if (stufe === 'aus') {
          var wahl = zeile.querySelector('input');
          if (wahl) {
            wahl.disabled = true;
            wahl.checked = false;
          }
          zeile.classList.add('groesse--aus');
        }
        var formular = zeile.closest('form');
        if (formular && formulare.indexOf(formular) < 0) formulare.push(formular);
      });

      formulare.forEach(function (formular) {
        var frei = formular.querySelectorAll('input[name="groesse"]:not(:disabled)');
        var gewaehlt = formular.querySelector('input[name="groesse"]:checked');
        if (frei.length && !gewaehlt) frei[0].checked = true;
        if (!frei.length) {
          var knopf = formular.querySelector('button[type="submit"]');
          if (knopf) {
            knopf.disabled = true;
            knopf.textContent = 'Derzeit ausverkauft';
          }
        }
      });
    })
    .catch(function () {
      /* ohne Lagerstand bleibt alles bestellbar */
    });
})();
