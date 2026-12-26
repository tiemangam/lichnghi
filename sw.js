// Nhà Gặm (trước là Gặm Lịch nghỉ) – service worker: giữ sẵn khung app + quy trình để mở nhanh, đọc được cả khi mất mạng; lịch nghỉ vẫn lấy trực tiếp từ Google
var V = 'gam-lichnghi-v22';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './logo.png', './quytrinh.js', './img/qt2.png', './img/qt5.png', './img/qt7.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V && k.indexOf('gam-lichnghi') === 0; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // luôn hỏi lại GitHub (bỏ qua bộ nhớ đệm 10 phút của trình duyệt) để sửa app là máy nhân viên thấy ngay; mất mạng thì dùng bản đã lưu
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin', redirect: e.request.mode === 'navigate' ? 'manual' : 'follow' }).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(V).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});

/* 🔔 Đơn khách (đặt bàn / mang về) gửi qua Firebase → luôn hiện thông báo, kể cả khi tắt màn hình / không mở app */
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { data: { body: e.data ? e.data.text() : '' } }; }
  var m = d.data || d.notification || d;
  var id = String(m.id || ''), ql = m.app === 'ql'; // ql = báo cho app Gặm Quản lý, id là mục cần mở
  e.waitUntil(self.registration.showNotification(m.title || 'Nhà Gặm · có đơn mới', {
    body: m.body || 'Bấm để xem đơn khách',
    icon: ql ? 'icon-ql-192.png' : 'icon-gam-192.png',
    badge: 'badge-gam-96.png',
    tag: m.tag || ('gam-db-' + id),
    renotify: true,
    requireInteraction: true,
    vibrate: [250, 120, 250, 120, 400],
    data: { id: id, app: ql ? 'ql' : '' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var id = (e.notification.data && e.notification.data.id) || '';
  if (e.notification.data && e.notification.data.app === 'ql') return e.waitUntil(moQL(id));
  var url = new URL('./?mo=1' + (id ? '&db=' + encodeURIComponent(id) : ''), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    var goc = self.registration.scope;
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i], p = c.url.replace(goc, '');
      if (c.url.indexOf(goc) === 0 && !/^(soquan|quanly|datban)\//.test(p) && 'focus' in c) {
        return c.focus().then(function (w) { (w || c).postMessage({ gam: 'db', id: id }); });
      }
    }
    return self.clients.openWindow(url);
  }));
});
function moQL(id) {
  var goc = self.registration.scope + 'quanly/';
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (/^(index\.html)?([?#]|$)/.test(c.url.indexOf(goc) === 0 ? c.url.slice(goc.length) : 'x') && !/[?&]nhung=/.test(c.url) && 'focus' in c) return c.focus().then(function (w) { (w || c).postMessage({ gam: 'ql', id: id }); }); }
    return self.clients.openWindow(goc + '?mo=1&yc=' + encodeURIComponent(id));
  });
}
