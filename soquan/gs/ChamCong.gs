/* ===== 🕘 CHẤM CÔNG (25/12/2026) =====
 * Nhân viên bấm vào / ra trong Sổ Quán khi đang dùng mạng của quán, trên đúng điện thoại đã được anh Đạt duyệt.
 * Mỗi lần vào–ra là 1 dòng ở SQ_ChamCong → 1 ngày ra vô bao nhiêu lần cũng được, chỉ cộng giờ có làm.
 * SQ_CCMay: điện thoại của ai. SQ_CCNhatKy: các lần định chấm giùm. Cài đặt (mạng quán, giờ vô ca, nối bảng lương): Script Property CC_CAI.
 * Giờ luôn lấy theo máy chủ. Ra ca sau nửa đêm (trước 5:00) ghi 24:30, 25:10… thuộc ngày hôm trước.
 * Nhắc giờ: đặt trình kích hoạt theo thời gian (5 phút) cho hàm ccNhac. */
var CC_DOAN = 'SQ_ChamCong', CC_MAY = 'SQ_CCMay', CC_NK = 'SQ_CCNhatKy';
var H_CC_DOAN = ['ID', 'Ngày', 'Tên', 'Vào', 'Ra', 'Trạng thái', 'Dấu', 'Ghi chú', 'Mạng vào', 'Mạng ra', 'Tạo lúc', 'Sửa lúc', 'Người sửa'];
var H_CC_MAY = ['Mã máy', 'Tên', 'Máy', 'Trạng thái', 'Xin lúc', 'Duyệt lúc'];
var H_CC_NK = ['Lúc', 'Loại', 'Tên', 'Chi tiết'];
var CC_TZ = 'Asia/Ho_Chi_Minh';
// giờ ca mặc định anh Đạt chốt 25/12/2026; bạn nào làm giờ khác thì đặt giờ vô, giờ ra riêng ở ⏰ Ca làm (rieng: {K1: ['17:00','22:00']}; bản cũ chỉ lưu giờ vô dạng chữ)
var CC_K = {
  PV: { K1: ['09:30', '16:00'], K2: ['16:00', '22:00'], FULL: ['09:30', '22:00'] },
  BEP: { K1: ['09:00', '16:00'], K2: ['16:00', '22:00'], FULL: ['09:00', '22:00'] }
};

/* ---------- tiện ích ---------- */
function ccTab_(ten, head) { return sqTab_(ten, head, function (sh) { sh.getRange('A:Z').setNumberFormat('@'); }); }
function ccFmt_(d, f) { return d instanceof Date ? Utilities.formatDate(d, CC_TZ, f) : String(d == null ? '' : d).trim(); }
function ccLuc_() { var d = new Date(); return { ngay: ccFmt_(d, 'yyyy-MM-dd'), gio: ccFmt_(d, 'HH:mm'), luc: ccFmt_(d, 'yyyy-MM-dd HH:mm:ss'), ms: d.getTime() }; }
function ccPhut_(g) { var m = /^(\d{1,2}):(\d{2})$/.exec(String(g || '')); return m ? +m[1] * 60 + +m[2] : null; }
function ccGio_(p) { return ('0' + Math.floor(p / 60)).slice(-2) + ':' + ('0' + p % 60).slice(-2); }
function ccCong_(s, n) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10); }
function ccTron_(n) { return Math.round(n * 100) / 100; }
function ccId_(t) { return t + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 1296).toString(36).toUpperCase(); }
function ccIp_(s) { s = String(s || '').trim(); return /^(\d{1,3}\.){3}\d{1,3}$/.test(s) ? s : ''; }
function ccMayMa_(s) { s = String(s || '').trim(); if (!/^[a-z0-9-]{16,60}$/i.test(s)) throw new Error('Máy này chưa có mã. Em tắt app mở lại nhé.'); return s; }
function ccCai_() { var c = sqJ_(PropertiesService.getScriptProperties().getProperty('CC_CAI'), {}) || {}; c.mang = c.mang || []; c.mq = c.mq || []; c.noi = c.noi || {}; c.gio = c.gio || {}; return c; }
function ccCaiGhi_(c) { PropertiesService.getScriptProperties().setProperty('CC_CAI', JSON.stringify(c)); }
// địa chỉ do iPhone (Chuyển tiếp riêng tư iCloud) hoặc app VPN 1.1.1.1 che mạng thật: người ở nhà cũng có thể trùng, nên không bao giờ tính là wifi quán
function ccAn_(ip) { return /^(104\.28|146\.75|140\.248|172\.(22[4-9]|23\d))\./.test(String(ip || '')); }
var CC_LOI_AN = 'Máy này đang ẩn địa chỉ mạng nên app không biết có phải wifi quán không. iPhone: Cài đặt → Wi-Fi → chữ i cạnh tên wifi → tắt "Giới hạn theo dõi địa chỉ IP", rồi mở lại app.';
function ccMangDung_(c) { var han = Date.now() - 3 * 86400e3; return c.mang.filter(function (m) { return !ccAn_(m.ip) && (m.tay || (m.ms || 0) > han); }); }
function ccLaMang_(c, ip) { return !!ip && ccMangDung_(c).some(function (m) { return m.ip === ip; }); }
// định vị dự phòng (anh Đạt chốt 29/12/2026): mạng lạ mà điện thoại đang ở quán thì vẫn chấm được. Chỉ lưu cách quán bao nhiêu mét, không lưu tọa độ của nhân viên
var CC_VT = { lat: 10.8054507, lng: 106.7002568, r: 100 }; // theo Google Maps của quán, anh đặt lại được trong 📶 Wifi quán
function ccVT_(c) { var v = c.vt || {}; return { lat: v.lat || CC_VT.lat, lng: v.lng || CC_VT.lng, r: CC_VT.r, tat: !!v.tat, luc: v.lat ? v.luc || '' : '' }; }
function ccDiem_(v) { if (!v || v.lat == null || v.lng == null) return null; var o = { lat: Number(v.lat), lng: Number(v.lng), acc: Number(v.acc) }; return isFinite(o.lat) && isFinite(o.lng) && isFinite(o.acc) && o.acc >= 0 && Math.abs(o.lat) <= 90 && Math.abs(o.lng) <= 180 && (o.lat || o.lng) ? o : null; }
function ccMet_(a, b) { var k = Math.PI / 180, x = Math.sin((b.lat - a.lat) * k / 2), y = Math.sin((b.lng - a.lng) * k / 2); return Math.round(12742000 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * k) * Math.cos(b.lat * k) * y * y))); }
function ccXemVT_(c, v) { // null = không gửi vị trí
  var q = ccVT_(c), d = ccDiem_(v); if (q.tat || !d) return null; var m = ccMet_(q, d);
  if (d.acc > 150) return { m: m, loi: 'Điện thoại báo vị trí chưa đủ rõ. Em bật "Vị trí chính xác", ra chỗ thoáng rồi bấm lại.' };
  if (m - Math.min(d.acc, 50) > q.r) return { m: m, loi: 'Điện thoại báo em đang cách quán khoảng ' + (m < 1000 ? m + ' m' : ccTron_(m / 1000).toString().replace('.', ',') + ' km') + ' nên chưa chấm được.' };
  return { m: m, ok: true };
}
function ccVTGhi_(ghi) { var a = /VITRI vao (\d+)m/.exec(ghi || ''), b = /VITRI ra (\d+)m/.exec(ghi || ''); return a || b ? { vao: a ? +a[1] : null, ra: b ? +b[1] : null } : null; }
function ccVTLuu_(p) {
  return ccKhoa_(function () {
    var c = ccCai_(), v = c.vt || {};
    if ('tat' in p) v.tat = p.tat ? 1 : 0;
    if (p.vt) { var d = ccDiem_(p.vt); if (!d) throw new Error('Chưa đọc được vị trí.'); if (d.acc > 60) throw new Error('Vị trí chưa đủ rõ (lệch tới ' + Math.round(d.acc) + ' m). Anh ra chỗ thoáng rồi bấm lại.'); v.lat = d.lat; v.lng = d.lng; v.luc = ccLuc_().luc; }
    if (p.goc) { delete v.lat; delete v.lng; delete v.luc; }
    c.vt = v; ccCaiGhi_(c); return {};
  });
}
/* ---------- khóa riêng + nhớ tạm (31/12/2026): chấm công không đứng chờ kho, hóa đơn; xem thì không phải đọc bảng mỗi lần ---------- */
var _CC_DOI = {};   // tên bạn vừa đổi giờ công trong lượt này
function ccKhoa_(fn) {
  var k = LockService.getUserLock(); if (!k.tryLock(20000)) throw new Error('Máy chủ đang bận, em bấm lại nhé.');
  try { return fn(); } finally {
    try { SpreadsheetApp.flush(); Object.keys(_CC_DOI).forEach(function (t) { ccQuenNho_(ccKhoaTen_(t)); }); _CC_DOI = {}; } finally { k.releaseLock(); }
  }
}
function ccKhoaTen_(ten) { return 'cc_r_' + encodeURIComponent(ten).slice(0, 150); }
// nhớ theo phiên bản: ghi xong thì đổi phiên bản, bản đang đọc dở có lưu trễ cũng không ai dùng
function ccNho_(khoa, giay, fn) {
  var v = sqCacheGet_('v_' + khoa) || 0, k = khoa + '_' + v, c = sqCacheGet_(k); if (c) return c;
  c = fn(); sqCachePut_(k, c, giay); return c;
}
function ccQuenNho_(khoa) { sqCachePut_('v_' + khoa, Date.now() + Math.random(), 21600); }
function ccRowsCua_(ten, tu) { return ccNho_(ccKhoaTen_(ten) , 600, function () { return { tu: tu, ds: ccRows_(tu).filter(function (x) { return x.ten === ten; }) }; }); }
function ccMayNho_() { return ccNho_('cc_may', 600, ccMayRows_); }
// điện thoại tự gửi lại khi mạng yếu: cùng một lần bấm (rid) thì chỉ ghi một lần
function ccMotLan_(nv, p, fn) {
  var rid = /^[a-z0-9]{8,40}$/i.test(String(p.rid || '')) ? 'cc_b_' + encodeURIComponent(nv.ten).slice(0, 150) + '_' + p.rid : '';
  return ccKhoa_(function () { if (rid && sqCacheGet_(rid)) return ''; var l = fn(); if (rid && !l) sqCachePut_(rid, 1, 3600); return l; });
}
function ccNK_(loai, ten, ct) { var sh = ccTab_(CC_NK, H_CC_NK); sh.getRange(sh.getLastRow() + 1, 1, 1, 4).setValues([[ccLuc_().luc, loai, ten, ct]]); }

/* ---------- đọc / ghi ---------- */
function ccRows_(tu, den) {
  var sh = ccTab_(CC_DOAN, H_CC_DOAN), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, H_CC_DOAN.length).getValues().map(function (r, i) {
    return { _row: i + 2, id: String(r[0]), ngay: ccFmt_(r[1], 'yyyy-MM-dd'), ten: String(r[2]), vao: ccFmt_(r[3], 'HH:mm'), ra: ccFmt_(r[4], 'HH:mm'), tt: String(r[5]), dau: String(r[6]), ghi: String(r[7]), ipVao: String(r[8]), ipRa: String(r[9]), tao: String(r[10]), sua: String(r[11]), ai: String(r[12]) };
  }).filter(function (x) { return x.id && x.tt !== 'bo' && (!tu || x.ngay >= tu) && (!den || x.ngay <= den); });
}
function ccGhi_(x) {
  var sh = ccTab_(CC_DOAN, H_CC_DOAN), row = x._row || sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, H_CC_DOAN.length).setValues([[x.id, x.ngay, x.ten, x.vao || '', x.ra || '', x.tt || '', x.dau || '', x.ghi || '', x.ipVao || '', x.ipRa || '', x.tao || ccLuc_().luc, x.sua || '', x.ai || '']]);
  x._row = row; _CC_DOI[x.ten] = 1; return x;
}
function ccMayRows_() {
  var sh = ccTab_(CC_MAY, H_CC_MAY), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, H_CC_MAY.length).getValues().map(function (r, i) { return { _row: i + 2, ma: String(r[0]), ten: String(r[1]), may: String(r[2]), tt: String(r[3]), xin: String(r[4]), duyet: String(r[5]) }; }).filter(function (x) { return x.ma; });
}
function ccMayTT_(ds, ma, ten) { // máy này đang là của ai
  var cua = ds.filter(function (x) { return x.ma === ma && (x.tt === 'ok' || x.tt === 'cho'); });
  var khac = cua.filter(function (x) { return x.ten !== ten; })[0]; if (khac) return { tt: 'khac', cua: khac.ten };
  if (cua[0]) return { tt: cua[0].tt };
  return { tt: 'chua', coMay: ds.some(function (x) { return x.ten === ten && x.tt === 'ok'; }) };
}

/* ---------- hồ sơ lương: chỉ dùng trong máy chủ + trả cho anh Đạt, không gửi cho nhân viên ---------- */
function ccHoSo_() {
  var c = sqCacheGet_('cc_hs2'); if (c) return c;
  var docs = sqLuongDs_().docs, th = ccLuc_().ngay.slice(0, 7), moi = '', out = {};
  Object.keys(docs).forEach(function (k) { var m = /^staff-(\d{4}-(?:0[1-9]|1[0-2]))\//.exec(k); if (m && m[1] <= th && m[1] > moi) moi = m[1]; });
  Object.keys(docs).forEach(function (k) {
    if (!moi || k.indexOf('staff-' + moi + '/') !== 0) return; var d = docs[k]; if (d.xoa) return;
    var cas = {}; Object.keys(d.std || {}).forEach(function (x) { cas[x] = 1; }); (d.shifts || []).forEach(function (s) { cas[s.ca] = 1; });
    out[k.split('/')[1]] = { ten: d.name || '', sapo: d.sapo || '', rate: +d.rate || 0, base: +d.base || 0, fixed: !!d.fixed, round9: !!d.round9, bep: d.grp === 'BEP', full: cas['Full ca'] && !cas['Ca 1'] && !cas['Ca 2'] ? true : (!Object.keys(cas).length && d.grp === 'BEP') };
  });
  sqCachePut_('cc_hs2', out, 1800);   // sửa bảng lương thì sqDoi_ (SoQuan.gs) xóa
  return out;
}
function ccNoi_(ten, cai, hs) { // tên trong Sổ Quán → mã trong Bảng lương
  if (Object.prototype.hasOwnProperty.call(cai.noi, ten)) return hs[cai.noi[ten]] ? cai.noi[ten] : '';
  var k = khongDau_(ten), ids = Object.keys(hs);
  var dung = ids.filter(function (i) { return khongDau_(hs[i].ten) === k || khongDau_(hs[i].sapo) === k; });
  return dung.length === 1 ? dung[0] : '';
}

/* ---------- ca làm của 1 bạn: ca đã chọn + giờ chuẩn từng ca (giờ riêng đè lên giờ mặc định) ---------- */
function ccLich_(g, h, vai) {
  g = g || {}; var bep = g.bp ? g.bp === 'BEP' : h ? h.bep : /bếp/i.test(vai || ''), b = CC_K[bep ? 'BEP' : 'PV'], rieng = g.rieng || {}, k = {};
  Object.keys(b).forEach(function (c) { var t = rieng[c]; k[c] = Array.isArray(t) ? [t[0] || b[c][0], t[1] || b[c][1]] : [t || b[c][0], b[c][1]]; });
  var ca = g.mien ? [] : ['K1', 'K2', 'FULL'].filter(function (c) { return (g.ca || []).indexOf(c) >= 0; });
  var cs = ca.map(function (c) { return { c: c, vao: k[c][0], ra: k[c][1], a: ccPhut_(k[c][0]), e: ccPhut_(k[c][1]) }; }).sort(function (x, y) { return x.a - y.a; });
  return { mien: !!g.mien, ca: ca, cs: cs, md: b, het: cs.length ? Math.max.apply(null, cs.map(function (x) { return x.e; })) : null, vao: cs.map(function (x) { return x.vao; }), nghi: g.nghi || [], rieng: rieng, k: k, bep: bep, full: ca.length ? ca.indexOf('FULL') >= 0 : !!(h && h.full) };
}
// giờ hết ca chuẩn khi quên bấm ra: ca đã chọn nào còn chạy sau giờ vô; không ca nào hợp thì theo giờ mặc định
function ccHetCa_(g, v) {
  var ds = g.cs.filter(function (x) { return x.e - v > 60; }); if (ds.length) return Math.max.apply(null, ds.map(function (x) { return x.e; }));
  return ccPhut_(g.md[g.full || v >= 900 ? 'K2' : 'K1'][1]);
}
// đi trễ: mỗi ca đã chọn so với lần vào đầu tiên trong ca đó, quá 5 phút mới tính
function ccTre_(g, segs, ngay) {
  if (!ccCoLich_(g, ngay)) return [];
  return g.cs.map(function (x, i) {
    var het = i + 1 < g.cs.length ? Math.min(x.e, g.cs[i + 1].a) : x.e, dau = null;
    segs.forEach(function (s) { var v = ccPhut_(s.vao), r = s.ra ? ccPhut_(s.ra) : 9999; if (v < het && r > x.a && (dau == null || v < dau)) dau = v; });
    var sau = g.cs[i + 1]; if (dau != null && sau && Math.abs(dau - sau.a) < dau - x.a) dau = null; // vô gần giờ ca sau hơn: bữa đó làm ca sau, không phải trễ ca trước
    return { ca: x.c, vao: x.vao, phut: dau == null ? 0 : dau - x.a };
  }).filter(function (x) { return x.phut > 5; });
}

/* ---------- quên bấm: 3 lần đầu trong tháng trừ 30 phút mỗi lần, từ lần thứ 4 trừ 1 tiếng (anh Đạt chốt 25/12/2026) ----------
 * Đếm chung cả quên vào lẫn quên ra, kể cả lần anh đã duyệt. Lần anh tự sửa giờ ở Điều hành thì không trừ, không đếm. */
var CC_QUEN_LAN = 3, CC_QUEN_TU = '2027-01-01'; // ngày trước mốc này tính như cũ, không đếm
function ccTru_(rows, L) { // ghi vào từng dòng: truV / truR = số phút trừ, lanV / lanR = lần thứ mấy trong tháng
  var dem = {};
  rows.slice().sort(function (a, b) { return a.ngay + a.vao < b.ngay + b.vao ? -1 : 1; }).forEach(function (x) {
    x.truV = x.truR = 0; if (x.tt === 'bo' || x.ngay < CC_QUEN_TU) return;
    var k = x.ten + '|' + x.ngay.slice(0, 7), mo = !x.ra && (x.ngay === L.ngay || (x.ngay === ccCong_(L.ngay, -1) && L.gio < '05:00'));
    if (/quên chấm vào/i.test(x.dau)) { x.lanV = dem[k] = (dem[k] || 0) + 1; x.truV = x.lanV > CC_QUEN_LAN ? 60 : 30; }
    if (/quên chấm ra/i.test(x.dau) || (!x.ra && !mo)) { x.lanR = dem[k] = (dem[k] || 0) + 1; x.truR = x.lanR > CC_QUEN_LAN ? 60 : 30; }
  });
  return rows;
}
function ccTruChu_(phut, lan) { return 'lần quên thứ ' + lan + ' trong tháng, trừ ' + (phut === 60 ? '1 tiếng' : phut + ' phút'); }

/* ---------- tính giờ 1 đoạn (gọi ccTru_ cho các dòng trước) ---------- */
function ccCa_(g, v, r) { if (g.full) return 'Full ca'; return (v + r) / 2 < 16 * 60 ? 'Ca 1' : 'Ca 2'; }
function ccTinh_(x, h, L, g) {
  var v = ccPhut_(x.vao), r = ccPhut_(x.ra), o = { vin: x.vao, vout: x.ra, h: 0, dau: x.dau || '', mo: false };
  if (h && h.round9 && v < 540) { v = 540; o.vin = '09:00'; }
  if (x.truV) { v += x.truV - (/Quên chấm VÀO → tính/.test(x.dau) ? 30 : 0); o.vin = ccGio_(v); o.dau += ' · ' + ccTruChu_(x.truV, x.lanV) + ', tính ' + o.vin; } // app tự điền giờ vào thì đã cộng sẵn 30 phút
  if (r == null) {
    var p = ccPhut_(L.gio);
    if (x.ngay === L.ngay || (x.ngay === ccCong_(L.ngay, -1) && p < 300)) { o.mo = true; r = x.ngay === L.ngay ? p : p + 1440; }
    else {
      r = Math.max(v, ccHetCa_(g, v) - (x.truR || 30)); o.vout = ccGio_(r);
      o.dau = (o.dau ? o.dau + '; ' : '') + 'Quên chấm RA → tính ' + o.vout + ' (giờ chuẩn -' + (x.truR || 30) + 'p)' + (x.truR ? ' · ' + ccTruChu_(x.truR, x.lanR) : ''); o.quen = true;
    }
  } else if (x.truR) { r = Math.max(v, r - x.truR); o.vout = ccGio_(r); o.dau += ' · ' + ccTruChu_(x.truR, x.lanR) + ', tính ' + o.vout; }
  o.ca = ccCa_(g, v, r);
  o.h = ccTron_(Math.max(0, r - v) / 60);
  if (x.tt === 'cho') { o.hCho = o.h; o.h = 0; }
  return o;
}
function ccMo_(rows, ten, L) { // đoạn đang mở của bạn này (kể cả ca hôm qua nếu chưa tới 5:00 sáng)
  var hq = ccCong_(L.ngay, -1), dem = L.gio < '05:00';
  return rows.filter(function (x) { return x.ten === ten && !x.ra && (x.ngay === L.ngay || (dem && x.ngay === hq)); }).pop() || null;
}
function ccRaLuc_(x, L) { return x.ngay === L.ngay ? L.gio : ccGio_(ccPhut_(L.gio) + 1440); }
function ccCoLich_(g, ngay) { return !!g && (g.vao || []).length > 0 && (g.nghi || []).indexOf(new Date(ngay + 'T00:00:00Z').getUTCDay()) < 0; }
function ccThieu_(g, segs, L) { // giờ vô ca đã tới mà chưa thấy bấm: trả về giờ đó
  if (!ccCoLich_(g, L.ngay)) return '';
  var p = ccPhut_(L.gio), ds = g.cs, kq = '';
  ds.forEach(function (x, i) {
    var a = x.a, het = i + 1 < ds.length ? Math.min(x.e, ds[i + 1].a) : x.e;
    if (p < a || p >= het) return;
    var co = segs.some(function (s) { var v = ccPhut_(s.vao), r = s.ra ? ccPhut_(s.ra) : 9999; return v < het && r > a; });
    if (!co) kq = x.vao;
  });
  return kq;
}

// mở app ở quán mà chưa chấm: hiện lời nhắc (bỏ qua được). Trả về {ca} hoặc null. Bạn được miễn (chủ quán) thì không nhắc. Có giờ vô ca thì từ 30 phút trước ca; chưa đặt giờ thì cả ngày tới 21:00, miễn hôm nay chưa chấm lần nào
function ccChan_(g, segs, L) {
  var p = ccPhut_(L.gio); if (p < 360 || p >= 1260 || (g && g.mien)) return null;
  if (!g || !(g.vao || []).length) return segs.length ? null : { ca: '' };
  if (!ccCoLich_(g, L.ngay)) return null;
  var ca = ccThieu_(g, segs, L) || g.vao.filter(function (v) { var a = ccPhut_(v); return p >= a - 30 && p < a; })[0];
  return ca ? { ca: ca } : null;
}

/* ---------- nhân viên ---------- */
function ccNguoi_(pin) {
  var nv = sqNV_(pin);
  var c = sqCacheGet_('sq_nv');   // sqNV_ vừa nạp
  if (!(c ? c.slice(1).some(function (r) { return String(r[0]).trim() === nv.ten && !/x/i.test(String(r[3])); }) : sqNVDs_().ds.some(function (x) { return x.ten === nv.ten && !x.nghi; }))) throw new Error('Mã này không phải của một nhân viên nên không chấm công được.');
  return nv;
}
function ccXem_(nv, p) {
  var L = ccLuc_(), cai = ccCai_(), hs = ccHoSo_(), h = hs[ccNoi_(nv.ten, cai, hs)], g = ccLich_(cai.gio[nv.ten], h, nv.vai), ip = ccIp_(p.ip);
  var tu = L.ngay.slice(0, 8) + '01', hq = ccCong_(L.ngay, -1), nho = ccRowsCua_(nv.ten, ccCong_(tu, -3)), rows = ccTru_(nho.tu === ccCong_(tu, -3) ? nho.ds : ccRows_(ccCong_(tu, -3)).filter(function (x) { return x.ten === nv.ten; }), L);
  var mo = ccMo_(rows, nv.ten, L), ngay = mo ? mo.ngay : L.ngay, hn = rows.filter(function (x) { return x.ngay === ngay; });
  var may = ccMayTT_(ccMayNho_(), ccMayMa_(p.may), nv.ten), thang = 0;
  rows.forEach(function (x) { if (x.ngay >= tu) thang += ccTinh_(x, h, L, g).h; });
  var treo = rows.filter(function (x) { return !x.ra && x.tt !== 'cho' && x !== mo && x.ngay >= ccCong_(L.ngay, -3); }).pop();
  return {
    ten: nv.ten, vai: nv.vai, ngay: L.ngay, gio: L.gio, ms: L.ms, may: may, wifi: ccAn_(ip) ? 'an' : !ccMangDung_(cai).length ? 'chuacai' : ccLaMang_(cai, ip) ? 'ok' : 'khac', coIp: !!ip, dv: !ccVT_(cai).tat,
    mo: mo ? { id: mo.id, vao: mo.vao, tt: mo.tt } : null, muon: mo ? 'ra' : ccQuenVao_(hn, L, g) ? 'quenvao' : 'vao',
    hn: hn.map(function (x) { var t = ccTinh_(x, h, L, g); return { vao: x.vao, ra: x.ra, tt: x.tt, tinh: t.vin !== x.vao ? t.vin : '', h: x.tt === 'cho' ? t.hCho : t.h, dau: x.dau }; }),
    thang: ccTron_(thang), treo: treo ? { id: treo.id, ngay: treo.ngay, vao: treo.vao } : null,
    ca: g.cs.map(function (x) { return { ca: x.c, vao: x.vao, ra: x.ra }; }), tre: ccTre_(g, hn, ngay),
    nhac: mo ? (L.gio < '05:00' || ccPhut_(L.gio) >= ccNhacRa_(g)[0] ? 'ra' : '') : (ccThieu_(g, hn, L) ? 'vao' : ''), gioCa: ccThieu_(g, hn, L), hoi: !mo && may.tt === 'ok' && ccLaMang_(cai, ip) && !ccQuenVao_(hn, L, g) ? ccChan_(g, hn, L) : null
  };
}
// giờ nhắc bấm ra: 22:00 và 22:30; ca hết sớm thì nhắc thêm lúc hết ca 10 phút, ca hết sau 22:00 thì dời theo giờ hết ca
function ccNhacRa_(g) { if (g.het > 1320) return [Math.min(g.het + 10, 1430)]; return g.het != null && g.het < 1310 ? [g.het + 10, 1320, 1350] : [1320, 1350]; }
// bấm lúc sắp hết ca mà chưa có giờ vào → đây là giờ RA, bạn đó quên bấm vào. Từ 21:00: ai cũng vậy; bạn hết ca sớm: từ 1 tiếng trước giờ hết ca. Mới vô ca chưa tới 2 tiếng thì là đi trễ, không phải quên
function ccQuenVao_(hn, L, g) {
  var p = ccPhut_(L.gio); if (g.cs.some(function (x) { return p >= x.a - 30 && p < Math.min(x.a + 120, x.e - 30); })) return false;
  if (L.gio >= '21:00') return !hn.some(function (x) { return !x.ra || x.ra > '16:30'; });
  return g.het != null && !hn.length && p >= g.het - 60;
}
// báo cáo riêng của từng bạn: chỉ giờ, ngày làm, lần quên. KHÔNG có lương, thưởng
function ccBaoCao_(nv, p) {
  var L = ccLuc_(), th = /^\d{4}-(0[1-9]|1[0-2])$/.test(p.thang || '') && p.thang <= L.ngay.slice(0, 7) ? p.thang : L.ngay.slice(0, 7), cai = ccCai_(), hs = ccHoSo_(), h = hs[ccNoi_(nv.ten, cai, hs)], g = ccLich_(cai.gio[nv.ten], h, nv.vai);
  var tat = ccTru_(ccRows_('', th + '-31').filter(function (x) { return x.ten === nv.ten; }), L), dau = tat.reduce(function (m, x) { return !m || x.ngay < m ? x.ngay : m; }, ''), ngay = {}, tong = 0, quen = 0, cho = 0;
  tat.forEach(function (x) {
    if (x.ngay < th + '-01') return; var t = ccTinh_(x, h, L, g), q = !!t.quen || /quên/i.test(t.dau), n = ngay[x.ngay] = ngay[x.ngay] || { ngay: x.ngay, h: 0, doan: [] };
    n.doan.push({ vao: x.vao, ra: x.ra, tinhVao: t.vin, tinhRa: t.vout, h: x.tt === 'cho' ? t.hCho : t.h, mo: t.mo, quen: q, tt: x.tt, dau: t.dau }); n.h = ccTron_(n.h + t.h); tong += t.h; if (q) quen++; if (x.tt === 'cho') cho++;
  });
  var lam = Object.keys(ngay).length;
  if (dau) for (var d = th + '-01'; d < L.ngay && d.slice(0, 7) === th; d = ccCong_(d, 1)) if (d > dau && !ngay[d] && ccCoLich_(g, d)) ngay[d] = { ngay: d, h: 0, doan: [], khong: true };
  return { thang: th, nay: L.ngay.slice(0, 7), dau: dau.slice(0, 7), tong: ccTron_(tong), soNgay: lam, quen: quen, cho: cho,
    ngay: Object.keys(ngay).sort().reverse().map(function (k) { ngay[k].doan.sort(function (a, b) { return a.vao < b.vao ? -1 : 1; }); return ngay[k]; }) };
}
function ccKiemMay_(nv, ma) {
  if (ccMayTT_(ccMayNho_(), ma, nv.ten).tt === 'ok') return '';
  var m = ccMayTT_(ccMayRows_(), ma, nv.ten);
  if (m.tt === 'khac') { ccNK_('Chấm giùm', nv.ten, 'Bấm chấm công cho ' + nv.ten + ' trên máy của ' + m.cua); return 'Máy này đã đăng ký cho ' + m.cua + ', không chấm công cho người khác được.'; }
  if (m.tt === 'cho') return 'Máy của em đang chờ anh Đạt duyệt.';
  if (m.tt !== 'ok') return 'Em đăng ký máy này trước nhé.';
  return '';
}
// điện thoại đầu tiên của mỗi bạn: bấm chấm công là nhớ luôn, anh khỏi duyệt. Từ máy thứ hai mới phải duyệt
function ccMayDau_(nv, ma, p) {
  if (ccMayTT_(ccMayNho_(), ma, nv.ten).tt === 'ok') return false;
  var ds = ccMayRows_(), m = ccMayTT_(ds, ma, nv.ten); if (m.tt !== 'chua' || m.coMay) return false;
  var sh = ccTab_(CC_MAY, H_CC_MAY), luc = ccLuc_().luc;
  ds.filter(function (x) { return x.ten === nv.ten && x.tt === 'cho'; }).forEach(function (x) { sh.getRange(x._row, 4).setValue('bo'); });
  sh.getRange(sh.getLastRow() + 1, 1, 1, 6).setValues([[ma, nv.ten, chu_(p.tenMay, 60), 'ok', luc, luc]]); SpreadsheetApp.flush(); ccQuenNho_('cc_may');
  ccNK_('Máy đầu tiên', nv.ten, 'App tự nhớ: ' + (chu_(p.tenMay, 60) || 'máy mới')); return true;
}
function ccXinMay_(nv, p) {
  var ma = ccMayMa_(p.may), bao = 0;
  var loi = ccKhoa_(function () {
    var ds = ccMayRows_(), m = ccMayTT_(ds, ma, nv.ten);
    if (m.tt === 'khac') { ccNK_('Chấm giùm', nv.ten, 'Xin đăng ký máy của ' + m.cua + ' cho ' + nv.ten); return 'Máy này đã đăng ký cho ' + m.cua + '.'; }
    if (m.tt !== 'chua') return '';
    var sh = ccTab_(CC_MAY, H_CC_MAY);
    ds.filter(function (x) { return x.ten === nv.ten && x.tt === 'cho'; }).forEach(function (x) { sh.getRange(x._row, 4).setValue('bo'); });
    sh.getRange(sh.getLastRow() + 1, 1, 1, 6).setValues([[ma, nv.ten, chu_(p.tenMay, 60), 'cho', ccLuc_().luc, '']]); SpreadsheetApp.flush(); ccQuenNho_('cc_may'); bao = 1;
    return '';
  });
  if (loi) throw new Error(loi);
  if (bao) qlBao_({ muc: 'cc', chu: 1, id: 'may-' + ma.slice(0, 8), title: '📱 ' + qlTen_(nv.ten) + ' xin đăng ký điện thoại chấm công', body: (chu_(p.tenMay, 60) || 'Máy mới') + '\nBấm để duyệt' });
  return ccXem_(nv, p);
}
function ccBam_(nv, p) {
  var ma = ccMayMa_(p.may), ip = ccIp_(p.ip), xin = !!p.xin, bao = null, mang = '';
  var loi = ccMotLan_(nv, p, function () {
    ccMayDau_(nv, ma, p);
    var l = ccKiemMay_(nv, ma); if (l) return l;
    var cai = ccCai_(), dung = ccLaMang_(cai, ip);
    var vt = dung ? null : ccXemVT_(cai, p.vt), oQuan = !!(vt && vt.ok);
    if (vt && !oQuan && !xin) return mang = vt.loi;
    if (ccAn_(ip) && !oQuan) return mang = CC_LOI_AN;
    if (!dung && !oQuan && !xin) return mang = 'Chưa thấy wifi quán. Em kết nối wifi quán rồi bấm lại.';
    if (!dung && !oQuan && !ip) return mang = 'Chưa đọc được mạng của máy. Em bật wifi rồi thử lại.';
    var L = ccLuc_(), rows = ccRows_(ccCong_(L.ngay, -1)).filter(function (x) { return x.ten === nv.ten; }), mo = ccMo_(rows, nv.ten, L), hn = rows.filter(function (x) { return x.ngay === L.ngay; });
    var cho = function (x) { if (dung) return; if (oQuan) { x.ghi = (x.ghi ? x.ghi + '; ' : '') + 'VITRI ' + (p.muon === 'ra' || p.muon === 'quenvao' ? 'ra ' : 'vao ') + vt.m + 'm'; return; } bao = x; x.tt = 'cho'; x.ghi = (x.ghi ? x.ghi + '; ' : '') + 'MANG ' + ip; };
    if (p.muon === 'ra') {
      if (!mo) { var c = rows[rows.length - 1]; return c && c.ra && Math.abs(ccPhut_(c.ra) - ccPhut_(ccRaLuc_(c, L))) <= 2 ? '' : 'Em chưa bấm vào ca.'; }
      mo.ra = ccRaLuc_(mo, L); mo.ipRa = ip; mo.sua = L.luc; mo.ai = nv.ten; cho(mo); ccGhi_(mo); return '';
    }
    if (mo) return ccPhut_(L.gio) - ccPhut_(mo.vao) <= 2 && mo.ngay === L.ngay ? '' : 'Em đang trong ca từ ' + mo.vao + ' rồi.';
    var x = { id: ccId_('CC'), ngay: L.ngay, ten: nv.ten, vao: L.gio, ipVao: ip, tao: L.luc };
    if (p.muon === 'quenvao') {
      var hs = ccHoSo_(), h = hs[ccNoi_(nv.ten, cai, hs)], g = ccLich_(cai.gio[nv.ten], h, nv.vai);
      if (!ccQuenVao_(hn, L, g)) return 'Em bấm lại giúp nhé, giờ công vừa đổi.';
      var p0 = ccPhut_(L.gio), hop = g.cs.filter(function (c) { return p0 > c.a + 30 && g.het >= p0 - 150; }), chuan = hop.length ? hop[hn.length ? hop.length - 1 : 0].a : ccPhut_(g.md[!hn.length && g.full ? 'FULL' : 'K2'][0]), sau = hn.length && hn[hn.length - 1].ra || '';
      x.vao = ccGio_(Math.min(chuan + 30, p0)); if (sau > x.vao) x.vao = sau;
      x.ra = L.gio; x.ipRa = ip; x.dau = 'Quên chấm VÀO → tính ' + x.vao + ' (giờ chuẩn +30p)';
    } else {
      if (p.cu) { var hs1 = ccHoSo_(), h1 = hs1[ccNoi_(nv.ten, cai, hs1)]; if (ccQuenVao_(hn, L, ccLich_(cai.gio[nv.ten], h1, nv.vai))) return 'Giờ này sắp hết ca mà em chưa bấm vào. App đổi nút rồi, em coi lại và bấm giúp nhé.'; }   // màn trên máy để lâu
      var cuoi = hn[hn.length - 1]; if (cuoi && cuoi.ra > L.gio) return 'Giờ ra lần trước (' + cuoi.ra + ') đang trễ hơn bây giờ. Em nhắn anh Đạt sửa giúp.';
    }
    cho(x); ccGhi_(x); return '';
  });
  if (mang && p.rid) { var x0 = ccXem_(nv, p); x0.tu = mang; x0.tuVT = p.vt ? 1 : 0; return x0; }   // app mới: chưa ghi vì mạng, app hỏi vị trí rồi gửi lại
  if (loi) throw new Error(loi);
  if (bao) qlBao_({ muc: 'cc', chu: 1, id: bao.id, title: '🕘 ' + qlTen_(nv.ten) + ' chấm công ngoài wifi quán', body: (p.muon === 'ra' ? 'Ra ca ' + bao.ra : p.muon === 'quenvao' ? 'Quên chấm vào, tính từ ' + bao.vao : 'Vào ca ' + bao.vao) + ', ngày ' + qlNgay_(bao.ngay) + '\nBấm để duyệt' });
  return ccXem_(nv, p);
}
// "Em quên bấm": khai giờ, chờ anh Đạt duyệt mới tính lương
function ccQuen_(nv, p) {
  var ma = ccMayMa_(p.may), gio = String(p.gio || ''), g = ccPhut_(gio), bao = null;
  if (g == null || g > 1439) throw new Error('Em chọn giờ giúp nhé.');
  var loi = ccMotLan_(nv, p, function () {
    ccMayDau_(nv, ma, p);
    var l = ccKiemMay_(nv, ma); if (l) return l;
    var L = ccLuc_(), rows = ccRows_(ccCong_(L.ngay, -3)).filter(function (x) { return x.ten === nv.ten; });
    if (p.loai === 'ra') {
      var x = p.id ? rows.filter(function (r) { return r.id === String(p.id) && !r.ra; })[0] : ccMo_(rows, nv.ten, L);
      if (!x) return 'Không thấy ca nào đang mở.';
      if (g <= ccPhut_(x.vao)) { if (x.ngay < L.ngay && g < 300) g += 1440; else return 'Giờ ra phải sau giờ vào ' + x.vao + '.'; }
      if (x.ngay === L.ngay && g > ccPhut_(L.gio)) return 'Giờ này chưa tới mà em.';
      x.ra = ccGio_(g); x.tt = 'cho'; x.dau = (x.dau ? x.dau + '; ' : '') + 'Báo quên chấm RA → ' + x.ra; x.sua = L.luc; x.ai = nv.ten; ccGhi_(x); bao = ['Giờ ra ' + x.ra, x]; return '';
    }
    if (ccMo_(rows, nv.ten, L)) return 'Em đang trong ca rồi.';
    var hn = rows.filter(function (r) { return r.ngay === L.ngay; });
    if (g > ccPhut_(L.gio)) return 'Giờ này chưa tới mà em.';
    if (hn.some(function (r) { return ccPhut_(r.ra) > g; })) return 'Giờ này trùng với lần trước trong ngày.';
    bao = ['Giờ vào ' + ccGio_(g), ccGhi_({ id: ccId_('CC'), ngay: L.ngay, ten: nv.ten, vao: ccGio_(g), tt: 'cho', dau: 'Báo quên chấm VÀO → ' + ccGio_(g), tao: L.luc })]; return '';
  });
  if (loi) throw new Error(loi);
  if (bao) qlBao_({ muc: 'cc', chu: 1, id: bao[1].id, title: '🕘 ' + qlTen_(nv.ten) + ' báo quên chấm công', body: bao[0] + ', ngày ' + qlNgay_(bao[1].ngay) + '\nBấm để duyệt' });
  return ccXem_(nv, p);
}

/* ---------- anh Đạt ---------- */
function ccNgay_(p) {
  var L = ccLuc_(), ngay = /^\d{4}-\d{2}-\d{2}$/.test(p.ngay || '') ? p.ngay : L.ngay, cai = ccCai_(), hs = ccHoSo_(), nvs = sqNVDs_().ds;
  var tat = ccTru_(ccRows_(ccCong_(ngay < L.ngay ? ngay : L.ngay, -31)), L), rows = tat.filter(function (x) { return x.ngay === ngay; }), mays = ccMayRows_(), ten = {};
  nvs.forEach(function (n) { if (!n.nghi) ten[n.ten] = n.vai; }); rows.forEach(function (x) { if (!(x.ten in ten)) ten[x.ten] = ''; });
  var ds = Object.keys(ten).map(function (t) {
    var id = ccNoi_(t, cai, hs), h = hs[id], g = ccLich_(cai.gio[t], h, ten[t]), r = rows.filter(function (x) { return x.ten === t; }).sort(function (a, b) { return a.vao < b.vao ? -1 : 1; });
    var doan = r.map(function (x) { var k = ccTinh_(x, h, L, g); return { id: x.id, vao: x.vao, ra: x.ra, tinhVao: k.vin, tinhRa: k.vout, h: k.h, hCho: k.hCho || 0, mo: k.mo, quen: !!k.quen, tt: x.tt, dau: k.dau, vt: ccVTGhi_(x.ghi), luong: h ? (h.fixed ? null : Math.round(k.h * h.rate)) : null }; });
    var gio = ccTron_(doan.reduce(function (s, d) { return s + d.h; }, 0)), tre = ccTre_(g, r, ngay), chua = '';
    if (ngay === L.ngay) chua = ccThieu_(g, r, L); else if (ngay < L.ngay && ccCoLich_(g, ngay) && !r.length) chua = g.vao[0];
    var mm = mays.filter(function (x) { return x.ten === t && x.tt === 'ok'; })[0];
    return { ten: t, vai: ten[t], id: id, tenLuong: h ? h.ten : '', cung: !!(h && h.fixed), rate: h ? h.rate : null, doan: doan, gio: gio, luong: h ? (h.fixed ? (gio > 0 ? Math.round(h.base / 26) : 0) : Math.round(gio * h.rate)) : null, tre: tre.reduce(function (s, x) { return s + x.phut; }, 0), treCa: tre, chua: chua, lich: { ca: g.ca, k: g.k, md: g.md, rieng: g.rieng, nghi: g.nghi, bep: g.bep, mien: g.mien }, may: mm ? { ma: mm.ma.slice(0, 8), may: mm.may, duyet: mm.duyet } : null };
  });
  return {
    ngay: ngay, homNay: L.ngay, gio: L.gio, ds: ds, luongDs: Object.keys(hs).map(function (i) { return { id: i, ten: hs[i].ten }; }), viec: ccViec_(mays, cai),
    mang: cai.mang.map(function (m) { return { ip: m.ip, tay: !!m.tay, luc: m.luc, an: ccAn_(m.ip), dung: !ccAn_(m.ip) && (m.tay || (m.ms || 0) > Date.now() - 3 * 86400e3) }; }), mq: cai.mq.map(function (m) { return { ma: m.id.slice(0, 8), luc: m.luc, gap: m.gap || '' }; }),
    vt: ccVT_(cai), laMQ: !!p.mq && cai.mq.some(function (m) { return m.id === p.mq; }), nk: ccNKDs_(), push: !!PropertiesService.getScriptProperties().getProperty('FCM_SA'), pushTen: ccPushTen_(), nhacLuc: PropertiesService.getScriptProperties().getProperty('CC_NHAC_LUC') || ''
  };
}
function ccPushTen_() { try { var o = {}; fcmTokens_().forEach(function (x) { o[x.ten] = 1; }); return Object.keys(o); } catch (e) { return []; } }
function ccNKDs_() { var sh = ccTab_(CC_NK, H_CC_NK), n = sh.getLastRow(); if (n < 2) return []; var tu = Math.max(2, n - 19); return sh.getRange(tu, 1, n - tu + 1, 4).getValues().reverse().map(function (r) { return { luc: ccFmt_(r[0], 'yyyy-MM-dd HH:mm:ss'), loai: String(r[1]), ten: String(r[2]), ct: String(r[3]) }; }); }
// các mạng lạ của một lần chấm (vào và ra có thể khác mạng)
function ccMangCua_(x) { var a = [], m, re = /MANG ([\d.]+)/g; while ((m = re.exec(x.ghi || ''))) if (a.indexOf(m[1]) < 0) a.push(m[1]); return a; }
// nhận mạng rồi thì những lần chờ nào được duyệt theo: chỉ chờ vì mạng lạ. Giờ tự khai (Báo quên) vẫn phải duyệt riêng
function ccTheoMang_(ds, cai, ips) {
  return ds.filter(function (x) { var a = ccMangCua_(x); return x.tt === 'cho' && a.length && !/Báo quên/.test(x.dau) && a.some(function (i) { return ips.indexOf(i) >= 0; }) && a.every(function (i) { return !ccAn_(i) && (ips.indexOf(i) >= 0 || ccLaMang_(cai, i)); }); });
}
function ccGhiDuyet_(g) { return String(g || '').replace(/MANG /g, 'đã duyệt mạng '); } // duyệt rồi thì lần ra ca sau không hỏi lại mạng cũ
function ccDuyetTheo_(ips) {
  var L = ccLuc_(), ds = ccTheoMang_(ccRows_(), ccCai_(), ips);
  ds.forEach(function (x) { x.tt = ''; x.sua = L.luc; x.ai = 'anh Đạt'; if (x.dau) x.dau += ' (anh duyệt)'; x.ghi = ccGhiDuyet_(x.ghi); ccGhi_(x); }); return ds.length;
}
function ccViec_(mays, cai) { // việc chờ anh duyệt: máy mới + giờ công khai lại
  mays = mays || ccMayRows_();
  var v = mays.filter(function (x) { return x.tt === 'cho'; }).map(function (x) {
    var cu = mays.filter(function (y) { return y.ten === x.ten && y.tt === 'ok'; })[0], cua = mays.filter(function (y) { return y.ma === x.ma && y.ten !== x.ten; }).map(function (y) { return y.ten; });
    return { loai: 'may', id: String(x._row), ma: x.ma.slice(0, 8), ten: x.ten, luc: x.xin, may: x.may, cu: cu ? cu.may || 'máy khác' : '', cua: cua[0] || '' };
  });
  cai = cai || ccCai_(); var cho = ccTru_(ccRows_(), ccLuc_()).filter(function (x) { return x.tt === 'cho'; });
  cho.forEach(function (x) { var m = ccMangCua_(x), la = m.filter(function (i) { return !ccLaMang_(cai, i); }), tru = [x.truV ? ccTruChu_(x.truV, x.lanV) : '', x.truR ? ccTruChu_(x.truR, x.lanR) : ''].filter(String).join('; '); v.push({ loai: 'doan', id: x.id, ten: x.ten, ngay: x.ngay, vao: x.vao, ra: x.ra, dau: x.dau + (tru ? ' · Anh duyệt thì app tự trừ: ' + tru : ''), ip: (la.length ? la : m).join(', '), laMang: m.length > 0 && !la.length, theo: la.length ? ccTheoMang_(cho, cai, la).filter(function (y) { return y.id !== x.id; }).map(function (y) { return y.ten + ' ' + y.ngay.slice(8) + '/' + y.ngay.slice(5, 7); }) : [] }); });
  return v;
}
function ccDuyet_(p) {
  return ccKhoa_(function () {
    var L = ccLuc_();
    if (p.loai === 'may') {
      var ds = ccMayRows_(), x = ds.filter(function (r) { return String(r._row) === String(p.id) && r.tt === 'cho' && r.ma.slice(0, 8) === String(p.ma); })[0], sh = ccTab_(CC_MAY, H_CC_MAY);
      if (!x) throw new Error('Yêu cầu này đã xử lý rồi.');
      if (p.ok) ds.forEach(function (r) { if (r !== x && r.tt === 'ok' && (r.ten === x.ten || r.ma === x.ma)) sh.getRange(r._row, 4).setValue('bo'); });
      sh.getRange(x._row, 4, 1, 3).setValues([[p.ok ? 'ok' : 'bo', x.xin, L.luc]]); SpreadsheetApp.flush(); ccQuenNho_('cc_may');
      return {};
    }
    var d = ccRows_().filter(function (r) { return r.id === String(p.id) && r.tt === 'cho'; })[0]; if (!d) throw new Error('Yêu cầu này đã xử lý rồi.');
    var cua = ccMangCua_(d); if (p.ok) d.ghi = ccGhiDuyet_(d.ghi);
    d.tt = p.ok ? '' : 'bo'; d.sua = L.luc; d.ai = 'anh Đạt'; if (p.ok && d.dau) d.dau += ' (anh duyệt)'; ccGhi_(d);
    var ips = cua.filter(function (i) { return !ccAn_(i); }); if (!p.ok || !p.mang || !ips.length) return {};
    ips.forEach(function (i) { ccMangThem_(i, true); }); return { theo: ccDuyetTheo_(ips) };
  });
}
function ccMangThem_(ip, tay) {
  var c = ccCai_(), m = c.mang.filter(function (x) { return x.ip === ip; })[0], L = ccLuc_();
  if (!m) { m = { ip: ip }; c.mang.push(m); }
  if (tay) m.tay = true; m.ms = L.ms; m.luc = L.luc; ccCaiGhi_(c);
}
function ccMangLuu_(p) {
  var ip = ccIp_(p.ip); if (!ip) throw new Error('Chưa đọc được địa chỉ mạng.'); if (!p.xoa && ccAn_(ip)) throw new Error(CC_LOI_AN);
  return ccKhoa_(function () { if (p.xoa) { var c = ccCai_(); c.mang = c.mang.filter(function (m) { return m.ip !== ip; }); ccCaiGhi_(c); return {}; } ccMangThem_(ip, true); return { theo: ccDuyetTheo_([ip]) }; });
}
function ccMQ_(p) { // đặt / bỏ "máy ở quán" (máy để cố định, tự báo khi mạng quán đổi địa chỉ)
  var ma = String(p.mq || '');
  return ccKhoa_(function () {
    var c = ccCai_();
    if (p.xoa) c.mq = c.mq.filter(function (m) { return m.id.slice(0, 8) !== ma.slice(0, 8); });
    else { ccMayMa_(ma); if (!c.mq.some(function (m) { return m.id === ma; })) c.mq.push({ id: ma, luc: ccLuc_().luc }); }
    ccCaiGhi_(c); return {};
  });
}
function ccNhip_(p) {
  var c = ccCai_(), ma = String(p.mq || ''), ip = ccIp_(p.ip); if (!ma || !ip || !c.mq.some(function (m) { return m.id === ma; })) return { la: false }; if (ccAn_(ip)) return { la: true };
  var m = c.mang.filter(function (x) { return x.ip === ip; })[0]; if (m && Date.now() - (m.ms || 0) < 3600e3) return { la: true };
  return ccKhoa_(function () { ccMangThem_(ip, false); var k = ccCai_(); k.mq.forEach(function (x) { if (x.id === ma) x.gap = ccLuc_().luc; }); k.mang = k.mang.filter(function (x) { return x.tay || x.ms > Date.now() - 10 * 86400e3; }); ccCaiGhi_(k); return { la: true }; });
}
function ccSua_(p) { // anh thêm / sửa / xóa 1 lần vào–ra
  return ccKhoa_(function () {
    var L = ccLuc_(), x = null;
    if (p.id) { x = ccRows_().filter(function (r) { return r.id === String(p.id); })[0]; if (!x) throw new Error('Không thấy lần chấm này.'); }
    if (p.xoa) { if (!x) throw new Error('Không thấy lần chấm này.'); x.tt = 'bo'; x.sua = L.luc; x.ai = 'anh Đạt'; ccGhi_(x); return {}; }
    var ngay = x ? x.ngay : String(p.ngay || ''), ten = x ? x.ten : String(p.ten || ''), v = ccPhut_(p.vao), r = p.ra ? ccPhut_(p.ra) : null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay) || !ten) throw new Error('Thiếu ngày hoặc tên.');
    if (v == null || v > 1439) throw new Error('Giờ vào chưa đúng, gõ dạng 09:00.');
    if (p.ra && (r == null || r > 1739)) throw new Error('Giờ ra chưa đúng, gõ dạng 22:00.');
    if (r != null && r <= v) { if (r < 300) r += 1440; else throw new Error('Giờ ra phải sau giờ vào.'); }
    ccRows_(ngay, ngay).forEach(function (y) { if (y.ten !== ten || (x && y.id === x.id)) return; var a = ccPhut_(y.vao), b = y.ra ? ccPhut_(y.ra) : 9999; if (v < b && (r == null ? 9999 : r) > a) throw new Error('Trùng giờ với lần ' + y.vao + ' – ' + (y.ra || 'đang làm') + '.'); });
    x = x || { id: ccId_('CC'), ngay: ngay, ten: ten, tao: L.luc };
    x.vao = ccGio_(v); x.ra = r == null ? '' : ccGio_(r); x.tt = ''; x.dau = 'Anh sửa ở Chấm công'; x.sua = L.luc; x.ai = 'anh Đạt'; ccGhi_(x); return { id: x.id };
  });
}
function ccLichLuu_(p) { // giờ vô ca + ngày nghỉ trong tuần + nối bảng lương của 1 bạn
  var ten = String(p.ten || ''); if (!sqNVDs_().ds.some(function (x) { return x.ten === ten; })) throw new Error('Không thấy nhân viên ' + ten + '.');
  var ca = (p.ca || []).filter(function (c) { return c === 'K1' || c === 'K2' || c === 'FULL'; }), rieng = {};
  if (ca.indexOf('FULL') >= 0) ca = ['FULL'];
  ca.forEach(function (c) { var t = (p.rieng || {})[c]; if (!t) return; if (!Array.isArray(t)) t = [t, CC_K.PV[c][1]]; var v = ccPhut_(t[0]), r = ccPhut_(t[1]), cn = c === 'FULL' ? 'Full ca' : c; if (v == null || r == null || v > 1439 || r > 1439) throw new Error('Giờ ' + cn + ' của ' + ten + ' chưa đúng.'); if (r <= v) throw new Error('Giờ ra ' + cn + ' phải sau giờ vô.'); rieng[c] = [ccGio_(v), ccGio_(r)]; });
  return ccKhoa_(function () {
    var c = ccCai_(), bp0 = (c.gio[ten] || {}).bp; c.gio[ten] = { bp: bp0, mien: !!p.mien, ca: p.mien ? [] : ca, rieng: p.mien ? {} : rieng, nghi: (p.nghi || []).map(Number).filter(function (n) { return n >= 0 && n <= 6; }) };
    if (p.noi !== undefined) { if (p.noi) { Object.keys(c.noi).forEach(function (k) { if (k !== ten && c.noi[k] === p.noi) delete c.noi[k]; }); c.noi[ten] = String(p.noi); } else delete c.noi[ten]; }
    ccCaiGhi_(c); return {};
  });
}
// giờ công cả tháng, đúng kiểu ca của Bảng lương (mỗi ca 1 dòng; ra vô nhiều lần thì có h = tổng giờ thật + doan)
function ccThang_(p) {
  var th = String(p.thang || ''); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(th)) throw new Error('Tháng chưa đúng.');
  var L = ccLuc_(), cai = ccCai_(), hs = ccHoSo_(), out = {}, ko = {}, cho = 0, vai = {};
  sqNVDs_().ds.forEach(function (n) { vai[n.ten] = n.vai; });
  ccTru_(ccRows_(th + '-01', th + '-31'), L).forEach(function (x) {
    if (x.tt === 'cho') { cho++; return; }
    var id = ccNoi_(x.ten, cai, hs), k = ccTinh_(x, hs[id], L, ccLich_(cai.gio[x.ten], hs[id], vai[x.ten])); if (k.mo) return;
    if (!id) { ko[x.ten] = ccTron_((ko[x.ten] || 0) + k.h); return; }
    var n = out[id] = out[id] || { ten: x.ten, gio: 0, ca: {} }, i = +x.ngay.slice(8) - 1, key = i + '|' + k.ca;
    (n.ca[key] = n.ca[key] || []).push(k); n.gio = ccTron_(n.gio + k.h);
  });
  Object.keys(out).forEach(function (id) {
    var n = out[id]; n.shifts = Object.keys(n.ca).map(function (key) {
      var a = key.split('|'), ds = n.ca[key].sort(function (x, y) { return ccPhut_(x.vin) - ccPhut_(y.vin); }), s = { i: +a[0], ca: a[1], vin: ds[0].vin, vout: ds[ds.length - 1].vout, flag: ds.map(function (d) { return d.dau; }).filter(String).join('; ') };
      if (ds.length > 1) { s.h = ccTron_(ds.reduce(function (t, d) { return t + d.h; }, 0)); s.doan = ds.map(function (d) { return d.vin + '–' + d.vout; }); }
      return s;
    }).sort(function (x, y) { return x.i - y.i || (x.ca < y.ca ? -1 : 1); }); delete n.ca;
  });
  return { thang: th, nv: out, khongNoi: ko, cho: cho };
}

/* ---------- 🔔 nhắc chấm công ra màn hình (trình kích hoạt 5 phút) ---------- */
function ccNhac() {
  var L = ccLuc_(), props = PropertiesService.getScriptProperties(), p = ccPhut_(L.gio);
  props.setProperty('CC_NHAC_LUC', L.luc);
  nvDayLai_();   // danh sách nhân viên chưa sang được Lịch nghỉ thì đẩy lại
  qlNghi_();   // đơn nghỉ mới → báo app quản lý (Fcm.gs)
  if (p < 360 || !props.getProperty('FCM_SA')) return;
  var cai = ccCai_(), hs = ccHoSo_(), rows = ccRows_(L.ngay, L.ngay), da = sqJ_(props.getProperty('CC_DA_NHAC'), {}), tk = null, gui = 0;
  if (da.ngay !== L.ngay) da = { ngay: L.ngay, k: {} };
  var bao = function (ten, khoa, title, body) {
    if (da.k[khoa]) return; tk = tk || fcmTokens_(); da.k[khoa] = 1;
    var t = tk.filter(function (x) { return x.ten === ten; }).map(function (x) { return x.token; }); if (!t.length) return;
    try { fcmGui_(t, { title: title, body: body, tag: 'gam-cc', id: 'CHAMCONG' }); gui++; } catch (e) { props.setProperty('FCM_LOG', L.luc + ' · chấm công · ' + String(e && e.message || e).slice(0, 300)); }
  };
  sqNVDs_().ds.forEach(function (n) {
    if (n.nghi || (cai.gio[n.ten] || {}).mien) return;
    var lich = ccLich_(cai.gio[n.ten], hs[ccNoi_(n.ten, cai, hs)], n.vai), r = rows.filter(function (x) { return x.ten === n.ten; }), mo = r.some(function (x) { return !x.ra; });
    if (mo) { ccNhacRa_(lich).forEach(function (m) { if (p >= m && p < m + 25) bao(n.ten, n.ten + '|ra' + m, '🌙 ' + n.ten + ' xong việc chưa?', 'Nhớ chấm công ra, coi chừng quên nhé!'); }); return; }
    var g = ccThieu_(lich, r, L); if (g && p - ccPhut_(g) >= 5 && p - ccPhut_(g) < 45) bao(n.ten, n.ten + '|vao' + g, '🕘 Nhớ chấm công nha ' + n.ten, 'Ca ' + g + ' của em bắt đầu rồi mà chưa chấm. Vô wifi quán rồi bấm chấm công nhé.');
  });
  props.setProperty('CC_DA_NHAC', JSON.stringify(da));
  return gui;
}

/* ---------- cổng ---------- */
var CC_API = {
  nv_cc_bo: function (p) { var nv = ccNguoi_(p.pin), L = ccLuc_(); ccNK_('Không vô ca', nv.ten, 'Mở app ở quán lúc ' + L.gio + ', báo chưa vô ca'); return { ok: 1 }; },
  nv_cc_bc: function (p) { return ccBaoCao_(ccNguoi_(p.pin), p); },
  nv_cc: function (p) { return ccXem_(ccNguoi_(p.pin), p); },
  nv_cc_may: function (p) { return ccXinMay_(ccNguoi_(p.pin), p); },
  nv_cc_bam: function (p) { return ccBam_(ccNguoi_(p.pin), p); },
  nv_cc_quen: function (p) { return ccQuen_(ccNguoi_(p.pin), p); },
  cc_nhip: function (p) { return ccNhip_(p); },
  chu_cc_ngay: function (p) { sqChu_(p.pass); return ccNgay_(p); },
  chu_cc_so: function (p) { sqChu_(p.pass); return { n: ccViec_().length }; },
  chu_cc_duyet: function (p) { sqChu_(p.pass); return ccDuyet_(p); },
  chu_cc_mang: function (p) { sqChu_(p.pass); return ccMangLuu_(p); },
  chu_cc_vt: function (p) { sqChu_(p.pass); return ccVTLuu_(p); },
  chu_cc_mq: function (p) { sqChu_(p.pass); return ccMQ_(p); },
  chu_cc_sua: function (p) { sqChu_(p.pass); return ccSua_(p); },
  chu_cc_lich: function (p) { sqChu_(p.pass); return ccLichLuu_(p); },
  chu_cc_thang: function (p) { sqChu_(p.pass); return ccThang_(p); }
};
