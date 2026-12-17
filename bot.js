const TelegramBot = require("node-telegram-bot-api");

function startTelegramBot() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.log("Telegram bot disabled: TELEGRAM_BOT_TOKEN is not set.");
    return null;
  }

  const siteUrl = (process.env.SITE_URL || process.env.WEBSITE_URL || "").trim();
  let validSiteUrl = "";
  try {
    const parsed = new URL(siteUrl);
    if (parsed.protocol === "https:") validSiteUrl = parsed.toString().replace(/\/$/, "");
  } catch (_) {
    // Site buttons remain unavailable until a valid HTTPS URL is configured.
  }

  const bot = new TelegramBot(token, { polling: true });
  const page = (file) => validSiteUrl ? validSiteUrl + "/" + file : "";
  const button = (label, url) => url ? [{ text: label, url }] : [];
  const sendPage = (chatId, file, message, label = "🌐 Saytni ochish") => {
    const url = page(file);
    return bot.sendMessage(chatId, message, url ? {
      reply_markup: { inline_keyboard: [button(label, url)] }
    } : {});
  };

  const commands = [
    { command: "start", description: "Asosiy menyu" },
    { command: "help", description: "Barcha buyruqlar" },
    { command: "site", description: "SAT Academy saytini ochish" },
    { command: "tests", description: "SAT sinov imtihonlari" },
    { command: "practice", description: "Mavzuli mashqlar" },
    { command: "math", description: "SAT Math mashqlari" },
    { command: "rw", description: "Reading & Writing mashqlari" },
    { command: "results", description: "Natijalar bo‘limi" },
    { command: "premium", description: "Premium tariflari" },
    { command: "materials", description: "O‘quv materiallari" },
    { command: "universities", description: "Universitetlar va grantlar" },
    { command: "iq", description: "IQ test bo‘limi holati" },
    { command: "ai", description: "AI Ustoz bo‘limi holati" },
    { command: "plan", description: "Tayyorgarlik rejasi" },
    { command: "about", description: "Loyiha haqida" }
  ];
  bot.setMyCommands(commands).catch((error) =>
    console.error("Could not register Telegram commands:", error.message)
  );

  const mainKeyboard = {
    inline_keyboard: [
      [{ text: "📝 SAT testlari", url: page("mock-test.html") || undefined }],
      [{ text: "✍️ Mashqlar", url: page("practice.html") || undefined }],
      [
        { text: "📊 Natijalar", url: page("progress.html") || undefined },
        { text: "💎 PREMIUM", url: page("pricing.html") || undefined }
      ],
      [
        { text: "📚 Materiallar", url: page("resources.html") || undefined },
        { text: "🎓 Universitetlar", url: page("universities.html") || undefined }
      ]
    ].map(row => row.filter(item => item.url))
  };

  bot.onText(/^\/start(?:@\w+)?(?:\s+.*)?$/, (msg) => {
    const text = [
      "🎓 SAT Academy botiga xush kelibsiz!",
      "",
      "Bu bot orqali SAT Academy bo‘limlariga tez o‘tishingiz mumkin.",
      "",
      "📝 /tests — sinov imtihonlari",
      "✍️ /practice — mavzuli mashqlar",
      "➗ /math — SAT Math",
      "📖 /rw — Reading & Writing",
      "📊 /results — natijalar",
      "💎 /premium — tariflar",
      "📚 /materials — materiallar",
      "🌍 /universities — universitetlar va grantlar",
      "🧠 /iq — IQ test holati",
      "🤖 /ai — AI Ustoz holati",
      "🗓 /plan — tayyorgarlik rejasi",
      "❔ /help — barcha buyruqlar"
    ].join("\n");
    bot.sendMessage(msg.chat.id, text, validSiteUrl ? { reply_markup: mainKeyboard } : {});
  });

  bot.onText(/^\/site(?:@\w+)?$/, (msg) => {
    if (!validSiteUrl) {
      return bot.sendMessage(msg.chat.id, "Sayt havolasi sozlanmagan. Administrator Render'dagi SITE_URL qiymatini tekshirishi kerak.");
    }
    bot.sendMessage(msg.chat.id, "🌐 SAT Academy saytiga kirish:", {
      reply_markup: { inline_keyboard: [button("Saytni ochish", validSiteUrl)] }
    });
  });

  bot.onText(/^\/(?:tests|test)(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "mock-test.html",
      "📝 SAT sinov markazi\nReading & Writing va Math bo‘yicha sinov bo‘limini oching. Saytdagi ko‘rsatmalarga amal qiling.")
  );

  bot.onText(/^\/(?:practice|mashq)(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "practice.html",
      "✍️ Mashqlar markazi\nMavzuni tanlang, savollarga javob bering va izohlarni o‘rganing.")
  );

  bot.onText(/^\/math(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "practice.html",
      "➗ SAT Math\nAlgebra, Advanced Math, Problem-Solving va Geometry mashqlarini oching.")
  );

  bot.onText(/^\/(?:rw|reading)(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "practice.html",
      "📖 Reading & Writing\nGrammar, punctuation, transitions va vocabulary mashqlarini oching.")
  );

  bot.onText(/^\/(?:results|natija)(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "progress.html",
      "📊 Natijalar bo‘limi\nEslatma: hozirgi sayt versiyasida natijalar brauzerning o‘zida saqlanadi. Telegram bot bilan hisoblararo sinxronlash hali ulanmagan.")
  );

  bot.onText(/^\/premium(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "pricing.html",
      "💎 SAT PREMIUM tariflari\n\n• 3 oy — 15 000 so‘m\n• 12 oy — 70 000 so‘m\n\n1 oylik narx: taxminan 6 000 so‘m.\n\nDiqqat: tariflar saytda ko‘rsatilgan reja; onlayn to‘lov va obunani avtomatik faollashtirish hali ulanmagan.")
  );

  bot.onText(/^\/(?:materials|material)(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "resources.html",
      "📚 O‘quv materiallari\nSAT formulalari, Reading strategiyalari, grammar va rasmiy tayyorlov resurslari.")
  );

  bot.onText(/^\/(?:universities|grant)(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "universities.html",
      "🌍 Universitetlar va grantlar\nXalqaro universitetlar, qabul talablari va scholarship resurslarini ko‘ring.")
  );

  bot.onText(/^\/iq(?:@\w+)?$/, (msg) =>
    bot.sendMessage(msg.chat.id,
      "🧠 IQ TEST\nBu buyruq qo‘shildi. IQ test moduli hozircha bot yoki saytda ishga tushirilmagan; tayyor bo‘lmaguncha natija yoki test mavjud deb ko‘rsatilmaydi.")
  );

  bot.onText(/^\/ai(?:@\w+)?$/, (msg) =>
    bot.sendMessage(msg.chat.id,
      "🤖 AI USTOZ\nAI Ustoz buyrug‘i qo‘shildi. Haqiqiy AI suhbat va shaxsiy tahlil xizmati hali botga ulanmagan.")
  );

  bot.onText(/^\/plan(?:@\w+)?$/, (msg) =>
    bot.sendMessage(msg.chat.id, [
      "🗓 SAT uchun haftalik tayyorgarlik rejasi",
      "",
      "Dushanba — Algebra va tenglamalar",
      "Seshanba — Reading: asosiy g‘oya va dalillar",
      "Chorshanba — Advanced Math",
      "Payshanba — Grammar va punctuation",
      "Juma — Problem-Solving va Data Analysis",
      "Shanba — Aralash mashqlar va xatolar tahlili",
      "Yakshanba — Takrorlash va yengil sinov",
      "",
      "Har mashg‘ulotda xatolaringiz sababini yozib boring."
    ].join("\n"))
  );

  bot.onText(/^\/about(?:@\w+)?$/, (msg) =>
    sendPage(msg.chat.id, "about.html",
      "🎓 SAT Academy — Digital SAT tayyorgarligi, mashqlar va o‘quv resurslari uchun mustaqil ta’lim loyihasi. College Board bilan rasmiy aloqasi yo‘q.")
  );

  bot.onText(/^\/(?:help|commands)(?:@\w+)?$/, (msg) => {
    bot.sendMessage(msg.chat.id, [
      "📚 SAT Academy — buyruqlar ro‘yxati",
      "",
      "/start — asosiy menyu",
      "/site — saytni ochish",
      "/tests — SAT sinov imtihonlari",
      "/practice — mavzuli mashqlar",
      "/math — SAT Math mashqlari",
      "/rw — Reading & Writing mashqlari",
      "/results — natijalar bo‘limi",
      "/premium — Premium tariflari",
      "/materials — o‘quv materiallari",
      "/universities — universitetlar va grantlar",
      "/iq — IQ test moduli holati",
      "/ai — AI Ustoz moduli holati",
      "/plan — haftalik tayyorgarlik rejasi",
      "/about — loyiha haqida",
      "/help — ushbu buyruqlar ro‘yxati"
    ].join("\n"));
  });

  bot.on("polling_error", (error) => {
    console.error("Telegram polling error:", error.message);
  });

  console.log("SAT Academy Telegram bot polling started.");
  return bot;
}

module.exports = { startTelegramBot };
