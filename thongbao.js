/* Nhà Gặm – 🔔 bật thông báo đơn khách ra màn hình khóa (Firebase Cloud Messaging)
 * Dùng chung: app Nhà Gặm (trang gốc) và Sổ Quán. Sổ Quán nằm trong khung của Nhà Gặm thì gọi window.parent.GamTB.
 * Service worker dùng chung: sw.js ở thư mục gốc /lichnghi/ (có sẵn phần nhận 'push').
 */
(function () {
  var CFG = {
    apiKey: 'AIzaSyCiEk0KKWIDg94cpT5CzIu4sClY0bfgxVM',
    authDomain: 'gam-thong-bao.firebaseapp.com',
    projectId: 'gam-thong-bao',
    storageBucket: 'gam-thong-bao.firebasestorage.app',
    messagingSenderId: '489772672653',
    appId: '1:489772672653:web:c0e3264c7cc27a4bd0a4c4'
  };
  var VAPID = 'BLqrDcKzET5lUlKnfhXOmXCJAHjKZPaSTlNHwSWGpXSY-td_abmNqW_NGx7ucA3HINQa4AUYbXY7lUgS-XFsd8M';
  var FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/[^\/]*$/, '') : location.origin + '/lichnghi/';
  var ls = {
    get: function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  };
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = function () {
    var w = window; try { w = window.top; w.matchMedia; } catch (e) { w = window; }
    return (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches) || w.navigator.standalone === true;
  };
  var coHoTro = function () { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; };

  // 'bat' | 'chua' | 'tu-choi' | 'can-cai' (iPhone chưa Thêm vào MH chính) | 'khong' (máy không hỗ trợ)
  function trangThai() {
    if (isIOS && !standalone()) return 'can-cai';
    if (!coHoTro()) return isIOS ? 'can-cai' : 'khong';
    if (Notification.permission === 'denied') return 'tu-choi';
    if (Notification.permission === 'granted' && ls.get('gam_tb_tok')) return 'bat';
    return 'chua';
  }
  function tenMay() {
    var m = /iPhone|iPad|Android[^;)]*|Windows|Macintosh/.exec(ua); var t = m ? m[0] : 'Máy';
    var mm = /;\s*([^;)]+)\s+Build\//.exec(ua); if (mm) t += ' ' + mm[1];
    return t.slice(0, 60);
  }
  var nap = function (src) {
    return new Promise(function (ok, loi) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { loi(new Error('Không tải được Firebase (kiểm tra mạng)')); }; document.head.appendChild(s); });
  };
  var fbSan = null;
  function firebaseSan() {
    if (!fbSan) fbSan = (window.firebase && firebase.messaging ? Promise.resolve() : nap(FB + 'firebase-app-compat.js').then(function () { return nap(FB + 'firebase-messaging-compat.js'); }))
      .then(function () { if (!firebase.apps.length) firebase.initializeApp(CFG); return firebase.messaging(); })
      .catch(function (e) { fbSan = null; throw e; });
    return fbSan;
  }
  function swSan() {
    return navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }).then(function (reg) {
      if (reg.active) return reg;
      return new Promise(function (ok) {
        var w = reg.installing || reg.waiting; if (!w) return ok(reg);
        w.addEventListener('statechange', function () { if (w.state === 'activated') ok(reg); });
        setTimeout(function () { ok(reg); }, 8000);
      });
    });
  }
  function layToken() {
    return Promise.all([swSan(), firebaseSan()]).then(function (a) {
      return a[1].getToken({ vapidKey: VAPID, serviceWorkerRegistration: a[0] });
    }).then(function (t) { if (!t) throw new Error('Máy chưa cấp được mã thông báo'); return t; });
  }
  // luu(token, tokenCu) → Promise: gửi mã máy về backend
  function guiLen(tok, luu, ten) {
    var cu = ls.get('gam_tb_tok');
    return Promise.resolve(luu(tok, cu !== tok ? cu : '')).then(function () {
      ls.set('gam_tb_tok', tok); ls.set('gam_tb_ten', ten || ''); ls.set('gam_tb_luc', String(Date.now()));
      return tok;
    });
  }
  // GỌI NGAY TRONG LÚC BẤM NÚT (iPhone chỉ cho hỏi quyền khi người dùng vừa bấm)
  function bat(luu, ten) {
    if (!coHoTro()) return Promise.reject(new Error('Máy này chưa hỗ trợ thông báo'));
    var hoi;
    try { hoi = Notification.requestPermission(); } catch (e) { hoi = new Promise(function (ok) { Notification.requestPermission(ok); }); }
    return Promise.resolve(hoi).then(function (p) {
      if (p !== 'granted') throw new Error(p === 'denied' ? 'Máy đang chặn thông báo của Nhà Gặm' : 'Em chưa bấm Cho phép');
      return layToken();
    }).then(function (tok) { return guiLen(tok, luu, ten); });
  }
  // mỗi lần mở app: mã máy đổi / đổi người / lâu chưa báo → gửi lại (không hỏi gì)
  function lamMoi(luu, ten) {
    if (trangThai() !== 'bat') return Promise.resolve(null);
    return layToken().then(function (tok) {
      var lau = Date.now() - (+ls.get('gam_tb_luc') || 0) > 2 * 86400e3;
      if (tok === ls.get('gam_tb_tok') && (ten || '') === ls.get('gam_tb_ten') && !lau) return tok;
      return guiLen(tok, luu, ten);
    }).catch(function () { return null; });
  }
  window.GamTB = { trangThai: trangThai, bat: bat, lamMoi: lamMoi, tenMay: tenMay, token: function () { return ls.get('gam_tb_tok'); }, isIOS: isIOS };
})();
