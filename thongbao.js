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
  // app khác dùng chung file này thì đặt trước window.GamTBCai = { k, ten, viec }: k = tên khóa nhớ riêng, để một máy cài cả hai app không đè nhau
  var CAI = window.GamTBCai || {}, K = CAI.k || 'gam_tb', TEN = CAI.ten || 'Nhà Gặm';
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
    if (Notification.permission === 'granted' && ls.get(K + '_tok')) return 'bat';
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
    var cu = ls.get(K + '_tok');
    return Promise.resolve(luu(tok, cu !== tok ? cu : '')).then(function () {
      ls.set(K + '_tok', tok); ls.set(K + '_ten', ten || ''); ls.set(K + '_luc', String(Date.now()));
      return tok;
    });
  }
  // GỌI NGAY TRONG LÚC BẤM NÚT (iPhone chỉ cho hỏi quyền khi người dùng vừa bấm)
  function bat(luu, ten) {
    if (!coHoTro()) return Promise.reject(new Error('Máy này chưa hỗ trợ thông báo'));
    var hoi;
    try { hoi = Notification.requestPermission(); } catch (e) { hoi = new Promise(function (ok) { Notification.requestPermission(ok); }); }
    return Promise.resolve(hoi).then(function (p) {
      if (p !== 'granted') throw new Error(p === 'denied' ? 'Máy đang chặn thông báo của ' + TEN : 'Em chưa bấm Cho phép');
      return layToken();
    }).then(function (tok) { return guiLen(tok, luu, ten); });
  }
  // mỗi lần mở app: mã máy đổi / đổi người / lâu chưa báo → gửi lại (không hỏi gì)
  function lamMoi(luu, ten) {
    if (trangThai() !== 'bat') return Promise.resolve(null);
    return layToken().then(function (tok) {
      var lau = Date.now() - (+ls.get(K + '_luc') || 0) > 2 * 86400e3;
      if (tok === ls.get(K + '_tok') && (ten || '') === ls.get(K + '_ten') && !lau) return tok;
      return guiLen(tok, luu, ten);
    }).catch(function () { return null; });
  }
  // Bảng hỏi quyền nằm ở TRANG CHÍNH (không trong khung Sổ quán): iPhone chỉ cho hỏi quyền khi bấm ở trang chính
  function moBat(luu, ten) {
    return new Promise(function (xong) {
      var cu = document.getElementById('gamTbBox'); if (cu) cu.remove();
      var d = document.createElement('div'); d.id = 'gamTbBox';
      d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(30,25,15,.55);display:flex;align-items:flex-end;justify-content:center;font-family:"Be Vietnam Pro",system-ui,sans-serif';
      d.innerHTML = '<div style="background:#FFFCF5;color:#2C2418;width:100%;max-width:480px;border-radius:22px 22px 0 0;padding:20px 18px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -6px 30px rgba(0,0,0,.2)">' +
        '<div style="font:800 21px/1.2 \'Baloo 2\',sans-serif;color:#B11002">🔔 ' + (CAI.tieuDe || 'Bật báo đơn khách') + '</div>' +
        '<div id="gamTbMo" style="font-size:14.5px;line-height:1.5;margin-top:6px;color:#6E604A">Bấm nút xanh bên dưới, máy hỏi thì chọn <b>Cho phép</b>. ' + (CAI.viec || 'Có khách đặt bàn / mang về') + ' là máy rung + hiện thông báo, kể cả khi tắt màn hình.</div>' +
        '<button id="gamTbOk" style="width:100%;border:0;border-radius:14px;padding:14px;margin-top:14px;background:#445803;color:#fff;font:800 18px \'Baloo 2\',sans-serif">Cho phép thông báo</button>' +
        '<div style="font-size:11px;color:#a89a7e;margin-top:8px;text-align:center">Kiểm tra: quyền ' + (window.Notification ? Notification.permission : 'không có') + ' · ' + (window === window.top ? 'trang chính' : 'trong khung') + ' · ' + (standalone() ? 'app' : 'trình duyệt') + '</div>' +
        '<button id="gamTbDong" style="width:100%;border:0;background:none;padding:12px;margin-top:4px;color:#6E604A;font:600 15px inherit">Để sau</button></div>';
      document.body.appendChild(d);
      var dong = function (kq) { d.remove(); xong(kq); };
      document.getElementById('gamTbDong').onclick = function () { dong(false); };
      document.getElementById('gamTbOk').onclick = function () {
        var b = this, mo = document.getElementById('gamTbMo'); b.disabled = true; b.textContent = 'Đang bật…';
        bat(luu, ten).then(function () {
          mo.innerHTML = '<b style="color:#445803">✅ Đã bật xong!</b> Máy này sẽ nhận ' + (CAI.nhan || 'báo đơn khách') + '.'; b.style.display = 'none';
          setTimeout(function () { dong(true); }, 1500);
        }).catch(function (e) {
          b.disabled = false; b.textContent = 'Thử lại';
          var bichan = window.Notification && Notification.permission === 'denied';
          mo.innerHTML = bichan
            ? '<b style="color:#B11002">Máy đang chặn thông báo.</b><br>' + (isIOS ? '1. Mở <b>Cài đặt</b> → <b>Thông báo</b> → <b>' + TEN + '</b> → bật <b>Cho phép thông báo</b>.<br>2. <b>Tắt hẳn app ' + TEN + '</b> (vuốt lên khỏi màn hình đa nhiệm).<br>3. Mở lại ' + TEN + ' từ biểu tượng → ' + (CAI.k ? '' : 'Sổ quán → ') + 'bấm Bật lần nữa.' : 'Giữ biểu tượng ' + TEN + ' (hoặc Chrome) → Thông tin ứng dụng → Thông báo → Cho phép. Rồi mở lại app, bấm Bật.')
            : '<b style="color:#B11002">Chưa bật được:</b> ' + String(e && e.message || e).replace(/[<>]/g, '') + '<br>Kiểm tra mạng rồi bấm Thử lại.';
        });
      };
    });
  }
  window.GamTB = { trangThai: trangThai, bat: bat, moBat: moBat, lamMoi: lamMoi, tenMay: tenMay, token: function () { return ls.get(K + '_tok'); }, isIOS: isIOS };
})();
