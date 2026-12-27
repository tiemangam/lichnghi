/**
 * ĐẶT BÀN + MANG VỀ – link công khai cho khách (lichnghi/datban/), nhân viên xử lý trong Sổ Quán, anh Đạt chỉnh menu trong Điều hành.
 * Tab SQ_Menu: món bán (nhóm, tên, biến thể + giá) · tab SQ_DatBan: các đơn.
 * Cài đặt (lưu ý, mức hỗ trợ ship, hình menu) ở Script Property DB_CAI.
 */
var SQ_MENU = 'SQ_Menu', H_SQ_MENU = ['Nhóm', 'Món', 'Biến thể (JSON)', 'Bán', 'Thứ tự', 'Mô tả', 'Ảnh', 'Ăn kèm (JSON)'];
var SQ_DB = 'SQ_DatBan', H_SQ_DB = ['Mã', 'Loại', 'Ngày', 'Giờ', 'Số người', 'Tên', 'SĐT', 'Địa chỉ', 'Dịp', 'Món (JSON)', 'Tạm tính', 'Hỗ trợ ship', 'Phí ship', 'Ghi chú', 'Trạng thái', 'Bàn', 'Người xử lý', 'Tạo lúc', 'Cập nhật', 'Giao liền', 'Khóa', 'Mã KH', 'Khách sửa', 'Nguồn', 'Người tạo', 'Chuẩn bị', 'Nhắc lúc', 'Đến lúc', 'Voucher'];
var DB_TT = ['Mới', 'Đã xác nhận', 'Đã đến', 'Đã giao', 'Hủy', 'Không tới'];
function dbTabMenu_() {
  var sh = sqTab_(SQ_MENU, H_SQ_MENU, function (sh) { sh.getRange('A:C').setNumberFormat('@'); sh.getRange('F:H').setNumberFormat('@'); });
  if (sh.getLastColumn() < H_SQ_MENU.length) { sh.getRange(1, 7, 1, 2).setValues([['Ảnh', 'Ăn kèm (JSON)']]).setFontWeight('bold').setBackground('#445803').setFontColor('#F8E8C4'); sh.getRange('G:H').setNumberFormat('@'); }
  return sh;
}
function dbTab_() {
  var sh = sqTab_(SQ_DB, H_SQ_DB, function (sh) { sh.getRange('A:D').setNumberFormat('@'); sh.getRange('F:J').setNumberFormat('@'); sh.getRange('N:S').setNumberFormat('@'); });
  if (sh.getLastColumn() < 23) { sh.getRange(1, 21, 1, 3).setValues([['Khóa', 'Mã KH', 'Khách sửa']]).setFontWeight('bold').setBackground('#445803').setFontColor('#F8E8C4'); sh.getRange('U:W').setNumberFormat('@'); }
  if (sh.getLastColumn() < H_SQ_DB.length) { sh.getRange(1, 24, 1, 5).setValues([['Nguồn', 'Người tạo', 'Chuẩn bị', 'Nhắc lúc', 'Đến lúc']]).setFontWeight('bold').setBackground('#445803').setFontColor('#F8E8C4'); sh.getRange('X:AB').setNumberFormat('@'); }
  if (sh.getMaxColumns() < H_SQ_DB.length) sh.insertColumnsAfter(sh.getMaxColumns(), H_SQ_DB.length - sh.getMaxColumns());
  if (sh.getLastColumn() < H_SQ_DB.length) { sh.getRange(1, 29).setValue('Voucher').setFontWeight('bold').setBackground('#445803').setFontColor('#F8E8C4'); sh.getRange('AC:AC').setNumberFormat('@'); }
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
  if (!(c.maxBan > 0)) c.maxBan = 10; if (!(c.maxKhach > 0)) c.maxKhach = 60;   // link khách: mỗi khung 1 tiếng nhận tối đa … bàn hoặc … khách
  if (!(c.truoc > 0)) c.truoc = 60;   // khi bật Quán bận: khách phải đặt trước … phút
  if (!c.sdtQL) c.sdtQL = '0914580781';
  if (c.bia == null) c.bia = 'ga-dot.jpg';   // ảnh bìa trang khách (tên file Sapo hoặc link https)
  if (c.loiNhan == null) c.loiNhan = 'Món chuẩn bị công phu: Cá Lóc Quay Me, Gà Đốt Ô Thum, Gà Hấp Mắm Nhĩ – mỗi món cần khoảng 20–30 phút. Nhờ bạn đặt trước giúp quán để quán chuẩn bị chu đáo hơn ạ.';
  return c;
}
function dbMenu_(tatCa) {
  var sh = dbTabMenu_(), n = sh.getLastRow(), ds = [];
  if (n > 1) sh.getRange(2, 1, n - 1, H_SQ_MENU.length).getValues().forEach(function (r, i) {
    var ten = String(r[1] || '').trim(); if (!ten) return;
    var bt = sqJ_(String(r[2] || ''), []).filter(function (b) { return b && b.gia >= 0; });
    var ban = String(r[3]) === 'x';
    if (!tatCa && (!ban || !bt.length)) return;
    var kem = sqJ_(String(r[7] || ''), []).filter(function (k) { return k && k.t && k.gia >= 0; });
    ds.push({ row: i + 2, nhom: String(r[0] || 'Khác'), ten: ten, bt: bt, ban: ban, tt: so_(r[4]) || 999, mo: String(r[5] || ''), anh: String(r[6] || ''), kem: kem });
  });
  var nh = dbCai_().nhom, vt = function (n) { var i = nh.indexOf(n); return i < 0 ? 999 : i; };
  return ds.sort(function (a, b) { return vt(a.nhom) - vt(b.nhom) || a.tt - b.tt; });
}
// mức hỗ trợ ship theo tạm tính
function dbHoTro_(tam, c) { var h = 0; (c.ship || []).forEach(function (m) { if (tam >= so_(m[0]) && so_(m[1]) > h) h = so_(m[1]); }); return h; }

/* ---------- khách (không cần mật khẩu) ---------- */
/* ---------- GIỚI HẠN KHUNG GIỜ + CÔNG TẮC QUÁN BẬN (27/12/2026) ---------- */
function dbPh_(g) { var a = String(g || '').split(':'); return (+a[0]) * 60 + (+a[1] || 0); }
function dbSdtQL_(c) { return String(c.sdtQL).replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'); }
// các bàn đã nhận: { ngày: { giờ: { b: số bàn, k: số khách } } } – không tính Hủy / Không tới, bỏ qua đơn boId (khi khách sửa đơn của mình)
function dbKhung_(tu, boId) {
  var sh = dbTab_(), n = sh.getLastRow(), o = {}; if (n < 2) return o;
  sh.getRange(2, 1, n - 1, 15).getValues().forEach(function (r) {
    var tt = String(r[14] || ''); if (String(r[1]) !== 'Đặt bàn' || tt === 'Hủy' || tt === 'Không tới' || (boId && String(r[0]) === boId)) return;
    var ng = chuanNgay_(r[2]), g = dbGio_(r[3]); if (!ng || ng < tu || !g) return;
    var h = Math.floor(dbPh_(g) / 60), d = o[ng] || (o[ng] = {}), k = d[h] || (d[h] = { b: 0, k: 0 }); k.b++; k.k += so_(r[4]);
  });
  return o;
}
function dbKiemKhung_(c, ngay, gio, soNguoi, boId, chiKhach) {
  var h = Math.floor(dbPh_(gio) / 60), k = (dbKhung_(ngay, boId)[ngay] || {})[h] || { b: 0, k: 0 };
  if ((!chiKhach && k.b >= c.maxBan) || k.k + so_(soNguoi) > c.maxKhach) throw new Error('Khung ' + h + ':00 – ' + (h + 1) + ':00 không còn đủ chỗ đặt trước. Bạn chọn khung giờ khác hoặc gọi quản lý ' + dbSdtQL_(c) + ' giúp quán nhé.');
}
function dbBan_() {
  var b = sqJ_(PropertiesService.getScriptProperties().getProperty('DB_BAN') || '', null), con = b ? b.den - Date.now() : 0;
  return con > 0 ? { con: con, phut: b.phut, ai: b.ai, luc: b.luc } : { con: 0 };
}
function dbBanDat_(nguoi, p) {
  var ph = Math.round(so_(p.phut)), P = PropertiesService.getScriptProperties(); if ([0, 15, 30, 60].indexOf(ph) < 0) throw new Error('Chọn 15 phút, 30 phút hoặc 1 tiếng.');
  if (ph) P.setProperty('DB_BAN', JSON.stringify({ den: Date.now() + ph * 60000, phut: ph, ai: chu_(nguoi, 40), luc: Utilities.formatDate(new Date(), TZ, 'HH:mm') })); else P.deleteProperty('DB_BAN');
  return { ban: dbBan_() };
}
function dbKiemBan_(c, ngay, gio) {
  if (!dbBan_().con) return;
  var t = new Date(ngay + 'T' + ('0' + gio).slice(-5) + ':00+07:00').getTime();
  if (t - Date.now() < (c.truoc - 2) * 60000) throw new Error('Hiện tại quán đang đông, đặt qua link cần trước ít nhất ' + c.truoc + ' phút. Bạn vui lòng gọi quản lý ' + dbSdtQL_(c) + ' trước khi tới giúp quán nhé.');
}
// đơn khách cần nhân viên gọi lại xác nhận: mang về, có món trước, có ghi chú / yêu cầu, từ 15 người
function dbCanGoi_(x) { return x.loai !== 'Đặt bàn' || !!(x.mon && x.mon.length) || !!x.dip || !!x.ghiChu || so_(x.soNguoi) >= 15; }
function khMenu_() {
  var c = dbCai_(), kg = {}, da = dbKhung_(homNay_(), '');
  Object.keys(da).forEach(function (ng) { kg[ng] = {}; Object.keys(da[ng]).forEach(function (h) { var k = da[ng][h]; kg[ng][h] = k.b >= c.maxBan ? 0 : Math.max(0, c.maxKhach - k.k); }); });   // số khách còn nhận được
  return { menu: dbMenu_(false).map(function (x) { return { nhom: x.nhom, ten: x.ten, bt: x.bt, mo: x.mo, anh: x.anh, kem: x.kem }; }), cai: { luuY: c.luuY, ship: c.ship, hinh: c.hinh, mo: c.mo, gioMo: c.gioMo, gioDong: c.gioDong, bia: c.bia, loiNhan: c.loiNhan, sdtQL: c.sdtQL, truoc: c.truoc, maxKhach: c.maxKhach }, khung: kg, banCon: dbBan_().con, homNay: homNay_() };
}
// món khách/nhân viên gửi lên → tính giá theo menu quán (không tin giá gửi lên). Mỗi món: {ten, bt, sl, kem:[tên], ln}
function dbMonGia_(ds) {
  var menu = {}; dbMenu_(false).forEach(function (x) { x.bt.forEach(function (b) { menu[x.ten + '|' + (b.t || '')] = { gia: b.gia, kem: x.kem }; }); });
  return (Array.isArray(ds) ? ds : []).slice(0, 60).map(function (m) {
    var ten = chu_(m.ten, 80), bt = chu_(m.bt, 40), o = menu[ten + '|' + bt], sl = Math.max(0, Math.min(99, Math.round(so_(m.sl))));
    if (!o || !sl) return null;
    var kg = {}; o.kem.forEach(function (k) { kg[k.t] = k.gia; });
    var kem = (Array.isArray(m.kem) ? m.kem : []).slice(0, 12).map(function (t) { t = chu_(t, 60); return kg[t] == null ? null : { t: t, gia: kg[t] }; }).filter(Boolean);
    var gia = o.gia + kem.reduce(function (s, k) { return s + k.gia; }, 0);
    var r = { ten: ten, bt: bt, sl: sl, gia: gia }; if (kem.length) r.kem = kem; var ln = chu_(m.ln, 150); if (ln) r.ln = ln;
    return r;
  }).filter(Boolean);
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
  var mon = dbMonGia_(p.mon);
  if (loai === 'Mang về' && !mon.length) throw new Error('Vui lòng chọn món.');
  var tam = mon.reduce(function (s, m) { return s + m.sl * m.gia; }, 0), hoTro = loai === 'Mang về' ? dbHoTro_(tam, c) : 0;
  var khoaKH = Utilities.getUuid().replace(/-/g, '').slice(0, 20), maKH = String(1000 + Math.floor(Math.random() * 9000));
  var id = 'DB' + Utilities.formatDate(new Date(), TZ, 'ddMM') + Math.random().toString(36).slice(2, 6).toUpperCase();
  var vc = null, canGoi = dbCanGoi_({ loai: loai, mon: mon, dip: chu_(p.dip, 60), ghiChu: chu_(p.ghiChu, 300), soNguoi: soNguoi });
  khoa_(function () {
    if (loai === 'Đặt bàn') { dbKiemBan_(c, ngay, gio); dbKiemKhung_(c, ngay, gio, soNguoi, ''); }
    if (vcMaChuan_(p.vc)) vc = vcDung_(p.vc, tam, { id: id, ten: ten, loai: loai });
    var shD = dbTab_(); shD.getRange('D:D').setNumberFormat('@'); shD.getRange('G:G').setNumberFormat('@'); shD.getRange('AC:AC').setNumberFormat('@');
    shD.appendRow([id, loai, ngay, gio, soNguoi, ten, sdt, diaChi, chu_(p.dip, 60), JSON.stringify(mon), tam, hoTro, '', chu_(p.ghiChu, 300), canGoi ? 'Mới' : 'Đã xác nhận', '', '', bayGio_(), '', lien ? 'x' : '', khoaKH, maKH, '', 'Link khách', '', '', '', '', vc ? JSON.stringify(vc) : '']);
    SpreadsheetApp.flush();   // ghi xong mới mở khóa để đơn sau đếm đúng số bàn
  });
  cache.put(k1, String(n1 + 1), 1800); cache.put(k2, String(n2 + 1), 3600);
  try { dbBao_({ id: id, loai: loai, ngay: ngay, gio: gio, lien: lien, soNguoi: soNguoi, ten: ten, dip: chu_(p.dip, 60), soMon: mon.length, tam: tam, diaChi: diaChi, vc: vc ? vc.ma : '' }); } catch (e) { }
  return { id: id, tam: tam, hoTro: hoTro, khoa: khoaKH, ma: maKH, vc: vc, canGoi: canGoi };
}
// nhân viên / anh Đạt tạo đơn (khách gọi điện, nhắn Zalo, tới quán)
function dbTao_(nguoi, p) {
  var loai = p.loai === 'mangve' ? 'Mang về' : 'Đặt bàn';
  var ten = chu_(p.ten, 60), sdt = String(p.sdt || '').replace(/[^0-9+]/g, '').slice(0, 15);
  if (!ten) throw new Error('Ghi tên khách.');
  if (sdt && !/^(\+?84|0)\d{8,10}$/.test(sdt)) throw new Error('Số điện thoại chưa đúng.');
  var hn = homNay_(), ngay = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) ? String(p.ngay) : hn;
  if (ngay < congNgay_(hn, -1) || ngay > congNgay_(hn, 90)) throw new Error('Ngày chưa đúng.');
  var gio = /^\d{1,2}:\d{2}$/.test(String(p.gio || '')) ? String(p.gio) : ''; if (!gio) throw new Error('Chọn giờ.');
  var soNguoi = loai === 'Đặt bàn' ? Math.max(1, Math.min(300, Math.round(so_(p.soNguoi)))) : '';
  var mon = dbMonGia_(p.mon), tam = mon.reduce(function (s, m) { return s + m.sl * m.gia; }, 0);
  var id = 'DB' + Utilities.formatDate(new Date(), TZ, 'ddMM') + Math.random().toString(36).slice(2, 6).toUpperCase();
  var nguon = chu_(p.nguon, 30) || 'Gọi điện';
  khoa_(function () {
    var shD = dbTab_(); shD.getRange('D:D').setNumberFormat('@'); shD.getRange('G:G').setNumberFormat('@');
    shD.appendRow([id, loai, ngay, gio, soNguoi, ten, sdt, loai === 'Mang về' ? chu_(p.diaChi, 200) : '', chu_(p.dip, 60), JSON.stringify(mon), tam, 0, '', chu_(p.ghiChu, 300), 'Đã xác nhận', chu_(p.ban, 30), chu_(nguoi, 40), bayGio_(), '', '', '', '', '', nguon, chu_(nguoi, 40), '', '', '']);
  });
  try { dbBao_({ id: id, loai: loai, ngay: ngay, gio: gio, soNguoi: soNguoi, ten: ten, dip: chu_(p.dip, 60), soMon: mon.length, tam: tam, nguoiTao: nguoi }); } catch (e) { }
  return { id: id };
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
    tt: String(r[14] || 'Mới'), ban: String(r[15] || ''), nguoi: String(r[16] || ''), tao: String(r[17] || ''), cap: String(r[18] || ''), lien: String(r[19] || '') === 'x', ma: String(r[21] || ''), sua: sqJ_(String(r[22] || ''), []),
    nguon: String(r[23] || ''), nguoiTao: String(r[24] || ''), cb: sqJ_(String(r[25] || ''), null), nhac: String(r[26] || ''), den: String(r[27] || ''), vc: sqJ_(String(r[28] || ''), null) };
}
function dbDs_(p) {
  var hn = homNay_(), tu = /^\d{4}-\d{2}-\d{2}$/.test(String(p.tu || '')) ? p.tu : congNgay_(hn, -1), den = /^\d{4}-\d{2}-\d{2}$/.test(String(p.den || '')) ? p.den : congNgay_(hn, 14);
  var sh = dbTab_(), n = sh.getLastRow(), ds = [];
  if (n > 1) sh.getRange(2, 1, n - 1, H_SQ_DB.length).getValues().forEach(function (r, i) { var x = dbDong_(r, i + 2); if (x.id && x.ngay >= tu && x.ngay <= den) ds.push(x); });
  ds.sort(function (a, b) { return (a.ngay + (a.lien ? '00:00' : a.gio)) < (b.ngay + (b.lien ? '00:00' : b.gio)) ? -1 : 1; });
  var c = dbCai_();
  return { ban: dbBan_(), gh: { ban: c.maxBan, khach: c.maxKhach, truoc: c.truoc }, tu: tu, den: den, homNay: hn, ds: ds, moi: ds.filter(function (x) { return x.tt === 'Mới'; }).length };
}
function dbCapNhat_(nguoi, p) {
  var id = String(p.id || ''); if (!/^DB\w{4,12}$/.test(id)) throw new Error('Mã đơn sai.');
  return khoa_(function () {
    var sh = dbTab_(), n = sh.getLastRow(); if (n < 2) throw new Error('Không thấy đơn.');
    var ids = sh.getRange(2, 1, n - 1, 1).getValues(), row = 0;
    for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) { row = i + 2; break; }
    if (!row) throw new Error('Không thấy đơn.');
    if (p.tt !== undefined) {
      if (DB_TT.indexOf(p.tt) < 0) throw new Error('Trạng thái sai.');
      if ((p.tt === 'Hủy' || p.tt === 'Không tới') && ['Hủy', 'Không tới'].indexOf(String(sh.getRange(row, 15).getValue())) < 0) { var vcCu = sqJ_(String(sh.getRange(row, 29).getValue() || ''), null); if (vcCu) vcTra_(vcCu.ma, id); }
      sh.getRange(row, 15).setValue(p.tt);
      if (p.tt === 'Đã đến' && !String(sh.getRange(row, 28).getValue())) sh.getRange(row, 28).setValue(bayGio_());
    }
    if (p.ban !== undefined) sh.getRange(row, 16).setValue(chu_(p.ban, 30));
    if (p.ship !== undefined) sh.getRange(row, 13).setValue(p.ship === '' || p.ship === null ? '' : Math.max(0, Math.round(so_(p.ship))));
    if (p.cb) sh.getRange(row, 26).setValue(JSON.stringify({ nguoi: chu_(nguoi, 40), luc: bayGio_() }));
    if (p.sua && typeof p.sua === 'object') {   // nhân viên sửa thông tin đơn
      var s = p.sua, cu = dbDong_(sh.getRange(row, 1, 1, H_SQ_DB.length).getValues()[0], row), doi = [];
      var dat = function (col, v, ten) { sh.getRange(row, col).setValue(v); doi.push(ten); };
      if (/^\d{4}-\d{2}-\d{2}$/.test(String(s.ngay || '')) && s.ngay !== cu.ngay) dat(3, s.ngay, 'ngày');
      if (/^\d{1,2}:\d{2}$/.test(String(s.gio || '')) && s.gio !== cu.gio) { dat(4, s.gio, 'giờ'); sh.getRange(row, 27).setValue(''); }
      if (s.soNguoi !== undefined && cu.loai === 'Đặt bàn') { var sn = Math.max(1, Math.min(300, Math.round(so_(s.soNguoi)))); if (sn !== cu.soNguoi) dat(5, sn, 'số người'); }
      if (s.ten !== undefined && chu_(s.ten, 60) && chu_(s.ten, 60) !== cu.ten) dat(6, chu_(s.ten, 60), 'tên');
      if (s.sdt !== undefined) { var sd = String(s.sdt || '').replace(/[^0-9+]/g, '').slice(0, 15); if (sd !== cu.sdt) dat(7, sd, 'SĐT'); }
      if (s.dip !== undefined && chu_(s.dip, 60) !== cu.dip) dat(9, chu_(s.dip, 60), 'ghi chú');
      if (s.ghiChu !== undefined && chu_(s.ghiChu, 300) !== cu.ghiChu) dat(14, chu_(s.ghiChu, 300), 'ghi chú thêm');
      if (Array.isArray(s.mon)) { var mon = dbMonGia_(s.mon); dat(10, JSON.stringify(mon), 'món'); sh.getRange(row, 11).setValue(mon.reduce(function (a, m) { return a + m.sl * m.gia; }, 0)); }
      if (doi.length) { var log = cu.sua || []; log.push({ luc: bayGio_(), ai: chu_(nguoi, 40), doi: doi.join(', ') }); sh.getRange(row, 23).setValue(JSON.stringify(log.slice(-20))); }
    }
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
      them.push([chu_(x.nhom, 40) || 'Khác', ten, JSON.stringify(bt), x.ban ? 'x' : '', tt, '', '', '']);
    });
    if (them.length) { var sh = dbTabMenu_(); sh.getRange(sh.getLastRow() + 1, 1, them.length, H_SQ_MENU.length).setValues(them); }
    return { them: them.length };
  });
}
function dbMenuLuu_(p) {
  var row = Math.round(so_(p.row)); if (row < 2) throw new Error('Dòng sai.');
  var bt = (Array.isArray(p.bt) ? p.bt : []).slice(0, 12).map(function (b) { return { t: chu_(b.t, 40), gia: Math.max(0, Math.round(so_(b.gia))) }; });
  return khoa_(function () {
    var sh = dbTabMenu_(), cu = sh.getRange(row, 1, 1, H_SQ_MENU.length).getValues()[0];
    var anh = p.anh !== undefined ? String(p.anh || '').slice(0, 300) : String(cu[6] || '');
    var kem = Array.isArray(p.kem) ? JSON.stringify(p.kem.slice(0, 12).map(function (k) { return { t: chu_(k.t, 60), gia: Math.max(0, Math.round(so_(k.gia))) }; }).filter(function (k) { return k.t; })) : String(cu[7] || '');
    sh.getRange(row, 1, 1, H_SQ_MENU.length).setValues([[chu_(p.nhom, 40) || 'Khác', chu_(p.ten, 80), JSON.stringify(bt), p.ban ? 'x' : '', Math.round(so_(p.tt)) || 999, chu_(p.mo, 300), anh, kem]]);
    return {};
  });
}
// tải ảnh món / ảnh bìa lên Drive (công khai xem) → trả link
function dbAnhLen_(p) {
  var a = p.anh || {}; if (!a.b64) throw new Error('Chưa có ảnh.');
  if (a.b64.length > 4000000) throw new Error('Ảnh lớn quá, chọn ảnh khác.');
  var props = PropertiesService.getScriptProperties(), fid = props.getProperty('DB_ANH_DIR'), folder = null;
  try { if (fid) folder = DriveApp.getFolderById(fid); } catch (e) { folder = null; }
  if (!folder) { folder = DriveApp.createFolder('Đặt bàn – ảnh món'); props.setProperty('DB_ANH_DIR', folder.getId()); }
  var f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(a.b64), a.mime || 'image/jpeg', 'MON-' + Utilities.formatDate(new Date(), TZ, 'yyMMdd-HHmmss') + '.jpg'));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return { url: 'https://lh3.googleusercontent.com/d/' + f.getId() };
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
  if (p.maxBan !== undefined) c.maxBan = Math.max(1, Math.min(100, Math.round(so_(p.maxBan)) || 10));
  if (p.maxKhach !== undefined) c.maxKhach = Math.max(1, Math.min(1000, Math.round(so_(p.maxKhach)) || 60));
  if (p.truoc !== undefined) c.truoc = Math.max(20, Math.min(600, Math.round(so_(p.truoc)) || 60));
  if (p.sdtQL !== undefined && /^0\d{9}$/.test(String(p.sdtQL).replace(/\D/g, ''))) c.sdtQL = String(p.sdtQL).replace(/\D/g, '');
  if (p.bia !== undefined) c.bia = String(p.bia || '').slice(0, 300);
  if (p.loiNhan !== undefined) c.loiNhan = chu_(p.loiNhan, 400);
  PropertiesService.getScriptProperties().setProperty('DB_CAI', JSON.stringify(c));
  return { cai: c };
}
// nhắc trước 30 phút: đơn đặt bàn hôm nay có gọi món trước, chưa đến / chưa hủy → rung máy mọi người 1 lần. Chạy bằng trigger 5 phút.
function dbNhacTruoc() {
  var hn = homNay_(), now = Utilities.formatDate(new Date(), TZ, 'HH:mm'), ph = function (g) { var a = String(g).split(':'); return (+a[0]) * 60 + (+a[1] || 0); };
  var bay = ph(now), sh = dbTab_(), n = sh.getLastRow(); if (n < 2) return;
  sh.getRange(2, 1, n - 1, H_SQ_DB.length).getValues().forEach(function (r, i) {
    var x = dbDong_(r, i + 2);
    if (x.ngay !== hn || x.loai !== 'Đặt bàn' || !x.gio || !x.mon.length || x.nhac || x.cb) return;
    if (['Hủy', 'Đã đến', 'Không tới'].indexOf(x.tt) >= 0) return;
    var con = ph(x.gio) - bay; if (con > 30 || con < -10) return;
    sh.getRange(x.row, 27).setValue(bayGio_());
    var mon = x.mon.map(function (m) { return (m.sl > 1 ? m.sl + ' ' : '') + m.ten; }).join(', ');
    try { dbBao_({ id: x.id, title: '⏰ Còn ' + Math.max(0, con) + ' phút · Bàn ' + x.gio + ' ' + x.ten, body: x.soNguoi + ' người · Món trước: ' + mon + '. Đã chuẩn bị chưa?', tag: 'gam-nhac-' + x.id }); } catch (e) { }
  });
}
/* ---------- KHÁCH TỰ XEM / SỬA ĐƠN (báo trễ, đổi số người, đổi giờ, hủy, nhắn quán) ----------
 * Máy khách giữ {id, khoa} sau khi đặt. Đổi máy: nhập SĐT + mã 4 số (cột Mã KH).
 * Mỗi lần sửa ghi vào cột "Khách sửa" (JSON) + báo máy nhân viên.
 */
function khView_(x) {
  return { id: x.id, loai: x.loai, ngay: x.ngay, gio: x.gio, lien: x.lien, soNguoi: x.soNguoi, ten: x.ten, dip: x.dip, ghiChu: x.ghiChu, mon: x.mon,
    tam: x.tam, hoTro: x.hoTro, ship: x.ship, tt: x.tt, ban: x.ban, diaChi: x.diaChi, ma: x.ma, sua: (x.sua || []).slice(-5), duoc: khDuoc_(x), vc: x.vc };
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
      if (sn > +x.soNguoi) dbKiemKhung_(dbCai_(), x.ngay, x.gio, sn, x.id, true);
      sh.getRange(row, 5).setValue(sn); if (sn >= 15 && +x.soNguoi < 15 && x.tt === 'Đã xác nhận') sh.getRange(row, 15).setValue('Mới');   // thành nhóm đông → nhân viên gọi lại
      nd = 'đổi số người ' + x.soNguoi + ' → ' + sn;
    } else if (kieu === 'gio') {
      if (!o.doi) throw new Error('Đã tới giờ đặt bàn, vui lòng gọi quán 0853 09 2015.');
      var hn = homNay_(), ng = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) ? String(p.ngay) : x.ngay, g = String(p.gio || '');
      if (ng < hn || ng > congNgay_(hn, 60)) throw new Error('Ngày chưa đúng.');
      if (!/^\d{1,2}:\d{2}$/.test(g)) throw new Error('Chọn giờ mới.');
      if (ng === x.ngay && g === x.gio) throw new Error('Giờ vẫn như cũ.');
      if (x.loai === 'Đặt bàn') {
        var cG = dbCai_(); if (ng + ('0' + g).slice(-5) < x.ngay + ('0' + x.gio).slice(-5)) dbKiemBan_(cG, ng, g);
        if (ng !== x.ngay || Math.floor(dbPh_(g) / 60) !== Math.floor(dbPh_(x.gio) / 60)) dbKiemKhung_(cG, ng, g, x.soNguoi, x.id);
      }
      sh.getRange(row, 4).setNumberFormat('@'); sh.getRange(row, 3, 1, 2).setValues([[ng, g]]);
      nd = 'đổi giờ ' + x.gio + (ng !== x.ngay ? ' ' + dmy(x.ngay) : '') + ' → ' + g + (ng !== x.ngay ? ' ' + dmy(ng) : '');
    } else if (kieu === 'huy') {
      if (!o.huy) throw new Error(x.loai === 'Mang về' ? 'Quán đã nhận làm đơn, muốn hủy vui lòng gọi 0853 09 2015.' : 'Đã tới giờ đặt bàn, vui lòng gọi quán 0853 09 2015.');
      sh.getRange(row, 15).setValue('Hủy'); if (x.vc) vcTra_(x.vc.ma, x.id); nd = x.loai === 'Mang về' ? 'hủy đơn mang về' : 'hủy bàn';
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
// ===== khách hàng (chỉ anh Đạt – Điều hành): gộp mọi đơn theo số điện thoại =====
function dbSdtChuan_(s) { s = String(s == null ? '' : s).replace(/[^0-9]/g, ''); if (/^84\d{9,10}$/.test(s)) s = '0' + s.slice(2); if (/^\d{9}$/.test(s)) s = '0' + s; return s; }
function dbKhach_() {
  var sh = dbTab_(), n = sh.getLastRow(), kh = {};
  if (n < 2) return { ds: [] };
  sh.getRange(2, 1, n - 1, H_SQ_DB.length).getValues().forEach(function (r, i) {
    var x = dbDong_(r, i + 2), sdt = dbSdtChuan_(x.sdt); if (!sdt || sdt.length < 9) return;
    var k = kh[sdt] || (kh[sdt] = { sdt: sdt, ten: '', tenKhac: [], don: [] });
    k.don.push({ id: x.id, loai: x.loai, ngay: x.ngay, gio: x.gio, soNguoi: x.soNguoi, ten: x.ten, tt: x.tt, ban: x.ban, den: x.den, nguon: x.nguon || 'Link khách', dip: x.dip, ghiChu: x.ghiChu, diaChi: x.diaChi, tam: x.tam,
      mon: x.mon.map(function (m) { return { ten: m.ten, bt: m.bt, sl: m.sl }; }) });
  });
  var ds = Object.keys(kh).map(function (s) {
    var k = kh[s]; k.don.sort(function (a, b) { return (a.ngay + a.gio) < (b.ngay + b.gio) ? 1 : -1; });
    k.ten = k.don[0].ten; var tens = {}; k.don.forEach(function (d) { if (d.ten && d.ten !== k.ten) tens[d.ten] = 1; }); k.tenKhac = Object.keys(tens);
    var song = k.don.filter(function (d) { return d.tt !== 'Hủy'; });
    k.soLan = song.length; k.daToi = k.don.filter(function (d) { return d.tt === 'Đã đến' || d.tt === 'Đã giao'; }).length;
    k.khongToi = k.don.filter(function (d) { return d.tt === 'Không tới'; }).length; k.huy = k.don.filter(function (d) { return d.tt === 'Hủy'; }).length;
    k.tien = song.filter(function (d) { return d.tt !== 'Không tới'; }).reduce(function (a, d) { return a + (+d.tam || 0); }, 0);
    k.ganNhat = k.don[0].ngay; k.lanDau = k.don[k.don.length - 1].ngay;
    var mv = 0, ban = []; song.forEach(function (d) { if (d.loai === 'Mang về') mv++; else ban.push(+d.soNguoi || 0); });
    k.mangVe = mv; k.nguoiTB = ban.length ? Math.round(ban.reduce(function (a, b) { return a + b; }, 0) / ban.length) : 0;
    var mon = {}; song.forEach(function (d) { d.mon.forEach(function (m) { mon[m.ten] = (mon[m.ten] || 0) + m.sl; }); });
    k.monHay = Object.keys(mon).sort(function (a, b) { return mon[b] - mon[a]; }).slice(0, 3);
    var ng = {}, dp = {}; k.don.forEach(function (d) { ng[d.nguon] = 1; String(d.dip || '').split(', ').forEach(function (t) { if (t && !/đũa|muỗng/i.test(t)) dp[t] = 1; }); });
    k.nguon = Object.keys(ng); k.dip = Object.keys(dp);
    return k;
  });
  ds.sort(function (a, b) { return a.ganNhat < b.ganNhat ? 1 : -1; });
  return { ds: ds, homNay: homNay_() };
}
function dbXoa_(p) {
  var id = String(p.id || ''); if (!/^DB\w{4,12}$/.test(id)) throw new Error('Mã đơn sai.');
  return khoa_(function () {
    var sh = dbTab_(), n = sh.getLastRow(); if (n < 2) throw new Error('Không thấy đơn.');
    var ids = sh.getRange(2, 1, n - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) { var vcX = sqJ_(String(sh.getRange(i + 2, 29).getValue() || ''), null), ttX = String(sh.getRange(i + 2, 15).getValue()); if (vcX && ttX !== 'Hủy' && ttX !== 'Không tới') vcTra_(vcX.ma, id); sh.deleteRow(i + 2); return { xoa: id }; }
    throw new Error('Không thấy đơn.');
  });
}

/* ===================== VOUCHER (anh Đạt tạo trong Điều hành, khách nhập khi đặt) ===================== */
var SQ_VC = 'SQ_Voucher', H_SQ_VC = ['Mã', 'Loại', 'Kiểu', 'Giá trị', 'Ghi chú', 'Từ ngày', 'Hạn', 'Lượt tối đa', 'Đã dùng', 'Trạng thái', 'Tạo lúc', 'Người tạo', 'Đơn dùng (JSON)', 'Đợt'];
var VC_CHU2 = 'ABCDEFGHJKMNPRSTWXYZ';
function vcLuc_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); }
function vcTab_() { return sqTab_(SQ_VC, H_SQ_VC, function (sh) { sh.getRange('A:C').setNumberFormat('@'); sh.getRange('E:G').setNumberFormat('@'); sh.getRange('J:N').setNumberFormat('@'); }); }
function vcDong_(r, row) {
  return { row: row, ma: String(r[0] || ''), loai: String(r[1] || 'rieng'), kieu: String(r[2] || 'tien'), gt: so_(r[3]), ghiChu: String(r[4] || ''), tu: chuanNgay_(r[5]), han: chuanNgay_(r[6]),
    luot: so_(r[7]), dung: so_(r[8]), huy: String(r[9] || '') === 'Hủy', tao: String(r[10] || ''), nguoi: String(r[11] || ''), don: sqJ_(String(r[12] || ''), []), dot: String(r[13] || '') };
}
function vcTT_(v, hn) { if (v.huy) return 'huy'; if (v.luot > 0 && v.dung >= v.luot) return 'dung'; if (v.han && v.han < hn) return 'het'; if (v.tu && v.tu > hn) return 'chua'; return 'cho'; }
function vcTatCa_() { var sh = vcTab_(), n = sh.getLastRow(); if (n < 2) return { sh: sh, ds: [] }; return { sh: sh, ds: sh.getRange(2, 1, n - 1, H_SQ_VC.length).getValues().map(function (r, i) { return vcDong_(r, i + 2); }).filter(function (v) { return v.ma; }) }; }
function vcMaChuan_(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }
function vcGiam_(v, tam) { tam = Math.max(0, so_(tam)); if (v.kieu === 'pt') return Math.round(tam * v.gt / 100); return tam > 0 ? Math.min(v.gt, tam) : v.gt; }
function vcMoTa_(v) { return v.kieu === 'pt' ? 'giảm ' + v.gt + '%' : 'giảm ' + String(v.gt).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ'; }
function vcTao_(nguoi, p) {
  var kieu = p.kieu === 'pt' ? 'pt' : 'tien', gt = Math.round(so_(p.gt));
  if (kieu === 'pt' && !(gt >= 1 && gt <= 100)) throw new Error('Giảm % từ 1 tới 100.');
  if (kieu === 'tien' && !(gt >= 1000 && gt <= 10000000)) throw new Error('Số tiền giảm chưa đúng.');
  var hn = homNay_(), tu = /^\d{4}-\d{2}-\d{2}$/.test(String(p.tu || '')) ? String(p.tu) : hn, han;
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(p.den || ''))) han = String(p.den); else han = congNgay_(tu, 30 * Math.max(1, Math.min(12, Math.round(so_(p.thang) || 1))));
  if (han < tu) throw new Error('Ngày hết hạn phải sau ngày bắt đầu.');
  var ghi = chu_(p.ghiChu, 80), loai = p.loai === 'ct' ? 'ct' : 'rieng', dot = Date.now().toString(36).toUpperCase();
  return khoa_(function () {
    var t = vcTatCa_(), co = {}; t.ds.forEach(function (v) { co[v.ma] = 1; });
    var rows = [], mas = [];
    if (loai === 'ct') {
      var ma = vcMaChuan_(p.ma); if (ma.length < 4) throw new Error('Mã chương trình ít nhất 4 chữ/số (ví dụ MANGVE10).');
      if (co[ma]) throw new Error('Mã ' + ma + ' đã có rồi, chọn mã khác.');
      mas.push(ma); rows.push([ma, 'ct', kieu, gt, ghi, tu, han, Math.max(0, Math.round(so_(p.luot))), 0, '', vcLuc_(), chu_(nguoi, 40), '[]', dot]);
    } else {
      var sl = Math.max(1, Math.min(50, Math.round(so_(p.sl) || 1)));
      for (var i = 0; i < sl; i++) {
        var m = '', thu = 0; do { m = ''; for (var j = 0; j < 4; j++) m += VC_CHU2.charAt(Math.floor(Math.random() * VC_CHU2.length)); thu++; } while (co[m] && thu < 200);
        co[m] = 1; mas.push(m); rows.push([m, 'rieng', kieu, gt, ghi, tu, han, 1, 0, '', vcLuc_(), chu_(nguoi, 40), '[]', dot]);
      }
    }
    t.sh.getRange(t.sh.getLastRow() + 1, 1, rows.length, H_SQ_VC.length).setValues(rows);
    return { ma: mas, kieu: kieu, gt: gt, ghiChu: ghi, tu: tu, han: han, loai: loai };
  });
}
function vcDs_() {
  var hn = homNay_();
  var ds = vcTatCa_().ds.map(function (v) { v.tt = vcTT_(v, hn); delete v.row; return v; });
  ds.sort(function (a, b) { return a.tao < b.tao ? 1 : -1; });
  return { ds: ds.slice(0, 800), homNay: hn };
}
function vcHuy_(p) {
  var ma = vcMaChuan_(p.ma);
  return khoa_(function () {
    var t = vcTatCa_(), v = t.ds.filter(function (x) { return x.ma === ma; })[0]; if (!v) throw new Error('Không thấy mã.');
    if (v.dung > 0 && v.loai === 'rieng') throw new Error('Mã này khách đã dùng, không hủy được.');
    t.sh.getRange(v.row, 10).setValue(p.mo ? '' : 'Hủy'); return { ma: ma, huy: !p.mo };
  });
}
// khách kiểm tra mã trước khi đặt (chưa trừ lượt)
function vcKiemTra_(v, hn) {
  if (!v) throw new Error('Mã voucher không đúng.');
  var tt = vcTT_(v, hn);
  if (tt === 'huy') throw new Error('Mã voucher này đã bị hủy.');
  if (tt === 'dung') throw new Error(v.loai === 'ct' ? 'Mã này đã hết lượt dùng.' : 'Mã voucher này đã được dùng rồi.');
  if (tt === 'het') throw new Error('Mã voucher đã hết hạn (' + v.han.slice(8) + '/' + v.han.slice(5, 7) + ').');
  if (tt === 'chua') throw new Error('Mã voucher dùng được từ ngày ' + v.tu.slice(8) + '/' + v.tu.slice(5, 7) + '.');
}
function khVc_(p) {
  var cache = CacheService.getScriptCache(), k = 'DBV_ALL', n = +(cache.get(k) || 0);
  if (n >= 300) throw new Error('Đang bận, bạn thử lại sau ít phút nha.');
  cache.put(k, String(n + 1), 3600);
  var ma = vcMaChuan_(p.ma), v = vcTatCa_().ds.filter(function (x) { return x.ma === ma; })[0];
  vcKiemTra_(v, homNay_());
  return { ma: v.ma, kieu: v.kieu, gt: v.gt, han: v.han, ghiChu: v.ghiChu, moTa: vcMoTa_(v), giam: vcGiam_(v, p.tam) };
}
// dùng mã khi khách gửi đơn (gọi bên trong khoa_)
function vcDung_(maIn, tam, don) {
  var ma = vcMaChuan_(maIn), t = vcTatCa_(), v = t.ds.filter(function (x) { return x.ma === ma; })[0];
  vcKiemTra_(v, homNay_());
  var ds = v.don.concat([{ id: don.id, ten: don.ten, loai: don.loai, luc: vcLuc_() }]).slice(-200);
  t.sh.getRange(v.row, 9).setValue(v.dung + 1); t.sh.getRange(v.row, 13).setValue(JSON.stringify(ds));
  return { ma: v.ma, kieu: v.kieu, gt: v.gt, giam: vcGiam_(v, tam), ghiChu: v.ghiChu, moTa: vcMoTa_(v) };
}
// trả lại lượt khi đơn bị hủy / không tới / xóa (gọi bên trong khoa_)
function vcTra_(maIn, id) {
  var ma = vcMaChuan_(maIn); if (!ma) return;
  var t = vcTatCa_(), v = t.ds.filter(function (x) { return x.ma === ma; })[0]; if (!v) return;
  var ds = v.don.filter(function (d) { return d.id !== id; }); if (ds.length === v.don.length) return;
  t.sh.getRange(v.row, 9).setValue(Math.max(0, v.dung - 1)); t.sh.getRange(v.row, 13).setValue(JSON.stringify(ds));
}
