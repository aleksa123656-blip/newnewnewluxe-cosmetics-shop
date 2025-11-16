const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Добавляем CORS для Telegram
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// ... остальной код сервера (товары, корзина, API) остается без изменений ...

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🛍️ Магазин Luxe Cosmetics запущен!`);
    console.log(`📍 Ссылка: http://localhost:${PORT}`);
});