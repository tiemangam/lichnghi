/* 📊 Đánh giá tháng: gom số cả tháng, so tỷ lệ với doanh thu, dựng khung báo cáo 9 phần, xuất file Excel cho Claude (31/12/2026, anh Đạt duyệt mẫu)
   Lời nhận định do Claude viết rồi nạp vào app. File này không chứa số liệu, công thức món, mã PIN. */
(function(){
'use strict';
var KO = { nvl:'nguyên liệu', ga:'ga' }, CO = /^cd:(nha|net|rac|qc)$/;   // khoản cố định: khách đông cũng không tăng
function vn(n, k){ return (Math.round((n || 0)*(k || 10))/(k || 10)).toLocaleString('vi-VN'); }
function trd(n){ n = n || 0; return Math.abs(n) >= 1e6 ? vn(n/1e6)+' triệu' : Math.abs(n) >= 1000 ? vn(n/1e3, 1)+'k' : vn(n, 1)+'đ'; }
function pt(r){ return vn(Math.abs(r)*100, 1)+'%'; }
function kd(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim(); }
function dm(d){ return d.slice(8)+'/'+d.slice(5,7); }
function thKe(th, n){ var d = new Date(Date.UTC(+th.slice(0,4), +th.slice(5)-1+n, 1)); return d.toISOString().slice(0,7); }
function soNg(th){ return new Date(Date.UTC(+th.slice(0,4), +th.slice(5), 0)).getUTCDate(); }
function tt(th){ return 'tháng '+(+th.slice(5)); }
function tong(a, f){ return a.reduce(function(s, x){ return s+(f(x) || 0); }, 0); }
var THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

window.DanhGia = function(o){   // o: api, toast, kho(j, th) → số kho của tháng
  function tai(th){
    var tr = thKe(th, -1), g = function(n, b){ return o.api(n, b).then(function(j){ return j; }, function(e){ return { loi_:e.message }; }); };
    return Promise.all([o.api('chu_pl_thang', { thang:th }), o.api('chu_pl_thang', { thang:tr }), o.api('chu_dg_du_lieu', { thang:th }), g('chu_km_tien', {}), g('chu_nh_xem', { tu:th+'-01', den:th+'-'+soNg(th) }), g('chu_tong', { thang:th }), g('chu_cc_thang', { thang:th }), g('chu_dg_xem', { thang:tr })]).then(function(a){
      var N = { th:th, tr:tr, pl:a[0], plT:a[1], dg:a[2], khoJ:a[3], nh:a[4], tong:a[5], cc:a[6], bcT:a[7] && a[7].bc };
      N.R = N.pl.vao.R; N.Rb = N.plT.vao.R; N.k = N.R > 0 && N.Rb > 0 ? N.R/N.Rb : 0; N.n = N.pl.vao.soNgay || 1; N.nb = N.plT.vao.soNgay || 1;
      try { N.K = N.khoJ && N.khoJ.items ? o.kho(N.khoJ, th) : null; } catch (e) { N.K = null; }
      return N; });
  }

  /* ---------- số đã đủ chưa ---------- */
  function kiem(N){
    var L = [], p = N.pl, nd = p.nd, r = function(k, j){ return (j || p).ra.filter(function(x){ return x.k === k; })[0] || { tien:0 }; }, them = function(t, n, m, tag){ L.push({ t:t, n:n, m:m, tag:tag }); };
    var th = p.vao.thieu || [], con = nd-p.vao.soNgay; them('Doanh thu, món bán Sapo', 'có '+p.vao.soNgay+'/'+nd+' ngày'+(con ? ', thiếu '+(th.length ? th.slice(0,4).map(dm).join(', ')+(th.length > 4 ? '…' : '') : con+' ngày') : ''), con ? con > 2 ? 'r' : 'y' : 'g', con ? 'thiếu '+con+' ngày' : 'đủ');
    var a = r('nvl'), b = r('nvl', N.plT), q = b.tien && N.k ? a.tien/(b.tien*N.k) : 1;
    them('Hóa đơn nhập hàng', trd(a.tien)+(b.tien ? ', '+tt(N.tr)+' là '+trd(b.tien) : '')+(q < 0.85 ? '. Thấp lạ so với doanh thu' : ''), q < 0.85 ? 'r' : 'g', q < 0.85 ? 'nghi thiếu' : 'hợp lý');
    var nh = (N.nh && N.nh.ds) || [], cuoi = nh.map(function(x){ return x[2]; }).sort().pop(), ct = N.th+'-'+nd; N.nhCuoi = cuoi || '';
    them('Sao kê ngân hàng', cuoi ? 'tới ngày '+dm(cuoi) : 'chưa nạp', !cuoi || cuoi < ct ? 'r' : 'g', !cuoi ? 'chưa có' : cuoi < ct ? 'thiếu '+(nd-+cuoi.slice(8))+' ngày' : 'đủ');
    var l = r('cd:luong'), lc = l.nguon === 'bl' || l.nguon === 'that'; them('Bảng lương', lc ? trd(l.tien) : 'chưa có, đang tạm tính '+trd(l.tien), lc ? 'g' : 'r', lc ? 'đủ' : 'chưa có');
    var u = p.ra.filter(function(x){ return x.nguon === 'uoc' && x.tien && /^(cd:dien|cd:nuoc|cd:rac|thue)$/.test(x.k); }).map(function(x){ return x.ten.replace(/\s*\(.*/, '').toLowerCase(); });
    them('Điện, nước, rác, thuế', u.length ? 'đang tạm tính: '+u.join(', ') : 'đã có số thật', u.length ? 'y' : 'g', u.length ? 'tạm tính' : 'đủ');
    if (N.K) { var cg = N.K.O.mon.filter(function(x){ return !x.g && x.cuoi > 0; }).length; them('Kho', 'tới ngày '+dm(N.K.den)+(cg ? ', còn '+cg+' món chưa có giá' : ''), cg ? 'y' : 'g', cg ? 'gần đủ' : 'đủ'); } else them('Kho', 'chưa đọc được', 'r', 'chưa có');
    var ng = {}; Object.keys((N.cc && N.cc.nv) || {}).forEach(function(i){ N.cc.nv[i].shifts.forEach(function(s){ ng[s.i] = 1; }); }); var c = Object.keys(ng).length;
    them('Chấm công', c ? 'có '+c+' ngày' : 'chưa có', c >= nd-3 ? 'g' : 'y', c >= nd-3 ? 'đủ' : 'chưa đủ');
    return L;
  }

  /* ---------- so tỷ lệ với doanh thu ---------- */
  function tyChi(N){
    var T = {}; N.plT.ra.forEach(function(x){ T[x.k] = x; }); var ds = [];
    N.pl.ra.forEach(function(x){
      var b = T[x.k] ? T[x.k].tien : 0, a = x.tien; if (!a && !b || x.k === 'sua') return;
      var v = b*N.k, co = CO.test(x.k), uoc = x.nguon === 'uoc', r = v ? a/v : 0, z = { ten:x.ten.replace(/\s*\(GTGT.*/, ''), phu:co ? 'cố định mỗi tháng' : uoc ? 'tạm tính' : x.nguon === 'hd' ? 'hóa đơn thật' : '', a:b, b:a, vua:co || !b ? null : v, dv:'' };
      if (uoc && !co) { z.nx = 'chưa có số thật'; z.m = ''; }
      else if (co) { z.nx = a > b*1.05 ? 'tăng '+trd(a-b) : a < b*0.95 ? 'giảm '+trd(b-a) : 'không đổi'; if (uoc) z.phu += ' · tạm tính'; z.m = a > b*1.05 ? 'y' : 'g'; }
      else if (!b) { z.nx = 'mới có'; z.m = 'y'; }
      else if (r > 1.15 && a-v >= 3e5) { z.nx = 'nhiều hơn mức'; z.m = a-v >= 1e6 ? 'r' : 'y'; }
      else if (r < 0.85 && v-a >= 3e5) { z.nx = x.k === 'nvl' ? 'thấp lạ, coi hóa đơn' : 'thấp hơn mức'; z.m = x.k === 'nvl' ? 'r' : 'g'; }
      else { z.nx = 'đúng tỷ lệ'; z.m = 'g'; }
      ds.push(z); });
    return { loai:'tyle', tieuDe:'Từng khoản chi có đi đúng theo doanh thu không', phu:'doanh thu '+(N.k >= 1 ? 'tăng ' : 'giảm ')+pt(N.k-1), cot:[hoa(tt(N.tr)), hoa(tt(N.th))], R:N.R, Rb:N.Rb, ds:ds,
      ghi:'Cách đọc: “Đúng mức thì” là số của '+tt(N.tr)+' nhân theo doanh thu '+tt(N.th)+'. Cao hơn mức nhiều là đang tốn hơn. Tiền nhà, internet là cố định nên bán càng nhiều càng lợi.' };
  }
  function tyKho(N){
    if (!N.K || !N.K.O.k) return null;
    var ds = N.K.O.mon.filter(function(p){ return p.g && Math.max(p.u, p.uB)*p.g >= 5e5; }).sort(function(a, b){ return b.u*b.g-a.u*a.g; }).map(function(p){
      var ch = p.u-p.vua, t = ch*p.g, r = p.vua ? p.u/p.vua : 0, laBan = p.u > 0 && p.ban >= p.u*0.7, z = { ten:N.K.ten(p.x.t), phu:laBan ? 'trừ theo món bán' : '', a:p.uB, b:p.u, vua:p.uB ? p.vua : null, dv:N.K.dv(p.x.dv), g:p.g };
      if (p.thieu*p.g >= 4e5) { z.nx = 'hụt '+vn(p.thieu)+' '+z.dv; z.m = p.thieu*p.g >= 1e6 ? 'r' : 'y'; z.uu = 1; }
      else if (!p.uB) { z.nx = 'mới dùng'; z.m = ''; }
      else if (r > 1.2 && t >= 2e5) { z.nx = laBan ? 'bán chạy hơn' : 'dùng nhiều hơn mức'; z.m = laBan ? 'g' : t >= 1e6 ? 'r' : 'y'; }
      else if (r < 0.8 && t <= -2e5) { z.nx = laBan ? 'bán ít lại' : 'ít hơn, coi có quên ghi'; z.m = 'y'; }
      else { z.nx = 'đúng tỷ lệ'; z.m = 'g'; }
      return z; });
    var h = { r:0, y:1, g:2, '':3 }; ds.sort(function(a, b){ return h[a.m]-h[b.m]; });
    return { loai:'tyle', tieuDe:'Hàng trong kho dùng có đúng theo doanh thu không', phu:'món dùng từ 500k trở lên, chỗ cần coi nằm trên', cot:[hoa(tt(N.tr)), hoa(tt(N.th))], R:N.R, Rb:N.Rb, ds:ds, gon:12, ghi:'“Hụt” là sổ kho tự mất mà không có phiếu, thường do quên ghi xuất hoặc ghi nhập dư. Coi phiếu trước rồi mới nghĩ tới mất.' };
  }
  function mois(N){   // mối nào tháng trước có hóa đơn mà tháng này chưa thấy, hoặc ít hẳn
    var m = {}, g = function(j, i){ j.ra.forEach(function(x){ if (x.k === 'nvl') (x.ct || []).forEach(function(c){ var z = m[kd(c.ten)] = m[kd(c.ten)] || { ten:c.ten, v:[0, 0] }; z.v[i] += c.tien; }); }); }; g(N.plT, 0); g(N.pl, 1);
    var ds = Object.keys(m).map(function(k){ return m[k]; }).filter(function(z){ return z.v[0] >= 1e6 && z.v[1] < z.v[0]*N.k*0.6; }).sort(function(a, b){ return (b.v[0]-b.v[1])-(a.v[0]-a.v[1]); });
    return ds.length ? { loai:'bang', tieuDe:'Mối nào chưa thấy đủ hóa đơn', phu:'so với '+tt(N.tr), cot:[{ ten:'Mối' }, { ten:hoa(tt(N.tr)), kieu:'tien' }, { ten:hoa(tt(N.th)), kieu:'tien' }, { ten:'Nhận định' }], dong:ds.slice(0,15).map(function(z){ return [z.ten, z.v[0], z.v[1], z.v[1] ? { t:'ít hẳn', m:'y' } : { t:'chưa có', m:'r' }]; }), ghi:'Có thể do đổi tên mối, chưa gửi hóa đơn, hoặc còn hàng cũ. Hỏi người nhập trước.' } : null;
  }
  function hoa(s){ return s.charAt(0).toUpperCase()+s.slice(1); }

  /* ---------- dựng khung báo cáo 9 phần; C = lời của Claude ---------- */
  function tao(N, C){
    C = C || {}; var p = N.pl, q = N.plT, A = hoa(tt(N.tr)), B = hoa(tt(N.th)), R = N.R, Rb = N.Rb, r = function(j, k){ return (j.ra.filter(function(x){ return x.k === k; })[0] || { tien:0 }).tien; }, K = N.K, trang = [];
    var don = function(th){ return tong(Object.keys(N.dg.ngay).filter(function(d){ return d.slice(0,7) === th; }), function(d){ return (N.dg.ngay[d].tq || {}).don; }); }, dA = don(N.tr), dB = don(N.th), so = function(a, b){ return b ? (a >= b ? '▲ ' : '▼ ')+pt(a/b-1)+' so '+tt(N.tr) : ''; };
    var huy = function(th){ return tong(N.dg.huy.filter(function(h){ return h.ngay.slice(0,7) === th; }), function(h){ return +h.tien; }); }, hA = huy(N.tr), hB = huy(N.th), canh = function(t, ds){ return ds && ds.length ? [{ loai:'canh', tieuDe:t, ds:ds }] : []; };
    var hang = function(j){ return r(j, 'nvl')+r(j, 'ga'); }, nguoi = function(j){ return r(j, 'cd:luong')+r(j, 'luongkhac'); }, p1 = function(v, z){ return z ? Math.round(v/z*1000)/10 : null; }, uocL = (p.ra.filter(function(x){ return x.k === 'cd:luong'; })[0] || {}).nguon === 'uoc';
    var nxC = function(v, lo, hi, tam){ return tam ? { t:'tạm tính', m:'y' } : v < lo ? { t:'thấp', m:'g' } : v > hi ? { t:'cao', m:'r' } : { t:'đạt', m:'g' }; }, khH = kiem(N)[1].m === 'r';
    var chuan = [['Tiền hàng (nguyên liệu, ga)', p1(hang(q), Rb), p1(hang(p), R), '28–35', khH ? { t:'nghi thiếu hóa đơn', m:'r' } : nxC(p1(hang(p), R), 28, 35)], ['Lương, thưởng', p1(nguoi(q), Rb), p1(nguoi(p), R), '20–30', nxC(p1(nguoi(p), R), 20, 30, uocL)], ['Mặt bằng', p1(r(q, 'cd:nha'), Rb), p1(r(p, 'cd:nha'), R), '8–15', { t:'rất tốt', m:'g' }], ['Quảng cáo', p1(r(q, 'cd:qc'), Rb), p1(r(p, 'cd:qc'), R), '2–5', nxC(p1(r(p, 'cd:qc'), R), 2, 5)], ['Còn lời', p1(q.loi, Rb), p1(p.loi, R), '10–20', khH || uocL ? { t:'chưa chốt', m:'r' } : { t:p1(p.loi, R) >= 10 ? 'tốt' : 'thấp', m:p1(p.loi, R) >= 10 ? 'g' : 'r' }]];
    if (chuan[3][4].t === 'thấp') chuan[3][4] = { t:'ít', m:'y' };
    var bChuan = { loai:'bang', tieuDe:'Cứ 100 đồng bán ra thì đi đâu', phu:'đơn vị: đồng', cot:[{ ten:'Khoản' }, { ten:A, kieu:'so' }, { ten:B, kieu:'so' }, { ten:'Chuẩn quán ăn' }, { ten:'Nhận định' }], dong:chuan, to:[4] };
    // 1 đọc trước
    var kpi = [{ nhan:'Doanh thu', so:trd(R), phu:so(R, Rb), mau:R >= Rb ? 'g' : 'r' }, { nhan:'Lời trên sổ', so:trd(p.loi), phu:khH || uocL ? 'chưa chốt' : so(p.loi, q.loi), mau:khH || uocL ? 'r' : 'g' }, { nhan:'Số đơn', so:vn(dB, 1), phu:so(dB, dA)+(dB ? ' · '+trd(R/dB)+' mỗi đơn' : ''), mau:dB >= dA ? 'g' : 'r' }, { nhan:'Hủy hàng', so:trd(hB), phu:so(hB, hA), mau:hB <= hA ? 'g' : 'r' }];
    if (K) kpi.push({ nhan:'Kho lệch sổ', so:trd(K.O.T.lech), phu:'không có phiếu', mau:K.O.T.lech < -1e6 ? 'r' : 'g' });
    trang.push({ id:'truoc', ten:'1 · Đọc trước', khoi:(C.kl ? [{ loai:'ketluan', t:C.kl.t, n:C.kl.n }] : []).concat([{ loai:'kpi', ds:kpi }, { loai:'luoi', cot:'1fr 1fr', khoi:[bChuan].concat(C.ba ? [{ loai:'canh', tieuDe:'3 điều cần biết trước', ds:C.ba }] : []) }], [{ loai:'kiemso', tieuDe:'Số tháng này đã đủ chưa', phu:'chỗ đỏ là phải bổ sung', ds:kiem(N) }]) });
    // 2 lời lỗ
    var dong = [['Doanh thu', Rb, R, R/Rb-1]].concat(p.ra.map(function(x){ var b = r(q, x.k); return x.tien || b ? [x.ten, b, x.tien, b ? x.tien/b-1 : null] : null; }).filter(Boolean), [['Tổng chi', q.tong, p.tong, q.tong ? p.tong/q.tong-1 : null], ['Còn lời', q.loi, p.loi, q.loi ? p.loi/q.loi-1 : null]]);
    trang.push({ id:'loilo', ten:'2 · Lời lỗ, thu chi', khoi:[tyChi(N)].concat(canh('Nhận định', C.chi), [mois(N)].filter(Boolean), [{ loai:'bang', tieuDe:'Lời lỗ từng dòng', phu:uocL ? 'lương, điện còn tạm tính' : '', cot:[{ ten:'Khoản' }, { ten:A, kieu:'tien' }, { ten:B, kieu:'tien' }, { ten:'Lên xuống', kieu:'doi' }], dong:dong, to:[0, dong.length-1] }]) });
    // 3 tiền
    var vv = p.vao, wv = q.vao, tg = (N.tong && N.tong.ngay) || {}, lech = Object.keys(tg).filter(function(d){ return d.slice(0,7) === N.th && Math.abs(tg[d].lech || 0) >= 1000; }).sort(), nh = (N.nh && N.nh.ds) || [], pc = function(a, b){ return b ? a/b : null; };
    var ck = kiem(N)[2]; trang.push({ id:'tien', ten:'3 · Tiền mặt & ngân hàng', khoi:[{ loai:'bang', tieuDe:'Tiền khách trả bằng đường nào', cot:[{ ten:'Đường tiền' }, { ten:A, kieu:'tien' }, { ten:'Phần', kieu:'pct' }, { ten:B, kieu:'tien' }, { ten:'Phần', kieu:'pct' }], dong:[['Tiền mặt', wv.tm, pc(wv.tm, Rb), vv.tm, pc(vv.tm, R)], ['Chuyển khoản', wv.ck, pc(wv.ck, Rb), vv.ck, pc(vv.ck, R)], ['App giao hàng (đã trừ phí)', wv.app, pc(wv.app, Rb), vv.app, pc(vv.app, R)], ['Phí app thu', wv.phi, pc(wv.phi, wv.appGop), vv.phi, pc(vv.phi, vv.appGop)]], ghi:'Phần của phí app là tính trên tiền bán qua app.' },
      { loai:'luoi', cot:'1fr 1fr', khoi:[{ loai:'canh', tieuDe:'Két tiền mặt', ds:lech.length ? lech.map(function(d){ return { m:Math.abs(tg[d].lech) >= 1e5 ? 'r' : 'y', t:'Ngày '+dm(d)+' lệch '+(tg[d].lech < 0 ? '−' : '+')+trd(Math.abs(tg[d].lech)), n:'' }; }) : [{ m:'g', t:'Không ngày nào lệch két', n:'Theo sổ thu ngân các ca đã nộp.' }] }, { loai:'canh', tieuDe:'Ngân hàng', ds:[{ m:ck.m, t:'Sao kê '+ck.n, n:ck.m === 'g' ? 'Tiền vô '+trd(tong(nh, function(x){ return x[7]; }))+', tiền ra '+trd(tong(nh, function(x){ return x[6]; }))+'.' : 'Phải nạp đủ sao kê mới so được tiền lời trên sổ với tiền thật trong tài khoản.' }].concat(C.nh || []) }] }] });
    // 4 ngày
    var ng = p.ngay.filter(function(x){ return x.R; }), tb = R/N.n, xep = ng.slice().sort(function(a, b){ return b.R-a.R; }), thu = function(j){ var m = {}; j.ngay.forEach(function(x){ if (!x.R) return; var w = new Date(x.d+'T12:00:00Z').getUTCDay(); (m[w] = m[w] || []).push(x.R); }); return THU.map(function(_, w){ return m[w] ? tong(m[w], function(v){ return v; })/m[w].length : null; }); }, tA = thu(q), tB = thu(p), nhan = function(ds){ return ds.map(function(x){ return dm(x.d)+' ('+vn(x.R/1e6)+')'; }).join(', '); };
    trang.push({ id:'ngay', ten:'4 · Ngày bán tốt, ngày yếu', khoi:[{ loai:'bieudo', tieuDe:'Doanh thu từng ngày', phu:'triệu đồng · xanh là ngày tốt, đỏ là ngày yếu · trung bình '+vn(tb/1e6), nhan:p.ngay.map(function(x){ return String(+x.d.slice(8)); }), donVi:'tr', soTren:1, chuoi:[{ ten:'Doanh thu', so:p.ngay.map(function(x){ return x.R || null; }), mauI:p.ngay.map(function(x){ return x.R >= tb*1.4 ? '#445803' : x.R && x.R <= tb*0.6 ? '#B11002' : '#C9C08F'; }) }] },
      { loai:'canh', tieuDe:'Nhận định', ds:[{ m:'g', t:'Tốt nhất: '+nhan(xep.slice(0,4)), n:C.ngayTot || '' }, { m:'r', t:'Yếu nhất: '+nhan(xep.slice(-4).reverse()), n:C.ngayYeu || '' }] },
      { loai:'bang', tieuDe:'Trung bình theo thứ', cot:[{ ten:'Thứ' }, { ten:A, kieu:'tien' }, { ten:B, kieu:'tien' }, { ten:'Lên xuống', kieu:'doi' }, { ten:'So ngày thường', kieu:'chu' }], dong:[1,2,3,4,5,6,0].map(function(w){ var v = tB[w]; return [THU[w], tA[w], v, v && tA[w] ? v/tA[w]-1 : null, v == null ? '' : v >= tb*1.2 ? { t:'đông', m:'g' } : v <= tb*0.8 ? { t:'vắng', m:'r' } : { t:'vừa', m:'y' }]; }) }] });
    // 5 món
    var cu = {}; N.dg.monTruoc.forEach(function(m){ cu[kd(m.ten)] = m; }); var bcM = {}; ((N.bcT && N.bcT.trang) || []).forEach(function(t){ (function f(ks){ (ks || []).forEach(function(x){ if (x.loai === 'mon') x.ds.forEach(function(m){ bcM[kd(m.ten)] = m; }); f(x.khoi); }); })(t.khoi); });
    var nd = p.nd, mon = N.dg.mon.filter(function(m){ return m.sl > 0; }).map(function(m){
      var k = kd(m.ten), t = cu[k], b = bcM[k] || {}, gia = m.tien/m.sl, gv = b.gv || null, s = t && t.sl >= 5 ? (m.sl/N.n)/(t.sl/N.nb)-1 : null, c = (C.mon || {})[m.ten] || {}, gp = gv && gia ? gv/gia : null, l = c.loai || b.loai || '', L = '';
      if (l === 'sao') L = s != null && s <= -0.1 ? 'Nhắc nhân viên mời lại' : 'Giữ và đẩy thêm'; else if (l === 'ngua') L = gp >= 0.35 ? 'Tăng giá nhẹ hoặc bớt lượng' : 'Coi lại giá và định lượng'; else if (l === 'do') L = 'Mời khách, ghép combo'; else if (l === 'yeu') L = s >= 0.2 ? 'Theo dõi thêm một tháng' : 'Cân nhắc bỏ';
      var nn = []; for (var i = 1; i <= nd; i++) nn.push(m.ngay[('0'+i).slice(-2)] || 0);
      return { ten:m.ten, nhom:m.dm || b.nhom || '', sl:m.sl, slNgay:Math.round(m.sl/N.n*10)/10, tien:m.tien, pct:R ? m.tien/R : null, gia:gia, so:s, gv:gv, gvPct:gp, gvGhi:gv ? '' : 'chưa có định lượng', loai:l, lam:c.lam || L, vi:c.vi || (t ? 'Bán '+vn(m.sl)+' phần, '+tt(N.tr)+' '+vn(t.sl)+'.' : 'Món mới trong tháng.'), goiY:(c.lam || L)+(c.vi ? '. '+c.vi : ''),
        ct:{ ngay:nn, them:[['Bán', vn(m.sl)+' phần, '+vn(m.sl/N.n)+' phần mỗi ngày'], [A, t ? vn(t.sl)+' phần' : 'chưa bán'], ['Giá bán trung bình', trd(gia)], ['Phần trong doanh thu', p1(m.tien, R)+'%']].concat(gv ? [['Vốn một phần', trd(gv)+' (giá '+tt(N.tr)+')']] : []) } }; });
    var len = mon.filter(function(m){ return m.so != null && m.tien >= 2e6 && cu[kd(m.ten)].sl >= 25; }), dM = function(ds){ return ds.map(function(m){ return [m.ten, cu[kd(m.ten)].sl, m.sl, m.so, m.lam]; }); }, cM = [{ ten:'Món' }, { ten:A, kieu:'so' }, { ten:B, kieu:'so' }, { ten:'Lên xuống', kieu:'doi' }, { ten:'Nên làm' }];
    trang.push({ id:'mon', ten:'5 · Món bán', khoi:[{ loai:'luoi', cot:'1fr 1fr', khoi:[{ loai:'bang', tieuDe:'Món bán lên', phu:'số phần', cot:cM, dong:dM(len.slice().sort(function(a, b){ return b.so-a.so; }).slice(0,8)) }, { loai:'bang', tieuDe:'Món đi xuống', phu:'số phần', cot:cM, dong:dM(len.filter(function(m){ return m.so < 0; }).sort(function(a, b){ return a.so-b.so; }).slice(0,8)) }] }].concat(canh('Nhận định', C.monCanh), [{ loai:'mon', tieuDe:'Từng món nên làm gì', phu:'bấm một món để coi kỹ', soTen:'So '+tt(N.tr), ds:mon, ghi:N.bcT ? 'Xếp loại và tiền vốn đang lấy theo '+tt(N.tr)+', chốt lại khi đủ hóa đơn.' : '' }]) });
    // 6 kho
    var kk = []; if (K) { var T = K.O.T; kk.push({ loai:'kpi', ds:[{ nhan:'Đầu tháng', so:trd(T.dau) }, { nhan:'Nhập vô', so:trd(T.nhap), phu:tt(N.tr)+': '+trd(T.nhapB) }, { nhan:'Đã dùng', so:trd(T.dung), phu:tt(N.tr)+': '+trd(T.dungB) }, { nhan:'Lệch sổ', so:trd(T.lech), phu:'không có phiếu', mau:T.lech < -1e6 ? 'r' : 'g' }, { nhan:'Còn lại', so:trd(T.cuoi), phu:'tới '+dm(K.den) }] });
      kk = kk.concat(canh('Chỗ cần hỏi', K.O.A.slice(0,8).map(function(a){ return { m:a.m === 'r' ? 'r' : 'y', t:a.ten+' ('+a.so+')', n:a.cau }; })), canh('Nhận định', C.kho)); var ty = tyKho(N); if (ty) kk.push(ty); }
    var hm = {}; N.dg.huy.forEach(function(h){ if (h.ngay.slice(0,7) !== N.th) return; var z = hm[h.ten] = hm[h.ten] || { n:0, t:0, l:{} }; z.n++; z.t += +h.tien || 0; if (h.lyDo) z.l[h.lyDo] = 1; });
    kk.push({ loai:'bang', tieuDe:'Hàng hủy', phu:trd(hB)+', '+tt(N.tr)+' '+trd(hA), cot:[{ ten:'Món' }, { ten:'Số lần', kieu:'so' }, { ten:'Tiền', kieu:'tien' }, { ten:'Lý do' }], dong:Object.keys(hm).sort(function(a, b){ return hm[b].t-hm[a].t; }).slice(0,12).map(function(t){ return [t, hm[t].n, hm[t].t, Object.keys(hm[t].l).slice(0,2).join('; ')]; }) });
    trang.push({ id:'kho', ten:'6 · Kho & thất thoát', khoi:kk });
    // 7 nhân viên
    var lu = N.dg.luong || {}, LT = lu.th && lu.th.ds ? lu.th : null, LC = lu.tr && lu.tr.ds ? lu.tr : null, bl = LT || LC, cc = (N.cc && N.cc.nv) || {}, nv = [{ loai:'kpi', ds:[{ nhan:'Lương, thưởng', so:trd(nguoi(p)), phu:(uocL ? 'tạm tính · ' : '')+p1(nguoi(p), R)+' đồng trên 100 đồng bán' }, { nhan:hoa(tt(N.tr)), so:trd(nguoi(q)), phu:p1(nguoi(q), Rb)+' đồng trên 100 đồng bán' }, { nhan:'Đơn mỗi ngày', so:vn(dB/N.n, 1), phu:tt(N.tr)+' '+vn(dA/N.nb, 1) }] }].concat(canh('Nhận định', C.nv));
    if (bl) nv.push({ loai:'bang', tieuDe:'Giờ làm và lương từng bạn', phu:LT ? tt(N.th) : 'số '+tt(N.tr)+', '+tt(N.th)+' chưa có bảng lương', cot:[{ ten:'Tên' }, { ten:'Bộ phận' }, { ten:'Giờ làm', kieu:'so' }, { ten:'Ngày công', kieu:'so' }, { ten:'Lương giờ', kieu:'tien' }, { ten:'Thưởng nóng', kieu:'tien' }], dong:bl.ds.slice().sort(function(a, b){ return (b.gio || 0)-(a.gio || 0); }).map(function(x){ return [x.ten, x.vt, x.gio, x.nc, x.lg, x.hot]; }) });
    var cn = Object.keys(cc); if (cn.length) nv.push({ loai:'bang', tieuDe:'Chấm công trên app', phu:tt(N.th), cot:[{ ten:'Tên' }, { ten:'Số ngày', kieu:'so' }, { ten:'Giờ', kieu:'so' }, { ten:'Quên chấm ra', kieu:'so' }], dong:cn.map(function(i){ var x = cc[i], d = {}; x.shifts.forEach(function(s){ d[s.i] = 1; }); return [x.ten, Object.keys(d).length, x.gio, x.shifts.filter(function(s){ return /Quên/.test(s.flag || ''); }).length]; }).sort(function(a, b){ return b[1]-a[1]; }) });
    trang.push({ id:'nv', ten:'7 · Nhân viên', khoi:nv });
    // 8, 9
    trang.push({ id:'tt', ten:'8 · So với thị trường', khoi:[bChuan].concat(canh('Nhận định', C.tt)) });
    trang.push({ id:'toi', ten:'9 · Tháng tới', khoi:(C.cham ? [{ loai:'bang', tieuDe:'Chấm lại mục tiêu '+tt(N.th), cot:[{ ten:'Mục tiêu' }, { ten:'Thực tế' }, { ten:'Kết quả' }], dong:C.cham }] : []).concat(C.muc ? [{ loai:'bang', tieuDe:'Mục tiêu '+tt(thKe(N.th, 1)), cot:[{ ten:'Mục tiêu' }, { ten:'Con số' }, { ten:'Vì sao' }], dong:C.muc }] : [], C.viec ? [{ loai:'viec', tieuDe:'Việc nên làm', ds:C.viec }] : [], canh('Phương hướng', C.huong)) });
    return { thang:N.th, tieuDe:C.tieuDe || 'Đánh giá '+tt(N.th)+' — Tiệm Ăn Gặm', phu:C.phu || '', diem:C.diem == null ? null : C.diem, tacGia:'Claude', trang:trang.filter(function(t){ return t.khoi.length; }), nguon:C.nguon || [] };
  }

  /* ---------- xuất Excel cho Claude ---------- */
  function sach(N){
    var S = [], p = N.pl, q = N.plT, them = function(t, a, w){ S.push({ t:t, a:a, w:w }); }, A = hoa(tt(N.tr)), B = hoa(tt(N.th));
    them('Đọc trước', [['Số '+tt(N.th)+' của Tiệm Ăn Gặm, gửi Claude đánh giá'], ['Xuất lúc', new Date().toLocaleString('vi-VN')], ['Nhờ Claude: đánh giá tháng theo 9 phần, so với '+tt(N.tr)+', so tỷ lệ từng khoản với doanh thu, đề xuất tháng tới.'], [], ['Mục', 'Tình trạng', 'Kết luận']].concat(kiem(N).map(function(x){ return [x.t, x.n, x.tag]; })), [44, 60, 18]);
    var ty = function(k){ return [['Khoản', 'Đơn vị', A, B, 'Đúng theo doanh thu thì', 'Chênh', 'Trên 100 triệu bán '+A, 'Trên 100 triệu bán '+B, 'Nhận định', 'Ghi chú']].concat(k.ds.map(function(x){ var g = function(v, z){ return z ? Math.round(v/z*1e8*100)/100 : ''; }; return [x.ten, x.dv || 'đồng', x.a, x.b, x.vua == null ? '' : Math.round(x.vua*10)/10, x.vua == null ? '' : Math.round((x.b-x.vua)*10)/10, g(x.a, N.Rb), g(x.b, N.R), x.nx, x.phu || '']; })); };
    them('Lời lỗ', [['Khoản', A, B, 'Nguồn '+B]].concat([['Doanh thu', N.Rb, N.R, '']], p.ra.map(function(x){ var t = q.ra.filter(function(y){ return y.k === x.k; })[0]; return [x.ten, t ? t.tien : 0, x.tien, x.nguon === 'uoc' ? 'tạm tính' : x.ghi || '']; }), [['Tổng chi', q.tong, p.tong, ''], ['Còn lời', q.loi, p.loi, '']]), [34, 16, 16, 34]);
    them('Tỷ lệ chi', ty(tyChi(N)), [30, 10, 14, 14, 20, 14, 18, 18, 22, 18]);
    them('Từng ngày', [['Ngày', 'Thứ', 'Doanh thu', 'Tiền mặt', 'Chuyển khoản', 'App', 'Phí app', 'Số đơn', 'Chi trong ngày', 'Lệch két']].concat(q.ngay.concat(p.ngay).map(function(x){ var g = (N.dg.ngay[x.d] || {}).tq || {}, t = ((N.tong && N.tong.ngay) || {})[x.d] || {}; return [x.d, THU[new Date(x.d+'T12:00:00Z').getUTCDay()], x.R || '', x.tm || '', x.ck || '', x.app || '', x.phi || '', g.don || '', (x.bd || 0)+(x.khac || 0), t.lech || 0]; })), [12, 10, 14, 14, 14, 14, 12, 9, 14, 10]);
    var ct = []; p.ra.forEach(function(x){ (x.ct || []).forEach(function(c){ ct.push([c.ngay, x.ten, c.ten, c.nd || '', c.tien, c.nguoi || '']); }); }); them('Chi tiết chi', [['Ngày', 'Loại', 'Tên', 'Nội dung', 'Tiền', 'Người ghi']].concat(ct), [12, 24, 26, 60, 14, 14]);
    var cu = {}; N.dg.monTruoc.forEach(function(m){ cu[kd(m.ten)] = m; }); them('Món bán', [['Món', 'Nhóm', 'Phần '+A, 'Phần '+B, 'Doanh thu '+A, 'Doanh thu '+B, 'Giá bán trung bình']].concat(N.dg.mon.map(function(m){ var t = cu[kd(m.ten)] || {}; return [m.ten, m.dm || '', t.sl || 0, m.sl, t.tien || 0, m.tien, m.sl ? Math.round(m.tien/m.sl) : '']; })), [40, 18, 12, 12, 16, 16, 18]);
    var nn = []; for (var i = 1; i <= p.nd; i++) nn.push(('0'+i).slice(-2)); them('Món theo ngày', [['Món'].concat(nn)].concat(N.dg.mon.map(function(m){ return [m.ten].concat(nn.map(function(d){ return m.ngay[d] || 0; })); })), [40]);
    if (N.K) { them('Kho', [['Món', 'Đơn vị', 'Giá', 'Đầu tháng', 'Nhập', 'Dùng', 'Cuối', 'Hụt không phiếu', 'Dư không phiếu', 'Dùng '+A, 'Đúng theo doanh thu thì']].concat(N.K.O.mon.map(function(x){ var f = function(v){ return Math.round((v || 0)*100)/100; }; return [N.K.ten(x.x.t), x.x.dv, x.g || '', f(x.dau), f(x.nhap), f(x.u), f(x.cuoi), f(x.thieu), f(x.du), f(x.uB), f(x.vua)]; })), [34, 10, 12, 12, 10, 10, 10, 16, 16, 12, 22]); var k2 = tyKho(N); if (k2) them('Tỷ lệ kho', ty(k2), [30, 10, 14, 14, 20, 14, 18, 18, 24, 18]); }
    them('Giá nhập', [['Hàng', 'Đơn vị', 'Giá gần nhất', 'Ngày', 'Giá '+A, 'Giá '+B, 'Số lượng', 'Tiền', 'Nơi mua']].concat(N.dg.gia.map(function(g){ return [g.ten, g.dv, g.gia, g.ngay, g.tbTruoc, g.tb, g.sl, g.tien, g.nhom]; })), [30, 10, 14, 12, 12, 12, 12, 14, 26]);
    them('Hủy hàng', [['Ngày', 'Ca', 'Món', 'Số lượng', 'Đơn vị', 'Tiền', 'Lý do', 'Người']].concat(N.dg.huy.map(function(h){ return [h.ngay, h.ca, h.ten, h.sl, h.dv, h.tien, h.lyDo, h.nguoi]; })), [12, 8, 30, 10, 10, 12, 40, 14]);
    var lu = N.dg.luong || {}, L = []; [lu.tr, lu.th].forEach(function(l){ if (l && l.ds) l.ds.forEach(function(x){ L.push([l.thang, x.ten, x.vt, x.gio, x.nc, x.lg, x.le, x.cc, x.tn, x.dt, x.khac, x.hot, x.ung, x.tong]); }); });
    them('Lương', [['Tháng', 'Tên', 'Bộ phận', 'Giờ', 'Ngày công', 'Lương giờ', 'Lễ', 'Chuyên cần', 'Trách nhiệm', 'Điện thoại', 'Khác', 'Thưởng nóng', 'Đã ứng', 'Còn nhận']].concat(L), [10, 18, 12, 10, 10, 14, 12, 12, 12, 12, 12, 12, 12, 14]);
    var C = []; Object.keys((N.cc && N.cc.nv) || {}).forEach(function(id){ var x = N.cc.nv[id]; x.shifts.forEach(function(s){ C.push([N.th+'-'+('0'+(s.i+1)).slice(-2), x.ten, s.ca, s.vin, s.vout, s.flag || '']); }); }); them('Chấm công', [['Ngày', 'Tên', 'Ca', 'Vô', 'Ra', 'Ghi chú']].concat(C.sort(function(a, b){ return a[0] < b[0] ? -1 : 1; })), [12, 16, 12, 9, 9, 40]);
    them('Ngân hàng', [['Ngày', 'Nội dung', 'Tiền ra', 'Tiền vô', 'Ghi chú']].concat(((N.nh && N.nh.ds) || []).map(function(x){ return [x[2], x[4], x[6], x[7], x[10] || '']; })), [12, 70, 14, 14, 20]);
    return S;
  }
  function xuat(N){
    var wb = XLSX.utils.book_new(), an = function(v){ return typeof v === 'string' && /^[=+@-]/.test(v) ? ' '+v : v; };
    sach(N).forEach(function(s){ var ws = XLSX.utils.aoa_to_sheet(s.a.map(function(r){ return r.map(an); })); ws['!cols'] = (s.w || []).map(function(w){ return { wch:w }; }); XLSX.utils.book_append_sheet(wb, ws, s.t.slice(0,31)); });
    return wb;
  }
  return { tai:tai, kiem:kiem, tao:tao, sach:sach, xuat:xuat, tenFile:function(th){ return 'Gam-so-thang-'+th.slice(5)+'-'+th.slice(0,4)+'-gui-Claude.xlsx'; } };
};
/* khối “so tỷ lệ”: vẽ trong báo cáo */
window.dgTyLe = function(k, esc, mo){
  var f = function(v, dv){ if (v == null) return '–'; return dv ? vn(v)+' '+esc(dv) : trd(v); }, ds = k.gon && !mo ? k.ds.slice(0, k.gon) : k.ds;
  var g = function(v, R, dv){ var x = R ? v/R*1e8 : 0; return dv ? vn(x) : vn(x/1e6, 100); };
  return '<div class="tyb"><div class="tyh"><span>Khoản</span><span>'+esc(k.cot[0])+'</span><span>'+esc(k.cot[1])+'</span><span>Đúng mức thì</span><span>Chênh</span><span>Trên 100 triệu bán ra</span><span>Nhận định</span></div>'+ds.map(function(x){
    var ch = x.vua == null ? null : x.b-x.vua, mx = Math.max(k.Rb ? x.a/k.Rb : 0, k.R ? x.b/k.R : 0) || 1;
    return '<div class="tyr '+(x.m === 'r' ? 'do' : '')+'"><div class="t1"><b>'+esc(x.ten)+'</b>'+(x.phu ? '<small>'+esc(x.phu)+'</small>' : '')+'</div><div data-n="'+esc(k.cot[0])+'"><span class="nh">'+f(x.a, x.dv)+'</span></div><div data-n="'+esc(k.cot[1])+'"><b>'+f(x.b, x.dv)+'</b></div><div data-n="Đúng mức thì"><span class="nh">'+f(x.vua, x.dv)+'</span></div><div data-n="Chênh">'+(ch == null ? '<span class="nh">–</span>' : '<b class="'+(x.uu && ch < 0 ? 'c-n' : x.m === 'r' ? 'c-r' : x.m === 'y' ? 'c-y' : 'c-n')+'">'+(ch > 0 ? '+' : ch < 0 ? '−' : '')+f(Math.abs(ch), x.dv)+'</b>')+'</div>'+
      '<div class="t6" data-n="Trên 100 triệu bán"><i style="width:'+Math.round((k.Rb ? x.a/k.Rb : 0)/mx*100)+'%"></i><i class="n'+(x.m === 'r' ? ' r' : '')+'" style="width:'+Math.round((k.R ? x.b/k.R : 0)/mx*100)+'%"></i><small>'+g(x.a, k.Rb, x.dv)+' → <b>'+g(x.b, k.R, x.dv)+'</b> '+(x.dv ? esc(x.dv) : 'triệu')+'</small></div><div class="t7"><span class="pill '+(x.m || '')+'">'+esc(x.nx)+'</span></div></div>'; }).join('')+(k.gon && k.ds.length > k.gon ? '<button class="chip tymo" data-tymo="1">'+(mo ? 'Thu gọn' : 'Coi thêm '+(k.ds.length-k.gon)+' món')+'</button>' : '')+'</div>';
};
})();
