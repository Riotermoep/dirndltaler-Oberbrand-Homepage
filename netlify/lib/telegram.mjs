// Kurze Nachricht an Telegram bei einer neuen Bestellung.
//
// Zugangsdaten stehen nur in Netlify unter "Keys and secrets":
//   TELEGRAM_BOT_TOKEN  Zugangscode des Bots (vom BotFather)
//   TELEGRAM_CHAT_ID    Nummer des Chats oder der Gruppe, in die geschrieben wird
// Fehlt eines davon, passiert nichts. Ein Fehler hier hält nie eine Bestellung auf.

export async function telegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return false;
  try {
    const antwort = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: String(text).slice(0, 3900), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(6000),
    });
    if (!antwort.ok) console.error('Telegram-Fehler', antwort.status);
    return antwort.ok;
  } catch (grund) {
    console.error('Telegram nicht erreichbar:', grund && grund.message);
    return false;
  }
}
