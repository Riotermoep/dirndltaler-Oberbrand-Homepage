// Das Sortiment. Eine Sorte = ein Eintrag.
//
// Felder mit null sind noch nicht bestätigt und werden auf der Seite
// nicht angezeigt. Solange "groessen" leer ist, steht "Preis folgt" da
// und die Sorte kann nicht in den Warenkorb gelegt werden.
//
// groessen:  Liste der Flaschengrößen: { ml: 350, preis: 27.9 }
//            ml = Füllmenge in Millilitern, preis = Bruttopreis in Euro
// vol:       Alkoholgehalt in % vol. als Zahl, z. B. 42
// bild:      Datei in public/img/, z. B. 'marille.jpg'
// freigestellt: true für freigestellte Flaschenfotos auf hellem Grund;
//            sie werden ganz gezeigt statt angeschnitten

export const SORTEN = [
  {
    slug: 'marille',
    name: 'Marille',
    art: 'Edelbrand',
    bezeichnung: null,
    vol: 41,
    groessen: [
      { ml: 200, preis: 17.9 },
      { ml: 350, preis: 27.9 },
    ],
    allergene: null,
    text: 'Die Kroft des Sommers steckt in dir, a Fest für olle Sinn. Dei Essenz ins Glasl gossn is für jeden Gaumen a Gewinn.',
    bild: 'marille-flasche.jpg', freigestellt: true,
    bildAlt: 'Flasche Marille, 350 ml, schlanke Glasflasche mit orangem Pinselstrich und weißem Etikett',
  },
  {
    slug: 'zwetschke',
    name: 'Zwetschke',
    art: 'Edelbrand',
    bezeichnung: null,
    vol: 41,
    groessen: [
      { ml: 200, preis: 15.9 },
      { ml: 350, preis: 22.9 },
    ],
    allergene: null,
    text: 'Kennen tuat sie jeda gut, nochn brenna wirds oft ausgebuht. Unsre Früchte san lila und blau, die Zwetschken destilliert – a Supergau.',
    bild: 'zwetschke-flasche.jpg', freigestellt: true,
    bildAlt: 'Flasche Zwetschke, 350 ml, schlanke Glasflasche mit dunkelblau-rotem Pinselstrich und weißem Etikett',
  },
  { slug: 'kirsch', name: 'Kirsch', art: 'Edelbrand', bezeichnung: null, vol: 41, groessen: [{ ml: 200, preis: 16.9 }, { ml: 350, preis: 28.9 }], allergene: null, text: 'Prall und fruchtig schauts owa vom Bam, bluatrot färbt’s die Äste. Des wird a edler Brand, vielleicht sogar da Beste.', bild: 'kirsch-flasche.jpg', freigestellt: true, bildAlt: 'Flasche Kirsch, 200 ml, schlanke Glasflasche mit pink-grünem Pinselstrich und weißem Etikett' },
  { slug: 'apfel', name: 'Apfel', art: 'Edelbrand', bezeichnung: null, vol: 41, groessen: [{ ml: 200, preis: 16.9 }, { ml: 350, preis: 28.9 }], allergene: null, text: 'Zur frühen Abendstund, hol i de Äpfe reif und gsund. A Frucht – sie wird oft unterschätzt, owa unser Apfelbrand der fetzt.', bild: 'apfel-flasche.jpg', freigestellt: true, bildAlt: 'Flasche Apfel, 350 ml, schlanke Glasflasche mit rot-grünem Pinselstrich und weißem Etikett' },
  { slug: 'vogelbeere', name: 'Vogelbeere', art: 'Edelbrand', bezeichnung: null, vol: 44, groessen: [{ ml: 200, preis: 41.9 }, { ml: 350, preis: 69.9 }], allergene: null, text: 'Aus wüden Beeren, rar und fein, entsteht a Tropfen, klar und rein. Vogelbeerbrand – kräftig im Wesen, für Kenner gmocht … und zum Genießen.', bild: 'vogelbeere-flasche.jpg', freigestellt: true, bildAlt: 'Flasche Vogelbeere, 200 ml, schlanke Glasflasche mit rot-orangem Pinselstrich und weißem Etikett' },
  {
    slug: 'birne',
    name: 'Birne',
    art: 'Edelbrand',
    bezeichnung: null,
    vol: 41,
    groessen: [
      { ml: 200, preis: 15.9 },
      { ml: 350, preis: 22.9 },
    ],
    allergene: null,
    text: 'Do kum zu mir, du liaba Sonnenschein, loss meine Birnen guad gedeih’n! Und waun sie werden immer bunter, daun kumt da Wind und hauts für mi runter.',
    bild: 'birne-flasche.jpg', freigestellt: true,
    bildAlt: 'Flasche Birne, 350 ml, schlanke Glasflasche mit grün-gelbem Pinselstrich und weißem Etikett',
  },
  { slug: 'aronia', name: 'Aronia', art: 'Edelbrand', bezeichnung: null, vol: 41, groessen: [{ ml: 200, preis: 45.9 }], allergene: null, text: 'Dunkl wia de Nocht und trotzdem fein, so darf a Aronia sein. A Beer mit Biss, a Frucht de is rar – als Brand wird’s kloa, afoch wunderbar!', bild: 'aronia-flasche.jpg', freigestellt: true, bildAlt: 'Flasche Aronia, 200 ml, schlanke Glasflasche mit weinrot-blauem Pinselstrich und weißem Etikett' },
  {
    slug: 'dirndlvodka',
    name: 'Dirndlvodka',
    art: 'Vodka-Likör',
    bezeichnung: null,
    vol: 31.2,
    groessen: [
      { ml: 350, preis: 29.9 },
      { ml: 500, preis: 38.9 },
    ],
    allergene: null,
    text: 'Der Liebliche. Geküsst von Dirndln aus dem Pielachtal, mit einem süß-säuerlichen Aroma.',
    bild: 'dirndlvodka.jpg',
    freigestellt: true,
    bildAlt: 'Flasche Dirndlvodka, 500 ml, mit dunkelrotem Inhalt, weißem Etikett und Anhänger mit dem Oberbrand-Wappen',
  },
  {
    slug: 'vodka',
    name: 'Vodka',
    art: 'Vodka',
    bezeichnung: null,
    vol: 40.5,
    groessen: [
      { ml: 350, preis: 24.9 },
      { ml: 500, preis: 31.9 },
    ],
    allergene: null,
    text: 'Der Klassiker. Hergestellt aus ausgewählten Erdäpfeln aus regionalem Anbau.',
    bild: 'vodka.jpg',
    freigestellt: true,
    bildAlt: 'Flasche Vodka, 500 ml, klar, mit weißem Etikett und schwarzem Anhänger mit dem Oberbrand-Wappen',
  },
  {
    slug: 'mostlikoer',
    name: 'Mostlikör',
    art: 'Likör',
    bezeichnung: null,
    vol: 16.5,
    groessen: [
      { ml: 350, preis: 18.9 },
      { ml: 500, preis: 25.9 },
    ],
    allergene: null,
    text: 'Von unsre Äpfel kummt da Most, der wird da schmecken, wennst erm kost. Verfeinert mit Gewürzen, des Geschmackserlebnis willst ned verkürzen.',
    bild: 'mostlikoer-flasche.jpg', freigestellt: true,
    bildAlt: 'Flasche Mostlikör, 500 ml, bauchige Glasflasche mit bernsteinfarbenem Inhalt und weißem Etikett',
  },
  {
    slug: 'muskateller-trester',
    name: 'Muskateller Trester',
    art: 'Special Edition · aus dem Sherryfass',
    bezeichnung: null,
    vol: 45,
    groessen: [{ ml: 200, preis: 39.9 }],
    allergene: null,
    text: 'Feine Traube, zweites Leben, im Fass darf sie ihr Wesen geben. Muskateller Trester, sanft und klar – mit Sherry-Note, wunderbar.',
    bild: 'muskateller-trester-flasche.jpg', freigestellt: true,
    bildAlt: 'Flasche Muskateller Trester, 200 ml, schlanke Glasflasche mit goldgelbem Inhalt und weißem Etikett',
  },
];

const euro = new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR' });
const zahl = new Intl.NumberFormat('de-AT', { maximumFractionDigits: 2 });

export function euroText(betrag) {
  return euro.format(betrag);
}

export function mlText(ml) {
  return `${ml} ml`;
}

// Für Karten: "ab 17,90 €" bei mehreren Größen, sonst der Preis.
export function preisText(sorte) {
  if (!sorte.groessen.length) return null;
  const kleinster = Math.min(...sorte.groessen.map((g) => g.preis));
  return sorte.groessen.length > 1 ? `ab ${euro.format(kleinster)}` : euro.format(kleinster);
}

export function literpreisText(groesse) {
  return `Grundpreis ${euro.format((groesse.preis / groesse.ml) * 1000)} je Liter`;
}

export function fuellmengenText(sorte) {
  if (!sorte.groessen.length) return null;
  return `${sorte.groessen.map((g) => g.ml).join(' / ')} ml`;
}

export function eckdaten(sorte) {
  const teile = [];
  const mengen = fuellmengenText(sorte);
  if (mengen) teile.push(mengen);
  if (sorte.vol) teile.push(`${zahl.format(sorte.vol)} % vol.`);
  return teile.join(' · ');
}
