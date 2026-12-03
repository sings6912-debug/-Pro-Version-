// Pro Cloud Finance V16.2 - Production Offline-First Service Worker (Network-First JS + PWA Ready)
const CACHE_NAME = 'pro-cloud-finance-v16.2';
const CORE_ASSETS = [
    './',
    './index.html',
    './app-core.js?v=16.2',
    './app-themes-media.js?v=16.2',
    './app-finance.js?v=16.2',
    './app-pro-features.js?v=16.2',
    './firebase-cloud.js?v=16.2',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    'https://cdn.tailwindcss.com',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-regular-400.woff2',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-brands-400.woff2',
    'https://cdn.jsdelivr.net/npm/chart.js',
    'https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;900&display=swap'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return Promise.allSettled(
                CORE_ASSETS.map((url) => cache.add(url).catch(() => null))
            );
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = req.url;

    // Never intercept Firebase RTDB/Auth, Telegram API, or live exchange rate API calls
    if (
        url.includes('firebaseio.com') ||
        url.includes('firebasedatabase.app') ||
        url.includes('googleapis.com/identitytoolkit') ||
        url.includes('securetoken.googleapis.com') ||
        url.includes('api.telegram.org') ||
        url.includes('open.er-api.com')
    ) {
        return;
    }

    const reqUrl = new URL(url);
    const isSameOrigin = reqUrl.origin === self.location.origin;
    const isLocalAppCode = isSameOrigin && (reqUrl.pathname.endsWith('.js') || reqUrl.pathname.endsWith('.html') || reqUrl.pathname.endsWith('.json'));

    // Navigation & Local App Scripts (.html / .js / .json): Network-first with Offline Cache fallback
    if (req.mode === 'navigate' || isLocalAppCode) {
        event.respondWith(
            fetch(req)
                .then((resp) => {
                    if (resp && resp.ok) {
                        const clone = resp.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(req, clone));
                    }
                    return resp;
                })
                .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
        );
        return;
    }

    // Fonts (.woff2), Icons & External CDN Assets: Stale-While-Revalidate
    event.respondWith(
        caches.match(req).then((cached) => {
            const networkFetch = fetch(req)
                .then((resp) => {
                    if (resp && (resp.ok || resp.type === 'opaque')) {
                        const clone = resp.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(req, clone));
                    }
                    return resp;
                })
                .catch(() => cached);
            return cached || networkFetch;
        })
    );
});
