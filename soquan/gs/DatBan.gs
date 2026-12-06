/**
 * ĐẶT BÀN + MANG VỀ – link công khai cho khách (lichnghi/datban/), nhân viên xử lý trong Sổ Quán, anh Đạt chỉnh menu trong Điều hành.
 * Tab SQ_Menu: món bán (nhóm, tên, biến thể + giá) · tab SQ_DatBan: các đơn.
 * Cài đặt (lưu ý, mức hỗ trợ ship, hình menu) ở Script Property DB_CAI.
 */
var SQ_MENU = 'SQ_Menu', H_SQ_MENU = ['Nhóm', 'Món', 'Biến thể (JSON)', 'Bán', 'Thứ tự', 'Mô tả'];
var SQ_DB = 'SQ_DatBan', H_SQ_DB = ['Mã', 'Loại', 'Ngày', 'Giờ', 'Số người', 'Tên', 'SĐT', 'Địa chỉ', 'Dịp', 'Món (JSON)', 'Tạm tính', 'Hỗ trợ ship', 'Phí ship', 'Ghi chú', 'Trạng thái', 'Bàn', 'Người xử lý', 'Tạo lúc', 'Cập nhật', 'Giao liền', 'Khóa', 'Mã KH', 'Khách sửa'];
var DB_TT = ['Mới', 'Đã xác nhận', 'Đã đến', 'Đã giao', 'Hủy'];
function dbTabMenu_() { return sqTab_(SQ_MENU, H_SQ_MENU, function (sh) { sh.getRange('A:C').setNumberFormat('@'); sh.getRange('F:F').setNumberFormat('@'); }); }
function dbTab_() {
  var sh = sqTab_(SQ_DB, H_SQ_DB, function (sh) { sh.getRange('A:D').setNumberFormat('@'); sh.getRange('F:J').setNumberFormat('@'); sh.getRange('N:S').setNumberFormat('@'); });
  if (sh.getLastColumn() < H_SQ_DB.length) { sh.getRange(1, 21, 1, 3).setValues([['Khóa', 'Mã KH', 'Khách sửa']]).setFontWeight('bold').setBackground('#445803').setFontColor('#F8E8C4'); sh.getRange('U:W').setNumberFormat('@'); }
  return sh;
}
function dbCai_() {
  var c = sqJ_(PropertiesService.getScriptProperties().getProperty('DB_CAI'), {}) || {};
  if (c.luuY == null) c.luuY = 'Quán giữ bàn 15 phút. Tiệc trên 15 người vui lòng gọi 0853 09 2015.';
  c.luuY = String(c.luuY).replace(/0917[\s.]?203[\s.]?778/g, '0853 09 2015');
  if (!Array.isArray(c.ship)) c.ship = [[100000, 10000], [200000, 20000]];
  if (!Array.isArray(c.hinh)) c.hinh = [];
  if (c.mo == null) c.mo = true;
  if (!Array.isArray(c.nhom)) c.nhom = [];   // thứ tự nhóm món anh xếp
  if (!c.gioMo) c.gioMo = '10:00'; if (!c.gioDong) c.gioDong = '21:30';
  return c;
}
function dbMenu_(tatCa) {
  var sh = dbTabMenu_(), n = sh.getLastRow(), ds = [];
  if (n > 1) sh.getRange(2, 1, n - 1, H_SQ_MENU.length).getValues().forEach(function (r, i) {
    var ten = String(r[1] || '').trim(); if (!ten) return;
    var bt = sqJ_(String(r[2] || ''), []).filter(function (b) { return b && b.gia >= 0; });
    var ban = String(r[3]) === 'x';
    if (!tatCa && (!ban || !bt.length)) return;
    ds.push({ row: i + 2, nhom: String(r[0] || 'Khác'), ten: ten, bt: bt, ban: ban, tt: so_(r[4]) || 999, mo: String(r[5] || '') });
  });
  var nh = dbCai_().nhom, vt = function (n) { var i = nh.indexOf(n); return i < 0 ? 999 : i; };
  return ds.sort(function (a, b) { return vt(a.nhom) - vt(b.nhom) || a.tt - b.tt; });
}
// mức hỗ trợ ship theo tạm tính
function dbHoTro_(tam, c) { var h = 0; (c.ship || []).forEach(function (m) { if (tam >= so_(m[0]) && so_(m[1]) > h) h = so_(m[1]); }); return h; }

/* ---------- khách (không cần mật khẩu) ---------- */
function khMenu_() {
  var c = dbCai_();
  return { menu: dbMenu_(false).map(function (x) { return { nhom: x.nhom, ten: x.ten, bt: x.bt, mo: x.mo }; }), cai: { luuY: c.luuY, ship: c.ship, hinh: c.hinh, mo: c.mo, gioMo: c.gioMo, gioDong: c.gioDong }, homNay: homNay_() };
}
function khDat_(p) {
  var c = dbCai_(); if (!c.mo) throw new Error('Quán đang tạm ngưng nhận đơn online, vui lòng gọi 0853 09 2015.');
  var loai = p.loai === 'mangve' ? 'Mang về' : 'Đặt bàn';
  var ten = chu_(p.ten, 60), sdt = String(p.sdt || '').replace(/[^0-9+]/g, '').slice(0, 15);
  if (!ten) throw new Error('Vui lòng ghi tên.');
  if (!/^(\+?84|0)\d{8,10}$/.test(sdt)) throw new Error('Số điện thoại chưa đúng.');
  // chống spam: 1 số điện thoại tối đa 4 đơn / 30 phút, cả quán 80 đơn / giờ
  var cache = CacheService.getScriptCache(), k1 = 'DBS_' + sdt, k2 = 'DBS_ALL', n1 = +(cache.get(k1) || 0), n2 = +(cache.get(k2) || 0);
  if (n1 >= 4) throw new Error('Bạn vừa gửi nhiều đơn, vui lòng chờ quán gọi lại hoặc gọi 0853 09 2015.');
  if (n2 >= 80) throw new Error('Quán đang nhận quá nhiều đơn, vui lòng gọi 0853 09 2015.');
  var hn = homNay_(), ngay = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) ? String(p.ngay) : hn;
  if (ngay < hn || ngay > congNgay_(hn, 60)) throw new Error('Ngày chưa đúng.');
  var lien = loai === 'Mang về' && !!p.lien, gio = lien ? '' : (/^\d{1,2}:\d{2}$/.test(String(p.gio || '')) ? String(p.gio) : '');
  if (!lien && !gio) throw new Error('Vui lòng chọn giờ.');
  var soNguoi = loai === 'Đặt bàn' ? Math.max(1, Math.min(200, Math.round(so_(p.soNguoi)))) : '';
  var diaChi = loai === 'Mang về' ? chu_(p.diaChi, 200) : '';
  if (loai === 'Mang về' && diaChi.length < 6) throw new Error('Vui lòng ghi địa chỉ giao.');
  // món: giá lấy theo menu của quán (không tin giá gửi lên)
  var menu = {}; dbMenu_(false).forEach(function (x) { x.bt.forEach(function (b) { menu[x.ten + '|' + (b.t || '')] = b.gia; }); });
  var mon = (Array.isArray(p.mon) ? p.mon : []).slice(0, 60).map(function (m) {
    var k = chu_(m.ten, 80) + '|' + chu_(m.bt, 40), gia = menu[k], sl = Math.max(0, Math.min(99, Math.round(so_(m.sl))));
    return gia == null || !sl ? null : { ten: chu_(m.ten, 80), bt: chu_(m.bt, 40), sl: sl, gia: gia };
  }).filter(Boolean);
  if (loai === 'Mang về' && !mon.length) throw new Error('Vui lòng chọn món.');
  var tam = mon.reduce(function (s, m) { return s + m.sl * m.gia; }, 0), hoTro = loai === 'Mang về' ? dbHoTro_(tam, c) : 0;
  var khoaKH = Utilities.getUuid().replace(/-/g, '').slice(0, 20), maKH = String(1000 + Math.floor(Math.random() * 9000));
  var id = 'DB' + Utilities.formatDate(new Date(), TZ, 'ddMM') + Math.random().toString(36).slice(2, 6).toUpperCase();
  khoa_(function () {
    var shD = dbTab_(); shD.getRange('D:D').setNumberFormat('@'); shD.getRange('G:G').setNumberFormat('@');
    shD.appendRow([id, loai, ngay, gio, soNguoi, ten, sdt, diaChi, chu_(p.dip, 60), JSON.stringify(mon), tam, hoTro, '', chu_(p.ghiChu, 300), 'Mới', '', '', bayGio_(), '', lien ? 'x' : '', khoaKH, maKH, '']);
  });
  cache.put(k1, String(n1 + 1), 1800); cache.put(k2, String(n2 + 1), 3600);
  try { dbBao_({ id: id, loai: loai, ngay: ngay, gio: gio, lien: lien, soNguoi: soNguoi, ten: ten, dip: chu_(p.dip, 60), soMon: mon.length, tam: tam, diaChi: diaChi }); } catch (e) { }
  return { id: id, tam: tam, hoTro: hoTro, khoa: khoaKH, ma: maKH };
}
// gửi thông báo (Firebase) – có khóa FCM thì gửi, chưa có thì bỏ qua
function dbBao_(o) { if (typeof fcmGuiTatCa_ === 'function') fcmGuiTatCa_(o); }

/* ---------- nhân viên / anh Đạt ---------- */
// giờ / SĐT: ô sheet có thể tự đổi thành ngày-giờ hoặc số (mất số 0) → đọc lại cho đúng
function dbGio_(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'HH:mm') : String(v || ''); }
function dbSdt_(v) { var s = String(v == null ? '' : v).trim(); return /^[1-9]\d{8,9}$/.test(s) ? '0' + s : s; }
function dbDong_(r, row) {
  return { row: row, id: String(r[0]), loai: String(r[1]), ngay: chuanNgay_(r[2]), gio: dbGio_(r[3]), soNguoi: r[4] === '' ? '' : so_(r[4]), ten: String(r[5] || ''), sdt: dbSdt_(r[6]),
    diaChi: String(r[7] || ''), dip: String(r[8] || ''), mon: sqJ_(String(r[9] || ''), []), tam: so_(r[10]), hoTro: so_(r[11]), ship: r[12] === '' ? '' : so_(r[12]), ghiChu: String(r[13] || ''),
    tt: String(r[14] || 'Mới'), ban: String(r[15] || ''), nguoi: String(r[16] || ''), tao: String(r[17] || ''), cap: String(r[18] || ''), lien: String(r[19] || '') === 'x', ma: String(r[21] || ''), sua: sqJ_(String(r[22] || ''), []) };
}
function dbDs_(p) {
  var hn = homNay_(), tu = /^\d{4}-\d{2}-\d{2}$/.test(String(p.tu || '')) ? p.tu : congNgay_(hn, -1), den = /^\d{4}-\d{2}-\d{2}$/.test(String(p.den || '')) ? p.den : congNgay_(hn, 14);
  var sh = dbTab_(), n = sh.getLastRow(), ds = [];
  if (n > 1) sh.getRange(2, 1, n - 1, H_SQ_DB.length).getValues().forEach(function (r, i) { var x = dbDong_(r, i + 2); if (x.id && x.ngay >= tu && x.ngay <= den) ds.push(x); });
  ds.sort(function (a, b) { return (a.ngay + (a.lien ? '00:00' : a.gio)) < (b.ngay + (b.lien ? '00:00' : b.gio)) ? -1 : 1; });
  return { tu: tu, den: den, homNay: hn, ds: ds, moi: ds.filter(function (x) { return x.tt === 'Mới'; }).length };
}
function dbCapNhat_(nguoi, p) {
  var id = String(p.id || ''); if (!/^DB\w{4,12}$/.test(id)) throw new Error('Mã đơn sai.');
  return khoa_(function () {
    var sh = dbTab_(), n = sh.getLastRow(); if (n < 2) throw new Error('Không thấy đơn.');
    var ids = sh.getRange(2, 1, n - 1, 1).getValues(), row = 0;
    for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) { row = i + 2; break; }
    if (!row) throw new Error('Không thấy đơn.');
    if (p.tt !== undefined) { if (DB_TT.indexOf(p.tt) < 0) throw new Error('Trạng thái sai.'); sh.getRange(row, 15).setValue(p.tt); }
    if (p.ban !== undefined) sh.getRange(row, 16).setValue(chu_(p.ban, 30));
    if (p.ship !== undefined) sh.getRange(row, 13).setValue(p.ship === '' || p.ship === null ? '' : Math.max(0, Math.round(so_(p.ship))));
    sh.getRange(row, 17).setValue(chu_(nguoi, 40)); sh.getRange(row, 19).setValue(bayGio_());
    return { don: dbDong_(sh.getRange(row, 1, 1, H_SQ_DB.length).getValues()[0], row) };
  });
}
// anh Đạt: nạp món từ Sapo (giữ món đã có: không đổi giá / tick bán anh đã chỉnh), lưu từng món, cài đặt
function dbMenuNap_(p) {
  var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 400);
  return khoa_(function () {
    var cu = {}; dbMenu_(true).forEach(function (x) { cu[x.ten] = x; });
    var them = [], tt = Object.keys(cu).length;
    ds.forEach(function (x) {
      var ten = chu_(x.ten, 80); if (!ten) return;
      var bt = (Array.isArray(x.bt) ? x.bt : []).slice(0, 12).map(function (b) { return { t: chu_(b.t, 40), gia: Math.max(0, Math.round(so_(b.gia))) }; });
      if (cu[ten]) { // thêm biến thể mới chưa có
        var o = cu[ten], co = {}; o.bt.forEach(function (b) { co[b.t] = 1; }); var moi = bt.filter(function (b) { return !co[b.t]; });
        if (moi.length) dbTabMenu_().getRange(o.row, 3).setValue(JSON.stringify(o.bt.concat(moi)));
        return; }
      cu[ten] = 1; tt++;
      them.push([chu_(x.nhom, 40) || 'Khác', ten, JSON.stringify(bt), x.ban ? 'x' : '', tt, '']);
    });
    if (them.length) { var sh = dbTabMenu_(); sh.getRange(sh.getLastRow() + 1, 1, them.length, H_SQ_MENU.length).setValues(them); }
    return { them: them.length };
  });
}
function dbMenuLuu_(p) {
  var row = Math.round(so_(p.row)); if (row < 2) throw new Error('Dòng sai.');
  var bt = (Array.isArray(p.bt) ? p.bt : []).slice(0, 12).map(function (b) { return { t: chu_(b.t, 40), gia: Math.max(0, Math.round(so_(b.gia))) }; });
  return khoa_(function () {
    dbTabMenu_().getRange(row, 1, 1, H_SQ_MENU.length).setValues([[chu_(p.nhom, 40) || 'Khác', chu_(p.ten, 80), JSON.stringify(bt), p.ban ? 'x' : '', Math.round(so_(p.tt)) || 999, chu_(p.mo, 120)]]);
    return {};
  });
}
function dbMenuBanNhieu_(p) {   // tick / bỏ tick nhiều món 1 lần
  var rows = (Array.isArray(p.rows) ? p.rows : []).slice(0, 400).map(function (r) { return Math.round(so_(r)); }).filter(function (r) { return r >= 2; });
  return khoa_(function () { var sh = dbTabMenu_(); rows.forEach(function (r) { sh.getRange(r, 4).setValue(p.ban ? 'x' : ''); }); return { n: rows.length }; });
}
function dbCaiLuu_(p) {
  var c = dbCai_();
  if (p.luuY !== undefined) c.luuY = chu_(p.luuY, 300);
  if (Array.isArray(p.ship)) c.ship = p.ship.slice(0, 6).map(function (m) { return [Math.max(0, Math.round(so_(m[0]))), Math.max(0, Math.round(so_(m[1])))]; }).filter(function (m) { return m[0] > 0 && m[1] > 0; });
  if (Array.isArray(p.hinh)) c.hinh = p.hinh.slice(0, 6).map(function (h) { return { ten: chu_(h.ten, 40), url: String(h.url || '').slice(0, 300) }; }).filter(function (h) { return /^https:\/\//.test(h.url) || /^[\w\/.-]+$/.test(h.url); });
  if (p.mo !== undefined) c.mo = !!p.mo;
  if (Array.isArray(p.nhom)) c.nhom = p.nhom.slice(0, 40).map(function (n) { return chu_(n, 40); }).filter(String);
  if (/^\d{1,2}:\d{2}$/.test(String(p.gioMo || ''))) c.gioMo = p.gioMo; if (/^\d{1,2}:\d{2}$/.test(String(p.gioDong || ''))) c.gioDong = p.gioDong;
  PropertiesService.getScriptProperties().setProperty('DB_CAI', JSON.stringify(c));
  return { cai: c };
}

/* ---------- KHÁCH TỰ XEM / SỬA ĐƠN (báo trễ, đổi số người, đổi giờ, hủy, nhắn quán) ----------
 * Máy khách giữ {id, khoa} sau khi đặt. Đổi máy: nhập SĐT + mã 4 số (cột Mã KH).
 * Mỗi lần sửa ghi vào cột "Khách sửa" (JSON) + báo máy nhân viên.
 */
function khView_(x) {
  return { id: x.id, loai: x.loai, ngay: x.ngay, gio: x.gio, lien: x.lien, soNguoi: x.soNguoi, ten: x.ten, dip: x.dip, ghiChu: x.ghiChu, mon: x.mon,
    tam: x.tam, hoTro: x.hoTro, ship: x.ship, tt: x.tt, ban: x.ban, diaChi: x.diaChi, ma: x.ma, sua: (x.sua || []).slice(-5), duoc: khDuoc_(x) };
}
// khách còn được sửa gì: đặt bàn đổi/hủy tới đúng giờ đặt, báo trễ tới 90 phút sau giờ đặt; mang về chỉ hủy khi quán chưa xác nhận
function khDuoc_(x) {
  var now = Date.now(), o = { doi: false, tre: false, huy: false, nhan: false };
  if (x.tt === 'Hủy' || x.tt === 'Đã đến' || x.tt === 'Đã giao') return o;
  if (x.loai === 'Mang về') { o.huy = x.tt === 'Mới'; o.nhan = true; return o; }
  var t = new Date(x.ngay + 'T' + (/^\d{1,2}:\d{2}$/.test(x.gio) ? ('0' + x.gio).slice(-5) : '23:59') + ':00+07:00').getTime();
  o.doi = o.huy = now <= t; o.tre = now <= t + 90 * 60000; o.nhan = now <= t + 3 * 3600000;
  return o;
}
function khTimDong_(id) {
  var sh = dbTab_(), n = sh.getLastRow(); if (n < 2) return null;
  var ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) { var row = i + 2, r = sh.getRange(row, 1, 1, H_SQ_DB.length).getValues()[0]; return { sh: sh, row: row, r: r, x: dbDong_(r, row) }; }
  return null;
}
function khDon_(p) {
  var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 10), kq = [];
  if (!ds.length) return { ds: [] };
  var sh = dbTab_(), n = sh.getLastRow(); if (n < 2) return { ds: [] };
  var all = sh.getRange(2, 1, n - 1, H_SQ_DB.length).getValues(), can = {};
  ds.forEach(function (d) { if (d && d.id) can[String(d.id)] = String(d.khoa || ''); });
  all.forEach(function (r, i) { var id = String(r[0]); if (can[id] && can[id] === String(r[20] || '')) kq.push(khView_(dbDong_(r, i + 2))); });
  return { ds: kq, homNay: homNay_() };
}
function khTim_(p) {
  var sdt = String(p.sdt || '').replace(/[^0-9]/g, ''), ma = String(p.ma || '').replace(/\D/g, '');
  if (!/^0\d{8,10}$/.test(sdt) || !/^\d{4}$/.test(ma)) throw new Error('Nhập đúng số điện thoại và mã đơn 4 số.');
  var cache = CacheService.getScriptCache(), k = 'DBT_' + sdt, n1 = +(cache.get(k) || 0);
  if (n1 >= 6) throw new Error('Bạn thử nhiều lần quá, vui lòng gọi quán 0853 09 2015.');
  cache.put(k, String(n1 + 1), 1800);
  var sh = dbTab_(), n = sh.getLastRow(), hn = congNgay_(homNay_(), -1), kq = null;
  if (n > 1) sh.getRange(2, 1, n - 1, H_SQ_DB.length).getValues().forEach(function (r, i) {
    if (String(r[21] || '') === ma && dbSdt_(r[6]).replace(/\D/g, '') === sdt) { var x = dbDong_(r, i + 2); if (x.ngay >= hn) kq = { don: khView_(x), khoa: String(r[20] || '') }; }
  });
  if (!kq || !kq.khoa) throw new Error('Không tìm thấy đơn. Kiểm tra lại SĐT và mã đơn, hoặc gọi 0853 09 2015.');
  return kq;
}
function khSua_(p) {
  var id = String(p.id || ''), khoa = String(p.khoa || ''), kieu = String(p.kieu || '');
  if (!/^DB\w{4,12}$/.test(id) || khoa.length < 10) throw new Error('Không tìm thấy đơn.');
  var cache = CacheService.getScriptCache(), ck = 'DBK_' + id, n1 = +(cache.get(ck) || 0);
  if (n1 >= 12) throw new Error('Bạn sửa nhiều lần quá, vui lòng gọi quán 0853 09 2015.');
  var dmy = function (s) { return String(s).slice(8) + '/' + String(s).slice(5, 7); };
  var kq = khoa_(function () {
    var d = khTimDong_(id); if (!d || String(d.r[20] || '') !== khoa) throw new Error('Không tìm thấy đơn.');
    var x = d.x, o = khDuoc_(x), sh = d.sh, row = d.row, nd = '', loi = chu_(p.loiNhan, 200);
    if (kieu === 'tre') {
      if (!o.tre) throw new Error('Đã quá giờ báo trễ, vui lòng gọi quán 0853 09 2015.');
      var ph = Math.round(so_(p.phut)); if ([10, 15, 20, 30, 45, 60, 90].indexOf(ph) < 0) throw new Error('Chọn số phút trễ.');
      nd = 'báo đến trễ ' + ph + ' phút';
    } else if (kieu === 'nguoi') {
      if (!o.doi) throw new Error('Đã tới giờ đặt bàn, vui lòng gọi quán 0853 09 2015.');
      var sn = Math.round(so_(p.soNguoi)); if (!(sn >= 1 && sn <= 200)) throw new Error('Số người chưa đúng.');
      if (sn === +x.soNguoi) throw new Error('Số người vẫn như cũ.');
      sh.getRange(row, 5).setValue(sn); nd = 'đổi số người ' + x.soNguoi + ' → ' + sn;
    } else if (kieu === 'gio') {
      if (!o.doi) throw new Error('Đã tới giờ đặt bàn, vui lòng gọi quán 0853 09 2015.');
      var hn = homNay_(), ng = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) ? String(p.ngay) : x.ngay, g = String(p.gio || '');
      if (ng < hn || ng > congNgay_(hn, 60)) throw new Error('Ngày chưa đúng.');
      if (!/^\d{1,2}:\d{2}$/.test(g)) throw new Error('Chọn giờ mới.');
      if (ng === x.ngay && g === x.gio) throw new Error('Giờ vẫn như cũ.');
      sh.getRange(row, 4).setNumberFormat('@'); sh.getRange(row, 3, 1, 2).setValues([[ng, g]]);
      nd = 'đổi giờ ' + x.gio + (ng !== x.ngay ? ' ' + dmy(x.ngay) : '') + ' → ' + g + (ng !== x.ngay ? ' ' + dmy(ng) : '');
    } else if (kieu === 'huy') {
      if (!o.huy) throw new Error(x.loai === 'Mang về' ? 'Quán đã nhận làm đơn, muốn hủy vui lòng gọi 0853 09 2015.' : 'Đã tới giờ đặt bàn, vui lòng gọi quán 0853 09 2015.');
      sh.getRange(row, 15).setValue('Hủy'); nd = x.loai === 'Mang về' ? 'hủy đơn mang về' : 'hủy bàn';
    } else if (kieu === 'nhan') {
      if (!o.nhan) throw new Error('Vui lòng gọi quán 0853 09 2015.');
      if (!loi) throw new Error('Ghi lời nhắn giúp quán nha.');
      nd = 'nhắn quán';
    } else throw new Error('Thao tác chưa đúng.');
    if (loi) nd += ': "' + loi + '"';
    var sua = (x.sua || []).concat([{ luc: Utilities.formatDate(new Date(), TZ, 'HH:mm dd/MM'), nd: nd }]).slice(-10);
    sh.getRange(row, 23).setNumberFormat('@').setValue(JSON.stringify(sua));
    sh.getRange(row, 17).setValue('Khách'); sh.getRange(row, 19).setValue(bayGio_());
    var moi = dbDong_(sh.getRange(row, 1, 1, H_SQ_DB.length).getValues()[0], row);
    return { x: moi, nd: nd };
  });
  cache.put(ck, String(n1 + 1), 3600);
  try { if (typeof fcmGui_ === 'function' && PropertiesService.getScriptProperties().getProperty('FCM_SA')) {
    var tk = fcmTokens_().map(function (t) { return t.token; }), x2 = kq.x;
    if (tk.length) fcmGui_(tk, { title: 'Khách sửa đơn · ' + x2.ten + (x2.loai === 'Mang về' ? ' (mang về)' : ' · ' + x2.gio + ' · ' + x2.soNguoi + ' người'), body: x2.ten + ' ' + kq.nd, tag: 'gam-db-' + x2.id, id: x2.id });
  } } catch (e) { }
  return { don: khView_(kq.x) };
}
