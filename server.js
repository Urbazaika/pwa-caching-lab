const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/news', (req, res) => {
  const items = [
    { id: 1, title: 'Выход Node.js 22 LTS', category: 'Backend', summary: 'Новая LTS-версия Node.js получила улучшенную производительность и поддержку новых API.' },
    { id: 2, title: 'React 19: новые возможности', category: 'Frontend', summary: 'React 19 представил серверные компоненты, действия и улучшенную работу с формами.' },
    { id: 3, title: 'TypeScript 5.5: вывод типов', category: 'Языки', summary: 'Новая версия TypeScript улучшила вывод типов для функций и генериков.' },
    { id: 4, title: 'Docker Desktop 4.30', category: 'DevOps', summary: 'Обновление Docker Desktop принесло улучшения в производительность и безопасность.' },
    { id: 5, title: 'PostgreSQL 16: новые функции', category: 'Базы данных', summary: 'PostgreSQL 16 добавил поддержку JSONB-индексов и улучшил репликацию.' },
    { id: 6, title: 'VS Code: AI-ассистент Copilot', category: 'Инструменты', summary: 'GitHub Copilot теперь интегрирован в VS Code и помогает писать код быстрее.' }
  ];
  res.json({ items, serverTime: new Date().toISOString() });
});

app.get('/api/tips', (req, res) => {
  setTimeout(() => {
    const items = [
      { id: 1, title: 'Используй async/await', text: 'Вместо цепочек .then() используй async/await для более читаемого асинхронного кода.' },
      { id: 2, title: 'Кэшируй статику', text: 'CSS, JS и иконки можно кэшировать надолго — они редко меняются.' },
      { id: 3, title: 'Проверяй response.ok', text: 'Перед сохранением ответа в кэш всегда проверяй response.ok, чтобы не закэшировать ошибку.' },
      { id: 4, title: 'Используй response.clone()', text: 'Поток Response одноразовый — клонируй его перед записью в Cache API.' }
    ];
    res.json({ items, updatedAt: new Date().toISOString() });
  }, 800);
});

app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
});