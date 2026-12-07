/* ===== 🔔 THÔNG BÁO MÀN HÌNH KHÓA (Firebase Cloud Messaging) =====
 * Máy nhân viên bấm "Bật" trong Nhà Gặm → lưu mã máy (token) vào tab SQ_ThongBao.
 * Khách đặt bàn / mang về → dbBao_ → fcmGuiTatCa_ gửi tới mọi máy đã bật.
 * Khóa bí mật: Script Property FCM_SA (nguyên file JSON service account của project gam-thong-bao) – anh Đạt tự dán.
 */
var SQ_TB = 'SQ_ThongBao';
var H_SQ_TB = ['Token', 'Người', 'Vai', 'Máy', 'Bật lúc', 'Gặp lần cuối', 'Lỗi gần nhất'];

function fcmTab_() { return sqTab_(SQ_TB, H_SQ_TB, function (sh) { sh.getRange('A:G').setNumberFormat('@'); sh.setColumnWidth(1, 160); }); }

// máy gửi token lên (bấm Bật, hoặc mỗi lần mở app)
function fcmLuu_(nv, p) {
  var tok = String(p.token || '').trim();
  if (!/^[\w:\-.]{40,4096}$/.test(tok)) throw new Error('Mã thông báo của máy không hợp lệ.');
  var may = String(p.may || '').slice(0, 60);
  return khoa_(function () {
    var sh = fcmTab_(), n = sh.getLastRow(), row = 0;
    if (n > 1) { var a = sh.getRange(2, 1, n - 1, 1).getValues(); for (var i = 0; i < a.length; i++) if (String(a[i][0]) === tok) { row = i + 2; break; } }
    var cu = String(p.cu || '').trim(); // token cũ của chính máy này (đổi token) → xóa
    if (cu && cu !== tok && n > 1) { var b = sh.getRange(2, 1, n - 1, 1).getValues(); for (var j = b.length - 1; j >= 0; j--) if (String(b[j][0]) === cu) { sh.deleteRow(j + 2); if (row > j + 2) row--; } }
    if (row) sh.getRange(row, 2, 1, 6).setValues([[nv.ten, nv.vai, may, sh.getRange(row, 5).getValue() || bayGio_(), bayGio_(), '']]);
    else sh.appendRow([tok, nv.ten, nv.vai, may, bayGio_(), bayGio_(), '']);
    return { daLuu: true, soMay: fcmTokens_().length };
  });
}
function fcmTokens_() {
  var sh = fcmTab_(), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 2).getValues().filter(function (r) { return String(r[0]); }).map(function (r) { return { token: String(r[0]), ten: String(r[1]) }; });
}
// gửi thử về đúng máy đang bấm
function fcmThu_(nv, p) {
  var tok = String(p.token || '').trim(); if (!tok) throw new Error('Máy này chưa bật thông báo.');
  var kq = fcmGui_([tok], { title: '🔔 Thử thông báo · Nhà Gặm', body: 'Máy của ' + nv.ten + ' đã nhận được báo đơn khách ✓', tag: 'gam-thu', url: '' });
  if (kq.loi.length) throw new Error('Gửi thử chưa được: ' + kq.loi[0]);
  return { daGui: true };
}

// ---- khách đặt → báo tất cả ----
function fcmGuiTatCa_(o) {
  if (!PropertiesService.getScriptProperties().getProperty('FCM_SA')) return;
  var ds = fcmTokens_(); if (!ds.length) return;
  var m = fcmNoiDung_(o);
  var kq = fcmGui_(ds.map(function (x) { return x.token; }), m);
  if (kq.loi.length) PropertiesService.getScriptProperties().setProperty('FCM_LOG', bayGio_() + ' · ' + kq.loi.slice(0, 3).join(' | ').slice(0, 400));
}
function fcmNoiDung_(o) {
  if (o.title) return { title: o.title, body: o.body || '', tag: o.tag || ('gam-db-' + o.id), id: String(o.id || ''), url: '' };
  var hn = homNay_(), d = String(o.ngay || ''), gio = String(o.gio || ''), gioH = +(gio.split(':')[0] || 0);
  var thu = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date(d + 'T00:00:00Z').getUTCDay()] || '';
  var khiNao = d === hn ? (gioH >= 17 ? 'tối nay' : 'hôm nay') : d === congNgay_(hn, 1) ? 'ngày mai' : thu + ' ' + d.slice(8) + '/' + d.slice(5, 7);
  var tien = function (n) { return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ'; };
  var title, body;
  if (o.loai === 'Mang về') {
    title = '🛵 Mang về mới · ' + (o.lien ? '⚡ giao liền' : '🕖 ' + gio + (d === hn ? '' : ' ' + khiNao));
    body = o.ten + ' · ' + (o.soMon || 0) + ' món · ' + tien(o.tam) + (o.diaChi ? '\n📍 ' + o.diaChi : '');
  } else {
    title = '🍽 Đặt bàn mới · ' + gio + ' ' + khiNao;
    var dip = String(o.dip || ''), icDip = /sinh/i.test(dip) ? '🎂 ' : /kỷ|ky niem/i.test(dip) ? '💐 ' : /công ty|cty/i.test(dip) ? '🏢 ' : '';
    body = o.ten + ' · ' + o.soNguoi + ' người' + (dip ? ' · ' + icDip + dip : '') + '\n' + (o.soMon ? 'Có đặt món trước · ' : '') + (o.nguoiTao ? o.nguoiTao + ' tạo đơn' : 'bấm để xác nhận');
  }
  return { title: title, body: body, tag: 'gam-db-' + o.id, id: String(o.id || ''), url: '' };
}

// gửi 1 tin tới nhiều máy (song song); máy đã gỡ / hết hạn → xóa khỏi danh sách
function fcmGui_(tokens, m) {
  var sa = JSON.parse(PropertiesService.getScriptProperties().getProperty('FCM_SA') || '{}');
  if (!sa.client_email) throw new Error('Chưa có khóa FCM_SA.');
  var at = fcmAccess_(sa), url = 'https://fcm.googleapis.com/v1/projects/' + sa.project_id + '/messages:send';
  var data = { title: String(m.title), body: String(m.body), tag: String(m.tag || 'gam'), id: String(m.id || ''), url: String(m.url || '') };
  var reqs = tokens.map(function (t) {
    return { url: url, method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + at },
      payload: JSON.stringify({ message: { token: t, data: data, webpush: { headers: { Urgency: 'high', TTL: '7200' } } } }) };
  });
  var res = UrlFetchApp.fetchAll(reqs), loi = [], bo = [];
  res.forEach(function (r, i) {
    var c = r.getResponseCode(); if (c === 200) return;
    var txt = r.getContentText();
    if (c === 404 || /UNREGISTERED|registration-token-not-registered|not a valid FCM registration token/i.test(txt)) bo.push(tokens[i]);
    else loi.push(c + ' ' + txt.slice(0, 160));
  });
  if (bo.length) try { khoa_(function () { var sh = fcmTab_(), n = sh.getLastRow(); if (n < 2) return; var a = sh.getRange(2, 1, n - 1, 1).getValues(); for (var j = a.length - 1; j >= 0; j--) if (bo.indexOf(String(a[j][0])) >= 0) sh.deleteRow(j + 2); }); } catch (e) { }
  return { gui: tokens.length - loi.length - bo.length, bo: bo.length, loi: loi };
}
// lấy vé truy cập Google từ khóa service account (giữ 50 phút)
function fcmAccess_(sa) {
  var cache = CacheService.getScriptCache(), c = cache.get('FCM_AT'); if (c) return c;
  var now = Math.floor(Date.now() / 1000), b64 = function (s) { return Utilities.base64EncodeWebSafe(s).replace(/=+$/, ''); };
  var head = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  var claim = b64(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: sa.token_uri || 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  var sig = Utilities.base64EncodeWebSafe(Utilities.computeRsaSha256Signature(head + '.' + claim, sa.private_key)).replace(/=+$/, '');
  var r = UrlFetchApp.fetch(sa.token_uri || 'https://oauth2.googleapis.com/token', { method: 'post', muteHttpExceptions: true, payload: { grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: head + '.' + claim + '.' + sig } });
  var j = JSON.parse(r.getContentText() || '{}'); if (!j.access_token) throw new Error('Khóa FCM_SA chưa đúng (' + r.getResponseCode() + ').');
  cache.put('FCM_AT', j.access_token, 3000);
  return j.access_token;
}
// chạy tay trong editor để kiểm khóa: gửi thử tới mọi máy đã bật
function fcmThuTatCa() { return fcmGui_(fcmTokens_().map(function (x) { return x.token; }), { title: '🔔 Thử thông báo · Nhà Gặm', body: 'Anh Đạt gửi thử tới mọi máy đã bật ✓', tag: 'gam-thu' }); }
