const networkStatus = document.getElementById('network-status');
const swStatus = document.getElementById('sw-status');
const newsList = document.getElementById('news-list');
const tipsList = document.getElementById('tips-list');
const lastNewsUpdate = document.getElementById('last-news-update');
const lastTipsUpdate = document.getElementById('last-tips-update');
const refreshBtn = document.getElementById('refresh-btn');
const installBtn = document.getElementById('install-btn');

let deferredPrompt = null;

function updateNetworkStatus() {
  if (navigator.onLine) {
    networkStatus.textContent = 'Онлайн';
    networkStatus.className = 'status-badge online';
  } else {
    networkStatus.textContent = 'Офлайн';
    networkStatus.className = 'status-badge offline';
  }
}

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

async function registerSW() {
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      swStatus.textContent = 'SW: активен';
      swStatus.className = 'status-badge sw-active';
      console.log('SW зарегистрирован, scope:', reg.scope);
    } catch (err) {
      swStatus.textContent = 'SW: ошибка';
      console.error('Ошибка регистрации SW:', err);
    }
  } else {
    swStatus.textContent = 'SW: не поддерживается';
  }
}

registerSW();

async function loadNews() {
  try {
    const res = await fetch('/api/news');
    const data = await res.json();
    lastNewsUpdate.textContent = `Последнее обновление: ${new Date(data.serverTime).toLocaleString('ru-RU')}`;
    if (data.items.length === 0) {
      newsList.innerHTML = '<p class="empty">Нет новостей</p>';
      return;
    }
    newsList.innerHTML = data.items.map((item) => `
      <div class="card">
        <div class="card-title">${escapeHtml(item.title)}</div>
        <div class="card-meta">${escapeHtml(item.category)}</div>
        <div class="card-summary">${escapeHtml(item.summary)}</div>
      </div>
    `).join('');
  } catch (err) {
    newsList.innerHTML = '<p class="empty">Не удалось загрузить новости</p>';
  }
}

async function loadTips() {
  try {
    const res = await fetch('/api/tips');
    const data = await res.json();
    lastTipsUpdate.textContent = `Последнее обновление: ${new Date(data.updatedAt).toLocaleString('ru-RU')}`;
    if (data.items.length === 0) {
      tipsList.innerHTML = '<p class="empty">Нет советов</p>';
      return;
    }
    tipsList.innerHTML = data.items.map((item) => `
      <div class="card">
        <div class="card-title">${escapeHtml(item.title)}</div>
        <div class="card-summary">${escapeHtml(item.text)}</div>
      </div>
    `).join('');
  } catch (err) {
    tipsList.innerHTML = '<p class="empty">Не удалось загрузить советы</p>';
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

refreshBtn.addEventListener('click', () => {
  loadNews();
  loadTips();
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const choiceResult = await deferredPrompt.userChoice;
  if (choiceResult.outcome === 'accepted') {
    installBtn.classList.add('hidden');
  }
  deferredPrompt = null;
});

window.addEventListener('appinstalled', () => {
  installBtn.classList.add('hidden');
  deferredPrompt = null;
});

loadNews();
loadTips();