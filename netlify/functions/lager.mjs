// Lagerstand: liest die Lagertabelle (Google Sheets) und gibt je Sorte und
// Größe nur eine Stufe zurück: "lager", "wenige" oder "aus". Stückzahlen
// verlassen diese Funktion nicht. Die Kennung der Tabelle steht in der
// Netlify-Variable LAGER_TABELLE; ohne sie bleibt die Anzeige einfach leer.

export const config = { path: '/api/lager' };

const WENIGE_BIS = 5;

const antwort = (stand, sekunden) =>
  new Response(JSON.stringify({ stand }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': `public, max-age=${sekunden}`,
      'netlify-cdn-cache-control': `public, max-age=${sekunden}`,
    },
  });

// Zerlegt eine CSV-Zeile mit Anführungszeichen in ihre Felder.
export function zeileTeilen(zeile) {
  const felder = [];
  let feld = '';
  let inText = false;
  for (let i = 0; i < zeile.length; i++) {
    const z = zeile[i];
    if (inText) {
      if (z === '"' && zeile[i + 1] === '"') {
        feld += '"';
        i++;
      } else if (z === '"') inText = false;
      else feld += z;
    } else if (z === '"') inText = true;
    else if (z === ',') {
      felder.push(feld);
      feld = '';
    } else feld += z;
  }
  felder.push(feld);
  return felder;
}

export function standAusCsv(csv) {
  const zeilen = csv.replace(/\r/g, '').split('\n').filter(Boolean);
  if (zeilen.length < 2) return {};
  const kopf = zeileTeilen(zeilen[0]).map((k) => k.trim().toLowerCase());
  const iBestand = kopf.findIndex((k) => k.startsWith('bestand'));
  const iKennung = kopf.findIndex((k) => k.startsWith('kennung'));
  if (iBestand < 0 || iKennung < 0) return {};
  const stand = {};
  for (const zeile of zeilen.slice(1)) {
    const felder = zeileTeilen(zeile);
    const kennung = (felder[iKennung] || '').trim().toLowerCase();
    const roh = (felder[iBestand] || '').trim().replace(',', '.');
    if (!/^[a-z0-9-]+\|\d+$/.test(kennung) || roh === '') continue;
    const bestand = Number(roh);
    if (!Number.isFinite(bestand)) continue;
    stand[kennung] = bestand <= 0 ? 'aus' : bestand <= WENIGE_BIS ? 'wenige' : 'lager';
  }
  return stand;
}

export default async () => {
  const tabelle = (process.env.LAGER_TABELLE || '').trim();
  if (!/^[A-Za-z0-9_-]{20,}$/.test(tabelle)) return antwort({}, 60);
  try {
    const adresse = `https://docs.google.com/spreadsheets/d/${tabelle}/gviz/tq?tqx=out:csv&sheet=Lager`;
    const abruf = await fetch(adresse, { signal: AbortSignal.timeout(6000) });
    if (!abruf.ok) return antwort({}, 30);
    return antwort(standAusCsv(await abruf.text()), 90);
  } catch {
    return antwort({}, 30);
  }
};
