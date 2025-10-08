import dotenv from 'dotenv';
dotenv.config();

async function sendTelegram(text, mode = 'HTML') {
  const BOT_TOKEN = process.env.BOT_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;
  const FEEDS = (process.env.FEEDS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  if (!BOT_TOKEN || !CHAT_ID || FEEDS.length === 0) {
    process.exit(1);
  }

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  const body = {
    chat_id: CHAT_ID,
    text,
    parse_mode: mode,
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!data.ok) {
    throw new Error(`Telegram error: ${JSON.stringify(data)}`);
  }
}

export default sendTelegram;
