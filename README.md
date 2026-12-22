# Portfolio + Telegram Buyurtma Backend

Zamonaviy shaxsiy portfolio sayti va **qo‘shimcha paketlarsiz (zero-dependency) Node.js backend**. `.env` fayli shart emas — o‘zgaruvchilar to‘g‘ridan-to‘g‘ri **Command Prompt (`cmd`)** yoki **Render Environment Variables** dan o‘qiladi.

## Loyiha tuzilishi

```text
portfolio/
├── server.js          # Node.js backend (API + statik fayllar + Telegram)
├── get-chat-id.js     # TELEGRAM_CHAT_ID ni topish skripti
├── test-telegram.js   # Telegram ulanishini tekshiruvchi skript
├── start.bat          # Windows Command Prompt uchun tayyor ishga tushirgich
├── render.yaml        # Render.com deploy konfiguratsiyasi
├── data/              # Kelgan so‘rovlar zaxira fayli (inquiries.json)
└── public/
    ├── index.html
    ├── favicon.svg
    ├── css/styles.css
    └── js/
        ├── data.js    # Ism, Telegram username, xizmatlar va loyihalarni tahrirlash
        └── app.js
```

## 1. Windows Command Prompt (`cmd`) da ishga tushirish

```cmd
cd /d c:\Users\user\Desktop\portfolio
```

**Eng oson yo‘li:** `start.bat` ni ishga tushiring (yoki ikki marta bosing) — u o‘zi `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` ni so‘raydi (bo‘sh qoldirsangiz demo rejimda ochiladi).

**Qo‘lda ishga tushirish:**
```cmd
set TELEGRAM_BOT_TOKEN=SIZNING_BOT_TOKEN
node get-chat-id.js
```
*(Botingizga `/start` bosganingizdan keyin `ID` raqamingiz chiqadi.)*

```cmd
set TELEGRAM_CHAT_ID=SIZNING_CHAT_ID
node test-telegram.js
node server.js
```

Brauzerda oching: `http://localhost:3000`

## 2. Render.com ga joylash

1. Loyihani **GitHub** repozitoriyga yuklang.
2. [render.com](https://render.com) → **New +** → **Web Service** (yoki **Blueprint** — `render.yaml` avtomatik taniladi).
3. Sozlamalar:
   - **Runtime:** `Node`
   - **Build Command:** *(bo‘sh)*
   - **Start Command:** `node server.js`
   - **Health Check Path:** `/api/health`
4. **Environment Variables** bo‘limiga qo‘shing:
   - `TELEGRAM_BOT_TOKEN` = bot tokeningiz
   - `TELEGRAM_CHAT_ID` = Telegram ID raqamingiz
   - `ADMIN_TOKEN` = *(ixtiyoriy)* `/api/inquiries` ni ochish uchun maxfiy kalit
5. **Deploy** bosing!

## 3. Shaxsiy ma’lumotlarni o‘zgartirish

[`public/js/data.js`](public/js/data.js) faylida ismingiz, `@username`, telefon, email, narxlar va loyihalaringizni o‘zgartiring.
