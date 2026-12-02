// Bestellung ohne Online-Zahlung: Abholung ab Hof, bar bei Übergabe.
// Schickt dem Kunden die Eingangsbestätigung und uns eine Nachricht mit
// dem Link zum Annehmen der Bestellung (E-Mail und, wenn eingerichtet, Telegram).
//
// Die Preise kommen ausschließlich aus src/data/sorten.js.

import { SORTEN } from '../../src/data/sorten.js';
import { SITE, barModus } from '../../src/data/site.js';
import { postBereit, senden, mitFuss, einzeilig } from '../lib/post.mjs';
import { barBereit, barBestellung, barLink, eingangText, internText, kurzText } from '../lib/bestellung.mjs';
import { telegram } from '../lib/telegram.mjs';

export const config = { path: '/api/reservieren' };

const HOECHSTMENGE = 60;

const antwort = (status, inhalt) =>
  new Response(JSON.stringify(inhalt), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
const fehler = (status, meldung) => antwort(status, { fehler: meldung });

export default async (request) => {
  if (request.method !== 'POST') return fehler(405, 'Nur POST ist erlaubt.');

  const adresse = new URL(request.url);
  const vorschau = adresse.hostname.startsWith('deploy-preview-') || adresse.hostname === 'localhost';
  if (!barModus() && !vorschau) return fehler(503, 'Die Online-Bestellung ist noch nicht freigeschaltet.');

  let eingabe;
  try {
    eingabe = await request.json();
  } catch {
    return fehler(400, 'Die Bestellung konnte nicht gelesen werden.');
  }

  // Unsichtbares Feld, das nur automatische Programme ausfüllen.
  if (eingabe.website) return antwort(200, { nummer: 'DO-000000-0000' });

  if (eingabe.alterBestaetigt !== true) {
    return fehler(400, 'Wir verkaufen nur an Personen ab 18 Jahren. Bitte bestätige dein Alter.');
  }
  if (eingabe.bedingungenGelesen !== true) {
    return fehler(400, 'Bitte bestätige, dass du AGB und Widerrufsbelehrung gelesen hast.');
  }

  const name = einzeilig(eingabe.name, 120);
  const email = einzeilig(eingabe.email, 160);
  const telefon = einzeilig(eingabe.telefon, 40);
  if (name.length < 3) return fehler(400, 'Bitte gib deinen Vor- und Nachnamen an.');
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return fehler(400, 'Bitte gib eine gültige E-Mail-Adresse an.');
  if (!/^[+0-9][0-9 /()-]{5,}$/.test(telefon)) {
    return fehler(400, 'Bitte gib eine Telefonnummer an, damit wir den Abholtermin ausmachen können.');
  }
  if (!Array.isArray(eingabe.positionen) || eingabe.positionen.length === 0) return fehler(400, 'Dein Warenkorb ist leer.');

  const zeilen = [];
  let flaschen = 0;
  for (const position of eingabe.positionen.slice(0, 40)) {
    const sorte = SORTEN.find((s) => s.slug === position.slug);
    const groesse = sorte && sorte.groessen.find((g) => String(g.ml) === String(position.ml));
    const menge = Number.parseInt(position.menge, 10);
    if (!sorte || !groesse || !Number.isInteger(menge) || menge < 1 || menge > HOECHSTMENGE) {
      return fehler(400, 'Im Warenkorb liegt ein Artikel, den es so nicht mehr gibt. Bitte lade den Warenkorb neu.');
    }
    flaschen += menge;
    zeilen.push([`${sorte.name}, ${groesse.ml} ml`, menge, Math.round(groesse.preis * 100)]);
  }
  const pfandCent = Math.round((SITE.pfand || 0) * 100);
  if (pfandCent > 0) zeilen.push(['Pfand Mehrwegflasche', flaschen, pfandCent]);

  if (!postBereit() || !barBereit()) {
    return fehler(503, `Die Online-Bestellung ist gerade nicht verfügbar. Bitte ruf uns an: ${SITE.telefon}.`);
  }

  // Bestellnummer: DO-JJMMTT-XXXX
  const heute = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vienna', year: '2-digit', month: '2-digit', day: '2-digit' })
    .format(new Date())
    .replace(/-/g, '');
  const zeichen = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const zufall = Array.from(crypto.getRandomValues(new Uint8Array(4)), (z) => zeichen[z % zeichen.length]).join('');
  const daten = { n: `DO-${heute}-${zufall}`, z: Date.now(), na: name, e: email, t: telefon, p: zeilen };
  const b = barBestellung(daten);

  try {
    await senden({
      an: b.email,
      betreff: `Deine Bestellung ${b.nummer} ist bei uns eingegangen`,
      text: mitFuss(eingangText(b)),
    });
    await senden({
      an: SITE.mail,
      betreff: `Neue Bestellung ${b.nummer} (Abholung, bar)`,
      text: internText(b, barLink(adresse.origin, daten)),
      antwortAn: b.email,
    });
  } catch (grund) {
    console.error('Bestellung konnte nicht gesendet werden:', grund && grund.message);
    return fehler(502, `Das hat leider nicht geklappt. Bitte versuche es noch einmal oder ruf uns an: ${SITE.telefon}.`);
  }
  await telegram(kurzText(b));

  return antwort(200, { nummer: b.nummer });
};
