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
    if (parsed.protocol === "https:") validSiteUrl = parsed.toString();
  } catch (_) {
    // The site button stays hidden until a valid HTTPS URL is configured.
  }

  const bot = new TelegramBot(token, { polling: true });

  const menu = validSiteUrl
    ? { inline_keyboard: [[{ text: "🌐 SAT Academy saytini ochish", url: validSiteUrl }]] }
    : undefined;

  bot.onText(/^\/start(?:@\w+)?(?:\s+.*)?$/, (msg) => {
    const chatId = msg.chat.id;
    const text = [
      "🎓 SAT Academy'ga xush kelibsiz!",
      "",
      "Bu bot orqali platformaga tez kirishingiz mumkin.",
      "Saytni ochish uchun quyidagi tugmani bosing.",
      "",
      "Buyruqlar: /site — saytni ochish, /help — yordam."
    ].join("\n");
    bot.sendMessage(chatId, text, menu ? { reply_markup: menu } : {});
  });

  bot.onText(/^\/site(?:@\w+)?$/, (msg) => {
    if (!validSiteUrl) {
      return bot.sendMessage(msg.chat.id, "Sayt havolasi hali sozlanmagan. Administrator Render'da SITE_URL qiymatini kiritishi kerak.");
    }
    bot.sendMessage(msg.chat.id, "SAT Academy saytiga kirish:", {
      reply_markup: menu
    });
  });

  bot.onText(/^\/help(?:@\w+)?$/, (msg) => {
    bot.sendMessage(msg.chat.id, [
      "📚 SAT Academy yordam",
      "",
      "/start — asosiy menyu",
      "/site — SAT Academy saytini ochish",
      "/help — buyruqlar ro'yxati",
      "",
      "Test natijalari va akkauntlarni sayt bilan sinxronlash keyingi bosqichda umumiy ma'lumotlar bazasi orqali ulanadi."
    ].join("\n"));
  });

  bot.on("polling_error", (error) => {
    console.error("Telegram polling error:", error.message);
  });

  console.log("SAT Academy Telegram bot polling started.");
  return bot;
}

module.exports = { startTelegramBot };
