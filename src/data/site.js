// Zentrale Angaben der Website. Hier ändern, nicht in den einzelnen Seiten.
export const SITE = {
  name: 'Dirndltaler Oberbrand',
  firma: 'Dirndltaler Oberbrand OG',
  strasse: 'Grünau 12',
  ort: '3202 Hofstetten-Grünau',
  telefon: '0681/81892321',
  telefonLink: '+4368181892321',
  mail: 'office@dirndltaler-oberbrand.at',
  instagram: 'https://www.instagram.com/dirndltaler_oberbrand/',
  facebook: 'https://www.facebook.com/110692924577822',

  // false: Suchmaschinen sollen die Seite noch nicht aufnehmen.
  // Erst beim Start auf der echten Domain auf true stellen.
  live: true,

  // false: Auf der echten Seite gibt es den Warenkorb ohne Bezahlung.
  // In den Vorschauen von Netlify ist die Kasse immer an und läuft im
  // Testmodus von Stripe. Erst zum Verkaufsstart auf true stellen.
  zahlungAktiv: false,

  // true: Bestellen ohne Online-Zahlung, nur Abholung ab Hof, bar bei
  // Übergabe. Gilt nur, solange zahlungAktiv aus ist. Erst einschalten,
  // wenn AGB 6.2 dazu passt.
  barAbholung: true,

  // Befristeter Hinweis in Warenkorb und Kasse. Wird bis einschließlich
  // „bis“ (JJJJ-MM-TT) angezeigt, danach blendet ihn die Seite selbst aus.
  // Kein Hinweis: text auf '' setzen.
  abholHinweis: { text: 'Letzter Abholtag vor Weihnachten: Mittwoch, 23. Dezember.', bis: '2026-12-23' },

  firmenbuch: 'FN 553514 t',
  firmenbuchgericht: 'Landesgericht St. Pölten',
  uid: 'ATU76819007',

  // Stehen so in AGB, Datenschutz und auf "Versand und Zahlung".
  zahlungsarten: 'Kreditkarte, eps-Überweisung, Apple Pay, Google Pay, Barzahlung bei Abholung',
  zahlungsdienst: 'Stripe Payments Europe Ltd., Irland',
  altershinweis: 'Abgabe nur an Personen ab 18 Jahren. Übergabe nur gegen Vorlage eines amtlichen Lichtbildausweises.',
  // Versandkosten in Euro: Pauschale je Bestellung, frei ab diesem Warenwert
  versand: { pauschale: 6.4, freiAb: 150 },
  // Pfand in Euro je Mehrwegflasche. Kommt zum Preis dazu und wird überall
  // als eigene Zeile ausgewiesen. Zählt nicht für die Versandkostengrenze.
  pfand: 1,
};

export const NAVIGATION = [
  { titel: 'Sorten', link: '/sorten/' },
  { titel: 'Brennerei', link: '/#brennerei' },
  { titel: 'Über uns', link: '/#ueber-uns' },
  { titel: 'Vom selben Hof', link: '/vom-selben-hof/' },
  { titel: 'Kontakt', link: '/kontakt/' },
];

export const RECHTLICHES = [
  { titel: 'Versand und Zahlung', link: '/versand-und-zahlung/' },
  { titel: 'AGB', link: '/agb/' },
  { titel: 'Widerrufsbelehrung', link: '/widerrufsbelehrung/' },
  { titel: 'Datenschutz', link: '/datenschutz/' },
  { titel: 'Impressum', link: '/impressum/' },
];

// Ist die Kasse beim Bauen der Seite sichtbar? Auf der echten Seite nur mit
// zahlungAktiv, in Vorschauen und am eigenen Rechner immer.
export function kasseSichtbar() {
  const kontext = typeof process !== 'undefined' ? process.env.CONTEXT : undefined;
  return SITE.zahlungAktiv || SITE.barAbholung || kontext !== 'production';
}

// Läuft die Kasse gerade ohne Online-Zahlung (Abholung ab Hof, bar)?
export function barModus() {
  return SITE.barAbholung && !SITE.zahlungAktiv;
}
