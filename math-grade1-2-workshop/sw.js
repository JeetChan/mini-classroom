/**
 * Service Worker for Math Grade 1-2 Workshop
 * 缓存静态资源，支持离线访问
 */

const CACHE_PREFIX = `math-grade1-2:${self.registration.scope}:`;
const CACHE_NAME = CACHE_PREFIX + 'v2';

// 要缓存的资源
const STATIC_ASSETS = [
  './',
  './index.html',
  './learn.html',
  './flashcard.html',
  './roots.html',
  './progress.html',
  './root-detail.html',
  './css/minimal.css',
  './js/siteConfig.js',
  './js/wordData.js',
  './js/storage.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
].map(path => new URL(path, self.registration.scope).href);

/**
 * 安装Service Worker
 * 缓存静态资源
 */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('缓存静态资源');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

/**
 * 激活Service Worker
 * 清理旧缓存
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        );
      })
      .then(() => {
        return self.clients.claim();
      })
  );
});

/**
 * 拦截网络请求
 * 优先从缓存返回，缓存不存在则请求网络
 */
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  // 知识点编号由页面读取，同一页面共用离线文件。
  if (event.request.mode === 'navigate') url.search = '';
  if (!STATIC_ASSETS.includes(url.href)) return;

  event.respondWith(
    caches.match(url.href, { cacheName: CACHE_NAME })
      .then(response => response || fetch(event.request))
  );
});

/**
 * 处理推送通知（预留）
 */
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body || '有新内容更新！',
      icon: './icon-192.png',
      badge: './icon-192.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: 1
      }
    };

    event.waitUntil(
      self.registration.showNotification(data.title || '一年级数学', options)
    );
  }
});

/**
 * 处理通知点击（预留）
 */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(self.registration.scope)
  );
});
