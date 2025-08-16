import TelegramBot from "node-telegram-bot-api";

// استفاده از متغیر محیطی برای امنیت
const token = process.env.TOKEN;

// 📌 آدرس پورتال مرخصی (می‌تونی تغییر بدی)
const leavePortalLink = "https://your-portal-link.com";

// ساخت ربات با polling
const bot = new TelegramBot(token, { polling: true });

// شنیدن پیام‌ها
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text?.toLowerCase();

  // اگر پیام شامل "مرخصی" بود
  if (text.includes("مرخصی")) {
    bot.sendMessage(chatId, `🔗 لینک پورتال مرخصی: ${leavePortalLink}`);
  }
});
