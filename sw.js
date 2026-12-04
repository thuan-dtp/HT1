/**
 * SERVICE WORKER — OFFLINE-FIRST & AUTO-SYNC PWA ENGINE (GITHUB PAGES HT1)
 * - Ưu tiên cập nhật dữ liệu mới nhất khi có mạng (Network-First cho data_gia_pha.js, HTML, JS)
 * - Tự động chạy 100% ngoại tuyến từ bộ nhớ đệm khi mất mạng
 */

const CACHE_NAME = "giapha-ho-tran-vn-ht1-v1.4";

const ASSETS_TO_CACHE = [
    "./",
    "./index.html",
    "./admin.html",
    "./manifest.json",
    "./assets/icon_seal.svg",
    "./css/styles.css",
    "./libs/d3.min.js",
    "./libs/xlsx.full.min.js",
    "./data/data_gia_pha.js",
    "./js/lunar.js",
    "./js/auth_manager.js",
    "./js/tts-helper.js",
    "./js/book-view.js",
    "./js/tree-classic.js",
    "./js/family-chart.js",
    "./js/galaxy-orbit.js",
    "./js/golden-search.js",
    "./js/app.js",
    "./js/admin.js"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ASSETS_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    if (!event.request.url.startsWith("http") || event.request.method !== "GET") return;

    const url = new URL(event.request.url);
    const isDynamic =
        url.pathname.endsWith(".html") ||
        url.pathname.endsWith(".js") ||
        url.pathname.endsWith("/") ||
        url.pathname.includes("/data/");

    if (isDynamic) {
        // Network-First cho dữ liệu & mã nguồn để luôn đồng bộ bản mới nhất từ GitHub HT1, mất mạng tự dùng Cache
        event.respondWith(
            fetch(event.request)
                .then((res) => {
                    if (res && res.status === 200) {
                        const clone = res.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                    }
                    return res;
                })
                .catch(() => caches.match(event.request).then((c) => c || caches.match("./index.html")))
        );
    } else {
        // Cache-First cho thư viện tĩnh nặng & biểu tượng
        event.respondWith(
            caches.match(event.request).then((cached) => {
                if (cached) return cached;
                return fetch(event.request).then((res) => {
                    if (res && res.status === 200) {
                        const clone = res.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                    }
                    return res;
                });
            })
        );
    }
});
