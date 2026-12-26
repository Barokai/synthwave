/* Service worker: makes the app start offline after the first visit. Plain JavaScript on purpose (it is not bundled).
 *
 * - The page is fetched from the network first (so a new version shows up) and falls back to the cached copy,
 *   also when the site answers with an error.
 * - Hashed files (/assets/...) are cached when the worker is installed, icons and the manifest on first use.
 * - The query string is ignored, so `?scene=...&seed=...` all use the one cached page.
 * - A new worker waits until the page tells it to take over (the "Reload" button, or nobody is using the page), so a running tab never ends up
 *   with files from two versions. The version comes from the registration URL (`sw.js?v=1.2.3`).
 */
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = `synthwave-bg-${VERSION}`;
/** Every script, style and font of this version; the build fills it in (vite.config.ts). */
const FILES = ["assets/index-CudRpIT2.js","assets/AboutDialog-BDm_KgVT.js","assets/BackupDialog-C95hYLr_.js","assets/DaysDialog-6IpNqpBp.js","assets/PhoneDialog-BQ7ME4H6.js","assets/PhoneDialog-kkdikmrj.js","assets/ProblemDialog-Cg-Vk5uV.js","assets/ProgrammeDialog-BnFrM30E.js","assets/SetupDialog-rTU4rpNv.js","assets/dialog-CU8BeDOV.js","assets/field-DcOKOqmi.js","assets/linkDialog-Cx4YbVE0.js","assets/look-DdMiFZug.js","assets/ownDays-BLmrxKn6.js","assets/palette-BTfJIIAR.js","assets/preload-helper-KJHiknFV.js","assets/programme-C5wSwfaV.js","assets/remote-Di9oPUWy.js","assets/saved-B9gmi3tJ.js","assets/settings-DLjAuDvH.js","assets/setup-B1zNWNpi.js","assets/share-CqAk3G90.js","assets/stored-BTAxriwN.js","assets/styleChoice-7XeR9sed.js","assets/three-BU-M5a1z.js","assets/audiowide-latin-400-normal-6GFCX7ni.woff2","assets/index-C-iwVSgm.css","assets/monoton-latin-400-normal--Xn4BnFH.woff2","assets/orbitron-latin-400-normal-U6xZUhur.woff2","assets/orbitron-latin-700-normal-4jsRXGGJ.woff2","assets/orbitron-latin-900-normal-DrIi7unX.woff2","assets/vt323-latin-400-normal-wDgJuOC9.woff2"];

self.addEventListener('install', (event) => {
  // Everything at once, so that the app also has the fonts and dialogs offline that were not opened yet.
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll([
        new Request(self.registration.scope, { cache: 'reload' }),
        ...FILES.map((file) => new URL(file, self.registration.scope).href),
      ]),
    ),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith('synthwave-bg-') && key !== CACHE) {
          await caches.delete(key);
        }
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') {
    void self.skipWaiting();
  }
});

/** Cached when it is a file the app itself ships (not an API call or another site). */
function isStatic(url) {
  return url.origin === self.location.origin && /\/(assets|icons)\/|\.(webmanifest|svg|png|woff2?|js|css)$/.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') {
    return;
  }
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === 'navigate') {
    // Other pages of the same site are none of our business (the app may share a domain with them).
    const app = new URL(self.registration.scope).pathname;
    if (url.pathname !== app && url.pathname !== `${app}index.html`) {
      return;
    }
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const key = self.registration.scope;
        try {
          const response = await fetch(request);
          if (response.ok) {
            void cache.put(key, response.clone());
          }
          // Not for a redirect, which has no status here: the browser follows it.
          return (response.status >= 400 && (await cache.match(key))) || response;
        } catch {
          return (await cache.match(key)) || Response.error();
        }
      })(),
    );
    return;
  }

  if (isStatic(url) && url.pathname !== new URL('sw.js', self.registration.scope).pathname) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request);
        if (cached) {
          return cached;
        }
        const response = await fetch(request);
        if (response.ok) {
          void cache.put(request, response.clone());
        }
        return response;
      })(),
    );
  }
});
