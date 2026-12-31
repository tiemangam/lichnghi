/**
 * KHO NHÀ GẶM (23/12/2026) – thay dần phần kho của Sapo.
 *  · Nhập: bấm lưu hóa đơn / hóa đơn quen là tự nhập kho (bảng ghép tên hóa đơn → món trong kho); bếp nhập đồ tự làm.
 *  · Xuất: bạn nào cũng xuất được, ghi tên theo mã PIN. · Đặt hàng theo mối. · Kiểm kê, anh duyệt mới thành số tồn.
 *  · Điều hành: sổ nhập – xuất, soát đơn đặt, tiền còn trong kho, công thức món, so với Sapo.
 * Số còn = số cuối ngày trên file kho Sapo mới nhất + sổ nhập – xuất của các ngày sau đó.
 * Định lượng món là BẢO MẬT: chỉ nằm trong tab SQ_DinhLuong, không ghi trong mã nguồn, không trả về cho nhân viên.
 * Nối vào SoQuan.gs bằng 2 dòng trong sqXuLy_: KM_API[api] và kmSau_(api, p, r).
 */
var KM_SO = 'SQ_KhoSo', H_KM_SO = ['ID', 'Ngày', 'Giờ', 'Loại', 'Bộ phận', 'Món', 'Số lượng', 'Đơn vị', 'Người', 'Nguồn', 'Ghi chú', 'Tạo lúc', 'Đã bỏ (ai, lúc nào)'];
var KM_GHEP = 'SQ_KhoGhep', H_KM_GHEP = ['Khóa', 'Tên trên hóa đơn', 'Đơn vị hóa đơn', 'Món trong kho', '1 đv hóa đơn = ? đv kho', 'x = không vào kho, b = đồ tươi bếp nhập', 'Người', 'Lúc'];
var KM_DON = 'SQ_KhoDon', H_KM_DON = ['ID', 'Ngày', 'Giờ', 'Mối', 'Bộ phận', 'Người', 'Món (JSON)', 'Trạng thái', 'Hàng về lúc', 'Hóa đơn', 'Tạo lúc'];
var KM_KIEM = 'SQ_KhoKiem', H_KM_KIEM = ['ID', 'Ngày', 'Giờ', 'Người', 'Món (JSON)', 'Trạng thái', 'Xử lý lúc', 'Ghi chú'];
var KM_MON = 'SQ_KhoMonThem', H_KM_MON = ['Món', 'Giá tay (1 đv kho)', '1 ký = ? đv kho', 'Sửa lúc'];
var KM_BP = { bep: 'Bếp', pv: 'Phục vụ', tn: 'Thu ngân' };
var KM_LYDO = ['Quên nhập', 'Quên xuất', 'Hư chưa ghi', 'Đếm sai', 'Không rõ'];
var KM_NHOM_PV = ['nuoc', 'trang', 'bb'];

function kmK_(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim(); }
function kmR_(v) { return Math.round(v * 1000) / 1000; }
function kmTab_(ten, head) { return sqTab_(ten, head, function (sh) { sh.getRange(1, 1, sh.getMaxRows(), head.length).setNumberFormat('@'); }); }
function kmDoc_(ten, head) { var sh = kmTab_(ten, head), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, head.length).getValues(); }
function kmSo1_(v) { if (v === '' || v === null || v === undefined) return ''; var x = Number(String(v).replace(',', '.')); return isFinite(x) ? x : ''; }
function kmGio_() { return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'HH:mm'); }
function kmProp_(k, md) { var v = PropertiesService.getScriptProperties().getProperty(k); return v ? sqJ_(v, md) : md; }
function kmPropGhi_(k, v) { PropertiesService.getScriptProperties().setProperty(k, JSON.stringify(v)); }
function kmNgay_(p) { var d = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) ? String(p.ngay) : homNay_(); if (d > homNay_() || d < congNgay_(homNay_(), -7)) throw new Error('Chỉ ghi được trong 7 ngày gần đây.'); return d; }

/* ---------- lịch sử kho 42 ngày gần nhất (file Sapo từng ngày) ---------- */
var _KM_LS = null, _KM_DT = null, _KM_MUA = null;
function kmLichSu_() { return _KM_LS || (_KM_LS = kmLichSuDoc_()); }
function kmLichSuDoc_(goc) {   // goc = true: số Sapo nguyên bản, chưa trộn sổ của app
  var meta = sqKhoMeta_().filter(function (x) { return x.loai === 'kho'; }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
  if (!meta.length) return null;
  var ngay = meta[meta.length - 1].ngay, tu = congNgay_(ngay, -41);
  meta = meta.filter(function (x) { return x.ngay >= tu; });
  var r0 = Math.min.apply(null, meta.map(function (x) { return x.row; })), r1 = Math.max.apply(null, meta.map(function (x) { return x.row; }));
  var cot = sqTabKho_().getRange(r0, 5, r1 - r0 + 1, 1).getValues(), mon = {};
  meta.forEach(function (x) {
    var mon0 = sqKhoMon_(sqJ_(String(cot[x.row - r0][0] || ''), [])); (goc ? mon0 : kmTron_(x, mon0)).forEach(function (a) {
      var k = kmK_(a[0]), o = mon[k] || (mon[k] = { t: a[0], dv: a[1], min: a[6], d: {} });
      o.t = a[0]; o.dv = a[1]; o.min = a[6]; o.cuoi = a[7]; o.moi = x.ngay;
      o.d[x.ngay] = { dung: kmR_(-(a[3] + a[5])), ban: kmR_(-a[3]), giam: kmR_(-a[5]), them: a[4], cuoi: a[7] };
    });
  });
  Object.keys(mon).forEach(function (k) { if (mon[k].moi !== ngay) delete mon[k]; });
  return { ngay: ngay, tu: tu, ngays: meta.map(function (x) { return x.ngay; }), mon: mon };
}
/* ---------- TRỘN sổ của app vào số Sapo (24/12/2026): các bạn chỉ ghi nhập – xuất trong app, khỏi ghi lại trên Sapo ----------
 * Mỗi ngày, mỗi món: lấy số lớn hơn giữa app và Sapo (ghi cả hai nơi cùng ngày thì không bị cộng 2 lần); phần chênh cộng dồn qua các ngày sau.
 * Kiểm kê đã duyệt: tồn cuối ngày đó = số đếm + nhập – xuất sau giờ đếm. */
var KM_BATDAU = '2026-12-24', _KM_BU = null;
function kmBu_() {
  if (_KM_BU) return _KM_BU;
  var so = kmSo_().filter(function (x) { return !x.bo && x.ngay >= KM_BATDAU; }); _KM_BU = {};
  if (!so.length) return _KM_BU;
  var A = {}, ngays = {}; so.forEach(function (x) { ngays[x.ngay] = 1; var d = A[x.k] || (A[x.k] = {}); (d[x.ngay] = d[x.ngay] || []).push(x); });
  var S = {}, mt = sqKhoMeta_().filter(function (x) { return x.loai === 'kho' && x.ngay >= KM_BATDAU; }), oo = sqKhoO_(mt); mt.forEach(function (x) { ngays[x.ngay] = 1; var m = S[x.ngay] = {}; sqKhoMon_(sqJ_(oo[x.row], [])).forEach(function (a) { m[kmK_(a[0])] = a; }); });
  var ds = Object.keys(ngays).sort();
  Object.keys(A).forEach(function (k) {
    var L = 0, R = null, gd = '', Rd = '', E = 0;
    ds.forEach(function (d) {
      var l = (A[k][d] || []).slice().sort(function (a, b) { return a.gio < b.gio ? -1 : a.gio > b.gio ? 1 : a.row - b.row; }), a = S[d] && S[d][k], N = 0, X = 0, dem = null;
      l.forEach(function (x) { if (x.loai === 'kiem') { dem = x.sl; gd = x.gio; } else if (x.loai === 'xuat') { X += x.sl; if (dem !== null) dem -= x.sl; } else { N += x.sl; if (dem !== null) dem += x.sl; } });
      if (!a) { if (S[d]) return; L = dem !== null && R !== null ? dem - R : L + N - X; return; }   // ngày chưa có file Sapo: giữ số của app
      var o = { truoc: kmR_(L), them: kmR_(Math.max(N, a[4])), giam: kmR_(-Math.max(X, -a[5])) };
      // hàng về hôm trước đã nằm sẵn trong số đầu ngày của Sapo mà app ghi nhập hôm nay (hoặc ghi hôm qua): chỉ tính một lần (31/12/2026)
      var du = o.them - a[4], J = R !== null && Rd === congNgay_(d, -1) ? a[2] - R : 0, t = 0;
      if (J > 0 && E > 0 && J >= E * 0.7 && J <= E * 1.3) { t = Math.min(J, E); L -= t; J = 0; o.truoc = kmR_(L); t = 0; }
      if (J > 0 && du > 0 && J >= du * 0.7 && J <= du * 1.3) { t = Math.min(J, du); o.truoc = kmR_(L - t); }
      L += (du - t) + (o.giam - a[5]); E = du - t; if (dem !== null) { L = dem + (gd < '10:30' ? a[3] : 0) - a[7]; E = 0; } R = a[7]; Rd = d;   // đếm trước giờ mở cửa thì món bán trong ngày vẫn trừ tiếp
      o.sau = kmR_(L); (_KM_BU[d] = _KM_BU[d] || {})[k] = o;
    });
  });
  return _KM_BU;
}
function kmTron_(x, ds) {
  if (x.loai !== 'kho' || x.ngay < KM_BATDAU) return ds;
  var b = kmBu_()[x.ngay]; if (!b) return ds;
  return ds.map(function (a) { var o = b[kmK_(a[0])]; return o ? [a[0], a[1], kmR_(a[2] + o.truoc), a[3], o.them, o.giam, a[6], kmR_(a[7] + o.sau)] : a; });
}
/* ---------- số gốc (nhớ tạm 30 phút, gửi số Sapo mới thì tính lại) ---------- */
var KM_DU = [['BỘT TỎI', 'BỊCH', 'gv', 3, 1, '2026-12-25']];   // [tên trên Sapo, đơn vị, nhóm, còn lại, tối thiểu, ngày xem số]
var KM_GOC_V = 120;   // đổi nhóm món trong code thì tăng số này: bỏ bản lưu tạm cũ ngay, khỏi chờ 30 phút
function kmGoc_() {
  var c = sqCacheGet_('km_goc'); if (c && c.v === KM_GOC_V) return c;
  var L = kmLichSu_(), nhomDs = sqKhoNhom_(), ids = sqKhoIds_(nhomDs);
  if (!L) return { trong: true, items: [], nhomDs: nhomDs };
  var cd = sqKhoCD_(), tu = {};
  try { sqKhoBep_({}).items.forEach(function (x) { if (!x.tuTru && x.bep != null && x.quy && x.links.some(function (l) { return l.bat; })) tu[kmK_(x.t)] = x.bep; }); } catch (e) { }
  var items = Object.keys(L.mon).map(function (k) {
    var o = L.mon[k], s = cd[sqKhoK_(o.t)] || {}, nG = 0, nB = 0, nT = 0, sG = 0;
    Object.keys(o.d).forEach(function (d) { var x = o.d[d]; if (x.giam > 0) { nG++; sG += x.giam; } if (x.ban > 0) nB++; if (x.them > 0) nT++; });
    return { k: k, t: o.t, dv: o.dv, nhom: sqKhoNhomCua_(o.t, s, ids), cuoi: o.cuoi, min: s.min !== '' && s.min !== undefined ? s.min : o.min, tu: k in tu ? tu[k] : null, nG: nG, nB: nB, nT: nT, tb: nG ? kmR_(sG / nG) : 0 };
  });
  KM_DU.forEach(function (a) {   // món Sapo không đưa vào báo cáo vì lâu không nhập – lấy
    var k = kmK_(a[0]), n = a[3]; if (L.mon[k]) return;
    kmSo_().filter(function (x) { return !x.bo && x.k === k && x.ngay >= a[5] && x.ngay <= L.ngay; }).forEach(function (x) { n = x.loai === 'kiem' ? x.sl : x.loai === 'xuat' ? n - x.sl : n + x.sl; });
    items.push({ k: k, t: a[0], dv: a[1], nhom: a[2], cuoi: kmR_(n), min: a[4], tu: null, nG: 1, nB: 0, nT: 0, tb: 0 });
  });
  var out = { v: KM_GOC_V, ngay: L.ngay, items: items, nhomDs: nhomDs };
  sqCachePut_('km_goc', out, 1800);
  return out;
}

/* ---------- sổ nhập – xuất ---------- */
var _KM_SO = null, _KM_SO2 = null;
// sổ + hàng mua (phiếu đi chợ, hóa đơn lưu bằng app bản cũ…) chưa có trong sổ: tự tính là nhập kho theo bảng ghép tên
function kmSo_() {
  if (_KM_SO2) return _KM_SO2;
  var that = kmSoThat_(), co = {}, m = {}; that.forEach(function (x) { co[x.id] = 1; });
  try { kmMua_().forEach(function (r) {
    if (r.ngay < KM_BATDAU || !r.kho || r.bep || kmTay_(kmK_(r.kho), r.ngay) || !(r.sl > 0) || co['N-' + r.id]) return;
    var k = kmK_(r.kho), o = m[r.id + '|' + k] || (m[r.id + '|' + k] = { row: 1e6, id: 'N-' + r.id, ngay: r.ngay, gio: '08:00', loai: 'nhap', bp: '', t: r.kho, k: k, sl: 0, dv: '', nguoi: r.dc ? 'Đi chợ' : 'Thu ngân', nguon: r.id, ghi: r.moi, tao: '', bo: '' }); o.sl += r.sl * r.hs; });
    var g = kmGoc0_(); Object.keys(m).forEach(function (z) { var o = m[z], x = g[o.k]; if (!x) { delete m[z]; return; } o.dv = x.dv; o.sl = kmK_(x.dv) === 'con' ? Math.max(1, Math.round(o.sl)) : kmR_(o.sl); }); } catch (e) { m = {}; }
  return _KM_SO2 = kmHdGop_(that.concat(Object.keys(m).map(function (z) { return m[z]; })));
}
/* Món vào kho bằng 1 trong 2 cửa (KM_HD: bánh đa, sữa chua): phục vụ bấm nhập HOẶC thu ngân lưu hóa đơn (31/12/2026).
 * Có cả hai thì chỉ tính một lần: số nhập tay ghép với hóa đơn cùng ngày tới 2 ngày sau, số bên hóa đơn tính là 0. Không sửa gì trong bảng, xóa một bên thì bên kia tự tính lại.
 * Hóa đơn có trước, đã đếm kho rồi mới bấm nhập: số đếm đã gồm hàng đó, nên bỏ số bấm nhập. */
var KM_HD_TAY = '2026-12-31', _KM_HDL = [];
function kmHdGop_(ds) {
  var G = {}; _KM_HDL = [];
  ds.forEach(function (x, i) { if (x.bo || (x.loai !== 'lam' && x.loai !== 'nhap') || x.ngay < KM_HD_TAY || !KM_HD[kmGoi_(x.k)]) return; var g = G[x.k] || (G[x.k] = { lam: {}, nhap: {} }), o = g[x.loai]; (o[x.ngay] = o[x.ngay] || []).push(i); });
  if (!Object.keys(G).length) return ds;
  ds = ds.slice(); var tong = function (a) { return kmR_(a.reduce(function (s, i) { return s + ds[i].sl; }, 0)); }, bo = function (a, ghi) { a.forEach(function (i) { var c = {}; Object.keys(ds[i]).forEach(function (q) { c[q] = ds[i][q]; }); c.sl = 0; c.ghi = ghi; ds[i] = c; }); };
  Object.keys(G).forEach(function (k) {
    var T = G[k].lam, H = G[k].nhap, xT = {}, xH = {};
    [0, 1, 2].forEach(function (n) { Object.keys(T).sort().forEach(function (d) {
      var h = congNgay_(d, n); if (xT[d] || xH[h] || !H[h]) return; xT[d] = xH[h] = 1;
      var a = tong(T[d]), b = tong(H[h]), dv = String(ds[T[d][0]].dv).toLowerCase(), luc = function (ii) { return ii.map(function (i) { return ds[i].ngay + ds[i].gio; }).sort()[0]; }, lt = luc(T[d]), lh = luc(H[h]);
      _KM_HDL.push({ k: k, t: ds[T[d][0]].t, dv: dv, tay: a, hd: b, ngay: d, ngayHd: h, ai: ds[T[d][0]].nguoi, id: H[h].map(function (i) { return ds[i].id; }) });
      if (lh < lt && ds.some(function (x) { return !x.bo && x.k === k && x.loai === 'kiem' && x.ngay + x.gio >= lh && x.ngay + x.gio <= lt; })) bo(T[d], 'Đã vào kho theo hóa đơn, đã đếm kho sau đó');
      else bo(H[h], 'Hóa đơn ' + String(b).replace('.', ',') + ' ' + dv + ', đã nhập tay trước nên chỉ ghi tiền');
    }); });
  });
  return ds;
}
function kmHdNhin_() {   // hóa đơn và số nhập tay đang tính vào kho, hôm qua tới nay: cho màn nhập và khung hóa đơn
  var o = { hd: {}, tay: {} }, tu = congNgay_(homNay_(), -2), gh = {}; kmSo_(); _KM_HDL.forEach(function (x) { gh[x.k + x.ngay] = 1; });
  kmSo_().forEach(function (x) { var k = kmGoi_(x.k), z = x.loai === 'nhap' ? o.hd : x.loai === 'lam' && !gh[x.k + x.ngay] ? o.tay : null; if (!z || x.bo || !(x.sl > 0) || !KM_HD[k] || x.ngay < tu || x.ngay < KM_HD_TAY) return; var a = z[k] = z[k] || [], y = a.filter(function (q) { return q[0] === x.ngay; })[0]; if (y) y[1] = kmR_(y[1] + x.sl); else a.push([x.ngay, x.sl]); });
  return o;
}
function kmHdLech_() { kmSo_(); var tu = congNgay_(homNay_(), -3); return _KM_HDL.filter(function (x) { return x.ngayHd >= tu && x.tay !== x.hd; }); }
// tên + đơn vị món kho (từ file kho mới nhất)
function kmGoc0_() { var c = sqCacheGet_('km_dv'); if (c) return c; var x = sqKhoMeta_().filter(function (y) { return y.loai === 'kho'; }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; })[0], o = {}; if (x) sqKhoMon_(sqJ_(String(sqTabKho_().getRange(x.row, 5).getValue() || ''), [])).forEach(function (a) { o[kmK_(a[0])] = { t: a[0], dv: a[1] }; }); KM_DU.forEach(function (a) { if (!o[kmK_(a[0])]) o[kmK_(a[0])] = { t: a[0], dv: a[1] }; }); sqCachePut_('km_dv', o, 21600); return o; }
function kmSoThat_() {
  if (_KM_SO) return _KM_SO;
  return _KM_SO = kmDoc_(KM_SO, H_KM_SO).map(function (r, i) {
    return { row: i + 2, id: String(r[0]), ngay: chuanNgay_(r[1]), gio: String(r[2]), loai: String(r[3]), bp: String(r[4]), t: String(r[5]), k: kmK_(r[5]), sl: kmSo1_(r[6]) || 0, dv: String(r[7]), nguoi: String(r[8]), nguon: String(r[9]), ghi: String(r[10]), tao: String(r[11]), bo: String(r[12] || '') };
  }).filter(function (x) { return x.id && x.t; });
}
// ghi 1 phiếu (gọi trong khoa_). Trùng ID = sửa phiếu: dòng cũ đánh dấu "đã bỏ", giữ lại để xem lịch sử
function kmGhi_(o) {
  _KM_SO = null; _KM_SO2 = null;
  var sh = kmTab_(KM_SO, H_KM_SO), cu = kmSoThat_().filter(function (x) { return x.id === o.id && !x.bo; }), luc = bayGio_(), gio = cu.length ? cu[0].gio : kmGio_();
  if (cu.length && !o.ep && cu[0].nguoi !== o.nguoi) throw new Error('Phiếu này của ' + cu[0].nguoi + ', em không sửa được.');
  cu.forEach(function (x) { sh.getRange(x.row, 13).setValue(o.nguoi + ' · ' + luc); });
  var rows = o.ds.map(function (d) { return [o.id, o.ngay, gio, o.loai, o.bp || '', d.t, String(d.sl), d.dv, o.nguoi, o.nguon || '', d.ghi || o.ghi || '', luc, '']; });
  if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, H_KM_SO.length).setValues(rows);
  _KM_SO = null; _KM_SO2 = null; _KM_MUA = null; _KM_BU = null; _KM_LS = null;
  if (o.ngay < homNay_()) { try { CacheService.getScriptCache().remove('km_goc'); } catch (e) { } }   // ghi bù ngày trước → tính lại số gốc
  return { sua: cu.length > 0, gio: gio };
}
function kmTon_(g) {
  g = g || kmGoc_(); var m = {};
  g.items.forEach(function (x) { m[x.k] = { ton: x.cuoi, tu: x.tu }; });
  if (g.trong) return m;
  kmSo_().filter(function (x) { return !x.bo && x.ngay > g.ngay && m[x.k]; }).sort(function (a, b) { return (a.ngay + a.gio) < (b.ngay + b.gio) ? -1 : (a.ngay + a.gio) > (b.ngay + b.gio) ? 1 : a.row - b.row; }).forEach(function (x) {
    var o = m[x.k];
    if (x.loai === 'nhap' || x.loai === 'lam') o.ton += x.sl;
    else if (x.loai === 'xuat') { o.ton -= x.sl; if (o.tu !== null && x.bp === 'bep') o.tu += x.sl; }
    else if (x.loai === 'kiem') o.ton = x.sl;
  });
  Object.keys(m).forEach(function (k) { m[k].ton = kmR_(m[k].ton); if (m[k].tu !== null) m[k].tu = kmR_(m[k].tu); });
  return m;
}
function kmTen_(g, ten) { var k = kmK_(ten), x = g.items.filter(function (y) { return y.k === k; })[0]; if (!x) throw new Error('Kho không có món "' + chu_(ten, 60) + '".'); return x; }

/* ---------- ghép tên trên hóa đơn → món trong kho ---------- */
function kmDv_(dv) { var d = kmK_(dv).replace(/\./g, ''); if (/^(kg|ky|ki|kilo)$/.test(d)) return 'kg'; if (/^(trai|qua)$/.test(d)) return 'qua'; if (/^(vi|vy)$/.test(d)) return 'vi'; return d; }
function kmGK_(ten, dv) { return kmK_(ten) + '|' + kmDv_(dv); }
function kmGhep_() { var m = {}; kmDoc_(KM_GHEP, H_KM_GHEP).forEach(function (r, i) { if (r[0]) m[String(r[0])] = { row: i + 2, ten: String(r[1]), dv: String(r[2]), kho: String(r[3]), hs: kmSo1_(r[4]) || 1, bo: String(r[5]) === 'x', bep: String(r[5]) === 'b' && !KM_HD[kmGoi_(kmK_(r[3]))] }; }); return m; }
function kmGhepLuu_(ds, nguoi) {
  var sh = kmTab_(KM_GHEP, H_KM_GHEP), co = kmGhep_(), luc = bayGio_(), them = [];
  (Array.isArray(ds) ? ds : []).slice(0, 500).forEach(function (d) {
    var ten = chu_(d.ten, 80), dv = chu_(d.dv, 15); if (!ten) return;
    var bo = !!d.bo, hs = kmSo1_(d.hs); if (!bo && (!d.kho || !(hs > 0))) return;
    var k = kmGK_(ten, dv), r = [k, ten, dv, bo ? '' : chu_(d.kho, 70), bo ? '' : String(hs), bo ? 'x' : d.bep ? 'b' : '', nguoi, luc];
    if (co[k] && co[k].row) sh.getRange(co[k].row, 1, 1, r.length).setValues([r]);
    else if (!co[k]) { them.push(r); co[k] = { them: true }; }
  });
  if (them.length) sh.getRange(sh.getLastRow() + 1, 1, them.length, H_KM_GHEP.length).setValues(them);
  return them.length;
}

/* ---------- nhân viên: dữ liệu mở màn ---------- */
function kmMonThem_() { var m = {}; kmDoc_(KM_MON, H_KM_MON).forEach(function (r, i) { if (r[0]) m[kmK_(r[0])] = { row: i + 2, t: String(r[0]), gia: kmSo1_(r[1]), ky: kmSo1_(r[2]) }; }); return m; }
function kmKy_(x, them) { var s = them[x.k]; if (s && s.ky > 0) return s.ky; return /^(rut|chan) /.test(x.k) && kmK_(x.dv) === 'phan' ? 4 : ''; }   // rút, chân: 1 phần = 0,25 ký
function kmQuyenKiem_(nv) { return (nv.chucNang || []).indexOf('kiemke') >= 0 || khongDau_(nv.vai) === 'quan ly'; }
function kmDau_(nv) {
  var g = kmGoc_(), ton = kmTon_(g), them = kmMonThem_(), gh = kmGhep_();
  return { ngayGoc: g.ngay || '', homNay: homNay_(), ten: nv.ten, vai: nv.vai, kiem: kkCan_(nv) || kkQuyen_(nv).length > 0, kkCho: cgVai_(nv) === 'ql' ? kkSoCho_() : 0, nhomDs: g.nhomDs, lyDo: KM_LYDO,
    items: g.items.map(function (x) { var o = ton[x.k]; return { k: x.k, t: x.t, dv: x.dv, nhom: x.nhom, ton: o.ton, tu: o.tu, tt: o.ton <= 0 ? 'het' : o.ton <= x.min ? 'sap' : '', ky: kmKy_(x, them), nG: x.nG, nB: x.nB, nT: x.nT }; }),
    ghep: Object.keys(gh).map(function (k) { var x = gh[k]; return x.bo ? [k] : x.bep || kmTay_(kmK_(x.kho)) ? [k, x.kho, x.hs, 1] : [k, x.kho, x.hs]; }), nt: kmNt_(), tay: Object.keys(kmTayDs_()).filter(function (k) { return kmTay_(k); }), cgXin: cgSoXin_(), xep: kmProp_('KM_XEP', {}), hai: kmHdNhin_() };
}
function kmDong_(g, ds) {
  return (Array.isArray(ds) ? ds : []).slice(0, 120).map(function (d) { var sl = kmSo1_(d.sl); if (!(sl > 0)) return null; if (sl > 100000) throw new Error('Số lượng lớn quá, xem lại món ' + chu_(d.t, 60)); var x = kmTen_(g, d.t); return { t: x.t, k: x.k, sl: kmR_(sl), dv: x.dv, ghi: chu_(d.ghi, 80) }; }).filter(String).filter(Boolean);
}
function kmPhieuLuu_(nv, p, loai) {
  var id = sqKiemId_(p.id), ngay = kmNgay_(p), g = kmGoc_(), ds = kmDong_(g, p.ds), bp = KM_BP[p.bp] ? p.bp : 'bep';
  if (!ds.length) throw new Error('Chưa có món nào.');
  ds.forEach(function (d) { if (cgK_(d.k)) throw new Error('Chân gà ghi trong Tủ chân gà nhé. Tải lại app để thấy.'); if (loai === 'lam' && !kmTay_(d.k) && !KM_HD[kmGoi_(d.k)]) throw new Error(d.t + ' tự vào kho theo hóa đơn của kế toán, đừng nhập thêm.'); });
  return khoa_(function () {
    if (loai === 'lam') { var them = kmMonThem_(); (p.ky || []).forEach(function (z) { var h = kmSo1_(z.ky); if (h > 0) kmMonLuu_({ ten: z.t, ky: h }, them); }); }
    var r = kmGhi_({ id: id, ngay: ngay, loai: loai, bp: bp, nguoi: nv.ten, ghi: chu_(p.ghi, 120), ds: ds });
    var ton = kmTon_(g);
    return { id: id, gio: r.gio, ngay: ngay, sua: r.sua, ds: ds.map(function (d) { return { t: d.t, sl: d.sl, dv: d.dv, ton: ton[d.k].ton }; }) };
  });
}
function kmMonLuu_(p, co) {
  var ten = chu_(p.ten, 70), sh = kmTab_(KM_MON, H_KM_MON); co = co || kmMonThem_(); if (!ten) throw new Error('Thiếu tên món.');
  var o = co[kmK_(ten)] || { t: ten, gia: '', ky: '' };
  if ('gia' in p) o.gia = kmSo1_(p.gia); if ('ky' in p) o.ky = kmSo1_(p.ky);
  var row = o.row || sh.getLastRow() + 1; sh.getRange(row, 1, 1, 4).setValues([[o.t, o.gia === '' ? '' : String(o.gia), o.ky === '' ? '' : String(o.ky), bayGio_()]]); o.row = row; co[kmK_(ten)] = o;
  return { ok: true };
}
function kmGop_(rows) {
  var m = {}, out = [];
  rows.forEach(function (x) { var o = m[x.id]; if (!o) { o = m[x.id] = { id: x.id, ngay: x.ngay, gio: x.gio, loai: x.loai, bp: x.bp, nguoi: x.nguoi, nguon: x.nguon, ds: [] }; out.push(o); } o.ds.push({ t: x.t, sl: x.sl, dv: x.dv, ghi: x.ghi }); });
  return out.sort(function (a, b) { return (a.ngay + a.gio) < (b.ngay + b.gio) ? 1 : -1; });
}
function kmSoNgay_(p) {
  var den = /^\d{4}-\d{2}-\d{2}$/.test(String(p.den || p.ngay || '')) ? String(p.den || p.ngay) : homNay_(), tu = /^\d{4}-\d{2}-\d{2}$/.test(String(p.tu || '')) ? String(p.tu) : den;
  var all = kmSo_().filter(function (x) { return x.ngay >= tu && x.ngay <= den; }), sua = {};
  all.forEach(function (x) { if (x.bo) (sua[x.id] = sua[x.id] || { bo: x.bo, ds: [] }).ds.push(x.t + ' ' + String(x.sl).replace('.', ',') + ' ' + x.dv.toLowerCase()); });
  return { tu: tu, den: den, ds: kmGop_(all.filter(function (x) { return !x.bo; })).map(function (o) { if (sua[o.id]) o.sua = sua[o.id]; return o; }) };
}

/* ---------- lưu hóa đơn xong → tự nhập kho (gọi từ sqXuLy_) ---------- */
function kmSau_(api, p, r) {
  if (/^(nv|chu)_(sapo_luu|bep_kiem|bep_dat|kho_cd|kho_nhom|dl_file|dl_sua)$/.test(api)) { try { CacheService.getScriptCache().removeAll(['km_goc', 'km_dv', 'cg_ban']); } catch (e) { }
    if (/sapo_luu$/.test(api)) { try { var nd = (Array.isArray(p.ds) ? p.ds : []).filter(function (x) { return x && (x.loai === 'mon' || x.loai === 'kho'); }).map(function (x) { return String(x.ngay); }).sort(); if (nd.length) r.khoTru = khoa_(function () { return kbTao_(nd[0]); }); } catch (e) { r.khoLoi = String(e && e.message || e); } }   // tự trừ kho theo món bán
    return; }
  if ((api === 'nv_luu_hd' || api === 'nv_luu_tudat') && Array.isArray(p.kho)) {
    try {
      var nv = sqNV_(p.pin), g = kmGoc_(), ngay = sqKiemNgay_(p.ngay), moi = chu_(p.moi, 60);
      if (Array.isArray(p.ghepMoi) && p.ghepMoi.length) khoa_(function () { kmGhepLuu_(p.ghepMoi, nv.ten); });
      var gop = {}, ds = []; kmDong_(g, p.kho).forEach(function (d) { if (gop[d.k]) gop[d.k].sl = kmR_(gop[d.k].sl + d.sl); else { gop[d.k] = d; ds.push(d); } });
      // món bếp / phục vụ tự đếm rồi nhập: hóa đơn chỉ ghi tiền. Phiếu cũ đã lỡ cộng món đó thì giữ nguyên
      var giu = {}, bo = []; kmSoThat_().forEach(function (x) { if (x.id === 'N-' + r.id && !x.bo) giu[x.k] = 1; }); ds = ds.filter(function (d) { if (!kmTay_(d.k, ngay) || giu[d.k]) return true; bo.push(d.t); return false; }); r.khoTay = bo.length;
      khoa_(function () { kmGhi_({ id: 'N-' + r.id, ngay: ngay, loai: 'nhap', bp: '', nguoi: nv.ten, nguon: r.id, ghi: moi, ds: ds, ep: true }); kmDonVe_(moi, ds, r.id); });
      kmSo_(); var daCo = _KM_HDL.filter(function (x) { return x.id.indexOf('N-' + r.id) >= 0; });
      r.khoNhap = ds.length - daCo.length; r.khoDa = daCo.map(function (x) { return { t: x.t, tay: x.tay, hd: x.hd, dv: x.dv, ngay: x.ngay }; });
    } catch (e) { r.khoLoi = String(e && e.message || e); }
    return;
  }
  if (api === 'nv_hd_xoa' || api === 'chu_cp_xoa') {
    try { var ai = api === 'chu_cp_xoa' ? 'anh Đạt' : sqNV_(p.pin).ten; if (p.id && kmSoThat_().some(function (x) { return x.id === 'N-' + p.id && !x.bo; })) khoa_(function () { kmGhi_({ id: 'N-' + p.id, ngay: homNay_(), loai: 'nhap', nguoi: ai, ds: [], ep: true }); }); } catch (e) { r.khoLoi = String(e && e.message || e); }
  }
}

/* ---------- ĐẶT HÀNG THEO MỐI: danh sách món từng mối rút từ hóa đơn 60 ngày gần nhất ---------- */
function kmMua_() { if (_KM_MUA) return _KM_MUA;   // mọi dòng mua 60 ngày: {ngay, id, moi, ten, dv, sl, gia, kho, hs}
  var tu = congNgay_(homNay_(), -60), gh = kmGhep_(), moi = {};
  // chỉ đọc 5 cột đầu của SQ_Phieu (cột JSON rất nặng)
  var shM = layFile_().getSheetByName(SQ_META), nM = shM.getLastRow();
  if (nM > 1) shM.getRange(2, 1, nM - 1, 5).getValues().forEach(function (m) { if (String(m[1]) === LOAI.HD || String(m[1]) === LOAI.TD) moi[String(m[0])] = String(m[4]); });
  return _KM_MUA = sqDongMua_().filter(function (r) { return r.ngay >= tu; }).map(function (r) {
    var g = gh[kmGK_(r.ten, r.dv)] || gh[kmGK_(r.ten, '')] || {}, dc = !(r.id in moi);
    return { id: r.id, ngay: r.ngay, dc: dc, nhom: r.nhom, moi: dc || /di cho/.test(kmK_(moi[r.id])) ? 'Đi chợ' : String(moi[r.id] || r.nhom.replace(/^HĐ /, '')).trim(), ten: r.ten, dv: r.dv, sl: r.sl === '' ? 0 : Number(r.sl), gia: r.gia !== '' ? Number(r.gia) : (r.sl > 0 ? r.tien / r.sl : 0), kho: g.bo ? '' : (g.kho || ''), hs: g.hs || 1, bo: !!g.bo, bep: !!g.bep };
  });
}
// đơn vị đặt: đơn vị ghi nhiều nhất trên hóa đơn; ghi trống hoặc ghi sai kiểu thì lấy đơn vị kho
function kmDvDat_(l, dvK) {
  var m = {}, tr = 0; l.forEach(function (r) { var d = kmDv_(r.dv); if (!/[a-z]/.test(d) || (dvK && d === kmDv_(dvK) && r.hs !== 1)) { tr++; return; } (m[d] = m[d] || { n: 0, ten: r.dv, hs: r.hs, d: d }).n++; });
  var ds = Object.keys(m).sort(function (a, b) { return m[b].n - m[a].n; }), hsT = l.length ? l[l.length - 1].hs : 1;
  if (ds.length && (hsT !== 1 || m[ds[0]].n >= tr)) return m[ds[0]];
  return { ten: hsT !== 1 ? 'bịch' : (dvK ? String(dvK).toLowerCase() : ''), hs: hsT, d: '?' };
}
function kmHay_(qs, kg) {   // số hay đặt: làm tròn (hàng cân ký → ký chẵn), hay nhất đứng trước
  var c = {}; qs.forEach(function (q) { var v = kg ? Math.max(1, Math.round(q)) : Math.round(q * 2) / 2; if (v > 0) c[v] = (c[v] || 0) + 1; });
  return Object.keys(c).map(function (k) { return { q: Number(k), n: c[k] }; }).sort(function (a, b) { return b.n - a.n || b.q - a.q; });
}
function kmMoiDs_(mua, g, ton) {
  var cai = kmProp_('KM_MOI', {}), M = {}, items = {}; g.items.forEach(function (x) { items[x.k] = x; });
  mua.forEach(function (r) {
    if (!(r.sl > 0) || (r.dc && !/cho/.test(kmK_(r.nhom)))) return;
    var mk = kmK_(r.moi); if (!mk) return;
    var o = M[mk] || (M[mk] = { k: mk, ten: {}, hd: {}, mon: {} }); o.ten[r.moi] = (o.ten[r.moi] || 0) + 1; o.hd[r.id] = 1;
    var kk = r.kho && items[kmK_(r.kho)] ? kmK_(r.kho) : '', key = kk ? 'k:' + kk : 't:' + kmK_(r.ten), z = o.mon[key] || (o.mon[key] = { kho: kk, ten: {}, dv: {}, l: [] });
    z.ten[r.ten] = (z.ten[r.ten] || 0) + 1; var d = kmDv_(r.dv) || '?'; (z.dv[d] = z.dv[d] || { n: 0, ten: r.dv, hs: r.hs }).n++; if (r.dv) z.dv[d].ten = r.dv; z.l.push(r);
  });
  var nhat = function (m) { return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; })[0]; };
  return Object.keys(M).map(function (mk) {
    var o = M[mk], ten = nhat(o.ten), nHd = Object.keys(o.hd).length, c = cai[mk] || {}, pv = 0, bep = 0;
    var mon = Object.keys(o.mon).map(function (key) {
      var z = o.mon[key], x = z.kho ? items[z.kho] : null, dv = kmDvDat_(z.l, x ? x.dv : ''), d = dv.d;
      var l = z.l.slice().sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; }), hay = kmHay_(l.map(function (r) { return r.sl * r.hs / dv.hs; }), kmDv_(dv.ten) === 'kg');
      if (x) { if (KM_NHOM_PV.indexOf(x.nhom) >= 0 || /bia|saigon|sai gon|tiger/.test(x.k)) pv++; else bep++; }
      return { ten: x && dv.hs !== 1 ? x.t.replace(/\s*\(Giá thường\)/i, '') : nhat(z.ten), kho: x ? x.t : '', dv: dv.ten || (x ? x.dv : ''), hs: x ? dv.hs : 1, dvK: x ? x.dv : '', ton: x ? ton[x.k].ton : null, tt: x ? (ton[x.k].ton <= 0 ? 'het' : ton[x.k].ton <= x.min ? 'sap' : '') : '', hay: hay.length ? hay[0].q : 1, lan: l.length, cuoi: l[0].ngay };
    }).filter(function (z) { return z.lan >= (mk === 'di cho' ? 4 : 1); }).sort(function (a, b) { var t = { het: 0, sap: 1, '': 2 }; return t[a.tt] - t[b.tt] || (b.kho ? 1 : 0) - (a.kho ? 1 : 0) || b.lan - a.lan; });
    var bp = c.bp || (/bao bi|giay|bia|nuoc ngot|sua chua|kem|flan|thot not/.test(mk) || (pv > bep && !/^ga |^cong ty|gas/.test(mk)) ? 'pv' : 'bep');
    return { k: mk, ten: ten, bp: bp, an: !!c.an, nHd: nHd, mon: mon };
  }).filter(function (o) { return o.mon.length && !/^(chi khac|dau tu|cong ty|bao bi tem nhan ong hut)/.test(o.k) && (o.nHd >= 2 || o.mon.some(function (z) { return z.kho; })); })
    .sort(function (a, b) { return b.nHd - a.nHd; });
}
function kmDonDs_(tu) {
  return kmDoc_(KM_DON, H_KM_DON).map(function (r, i) { return { row: i + 2, id: String(r[0]), ngay: chuanNgay_(r[1]), gio: String(r[2]), moi: String(r[3]), bp: String(r[4]), nguoi: String(r[5]), ds: sqJ_(String(r[6]), []), tt: String(r[7]), ve: String(r[8]), hd: String(r[9]) }; }).filter(function (x) { return x.id && x.ngay >= tu; });
}
function kmDatDau_() {
  var g = kmGoc_(), ton = kmTon_(g);
  return { ngayGoc: g.ngay, homNay: homNay_(), moi: kmMoiDs_(kmMua_(), g, ton), don: kmDonDs_(congNgay_(homNay_(), -7)).filter(function (x) { return x.tt !== 'huy'; }).reverse().map(function (x) { delete x.row; return x; }) };
}
function kmDatLuu_(nguoi, p) {
  var id = sqKiemId_(p.id), moi = chu_(p.moi, 60); if (!moi) throw new Error('Chưa chọn mối.');
  var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 80).map(function (d) { return { ten: chu_(d.ten, 80), sl: kmSo1_(d.sl), dv: chu_(d.dv, 15), kho: chu_(d.kho, 70), hs: kmSo1_(d.hs) || 1 }; }).filter(function (d) { return d.ten && d.sl > 0; });
  if (!ds.length) throw new Error('Chưa tick món nào.');
  return khoa_(function () {
    var sh = kmTab_(KM_DON, H_KM_DON), cu = kmDonDs_('2000').filter(function (x) { return x.id === id; })[0];
    if (cu && cu.nguoi !== nguoi && nguoi !== 'anh Đạt') throw new Error('Đơn này của ' + cu.nguoi + '.');
    if (cu && cu.tt === 've') throw new Error('Đơn này hàng đã về rồi.');
    sh.getRange(cu ? cu.row : sh.getLastRow() + 1, 1, 1, H_KM_DON.length).setValues([[id, cu ? cu.ngay : homNay_(), cu ? cu.gio : kmGio_(), moi, KM_BP[p.bp] ? p.bp : 'bep', nguoi, JSON.stringify(ds), 'cho', '', '', bayGio_()]]);
    return { id: id };
  });
}
function kmDatDoi_(nguoi, p, tt) {
  var id = sqKiemId_(p.id);
  return khoa_(function () {
    var x = kmDonDs_('2000').filter(function (y) { return y.id === id; })[0]; if (!x) throw new Error('Không tìm thấy đơn.');
    if (tt === 'huy' && x.nguoi !== nguoi && nguoi !== 'anh Đạt') throw new Error('Đơn này của ' + x.nguoi + '.');
    kmTab_(KM_DON, H_KM_DON).getRange(x.row, 8, 1, 2).setValues([[tt, nguoi + ' · ' + bayGio_()]]); return { id: id };
  });
}
function kmDonVe_(moi, ds, hd) {   // hóa đơn của mối về → đơn đang chờ của mối đó (hoặc có món trùng) tự chuyển "đã về"
  var co = {}; ds.forEach(function (d) { co[d.k] = 1; });
  kmDonDs_(congNgay_(homNay_(), -5)).forEach(function (x) { if (x.tt !== 'cho' || !(kmK_(x.moi) === kmK_(moi) || x.ds.some(function (d) { return d.kho && co[kmK_(d.kho)]; }))) return;
    kmTab_(KM_DON, H_KM_DON).getRange(x.row, 8, 1, 3).setValues([['ve', bayGio_(), hd]]); });
}

/* ---------- SOÁT ĐƠN ĐẶT (chỉ anh Đạt): mai bán cỡ nào, còn bao nhiêu, nên đặt mấy ---------- */
var KM_LE = { '01-01': 'Tết Dương lịch', '02-14': 'Valentine', '03-08': 'Quốc tế Phụ nữ', '04-30': 'Lễ 30/4', '05-01': 'Lễ 1/5', '09-02': 'Quốc khánh', '10-20': 'Phụ nữ Việt Nam', '11-20': 'Nhà giáo Việt Nam', '12-24': 'Đêm Noel', '12-25': 'Noel', '12-31': 'Đêm giao thừa Dương lịch', '2027-02-05': 'Giao thừa', '2027-02-06': 'Mùng 1 Tết', '2027-02-07': 'Mùng 2 Tết', '2027-02-08': 'Mùng 3 Tết', '2027-04-16': 'Giỗ tổ' };
function kmDow_(d) { var p = d.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay(); }
function kmGiua_(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? a[a.length >> 1] : 0; }
function kmCungThu_(dt, d) { var w = kmDow_(d); return Object.keys(dt).filter(function (x) { return x < d && kmDow_(x) === w; }).sort().slice(-4); }
function kmDuBao_(dt, d) { var a = kmCungThu_(dt, d); return a.length ? a.reduce(function (s, x) { return s + dt[x]; }, 0) / a.length : 0; }
// lượng dùng trên 1 đồng doanh thu, 14 ngày gần nhất trước ngày d
function kmMuc_(o, dt, truoc) { var u = 0, r = 0; Object.keys(o.d).filter(function (x) { return x < truoc && dt[x] > 0; }).sort().slice(-14).forEach(function (x) { u += Math.max(0, o.d[x].dung); r += dt[x]; }); return r ? u / r : 0; }
/* chọn số chẵn: số hay đặt nhỏ nhất mà đủ. lots = [{q,n}] theo đơn vị đặt, can = lượng cần (đơn vị đặt) */
function kmChon_(lots, can) {
  if (!(can > 0) || !lots.length) return 0;
  var tong = lots.reduce(function (s, x) { return s + x.n; }, 0), q = lots.filter(function (x) { return x.n >= 2 || tong < 6; }).map(function (x) { return x.q; }); if (!q.length) q = lots.map(function (x) { return x.q; });
  q.sort(function (a, b) { return a - b; });
  for (var i = 0; i < q.length; i++) if (q[i] >= can * 0.95) return q[i];
  return q[q.length - 1];   // cần nhiều hơn nữa cũng chỉ gợi ý mức lớn nhất quen đặt, hôm sau app nhắc tiếp
}
function kmDt_() { if (_KM_DT) return _KM_DT; var dt = {}; sqSapoRows_().forEach(function (x) { if (x.loai === 'tt' && x.d.tong > 0) dt[x.ngay] = x.d.tong; else if (x.loai === 'tq' && x.d.dtThuc > 0 && !dt[x.ngay]) dt[x.ngay] = x.d.dtThuc; }); return _KM_DT = dt; }
function kmSoat_(p) {
  var L = kmLichSu_(); if (!L) return { trong: true };
  var g = kmGoc_(), ton = kmTon_(g), dt = kmDt_(), hn = homNay_(), mai = congNgay_(hn, 1), le = kmProp_('KM_LE_CONG', {});
  if ('cong' in p) { le[mai] = Math.max(-50, Math.min(200, so_(p.cong))); Object.keys(le).forEach(function (d) { if (d < congNgay_(hn, -400)) delete le[d]; }); kmPropGhi_('KM_LE_CONG', le); }
  var tenLe = KM_LE[mai] || KM_LE[mai.slice(5)] || '', cong = le[mai] || 0;
  var duBao = {}; for (var i = 0; i < 9; i++) { var d0 = congNgay_(hn, i); duBao[d0] = kmDuBao_(dt, d0) * (1 + (le[d0] || 0) / 100); }
  var mua = kmMua_(), theo = {}, daGhi = {}; mua.forEach(function (r) { if (r.kho && r.sl > 0) (theo[kmK_(r.kho)] = theo[kmK_(r.kho)] || []).push(r); });
  var so = kmSo_().filter(function (x) { return !x.bo; }), coXuat = {}; so.forEach(function (x) { if (x.nguon) daGhi[x.nguon] = 1; if (x.loai === 'xuat' || x.loai === 'kiem') coXuat[x.k + '|' + x.ngay] = 1; });
  var don = {}; kmDonDs_(congNgay_(hn, -3)).filter(function (x) { return x.tt === 'cho'; }).forEach(function (x) { x.ds.forEach(function (d) { if (!d.kho) return; var k = kmK_(d.kho), o = don[k] || (don[k] = { sl: 0, txt: [], ai: x.nguoi }); o.sl += d.sl * d.hs; o.txt.push(String(d.sl).replace('.', ',') + ' ' + d.dv); }); });
  var truocDo = []; for (var n = congNgay_(g.ngay, 1); n <= hn; n = congNgay_(n, 1)) truocDo.push(n);
  var items = [];
  g.items.forEach(function (x) {
    var o = L.mon[x.k]; if (!o) return;
    var nh = Object.keys(o.d).sort().filter(function (d) { return o.d[d].them > 0; }), hd = (theo[x.k] || []).slice().sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
    if (nh.length < 2 && !hd.length && !don[x.k]) return;
    var muc = kmMuc_(o, dt, congNgay_(L.ngay, 1)), hs = 1, dv = x.dv, lots;
    if (hd.length) { var dD = kmDvDat_(hd, x.dv); hs = dD.hs; dv = dD.ten; }
    lots = hd.length >= 2 ? kmHay_(hd.map(function (r) { return r.sl * r.hs / hs; }), kmDv_(dv) === 'kg') : kmHay_(nh.map(function (d) { return o.d[d].them / hs; }), kmDv_(dv) === 'kg');
    var ngays = nh.length >= 2 ? nh : hd.map(function (r) { return r.ngay; }), cach = []; for (var i = 1; i < ngays.length; i++) { var c0 = sqKhoSoNgay_(ngays[i - 1], ngays[i]); if (c0 > 0) cach.push(c0); }
    var nhip = Math.max(1, kmGiua_(cach) || 7), con = ton[x.k].ton;
    // hàng đã mua sau ngày của file kho mà chưa vào sổ, trừ lượng dùng ước tính của mấy ngày chưa có file
    hd.forEach(function (r) { if (r.ngay > g.ngay && !daGhi[r.id] && !((r.bep || kmTay_(x.k, r.ngay)) && r.ngay >= KM_BATDAU)) con += r.sl * r.hs; });
    truocDo.forEach(function (d) { if (!coXuat[x.k + '|' + d]) con -= muc * (dt[d] || duBao[d] || kmDuBao_(dt, d)); });
    var nd0 = hd.length > 0, am = ton[x.k].ton < 0; con = Math.max(0, kmR_(con));
    var maiDung = muc * duBao[mai], can;
    // nhắc đặt khi: hết ngày mai là chạm mức tối thiểu, hoặc còn cỡ như mấy lần trước các bạn hay đặt lại (thử ngược 11/11–20/12)
    var luc0 = kmGiua_(nh.slice(-8).map(function (d) { var q = o.d[congNgay_(d, -1)]; return q ? q.cuoi : null; }).filter(function (v) { return v !== null; })), s = 0;
    for (var j = 1; j <= Math.min(nhip, 7); j++) s += muc * duBao[congNgay_(hn, j)];
    can = con - maiDung <= (x.min || 0) || (nh.length >= 4 && nhip < 8 && con <= luc0 + maiDung * 0.25) ? Math.max(0.001, s + (x.min || 0) - con) : 0;
    var goi = kmChon_(lots, can / hs), D = don[x.k], nx, m;
    if (!D) { nx = goi ? (nd0 ? 'Cần đặt' : 'Bếp cần làm') : 'Còn đủ'; m = goi ? 'r' : 'g'; }
    else if (!goi) { nx = 'Chưa cần'; m = 'y'; } else if (D.sl > goi * hs * 1.4) { nx = 'Hơi nhiều'; m = 'y'; } else if (D.sl < Math.min(goi * hs, can) * 0.75) { nx = 'Hơi ít'; m = 'y'; } else { nx = 'Đúng'; m = 'g'; }
    var nd = hd.length ? hd[hd.length - 1] : null;
    items.push({ k: x.k, t: x.t.replace(/\s*\(Giá thường\)/i, ''), kho: x.t, dvK: x.dv, nhom: x.nhom, con: Math.round(con * 10) / 10, min: x.min, mai: Math.round(maiDung * 10) / 10, dv: dv || x.dv, hs: hs, goi: goi, hay: lots.slice(0, 3).map(function (z) { return z.q; }), nhip: nhip, dat: D ? D.txt.join(' + ') : '', ai: D ? D.ai : '', nx: nx, m: m, moi: nd ? nd.moi : '', lam: !nd, am: am });
  });
  var tm = { r: 0, y: 1, g: 2 }, thu = {}; g.nhomDs.forEach(function (z, i) { thu[z.id] = i; });
  items.sort(function (a, b) { return tm[a.m] - tm[b.m] || (a.lam ? 1 : 0) - (b.lam ? 1 : 0) || thu[a.nhom] - thu[b.nhom] || a.t.localeCompare(b.t); });
  var nt = (+mai.slice(0, 4) - 1) + mai.slice(4);
  return { homNay: hn, mai: mai, ngayGoc: g.ngay, dt: Math.round(duBao[mai]), thuong: Math.round(kmDuBao_(dt, mai)), cung: kmCungThu_(dt, mai).map(function (d) { return { d: d, v: dt[d] }; }), le: tenLe, cong: cong, namNgoai: dt[nt] || 0, items: items, nhomDs: g.nhomDs };
}

/* ---------- KIỂM KÊ: nhân viên được giao đếm (không thấy số app) → app so → anh duyệt mới thành số tồn ---------- */
function kmKiemDs_(tu) { return kmDoc_(KM_KIEM, H_KM_KIEM).map(function (r, i) { return { row: i + 2, id: String(r[0]), ngay: chuanNgay_(r[1]), gio: String(r[2]), nguoi: String(r[3]), ds: sqJ_(String(r[4]), []), tt: String(r[5]), xu: String(r[6]), ghi: String(r[7]) }; }).filter(function (x) { return x.id && x.ngay >= tu; }); }
function kmKiemLuu_(nv, p) {
  if (!kmQuyenKiem_(nv)) throw new Error('Em chưa được giao kiểm kê. Nhờ anh Đạt bật trong Điều hành → Nhân viên.');
  var id = sqKiemId_(p.id), g = kmGoc_();
  return khoa_(function () {
    var ton = kmTon_(g), cu = kmKiemDs_('2000').filter(function (x) { return x.id === id; })[0], app = {};
    if (cu && cu.tt !== 'cho') throw new Error('Phiếu kiểm này anh Đạt đã xử lý rồi.'); if (cu && cu.nguoi !== nv.ten) throw new Error('Phiếu này của ' + cu.nguoi + '.');
    if (cu) cu.ds.forEach(function (d) { app[kmK_(d.t)] = d.app; });
    var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 300).map(function (d) { var v = kmSo1_(d.dem); if (v === '' || v < 0) return null; var x = kmTen_(g, d.t); if (cgK_(x.k)) return null; var a = x.k in app ? app[x.k] : ton[x.k].ton; return { t: x.t, dv: x.dv, dem: kmR_(v), app: a, ly: KM_LYDO.indexOf(d.ly) >= 0 ? d.ly : '' }; }).filter(Boolean);
    if (!ds.length) throw new Error('Chưa đếm món nào.');
    var sh = kmTab_(KM_KIEM, H_KM_KIEM), gio = cu ? cu.gio : kmGio_(), ngay = cu ? cu.ngay : homNay_();
    sh.getRange(cu ? cu.row : sh.getLastRow() + 1, 1, 1, H_KM_KIEM.length).setValues([[id, ngay, gio, nv.ten, JSON.stringify(ds), 'cho', '', chu_(p.ghi, 150)]]);
    if (!cu) qlBao_({ muc: 'kiem', chu: 1, id: id, title: '📋 ' + qlTen_(nv.ten) + ' gửi phiếu kiểm kê', body: ds.length + ' món\nBấm để duyệt' });
    return { id: id, ngay: ngay, gio: gio, ds: ds };
  });
}
function kmKiemXuLy_(p) {
  var id = sqKiemId_(p.id), g = kmGoc_();
  return khoa_(function () {
    var x = kmKiemDs_('2000').filter(function (y) { return y.id === id; })[0]; if (!x) throw new Error('Không tìm thấy phiếu kiểm.'); if (x.tt !== 'cho') throw new Error('Phiếu này xử lý rồi.');
    var ok = !!p.duyet; if (ok) { var ds = x.ds.map(function (d) { return { t: kmTen_(g, d.t).t, sl: d.dem, dv: d.dv, ghi: 'app ' + String(d.app).replace('.', ',') + (d.ly ? ' · ' + d.ly : '') }; });
      // giữ đúng ngày giờ lúc đếm: phiếu nhập – xuất ghi sau lúc đếm vẫn được cộng trừ tiếp
      _KM_SO = null; var sh = kmTab_(KM_SO, H_KM_SO), luc = bayGio_(); sh.getRange(sh.getLastRow() + 1, 1, ds.length, H_KM_SO.length).setValues(ds.map(function (d) { return ['K-' + id, x.ngay, x.gio, 'kiem', '', d.t, String(d.sl), d.dv, x.nguoi, id, d.ghi, luc, '']; })); _KM_SO = null; _KM_SO2 = null; try { CacheService.getScriptCache().remove('km_goc'); } catch (e) { } }
    kmTab_(KM_KIEM, H_KM_KIEM).getRange(x.row, 6, 1, 2).setValues([[ok ? 'duyet' : 'bo', bayGio_()]]); return { id: id };
  });
}

/* ---------- ĐIỀU HÀNH: tiền còn trong kho, sổ, kiểm kê chờ duyệt ---------- */
function kmGia_(mua) { var m = {}; mua.forEach(function (r) { if (!r.kho || !(r.gia > 0)) return; var k = kmK_(r.kho); if (!m[k] || r.ngay >= m[k].ngay) m[k] = { gia: Math.round(r.gia / r.hs), ngay: r.ngay, moi: r.moi }; }); return m; }
function kmTong_(p) {
  var g = kmGoc_(); if (g.trong) return { trong: true };
  var ton = kmTon_(g), mua = kmMua_(), gia = kmGia_(mua), them = kmMonThem_(), hn = homNay_(), L = kmLichSu_(), dt = kmDt_(), tong = 0, nGia = 0;
  var items = g.items.map(function (x) {
    var s = them[x.k], gg = s && s.gia > 0 ? { gia: s.gia, tay: true } : gia[x.k] || null, o = ton[x.k], muc = L.mon[x.k] ? kmMuc_(L.mon[x.k], dt, congNgay_(L.ngay, 1)) : 0, bq = muc * (kmDuBao_(dt, congNgay_(hn, 1)) || 0);
    var tien = gg ? Math.round(Math.max(0, o.ton) * gg.gia) : null; if (gg) { nGia++; tong += tien; }
    return { k: x.k, t: x.t, dv: x.dv, nhom: x.nhom, ton: o.ton, tu: o.tu, min: x.min, tt: o.ton <= 0 ? 'het' : o.ton <= x.min ? 'sap' : '', gia: gg ? gg.gia : null, giaTay: !!(gg && gg.tay), giaTu: gg && gg.ngay ? gg.ngay + ' · ' + gg.moi : '', tien: tien, du: bq > 0 && o.ton > 0 ? Math.round(o.ton / bq * 10) / 10 : null, ky: kmKy_(x, them) };
  });
  return { ngayGoc: g.ngay, homNay: hn, items: items, tong: tong, nGia: nGia, nhomDs: g.nhomDs, so: kmSoNgay_(p).ds, soTu: p.tu || p.ngay || hn, soDen: p.den || p.ngay || hn, kiem: kmKiemDs_(congNgay_(hn, -45)).reverse().map(function (x) { delete x.row; return x; }), gia: null };
}
function kmGhepXem_() {
  var gh = kmGhep_(), g = kmGoc_(), dem = {}; kmMua_().forEach(function (r) { var k = kmGK_(r.ten, r.dv), o = dem[k] || (dem[k] = { ten: r.ten, dv: r.dv, n: 0, moi: r.moi, cuoi: '' }); o.n++; if (r.ngay > o.cuoi) o.cuoi = r.ngay; });
  Object.keys(gh).forEach(function (k) { if (!dem[k]) dem[k] = { ten: gh[k].ten, dv: gh[k].dv, n: 0, moi: '', cuoi: '' }; });
  return { ds: Object.keys(dem).map(function (k) { var x = dem[k], h = gh[k]; x.k = k; x.kho = h ? h.kho : ''; x.hs = h ? h.hs : ''; x.bo = !!(h && h.bo); x.bep = !!(h && h.bep); x.chua = !h; return x; }), kho: g.items.map(function (x) { return { t: x.t, dv: x.dv }; }) };
}
// So kho app tính riêng với kho Sapo: từ ngày mốc, app tự cộng nhập, trừ xuất, trừ bán theo công thức
function kmSoSanh_(p) {
  var L = kmLichSuDoc_(true); if (!L) return { trong: true };
  var hn = homNay_(), moc = kmProp_('KM_MOC', ''); if (p.datMoc || !moc || !L.ngays.some(function (d) { return d === moc; })) { moc = L.ngay; kmPropGhi_('KM_MOC', moc); }
  var ban = {}, huy = []; sqSapoRows_().forEach(function (x) { if (x.loai === 'mon' && x.ngay > moc && x.ngay <= L.ngay) (x.d.mon || []).forEach(function (m) { var k = khongDau_(m.ten); ban[k] = ban[k] || {}; ban[k][x.ngay] = (ban[k][x.ngay] || 0) + so_(m.sl); }); });
  sqHuyRows_().forEach(function (h) { if (h.ngay > moc && h.ngay <= L.ngay) huy.push({ tok: sqKhoTok_(h.ten), sl: h.sl, dv: khongDau_(h.dv) }); });
  var dl = sqDL_(), cd = sqKhoCD_(), so = kmSo_().filter(function (x) { return !x.bo && x.ngay > moc && x.ngay <= L.ngay; }), g = kmGoc_(), out = [];
  var tongBan = function (ten, tu) { var o = ban[khongDau_(ten)] || {}, s = 0; Object.keys(o).forEach(function (d) { if (d >= tu) s += o[d]; }); return s; };
  g.items.forEach(function (x) {
    var o = L.mon[x.k]; if (!o || !o.d[moc]) return;
    var ds = so.filter(function (y) { return y.k === x.k; }).sort(function (a, b) { return (a.ngay + a.gio) < (b.ngay + b.gio) ? -1 : 1; }), app = o.d[moc].cuoi, tu = '0', nhap = 0, xuat = 0, tru = 0;
    ds.forEach(function (y) { if (y.loai === 'kiem') { app = y.sl; tu = congNgay_(y.ngay, 1); nhap = xuat = 0; } else if (y.loai === 'xuat') xuat += y.sl; else nhap += y.sl; });
    if (x.nB > 0) { // món bán là trừ thẳng kho
      var ks = sqKhoK_(x.t), lk = (dl[ks] || []).filter(function (l) { return l.bat && l.sl > 0; }), s = cd[ks] || {};
      if (lk.length) { var quy = s.quy > 0 ? s.quy : 1, hao = s.hao > 0 ? s.hao : 0; lk.forEach(function (l) { tru += tongBan(l.mon, tu) * l.sl / quy / (1 - hao); }); }
      else tru += tongBan(x.t.replace(/\s*\(Giá thường\)/i, ''), tu);
    }
    var tk = sqKhoTok_(x.t), h0 = 0; huy.forEach(function (h) { if (h.dv === khongDau_(x.dv) && sqKhoDiem_(tk, h.tok) >= 2 && x.tu === null) h0 += h.sl; });
    app = kmR_(app + nhap - xuat - tru - h0); var lech = kmR_(app - o.cuoi);
    out.push({ t: x.t, dv: x.dv, nhom: x.nhom, dau: o.d[moc].cuoi, nhap: kmR_(nhap), xuat: kmR_(xuat), ban: kmR_(tru), huy: kmR_(h0), app: app, sapo: o.cuoi, lech: lech, ok: Math.abs(lech) <= Math.max(0.5, Math.abs(o.cuoi) * 0.05) });
  });
  return { moc: moc, den: L.ngay, items: out.sort(function (a, b) { return (a.ok ? 1 : 0) - (b.ok ? 1 : 0) || Math.abs(b.lech) - Math.abs(a.lech); }) };
}

/* ---------- CÔNG THỨC MÓN (chỉ anh Đạt) – cùng dữ liệu SQ_DinhLuong đang tính tủ bếp ---------- */
function kmCtDs_() {
  var g = kmGoc_(), rows = sqDLRows_(), cd = sqKhoCD_(), boQua = kmProp_('KM_CT_BOQUA', []), tu = congNgay_(homNay_(), -30), M = {};
  var lay = function (t) { var k = khongDau_(t); return M[k] || (M[k] = { ten: t, ban: 0, ds: [] }); };
  sqSapoRows_().forEach(function (x) { if (x.loai === 'mon' && x.ngay >= tu) (x.d.mon || []).forEach(function (m) { lay(m.ten).ban += so_(m.sl); }); });
  rows.forEach(function (r) { if (r.bat) lay(r.mon).ds.push({ nvl: r.nvl, sl: r.sl, dv: r.dv }); });
  var bk = {}, coBan = {}, kb = kbDs_(); kb.forEach(function (r) { (bk[r.m] = bk[r.m] || []).push({ nvl: r.nvl, sl: r.sl }); coBan[r.k] = 1; if (!M[khongDau_(r.mon)]) lay(r.mon); });
  var kho = g.items.map(function (x) { var s = cd[sqKhoK_(x.t)] || {}; return { t: x.t, dv: x.dv, dvg: s.dvg || '', quy: s.quy || '', tru: (kb.length ? coBan[x.k] : x.nB > 0) ? 'kho' : 'tu', ban: x.nB > 0 }; }), ks = {}; kho.forEach(function (x) { ks[khongDau_(x.t.replace(/\s*\(Giá thường\)/i, ''))] = 1; });
  return { kho: kho, mon: Object.keys(M).map(function (k) { var o = M[k]; o.bo = boQua.indexOf(k) >= 0; o.san = !o.ds.length && !!ks[k]; o.bk = bk[kbK_(o.ten)] || []; return o; }).sort(function (a, b) { return b.ban - a.ban; }) };
}
function kmCtLuu_(p) {
  var mon = chu_(p.mon, 80); if (!mon) throw new Error('Thiếu tên món.');
  var k = khongDau_(mon), boQua = kmProp_('KM_CT_BOQUA', []).filter(function (x) { return x !== k; }); if (p.bo) boQua.push(k); kmPropGhi_('KM_CT_BOQUA', boQua);
  var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 30).map(function (d) { return { nvl: chu_(d.nvl, 70), sl: kmSo1_(d.sl), dv: chu_(d.dv, 12), quy: kmSo1_(d.quy) }; }).filter(function (d) { return d.nvl; });
  ds.forEach(function (d) { if (!(d.sl > 0)) throw new Error('"' + d.nvl + '" chưa có định lượng.'); });
  if (p.bo) return { ok: true };
  var cd = sqKhoCD_();
  khoa_(function () {
    var luc = bayGio_(), cu = {}; var giu = sqDLRows_().filter(function (x) { if (khongDau_(x.mon) !== k) return true; cu[sqKhoK_(x.nvl)] = x; return false; });
    ds.forEach(function (d) { var s = cd[sqKhoK_(d.nvl)]; giu.push({ nvl: d.nvl, mon: mon, sl: d.sl, dv: (s && s.dvg) || d.dv, bat: true, src: 'anh', luc: luc }); });
    sqDLGhi_(giu); sqBepCPXoa_('');
  });
  ds.forEach(function (d) { var s = cd[sqKhoK_(d.nvl)]; if (!(s && s.quy > 0) && d.quy > 0) sqKhoCDLuu_({ ten: d.nvl, quy: d.quy, dvg: d.dv }); });
  try { CacheService.getScriptCache().remove('km_goc'); } catch (e) { }
  return { ok: true, n: ds.length };
}

/* ---------- lệnh ---------- */
var KM_API = {
  nv_km_dau: function (p) { return kmDau_(sqNV_(p.pin)); },
  nv_km_xep: function (p) {   // thứ tự các ô ngoài màn kho, dùng chung cho cả bộ phận. ds rỗng = về thứ tự ban đầu
    var nv = sqNV_(p.pin), v = cgVai_(nv), bp = p.bp === 'pv' ? 'pv' : 'bep', che = p.che === 'nhap' ? 'nhap' : 'lay';
    if ((v === 'pv' || v === 'bep') && v !== bp) throw new Error('Phần này của bộ phận khác.');
    var ds = (Array.isArray(p.ds) ? p.ds : []).map(String).filter(function (x) { return /^(ke|lk|nt|nc):[A-Za-z0-9_-]{1,20}$/.test(x); }).slice(0, 40);
    return khoa_(function () { var c = kmProp_('KM_XEP', {}); if (ds.length) c[bp + ':' + che] = ds; else delete c[bp + ':' + che]; kmPropGhi_('KM_XEP', c); return { xep: c }; });
  },
  nv_km_lam: function (p) { return kmPhieuLuu_(sqNV_(p.pin), p, 'lam'); },
  nv_km_xuat: function (p) { return kmPhieuLuu_(sqNV_(p.pin), p, 'xuat'); },
  nv_km_so: function (p) { sqNV_(p.pin); return kmSoNgay_({ ngay: p.ngay }); },
  nv_km_dat: function (p) { sqNV_(p.pin); return kmDatDau_(); },
  nv_km_dat_luu: function (p) { return kmDatLuu_(sqNV_(p.pin).ten, p); },
  nv_km_dat_ve: function (p) { return kmDatDoi_(sqNV_(p.pin).ten, p, 've'); },
  nv_km_dat_huy: function (p) { return kmDatDoi_(sqNV_(p.pin).ten, p, 'huy'); },
  nv_km_kiem_luu: function (p) { return kmKiemLuu_(sqNV_(p.pin), p); },
  nv_km_kiem_ds: function (p) { var nv = sqNV_(p.pin); if (!kmQuyenKiem_(nv)) throw new Error('Em chưa được giao kiểm kê.'); return { ds: kmKiemDs_(congNgay_(homNay_(), -30)).filter(function (x) { return x.nguoi === nv.ten; }).reverse().map(function (x) { delete x.row; return x; }) }; },
  chu_km_tong: function (p) { sqChu_(p.pass); return kmTong_(p); },
  chu_km_soat: function (p) { sqChu_(p.pass); return kmSoat_(p); },
  chu_km_dat: function (p) { sqChu_(p.pass); return kmDatDau_(); },
  chu_km_dat_luu: function (p) { sqChu_(p.pass); return kmDatLuu_('anh Đạt', p); },
  chu_km_dat_ve: function (p) { sqChu_(p.pass); return kmDatDoi_('anh Đạt', p, 've'); },
  chu_km_dat_huy: function (p) { sqChu_(p.pass); return kmDatDoi_('anh Đạt', p, 'huy'); },
  chu_km_moi_cai: function (p) { sqChu_(p.pass); var c = kmProp_('KM_MOI', {}); c[kmK_(p.moi)] = { bp: KM_BP[p.bp] ? p.bp : 'bep', an: !!p.an }; kmPropGhi_('KM_MOI', c); return {}; },
  chu_km_kiem: function (p) { sqChu_(p.pass); return kmKiemXuLy_(p); },
  chu_km_mon: function (p) { sqChu_(p.pass); return khoa_(function () { return kmMonLuu_(p); }); },
  chu_km_ghep: function (p) { sqChu_(p.pass); return kmGhepXem_(); },
  chu_km_ghep_luu: function (p) { sqChu_(p.pass); return khoa_(function () { return { them: kmGhepLuu_(p.ds, 'anh Đạt') }; }); },
  chu_km_sosanh: function (p) { sqChu_(p.pass); return kmSoSanh_(p); },
  chu_km_ct: function (p) { sqChu_(p.pass); return kmCtDs_(); },
  chu_km_ct_luu: function (p) { sqChu_(p.pass); return kmCtLuu_(p); }
};

/* ======================= KỆ BẾP · LỊCH SỬ KHO · XIN SỬA (24/12/2026) =======================
 *  · Lấy đồ: bấm "Lấy 1" là ghi 1 phiếu xuất (tab SQ_KhoSo, cột Nguồn = KE|mã món kệ|dòng gốc) → kho trừ liền, kệ trừ theo.
 *  · Cuối ngày: cần lấy = mức đủ − kệ còn. Tick chỉ ghi "kệ đầy lại" (tab SQ_KhoKe), KHÔNG trừ kho lần nữa.
 *  · Kệ còn = số sau lần tick / đếm gần nhất − các lần lấy ghi SAU dòng mốc (mốc = dòng cuối SQ_KhoSo lúc tick).
 *  · Máy phục vụ chỉ thấy khu phục vụ. Nhân viên chỉ sửa dòng của mình trong ngày; qua ngày phải xin, anh Đạt duyệt. Chỉ anh Đạt xóa.
 */
var KE_CAI = 'SQ_KhoKeCai', H_KE_CAI = ['Cài đặt kệ bếp (JSON)', 'Sửa lúc'];
var KE_KE = 'SQ_KhoKe', H_KE_KE = ['ID', 'Ngày', 'Giờ', 'Mã món kệ', 'Món', 'Loại (day = lấy đầy, dem = đếm lại)', 'Còn trước', 'Số', 'Còn sau', 'Mốc dòng SQ_KhoSo', 'Người', 'Tạo lúc', 'Đã bỏ'];
var KE_XIN = 'SQ_KhoXin', H_KE_XIN = ['ID', 'ID phiếu', 'Món', 'Ngày phiếu', 'Loại', 'Số cũ', 'Số xin sửa', 'Đơn vị', 'Lý do', 'Người', 'Bộ phận', 'Gửi lúc', 'Trạng thái', 'Xử lý lúc'];

function keMacDinh_() {
  var g = kmGoc_(), ds = [], n = 0;
  var them = function (khu, ten, muc) { var x = g.items.filter(function (y) { return y.k === kmK_(ten); })[0]; if (x) ds.push({ id: 'm' + (++n), kho: x.t, ten: '', dv: x.dv, khu: khu, muc: muc || '', buoc: 1, loc: '', dau: muc || '', moc: kmTab_(KM_SO, H_KM_SO).getLastRow() }); };
  [['Sữa hộp', 5], ['Dầu hào', 3], ['Nước tương', 6], ['Chao', 3], ['Bơ', 2], ['Sữa đặc', 1], ['Sate', 6], ['Giấy ăn', 6]].forEach(function (a) { them('k1', a[0], a[1]); });
  ['Nước mắm', 'Nước mắm Đệ Nhị', 'Mắm ruốc', 'Hạt nêm', 'Bột ngọt', 'Đường cát', 'Đường phèn', 'Muối trắng', 'Muối hạt', 'Dầu ăn'].forEach(function (t) { them('k2', t); });
  them('k3', 'Mắm nêm chai 350ml (Giá thường)', 5); ['Muối chấm', 'Nước tương', 'Sate', 'Tương ớt'].forEach(function (t) { them('k3', t); });
  return { gio: '21:00', n: n, khu: [{ id: 'k1', ten: 'Sữa · sốt', ico: '🥛', bp: 'bep' }, { id: 'k2', ten: 'Mắm · gia vị', ico: '🧂', bp: 'bep' }, { id: 'k3', ten: 'Phục vụ', ico: '🍽️', bp: 'pv' }], ds: ds };
}
function keCai_() {
  var sh = kmTab_(KE_CAI, H_KE_CAI), c = sh.getLastRow() < 2 ? null : sqJ_(String(sh.getRange(2, 1).getValue() || ''), null);
  if (c && c.ds) return c;
  if (kmGoc_().trong) throw new Error('Chưa có số kho.');
  c = keMacDinh_(); keCaiGhi_(c); return c;
}
function keCaiGhi_(c) { var s = JSON.stringify(c); if (s.length > 48000) throw new Error('Danh sách kệ dài quá.'); kmTab_(KE_CAI, H_KE_CAI).getRange(2, 1, 1, 2).setValues([[s, bayGio_()]]); }
function keBp_(nv) { var v = kmK_(nv.vai); return /phuc vu/.test(v) && !/bep|quan ly/.test(v) ? 'pv' : 'bep'; }
function keThay_(nv, khu) { return keBp_(nv) !== 'pv' || khu.bp === 'pv'; }
function keKhu_(c, id) { return c.khu.filter(function (k) { return k.id === id; })[0] || null; }
function keMon_(nv, c, id) { var m = c.ds.filter(function (x) { return x.id === String(id) && !x.an; })[0], k = m && keKhu_(c, m.khu); if (!k || !keThay_(nv, k)) throw new Error('Món này không có trong phần của em.'); return { m: m, khu: k }; }
function keTach_(x) { var a = String(x.nguon || '').split('|'); return a[0] === 'KE' ? { ke: a[1], goc: Number(a[2]) || x.row } : null; }
function keTen_(m) { return m.kho || m.ten; }
function keSuKien_() { return kmDoc_(KE_KE, H_KE_KE).map(function (r, i) { return { row: i + 2, id: String(r[0]), ngay: chuanNgay_(r[1]), gio: String(r[2]), ke: String(r[3]), t: String(r[4]), loai: String(r[5]), truoc: kmSo1_(r[6]), sl: kmSo1_(r[7]), sau: kmSo1_(r[8]) || 0, moc: Number(r[9]) || 0, nguoi: String(r[10]), bo: String(r[12] || '') }; }).filter(function (x) { return x.id; }); }
// {mã món kệ: còn} – món chưa đặt mức thì null
function keCon_(c, sk) {
  var so = kmSoThat_().filter(function (x) { return !x.bo && x.loai === 'xuat' && x.nguon.indexOf('KE|') === 0; }), cuoi = {}, o = {};
  (sk || keSuKien_()).forEach(function (e) { if (!e.bo) cuoi[e.ke] = e; });
  c.ds.forEach(function (m) { var e = cuoi[m.id], moc = Number(m.moc) || 0, dau = Number(m.dau) || 0; if (e && e.moc >= moc) { moc = e.moc; dau = e.sau; } o[m.id] = m.muc > 0 ? { v: dau, moc: moc } : null; });
  so.forEach(function (x) { var z = keTach_(x), r = o[z.ke]; if (r && z.goc > r.moc) r.v -= x.sl; });
  Object.keys(o).forEach(function (k) { o[k] = o[k] ? kmR_(Math.max(0, o[k].v)) : null; });
  return o;
}
function keCan_(m, con) { if (con === null || !(m.muc > 0)) return 0; var c = kmR_(m.muc - con); if (c <= 0) return 0; return m.loc > 0 ? kmR_(Math.floor(c / m.loc + 1e-9) * m.loc) : c; }
function keXem_(nv) {
  var c = keCai_(), g = kmGoc_(), ton = kmTon_(g), sk = keSuKien_(), con = keCon_(c, sk), hn = homNay_(), toi = {}, dv = {};
  g.items.forEach(function (x) { dv[x.k] = x.dv; });
  kmSoThat_().forEach(function (x) { var z = !x.bo && x.ngay === hn && x.nguoi === nv.ten && keTach_(x); if (z) toi[z.ke] = kmR_((toi[z.ke] || 0) + x.sl); });
  var khu = c.khu.filter(function (k) { return keThay_(nv, k); }), co = {}; khu.forEach(function (k) { co[k.id] = 1; });
  return { ten: nv.ten, bp: keBp_(nv), gio: c.gio, homNay: hn, ngayGoc: g.ngay || '', khu: khu,
    ds: c.ds.filter(function (m) { return !m.an && co[m.khu]; }).map(function (m) { var k = kmK_(m.kho), o = m.kho ? ton[k] : null; return { id: m.id, t: keTen_(m), nhan: m.ten || '', khu: m.khu, dv: (m.kho && dv[k]) || m.dv || '', muc: m.muc || '', buoc: m.buoc || 1, loc: m.loc || '', con: con[m.id], ton: o ? o.ton : null, can: keCan_(m, con[m.id]), toi: toi[m.id] || 0 }; }),
    xong: sk.filter(function (e) { return !e.bo && e.ngay === hn && e.loai === 'day'; }).map(function (e) { return { id: e.id, ke: e.ke, sl: e.sl, gio: e.gio, nguoi: e.nguoi }; }) };
}
function keThem_(rows) { var sh = kmTab_(KM_SO, H_KM_SO); sh.getRange(sh.getLastRow() + 1, 1, rows.length, H_KM_SO.length).setValues(rows); keSach_(); }
function keSach_(ngay) { _KM_SO = null; _KM_SO2 = null; _KM_BU = null; _KM_LS = null; if (ngay && ngay < homNay_()) { try { CacheService.getScriptCache().removeAll(['km_goc', 'ke_goi']); } catch (e) { } } }
function keSl_(v) { var s = kmSo1_(v); if (!(s > 0) || s > 100000) throw new Error('Số lượng không đúng.'); return kmR_(s); }
function keDv_(m) { if (!m.kho) return m.dv || ''; var x = kmGoc0_()[kmK_(m.kho)]; return x ? x.dv : m.dv || ''; }
function keLay_(nv, p) {
  var id = sqKiemId_(p.id), sl = keSl_(p.sl), z = keMon_(nv, keCai_(), p.ke);
  return khoa_(function () {
    keSach_(); if (kmSoThat_().some(function (x) { return x.id === id; })) return { cu: true };   // gửi lại do mạng chập chờn: không ghi 2 lần
    keThem_([[id, homNay_(), kmGio_(), 'xuat', keBp_(nv), keTen_(z.m), String(sl), keDv_(z.m), nv.ten, 'KE|' + z.m.id, '', bayGio_(), '']]);
    return {};
  });
}
// sửa 1 dòng trong sổ: dòng cũ đánh dấu "đã bỏ" (giữ để xem lịch sử), ghi dòng mới cùng mã nếu còn số
function keSuaDong_(x, sl, ai, ly) {
  var sh = kmTab_(KM_SO, H_KM_SO), z = keTach_(x), luc = bayGio_();
  sh.getRange(x.row, 13).setValue(ai + ' · ' + luc + ' · ' + ly);
  if (sl > 0) sh.getRange(sh.getLastRow() + 1, 1, 1, H_KM_SO.length).setValues([[x.id, x.ngay, x.gio, x.loai, x.bp, x.t, String(kmR_(sl)), x.dv, x.nguoi, z ? 'KE|' + z.ke + '|' + z.goc : x.nguon, x.ghi, luc, '']]);
  keSach_(x.ngay);
}
// bấm nhầm: trừ lại các lần lấy gần nhất trong ngày của chính bạn đó
function keTru_(nv, p) {
  var ma = sqKiemId_(p.id), sl = keSl_(p.sl);
  return khoa_(function () {
    keSach_(); var hn = homNay_(), all = kmSoThat_(); if (all.some(function (x) { return x.bo.indexOf('#' + ma) >= 0; })) return { cu: true };
    var ds = all.filter(function (x) { var z = !x.bo && x.ngay === hn && x.nguoi === nv.ten && keTach_(x); return z && z.ke === String(p.ke); }).reverse(), con = sl;
    ds.forEach(function (x) { if (con <= 0) return; var b = Math.min(con, x.sl); con = kmR_(con - b); keSuaDong_(x, kmR_(x.sl - b), nv.ten, 'bấm nhầm #' + ma); });
    return { du: con };
  });
}
function keTim_(id, t) { if (/^CG-/.test(String(id))) throw new Error('Dòng này sửa trong Tủ chân gà → Báo cáo nhé.'); keSach_(); var k = kmK_(t), x = kmSoThat_().filter(function (y) { return !y.bo && y.id === String(id) && y.k === k; })[0]; if (!x) throw new Error('Không thấy dòng này, có thể đã được sửa. Tải lại giúp nhé.'); if (x.loai !== 'xuat' && x.loai !== 'lam') throw new Error('Dòng này theo hóa đơn, sửa ở hóa đơn.'); return x; }
function keSoMoi_(v) { var s = kmSo1_(v); if (s === '' || s < 0 || s > 100000) throw new Error('Số lượng không đúng.'); return kmR_(s); }
function keSua_(nv, p) {
  var sl = keSoMoi_(p.sl);
  return khoa_(function () {
    var x = keTim_(p.id, p.t); if (x.nguoi !== nv.ten) throw new Error('Dòng này của ' + x.nguoi + ', em không sửa được.');
    if (x.ngay !== homNay_()) throw new Error('Qua ngày rồi, em bấm Xin sửa để anh Đạt duyệt nhé.');
    if (sl !== x.sl) keSuaDong_(x, sl, nv.ten, sl ? 'sửa' : 'bấm nhầm'); return {};
  });
}
function keXinDs_() { return kmDoc_(KE_XIN, H_KE_XIN).map(function (r, i) { return { row: i + 2, id: String(r[0]), pid: String(r[1]), t: String(r[2]), ngay: chuanNgay_(r[3]), loai: String(r[4]), cu: kmSo1_(r[5]), moi: kmSo1_(r[6]), dv: String(r[7]), ly: String(r[8]), nguoi: String(r[9]), bp: String(r[10]), luc: String(r[11]), tt: String(r[12]), xu: String(r[13]) }; }).filter(function (x) { return x.id; }); }
function keXin_(nv, p) {
  var id = sqKiemId_(p.id), sl = keSoMoi_(p.sl), ly = chu_(p.ly, 150); if (!ly) throw new Error('Ghi giúp lý do.');
  return khoa_(function () {
    var x = keTim_(p.pid, p.t), ds = keXinDs_(); if (ds.some(function (y) { return y.id === id; })) return {};
    if (x.nguoi !== nv.ten) throw new Error('Dòng này của ' + x.nguoi + ', em không xin sửa được.');
    var sh = kmTab_(KE_XIN, H_KE_XIN); ds.forEach(function (y) { if (y.tt === 'cho' && y.pid === x.id && kmK_(y.t) === x.k) sh.getRange(y.row, 13).setValue('thay'); });
    sh.getRange(sh.getLastRow() + 1, 1, 1, H_KE_XIN.length).setValues([[id, x.id, x.t, x.ngay, x.loai, String(x.sl), String(sl), x.dv, ly, nv.ten, x.bp, bayGio_(), 'cho', '']]);
    qlBao_({ muc: 'ke', chu: 1, id: id, title: '📦 ' + qlTen_(nv.ten) + ' xin sửa số kho', body: x.t + ', ngày ' + qlNgay_(x.ngay) + ': ' + String(x.sl).replace('.', ',') + ' → ' + String(sl).replace('.', ',') + ' ' + x.dv.toLowerCase() + '\nLý do: ' + ly }); return {};
  });
}
function keDuyet_(p) {
  return khoa_(function () {
    var y = keXinDs_().filter(function (z) { return z.id === String(p.id); })[0]; if (!y) throw new Error('Không thấy yêu cầu này.'); if (y.tt !== 'cho') return {};
    if (p.ok) keSuaDong_(keTim_(y.pid, y.t), y.moi, 'anh Đạt', 'duyệt sửa: ' + y.ly);
    kmTab_(KE_XIN, H_KE_XIN).getRange(y.row, 13, 1, 2).setValues([[p.ok ? 'ok' : 'khong', bayGio_()]]); return {};
  });
}
function keXoa_(p) { return khoa_(function () { keSuaDong_(keTim_(p.id, p.t), 0, 'anh Đạt', 'xóa'); return {}; }); }

/* --- cuối ngày --- */
function keGhiSk_(rows) { var sh = kmTab_(KE_KE, H_KE_KE); if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, H_KE_KE.length).setValues(rows); }
function keDay_(nv, p) {
  var c = keCai_(), ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 80); if (!ds.length) throw new Error('Chưa chọn món nào.');
  return khoa_(function () {
    keSach_(); var sk = keSuKien_(), co = {}; sk.forEach(function (e) { co[e.id] = 1; });
    var con = keCon_(c, sk), moc = kmTab_(KM_SO, H_KM_SO).getLastRow(), rows = [];
    ds.forEach(function (d) { var id = sqKiemId_(d.id); if (co[id]) return; var m = keMon_(nv, c, d.ke).m, n = keCan_(m, con[m.id]); if (!(n > 0)) return; rows.push([id, homNay_(), kmGio_(), m.id, keTen_(m), 'day', String(con[m.id]), String(n), String(kmR_(con[m.id] + n)), String(moc), nv.ten, bayGio_(), '']); });
    keGhiSk_(rows); return { n: rows.length };
  });
}
function keDayBo_(nv, p) {
  return khoa_(function () {
    var e = keSuKien_().filter(function (x) { return x.id === String(p.id) && !x.bo; })[0]; if (!e) return {};
    if (e.nguoi !== nv.ten) throw new Error('Món này ' + e.nguoi + ' tick, em không bỏ được.'); if (e.ngay !== homNay_()) throw new Error('Qua ngày rồi, không bỏ tick được.');
    kmTab_(KE_KE, H_KE_KE).getRange(e.row, 13).setValue(nv.ten + ' · ' + bayGio_()); return {};
  });
}
// đếm lại kệ: kệ thật ít hơn app = có bạn quên bấm → phần thiếu trừ kho, ghi tên người đếm
function keDem_(nv, p) {
  var c = keCai_(), ma = sqKiemId_(p.id), ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 80);
  return khoa_(function () {
    keSach_(); var sk = keSuKien_(); if (sk.some(function (e) { return e.id.indexOf(ma + '-') === 0; })) return { cu: true };
    var con = keCon_(c, sk), gio = kmGio_(), luc = bayGio_(), hn = homNay_(), xuat = [], ev = [];
    ds.forEach(function (d, i) {
      var z = keMon_(nv, c, d.ke), v = keSoMoi_(d.con), a = con[z.m.id]; if (a === null || v === a) return;
      if (v < a) xuat.push([ma + '-' + i, hn, gio, 'xuat', keBp_(nv), keTen_(z.m), String(kmR_(a - v)), keDv_(z.m), nv.ten, 'KE|' + z.m.id, 'đếm lại, có bạn quên bấm', luc, '']);
      ev.push([ma + '-' + i, hn, gio, z.m.id, keTen_(z.m), 'dem', String(a), String(v), String(v), '', nv.ten, luc, '']);
    });
    if (xuat.length) keThem_(xuat); var moc = String(kmTab_(KM_SO, H_KM_SO).getLastRow()); ev.forEach(function (r) { r[9] = moc; }); keGhiSk_(ev);
    return { n: ev.length, quen: xuat.length };
  });
}

/* --- lịch sử kho 1 ngày: ai cũng xem được --- */
function keLs_(p) {
  var hn = homNay_(), d = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) ? String(p.ngay) : hn, g = kmGoc_(), all = kmSo_(), du = {}, sd = {}, m = {}, out = [], khu = {}, c = keCai_();
  c.ds.forEach(function (x) { var k = keKhu_(c, x.khu); khu[x.id] = k ? k.id : ''; });
  g.items.forEach(function (x) { du[x.k] = x.cuoi; });
  if (!g.trong) all.filter(function (x) { return !x.bo && x.ngay > g.ngay && x.ngay <= d && x.k in du; }).sort(function (a, b) { var A = a.ngay + a.gio, B = b.ngay + b.gio; return A < B ? -1 : A > B ? 1 : a.row - b.row; }).forEach(function (x) { var t = du[x.k]; du[x.k] = x.loai === 'kiem' ? x.sl : kmR_(t + (x.loai === 'xuat' ? -x.sl : x.sl)); if (x.ngay === d) sd[x.row + '|' + x.id + '|' + x.k] = [t, du[x.k]]; });
  all.filter(function (x) { return x.ngay === d; }).forEach(function (x) {
    var key = x.id + '|' + x.k, o = m[key], z = keTach_(x); if (!o) { o = m[key] = { id: x.id, t: x.t, dv: x.dv, gio: x.gio, loai: x.loai, bp: x.bp, nguoi: x.nguoi, ghi: x.ghi, khu: z ? khu[z.ke] || 'khac' : '', sl: 0, cu: [] }; out.push(o); }
    if (x.bo) o.cu.push({ sl: x.sl, bo: x.bo.replace(/ #\S+/, '') }); else { o.sl = x.sl; o.song = 1; o.r = x.row; var s = sd[x.row + '|' + x.id + '|' + x.k]; if (s) { o.tu = s[0]; o.den = s[1]; } }
  });
  var xin = {}; keXinDs_().forEach(function (y) { if (y.ngay === d && (y.tt === 'cho' || y.tt === 'khong')) xin[y.pid + '|' + kmK_(y.t)] = { moi: y.moi, tt: y.tt }; });
  out.forEach(function (o) { var y = xin[o.id + '|' + kmK_(o.t)]; if (y) o.xin = y; });
  // tồn cuối ngày d của mỗi món (hôm nay: tồn hiện tại); ngày đã có file Sapo thì lấy số đã chốt
  if (!g.trong) { var chot = d < g.ngay ? kmLichSu_() : null; out.forEach(function (o) { var k = kmK_(o.t), z = d >= g.ngay ? du[k] : chot && chot.mon[k] && chot.mon[k].d[d] ? chot.mon[k].d[d].cuoi : null; if (z != null && z !== '') o.cuoi = kmR_(z); }); }
  return { ngay: d, homNay: hn, khu: c.khu, ds: out.sort(function (a, b) { return a.gio < b.gio ? 1 : a.gio > b.gio ? -1 : (b.r || 0) - (a.r || 0); }) };
}

/* --- gợi ý số nhập: 3 số khác nhau gần nhất của mỗi món --- */
function keGoi_() {
  var c = sqCacheGet_('ke_goi'), L; if (!c) { c = {}; L = kmLichSu_(); if (L) Object.keys(L.mon).forEach(function (k) { var o = L.mon[k].d, a = Object.keys(o).filter(function (d) { return o[d].them > 0; }).sort().reverse().slice(0, 8).map(function (d) { return [o[d].them, d, '']; }); if (a.length) c[k] = a; }); sqCachePut_('ke_goi', c, 1800); }
  var A = {}; kmSoThat_().forEach(function (x) { if (!x.bo && x.loai === 'lam') (A[x.k] = A[x.k] || []).push([x.sl, x.ngay, (/mua ([\d,.]+) ký/.exec(x.ghi) || [])[1] || '']); });
  var out = {}; Object.keys(c).concat(Object.keys(A)).forEach(function (k) { if (out[k]) return; var co = {}, app = (A[k] || []).slice().reverse(), ng = {}; app.forEach(function (a) { ng[a[1]] = 1; }); out[k] = app.concat((c[k] || []).filter(function (a) { return !ng[a[1]]; })).sort(function (a, b) { return a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0; }).filter(function (a) { if (co[a[0]]) return false; return co[a[0]] = 1; }).slice(0, 3); });
  return { goi: out };
}

/* --- anh Đạt chỉnh kệ --- */
function keChu_() {
  var c = keCai_(), g = kmGoc_(), con = keCon_(c), ton = kmTon_(g);
  return { gio: c.gio, khu: c.khu, ds: c.ds.map(function (m) { var o = m.kho && ton[kmK_(m.kho)]; return { id: m.id, kho: m.kho, ten: m.ten, dv: keDv_(m), khu: m.khu, muc: m.muc, buoc: m.buoc || 1, loc: m.loc || '', an: !!m.an, con: con[m.id], ton: o ? o.ton : null }; }), kho: g.items.map(function (x) { return { t: x.t, dv: x.dv, ban: x.nB > 0 }; }), xin: keXinCho_() };
}
function keXinCho_() { return keXinDs_().filter(function (y) { return y.tt === 'cho'; }).map(function (y) { delete y.row; return y; }); }
function keChuLuu_(p) {
  return khoa_(function () {
    keSach_(); var c = keCai_(), so = function (v) { var s = kmSo1_(v); return s > 0 && s < 100000 ? kmR_(s) : ''; };
    if (p.gio) { if (!/^\d{2}:\d{2}$/.test(p.gio)) throw new Error('Giờ không đúng.'); c.gio = p.gio; }
    if (p.khu) { var k = p.khu.id && keKhu_(c, p.khu.id), ten = chu_(p.khu.ten, 30); if (!ten) throw new Error('Thiếu tên khu.'); if (!k) { k = { id: 'k' + (c.khu.length + 1) + String(++c.n) }; c.khu.push(k); } k.ten = ten; k.ico = chu_(p.khu.ico, 8) || k.ico || '📦'; k.bp = p.khu.bp === 'pv' ? 'pv' : 'bep'; }
    if (p.mon) {
      var d = p.mon, m = d.id && c.ds.filter(function (x) { return x.id === d.id; })[0];
      if (!m) { var kho = d.kho ? kmTen_(kmGoc_(), d.kho) : null, t = chu_(d.ten, 60); if (!kho && !t) throw new Error('Thiếu tên món.'); var kh = d.khu, trung = c.ds.filter(function (x) { return x.khu === kh && kmK_(keTen_(x)) === kmK_(kho ? kho.t : t); })[0]; if (trung && !trung.an) throw new Error('Món này đã có trong khu đó rồi.'); if (trung) { m = trung; m.an = false; } else { m = { id: 'm' + (++c.n), kho: kho ? kho.t : '', ten: kho ? '' : t, dv: kho ? kho.dv : chu_(d.dv, 12), khu: kh, muc: '', buoc: 1, loc: '', dau: '', moc: 0 }; c.ds.push(m); } }
      if ('khu' in d) { if (!keKhu_(c, d.khu)) throw new Error('Chưa chọn khu.'); m.khu = d.khu; }
      if ('muc' in d) { var cu = m.muc; m.muc = so(d.muc); if (!(cu > 0) && m.muc > 0) { m.dau = m.muc; m.moc = kmTab_(KM_SO, H_KM_SO).getLastRow(); } }
      if ('buoc' in d) m.buoc = so(d.buoc) || 1; if ('loc' in d) m.loc = so(d.loc); if ('dv' in d && !m.kho) m.dv = chu_(d.dv, 12); if ('an' in d) m.an = !!d.an;
    }
    keCaiGhi_(c); return {};
  });
}
// sửa cả phiếu của ngày trước: chặn, phải xin
function keChan_(p) { if (p.id && kmSoThat_().some(function (x) { return x.id === String(p.id) && x.ngay < homNay_(); })) throw new Error('Phiếu ngày trước không tự sửa được, em bấm Xin sửa trong Lịch sử nhé.'); return p; }

KM_API.nv_km_lam = function (p) { return kmPhieuLuu_(sqNV_(p.pin), keChan_(p), 'lam'); };
KM_API.nv_km_xuat = function (p) { return kmPhieuLuu_(sqNV_(p.pin), keChan_(p), 'xuat'); };
KM_API.nv_ke = function (p) { return keXem_(sqNV_(p.pin)); };
KM_API.nv_ke_lay = function (p) { return keLay_(sqNV_(p.pin), p); };
KM_API.nv_ke_tru = function (p) { return keTru_(sqNV_(p.pin), p); };
KM_API.nv_ke_day = function (p) { return keDay_(sqNV_(p.pin), p); };
KM_API.nv_ke_day_bo = function (p) { return keDayBo_(sqNV_(p.pin), p); };
KM_API.nv_ke_dem = function (p) { return keDem_(sqNV_(p.pin), p); };
KM_API.nv_ke_ls = function (p) { var nv = sqNV_(p.pin), r = keLs_(p); if (cgVai_(nv) !== 'ql') r.ds = r.ds.filter(function (x) { return x.nguoi === nv.ten; }); return r; };   // nhân viên chỉ xem việc của mình, quản lý xem hết
KM_API.nv_ke_sua = function (p) { return keSua_(sqNV_(p.pin), p); };
KM_API.nv_ke_xin = function (p) { return keXin_(sqNV_(p.pin), p); };
KM_API.nv_ke_goi = function (p) { sqNV_(p.pin); return keGoi_(); };
// mở màn kho: gom các lệnh chỉ đọc vào một lần gọi, một bảng lỗi thì các bảng khác vẫn có số
KM_API.nv_km_mo = function (p) {
  sqNV_(p.pin); var k = {}; (Array.isArray(p.ds) ? p.ds : []).slice(0, 8).forEach(function (n) { if (['nv_km_dau', 'nv_ke', 'nv_ke_goi', 'nv_nuoc', 'nv_chai', 'nv_cg'].indexOf(n) < 0) return; try { k[n] = KM_API[n]({ pin: p.pin }); } catch (e) { k[n] = { loi: String(e && e.message || e) }; } });
  return { k: k };
};
KM_API.chu_ke = function (p) { sqChu_(p.pass); return keChu_(); };
KM_API.chu_ke_luu = function (p) { sqChu_(p.pass); keChuLuu_(p); return keChu_(); };
KM_API.chu_ke_ls = function (p) { sqChu_(p.pass); var r = keLs_(p); r.xin = keXinCho_(); return r; };
KM_API.chu_ke_xoa = function (p) { sqChu_(p.pass); return keXoa_(p); };
KM_API.chu_ke_duyet = function (p) { sqChu_(p.pass); return keDuyet_(p); };

/* ======================= BÁN TRỪ KHO (24/12/2026) =======================
 * Bảng SQ_KhoBan: bán 1 phần món nào thì trừ món gì trong kho, bao nhiêu (đúng liên kết trên Sapo). Số lượng chỉ nằm trong Sheet, không ghi trong mã.
 * Ngày nào Sơn chỉ gửi số bán (không gửi file kho Sapo) thì app tự tạo dòng kho của ngày đó trong DH_Kho: đầu = cuối hôm trước, bán = số phần × bảng này.
 * Cột nhập / xuất của dòng tự tạo để 0; phiếu trong app được cộng trừ ở kmBu_ như bình thường. Có file kho Sapo thì file đó thay dòng tự tạo.
 */
var KB_TAB = 'SQ_KhoBan', H_KB = ['Món bán', 'Món trong kho', 'Bán 1 phần trừ (đơn vị kho)', 'Nguồn', 'Lúc'], KB_LUC = 'app tự trừ', _KB = null;
function kbK_(s) { return khongDau_(s).replace(/,/g, '.').replace(/\s*([()])\s*/g, '$1').replace(/[.\s]+$/, '').replace(/\s+/g, ' ').trim(); }
function kbDs_() { return _KB || (_KB = kmDoc_(KB_TAB, H_KB).map(function (r) { return { mon: String(r[0]), m: kbK_(r[0]), nvl: String(r[1]), k: kmK_(r[1]), sl: kmSo1_(r[2]) || 0, src: String(r[3]) }; }).filter(function (x) { return x.m && x.k && x.sl > 0; })); }
function kbGhi_(rows) { var sh = kmTab_(KB_TAB, H_KB), n = sh.getLastRow(), luc = bayGio_(); if (n > 1) sh.getRange(2, 1, n - 1, H_KB.length).clearContent(); if (rows.length) sh.getRange(2, 1, rows.length, H_KB.length).setValues(rows.map(function (x) { return [x.mon, x.nvl, String(x.sl), x.src || 'anh', luc]; })); _KB = null; }
function kbTinh_(mon) { var m = {}, o = {}; (mon || []).forEach(function (x) { var k = kbK_(x.ten); m[k] = (m[k] || 0) + so_(x.sl); }); kbDs_().forEach(function (r) { if (m[r.m]) o[r.k] = kmR_((o[r.k] || 0) + m[r.m] * r.sl); }); return o; }
function kbThem_(ds) { var co = {}, them = kmProp_('KM_KHO_THEM', []); ds.forEach(function (a) { co[kmK_(a[0])] = 1; }); return ds.concat(them.filter(function (x) { return !co[kmK_(x.t)]; }).map(function (x) { return [x.t, x.dv, 0, 0, 0, 0, 0, 0]; })); }
// tạo lại dòng kho tự trừ từ ngày `tu` trở đi (gọi trong khoa_)
function kbTao_(tu) {
  if (!kbDs_().length) return 0; if (tu < KM_BATDAU) tu = KM_BATDAU;
  var sh = sqTabKho_(), kho = {}, truoc = null, mon = {}, n = 0;
  sqKhoMeta_().forEach(function (x) { if (x.loai !== 'kho') return; kho[x.ngay] = x; if (x.ngay < tu && (!truoc || x.ngay > truoc.ngay)) truoc = x; });
  if (!truoc) return 0;
  sqSapoRows_().forEach(function (x) { if (x.loai === 'mon' && x.ngay >= tu) mon[x.ngay] = x.d.mon || []; });
  var doc = function (x) { return sqKhoMon_(sqJ_(String(sh.getRange(x.row, 5).getValue() || ''), [])); }, cu = doc(truoc), ng = {};
  Object.keys(kho).concat(Object.keys(mon)).forEach(function (d) { if (d >= tu) ng[d] = 1; });
  Object.keys(ng).sort().forEach(function (d) {
    var x = kho[d]; if (x && x.luc.indexOf(KB_LUC) !== 0) { var that = doc(x), du = kbThem_(that); if (du.length > that.length) sh.getRange(x.row, 5).setValue(JSON.stringify(du)); cu = du; return; }
    if (!mon[d]) { if (x) cu = doc(x); return; }
    var b = kbTinh_(mon[d]), moi = kbThem_(cu).map(function (a) { var v = b[kmK_(a[0])] || 0; return [a[0], a[1], a[7], v ? -v : 0, 0, 0, a[6], kmR_(a[7] - v)]; }), s = JSON.stringify(moi);
    if (!x || JSON.stringify(doc(x)) !== s) { sh.getRange(x ? x.row : sh.getLastRow() + 1, 1, 1, 6).setValues([[d, 'kho', d, '1', s, KB_LUC + ' · ' + bayGio_()]]); n++; }
    cu = moi;
  });
  _KM_LS = null; _KM_BU = null; try { CacheService.getScriptCache().removeAll(['km_goc', 'km_dv', 'ke_goi', 'cg_ban']); } catch (e) { }
  return n;
}
// so số app tự trừ với cột "bán" trong file kho Sapo, những ngày có đủ hai file
function kbSo_(p) {
  var n = Math.min(40, Math.max(1, so_(p.n) || 14)), tu = congNgay_(homNay_(), -n), sh = sqTabKho_(), mon = {}, o = {}, ngays = [], co = {};
  kbDs_().forEach(function (r) { co[r.k] = 1; });
  sqSapoRows_().forEach(function (x) { if (x.loai === 'mon' && x.ngay >= tu) mon[x.ngay] = x.d.mon || []; });
  sqKhoMeta_().forEach(function (x) { if (x.loai !== 'kho' || x.ngay < tu || !mon[x.ngay] || x.luc.indexOf(KB_LUC) === 0) return; ngays.push(x.ngay); var b = kbTinh_(mon[x.ngay]);
    sqKhoMon_(sqJ_(String(sh.getRange(x.row, 5).getValue() || ''), [])).forEach(function (a) { var k = kmK_(a[0]), v = b[k] || 0, s = -a[3]; if (!v && !s && !co[k]) return; var y = o[k] || (o[k] = { t: a[0], dv: a[1], app: 0, sapo: 0, ng: [] }); y.app = kmR_(y.app + v); y.sapo = kmR_(y.sapo + s); if (Math.abs(v - s) > 0.011) y.ng.push([x.ngay, v, s]); }); });
  return { ngays: ngays.sort(), items: Object.keys(o).map(function (k) { return o[k]; }).sort(function (a, b) { return b.ng.length - a.ng.length || a.t.localeCompare(b.t); }) };
}
function kbSl_(v) { var s = kmSo1_(v); if (!(s > 0) || s > 10000) throw new Error('Số lượng trừ không đúng.'); return Math.round(s * 1e5) / 1e5; }
function kbNap_(p) { var g = kmGoc_(), rows = (Array.isArray(p.ds) ? p.ds : []).slice(0, 600).map(function (d) { return { mon: chu_(d.mon, 80), nvl: kmTen_(g, d.nvl).t, sl: kbSl_(d.sl), src: chu_(p.src, 10) || 'Sapo' }; }); if (!rows.length) throw new Error('Chưa có dòng nào.'); return khoa_(function () { kbGhi_(rows); return { n: rows.length }; }); }
function kbLuu_(p) {
  var mon = chu_(p.mon, 80), m = kbK_(mon), g = kmGoc_(); if (!m) throw new Error('Thiếu tên món.'); var co = {};
  var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 20).map(function (d) { var x = kmTen_(g, d.nvl); if (co[x.k]) throw new Error(x.t + ' bị chọn 2 lần.'); co[x.k] = 1; return { mon: mon, nvl: x.t, sl: kbSl_(d.sl), src: 'anh' }; });
  return khoa_(function () { _KB = null; kbGhi_(kbDs_().filter(function (x) { return x.m !== m; }).concat(ds)); return { n: ds.length }; });
}
function kbKhoThem_(p) {
  var t = chu_(p.ten, 70), dv = chu_(p.dv, 15); if (!t || !dv) throw new Error('Gõ tên món và đơn vị.');
  return khoa_(function () {
    if (kmGoc_().items.some(function (x) { return x.k === kmK_(t); })) throw new Error('Kho đã có món này.');
    var ds = kmProp_('KM_KHO_THEM', []).filter(function (x) { return kmK_(x.t) !== kmK_(t); }); ds.push({ t: t, dv: dv }); kmPropGhi_('KM_KHO_THEM', ds);
    var x = sqKhoMeta_().filter(function (y) { return y.loai === 'kho'; }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; })[0], c = sqTabKho_().getRange(x.row, 5); c.setValue(JSON.stringify(kbThem_(sqKhoMon_(sqJ_(String(c.getValue() || ''), [])))));
    try { CacheService.getScriptCache().removeAll(['km_goc', 'km_dv']); } catch (e) { } return {};
  });
}
KM_API.chu_kb_nap = function (p) { sqChu_(p.pass); return kbNap_(p); };
KM_API.chu_kb_luu = function (p) { sqChu_(p.pass); return kbLuu_(p); };
KM_API.chu_kb_so = function (p) { sqChu_(p.pass); return kbSo_(p); };
KM_API.chu_kb_kho_them = function (p) { sqChu_(p.pass); return kbKhoThem_(p); };


/* ======================= MỖI MÓN MỘT CỬA VÀO KHO + TỦ CHÂN GÀ (25/12/2026) =======================
 *  · Món có trong KM_NT (màn "Nhập vào") và chân gà: bếp / phục vụ đếm rồi nhập. Hóa đơn, hóa đơn quen, phiếu đi chợ có món đó chỉ ghi tiền, KHÔNG cộng kho.
 *  · Món trong KM_HD (bánh đa, sữa chua): vào bằng 1 trong 2 cửa, nhập tay hoặc hóa đơn, có cả hai thì chỉ tính một lần (kmHdGop_).
 *  · Món còn lại (tạp hóa, gia vị, bao bì…): chỉ vào kho theo hóa đơn, nhân viên không nhập tay được.
 *  · Màn nhập của nhân viên lấy đúng danh sách này, thêm món chỉ sửa một chỗ. th = 1 thùng mấy lon, r/rd = quy đổi để xem.
 */
var KM_NT = [
  { id: 'ga', bp: 'bep', ten: 'Gà, vịt, sụn', ic: '🐔', m: [['ga nguyen con', '', '🐔'], ['ga dot', '', '🔥'], ['ga lau', '', '🍲'], ['sun', 'Sụn gà', '🦴'], ['dui ga', '', '🍗'], ['dui vit', '', '🦆']] },
  { id: 'bo', bp: 'bep', ten: 'Bò, heo, cá, hến', ic: '🥩', m: [['bo nhung', '', '🥩'], ['bo goi', '', '🥗'], ['bo met', '', '🥩'], ['thit heo', '', '🐷'], ['ca dieu hong', '', '🐟'], ['ca loc quay me', '', '🐟'], ['hen', '', '🐚']] },
  { id: 'nau', bp: 'bep', ten: 'Vịt nấu, cà ri', ic: '🍛', m: [['vit nau chao', '', '🦆'], ['vit nau tieu', '', '🦆'], ['vit om', '', '🦆'], ['cari ga ( banh mi, com, bun )', 'Cà ri gà', '🍛']] },
  { id: 'pt', bp: 'bep', ten: 'Hàng Phan Thiết', ic: '🦑', m: [['ca trich', 'Chả cuốn cá trích', '🐟', { r: 50, rd: 'cuốn' }], ['rang muc', '', '🦑'], ['trung muc', 'Trứng mực trắng', '🥚', { r: 0.5, rd: 'kg' }], ['mam nem chai 350ml', 'Mắm nêm', '🍾']] },
  { id: 'nem', bp: 'bep', ten: 'Nem, chả, mộc', ic: '🍢', m: [['nem', '', '🍢'], ['cha', '', '🍥'], ['moc', '', '🍡']] },
  { id: 'lau', bp: 'bep', ten: 'Nước lẩu, xôi', ic: '🍲', m: [['nuoc lau chao', '', '🍲'], ['nuoc lau thom', '', '🍍'], ['xoi chien', '', '🍚']] },
  { id: 'kem', bp: 'pv', ten: 'Flan, kem, sữa chua', ic: '🍮', m: [['banh flan', '', '🍮'], ['kem chuoi tuoi tho', 'Kem chuối', '🍌'], ['sua chua pho mai da lat', 'Sữa chua', '🥛']] },
  { id: 'banh', bp: 'pv', ten: 'Bánh đa, bánh tráng', ic: '🍘', m: [['banh da', '', '🍘'], ['banh trang', '', '🫓']] },
  { id: 'nuoc', bp: 'pv', ten: 'Nước ngọt, nước suối', ic: '🥤', m: [['pepsi', '', '🥤', { th: 28 }], ['7 up', '', '🥤', { th: 28 }], ['mirinda xa xi', '', '🥤', { th: 28 }], ['sting', '', '🥤', { th: 28 }], ['nuoc suoi', '', '💧', { th: 24 }]] },
  { id: 'bia', bp: 'pv', ten: 'Bia', ic: '🍺', m: [['tiger bac', '', '🍺', { th: 24 }], ['tiger nau', '', '🍺', { th: 24 }], ['sai gon special', '', '🍺', { th: 24 }], ['strongbow', '', '🍏', { th: 24 }]] }
];
var CG_LOAI = [{ id: 'cs', k: 'chan sa', ten: 'Chân sả ớt' }, { id: 'rt', k: 'rut thai', ten: 'Rút Thái' }, { id: 'rs', k: 'rut sa', ten: 'Rút sả ớt' }, { id: 'ct', k: 'chan thai', ten: 'Chân Thái' }], _KM_TAY = null;
function kmTayDs_() { if (_KM_TAY) return _KM_TAY; var o = {}; KM_NT.forEach(function (g) { g.m.forEach(function (m) { o[m[0]] = 1; }); }); CG_LOAI.forEach(function (l) { o[l.k] = 1; }); return _KM_TAY = o; }
function kmGoi_(k) { return String(k || '').replace(/\s*\(gia thuong\)$/, ''); }
// món nằm trong KM_NT cho phục vụ thấy, nhưng thu ngân nhập hóa đơn là tự cộng kho, tính từ ngày ghi ở đây (hóa đơn cũ hơn giữ nguyên, khỏi cộng 2 lần)
var KM_HD = { 'sua chua pho mai da lat': KM_BATDAU, 'banh da': '2026-12-30' };
function kmTay_(k, ngay) { k = kmGoi_(k); return !!kmTayDs_()[k] && !(KM_HD[k] && (ngay || homNay_()) >= KM_HD[k]); }
function kmNt_() { return KM_NT.map(function (g) { var o = {}; Object.keys(g).forEach(function (q) { o[q] = g[q]; }); o.m = g.m.map(function (m) { return KM_HD[m[0]] && !kmTay_(m[0]) ? [m[0], m[1], m[2], { hd: 1 }] : m; }); return o; }); }
function cgK_(k) { return CG_LOAI.filter(function (l) { return l.k === kmGoi_(k); })[0] || null; }

/* Tủ chân gà: tab SQ_TuCG, mỗi lần bấm một dòng, dòng cũ không xóa, sửa thì ghi lại trong cột Chi tiết.
 *  nhap = bếp nhập (cộng kho) · lay = phục vụ lấy lên (chỉ chuyển tủ, kho không đổi) · kiem = cân lại.
 *  Tủ phục vụ = số cân gần nhất + lấy lên − bán từng ngày. Đếm trước 10:30 thì bán trong ngày đó vẫn trừ (giống kiểm kê kho).
 *  Nhập bù: Ngày = ngày làm túi, ct.bu = ngày bấm. Kho chung cộng vào ngày bấm (sổ kho cũ đã chốt), tủ cộng vào đúng túi ngày cũ.
 *  1 ký ra mấy phần: cột "1 ký = ? đv kho" trong tab SQ_KhoMonThem. */
var CG_TAB = 'SQ_TuCG', H_CG = ['ID', 'Ngày', 'Giờ', 'Loại', 'Món', 'Bịch ngày', 'Kg', 'Người', 'Vai', 'Chi tiết (JSON)', 'Tạo lúc'];
function cgR_(v) { return Math.round(v * 1000) / 1000; }   // tới từng gram
function cgVai_(nv) { var v = kmK_(nv.vai); return /quan ly|\bchu\b/.test(v) ? 'ql' : /thu ngan|ke toan/.test(v) ? 'tn' : /phuc vu/.test(v) && !/bep/.test(v) ? 'pv' : 'bep'; }
function cgDoc_(ca) { return kmDoc_(CG_TAB, H_CG).map(function (r, i) { return { row: i + 2, id: String(r[0]), ngay: chuanNgay_(r[1]), gio: String(r[2]), loai: String(r[3]), l: String(r[4]), lo: r[5] ? chuanNgay_(r[5]) : '', kg: kmSo1_(r[6]) || 0, ai: String(r[7]), vai: String(r[8]), ct: sqJ_(String(r[9] || ''), {}) || {} }; }).filter(function (x) { return x.id && (ca || x.loai !== 'can'); }); }   // 'can' = phục vụ gửi số cân, quản lý chưa duyệt
function cgBam_(x) { return x.ct.bu || x.ngay; }   // ngày bấm máy
function cgGhi_(x) { return (x.ct.bu ? 'bù túi ngày ' + x.ngay.slice(8) + '/' + x.ngay.slice(5, 7) + ', ' : '') + cgChu_(x.kg); }
function cgSoXin_() { return cgDoc_().filter(function (x) { return x.ct.xin && x.ct.xin.tt === 'cho'; }).length; }
function cgLoai_(id) { var l = CG_LOAI.filter(function (x) { return x.id === id; })[0]; if (!l) throw new Error('Chưa chọn loại chân gà.'); return l; }
function cgHs_() { var them = kmMonThem_(), o = {}; CG_LOAI.forEach(function (l) { o[l.id] = kmKy_({ k: l.k, dv: 'phan' }, them) || 4; }); return o; }
function cgBan_() {   // {loại: {ngày: số phần bán}}
  var c = sqCacheGet_('cg_ban'); if (c) return c; c = {}; var L = kmLichSu_();
  CG_LOAI.forEach(function (l) { c[l.id] = {}; var o = L && L.mon[l.k]; if (o) Object.keys(o.d).forEach(function (d) { if (o.d[d].ban > 0) c[l.id][d] = o.d[d].ban; }); });
  sqCachePut_('cg_ban', c, 1800); return c;
}
function cgBanTinh_(moc, dau, d) { return moc ? d > moc.ngay || (d === moc.ngay && moc.gio < '10:30') : d >= dau; }
// số trong tủ tới hết ngày `den`
function cgTinh_(rows, ban, hs, den) {
  var o = {};
  CG_LOAI.forEach(function (l) {
    var lo = {}, pv = 0, dau = '', moc = null;
    rows.forEach(function (x) {
      if (x.l !== l.id || x.ngay > den) return; dau = dau || cgBam_(x);
      if (x.loai === 'nhap') lo[x.ngay] = cgR_((lo[x.ngay] || 0) + x.kg);
      else if (x.loai === 'lay') { lo[x.lo] = cgR_((lo[x.lo] || 0) - x.kg); pv = cgR_(pv + x.kg); }
      else if (x.loai === 'kiem') (x.ct.ds || []).forEach(function (c) { if (c.n === 'pv') { pv = c.con; moc = { ngay: x.ngay, gio: x.gio }; } else lo[c.n] = c.con; });
    });
    if (dau) Object.keys(ban[l.id] || {}).forEach(function (d) { if (d <= den && cgBanTinh_(moc, dau, d)) pv -= ban[l.id][d] / hs[l.id]; });
    Object.keys(lo).forEach(function (d) { if (!lo[d]) delete lo[d]; });
    var bep = 0; Object.keys(lo).forEach(function (d) { bep += lo[d]; });
    o[l.id] = { lo: lo, bep: cgR_(bep), pv: cgR_(pv), can: !!moc };
  });
  return o;
}
function cgXem_(nv, p) {
  var rows = cgDoc_(), ban = cgBan_(), hs = cgHs_(), hn = homNay_(), den = /^\d{4}-\d{2}-\d{2}$/.test(String(p.den || '')) && p.den < hn ? p.den : hn, ngays = {}, dau = rows.length ? cgBam_(rows[0]) : hn, out = [];
  rows.forEach(function (x) { if (x.ngay <= den) ngays[x.ngay] = 1; }); CG_LOAI.forEach(function (l) { Object.keys(ban[l.id]).forEach(function (d) { if (d >= dau && d <= den && rows.length) ngays[d] = 1; }); }); if (den === hn) ngays[hn] = 1;
  var ds = Object.keys(ngays).sort().reverse();
  ds.slice(0, 5).forEach(function (d) {
    var b = {}; CG_LOAI.forEach(function (l) { if (ban[l.id][d] > 0) b[l.id] = cgR_(ban[l.id][d] / hs[l.id]); });
    out.push({ d: d, ban: b, con: cgTinh_(rows, ban, hs, d), so: rows.filter(function (x) { return x.ngay === d; }).map(cgGon_) });
  });
  return { ten: nv.ten, vai: cgVai_(nv), homNay: hn, hs: hs, tu: cgTinh_(rows, ban, hs, hn), ngay: out, truoc: ds.length > 5 ? ds[5] : '', xin: rows.filter(function (x) { return x.ct.xin && x.ct.xin.tt === 'cho'; }).map(cgGon_), bu: rows.filter(function (x) { return x.ct.bu === hn; }).map(cgGon_) };
}
function cgGon_(x) { return { id: x.id, d: x.ngay, g: x.gio, k: x.loai, l: x.l, n: x.lo, kg: x.kg, ai: x.ai, ct: x.ct.ds || null, ls: x.ct.sua || null, xin: x.ct.xin || null, bu: x.ct.bu || '' }; }
function cgKg_(v, duoc0) { var s = kmSo1_(v); if (s === '' || s < 0 || (!duoc0 && !(s > 0)) || s > 50) throw new Error('Số ký không đúng.'); return cgR_(s); }
function cgDu_(rows, l, ngay) { var o = cgTinh_(rows, {}, cgHs_(), '9999-12-31')[l].lo, am = Object.keys(o).filter(function (d) { return o[d] < 0; })[0]; if (am) throw new Error('Tủ bếp ngày ' + am.slice(8) + '/' + am.slice(5, 7) + ' không đủ số này.'); }
function cgTong_(rows, l) { var o = cgTinh_(rows, {}, cgHs_(), '9999-12-31')[l]; return o.bep + o.pv; }
function cgThem_(x) { var sh = kmTab_(CG_TAB, H_CG); sh.getRange(sh.getLastRow() + 1, 1, 1, H_CG.length).setValues([[x.id, x.ngay, x.gio, x.loai, x.l, x.lo || '', String(x.kg), x.ai, x.vai, JSON.stringify(x.ct || {}), bayGio_()]]); }
function cgKho_(id, ngay, loai, l, kg, ai, ghi) {   // ghi sang sổ kho chung, đơn vị kho (phần)
  var k = cgLoai_(l).k, x = kmGoc_().items.filter(function (y) { return kmGoi_(y.k) === k; })[0]; if (!x) throw new Error('Kho chưa có món này.');
  kmGhi_({ id: 'CG-' + id, ngay: ngay, loai: loai, bp: 'bep', nguoi: ai, ghi: ghi, ep: true, ds: kg || loai === 'kiem' ? [{ t: x.t, k: x.k, sl: kmR_(kg * cgHs_()[l]), dv: x.dv }] : [] });
}
function cgChu_(kg) { return String(Math.round(kg * 100) / 100).replace('.', ',') + ' kg'; }
function cgViec_(nv, p, loai) {
  var id = sqKiemId_(p.id), l = cgLoai_(p.l).id, v = cgVai_(nv), hn = homNay_();
  if (loai === 'nhap' && v === 'pv') throw new Error('Phần này để bếp nhập.'); if (loai === 'lay' && v === 'bep') throw new Error('Phần này để phục vụ lấy.'); if (loai === 'kiem' && v !== 'ql') throw new Error('Chỉ quản lý được kiểm kê tủ.');
  return khoa_(function () {
    var rows = cgDoc_(); if (rows.some(function (x) { return x.id === id; })) return {};   // gửi lại do mạng: không ghi hai lần
    var x = { id: id, ngay: hn, gio: kmGio_(), loai: loai, l: l, ai: nv.ten, vai: v, kg: 0, lo: '', ct: {} };
    if (loai === 'kiem') {
      var ban = cgBan_(), hs = cgHs_(), nay = cgTinh_(rows, ban, hs, hn)[l], co = {}, d = 0;
      x.ct.ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 60).map(function (c) { var n = String(c.n); if (n !== 'pv' && (!/^\d{4}-\d{2}-\d{2}$/.test(n) || n > hn)) throw new Error('Ngày trên bịch không đúng.'); if (co[n]) throw new Error('Một ngày ghi hai lần.'); co[n] = 1; var con = cgKg_(c.con, true), may = n === 'pv' ? nay.pv : nay.lo[n] || 0; d += con - may; return { n: n, may: may, con: con }; });
      if (!x.ct.ds.length) throw new Error('Chưa cân tủ nào.'); x.kg = cgR_(d); var sau = cgTinh_(rows.concat([x]), ban, hs, hn)[l];
      // có cân tủ phục vụ: chốt lại tổng kho; chỉ cân tủ bếp: cộng trừ phần chênh
      if (co.pv) { var tong = x.ct.ds.filter(function (c) { return c.n === 'pv'; })[0].con + sau.bep; cgKho_(id, hn, 'kiem', l, tong, nv.ten, 'cân tủ chân gà'); }
      else if (x.kg) cgKho_(id, hn, x.kg > 0 ? 'lam' : 'xuat', l, Math.abs(x.kg), nv.ten, 'cân tủ chân gà');
    } else {
      if (loai === 'nhap' && p.ngay && String(p.ngay) !== hn) {
        var ng = String(p.ngay); if (!/^\d{4}-\d{2}-\d{2}$/.test(ng) || ng > hn || ng < congNgay_(hn, -30)) throw new Error('Chỉ nhập bù được trong 30 ngày gần đây.');
        x.ngay = ng; x.ct.bu = hn;
      }
      x.kg = cgKg_(p.kg); if (loai === 'lay') { x.lo = String(p.lo || ''); if (!/^\d{4}-\d{2}-\d{2}$/.test(x.lo)) throw new Error('Chưa chọn bịch ngày nào.'); }
      cgDu_(rows.concat([x]), l); if (loai === 'nhap') cgKho_(id, hn, 'lam', l, x.kg, nv.ten, cgGhi_(x));
    }
    cgThem_(x); return {};
  });
}
function cgDoiSo_(rows, x, moi) {   // đổi số một dòng cũ rồi chỉnh kho theo đúng phần tủ thay đổi
  var t0 = cgTong_(rows, x.l), cu = x.kg; x.kg = moi; cgDu_(rows, x.l); var c = cgR_(cgTong_(rows, x.l) - t0), n = (x.ct.sua || []).length;
  if (x.loai === 'nhap' && c === cgR_(moi - cu)) cgKho_(x.id, cgBam_(x), 'lam', x.l, moi, x.ai, cgGhi_(x));
  else if (c) cgKho_(x.id + '-S' + n, homNay_(), c > 0 ? 'lam' : 'xuat', x.l, Math.abs(c), x.ai, 'sửa số tủ chân gà');
  try { CacheService.getScriptCache().remove('km_goc'); } catch (e) { }   // ngày đã chốt Sapo thì số gốc phải tính lại
}
function cgLuuCt_(x) { kmTab_(CG_TAB, H_CG).getRange(x.row, 7, 1, 4).setValues([[String(x.kg), x.ai, x.vai, JSON.stringify(x.ct)]]); }
function cgTuiChu_(l, kg) { var t = Math.round(4000 / cgHs_()[l]), g = Math.round(kg * 1000), n = Math.floor((g + 2) / t), e = g - n * t; return [n ? n + ' túi' : '', e > 2 ? e + ' g' : ''].filter(String).join(' + ') || '0'; }   // 1 túi = 4 phần, giống tucg.js
function cgBaoSua_(nv, x, tu, den, ly, cho) { var v = cgVai_(nv); if (v === 'ql') return;
  qlBao_({ muc: 'cg', id: 'cg-' + x.id, title: '🍗 ' + qlTen_(nv.ten) + (cho ? ' xin sửa' : ' đã sửa') + ' chân gà ngày ' + qlNgay_(x.ngay), body: cgLoai_(x.l).ten + (x.loai === 'lay' ? ', lần lấy' : '') + ': ' + cgTuiChu_(x.l, tu) + ' → ' + cgTuiChu_(x.l, den) + '\n' + (cho ? 'Cần duyệt. ' : '') + 'Lý do: ' + ly }); }
// sửa lần NHẬP trong 30 ngày: ai được nhập thì sửa thẳng, khỏi chờ duyệt (anh Đạt chốt 26/12/2026), lưu trong ct.sua và báo quản lý. Lần LẤY đã qua ngày vẫn chờ duyệt.
function cgSua_(nv, p) {
  var moi = cgKg_(p.moi, true), ly = chu_(p.ly, 120), v = cgVai_(nv); if (!ly) throw new Error('Ghi giúp lý do.');
  return khoa_(function () {
    var rows = cgDoc_(), x = rows.filter(function (y) { return y.id === String(p.id); })[0]; if (!x || x.loai === 'kiem') throw new Error('Không thấy dòng này.');
    if (v === 'bep' && x.loai !== 'nhap') throw new Error('Bếp chỉ sửa được lần nhập.'); if (v === 'pv' && x.loai !== 'lay') throw new Error('Phục vụ chỉ sửa được lần lấy.');
    var tuDo = x.loai === 'nhap' && x.ngay >= congNgay_(homNay_(), -30); if (!tuDo && x.ct.xin && x.ct.xin.tt === 'cho') throw new Error('Dòng này đang chờ quản lý duyệt.'); if (moi === x.kg) return {};
    if (!tuDo && cgBam_(x) !== homNay_() && v !== 'ql') { var cu = x.kg; x.kg = moi; cgDu_(rows, x.l); x.kg = cu; x.ct.xin = { ai: nv.ten, moi: moi, ly: ly, luc: bayGio_(), tt: 'cho' }; cgLuuCt_(x); cgBaoSua_(nv, x, x.kg, moi, ly, 1); return {}; }
    var tu = x.kg; (x.ct.sua = x.ct.sua || []).push({ ai: nv.ten, luc: bayGio_(), tu: tu, den: moi, ly: ly }); cgDoiSo_(rows, x, moi); delete x.ct.xin; cgLuuCt_(x); cgBaoSua_(nv, x, tu, moi, ly); return {};
  });
}
function cgDuyet_(nv, p) {
  if (cgVai_(nv) !== 'ql') throw new Error('Chỉ quản lý được duyệt.');
  return khoa_(function () {
    var rows = cgDoc_(), x = rows.filter(function (y) { return y.id === String(p.id); })[0], z = x && x.ct.xin; if (!z || z.tt !== 'cho') return {};
    if (p.ok) { (x.ct.sua = x.ct.sua || []).push({ ai: z.ai, luc: bayGio_(), tu: x.kg, den: z.moi, ly: z.ly, duyet: nv.ten }); cgDoiSo_(rows, x, z.moi); delete x.ct.xin; } else { z.tt = 'khong'; z.boi = nv.ten; }
    cgLuuCt_(x); return {};
  });
}
[['', function (nv) { return nv; }], ['_nhap', function (nv, p) { cgViec_(nv, p, 'nhap'); }], ['_lay', function (nv, p) { cgViec_(nv, p, 'lay'); }], ['_kiem', function (nv, p) { cgViec_(nv, p, 'kiem'); }], ['_sua', cgSua_], ['_duyet', cgDuyet_]].forEach(function (a) {
  KM_API['nv_cg' + a[0]] = function (p) { var nv = sqNV_(p.pin); a[1](nv, p); return cgXem_(nv, p); };
  KM_API['chu_cg' + a[0]] = function (p) { sqChu_(p.pass); var nv = { ten: 'anh Đạt', vai: 'Chủ quán' }; a[1](nv, p); return cgXem_(nv, p); };
});

/* ======================= KIỂM KÊ CHUNG · CÂN CHÂN GÀ BUỔI TỐI (29/12/2026, anh Đạt duyệt mẫu) =======================
 *  · 3 phần: bếp (chức năng kiemke), phục vụ (kiempv), dụng cụ (kiemdc). Quản lý và anh Đạt kiểm được hết. Bấm lưu là số đổi liền, món lệch phải có lý do.
 *  · Mỗi lần lưu một dòng trong SQ_KhoKiem, cột Ghi chú bắt đầu bằng "KK|", không xóa. Kiểm lại = lưu lần mới.
 *  · Cân chân gà buổi tối: phục vụ gửi số cân tủ phục vụ (dòng loại "can" trong SQ_TuCG, chưa tính vào tủ). Quản lý duyệt thì chính dòng đó thành "kiem",
 *    giữ đúng ngày giờ lúc cân, nên các lần lấy lên sau đó vẫn được cộng tiếp. Ngày đó chưa có số bán thì chưa so được, chưa cho duyệt. */
var KK_TEN = { bep: 'bếp', pv: 'phục vụ', dc: 'dụng cụ' }, KK_CN = { bep: 'kiemke', pv: 'kiempv', dc: 'kiemdc' };
var KK_LY = { kho: ['Quên nhập', 'Quên lấy ra', 'Hư chưa ghi', 'Kiểm nhầm lần trước', 'Không rõ'], dc: ['Bể chưa báo', 'Mất', 'Mua thêm chưa nhập', 'Kiểm nhầm lần trước', 'Không rõ'], cg: ['Múc dư tay', 'Múc thiếu tay', 'Bán chưa bấm máy', 'Quên ghi lấy lên', 'Mất', 'Cân nhầm', 'Không rõ'] };
function kkQuyen_(nv) { var ql = cgVai_(nv) === 'ql'; return ['bep', 'pv', 'dc'].filter(function (b) { return ql || (nv.chucNang || []).indexOf(KK_CN[b]) >= 0; }); }
function kkCan_(nv) { var v = cgVai_(nv); return v === 'ql' || v === 'pv'; }
function kkSach_() { _KM_SO = null; _KM_SO2 = null; _KM_BU = null; _KM_LS = null; try { CacheService.getScriptCache().remove('km_goc'); } catch (e) { } }
// món kho thuộc bên nào: theo nhóm hàng; món chỉ nằm trên kệ một bên thì theo kệ đó
function kkBen_(g) {
  var ke = {}, o = {}; try { var c = keCai_(); c.ds.forEach(function (m) { var k = !m.an && m.kho && keKhu_(c, m.khu); if (k) (ke[kmK_(m.kho)] = ke[kmK_(m.kho)] || {})[k.bp === 'pv' ? 'pv' : 'bep'] = 1; }); } catch (e) { }
  var nt = {}; KM_NT.forEach(function (n) { if (n.bp === 'pv') n.m.forEach(function (m) { nt[m[0]] = 1; }); });   // món phục vụ nhập vào thì phục vụ kiểm (bánh đa, Sài Gòn Special)
  g.items.forEach(function (x) { var e = ke[x.k] || {}; o[x.k] = nt[kmGoi_(x.k)] ? 'pv' : e.bep && !e.pv ? 'bep' : e.pv && !e.bep ? 'pv' : KM_NHOM_PV.indexOf(x.nhom) >= 0 ? 'pv' : 'bep'; }); return o;
}
function kkMon_(nv, b) {   // [{id, n: nhóm, t, dv, may, sai: lệch dưới mức này coi như khớp}]
  if (b === 'dc') { var mon = sqDcMon_(), t = sqDcTinh_(mon, sqDcNK_()).ton; return mon.filter(function (m) { return !m.an; }).sort(function (x, y) { return x.thuTu - y.thuTu; }).map(function (m) { return { id: 'dc:' + m.id, n: m.nhom, t: m.ten, dv: m.dv, may: kmR_(t[m.id] || 0), sai: 0.005 }; }); }
  var g = kmGoc_(), ton = kmTon_(g), ben = kkBen_(g), hn = homNay_(), hs = cgHs_(), tu = cgTinh_(cgDoc_(), cgBan_(), hs, hn), ds = [], tenN = {}, thu = {};
  var p1 = function (kg, l) { return Math.round(kg * hs[l] * 10) / 10; };
  if (b === 'bep') CG_LOAI.forEach(function (l) { var lo = tu[l.id].lo, ng = Object.keys(lo); if (ng.indexOf(hn) < 0) ng.push(hn); ng.sort().forEach(function (d) { ds.push({ id: 'cg:' + l.id + ':' + d, n: 'Chân gà', t: l.ten + ', tủ bếp, túi ' + qlNgay_(d), dv: 'phần', may: p1(lo[d] || 0, l.id), sai: 0.05 }); }); });
  else if (cgVai_(nv) === 'ql') CG_LOAI.forEach(function (l) { ds.push({ id: 'cg:' + l.id + ':pv', n: 'Chân gà', t: l.ten + ', tủ phục vụ', dv: 'phần', may: p1(tu[l.id].pv, l.id), sai: 0.05, dau: tu[l.id].can ? 0 : 1 }); });
  if (b === 'pv') { var ch = chTinh_(chDoc_()); if (ch.dau) ['pv', 'bep'].forEach(function (n) { CH_LOAI.forEach(function (l) { var m = { id: 'ch:' + n + ':' + l.id, n: 'Nước chai', t: l.ten + ', tủ ' + (n === 'pv' ? 'phục vụ' : 'bếp'), dv: 'chai', may: ch[n][l.id], sai: 0.05 }; if (n === 'pv') { m.tu = 1; m.du = 'ch'; } ds.push(m); }); }); }   // tủ phục vụ: phần thiếu là đã dùng, khỏi lý do, phải đếm đủ 4 loại
  g.nhomDs.forEach(function (x, i) { tenN[x.id] = x.ten; thu[x.id] = i; });
  return ds.concat(g.items.filter(function (x) { return !cgK_(x.k) && ben[x.k] === b; }).sort(function (x, y) { return (thu[x.nhom] || 0) - (thu[y.nhom] || 0) || (x.t < y.t ? -1 : 1); }).map(function (x) { return { id: 'kho:' + x.k, n: tenN[x.nhom] || 'Khác', t: x.t, dv: x.dv, may: ton[x.k].ton, sai: 0.005 }; }));
}
function kkLs_(nv) {
  var q = kkQuyen_(nv), can = kkCan_(nv);
  return kmKiemDs_(congNgay_(homNay_(), -60)).filter(function (x) { return x.ghi.indexOf('KK|') === 0; }).map(function (x) { var a = x.ghi.split('|'); return { id: x.id, ngay: x.ngay, gio: x.gio, ai: x.nguoi, b: a[1], duyet: a[1] === 'cg' ? a[2] || '' : '', cb: a[1] !== 'cg' && a[2] === 'cb' ? 1 : 0, ds: x.ds }; })
    .filter(function (x) { return x.b === 'cg' ? can : q.indexOf(x.b) >= 0; }).reverse().slice(0, 80);
}
function kkGhiLs_(id, ngay, gio, ai, ds, ghi) { var sh = kmTab_(KM_KIEM, H_KM_KIEM); sh.getRange(sh.getLastRow() + 1, 1, 1, H_KM_KIEM.length).setValues([[id, ngay, gio, ai, JSON.stringify(ds), 'xong', bayGio_(), ghi]]); }
function kkXem_(nv) {
  var q = kkQuyen_(nv), mon = {}, g = kmGoc_(); q.forEach(function (b) { mon[b] = kkMon_(nv, b); });
  return { ten: nv.ten, vai: cgVai_(nv), homNay: homNay_(), ngayGoc: g.ngay || '', quyen: q, can: kkCan_(nv), mon: mon, ls: kkLs_(nv), ly: KK_LY, phieu: kkCan_(nv) ? kkPhieu_(nv) : [], loai: CG_LOAI.map(function (l) { return { id: l.id, ten: l.ten, tui: Math.round(4000 / cgHs_()[l.id]) }; }) };
}
function kkLuu_(nv, p) {
  var id = sqKiemId_(p.id), b = String(p.b); if (kkQuyen_(nv).indexOf(b) < 0) throw new Error('Em chưa được giao kiểm kê ' + (KK_TEN[b] || '') + '. Nhờ anh Đạt bật trong Điều hành → Nhân viên.');
  khoa_(function () {
    if (kmKiemDs_('2000').some(function (x) { return x.id === id; })) return;   // gửi lại do mạng: không ghi hai lần
    kkSach_(); var by = {}, co = {}, hn = homNay_(), gio = kmGio_(), luc = bayGio_(), g = kmGoc_(); kkMon_(nv, b).forEach(function (m) { by[m.id] = m; });
    var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 400).map(function (d) {
      var m = by[String(d.id)], v = kmSo1_(d.dem); if (!m) throw new Error('Có món không còn trong danh sách, tải lại giúp nhé.'); if (co[m.id]) throw new Error(m.t + ' bị ghi hai lần.'); co[m.id] = 1;
      if (v === '' || v < 0 || v > 100000) throw new Error(m.t + ': số đếm chưa đúng.'); v = kmR_(v);
      var lech = kmR_(v - m.may), khop = Math.abs(lech) < m.sai, ly = (b === 'dc' ? KK_LY.dc : KK_LY.kho).indexOf(d.ly) >= 0 ? d.ly : '';
      if (!khop && !ly && m.tu) ly = lech < 0 ? 'Đã dùng' : 'Dư so với app';
      if (!khop && !ly && !m.dau) throw new Error(m.t + ': kho đang ghi ' + String(m.may).replace('.', ',') + ', chọn giúp lý do lệch.');
      return { id: m.id, t: m.t, dv: m.dv, dem: v, app: m.may, ly: khop ? '' : ly, dau: m.dau ? 1 : 0, lech: khop ? 0 : lech };
    });
    if (!ds.length) throw new Error('Chưa đếm món nào.');
    var chai = {}; ds.forEach(function (d) { var a = d.id.split(':'); if (a[0] !== 'ch') return; if (d.dem > 200) throw new Error(d.t + ': số đếm chưa đúng.'); d.dem = chR_(d.dem); (chai[a[1]] = chai[a[1]] || {})[a[2]] = d.dem; });
    if (chai.pv && Object.keys(chai.pv).length < CH_LOAI.length) throw new Error('Nước chai ở tủ phục vụ phải đếm đủ ' + CH_LOAI.length + ' loại.');
    var nut = function (k) { return ds.filter(function (d) { return d.id.indexOf(k + ':') === 0; }); }, kho = nut('kho'), cg = {}, dc = nut('dc').filter(function (d) { return d.lech; });
    if (kho.length) { var sh = kmTab_(KM_SO, H_KM_SO); sh.getRange(sh.getLastRow() + 1, 1, kho.length, H_KM_SO.length).setValues(kho.map(function (d) { return ['K-' + id, hn, gio, 'kiem', '', d.t, String(d.dem), d.dv, nv.ten, id, 'app ' + String(d.app).replace('.', ',') + (d.ly ? ' · ' + d.ly : ''), luc, '']; })); kkSach_(); }
    nut('cg').forEach(function (d) { var a = d.id.split(':'); (cg[a[1]] = cg[a[1]] || []).push({ n: a[2], d: d }); });
    Object.keys(cg).forEach(function (l) {
      var rows = cgDoc_(), ban = cgBan_(), hs = cgHs_(), nay = cgTinh_(rows, ban, hs, hn)[l], lech = 0, pv = null, x = { id: id + '-' + l, ngay: hn, gio: gio, loai: 'kiem', l: l, ai: nv.ten, vai: cgVai_(nv), kg: 0, lo: '', ct: {} };
      x.ct.ds = cg[l].map(function (c) { var may = c.n === 'pv' ? nay.pv : nay.lo[c.n] || 0, con = c.d.lech ? cgR_(c.d.dem / hs[l]) : may; lech += con - may; if (c.n === 'pv') pv = con; return { n: c.n, may: may, con: con }; });
      x.kg = cgR_(lech); x.ct.ly = cg[l].map(function (c) { return c.d.ly; }).filter(Boolean).join(', '); cgThem_(x);
      if (pv !== null) cgKho_(x.id, hn, 'kiem', l, cgR_(pv + nay.bep), nv.ten, 'cân tủ chân gà'); else if (x.kg) cgKho_(x.id, hn, x.kg > 0 ? 'lam' : 'xuat', l, Math.abs(x.kg), nv.ten, 'cân tủ chân gà');
    });
    ['bep', 'pv'].forEach(function (n) { if (chai[n]) { var rc = chDoc_(), tc = chTinh_(rc); chThem_([{ id: id + '-CH' + n, ngay: n === 'pv' ? chDemNgay_(rc, tc) : hn, gio: gio, loai: n === 'pv' ? 'dem' : 'bep', so: chMoi_(function (l) { return l in chai[n] ? chai[n][l] : tc[n][l]; }), ai: nv.ten, vai: cgVai_(nv), ghi: 'kiểm kê' }]); } });
    if (dc.length) { var nk = sqDcNKTab_(); nk.getRange(nk.getLastRow() + 1, 1, dc.length, H_SQ_DCNK.length).setValues(dc.map(function (d, i) { return [id + '-' + (i + 1), hn, d.id.slice(3), d.t, 'kiem', d.lech, '', nv.ten, d.ly, '', nv.ten, luc, '', '']; })); try { sqDcDongBo_(); } catch (e) { } }
    var n = ds.filter(function (d) { return d.lech; }).length;
    kkGhiLs_(id, hn, gio, nv.ten, ds.map(function (d) { return { id: d.id, t: d.t, dv: d.dv, dem: d.dem, app: d.app, ly: d.ly, dau: d.dau }; }), 'KK|' + b + (b !== 'dc' && gio >= '10:30' && g.ngay && g.ngay < hn ? '|cb' : '')); kkSach_();
    if (nv.vai !== 'Chủ quán') qlBao_({ muc: 'kiem', id: id, title: '📋 ' + qlTen_(nv.ten) + ' đã kiểm kê ' + KK_TEN[b], body: ds.length + ' món, ' + (n ? 'lệch ' + n + ' món' : 'khớp hết') });
  });
}

/* ---- cân chân gà buổi tối ---- */
function kkCanLuu_(nv, p) {
  if (!kkCan_(nv)) throw new Error('Phần này để phục vụ cân.'); var dot = sqKiemId_(p.id), hs = cgHs_(), co = {};
  var ds = (Array.isArray(p.ds) ? p.ds : []).slice(0, 4).map(function (d) { var l = cgLoai_(d.l), tui = Number(d.tui) || 0, le = kmSo1_(d.le) || 0; if (co[l.id]) throw new Error(l.ten + ' bị ghi hai lần.'); co[l.id] = 1; if (tui < 0 || tui > 50 || tui % 1 || le < 0 || le > 20000) throw new Error(l.ten + ': số cân chưa đúng.'); return { l: l, tui: tui, le: Math.round(le), kg: cgR_(tui * 4 / hs[l.id] + le / 1000) }; });
  if (!ds.length) throw new Error('Chưa cân loại nào.');
  khoa_(function () {
    var rows = cgDoc_(1), hn = homNay_(), gio = kmGio_(); if (rows.some(function (x) { return x.ct.dot === dot; })) return;
    rows.forEach(function (x) { if (x.loai === 'can' && co[x.l] && (x.ct.tt === 'cho' || x.ct.tt === 'lai')) { x.ct.tt = 'thay'; cgLuuCt_(x); } });   // cân lại thì phiếu cũ của loại đó hết hiệu lực
    ds.forEach(function (d) { cgThem_({ id: dot + '-' + d.l.id, ngay: hn, gio: gio, loai: 'can', l: d.l.id, ai: nv.ten, vai: cgVai_(nv), kg: d.kg, lo: '', ct: { dot: dot, tui: d.tui, le: d.le, tt: 'cho' } }); });
    if (cgVai_(nv) !== 'ql') qlBao_({ muc: 'kiem', id: 'can-' + dot, title: '🍗 ' + qlTen_(nv.ten) + ' gửi số cân chân gà tối', body: ds.map(function (d) { return d.l.ten + ' ' + cgTuiChu_(d.l.id, d.kg); }).join(', ') + '\nVào Kho, Kiểm kê để so và duyệt' });
  });
}
// số máy của tủ phục vụ đúng lúc cân. rows = mọi dòng kể cả "can"; cân trước 10:30 thì chưa trừ hàng bán ngày đó
function kkSoMay_(rows, x) {
  var i = rows.map(function (y) { return y.id; }).indexOf(x.id), tr = rows.slice(0, i).filter(function (y) { return y.loai !== 'can' && y.l === x.l; }), som = x.gio < '10:30', ban = {}, b0 = cgBan_()[x.l] || {}, dau = 0, lay = 0, moc = null;
  ban[x.l] = {}; Object.keys(b0).forEach(function (d) { if (d < x.ngay || (d === x.ngay && !som)) ban[x.l][d] = b0[d]; });
  tr.forEach(function (y) { if (y.loai === 'lay') lay += y.kg; if (y.loai === 'kiem') (y.ct.ds || []).forEach(function (c) { if (c.n === 'pv') { dau = c.con; lay = 0; moc = y.ngay; } }); });
  var t = cgTinh_(tr, ban, cgHs_(), x.ngay)[x.l], can = som ? congNgay_(x.ngay, -1) : x.ngay, g = kmGoc_();
  return { pv: t.pv, bep: t.bep, dau: dau, lay: cgR_(lay), ban: cgR_(dau + lay - t.pv), moc: moc, coBan: !!g.ngay && g.ngay >= can, canNgay: can };
}
function kkPhieu_(nv) {
  var rows = cgDoc_(1), hs = cgHs_(), ql = cgVai_(nv) === 'ql', hq = congNgay_(homNay_(), -2), by = {}, out = [];
  rows.forEach(function (x) {
    if (x.loai !== 'can' || !(x.ct.tt === 'cho' || (x.ct.tt === 'lai' && x.ngay >= hq))) return; var l = cgLoai_(x.l), h = hs[x.l], o = by[x.ct.dot]; if (!o) { o = by[x.ct.dot] = { dot: x.ct.dot, ngay: x.ngay, gio: x.gio, ai: x.ai, tt: x.ct.tt, boi: x.ct.boi || '', coBan: true, ds: [] }; out.push(o); }
    var d = { l: x.l, ten: l.ten, tui: x.ct.tui, le: x.ct.le, can: Math.round(x.kg * h * 10) / 10 };
    if (ql && x.ct.tt === 'cho') { var s = kkSoMay_(rows, x), f = function (v) { return Math.round(v * h * 10) / 10; }; d.may = f(s.pv); d.dau = f(s.dau); d.lay = f(s.lay); d.ban = f(s.ban); d.moc = s.moc; if (!s.coBan) { o.coBan = false; o.canNgay = s.canNgay; } }
    o.ds.push(d);
  });
  return out.reverse();
}
function kkSoCho_() { var o = {}; cgDoc_(1).forEach(function (x) { if (x.loai === 'can' && x.ct.tt === 'cho') o[x.ct.dot] = 1; }); return Object.keys(o).length; }
function kkCanDuyet_(nv, p) {
  if (cgVai_(nv) !== 'ql') throw new Error('Chỉ quản lý được duyệt.'); var ly = {}; (Array.isArray(p.ds) ? p.ds : []).forEach(function (d) { if (KK_LY.cg.indexOf(d.ly) >= 0) ly[d.l] = d.ly; });
  khoa_(function () {
    kkSach_(); var rows = cgDoc_(1), hs = cgHs_(), g = kmGoc_(), luc = bayGio_(), ds = rows.filter(function (x) { return x.loai === 'can' && x.ct.dot === String(p.dot) && x.ct.tt === 'cho'; }); if (!ds.length) throw new Error('Phiếu này xử lý rồi, tải lại giúp nhé.');
    if (!p.ok) { ds.forEach(function (x) { x.ct.tt = 'lai'; x.ct.boi = nv.ten; cgLuuCt_(x); }); return; }
    var kq = ds.map(function (x) {
      var s = kkSoMay_(rows, x), l = cgLoai_(x.l), h = hs[x.l], lech = Math.round((x.kg - s.pv) * h * 10) / 10, it = g.items.filter(function (y) { return kmGoi_(y.k) === l.k; })[0];
      if (!s.coBan) throw new Error('Chưa có số bán ngày ' + qlNgay_(s.canNgay) + '. Gửi báo cáo Sapo xong rồi duyệt nhé.'); if (!it) throw new Error('Kho chưa có món ' + l.ten + '.');
      if (s.moc && Math.abs(lech) >= 0.5 && !ly[x.l]) throw new Error(l.ten + ' lệch ' + String(lech).replace('.', ',') + ' phần, chọn giúp lý do.');
      return { x: x, s: s, l: l, it: it, can: Math.round(x.kg * h * 10) / 10, may: Math.round(s.pv * h * 10) / 10, tong: kmR_((x.kg + s.bep) * h) };
    });
    var sh = kmTab_(KM_SO, H_KM_SO), cg = kmTab_(CG_TAB, H_CG);
    kq.forEach(function (k) { var x = k.x; x.ct.ds = [{ n: 'pv', may: k.s.pv, con: x.kg }]; x.kg = cgR_(x.kg - k.s.pv); x.ct.ly = ly[x.l] || ''; x.ct.tt = 'xong'; x.ct.boi = nv.ten; x.ct.duyetLuc = luc; cg.getRange(x.row, 4).setValue('kiem'); cgLuuCt_(x); });
    sh.getRange(sh.getLastRow() + 1, 1, kq.length, H_KM_SO.length).setValues(kq.map(function (k) { return ['CG-' + k.x.id, k.x.ngay, k.x.gio, 'kiem', 'bep', k.it.t, String(k.tong), k.it.dv, k.x.ai, '', 'cân tủ chân gà', luc, '']; }));
    kkGhiLs_('L' + ds[0].ct.dot.slice(0, 39), ds[0].ngay, ds[0].gio, ds[0].ai, kq.map(function (k) { return { id: 'cg:' + k.x.l + ':pv', t: k.l.ten + ', tủ phục vụ', dv: 'phần', dem: k.can, app: k.may, ly: ly[k.x.l] || '', dau: k.s.moc ? 0 : 1 }; }), 'KK|cg|' + nv.ten); kkSach_();
  });
}
[['', function () { }], ['_luu', kkLuu_], ['_can', kkCanLuu_], ['_duyet', kkCanDuyet_]].forEach(function (a) {
  KM_API['nv_kk' + a[0]] = function (p) { var nv = sqNV_(p.pin); a[1](nv, p); return kkXem_(nv); };
  KM_API['chu_kk' + a[0]] = function (p) { sqChu_(p.pass); var nv = { ten: 'anh Đạt', vai: 'Chủ quán', chucNang: [] }; a[1](nv, p); return kkXem_(nv); };
});
KM_API.nv_km_kiem_luu = function () { throw new Error('Kiểm kê đã có màn mới. Tắt app mở lại giúp nhé.'); };

/* ======================= NƯỚC TRÊN QUẦY (29/12/2026) =======================
 * Quầy nước ngọt để sẵn số quy định mỗi loại (quản lý sửa). Có báo cáo mặt hàng Sapo hôm nay thì phục vụ thấy bán bao nhiêu, quầy còn mấy, châm thêm mấy.
 * Chỉ để coi, KHÔNG ghi sổ kho: nước đã tự trừ kho theo số bán.
 */
var NC_DS = [['sting', 14], ['pepsi', 14], ['7 up', 7], ['mirinda xa xi', 12], ['nuoc suoi', 24], ['sai gon special', 24], ['strongbow', 12], ['tiger bac', 24], ['tiger nau', 24]];
function ncXem_() {
  var hn = homNay_(), muc = kmProp_('KM_NUOC', {}), mon = null, kho = null, ban = {}, luc = '', it = {};
  kmGoc_().items.forEach(function (x) { it[kmGoi_(x.k)] = x; });
  sqSapoIdx_().forEach(function (x) { if (x.loai === 'mon' && x.ngay === hn) mon = x; });
  if (mon) {
    luc = mon.luc; var ds = (sqJ_(String(sqTabSapo_().getRange(mon.row, 3).getValue() || ''), {}) || {}).mon || [], b = kbTinh_(ds), co = {};
    kbDs_().forEach(function (r) { co[kmGoi_(r.k)] = 1; });
    Object.keys(b).forEach(function (k) { var y = kmGoi_(k); ban[y] = kmR_((ban[y] || 0) + b[k]); });
    ds.forEach(function (x) { var y = kmGoi_(kmK_(x.ten)); if (!co[y]) ban[y] = kmR_((ban[y] || 0) + so_(x.sl)); });   // món chưa có trong bảng trừ kho thì đếm theo tên
  } else {
    sqKhoMeta_().forEach(function (x) { if (x.loai === 'kho' && x.ngay === hn) kho = x; });
    if (kho) { luc = kho.luc; var L = kmLichSu_(); if (L) Object.keys(L.mon).forEach(function (k) { var o = L.mon[k].d[hn]; if (o && o.ban > 0) ban[kmGoi_(k)] = o.ban; }); }
  }
  return { ngay: hn, co: !!(mon || kho), gio: (/(\d{1,2}:\d{2})/.exec(luc) || ['', ''])[1], ai: luc.indexOf(' · ') > 0 ? luc.split(' · ').pop() : '',
    ds: NC_DS.filter(function (a) { return it[a[0]]; }).map(function (a) { var x = it[a[0]]; return { k: a[0], t: String(x.t).replace(/\s*\(giá thường\)\s*$/i, ''), dv: String(x.dv || '').toLowerCase(), muc: muc[a[0]] == null || (!muc[a[0]] && !muc._v && /^tiger/.test(a[0])) ? a[1] : muc[a[0]], ban: ban[a[0]] || 0 }; }) };
}
KM_API.nv_nuoc = function (p) { sqNV_(p.pin); return ncXem_(); };
KM_API.chu_nuoc = function (p) { sqChu_(p.pass); return ncXem_(); };
KM_API.nv_nuoc_muc = function (p) {
  if (cgVai_(sqNV_(p.pin)) !== 'ql') throw new Error('Số quy định chỉ quản lý sửa được.');
  var m = p.muc || {}; khoa_(function () { var c = kmProp_('KM_NUOC', {}); NC_DS.forEach(function (a) { if (m[a[0]] == null) return; var v = Number(m[a[0]]); if (!(v >= 0 && v <= 999) || v % 1) throw new Error('Số quy định không đúng.'); c[a[0]] = v; }); c._v = 2; kmPropGhi_('KM_NUOC', c); });
  return ncXem_();
};

/* ======================= TỦ NƯỚC CHAI (30/12/2026, anh Đạt duyệt mẫu) =======================
 * 4 loại chai 1,5 lít nấu tại quán. Tab SQ_TuNuoc, mỗi lần bấm một dòng, không xóa; bấm sai thì đánh dấu BỎ ở cột Ghi chú.
 *  nhap = nấu xong nhập vô tủ bếp · lay = lấy lên rã đông (tủ bếp trừ, tủ phục vụ cộng) · dem = đếm tủ phục vụ cuối ngày · bep = đếm tủ bếp · dau = số tủ phục vụ lúc bắt đầu dùng.
 *  Đã dùng = tủ phục vụ đầu ngày + lấy lên − đếm được. Quên đếm thì để dồn qua lần đếm sau, không tự đoán. Không dính sổ kho chung.
 *  Đếm trước 10:30 sáng mà hôm đó chưa lấy lên thì tính cho ngày hôm qua.
 */
var CH_TAB = 'SQ_TuNuoc', H_CH = ['ID', 'Ngày', 'Giờ', 'Loại', 'Sâm', 'Trà tắc', 'Sả chanh', 'Thốt nốt', 'Người', 'Vai', 'Ghi chú', 'Tạo lúc'], CH_LY = 6;
var CH_LOAI = [{ id: 'sam', ten: 'Sâm', re: /^sam 24 vi/ }, { id: 'tac', ten: 'Trà tắc', re: /^tra tac/ }, { id: 'sa', ten: 'Sả chanh', re: /^sa chanh/ }, { id: 'not', ten: 'Thốt nốt', re: /^nuoc thot not/ }];
function chMoi_(f) { var o = {}; CH_LOAI.forEach(function (l, i) { o[l.id] = f ? f(l.id, i) : 0; }); return o; }
function chR_(v) { return Math.round(v * 10) / 10; }
function chDoc_() {
  return kmDoc_(CH_TAB, H_CH).map(function (r, i) { return { row: i + 2, id: String(r[0]), ngay: chuanNgay_(r[1]), gio: String(r[2]), loai: String(r[3]), so: chMoi_(function (id, j) { return kmSo1_(r[4 + j]) || 0; }), ai: String(r[8]), ghi: String(r[10] || '') }; })
    .filter(function (x) { return x.id; }).map(function (x) { x.bo = /^BỎ/.test(x.ghi); return x; }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : a.ngay > b.ngay ? 1 : a.row - b.row; });
}
function chTinh_(rows) {   // {bep, pv: số bây giờ · ngay: {ngày: …} · dau: ngày bắt đầu dùng · nua: bắt đầu giữa ngày}
  var bep = chMoi_(), pv = chMoi_(), don = chMoi_(), ngay = {}, tu = '', dau = '', nua = false, chep = function (o) { return chMoi_(function (id) { return o[id]; }); }, moi = function (a, f) { CH_LOAI.forEach(function (l) { a[l.id] = chR_(f(l.id)); }); };
  rows = rows.filter(function (x) { return !x.bo; });
  rows.forEach(function (x, i) {
    if (!dau) { dau = tu = x.ngay; nua = x.gio >= '10:30'; }
    var n = ngay[x.ngay] || (ngay[x.ngay] = { dbep: chep(bep), dpv: chep(pv), nhap: chMoi_(), lay: chMoi_(), sua: chMoi_(), dem: false, dung: null, tu: x.ngay }), s = x.so;
    if (x.loai === 'nhap') { moi(bep, function (l) { return bep[l] + s[l]; }); moi(n.nhap, function (l) { return n.nhap[l] + s[l]; }); }
    else if (x.loai === 'lay') { moi(bep, function (l) { return bep[l] - s[l]; }); moi(pv, function (l) { return pv[l] + s[l]; }); moi(n.lay, function (l) { return n.lay[l] + s[l]; }); n.dem = false; }
    else if (x.loai === 'dem') { moi(don, function (l) { return don[l] + pv[l] - s[l]; }); pv = chep(s); n.dem = true; }
    else if (x.loai === 'dau') { pv = chep(s); n.dpv = chep(s); }
    else if (x.loai === 'bep') { if (x.ghi === 'lần đầu') n.dbep = chep(s); else moi(n.sua, function (l) { return n.sua[l] + s[l] - bep[l]; }); bep = chep(s); }
    if (!rows[i + 1] || rows[i + 1].ngay !== x.ngay) { n.bep = chep(bep); n.pv = chep(pv); n.tu = tu; if (n.dem) { n.dung = don; don = chMoi_(); tu = congNgay_(x.ngay, 1); } }
  });
  return { bep: bep, pv: pv, ngay: ngay, dau: dau, nua: nua, tu: tu };
}
function chDemNgay_(rows, t) {
  var hn = homNay_(); if (kmGio_() >= '10:30' || !t.dau || t.dau >= hn || rows.some(function (x) { return !x.bo && x.ngay === hn && (x.loai === 'lay' || x.loai === 'dem'); })) return hn; return congNgay_(hn, -1);
}
function chBan_(tu, den) {   // ly bán trên Sapo; chưa có báo cáo của ngày `den` thì trả null
  if (tu < congNgay_(den, -14)) tu = congNgay_(den, -14);
  var co = {}, ban = chMoi_(); sqSapoIdx_().forEach(function (x) { if (x.loai === 'mon' && x.ngay >= tu && x.ngay <= den) co[x.ngay] = x; }); if (!co[den]) return null;
  Object.keys(co).forEach(function (d) { ((sqJ_(String(sqTabSapo_().getRange(co[d].row, 3).getValue() || ''), {}) || {}).mon || []).forEach(function (m) { var k = kmK_(m.ten); CH_LOAI.forEach(function (l) { if (l.re.test(k)) ban[l.id] = chR_(ban[l.id] + so_(m.sl)); }); }); });
  return ban;
}
function chXem_(nv, p) {
  var rows = chDoc_(), t = chTinh_(rows), hn = homNay_(), d = /^\d{4}-\d{2}-\d{2}$/.test(String(p.ngay || '')) && p.ngay < hn ? String(p.ngay) : hn, bc = null;
  if (t.dau && d >= t.dau) {
    var n = t.ngay[d]; if (!n) { var tr = Object.keys(t.ngay).filter(function (x) { return x < d; }).sort().pop(), c = t.ngay[tr]; n = { dbep: c.bep, dpv: c.pv, nhap: chMoi_(), lay: chMoi_(), sua: chMoi_(), bep: c.bep, pv: c.pv, dem: false, dung: null, tu: d }; }
    bc = { d: d, dbep: n.dbep, dpv: n.dpv, nhap: n.nhap, lay: n.lay, sua: n.sua, bep: n.bep, pv: n.pv, dem: n.dem, dung: n.dung, tu: n.dem ? n.tu : d, ban: chBan_(n.dem ? n.tu : d, d), nua: t.nua && n.tu === t.dau,
      so: rows.filter(function (x) { return x.ngay === d; }).map(function (x) { return { id: x.id, g: x.gio, k: x.loai, so: x.so, ai: x.ai, bo: x.bo ? x.ghi : '', sua: !x.bo && chBoDuoc_(nv, x) ? 1 : 0 }; }) };
  }
  return { ten: nv.ten, vai: cgVai_(nv), homNay: hn, ly: CH_LY, loai: CH_LOAI.map(function (l) { return { id: l.id, ten: l.ten }; }), co: !!t.dau, dau: t.dau, bep: t.bep, pv: t.pv, muc: CH_MUC, kg: CH_KG, demNgay: chDemNgay_(rows, t), bc: bc };
}
function chBoDuoc_(nv, x) {
  var v = cgVai_(nv), hn = homNay_(); if (v === 'bep' || x.loai === 'dau' || x.ghi === 'lần đầu' || (x.loai === 'bep' && v !== 'ql')) return false;
  return v === 'ql' ? x.ngay >= congNgay_(hn, -30) : x.ngay === hn || (x.loai === 'dem' && x.ngay === congNgay_(hn, -1));
}
function chSo_(o, loai) {
  var du = loai === 'dem' || loai === 'bep', tong = 0, r = chMoi_(function (id) { var s = kmSo1_((o || {})[id]), t = CH_LOAI.filter(function (l) { return l.id === id; })[0].ten;
    if (s === '') { if (du) throw new Error('Chưa điền số ' + t + '.'); s = 0; } if (!(s >= 0 && s <= 200) || (!du && s % 1)) throw new Error('Số chai ' + t + ' không đúng.'); tong += s; return chR_(s); });
  if (!du && !tong) throw new Error('Chưa điền số chai.'); return r;
}
function chThem_(ds) { var sh = kmTab_(CH_TAB, H_CH), luc = bayGio_(); sh.getRange(sh.getLastRow() + 1, 1, ds.length, H_CH.length).setValues(ds.map(function (x) { return [x.id, x.ngay, x.gio, x.loai].concat(CH_LOAI.map(function (l) { return String(x.so[l.id]); }), [x.ai, x.vai, x.ghi || '', luc]); })); }
function chViec_(nv, p, loai) {
  var id = sqKiemId_(p.id), v = cgVai_(nv); if (v === 'bep') throw new Error('Phần này để phục vụ bấm.');
  khoa_(function () {
    var rows = chDoc_(); if (rows.some(function (x) { return x.id === id; })) return;   // gửi lại do mạng: không ghi hai lần
    var t = chTinh_(rows), x = { id: id, ngay: homNay_(), gio: kmGio_(), loai: loai, ai: nv.ten, vai: v };
    if (loai === 'dau') {
      if (t.dau) throw new Error('Đã có người đếm lần đầu rồi.'); if (id.length > 38) throw new Error('Mã phiếu không hợp lệ.'); var b = chSo_(p.bep, 'bep'), c = chSo_(p.pv, 'dem');
      return chThem_([{ id: id, ngay: x.ngay, gio: x.gio, loai: 'bep', so: b, ai: x.ai, vai: v, ghi: 'lần đầu' }, { id: id + '-P', ngay: x.ngay, gio: x.gio, loai: 'dau', so: c, ai: x.ai, vai: v, ghi: 'lần đầu' }]);
    }
    if (!t.dau) throw new Error('Đếm số chai đang có trong 2 tủ trước đã.'); if (loai === 'bep' && v !== 'ql') throw new Error('Chỉ quản lý sửa được số tủ bếp.');
    x.so = chSo_(p.so, loai); if (loai === 'dem') x.ngay = chDemNgay_(rows, t);
    if (loai === 'lay') CH_LOAI.forEach(function (l) { if (x.so[l.id] > t.bep[l.id]) throw new Error('Tủ bếp chỉ còn ' + String(t.bep[l.id]).replace('.', ',') + ' chai ' + l.ten + '. Nấu thêm thì bấm Nhập trước.'); });
    chThem_([x]);
  });
}
function chBo_(nv, p) {
  khoa_(function () {
    var rows = chDoc_(), x = rows.filter(function (y) { return y.id === String(p.id); })[0]; if (!x) throw new Error('Không thấy lần bấm này.'); if (x.bo) return; if (!chBoDuoc_(nv, x)) throw new Error('Lần này đã qua ngày, nhờ quản lý bỏ giúp.');
    x.bo = true; var b = chTinh_(rows).bep; CH_LOAI.forEach(function (l) { if (b[l.id] < 0) throw new Error('Bỏ lần này thì tủ bếp bị thiếu ' + l.ten + '. Bỏ lần Lấy lên trước.'); });
    kmTab_(CH_TAB, H_CH).getRange(x.row, 11).setValue('BỎ · ' + nv.ten + ' · ' + bayGio_());
  });
}
[['', function () { }], ['_nhap', function (nv, p) { chViec_(nv, p, 'nhap'); }], ['_lay', function (nv, p) { chViec_(nv, p, 'lay'); }], ['_dem', function (nv, p) { chViec_(nv, p, 'dem'); }], ['_bep', function (nv, p) { chViec_(nv, p, 'bep'); }], ['_dau', function (nv, p) { chViec_(nv, p, 'dau'); }], ['_bo', chBo_]].forEach(function (a) {
  KM_API['nv_chai' + a[0]] = function (p) { var nv = sqNV_(p.pin); a[1](nv, p); return chXem_(nv, p); };
  KM_API['chu_chai' + a[0]] = function (p) { sqChu_(p.pass); var nv = { ten: 'anh Đạt', vai: 'Chủ quán' }; a[1](nv, p); return chXem_(nv, p); };
});

/* Xuất cho chị Hạnh nấu (30/12/2026, anh Đạt duyệt mẫu): còn từ mức này trở xuống thì báo cần nấu. Nước tính tổng 2 tủ, tráng miệng lấy số còn trong kho. Chỉ ra hình, không ghi sổ. */
var CH_MUC = { sam: 5, tac: 5, sa: 3, not: 5 };
var CH_KG = {};   // số ký mỗi mẻ: chỉ ghi trong Apps Script, không đưa lên GitHub
var CH_TM = [{ id: 'flan', k: 'banh flan', ten: 'Bánh flan', dv: 'phần', muc: 5 }, { id: 'kem', k: 'kem chuoi tuoi tho', ten: 'Kem chuối', dv: 'cây', muc: 50 }];
function chNau_(ten) {
  var ton = kmTon_(), co = {}; Object.keys(ton).forEach(function (k) { co[kmGoi_(k)] = ton[k].ton; });
  return { ten: ten, mon: CH_TM.map(function (m) { var c = co[m.k]; return { id: m.id, ten: m.ten, dv: m.dv, muc: m.muc, con: typeof c === 'number' && isFinite(c) ? c : null }; }) };
}
KM_API.nv_chai_nau = function (p) { return chNau_(sqNV_(p.pin).ten); };
KM_API.chu_chai_nau = function (p) { sqChu_(p.pass); return chNau_('anh Đạt'); };

/* Tiền trong kho (31/12/2026, anh Đạt duyệt mẫu): số từng ngày của mọi món gửi một lần, máy anh tự cộng theo ngày, tháng, khoảng ngày.
 * Mỗi món: c = tồn cuối ngày · n = nhập · b = bán tự trừ · x = xuất tay · d0 = tồn đầu ngày đầu tiên. Giá = hóa đơn gần nhất, không giới hạn 60 ngày; anh gõ tay thì lấy giá gõ. */
function tkGia_() {
  var gh = kmGhep_(), m = {};
  sqDongMua_().forEach(function (r) {
    var g = gh[kmGK_(r.ten, r.dv)] || gh[kmGK_(r.ten, '')]; if (!g || g.bo || !g.kho) return;
    var gia = r.gia !== '' ? Number(r.gia) : 0, tb = Number(r.sl) > 0 && r.tien > 0 ? r.tien / Number(r.sl) : 0;
    if (!(gia > 0) || tb > gia * 50) gia = tb; if (gia > 0 && gia < 1000 && kmDv_(r.dv) === 'kg') gia *= 1000;   // hóa đơn gõ 140 thay vì 140.000 một ký
    var k = kmK_(g.kho); if (gia > 0 && (!m[k] || r.ngay >= m[k].ngay)) m[k] = { gia: Math.round(gia / g.hs), ngay: r.ngay };
  });
  return m;
}
function tkXem_() {
  var hn = homNay_(), g = kmGoc_(); if (g.trong) return { trong: true };
  var mt = sqKhoMeta_().filter(function (x) { return x.loai === 'kho' && x.ngay >= congNgay_(hn, -190) && x.ngay < hn; }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
  var so = sqKhoDoc_(mt), ngays = mt.map(function (x) { return x.ngay; }), N = ngays.length, M = {}, rong = function () { var a = []; for (var i = 0; i < N; i++) a.push(null); return a; };
  mt.forEach(function (x, i) { so[x.row].forEach(function (a) { var o = M[kmK_(a[0])] || (M[kmK_(a[0])] = { d0: kmR_(a[2]), c: rong(), n: rong(), b: rong(), x: rong() }); o.c[i] = kmR_(a[7]); if (a[4]) o.n[i] = kmR_(a[4]); if (a[3]) o.b[i] = kmR_(-a[3]); if (a[5]) o.x[i] = kmR_(-a[5]); }); });
  var ton = kmTon_(g), gia = tkGia_(), them = kmMonThem_(), nay = {}, dt = kmDt_(), D = {};
  kmSo_().forEach(function (x) { if (x.bo || x.ngay !== hn || x.loai === 'kiem') return; var o = nay[x.k] || (nay[x.k] = { n: 0, x: 0 }); if (x.loai === 'xuat') o.x += x.sl; else o.n += x.sl; });
  ngays.push(hn); ngays.forEach(function (d) { D[d] = dt[d] || 0; });
  return { homNay: hn, ngayGoc: g.ngay, ngays: ngays, dt: D, nhomDs: g.nhomDs, items: g.items.map(function (x) {
    var o = M[x.k] || { d0: null, c: rong(), n: rong(), b: rong(), x: rong() }, t = nay[x.k] || {}, s = them[x.k], tay = s && s.gia > 0, q = gia[x.k];
    o.c.push(kmR_(ton[x.k].ton)); o.n.push(kmR_(t.n || 0) || null); o.b.push(null); o.x.push(kmR_(t.x || 0) || null);
    return { t: x.t, dv: x.dv, nhom: x.nhom, gia: tay ? s.gia : q ? q.gia : null, tay: !!tay, giaNgay: !tay && q ? q.ngay : '', d0: o.d0, c: o.c, n: o.n, b: o.b, x: o.x };
  }) };
}
KM_API.chu_km_tien = function (p) { sqChu_(p.pass); return tkXem_(); };

/* ======================= SỔ CÔNG THỨC (30/12/2026, anh Đạt duyệt mẫu) =======================
 *  · Điều hành → 📖 Sổ công thức: gõ tên món ra định lượng, cách nấu, giá bán, giá vốn. Chỉ mật khẩu chủ mở được.
 *  · Nguyên liệu tính tủ bếp vẫn nằm ở SQ_DinhLuong (sửa ở đây là sửa chung). Gia vị thêm, cách nấu, đồ nấu theo mẻ nằm ở SQ_CongThuc.
 *  · Giá: giá mua gần nhất trên hóa đơn, phiếu đi chợ 60 ngày; hoặc giá anh gõ tay (SQ_CongThucGia).
 *  · Công thức là BẢO MẬT: không có số nào trong mã nguồn. */
var SOCT_TAB = 'SQ_CongThuc', H_SOCT = ['Khóa', 'Tên', 'Loại (mon, me, bo)', 'Nội dung (JSON)', 'Sửa lúc', 'Bản trước (JSON)'];
var SOCT_GIA = 'SQ_CongThucGia', H_SOCT_GIA = ['Khóa', 'Nguyên liệu', 'Giá tay (đ)', 'Cho lượng', 'Đơn vị', '1 đơn vị mua = ? đơn vị nhỏ', 'Sửa lúc'];
function ctDoc_() { var m = {}; kmDoc_(SOCT_TAB, H_SOCT).forEach(function (r, i) { if (r[0]) m[String(r[0])] = { row: i + 2, ten: String(r[1]), loai: String(r[2]), nd: String(r[3] || ''), luc: String(r[4] || '') }; }); return m; }
function ctGiaDoc_() { var m = {}; kmDoc_(SOCT_GIA, H_SOCT_GIA).forEach(function (r, i) { if (r[0]) m[String(r[0])] = { row: i + 2, t: String(r[1]), gia: kmSo1_(r[2]), cho: kmSo1_(r[3]), dv: String(r[4] || ''), quy: kmSo1_(r[5]), ngay: ctNgay_(r[6]) }; }); return m; }
function ctNgay_(s) { s = String(s || ''); var a = s.match(/^(\d{4})-(\d\d)-(\d\d)/), b = s.match(/^(\d\d?)\/(\d\d?)\/(\d{4})/); return a ? a[0] : b ? b[3] + '-' + ('0' + b[2]).slice(-2) + '-' + ('0' + b[1]).slice(-2) : ''; }
function ctNvl_(kho) {
  var mua = kmMua_(), gia = kmGia_(mua), them = kmMonThem_(), cd = sqKhoCD_(), tay = ctGiaDoc_(), m = {}, ton = {}; try { ton = kmTon_(); } catch (e) { }
  kho.forEach(function (x) {
    var k = kmK_(x.t), s = cd[sqKhoK_(x.t)] || {}, h = them[k], g = h && h.gia > 0 ? { gia: h.gia, tu: 'giá anh nhập ở kho' } : gia[k] ? { gia: gia[k].gia, tu: gia[k].ngay + ' · ' + gia[k].moi } : {};
    m[k] = { k: k, t: x.t, dv: x.dv, quy: s.quy > 0 ? s.quy : '', dvg: s.dvg || '', hao: s.hao > 0 ? s.hao : 0, gia: g.gia || '', tu: g.tu || '', kho: 1, ton: ton[k] ? ton[k].ton : '' };
    if (gia[k] && !(h && h.gia > 0)) { m[k].ngay = gia[k].ngay; m[k].moi = gia[k].moi; }
  });
  var truoc = function (o, r, g) { if (o && o.ngay && r.ngay < o.ngay && !(o.ngayCu > r.ngay)) { o.giaCu = Math.round(g); o.ngayCu = r.ngay; } };   // giá lần mua liền trước, để báo tăng giảm
  mua.forEach(function (r) {   // đồ mua không vào kho (rau, đồ đi chợ…): lấy giá lần mua gần nhất theo tên trên hóa đơn
    if (r.kho || !(r.gia > 0) || !kmK_(r.ten)) return;
    var k = kmK_(r.ten), o = m[k]; if (o && o.kho) return;
    var can = /^(kg|g|lit|l|ml)$/.test(kmDv_(r.dv)); if (o && ((o.can && !can) || (o.can === can && o.ngay > r.ngay))) return;
    m[k] = { k: k, t: r.ten, dv: r.dv, quy: '', dvg: '', hao: 0, gia: Math.round(r.gia), tu: r.ngay + ' · ' + r.moi, ngay: r.ngay, moi: r.moi, can: can };
  });
  mua.forEach(function (r) { if (!(r.gia > 0)) return; if (r.kho) { truoc(m[kmK_(r.kho)], r, r.gia / r.hs); return; } var o = m[kmK_(r.ten)]; if (o && !o.kho && kmDv_(o.dv) === kmDv_(r.dv)) truoc(o, r, r.gia); });
  Object.keys(tay).forEach(function (k) {
    var a = tay[k], o = m[k] || (m[k] = { k: k, t: a.t, dv: a.dv, quy: '', dvg: '', hao: 0, gia: '', tu: '' });
    if (a.gia > 0 && a.cho > 0) o.tay = { gia: a.gia, cho: a.cho, dv: a.dv, ngay: a.ngay }; else if (a.quy > 0 && !(o.quy > 0)) { o.quy = a.quy; o.dvg = a.dv; }
  });
  return Object.keys(m).map(function (k) { delete m[k].can; return m[k]; });
}
// giá bán 1 phần: menu quán trước, không có thì giá bán nhiều nhất trong báo cáo Sapo 30 ngày
function ctGiaBan_() {
  var m = {}, d = {}, tu = congNgay_(homNay_(), -30);
  sqSapoRows_().forEach(function (x) { if (x.loai !== 'mon' || x.ngay < tu) return; (x.d.mon || []).forEach(function (a) { var sl = so_(a.sl), g = sl > 0 ? Math.round(so_(a.tien) / sl / 1000) * 1000 : 0, k = khongDau_(a.ten); if (!(g > 0)) return; var o = d[k] = d[k] || {}; o[g] = (o[g] || 0) + sl; }); });
  Object.keys(d).forEach(function (k) { m[k] = { gia: +Object.keys(d[k]).sort(function (a, b) { return d[k][b] - d[k][a]; })[0], tu: 'theo Sapo' }; });
  dbMenu_(true).forEach(function (x) { x.bt.forEach(function (b) { if (!(b.gia > 0)) return; var g = { gia: b.gia, tu: 'theo menu' }; if (b.t) m[khongDau_(x.ten + ' (' + b.t + ')')] = g; if (!b.t || x.bt.length === 1) m[khongDau_(x.ten)] = g; }); });
  return m;
}
function ctXem_() {
  var c = kmCtDs_(), ct = ctDoc_(), gb = ctGiaBan_(), co = {}, ds = [];
  var nd = function (k) { var x = ct[k]; return x && x.loai !== 'bo' ? sqJ_(x.nd, null) : null; };
  c.mon.forEach(function (m) { var k = khongDau_(m.ten); co[k] = 1; if ((m.bo || m.san) && !nd(k)) return; ds.push({ k: k, ten: m.ten, loai: 'mon', sapo: 1, ban: m.ban, gia: gb[k] || null, dl: m.ds, ct: nd(k), luc: nd(k) ? ct[k].luc : '' }); });
  Object.keys(ct).forEach(function (k) { var x = ct[k]; if (co[k] || x.loai === 'bo') return; ds.push({ k: k, ten: x.ten, loai: x.loai, ban: 0, gia: gb[k] || null, dl: [], ct: nd(k), luc: x.luc }); });
  var an = {}; kmProp_('CT_AN', []).forEach(function (k) { an[k] = 1; });   // món anh bỏ khỏi sổ: chỉ ẩn, công thức và kho giữ nguyên
  return { ds: ds.filter(function (x) { return !an[x.k]; }), an: ds.filter(function (x) { return an[x.k]; }), nvl: ctNvl_(c.kho), homNay: homNay_() };
}
function ctAn_(p) {
  var ks = (Array.isArray(p.ks) ? p.ks : []).slice(0, 300).map(function (k) { return khongDau_(k); }).filter(Boolean), co = {}; if (!ks.length) throw new Error('Chưa chọn món nào.');
  ks.forEach(function (k) { co[k] = 1; });
  return khoa_(function () { var a = kmProp_('CT_AN', []).filter(function (k) { return !co[k]; }); if (p.an) a = a.concat(Object.keys(co)); kmPropGhi_('CT_AN', a); return { n: a.length }; });
}
function ctLuu_(p) {
  var ten = chu_(p.ten, 80), k = khongDau_(ten), loai = p.loai === 'me' ? 'me' : 'mon'; if (!k) throw new Error('Thiếu tên món.');
  var dong = function (d) { return { nvl: chu_(d.nvl, 80), sl: kmSo1_(d.sl), dv: chu_(d.dv, 12), me: d.me ? 1 : 0 }; }, arr = function (a, n) { return (Array.isArray(a) ? a : []).slice(0, n); };
  var kiem = function (d) { if (!(d.sl > 0)) throw new Error('"' + d.nvl + '" chưa có số lượng.'); };
  var ds = arr(p.ds, 60).map(dong).filter(function (d) { return d.nvl; }), dl = arr(p.dl, 60).map(dong), bo = {}; ds.forEach(kiem); dl.forEach(kiem);
  arr(p.dlBo, 60).forEach(function (t) { bo[sqKhoK_(t)] = 1; });
  var nd = { ds: ds, buoc: arr(p.buoc, 40).map(function (b) { return chu_(b, 500); }).filter(Boolean), meo: String(p.meo || '').split('\n').slice(0, 20).map(function (b) { return chu_(b, 300); }).filter(Boolean).join('\n'), phut: kmSo1_(p.phut), gia: kmSo1_(p.gia) };
  if (loai === 'me') { nd.ra = kmSo1_(p.ra); nd.raDv = chu_(p.raDv, 12); }
  var luc = bayGio_(), json = JSON.stringify(nd); if (json.length > 45000) throw new Error('Công thức dài quá, bớt chữ giúp nhé.');
  return khoa_(function () {
    var sh = kmTab_(SOCT_TAB, H_SOCT), cu = ctDoc_()[k];
    if (p.moi && cu && cu.loai !== 'bo') throw new Error('Đã có công thức tên này rồi.');
    var dlCu = ctDl_(k), coDl = {}; dlCu.forEach(function (d) { coDl[sqKhoK_(d.nvl)] = 1; });
    if (cu || dlCu.length) ctBanGhi_(k, ten, 'cu', cu ? cu.nd : '{}', dlCu, cu ? cu.luc : '');   // giữ bản đang dùng trước khi ghi đè
    sh.getRange(cu ? cu.row : sh.getLastRow() + 1, 1, 1, H_SOCT.length).setValues([[k, ten, loai, json, luc, cu ? cu.nd : '']]);
    if (dl.length || Object.keys(bo).length) {   // định lượng dùng chung với tủ bếp: chỉ đổi đúng dòng anh sửa
      var sua = {}; dl.forEach(function (d) { sua[sqKhoK_(d.nvl)] = d.sl; });
      var rows = sqDLRows_().map(function (x) { var kn = sqKhoK_(x.nvl), s = sua[kn]; if (khongDau_(x.mon) !== k) return x; if (s && (x.bat || !coDl[kn])) { x.sl = s; x.bat = true; x.src = 'anh'; x.luc = luc; delete sua[kn]; } else if (x.bat && bo[kn]) { x.bat = false; x.src = 'anh'; x.luc = luc; } return x; });   // bỏ là tắt dòng, không xóa, để còn lấy lại
      dl.forEach(function (d) { var kn = sqKhoK_(d.nvl); if (sua[kn] && !coDl[kn]) { rows.push({ nvl: d.nvl, mon: ten, sl: d.sl, dv: d.dv, bat: true, src: 'anh', luc: luc }); delete sua[kn]; } });
      sqDLGhi_(rows);
      sqBepCPXoa_(''); try { CacheService.getScriptCache().remove('km_goc'); } catch (e) { }
    }
    if (!ctBanDoc_(k).some(function (b) { return b.loai === 'goc'; }) && !cu && !dlCu.length) ctBanGhi_(k, ten, 'goc', json, ctDl_(k), luc);   // công thức mới: lần lưu đầu là bản mặc định
    return { k: k, luc: luc };
  });
}
/* Bản mặc định và các bản cũ (30/12/2026, anh lỡ tay xóa mất đường trong Sốt me): chỉ ghi thêm dòng, không bao giờ xóa dòng nào. */
var SOCT_BAN = 'SQ_CongThucBan', H_SOCT_BAN = ['Khóa', 'Tên', 'Loại (goc, cu)', 'Nội dung (JSON)', 'Bản lúc', 'Ghi lúc'];
function ctDl_(k) { return sqDLRows_().filter(function (x) { return x.bat && khongDau_(x.mon) === k; }).map(function (x) { return { nvl: x.nvl, sl: x.sl, dv: x.dv }; }); }
function ctBanGhi_(k, ten, loai, nd, dl, luc) { var o = sqJ_(nd, null) || {}; o.dl = dl; var sh = kmTab_(SOCT_BAN, H_SOCT_BAN); sh.getRange(sh.getLastRow() + 1, 1, 1, H_SOCT_BAN.length).setValues([[k, ten, loai, JSON.stringify(o), luc || '', bayGio_()]]); }
function ctBanDoc_(k) { return kmDoc_(SOCT_BAN, H_SOCT_BAN).filter(function (r) { return !k || String(r[0]) === k; }).map(function (r) { return { k: String(r[0]), loai: String(r[2]), nd: sqJ_(String(r[3] || ''), null), luc: String(r[4] || r[5] || '') }; }).filter(function (b) { return b.nd; }); }
function ctBan_(p) {
  var k = khongDau_(p.k), ds = ctBanDoc_(k), goc = ds.filter(function (b) { return b.loai === 'goc'; }).pop() || null, cu = ds.filter(function (b) { return b.loai === 'cu'; }).reverse().slice(0, 15);
  if (!cu.length) kmDoc_(SOCT_TAB, H_SOCT).forEach(function (r) { var nd = String(r[0]) === k && r[5] ? sqJ_(String(r[5]), null) : null; if (nd) { nd.dl = ctDl_(k); cu.push({ k: k, loai: 'cu', nd: nd, luc: '' }); } });
  return { goc: goc, cu: cu };
}
// đặt bản đang lưu làm mặc định. p.k: một món; p.het: mọi món chưa có bản mặc định
function ctGoc_(p) {
  return khoa_(function () {
    var ct = ctDoc_(), k = khongDau_(p.k || ''), lam = [], co = {};
    if (!p.het) { if (!ct[k] && !ctDl_(k).length) throw new Error('Chưa có công thức này.'); ctBanGhi_(k, ct[k] ? ct[k].ten : chu_(p.ten, 80), 'goc', ct[k] ? ct[k].nd : '{}', ctDl_(k), bayGio_()); return { n: 1 }; }
    ctBanDoc_('').forEach(function (b) { if (b.loai === 'goc') co[b.k] = 1; }); var luc = bayGio_(), dl = {}, tenDl = {};
    sqDLRows_().forEach(function (x) { if (!x.bat) return; var kk = khongDau_(x.mon); (dl[kk] = dl[kk] || []).push({ nvl: x.nvl, sl: x.sl, dv: x.dv }); tenDl[kk] = x.mon; });
    Object.keys(ct).concat(Object.keys(dl).filter(function (x) { return !ct[x]; })).forEach(function (x) { if (co[x] || (ct[x] && ct[x].loai === 'bo')) return; var o = (ct[x] && sqJ_(ct[x].nd, null)) || {}; o.dl = dl[x] || []; lam.push([x, ct[x] ? ct[x].ten : tenDl[x], 'goc', JSON.stringify(o), luc, luc]); });
    if (lam.length) { var sh = kmTab_(SOCT_BAN, H_SOCT_BAN); sh.getRange(sh.getLastRow() + 1, 1, lam.length, H_SOCT_BAN.length).setValues(lam); } return { n: lam.length };
  });
}
function ctXoa_(p) { return khoa_(function () { var x = ctDoc_()[String(p.k)]; if (!x) throw new Error('Không thấy công thức này.'); kmTab_(SOCT_TAB, H_SOCT).getRange(x.row, 3).setValue('bo'); return {}; }); }   // chỉ ẩn, nội dung vẫn còn trong sheet
function ctGiaLuu_(p) {
  var t = chu_(p.t, 80), k = kmK_(t), gia = kmSo1_(p.gia), cho = kmSo1_(p.cho), quy = kmSo1_(p.quy), dv = chu_(p.dv, 12); if (!k) throw new Error('Thiếu tên nguyên liệu.');
  if (!p.bo && !(quy > 0) && !(gia > 0 && cho > 0)) throw new Error('Điền đủ giá và số lượng.'); if (!p.bo && !dv) throw new Error('Thiếu đơn vị.');
  return khoa_(function () {
    var sh = kmTab_(SOCT_GIA, H_SOCT_GIA), cu = ctGiaDoc_()[k];
    var r = p.bo ? ['', '', '', '', '', '', bayGio_()] : [k, t, gia > 0 ? String(gia) : '', cho > 0 ? String(cho) : '', dv, quy > 0 ? String(quy) : '', bayGio_()];
    if (p.bo && !cu) return {}; sh.getRange(cu ? cu.row : sh.getLastRow() + 1, 1, 1, r.length).setValues([r]); return {};
  });
}
/* Mã riêng của sổ (31/12/2026, anh Đạt dặn: công thức chỉ mình anh xem). Chỉ lưu bản băm, không lưu mã. Sai 5 lần thì khóa 15 phút. Mở xong nhận vé 6 tiếng, có vé mới đọc, ghi được công thức. */
function ctBam_(ma, muoi) { var s = ma; for (var i = 0; i < 300; i++) s = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, muoi + '|' + s, Utilities.Charset.UTF_8)); return s; }
function ctVe_(p) { sqChu_(p.pass); var m = kmProp_('CT_MA', null), v = String(p.ve || ''); if (!m || !/^[\w-]{30,}$/.test(v) || CacheService.getScriptCache().get('ct_ve_' + v) !== m.muoi) throw new Error('Sổ đang khóa, nhập mã để mở.'); }
function ctVeMoi_(m) { var v = Utilities.getUuid(); CacheService.getScriptCache().put('ct_ve_' + v, m.muoi, 21600); return v; }
function ctThu_(ma) {   // thử mã, đếm số lần sai. Đúng thì trả số lần sai từ lần mở trước
  var m = kmProp_('CT_MA', null), s = kmProp_('CT_SAI', {}), nay = Date.now(); if (!m) throw new Error('Chưa tạo mã cho sổ.');
  if (s.den > nay) throw new Error('Sai nhiều lần quá. Chờ ' + Math.ceil((s.den - nay) / 60000) + ' phút rồi thử lại.');
  if (ctBam_(String(ma || ''), m.muoi) === m.bam) { kmPropGhi_('CT_SAI', {}); return s.tong || 0; }
  s = { n: (s.n || 0) + 1, tong: (s.tong || 0) + 1 }; if (s.n >= 5) { s.n = 0; s.den = nay + 900000; } kmPropGhi_('CT_SAI', s);
  throw new Error(s.den ? 'Sai 5 lần, sổ khóa 15 phút.' : 'Mã chưa đúng, còn ' + (5 - s.n) + ' lần.');
}
function ctCat_(p) {   // bản cất phòng hờ: file riêng trong Drive của quán, mỗi tuần một bộ, giữ 12 bộ
  var c = kmProp_('CT_CAT', {}), hn = homNay_(); if (!p.ngay && c.ngay && c.ngay > congNgay_(hn, -7)) return { ngay: c.ngay };
  return khoa_(function () {
    var f = c.id ? SpreadsheetApp.openById(c.id) : SpreadsheetApp.create('Gặm - Bản cất Sổ công thức (riêng tư)');   // mở không được thì báo lỗi, không tự tạo file khác
    if (!c.id) kmPropGhi_('CT_CAT', { id: f.getId(), ngay: '' });
    [[kmTab_(SOCT_TAB, H_SOCT), 'Công thức'], [kmTab_(SOCT_GIA, H_SOCT_GIA), 'Giá'], [sqTabDL_(), 'Định lượng']].forEach(function (a) {
      var v = a[0].getDataRange().getValues().map(function (r) { return r.map(String); }), ten = hn + ' ' + a[1], sh = f.getSheetByName(ten) || f.insertSheet(ten); sh.clearContents(); sh.getRange(1, 1, v.length, v[0].length).setNumberFormat('@').setValues(v);
    });
    var ngays = {}; f.getSheets().forEach(function (s) { var d = s.getName().match(/^(\d{4}-\d\d-\d\d) (Công thức|Giá|Định lượng)$/); if (d) (ngays[d[1]] = ngays[d[1]] || []).push(s); });
    Object.keys(ngays).sort().reverse().slice(12).forEach(function (d) { ngays[d].forEach(function (s) { f.deleteSheet(s); }); });
    kmPropGhi_('CT_CAT', { id: f.getId(), ngay: hn }); return { ngay: hn };
  });
}
KM_API.chu_ct_khoa = function (p) { sqChu_(p.pass); return { co: !!kmProp_('CT_MA', null) }; };
KM_API.chu_ct_mo = function (p) { sqChu_(p.pass); return khoa_(function () { var sai = ctThu_(p.ma); return { ve: ctVeMoi_(kmProp_('CT_MA', null)), sai: sai, cat: kmProp_('CT_CAT', {}).ngay || '' }; }); };
KM_API.chu_ct_ma = function (p) {   // tạo mã lần đầu, hoặc đổi mã (phải đúng mã cũ)
  sqChu_(p.pass); var moi = String(p.moi || ''); if (moi.length < 6 || moi.length > 60) throw new Error('Mã cần từ 6 ký tự trở lên.'); if (moi === String(p.pass)) throw new Error('Đặt mã khác mật khẩu Điều hành nhé.');
  return khoa_(function () { if (kmProp_('CT_MA', null)) ctThu_(p.cu); var m = { muoi: Utilities.getUuid() }; m.bam = ctBam_(moi, m.muoi); kmPropGhi_('CT_MA', m); return { ve: ctVeMoi_(m), sai: 0, cat: kmProp_('CT_CAT', {}).ngay || '' }; });
};
KM_API.chu_ct_dong = function (p) { sqChu_(p.pass); if (/^[\w-]{30,}$/.test(String(p.ve || ''))) CacheService.getScriptCache().remove('ct_ve_' + p.ve); return {}; };
KM_API.chu_ct_cat = function (p) { ctVe_(p); return ctCat_(p); };
KM_API.chu_ct_xem = function (p) { ctVe_(p); return ctXem_(); };
KM_API.chu_ct_luu = function (p) { ctVe_(p); return ctLuu_(p); };
KM_API.chu_ct_xoa = function (p) { ctVe_(p); return ctXoa_(p); };
KM_API.chu_ct_an = function (p) { ctVe_(p); return ctAn_(p); };
KM_API.chu_ct_gia = function (p) { ctVe_(p); return ctGiaLuu_(p); };
KM_API.chu_ct_ban = function (p) { ctVe_(p); return ctBan_(p); };
KM_API.chu_ct_goc = function (p) { ctVe_(p); return ctGoc_(p); };
