// ============================================================
// BU FAYLNI O'ZINGIZGA MOSLAB TAHRIRLANG!
// Ismingiz, Telegram username, xizmat narxlari va loyihalarni
// shu yerning o'zida o'zgartirishingiz mumkin.
// ============================================================

window.PORTFOLIO_DATA = {
  brand: 'Zohidjon.dev',
  owner: {
    name: 'Zohidjon',
    monogram: 'ZD',
    role: 'Full-Stack Dasturchi • Telegram Bot & Mini App Mutaxassisi',
    location: 'O‘zbekiston • Masofaviy',
    availability: 'Yangi buyurtmalar uchun ochiq',
    responseTime: 'Odatda 15–30 daqiqada javob',
    subtitle:
      'G‘oyadan ishga tushirishgacha to‘liq sikl: zamonaviy veb-loyihalar, avtomatlashtirilgan Telegram botlar, qulay Mini App’lar va tezkor backend tizimlar.',
    aboutParagraphs: [
      'Men bizneslar va startaplar uchun ishlaydigan, foydalanishga qulay raqamli mahsulotlar yarataman. Oddiy landing saytdan tortib, to‘lov tizimli Telegram bot va murakkab Mini App’largacha — barchasi toza arxitektura bilan quriladi.',
      'Asosiy maqsadim — sizga shunchaki kod emas, balki mijoz olib keladigan, vaqtingizni tejaydigan va oson kengaytiriladigan tayyor tizim topshirish. Har bir buyurtmadan so‘ng ishga tushirish va texnik yordamda ham yoningizda bo‘laman.',
    ],
    stats: [
      { value: 30, suffix: '+', label: 'Topshirilgan loyiha' },
      { value: 15, suffix: '+', label: 'Faol bot va Mini App' },
      { value: 24, suffix: '/7', label: 'Barqaror backend' },
    ],
    highlights: [
      { icon: 'zap', title: 'Tez ishga tushirish', text: 'MVP versiyani qisqa muddatda tayyorlab beraman.' },
      { icon: 'card', title: 'To‘lov & API integratsiya', text: 'Click, Payme, Uzum, CRM va Google Sheets.' },
      { icon: 'layers', title: 'Toza arxitektura', text: 'Keyinchalik yangi funksiyalar qo‘shish oson.' },
      { icon: 'shield', title: 'Doimiy yordam', text: 'Serverga joylash va topshirgandan keyingi qo‘llab-quvvatlash.' },
    ],
  },

  contacts: {
    telegramUsername: 'Zohidjon20122012', // "@" belgisiz yozing
    phone: '+998 90 123 45 67',
    email: 'hello@zohidjon.dev',
    location: 'O‘zbekiston (masofaviy ham ishlayman)',
    workHours: 'Har kuni, 09:00 – 21:00',
    github: 'https://github.com/Zohidjon20122012',
  },

  // Agar frontend va backend alohida domenda tursa, API manzilini yozing.
  // Bitta serverda tursa '' (bo'sh) qoldiring.
  apiBaseUrl: '',

  marqueeTech: [
    'Node.js',
    'React',
    'Next.js',
    'Telegram Bot API',
    'Telegram Mini Apps',
    'TypeScript',
    'Python / FastAPI',
    'PostgreSQL',
    'Click & Payme',
    'REST API',
    'Docker',
    'Render & VPS',
  ],

  techStack: [
    {
      group: 'Frontend',
      items: ['HTML5 / CSS3', 'JavaScript (ES6+)', 'React', 'Next.js', 'Tailwind CSS'],
    },
    {
      group: 'Backend & Baza',
      items: ['Node.js', 'Express', 'Python (FastAPI)', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      group: 'Telegram Ekotizimi',
      items: ['Telegraf / grammY', 'aiogram 3', 'Mini Apps SDK', 'WebApp Auth', 'Payments'],
    },
    {
      group: 'Integratsiya & Deploy',
      items: ['Click / Payme', 'REST API', 'Docker', 'Nginx', 'Render / VPS', 'Git'],
    },
  ],

  services: [
    {
      id: 'loyiha',
      icon: 'code',
      title: 'Loyiha yasash',
      subtitle: 'Veb-saytlar, platformalar va admin panellar',
      description:
        'Biznesingiz uchun tezkor, mobilga to‘liq moslashgan veb-sayt, CRM, onlayn do‘kon yoki shaxsiy SaaS platformalarini noldan ishlab chiqaman.',
      features: [
        'Landing page, korporativ sayt va kataloglar',
        'Shaxsiy kabinet va qulay admin panel',
        'REST API, ma’lumotlar bazasi va backend',
        'SEO tayyorgarlik va Telegram’ga so‘rov yuborish',
      ],
      price: '$200 dan',
      timeline: '5–21 kun',
    },
    {
      id: 'bot',
      icon: 'bot',
      title: 'Telegram bot yasash',
      subtitle: 'Avtomatlashtirish, savdo va qo‘llab-quvvatlash',
      description:
        'Mijozlarni 24/7 qabul qiladigan, buyurtmalarni tartiblaydigan va to‘lovlarni avtomatik tekshiradigan aqlli Telegram botlar yarataman.',
      features: [
        'Buyurtma, yetkazib berish va navbat botlari',
        'Click / Payme / Uzum to‘lov tizimlari',
        'Google Sheets, CRM va AI integratsiyasi',
        'Admin panel, statistika va broadcast xabarlar',
      ],
      price: '$100 dan',
      timeline: '3–10 kun',
      featured: true,
    },
    {
      id: 'miniapp',
      icon: 'app',
      title: 'Telegram Mini App yasash',
      subtitle: 'Telegram ichida ishlaydigan to‘liq ilova',
      description:
        'Foydalanuvchi Telegram’dan chiqmasdan mahsulot tanlaydigan, savatchaga qo‘shadigan, bron qiladigan va to‘lov o‘tkazadigan zamonaviy WebApp.',
      features: [
        'Zamonaviy mobil-first interfeys (dark/light)',
        'Xavfsiz Telegram initData autentifikatsiyasi',
        'Katalog, filtr, savatcha va bonus tizimi',
        'Bot bilan to‘liq bog‘langan backend API',
      ],
      price: '$250 dan',
      timeline: '7–20 kun',
    },
  ],

  projects: [
    {
      id: 'proj-1',
      category: 'miniapp',
      categoryLabel: 'Mini App',
      accent: 'violet',
      title: 'TezFood — Yetkazib berish Mini App',
      summary: 'Telegram ichida ishlaydigan restoran katalogi, savatcha, geo-manzil tanlash va real-vaqt buyurtma kuzatuvi.',
      challenge: 'Mijozlar oddiy bot tugmalarida uzoq menyudan qiynalib, buyurtmani yarim yo‘lda tashlab ketishayotgan edi.',
      solution: 'Zamonaviy Telegram Mini App interfeysi, tezkor kategoriya filtri, bonus ballar va Click/Payme to‘lovli backend qurildi.',
      result: 'Buyurtmani rasmiylashtirish vaqti 2 barobar qisqardi.',
      tech: ['React', 'Node.js', 'Telegram WebApp', 'PostgreSQL', 'Payme'],
      year: '2026',
    },
    {
      id: 'proj-2',
      category: 'bot',
      categoryLabel: 'Telegram bot',
      accent: 'teal',
      title: 'AvtoService — Navbat va CRM Bot',
      summary: 'Avtomobil servisi uchun onlayn yozilish, usta tanlash, SMS/Telegram eslatma va kunlik tushum hisoboti.',
      challenge: 'Qo‘ng‘iroqlar ko‘pligi sababli yozilishlar chalkashib ketardi va admin har bir mijozni qo‘lda kiritardi.',
      solution: 'Bo‘sh vaqtlarni avtomatik ko‘rsatadigan bot, Google Sheets sinxronizatsiyasi va admin uchun tezkor tasdiqlash paneli yaratildi.',
      result: 'Kunlik qo‘ng‘iroqlar yuklamasi 65% ga kamaydi.',
      tech: ['Node.js', 'grammY', 'Google Sheets API', 'MongoDB'],
      year: '2026',
    },
    {
      id: 'proj-3',
      category: 'loyiha',
      categoryLabel: 'Loyiha',
      accent: 'sky',
      title: 'EduTrack — O‘quv markaz platformasi',
      summary: 'Kurslar katalogi, o‘quvchilar kabineti, davomat, uy vazifalari va ota-onalarga Telegram xabarnoma tizimi.',
      challenge: 'Guruhlar soni oshgach, to‘lovlar va davomatni Excel fayllarda nazorat qilish imkonsiz bo‘lib qolgan edi.',
      solution: 'Rollar bo‘yicha ajratilgan web-panel (Admin, O‘qituvchi, O‘quvchi) va avtomatik Telegram ogohlantirishlari ishga tushirildi.',
      result: 'Hisobot tayyorlash soatlar o‘rniga soniyalar oladi.',
      tech: ['React', 'FastAPI', 'PostgreSQL', 'Telegram Bot API'],
      year: '2025',
    },
    {
      id: 'proj-4',
      category: 'miniapp',
      categoryLabel: 'Mini App',
      accent: 'violet',
      title: 'ModaBox — Katalog & Bonus Mini App',
      summary: 'Kiyim-kechak do‘koni uchun rang/o‘lcham tanlash, keshbek tizimi va do‘kon menejeriga avtomatik zakaz yuborish.',
      challenge: 'Instagram’dan kelgan mijozlar narx va o‘lcham so‘rab kutib qolishardi.',
      solution: 'Telegram Mini App ichida jonli qoldiq ko‘rinadigan katalog va bir tugmada buyurtma yuborish oqimi yaratildi.',
      result: 'Menejerlar tezligi va konversiya sezilarli oshdi.',
      tech: ['JavaScript', 'Node.js', 'Express', 'SQLite', 'Mini App SDK'],
      year: '2025',
    },
    {
      id: 'proj-5',
      category: 'bot',
      categoryLabel: 'Telegram bot',
      accent: 'teal',
      title: 'PayGate — Pullik kanal & Obuna Bot',
      summary: 'Yopiq Telegram kanallarga avtomatik kirish berish, obuna muddatini kuzatish va chek/to‘lovni tekshirish tizimi.',
      challenge: 'Obunachilar muddatini qo‘lda kuzatish va guruhdan chiqarish katta vaqt talab qilardi.',
      solution: 'Avtomatik eslatma, qayta to‘lash havolasi va muddati tugaganlarni nazorat qiluvchi ishonchli bot-server ishlab chiqildi.',
      result: '100% avtomatlashtirilgan obuna boshqaruvi.',
      tech: ['Python', 'aiogram 3', 'PostgreSQL', 'Click API', 'Redis'],
      year: '2026',
    },
    {
      id: 'proj-6',
      category: 'loyiha',
      categoryLabel: 'Loyiha',
      accent: 'sky',
      title: 'StroyHub — Qurilish kompaniyasi sayti',
      summary: 'Zamonaviy korporativ sayt, loyiha kalkulyatori va barcha so‘rovlarni Telegram guruhga uzatuvchi backend.',
      challenge: 'Eski sayt mobil telefonlarda sekin ochilar va qoldirilgan arizalar yo‘qolib qolardi.',
      solution: 'Tezkor responsive frontend, narx kalkulyatori va dublikat/spam himoyali Telegram API backend ulandi.',
      result: 'Saytdan keluvchi murojaatlar oqimi barqarorlashdi.',
      tech: ['HTML/CSS', 'JavaScript', 'Node.js', 'Telegram Bot API'],
      year: '2025',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'So‘rov va tahlil',
      text: 'Sayt orqali yoki Telegram’da vazifangizni qisqacha yozasiz. Kerakli funksiyalarni birga aniqlab olamiz.',
    },
    {
      step: '02',
      title: 'Reja, muddat va narx',
      text: 'Ish hajmi, texnologiyalar, aniq muddat va shaffof narx bo‘yicha kelishib olamiz.',
    },
    {
      step: '03',
      title: 'Dasturlash va test',
      text: 'Frontend, backend, bot yoki Mini App bosqichma-bosqich qurilib, jarayonni ko‘rsatib boraman.',
    },
    {
      step: '04',
      title: 'Ishga tushirish va yordam',
      text: 'Serverga joylab, Telegram bilan bog‘lab topshiraman va boshlang‘ich davrda texnik yordam beraman.',
    },
  ],

  faqs: [
    {
      q: 'Narxlar qanday belgilanadi?',
      a: 'Narx loyiha hajmi, funksiyalar soni va integratsiyalarga (masalan, Click/Payme, CRM, admin panel) qarab kelishiladi. Boshlang‘ich suhbatdan so‘ng aniq va shaffof smeta beraman.',
    },
    {
      q: 'Telegram bot yoki sayt qancha vaqtda tayyor bo‘ladi?',
      a: 'Oddiy Telegram bot yoki landing sayt odatda 3–7 kun ichida, to‘liq Mini App yoki admin panelli murakkab platformalar 10–21 kun ichida ishga tushiriladi.',
    },
    {
      q: 'To‘lov qanday amalga oshiriladi?',
      a: 'Odatda bosqichma-bosqich: 30–50% oldindan kelishuv bilan ish boshlanadi, qolgan qismi loyiha testdan o‘tib topshirilgandan keyin to‘lanadi.',
    },
    {
      q: 'Ishga tushirgandan keyin texnik yordam berasizmi?',
      a: 'Ha. Serverga (Render, VPS yoki domen) joylab berish va topshirgandan keyingi boshlang‘ich qo‘llab-quvvatlash bepul. Keyinchalik yangi funksiyalar qo‘shishda ham yordam beraman.',
    },
  ],
};
