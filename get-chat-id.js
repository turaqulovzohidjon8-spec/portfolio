'use strict';

const token = (
  process.env.TELEGRAM_BOT_TOKEN || '9245424202:AAFs1A_oDa2m8tJjdwkNLZEYAaHxOBqecks'
).trim();

if (!token) {
  console.error('Xato: TELEGRAM_BOT_TOKEN kiritilmagan.');
  process.exit(1);
}

async function main() {
  const meRes = await fetch(`https://api.telegram.org/bot${token}/getMe`);
  const meData = await meRes.json();
  if (!meData.ok) {
    console.error('Bot token noto‘g‘ri:', meData.description || meRes.status);
    process.exit(1);
  }

  console.log(`Bot ulandi: @${meData.result.username} (${meData.result.first_name})`);

  const updatesRes = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
  const updatesData = await updatesRes.json();
  if (!updatesData.ok) {
    console.error('getUpdates xatosi:', updatesData.description || updatesRes.status);
    process.exit(1);
  }

  const seen = new Map();
  for (const upd of updatesData.result || []) {
    const chat =
      (upd.message && upd.message.chat) ||
      (upd.edited_message && upd.edited_message.chat) ||
      (upd.my_chat_member && upd.my_chat_member.chat) ||
      (upd.channel_post && upd.channel_post.chat);
    if (chat && chat.id != null) {
      const label =
        chat.title ||
        [chat.first_name, chat.last_name].filter(Boolean).join(' ') ||
        chat.username ||
        'Noma’lum';
      seen.set(String(chat.id), {
        id: String(chat.id),
        type: chat.type,
        label,
        username: chat.username ? `@${chat.username}` : '',
      });
    }
  }

  if (seen.size === 0) {
    console.log('\nHali hech qanday xabar topilmadi.');
    console.log(`1) Telegram’da @${meData.result.username} botini oching.`);
    console.log('2) /start tugmasini bosing (yoki xabar yozing).');
    console.log('3) Keyin qayta ishga tushiring: node get-chat-id.js\n');
    return;
  }

  console.log('\nTopilgan TELEGRAM_CHAT_ID lar:');
  for (const info of seen.values()) {
    console.log(`  ID: ${info.id}  |  Tur: ${info.type}  |  Nom: ${info.label} ${info.username}`);
  }
  console.log('\nShu ID raqamni menga yuboring yoki server.js / Render Environment -> TELEGRAM_CHAT_ID ga qo‘ying.\n');
}

main().catch((err) => {
  console.error('Tarmoq xatosi:', err.message);
  process.exit(1);
});
