# SAT Academy

SAT Academy — Digital SAT tayyorgarligi uchun mustaqil ta'lim platformasi.

## Hozirgi versiya
- Responsive ko'p sahifali website: bosh sahifa, kurslar, mashqlar, sinov markazi, o'quvchi kabineti, materiallar, universitetlar/grantlar, tariflar, loyiha haqida va kirish sahifasi.
- SAT Math va Reading & Writing bo'yicha original o'quv savollari, javob tekshirish va izohlar.
- Natijalarni brauzerning localStorage xotirasida saqlash.
- Mobil va desktop ekranlariga mos dizayn.
- Express server va /health endpoint.
- Telegram bot: /start, /site va /help buyruqlari; saytga xavfsiz HTTPS havola.

## Ishga tushirish
```bash
npm install
npm start
```
Server `PORT` environment variable'dan port oladi (default: 3000).

## Telegram botni sozlash
Render'dagi Environment bo'limiga quyidagi qiymatlarni qo'shing:
- `TELEGRAM_BOT_TOKEN` — BotFather bergan maxfiy token.
- `SITE_URL` — SAT Academy saytining to'liq HTTPS manzili.

Tokenni GitHub kodiga, README fayliga yoki ochiq chatga yozmang. Token faqat Render Environment Variables'da saqlansin. Telegram polling ishlatilgani uchun Render'da bitta faol service instance ishlating.

## Render sozlamalari
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`

## Muhim cheklovlar
Bu hozircha kengaytirilgan frontend MVP. Hali server-side ro'yxatdan o'tish/kirish, PostgreSQL, admin paneli, cloud sinxronlash, to'liq 98 savolli test banki, modul adaptivligi va rasmiy SAT balliga kalibrlangan scoring mavjud emas. Saytdagi savollar original mashq savollari bo'lib, College Board savollarining nusxasi emas. Natijalar rasmiy SAT balli hisoblanmaydi.

SAT Academy College Board bilan bog'liq yoki u tomonidan tasdiqlangan platforma emas.
