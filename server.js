'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const TELEGRAM_BOT_TOKEN = (
  process.env.TELEGRAM_BOT_TOKEN || '9245424202:AAFs1A_oDa2m8tJjdwkNLZEYAaHxOBqecks'
).trim();
const TELEGRAM_CHAT_IDS = (process.env.TELEGRAM_CHAT_ID || '9241559777')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const ADMIN_TOKEN = (process.env.ADMIN_TOKEN || '').trim();

const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const MAX_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 daqiqa
const RATE_LIMIT_MAX = 5; // bir IP dan 10 daqiqada ko'pi bilan 5 ta so'rov
const rateBuckets = new Map();

const SERVICE_LABELS = {
  loyiha: 'Loyiha yasash (Veb-sayt / Veb-ilova)',
  bot: 'Telegram bot yasash',
  miniapp: 'Telegram Mini App yasash',
  kompleks: 'Kompleks yechim (Sayt + Bot + Mini App)',
};

const BUDGET_LABELS = {
  '100-300': '$100 – $300',
  '300-700': '$300 – $700',
  '700-1500': '$700 – $1 500',
  '1500+': '$1 500+',
  kelishamiz: 'Kelishamiz',
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, retryAfterSec };
  }
  entry.count += 1;
  return { allowed: true, remaining: RATE_LIMIT_MAX - entry.count };
}

// Eski rate-limit yozuvlarini tozalab turish
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateBuckets.entries()) {
    if (now > entry.resetAt) rateBuckets.delete(ip);
  }
}, 5 * 60 * 1000).unref();

function setSecurityHeaders(res, req) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.length > 0) {
    if (ALLOWED_ORIGINS.includes('*')) {
      res.setHeader('Access-Control-Allow-Origin', '*');
    } else if (ALLOWED_ORIGINS.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-admin-token');
  }
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        req.destroy();
        const err = new Error('BODY_TOO_LARGE');
        err.statusCode = 413;
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        const err = new Error('INVALID_JSON');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readInquiries() {
  ensureDataDir();
  if (!fs.existsSync(INQUIRIES_FILE)) return [];
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiry(record) {
  ensureDataDir();
  const list = readInquiries();
  list.unshift(record);
  const trimmed = list.slice(0, 500);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(trimmed, null, 2), 'utf8');
}

function updateInquiryStatus(id, patch) {
  const list = readInquiries();
  const target = list.find((item) => item.id === id);
  if (!target) return;
  Object.assign(target, patch);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function formatTashkentTime(isoString) {
  try {
    return new Intl.DateTimeFormat('uz-UZ', {
      timeZone: 'Asia/Tashkent',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

function buildTelegramMessage(inquiry) {
  const serviceLabel = SERVICE_LABELS[inquiry.service] || inquiry.service;
  const budgetLabel = BUDGET_LABELS[inquiry.budget] || inquiry.budget || 'Ko‘rsatilmagan';
  const contact = inquiry.contact.trim();
  const contactDisplay = contact.startsWith('@')
    ? `${escapeHtml(contact)} (https://t.me/${encodeURIComponent(contact.slice(1))})`
    : escapeHtml(contact);

  return [
    `<b>YANGI BUYURTMA</b>  <code>#${escapeHtml(inquiry.id)}</code>`,
    `━━━━━━━━━━━━━━━━━━`,
    `<b>Xizmat:</b> ${escapeHtml(serviceLabel)}`,
    `<b>Ism:</b> ${escapeHtml(inquiry.name)}`,
    `<b>Aloqa:</b> ${contactDisplay}`,
    `<b>Byudjet:</b> ${escapeHtml(budgetLabel)}`,
    ``,
    `<b>Loyiha tafsilotlari:</b>`,
    `${escapeHtml(inquiry.message)}`,
    `━━━━━━━━━━━━━━━━━━`,
    `<i>Vaqt: ${escapeHtml(formatTashkentTime(inquiry.createdAt))} (Toshkent)</i>`,
    inquiry.source ? `<i>Manba: ${escapeHtml(inquiry.source)}</i>` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

async function sendToTelegram(text) {
  if (!TELEGRAM_BOT_TOKEN || TELEGRAM_CHAT_IDS.length === 0) {
    return { configured: false, sent: false, errors: ['TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan'] };
  }

  const endpoint = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const results = [];

  for (const chatId of TELEGRAM_CHAT_IDS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        results.push({ ok: false, chatId, error: data.description || `HTTP ${response.status}` });
      } else {
        results.push({ ok: true, chatId, messageId: data.result && data.result.message_id });
      }
    } catch (err) {
      results.push({
        ok: false,
        chatId,
        error: err.name === 'AbortError' ? 'Telegram API javob bermadi (timeout)' : err.message,
      });
    } finally {
      clearTimeout(timer);
    }
  }

  const sentCount = results.filter((r) => r.ok).length;
  const errors = results.filter((r) => !r.ok).map((r) => `${r.chatId}: ${r.error}`);
  return {
    configured: true,
    sent: sentCount > 0,
    sentCount,
    totalChats: TELEGRAM_CHAT_IDS.length,
    errors,
  };
}

function validateInquiry(raw) {
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const contact = typeof raw.contact === 'string' ? raw.contact.trim() : '';
  const service = typeof raw.service === 'string' ? raw.service.trim() : 'loyiha';
  const budget = typeof raw.budget === 'string' ? raw.budget.trim() : 'kelishamiz';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';
  const source = typeof raw.source === 'string' ? raw.source.trim().slice(0, 80) : '';
  const website = typeof raw.website === 'string' ? raw.website.trim() : '';

  // Honeypot spam tekshiruvi
  if (website.length > 0) {
    return { spam: true };
  }

  if (name.length < 2 || name.length > 80) {
    return { error: 'Iltimos, ismingizni to‘g‘ri kiriting (2–80 belgi).' };
  }
  if (contact.length < 3 || contact.length > 100) {
    return { error: 'Telefon raqami yoki Telegram @username kiriting.' };
  }
  if (!Object.prototype.hasOwnProperty.call(SERVICE_LABELS, service)) {
    return { error: 'Noto‘g‘ri xizmat turi tanlandi.' };
  }
  if (budget && !Object.prototype.hasOwnProperty.call(BUDGET_LABELS, budget)) {
    return { error: 'Noto‘g‘ri byudjet qiymati.' };
  }
  if (message.length < 8 || message.length > 2000) {
    return { error: 'Loyiha haqida qisqacha yozing (kamida 8 ta belgi).' };
  }

  return {
    data: { name, contact, service, budget: budget || 'kelishamiz', message, source },
  };
}

function isAdminAuthorized(req) {
  if (!ADMIN_TOKEN) return false;
  const headerToken =
    typeof req.headers['x-admin-token'] === 'string'
      ? req.headers['x-admin-token'].trim()
      : '';
  const authHeader =
    typeof req.headers.authorization === 'string' ? req.headers.authorization.trim() : '';
  const bearerToken = authHeader.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const candidate = headerToken || bearerToken;
  if (!candidate) return false;

  const expectedBuf = Buffer.from(ADMIN_TOKEN);
  const candidateBuf = Buffer.from(candidate);
  if (expectedBuf.length !== candidateBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, candidateBuf);
}

function serveStaticFile(req, res, pathname) {
  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(PUBLIC_DIR, relativePath);

  // Path traversal himoyasi
  if (!resolved.startsWith(PUBLIC_DIR + path.sep) && resolved !== PUBLIC_DIR) {
    sendJson(res, 403, { ok: false, error: 'Ruxsat etilmagan yo‘l.' });
    return;
  }

  fs.stat(resolved, (err, stats) => {
    if (err || !stats.isFile()) {
      // SPA fallback: faqat kengaytmasiz yo'llar uchun index.html
      if (!path.extname(relativePath)) {
        const indexPath = path.join(PUBLIC_DIR, 'index.html');
        fs.readFile(indexPath, (indexErr, content) => {
          if (indexErr) {
            sendJson(res, 404, { ok: false, error: 'Sahifa topilmadi.' });
            return;
          }
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(req.method === 'HEAD' ? undefined : content);
        });
        return;
      }
      sendJson(res, 404, { ok: false, error: 'Fayl topilmadi.' });
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheHeader =
      ext === '.html' || ext === '.css' || ext === '.js' ? 'no-cache' : 'public, max-age=3600';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheHeader,
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(resolved).pipe(res);
  });
}

function generateRequestId() {
  const num = crypto.randomInt(1000, 9999);
  const tag = crypto.randomBytes(1).toString('hex').toUpperCase();
  return `REQ-${tag}${num}`;
}

const server = http.createServer(async (req, res) => {
  setSecurityHeaders(res, req);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // Health check
  if (pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      service: 'portfolio-telegram-backend',
      telegramConfigured: Boolean(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_IDS.length > 0),
      adminEnabled: Boolean(ADMIN_TOKEN),
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // Buyurtma qabul qilish endpointi -> Telegramga yuboradi
  if (pathname === '/api/contact' && req.method === 'POST') {
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSec));
      sendJson(res, 429, {
        ok: false,
        error: `Juda ko‘p so‘rov yuborildi. Iltimos, ${limit.retryAfterSec} soniyadan keyin qayta urinib ko‘ring.`,
      });
      return;
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      const code = err.statusCode || 400;
      sendJson(res, code, {
        ok: false,
        error:
          code === 413
            ? 'Yuborilgan ma’lumot hajmi juda katta.'
            : 'So‘rov formati noto‘g‘ri (JSON kutilmoqda).',
      });
      return;
    }

    const validation = validateInquiry(body);
    if (validation.spam) {
      // Botlarga muvaffaqiyat ko'rsatamiz, lekin hech narsa yubormaymiz
      sendJson(res, 200, { ok: true, id: 'REQ-0000', telegramSent: true });
      return;
    }
    if (validation.error) {
      sendJson(res, 400, { ok: false, error: validation.error });
      return;
    }

    const inquiry = {
      id: generateRequestId(),
      ...validation.data,
      ip,
      userAgent: String(req.headers['user-agent'] || '').slice(0, 200),
      createdAt: new Date().toISOString(),
      telegramSent: false,
    };

    try {
      saveInquiry(inquiry);
    } catch (err) {
      console.error('So‘rovni saqlashda xatolik:', err.message);
    }

    const text = buildTelegramMessage(inquiry);
    const tgResult = await sendToTelegram(text);

    if (tgResult.configured) {
      updateInquiryStatus(inquiry.id, {
        telegramSent: tgResult.sent,
        telegramError: tgResult.errors.length ? tgResult.errors.join('; ') : undefined,
      });

      if (!tgResult.sent) {
        console.error('Telegram yuborishda xatolik:', tgResult.errors.join(' | '));
        sendJson(res, 502, {
          ok: false,
          id: inquiry.id,
          telegramSent: false,
          error:
            'So‘rov serverda saqlandi, lekin Telegram’ga yuborishda xatolik yuz berdi. Iltimos, to‘g‘ridan-to‘g‘ri Telegram orqali yozing.',
        });
        return;
      }

      sendJson(res, 200, {
        ok: true,
        id: inquiry.id,
        telegramSent: true,
        message: 'So‘rovingiz muvaffaqiyatli yuborildi! Tez orada Telegram orqali bog‘lanaman.',
      });
      return;
    }

    // Telegram token hali kiritilmagan bo'lsa ham mahalliy test uchun saqlaymiz
    console.warn(`[OGOHLANTIRISH] Telegram sozlanmagan. So‘rov #${inquiry.id} data/inquiries.json ga saqlandi.`);
    sendJson(res, 200, {
      ok: true,
      id: inquiry.id,
      telegramSent: false,
      mode: 'local-saved',
      message:
        'So‘rovingiz saqlandi (demo rejim). Telegram xabarlari kelishi uchun TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID muhit o‘zgaruvchilarini kiriting.',
    });
    return;
  }

  // Saqlangan so'rovlar ro'yxati (faqat ADMIN_TOKEN bilan)
  if (pathname === '/api/inquiries' && req.method === 'GET') {
    if (!ADMIN_TOKEN) {
      sendJson(res, 403, {
        ok: false,
        error: 'Ushbu bo‘lim o‘chirilgan. Yoqish uchun ADMIN_TOKEN muhit o‘zgaruvchisini belgilang.',
      });
      return;
    }
    if (!isAdminAuthorized(req)) {
      sendJson(res, 401, { ok: false, error: 'Noto‘g‘ri admin kalit.' });
      return;
    }
    sendJson(res, 200, { ok: true, items: readInquiries() });
    return;
  }

  // Noma'lum API yo'llari
  if (pathname.startsWith('/api/')) {
    sendJson(res, 404, { ok: false, error: 'API manzili topilmadi.' });
    return;
  }

  // Statik frontend fayllarini berish
  if (req.method === 'GET' || req.method === 'HEAD') {
    serveStaticFile(req, res, pathname);
    return;
  }

  sendJson(res, 405, { ok: false, error: 'Usul qo‘llab-quvvatlanmaydi.' });
});

server.listen(PORT, HOST, () => {
  const tgStatus =
    TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_IDS.length > 0
      ? `SOZLANGAN (${TELEGRAM_CHAT_IDS.length} ta chat)`
      : 'SOZLANMAGAN (TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID ni kiriting)';
  console.log(`\nPortfolio server ishga tushdi: http://localhost:${PORT}`);
  console.log(`Telegram integratsiya: ${tgStatus}`);
  console.log(`Admin API (/api/inquiries): ${ADMIN_TOKEN ? 'FAOL' : 'OCHIQ EMAS (ADMIN_TOKEN yo‘q)'}\n`);
});

function shutdown(signal) {
  console.log(`\n${signal} qabul qilindi. Server yopilmoqda...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
