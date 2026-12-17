const express = require("express");
const path = require("path");
const { startTelegramBot } = require("./bot");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "SAT Academy",
    telegramBotConfigured: Boolean(process.env.TELEGRAM_BOT_TOKEN)
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("SAT Academy running on " + PORT);
  startTelegramBot();
});
