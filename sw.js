'use strict';

const CACHE_NAME = 'life-todo-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './styles/main.css',
  './js/utils.js',
  './js/categories.js',
  './js/db.js',
  './js/auth.js',
  './js/supabase-config.js',
  './js/sync.js',
  './js/views.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

// Supabase CDN — 不预缓存（版本可能更新），运行时按需加载

// 安装：预缓存 App Shell
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .catch(err => console.log('Cache addAll error:', err))
  );
  self.skipWaiting();
});

// 激活：清理旧缓存
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// fetch：缓存优先 + Supabase CDN 穿透
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // Supabase CDN — 网络优先（不缓存，保证 SDK 最新）
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(
      fetch(e.request).catch(() =>
        caches.match(e.request)
      )
    );
    return;
  }

  // 其他：缓存优先
  e.respondWith(
    caches.match(e.request).then(cached => {
      return cached || fetch(e.request).catch(() => cached);
    })
  );
});
