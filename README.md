# Практическая работа №4.6 - PWA, Service Worker и стратегии кэширования

## Описание
Progressive Web App (PWA) DevPulse с тремя стратегиями кэширования: Cache-First, Network-First и Stale-While-Revalidate.

## Структура проекта
- `server.js` — Express-сервер с API `/api/news` и `/api/tips`
- `public/manifest.webmanifest` — веб-манифест PWA
- `public/sw.js` — Service Worker с тремя стратегиями кэширования
- `public/index.html` — главная страница PWA
- `public/offline.html` — резервная страница для офлайн-режима
- `public/icons/` — иконки 192×192 и 512×512

## Стратегии кэширования
- **Cache-First** — для статики (CSS, JS, иконки)
- **Network-First** — для `/api/news` (свежие данные)
- **Stale-While-Revalidate** — для `/api/tips` (мгновенный ответ + фоновое обновление)

