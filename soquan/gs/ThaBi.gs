/**
 * THẢ BI TRÚNG QUÀ (24/12/2026) – đếm lượt thả theo màu, quà còn trong hũ, tiền quà.
 * Máy nhân viên lưu lượt bấm ngay trên máy rồi gửi gom; mỗi lượt có mã riêng nên gửi lại không bị đếm hai lần.
 * Tab SQ_ThaBi: mỗi ngày 1 dòng (giữ giá vốn của ngày đó). Tab SQ_ThaBiNK: nhật ký từng lượt.
 * Route trong SoQuan.gs: nv_bi_xem, nv_bi_ghi, nv_bi_dt (quản lý), chu_bi_xem, chu_bi_gia.
 */
var BI_NGAY = 'SQ_ThaBi', H_BI_NGAY = ['Ngày', 'Đỏ', 'Vàng', 'Xanh', 'Trắng', 'Nhập Vàng', 'Nhập Xanh', 'Nhập Trắng', 'Giá Vàng', 'Giá Xanh', 'Giá Trắng'];
var BI_NK = 'SQ_ThaBiNK', H_BI_NK = ['ID', 'Ngày', 'Giờ', 'Màu', 'Loại', 'Số lượng', 'Người', 'Ghi lúc'];
var BI_MAU = ['do', 'vang', 'xanh', 'trang'], BI_QUA = ['vang', 'xanh', 'trang'], BI_GIA0 = { vang: 0, xanh: 0, trang: 0 };
// giá vốn anh Đạt nhập trong Điều hành → Thả bi, không ghi ở đây vì mã nằm trên GitHub công khai
var BI_DOC = 4000; // số dòng nhật ký gần nhất đọc lại để dò trùng

function biSo_(v) { v = Number(v); return isFinite(v) ? v : 0; }
function biTabNgay_() { return sqTab_(BI_NGAY, H_BI_NGAY, function (sh) { sh.getRange('A:A').setNumberFormat('@'); }); }
function biTabNK_() { return sqTab_(BI_NK, H_BI_NK, function (sh) { sh.getRange('A:E').setNumberFormat('@'); sh.getRange('G:H').setNumberFormat('@'); }); }
function biGia_() { var g = sqJ_(PropertiesService.getScriptProperties().getProperty('BI_GIA'), null) || {}, o = {}; BI_QUA.forEach(function (m) { o[m] = g[m] === undefined ? BI_GIA0[m] : biSo_(g[m]); }); return o; }
function biQL_(nv) { return /quản lý|chủ/i.test(nv.vai); }
function biNgayDs_() {
  var sh = biTabNgay_(), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, H_BI_NGAY.length).getValues().map(function (r, i) {
    return { row: i + 2, ngay: chuanNgay_(r[0]), dem: { do: biSo_(r[1]), vang: biSo_(r[2]), xanh: biSo_(r[3]), trang: biSo_(r[4]) }, nhap: { vang: biSo_(r[5]), xanh: biSo_(r[6]), trang: biSo_(r[7]) }, gia: { vang: biSo_(r[8]), xanh: biSo_(r[9]), trang: biSo_(r[10]) } };
  }).filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x.ngay); });
}
function biDongNgay_(x) { return [x.ngay, x.dem.do, x.dem.vang, x.dem.xanh, x.dem.trang, x.nhap.vang, x.nhap.xanh, x.nhap.trang, x.gia.vang, x.gia.xanh, x.gia.trang]; }
function biCon_(ds) { var c = { vang: 0, xanh: 0, trang: 0 }; ds.forEach(function (x) { BI_QUA.forEach(function (m) { c[m] += x.nhap[m] - x.dem[m]; }); }); return c; }
function biTT_(ds) {
  var hn = homNay_(), h = ds.filter(function (x) { return x.ngay === hn; })[0];
  var o = { ngay: hn, dem: h ? h.dem : { do: 0, vang: 0, xanh: 0, trang: 0 }, con: biCon_(ds) };
  sqCachePut_('bi_tt', o, 3600);
  return o;
}
function biXem_() {
  var c = sqCacheGet_('bi_tt');
  if (!c || c.ngay !== homNay_()) c = khoa_(function () { return biTT_(biNgayDs_()); });
  return { ngay: c.ngay, dem: c.dem, con: c.con };
}
// p.ds = [{id, ngay, gio, mau, loai:'tha'|'tru'|'cham'|'dem', sl}] – 'dem' = số thật đếm được trong hũ
function biGhi_(nv, p) {
  var ql = biQL_(nv), hn = homNay_(), tu = congNgay_(hn, -7), ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 300);
  ds = ds.map(function (e) {
    e = e || {}; var ngay = String(e.ngay || ''), sl = Math.round(biSo_(e.sl));
    return { id: String(e.id || '').slice(0, 40), ngay: /^\d{4}-\d{2}-\d{2}$/.test(ngay) && ngay >= tu && ngay <= hn ? ngay : hn, gio: /^\d{2}:\d{2}$/.test(e.gio) ? e.gio : '', mau: String(e.mau), loai: String(e.loai), sl: sl };
  }).filter(function (e) {
    if (!/^[\w-]{6,40}$/.test(e.id) || BI_MAU.indexOf(e.mau) < 0) return false;
    if (e.loai === 'tha' || e.loai === 'tru') { e.sl = e.loai === 'tha' ? 1 : -1; return true; }
    return ql && e.mau !== 'do' && (e.loai === 'cham' ? e.sl > 0 && e.sl <= 1000 : e.loai === 'dem' && e.sl >= 0 && e.sl <= 1000);
  });
  if (!ds.length) return biXem_();
  return khoa_(function () {
    var nk = biTabNK_(), cuoi = nk.getLastRow(), dau = Math.max(2, cuoi - BI_DOC + 1);
    var cu = cuoi >= 2 ? nk.getRange(dau, 1, cuoi - dau + 1, 6).getValues() : [], co = {};
    cu.forEach(function (r) { co[String(r[0])] = 1; });
    var ngs = biNgayDs_(), byN = {}, con = biCon_(ngs), luc = bayGio_(), them = [];
    ngs.forEach(function (x) { byN[x.ngay] = x; });
    ds.forEach(function (e) {
      if (co[e.id]) return; co[e.id] = 1;
      var sl = e.sl;
      if (e.loai === 'dem') sl = e.sl - con[e.mau];
      if (e.mau !== 'do') con[e.mau] += (e.loai === 'tha' || e.loai === 'tru') ? -sl : sl;
      them.push([e.id, e.ngay, e.gio, e.mau, e.loai, sl, nv.ten, luc]);
    });
    if (cuoi + them.length > nk.getMaxRows()) nk.insertRowsAfter(nk.getMaxRows(), 1000);
    if (them.length) nk.getRange(cuoi + 1, 1, them.length, H_BI_NK.length).setValues(them);
    // cộng lại cả ngày từ nhật ký (lần trước lỡ đứt giữa chừng thì lần này tự đúng lại)
    var het = cu.concat(them), gia = biGia_(), dung = {}, moc = dau > 2 && cu.length ? chuanNgay_(cu[0][1]) : '';
    ds.forEach(function (e) { dung[e.ngay] = 1; });
    var sh = biTabNgay_();
    Object.keys(dung).sort().forEach(function (ng) {
      var x = byN[ng], du = !moc || moc < ng;
      if (!x) { x = byN[ng] = { ngay: ng, gia: gia, row: 0 }; ngs.push(x); }
      if (du || !x.dem) { x.dem = { do: 0, vang: 0, xanh: 0, trang: 0 }; x.nhap = { vang: 0, xanh: 0, trang: 0 }; }
      (du ? het : them).forEach(function (r) {
        if (chuanNgay_(r[1]) !== ng) return;
        if (r[4] === 'tha' || r[4] === 'tru') x.dem[r[3]] += biSo_(r[5]); else x.nhap[r[3]] += Number(r[5]) || 0;
      });
      if (!x.row) { x.row = sh.getLastRow() + 1; if (x.row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 400); }
      sh.getRange(x.row, 1, 1, H_BI_NGAY.length).setValues([biDongNgay_(x)]);
    });
    return biTT_(ngs);
  });
}
// doanh thu từng ngày (file Sapo "Phương thức thanh toán") – chỉ đọc đúng các dòng cần
function biDoanhThu_(tu, den) {
  var ix = sqSapoIdx_().filter(function (x) { return x.loai === 'tt' && x.ngay >= tu && x.ngay <= den; }), o = {};
  if (!ix.length) return o;
  var rs = ix.map(function (x) { return x.row; }), a = Math.min.apply(null, rs), b = Math.max.apply(null, rs);
  var v = sqTabSapo_().getRange(a, 3, b - a + 1, 1).getValues();
  ix.forEach(function (x) { var d = sqJ_(v[x.row - a][0], null); if (d) o[x.ngay] = biSo_(d.tong); });
  return o;
}
function biDT_(nv) { if (!biQL_(nv)) throw new Error('Phần này chỉ quản lý xem được.'); var hn = homNay_(), d = biDoanhThu_(hn, hn)[hn]; return { ngay: hn, dt: d === undefined ? null : d }; }
/* ---- anh Đạt ---- */
function biChu_(p) {
  var hn = homNay_(), th = /^\d{4}-\d{2}$/.test(p.thang) ? p.thang : hn.slice(0, 7), ds = biNgayDs_(), nk = biTabNK_(), n = nk.getLastRow(), dau = Math.max(2, n - BI_DOC + 1), cham = [];
  if (n >= 2) nk.getRange(dau, 1, n - dau + 1, 7).getValues().forEach(function (r) { var ng = chuanNgay_(r[1]); if ((r[4] === 'cham' || r[4] === 'dem') && ng.slice(0, 7) === th) cham.push({ ngay: ng, gio: String(r[2]), mau: r[3], loai: r[4], sl: Number(r[5]) || 0, nguoi: String(r[6]) }); });
  return { homNay: hn, thang: th, gia: biGia_(), con: biCon_(ds), dt: biDoanhThu_(th + '-01', th + '-31'), cham: cham.reverse().slice(0, 30),
    ds: ds.filter(function (x) { return x.ngay.slice(0, 7) === th; }).map(function (x) { return { ngay: x.ngay, dem: x.dem, nhap: x.nhap, gia: x.gia }; }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; }) };
}
// đổi giá: tính từ hôm nay, các ngày trước giữ giá cũ
function biGiaLuu_(p) {
  var g = {}; BI_QUA.forEach(function (m) { var v = Math.round(biSo_((p.gia || {})[m])); if (!(v >= 0 && v <= 10000000)) throw new Error('Giá chưa đúng.'); g[m] = v; });
  return khoa_(function () {
    PropertiesService.getScriptProperties().setProperty('BI_GIA', JSON.stringify(g));
    var hn = homNay_(), x = biNgayDs_().filter(function (y) { return y.ngay === hn; })[0];
    if (x) biTabNgay_().getRange(x.row, 9, 1, 3).setValues([[g.vang, g.xanh, g.trang]]);
    return { gia: g };
  });
}
