'use strict';

const token = (
  process.env.TELEGRAM_BOT_TOKEN || '9245424202:AAFs1A_oDa2m8tJjdwkNLZEYAaHxOBqecks'
).trim();
let chatIds = (process.env.TELEGRAM_CHAT_ID || '9241559777')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

async function findChatIdsFromUpdates() {
  const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
  const data = await res.json();
  if (!data.ok) return [];
  const ids = new Set();
  for (const upd of data.result || []) {
    const chat =
      (upd.message && upd.message.chat) ||
      (upd.edited_message && upd.edited_message.chat) ||
      (upd.channel_post && upd.channel_post.chat);
    if (chat && chat.id != null) ids.add(String(chat.id));
  }
  return Array.from(ids);
}

async function main() {
  console.log('Telegram bot tekshirilmoqda...');
  const meRes = await fetch(`https://api.telegram.org/bot${token}/getMe`);
  const meData = await meRes.json();
  if (!meData.ok) {
    console.error('Bot token noto‘g‘ri:', meData.description || meRes.status);
    process.exit(1);
  }
  console.log(`Bot ulandi: @${meData.result.username} (${meData.result.first_name})`);

  if (chatIds.length === 0) {
    console.log('TELEGRAM_CHAT_ID kiritilmagan — oxirgi /start xabarlaridan avtomatik qidirilmoqda...');
    chatIds = await findChatIdsFromUpdates();
    if (chatIds.length === 0) {
      console.error(`\nChat ID topilmadi!`);
      console.error(`1) Telegram’da @${meData.result.username} botini oching va /start bosing.`);
      console.error('2) Keyin qayta ishga tushiring: node test-telegram.js\n');
      process.exit(1);
    }
    console.log(`Topilgan Chat ID: ${chatIds.join(', ')}`);
  }

  for (const chatId of chatIds) {
    const sendRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: [
          '<b>Portfolio backend test xabari</b>',
          '',
          'Tabriklaymiz! Saytingizdan kelgan barcha buyurtmalar endi shu yerga yetib keladi.',
          `<i>Vaqt: ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}</i>`,
        ].join('\n'),
        parse_mode: 'HTML',
      }),
    });
    const sendData = await sendRes.json();
    if (!sendData.ok) {
      console.error(`Chat ${chatId} ga yuborib bo‘lmadi:`, sendData.description);
    } else {
      console.log(`Chat ${chatId} ga test xabari muvaffaqiyatli yuborildi!`);
    }
  }
}

main().catch((err) => {
  console.error('Tarmoq xatosi:', err.message);
  process.exit(1);
});
