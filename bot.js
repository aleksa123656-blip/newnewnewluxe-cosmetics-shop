const TelegramBot = require('node-telegram-bot-api');
const express = require('express');

const app = express();

// Ваши данные
const token = '8529167440:AAGHOPEtGMm0XwaiRqCaidZCCQk0wt1fGA0';
const MANAGER_CHAT_ID = '207347486';
const WEB_APP_URL = process.env.WEB_APP_URL || 'https://ваш-сайт.vercel.app';

const bot = new TelegramBot(token, { polling: true });

console.log('🤖 Бот Luxe Cosmetics запущен!');

// Премиум приветствие
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  
  const welcomeText = `⚜️ Добро пожаловать в Luxe Cosmetics ⚜️

Оригинальная премиальная косметика из Европы

🎁 100% оригинальная продукция
✈️ Доставка из Франции, Швейцарии, Италии
💎 Люксовые бренды: La Mer, Chanel, Dior
👑 Персональный консультант`;

  const keyboard = {
    inline_keyboard: [[
      {
        text: '🛍️ Открыть каталог',
        web_app: { url: WEB_APP_URL }
      }
    ]]
  };

  bot.sendMessage(chatId, welcomeText, {
    reply_markup: keyboard
  });
});

// Обработка заказов из Mini-App
bot.on('message', (msg) => {
  if (msg.web_app_data) {
    try {
      const order = JSON.parse(msg.web_app_data.data);
      const orderNumber = `LC${Date.now().toString().slice(-6)}`;
      
      console.log('📦 Новый заказ:', orderNumber);

      // Форматируем заказ для менеджера
      const orderText = `🆕 НОВЫЙ ЗАКАЗ LUXE COSMETICS 🆕

Номер заказа: #${orderNumber}
Клиент: ${order.name || 'Не указано'}
Телефон: ${order.phone || 'Не указано'}

Адрес доставки:
${order.address || 'Не указано'}

Состав заказа:
${order.items ? order.items.map(item => `• ${item.brand || ''} ${item.name || ''} - ${item.price || ''}`).join('\n') : 'Нет товаров'}

Общая сумма: ${order.total || 0} ₽`;

      // Отправляем менеджеру (вам)
      bot.sendMessage(MANAGER_CHAT_ID, orderText);
      
      // Подтверждение клиенту
      bot.sendMessage(msg.chat.id,
        `👑 Ваш заказ принят! 👑\n\nНомер заказа: #${orderNumber}\nСумма: ${order.total || 0} ₽\n\n💎 Наш менеджер свяжется с вами в течение 15 минут.`
      );
      
    } catch (error) {
      console.error('❌ Ошибка обработки заказа:', error);
      bot.sendMessage(msg.chat.id, '❌ Произошла ошибка. Пожалуйста, попробуйте еще раз.');
    }
  }
});

// Простой веб-сервер для Vercel
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Luxe Cosmetics Bot is running!'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
});

module.exports = app;