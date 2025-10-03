// VIP Cleaning Squad Service Worker
// Aggressive caching strategy for superior mobile performance

const CACHE_NAME = 'vip-cleaning-squad-v239';
const STATIC_CACHE_NAME = 'vip-static-v239';
const DYNAMIC_CACHE_NAME = 'vip-dynamic-v239';

// Assets to cache immediately (critical for first paint)
const CRITICAL_ASSETS = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/assets/app.js',
  '/assets/react-core.js',
  '/assets/styles/',
  // Add any critical images or fonts here
];

// Assets to cache on first access (important but not critical)
const IMPORTANT_ASSETS = [
  '/assets/maps.js',
  '/assets/payment.js',
  '/assets/router.js',
  '/assets/email-services.js',
];

// Cache duration settings (in milliseconds)
const CACHE_DURATIONS = {
  static: 30 * 24 * 60 * 60 * 1000, // 30 days for static assets
  api: 5 * 60 * 1000, // 5 minutes for API responses
  images: 7 * 24 * 60 * 60 * 1000, // 7 days for images
  fonts: 30 * 24 * 60 * 60 * 1000, // 30 days for fonts
};

// Install event - cache critical assets immediately
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker for VIP Cleaning Squad v239');

  event.waitUntil(
    Promise.all([
      // Cache critical assets
      caches.open(STATIC_CACHE_NAME).then((cache) => {
        console.log('[SW] Caching critical assets');
        return cache.addAll(CRITICAL_ASSETS.filter(asset => asset));
      }),

      // Pre-cache important assets
      caches.open(DYNAMIC_CACHE_NAME).then((cache) => {
        console.log('[SW] Pre-caching important assets');
        return Promise.allSettled(
          IMPORTANT_ASSETS.map(asset => cache.add(asset).catch(err => {
            console.warn('[SW] Failed to cache:', asset, err);
          }))
        );
      })
    ]).then(() => {
      console.log('[SW] Installation complete, skipping waiting');
      return self.skipWaiting();
    })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker v239');

  event.waitUntil(
    Promise.all([
      // Clean up old caches
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME &&
                cacheName !== DYNAMIC_CACHE_NAME &&
                cacheName !== CACHE_NAME) {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      }),

      // Take control of all clients immediately
      self.clients.claim()
    ]).then(() => {
      console.log('[SW] Activation complete');
    })
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip Chrome extension requests
  if (url.protocol === 'chrome-extension:') {
    return;
  }

  // Handle different types of requests with appropriate strategies
  if (url.pathname.startsWith('/assets/')) {
    // Static assets - Cache First strategy with long-term caching
    event.respondWith(handleStaticAssets(request));
  } else if (url.pathname.match(/\.(png|jpg|jpeg|svg|webp|avif|gif|ico)$/)) {
    // Images - Cache First with fallback
    event.respondWith(handleImages(request));
  } else if (url.pathname.match(/\.(woff2?|eot|ttf|otf)$/)) {
    // Fonts - Cache First (fonts rarely change)
    event.respondWith(handleFonts(request));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    // Google Fonts - Cache First
    event.respondWith(handleFonts(request));
  } else if (url.hostname === location.hostname) {
    // Same-origin requests - Network First with cache fallback
    event.respondWith(handleDocuments(request));
  } else if (url.hostname === 'www.googletagmanager.com' ||
             url.hostname === 'www.google-analytics.com') {
    // Analytics - Network Only (don't cache analytics)
    return;
  } else {
    // External resources - Network First with short cache
    event.respondWith(handleExternalResources(request));
  }
});

// Cache First strategy for static assets
async function handleStaticAssets(request) {
  try {
    const cache = await caches.open(STATIC_CACHE_NAME);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      // Check if cache is still fresh
      const cachedDate = new Date(cachedResponse.headers.get('date'));
      const isExpired = Date.now() - cachedDate.getTime() > CACHE_DURATIONS.static;

      if (!isExpired) {
        console.log('[SW] Serving static asset from cache:', request.url);
        return cachedResponse;
      }
    }

    // Fetch from network and update cache
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
      console.log('[SW] Cached new static asset:', request.url);
    }

    return networkResponse;
  } catch (error) {
    console.error('[SW] Static asset fetch failed:', error);
    // Return cached version even if expired
    const cache = await caches.open(STATIC_CACHE_NAME);
    const cachedResponse = await cache.match(request);
    return cachedResponse || new Response('Asset not available offline', { status: 503 });
  }
}

// Cache First strategy for images with fallback
async function handleImages(request) {
  try {
    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      console.log('[SW] Serving image from cache:', request.url);
      return cachedResponse;
    }

    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
      console.log('[SW] Cached new image:', request.url);
    }

    return networkResponse;
  } catch (error) {
    console.error('[SW] Image fetch failed:', error);
    // Return a fallback image or cached version
    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    return cache.match(request) || new Response('Image not available offline', { status: 503 });
  }
}

// Cache First strategy for fonts
async function handleFonts(request) {
  try {
    const cache = await caches.open(STATIC_CACHE_NAME);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
    }

    return networkResponse;
  } catch (error) {
    console.error('[SW] Font fetch failed:', error);
    const cache = await caches.open(STATIC_CACHE_NAME);
    return cache.match(request) || new Response('Font not available offline', { status: 503 });
  }
}

// Network First strategy for documents/pages
async function handleDocuments(request) {
  try {
    // Always try network first for documents
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      // Cache successful responses
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
      console.log('[SW] Cached document:', request.url);
    }

    return networkResponse;
  } catch (error) {
    console.log('[SW] Network failed, trying cache for:', request.url);

    // Fallback to cache
    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    // If we have index.html cached, serve it for navigation requests
    if (request.mode === 'navigate') {
      const indexResponse = await cache.match('/');
      if (indexResponse) {
        return indexResponse;
      }
    }

    return new Response('Page not available offline', {
      status: 503,
      headers: { 'Content-Type': 'text/html' }
    });
  }
}

// Network First with short cache for external resources
async function handleExternalResources(request) {
  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      const responseClone = networkResponse.clone();

      // Add expiration header
      const headers = new Headers(responseClone.headers);
      headers.set('sw-cached-at', Date.now().toString());

      const modifiedResponse = new Response(responseClone.body, {
        status: responseClone.status,
        statusText: responseClone.statusText,
        headers: headers
      });

      await cache.put(request, modifiedResponse);
    }

    return networkResponse;
  } catch (error) {
    console.log('[SW] External resource failed, trying cache:', request.url);

    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      // Check if external resource cache is still valid (short duration)
      const cachedAt = cachedResponse.headers.get('sw-cached-at');
      if (cachedAt && Date.now() - parseInt(cachedAt) < CACHE_DURATIONS.api) {
        return cachedResponse;
      }
    }

    return new Response('External resource not available offline', { status: 503 });
  }
}

// Background sync for offline form submissions
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync triggered:', event.tag);

  if (event.tag === 'quote-submission') {
    event.waitUntil(syncQuoteSubmissions());
  }
});

// Sync offline quote submissions when back online
async function syncQuoteSubmissions() {
  try {
    // This would handle offline form submissions
    // Implementation depends on your offline storage strategy
    console.log('[SW] Syncing offline quote submissions');
  } catch (error) {
    console.error('[SW] Sync failed:', error);
  }
}

// Push notification handling (for future use)
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body,
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    data: data.url
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.notification.data) {
    event.waitUntil(
      clients.openWindow(event.notification.data)
    );
  }
});

// Handle messages from the main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data && event.data.type === 'CACHE_URLS') {
    event.waitUntil(
      caches.open(DYNAMIC_CACHE_NAME).then(cache => {
        return cache.addAll(event.data.urls);
      })
    );
  }
});

console.log('[SW] Service Worker script loaded for VIP Cleaning Squad v239');
