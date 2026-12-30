/* SỔ CÔNG THỨC – phần của anh Đạt trong Điều hành (30/12/2026).
   Gõ tên món ra định lượng, cách nấu, giá bán, giá vốn. Gõ "hạt nêm 20g" là tự ra tiền theo giá mua gần nhất.
   Công thức là BẢO MẬT: không ghi số nào trong file này, không lưu vào bộ nhớ trình duyệt. */
(function(){
'use strict';
var st = document.createElement('style'); st.textContent =
'.sct{font-size:14.5px}.sct .sct-2{display:grid;grid-template-columns:320px minmax(0,1fr);gap:14px;align-items:start}.sct .sct-c{background:var(--the);border-radius:16px;box-shadow:var(--bong);padding:14px 16px;margin-bottom:14px;min-width:0}'+
'.sct .sct-i{border:1.5px solid var(--vien);background:#fff;border-radius:12px;padding:9px 12px;min-width:0;max-width:100%}.sct .sct-w{width:100%}.sct input:focus,.sct textarea:focus{outline:2px solid var(--xanh)}.sct textarea{width:100%;min-height:130px;resize:vertical}'+
'.sct h2{font-size:26px;color:var(--xanh)}.sct h3{font-size:18px;color:var(--xanh);margin-bottom:8px}.sct .sct-ds{max-height:66vh;overflow-y:auto;margin-top:8px}.sct .sct-m{display:flex;width:100%;justify-content:space-between;gap:8px;align-items:center;border:0;border-bottom:1px dashed var(--vien);background:none;padding:10px 8px;text-align:left;font-weight:600}.sct .sct-m.on{background:var(--xanhn);border-radius:10px}.sct .sct-m small{color:var(--muc2);font-weight:500;white-space:nowrap}.sct .sct-m span small{display:block}'+
'.sct .sct-h{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.sct .chip:disabled{opacity:.4;cursor:default}.sct .sct-f{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.sct .sct-b{border:0;border-radius:12px;background:var(--xanh);color:#fff;font-weight:700;padding:9px 16px;white-space:nowrap}.sct .sct-b.o{background:#fff;color:var(--xanh);border:1.5px solid var(--vien)}.sct .sct-b:disabled{opacity:.5}'+
'.sct .sct-l{border:0;background:none;color:var(--xanh);font-weight:700;text-decoration:underline;padding:4px}.sct .sct-t{min-height:22px;margin:7px 2px;font-size:13.5px;font-weight:600;color:var(--xanh)}.sct .sct-x{color:var(--do)}.sct .sct-o{overflow-x:auto}'+
'.sct table{font-size:14.5px}.sct th{font-size:12.5px;letter-spacing:0;text-transform:none;color:var(--muc2);text-align:left;padding:6px;border-bottom:0;white-space:nowrap}.sct td{text-align:left;vertical-align:middle;padding:8px 6px;border-bottom:0;border-top:1px dashed var(--vien)}.sct td small{font-size:12px}.sct th.sct-r,.sct td.sct-r{text-align:right;white-space:nowrap}.sct td.sct-r{font-weight:700}.sct .sct-n{width:84px;text-align:right;font-weight:700;padding:6px 9px}.sct .sct-g{border:0;background:none;padding:0;text-align:left;text-decoration:underline dotted;text-underline-offset:3px}'+
'.sct ol{margin:0;padding-left:24px}.sct ol li{padding:5px 0 5px 4px}.sct ol li::marker{font-weight:700;color:var(--xanh)}.sct .sct-p{background:var(--vangn);border-radius:12px;padding:12px 14px;margin:8px 0}.sct .sct-s{position:sticky;bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:var(--xanhn);border:1.5px solid var(--xanh);border-radius:14px;padding:10px 14px;z-index:5}'+
'@media(max-width:760px){.sct .sct-2{grid-template-columns:minmax(0,1fr)}.sct .sct-ds{max-height:230px}.sct .sct-i{font-size:16px}.sct .sct-a{display:none}.sct .kpis{grid-template-columns:1fr 1fr}.sct .sct-n{width:74px}}';
document.head.appendChild(st);
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return '&#' + c.charCodeAt(0) + ';'; }); }
function kd(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim(); }
function tien(n){ return (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ'; }
function so(n){ return n === '' || n == null ? '' : String(Math.round(n * 1000) / 1000).replace('.', ','); }
function num(s){ s = String(s).trim().replace(',', '.'); return /^\d*\.?\d+$|^\d+\.$/.test(s) ? parseFloat(s) : 0; }
function numT(s){ return +String(s).replace(/\D/g, '') || 0; }
function tenD(t){ return window.KhoNha && KhoNha.ten ? KhoNha.ten(t) : t; }
function ndv(d){ d = kd(d).replace(/\./g, ''); return /^(kg|ky|ki|kilo)$/.test(d) ? 'kg' : /^(g|gr|gram)$/.test(d) ? 'g' : /^(l|lit)$/.test(d) ? 'lit' : /^(trai|qua)$/.test(d) ? 'trai' : /^(d|dong|vnd)$/.test(d) ? 'd' : /^(muong|muong canh|m)$/.test(d) ? 'muong' : /^(va|va lau)$/.test(d) ? 'va' : d; }
var UOC = { muong:15, va:30 };   // 1 muỗng canh khoảng 15 g, 1 vá lẩu khoảng 30 ml (theo sách công thức của quán)
function laNuoc(t){ return /^nuoc( loc| lanh| soi)?$/.test(kd(t)); }
var NHO = { kg:['g', 1000], g:['g', 1], lit:['ml', 1000], ml:['ml', 1] };
function qd(dv){ return NHO[ndv(dv)] || [ndv(dv), 1]; }   // đổi về đơn vị nhỏ: kg → 1000 g
function hdv(d){ var x = ndv(d); return { lit:'lít', trai:'trái', d:'đ', muong:'muỗng', va:'vá', bich:'bịch', goi:'gói', hop:'hộp', hu:'hũ', vi:'vỉ', cai:'cái', mieng:'miếng', phan:'phần', la:'lá', cay:'cây', cu:'củ' }[x] || String(d || '').toLowerCase(); }

window.SoCongThuc = function(o){   // o = { api, toast }
  var box, D = null, M = {}, C = {}, cur = '', E = null, goc = '', n = 1, loc = 'mon', q = '', go = '', pan = null, sua = false, luu = false,   // sua: đang bấm Sửa; bình thường công thức chỉ để xem
      U = [], R = [], moc0 = '', o0 = '', oDang = '', vua = null, bc = null, tick = null, xemAn = false;   // tick: đang chọn món để bỏ khỏi sổ; xemAn: đang xem các món đã bỏ
     // U, R: các bước để quay lại, làm lại; vua: dòng vừa bỏ; bc: bảng bản cũ
  function $(s){ return box.querySelector(s); }
  function on(s, f, ev){ [].forEach.call(box.querySelectorAll(s), function(b){ b[ev || 'onclick'] = function(e){ f(b, e); }; }); }
  function ban(){ return !!E && JSON.stringify(E) !== goc; }
  window.addEventListener('beforeunload', function(e){ if (ban()) { e.preventDefault(); e.returnValue = ''; } });

  function nhan(j){ D = j; M = {}; C = {}; j.nvl.forEach(function(x){ M[kd(x.t)] = x; }); j.an = j.an || []; j.ds.concat(j.an).forEach(function(x){ C[x.k] = x; }); }
  function tai(im){ return o.api('chu_ct_xem').then(function(j){ if (!im && D && E && (sua || bc || pan || tick || xemAn)) return;   /* đang sửa dở thì không vẽ lại, kẻo mất bản nháp */
    nhan(j); if (im) return; if (cur && C[cur]) nap(cur); veHet(); }).catch(function(e){ if (!D) box.innerHTML = '<div class="empty">Chưa tải được: ' + esc(e.message) + '</div>'; else o.toast('Chưa cập nhật được: ' + e.message); }); }
  function mo(el){ box = el; box.className = 'sct'; if (!box._sct) { box._sct = 1; box.addEventListener('input', function(e){ var t = e.target; oDang = t.id || 'sl' + t.getAttribute('data-sl'); }, true); box.addEventListener('click', function(){ oDang = ''; }, true); box.addEventListener('focusout', function(){ oDang = o0 = ''; }, true); } if (D) { veHet(); if (!ban()) tai(); } else { box.innerHTML = '<div class="loading">Đang mở sổ công thức…</div>'; tai(); } }

  /* ---- giá 1 đơn vị nhỏ của nguyên liệu: { dv, g, tu, hien, hdv } hoặc { loi } ---- */
  function giaNvl(x){
    var a, h = x.hao > 0 ? 1 / (1 - x.hao) : 1;
    if (x.tay) { a = qd(x.tay.dv); return { dv:a[0], g:x.tay.gia / (x.tay.cho * a[1]), tu:'giá anh nhập' }; }
    if (!(x.gia > 0)) return { loi:'chưa có giá', dv:x.dvg ? qd(x.dvg)[0] : '' };
    if (x.quy > 0 && x.dvg) { a = qd(x.dvg); return { dv:a[0], g:x.gia / (x.quy * a[1]) * h, tu:x.tu, hao:x.hao, mua:[ndv(x.dv), x.quy * a[1]] }; }
    a = qd(x.dv); return { dv:a[0], g:x.gia / a[1] * h, tu:x.tu, hao:x.hao };
  }
  function giaMe(k, day){
    var c = C[k], t = k === cur && E ? E : c && c.ct; if (!t) return { loi:'chưa ghi 1 mẻ ra bao nhiêu' };
    if ((day || []).indexOf(k) >= 0) return { loi:'công thức gọi vòng chính nó' };
    var ds = k === cur && E ? E.ds : dsCua(c), v = von(ds, (day || []).concat(k)), a = qd(t.raDv), ra = t.ra, tam = !(ra > 0);
    if (tam) { ra = ds.reduce(function(s, d){ var u = ndv(d.dv); return s + (NHO[u] ? d.sl * NHO[u][1] : UOC[u] ? d.sl * UOC[u] : 0); }, 0); a = ['g', 1]; if (!(ra > 0)) return { loi:'chưa ghi 1 mẻ ra bao nhiêu' }; }   // chưa cân mẻ: tạm lấy tổng lượng nguyên liệu
    return { dv:a[0], g:v.t / (ra * a[1]), tu:v.thieu ? 'chưa đủ, mẻ này còn thiếu giá ' + v.thieu + ' thứ' : tam ? 'tạm tính, chưa cân mẻ' : 'tính từ công thức nấu sẵn', tam:tam ? ra : 0, thieu:v.thieu };
  }
  function gia(d, day){ if (ndv(d.dv) === 'd') return { dv:'d', g:1, tu:'số tiền ước', tien:1 }; if (!d.me && laNuoc(d.nvl)) return { dv:'ml', g:0, tu:'không tính tiền' }; if (d.me) return giaMe(kd(d.nvl), day); var x = M[kd(d.nvl)]; return x ? giaNvl(x) : { loi:'chưa có giá' }; }
  function doi(sl, dv, g){ var a = qd(dv); if (a[0] === g.dv) return sl * a[1]; if (g.mua && ndv(dv) === g.mua[0]) return sl * g.mua[1]; if (/^(g|ml)$/.test(g.dv)) { if (/^(g|ml)$/.test(a[0])) return sl * a[1]; if (UOC[a[0]]) return sl * UOC[a[0]]; } return null; }   // g và ml tính ngang nhau
  function tienD(d, day){ var g = gia(d, day), s; if (g.loi) return { loi:g.loi }; s = doi(d.sl, d.dv, g); return s == null ? { loi:'giá đang tính theo ' + hdv(g.dv) } : { t:s * g.g, g:g }; }
  function von(ds, day){ var r = { t:0, thieu:0 }; ds.forEach(function(d){ var x = tienD(d, day); if (x.loi) r.thieu++; else { r.t += x.t; if (x.g.thieu) r.thieu++; } }); return r; }
  function dsCua(c){ return c.dl.map(function(d){ return { nvl:d.nvl, sl:d.sl, dv:d.dv, dl:1 }; }).concat(((c.ct || {}).ds || []).map(function(d){ var y = { nvl:d.nvl, sl:d.sl, dv:d.dv }; if (d.me) y.me = 1; return y; })); }

  function nap(k){ var c = C[k], t = c.ct || {}; cur = k; E = { ds:dsCua(c), buoc:(t.buoc || []).slice(), meo:t.meo || '', phut:t.phut || '', gia:t.gia || '', ra:t.ra || '', raDv:t.raDv || (c.loai === 'me' ? 'g' : '') }; goc = JSON.stringify(E); sua = !!c.moi; pan = null; go = ''; U = []; R = []; moc0 = goc; o0 = oDang = ''; vua = bc = null; }

  /* ---- quay lại, làm lại. Gõ liền trong một ô tính là một bước ---- */
  function ghiMoc(){ if (!E) return; var j = JSON.stringify(E); if (j === moc0) return; if (!oDang || oDang !== o0 || !U.length) { U.push(moc0); if (U.length > 100) U.shift(); } R = []; moc0 = j; o0 = oDang; veU(); }
  function lui(toi){ var a = toi ? R : U, b = toi ? U : R; if (!E || !a.length) return; b.push(moc0); moc0 = a.pop(); E = JSON.parse(moc0); o0 = oDang = ''; vua = null; veCt(); }
  function veU(){ if ($('#sctUn')) { $('#sctUn').disabled = !U.length; $('#sctRe').disabled = !R.length; } }
  document.addEventListener('keydown', function(e){
    if (!(e.ctrlKey || e.metaKey) || e.altKey || !E || !sua || !box || !box.offsetParent) return; var p = String(e.key).toLowerCase(), t = e.target; if (p !== 'z' && p !== 'y') return;
    if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName) && (!box.contains(t) || (/^sct(Q|Go|Tm|Pg|Pc|N)$/.test(t.id) && t.value))) return;   // ô chưa thuộc công thức thì để trình duyệt tự lo
    e.preventDefault(); lui(p === 'y' || e.shiftKey);
  });
  function moBan(nd){ var c = C[cur]; E = { ds:dsCua({ dl:nd.dl || [], ct:nd }), buoc:(nd.buoc || []).slice(), meo:nd.meo || '', phut:nd.phut || '', gia:nd.gia || '', ra:nd.ra || '', raDv:nd.raDv || (c.loai === 'me' ? 'g' : '') }; vua = bc = null; oDang = ''; if (ban()) sua = true; veCt(); o.toast(ban() ? 'Đã mở bản này. Bấm Lưu công thức để dùng.' : 'Giống bản đang dùng.'); }
  function khac(nd){   // bản này khác bảng đang mở chỗ nào
    var a = dsCua({ dl:nd.dl || [], ct:nd }), r = [], ten = function(d){ return kd(d.nvl) + (d.me ? '*' : ''); }, m = {}; E.ds.forEach(function(d){ m[ten(d)] = d; });
    a.forEach(function(d){ var y = m[ten(d)]; if (!y) r.push(tenD(d.nvl) + ' cũ ' + so(d.sl) + ' ' + hdv(d.dv) + ', nay đã bỏ'); else if (y.sl !== d.sl || y.dv !== d.dv) r.push(tenD(d.nvl) + ' cũ ' + so(d.sl) + ' ' + hdv(d.dv) + ', nay ' + so(y.sl) + ' ' + hdv(y.dv)); delete m[ten(d)]; });
    Object.keys(m).forEach(function(k){ r.push(tenD(m[k].nvl) + ' ' + so(m[k].sl) + ' ' + hdv(m[k].dv) + ' là mới thêm'); }); if (JSON.stringify(nd.buoc || []) !== JSON.stringify(E.buoc) || (nd.meo || '') !== E.meo) r.push('cách nấu đã sửa');
    if ((+nd.ra || 0) !== (+E.ra || 0) || (+nd.gia || 0) !== (+E.gia || 0) || (+nd.phut || 0) !== (+E.phut || 0)) r.push('số phút, giá bán hoặc lượng nấu ra đã sửa');
    return r.length ? r.slice(0, 5).join('; ') + (r.length > 5 ? '; và ' + (r.length - 5) + ' chỗ nữa' : '') : 'Giống công thức đang mở';
  }
  function gioV(s){ return esc(String(s || '').replace(/^(\d\d\/\d\d\/\d{4}) (\d\d:\d\d).*$/, '$2 ngày $1').replace(/^(\d{4})-(\d\d)-(\d\d)[ T](\d\d:\d\d).*$/, '$4 ngày $3/$2')); }
  function veBc(){
    var el = $('#sctBc'); if (!el) return; if (!bc) { el.innerHTML = ''; return; } if (bc.tai) { el.innerHTML = '<div class="sct-c">Đang mở các bản cũ…</div>'; return; }
    var lc = C[cur].luc, ds = (bc.goc ? [bc.goc] : []).concat(bc.cu);
    el.innerHTML = '<div class="sct-c"><div class="sct-f" style="justify-content:space-between"><h3>Bản mặc định và bản cũ</h3><button class="sct-l" id="sctBcD">Đóng</button></div>' + '<div style="padding:9px 0"><b>' + (ban() ? 'Bản nháp đang sửa, chưa lưu' : 'Đang dùng' + (lc ? ', cập nhật ' + gioV(lc) : '')) + '</b></div>' + (ds.length ? ds.map(function(b, i){ return '<div class="sct-f" style="justify-content:space-between;flex-wrap:nowrap;padding:9px 0;border-top:1px dashed var(--vien)"><div><b>' + (b.loai === 'goc' ? 'Bản mặc định' : 'Bản cũ') + (b.luc ? ', ' + (b.loai === 'goc' ? 'chốt ' : 'cập nhật ') + gioV(b.luc) : '') + '</b><div class="sub">' + esc(khac(b.nd)) + '</div></div><button class="sct-b o" style="flex:none" data-bc="' + i + '">Dùng lại</button></div>'; }).join('') : '<p class="sub">Chưa có bản cũ nào.</p>') +
      '<div class="sub" style="margin-top:8px">Mỗi lần lưu, app tự giữ lại bản trước đó. Bản mặc định chỉ đổi khi anh bấm nút dưới.</div>' + (ban() || C[cur].moi ? '' : '<button class="sct-l" id="sctBcG">Đặt công thức đang dùng làm mặc định</button>') + '</div>';
    $('#sctBcD').onclick = function(){ bc = null; veBc(); }; on('[data-bc]', function(b){ moBan(ds[+b.getAttribute('data-bc')].nd); });
    if ($('#sctBcG')) $('#sctBcG').onclick = function(){ if (!confirm('Lấy công thức đang dùng làm bản mặc định mới của ' + C[cur].ten + '?')) return; var b = this; b.disabled = true; o.api('chu_ct_goc', { k:cur, ten:C[cur].ten }).then(function(){ o.toast('Đã đặt làm mặc định ✓'); taiBc(); }).catch(function(e){ b.disabled = false; o.toast('Chưa đặt được: ' + e.message); }); };
  }
  function taiBc(){ var k = cur; bc = { tai:1 }; veBc(); o.api('chu_ct_ban', { k:k }).then(function(j){ if (cur !== k || !bc) return; bc = { goc:j.goc, cu:j.cu || [] }; veBc(); }).catch(function(e){ if (cur !== k) return; bc = null; veBc(); o.toast('Chưa mở được bản cũ: ' + e.message); }); }
  function chon(k){ if (k !== cur && ban() && !confirm('Món này có thay đổi chưa lưu. Bỏ thay đổi?')) return; nap(k); n = 1; veHet(); if (window.innerWidth <= 760) $('#sctCt').scrollIntoView({ behavior:'smooth' }); }

  /* ---- đọc câu gõ: "hạt nêm 20g, đường 10g" ---- */
  function tim(t){
    var w = t.split(' '), a = [];
    D.ds.forEach(function(c){ if (c.loai === 'me' && c.k !== cur) a.push({ t:c.ten, me:1, k:c.k }); }); D.nvl.forEach(function(x){ a.push({ t:x.t, k:kd(x.t), x:x }); });
    return a.map(function(x){ var p = x.k.split(' '); x.d = x.k === t ? 0 : x.k.indexOf(t + ' ') === 0 ? 1 : w.every(function(y){ return p.indexOf(y) >= 0; }) ? 2 : x.k.indexOf(t) === 0 ? 3 : w.every(function(y){ return p.some(function(z){ return z.indexOf(y) === 0; }); }) ? 4 : 9; if (x.d < 9 && x.x) x.d += (x.x.kho ? 0 : .3) + (x.x.gia || x.x.tay ? 0 : .4); return x; })
      .filter(function(x){ return x.d < 9; }).sort(function(a, b){ return a.d - b.d || a.k.length - b.k.length; });
  }
  function doc(s){
    return s.split(/,\s+|;|\n/).filter(function(x){ return x.trim(); }).map(function(x){
      var re = /(\d+(?:[.,]\d+)?)\s*(kg|gram|gr|g|ký|ml|lít|lit|l|trái|quả|cái|bịch|gói|chai|hộp|lon|vỉ|hũ|miếng|muỗng|vá|đồng|đ)?(?![\p{L}\d])/giu, m, a = [], c;
      while ((m = re.exec(x))) a.push(m); if (!a.length) { var g0 = tim(kd(x)); return { loi:'Gõ thêm số lượng, ví dụ: ' + x.trim() + ' 20g', goi:g0.slice(0, 4) }; }
      c = a.filter(function(y){ return y[2]; }).pop() || a[a.length - 1];
      var ten = x.replace(c[0], ' ').replace(/\s+/g, ' ').trim(), sl = num(c[1]); if (!ten) return { loi:'Gõ thêm tên nguyên liệu' }; if (!(sl > 0)) return { loi:'Số lượng phải lớn hơn 0' };
      var tienU = ndv(c[2] || '') === 'd', nuoc = laNuoc(ten), ds = tienU || nuoc ? [] : tim(kd(ten)), h = ds[0], d = { nvl:h ? h.t : ten, sl:sl, dv:c[2] || '' }; if (h && h.me) d.me = 1;
      if (tienU && /[.,]\d{3}$/.test(c[1])) d.sl = sl = numT(c[1]); var g = gia(d); if (!d.dv) d.dv = g.dv || (h && h.x ? h.x.dv : '') || 'g'; var a2 = qd(d.dv); if (NHO[ndv(d.dv)]) { d.sl = sl * a2[1]; d.dv = a2[0]; }
      return { d:d, moi:!h && !tienU && !nuoc, r:tienD(d), khac:ds.slice(1, 4), chu:ten, x:x };
    });
  }
  function them(){
    var a = doc(go); if (!a.length) return; if (a.some(function(r){ return !r.d; })) { veTinh(); return; }
    var hoi = null; a.forEach(function(r){ var d = r.d, s = d.sl / n, co = E.ds.filter(function(y){ return kd(y.nvl) === kd(d.nvl) && !y.me === !d.me; })[0];
      if (co) { var u = gia(co), v = ndv(co.dv) === ndv(d.dv) ? s : !u.loi && doi(1, co.dv, u) && doi(s, d.dv, u) != null ? doi(s, d.dv, u) / doi(1, co.dv, u) : null; if (v == null) { o.toast(tenD(co.nvl) + ' đang tính theo ' + hdv(co.dv) + ', sửa thẳng ở bảng giúp nhé'); return; } co.sl = v; } else { d.sl = s; E.ds.push(d); }
      if (r.r.loi && !d.me && !hoi) hoi = d; });
    go = ''; pan = hoi ? hoi.nvl : null; veCt(); var i = $(pan ? '#sctPg' : '#sctGo'); if (i) i.focus();
  }

  /* ---- vẽ ---- */
  function veHet(){ box.innerHTML = '<div class="sct-2"><div class="sct-c"><input class="sct-i sct-w" id="sctQ" placeholder="🔍 Hôm nay nấu món gì?" autocomplete="off"><div class="chips" style="margin-top:9px"><button class="chip" data-loc="mon">Món bán</button><button class="chip" data-loc="me">Nước chấm, đồ nấu sẵn</button></div><div class="sct-ds" id="sctDs"></div><button class="sct-b o sct-w" id="sctMoi" style="margin-top:10px">＋ Công thức mới</button><div id="sctDn" style="margin-top:8px"></div></div><div id="sctCt"></div></div>';
    $('#sctQ').value = q; $('#sctQ').oninput = function(){ q = this.value; veDs(); }; $('#sctQ').onkeydown = function(e){ if (e.key === 'Enter' && !e.isComposing) { var b = $('[data-mon]'); if (b) b.click(); } };
    on('[data-loc]', function(b){ loc = b.getAttribute('data-loc'); q = ''; $('#sctQ').value = ''; veDs(); }); $('#sctMoi').onclick = taoMoi; veDs(); veCt(); }
  function veDs(){
    var t = kd(q), w = t.split(' '); on('[data-loc]', function(){}); [].forEach.call(box.querySelectorAll('[data-loc]'), function(b){ b.classList.toggle('on', !t && b.getAttribute('data-loc') === loc); b.onclick = function(){ loc = b.getAttribute('data-loc'); xemAn = false; q = ''; $('#sctQ').value = ''; veDs(); }; });
    var ds = (xemAn ? D.an : D.ds).filter(function(c){ return t ? w.every(function(y){ return c.k.indexOf(y) >= 0; }) : xemAn || c.loai === loc; }), coCt = function(c){ return !!(c.dl.length || c.ct && (c.ct.ds.length || c.ct.buoc.length)); };
    $('#sctDs').innerHTML = (xemAn ? '<b>Món đã bỏ khỏi sổ</b>' : '') + ds.map(function(c){ var g = c.ct && c.ct.gia > 0 ? c.ct.gia : c.gia && c.gia.gia, ten = '<span>' + esc(tenD(c.ten));
      if (xemAn) return '<div class="sct-m">' + ten + '</span><button class="sct-b o" style="padding:5px 12px" data-hien="' + esc(c.k) + '">Lấy lại</button></div>';
      if (tick) return '<label class="sct-m" style="justify-content:flex-start;cursor:pointer"><input type="checkbox" style="width:20px;height:20px;flex:none;accent-color:var(--xanh)" data-tk="' + esc(c.k) + '"' + (tick[c.k] ? ' checked' : '') + '>' + ten + '<small>' + (coCt(c) ? 'đã có công thức' : 'chưa có công thức') + '</small></span></label>';
      return '<button class="sct-m' + (c.k === cur ? ' on' : '') + '" data-mon="' + esc(c.k) + '">' + ten + (c.ct && c.ct.buoc && c.ct.buoc.length ? '' : '<small>chưa ghi cách nấu</small>') + '</span><small>' + (c.loai === 'me' ? 'nấu sẵn' : g ? tien(g) : '') + '</small></button>'; }).join('') + (ds.length ? '' : '<p class="sub">' + (xemAn ? 'Không có món nào ở đây.' : t ? 'Chưa có món này. Bấm Công thức mới để thêm.' : 'Chưa có công thức nào ở đây.') + '</p>');
    on('[data-mon]', function(b){ chon(b.getAttribute('data-mon')); }); on('[data-hien]', function(b){ b.disabled = true; anMon([b.getAttribute('data-hien')], 0); });
    on('[data-tk]', function(b){ var k = b.getAttribute('data-tk'); if (b.checked) tick[k] = 1; else delete tick[k]; veDn(); }, 'onchange'); veDn();
  }
  function veDn(){   // nút dưới danh sách
    var el = $('#sctDn'), m = tick ? Object.keys(tick).length : 0; $('#sctMoi').style.display = tick || xemAn ? 'none' : '';
    el.innerHTML = tick ? '<div class="sub" style="margin-bottom:8px">Chọn những món không cần công thức. Menu bán và kho không đổi.</div><div class="sct-f"><button class="sct-b" id="sctTkB"' + (m ? '' : ' disabled') + '>Bỏ ' + (m || '') + ' món khỏi sổ</button><button class="sct-b o" id="sctTkH">Hủy</button></div>'
      : xemAn ? '<button class="sct-b o sct-w" id="sctAnD">Xong</button>' : '<div class="sct-f" style="justify-content:space-between"><button class="sct-l" id="sctTk">Bỏ bớt món</button>' + (D.an.length ? '<button class="sct-l" id="sctAn">Món đã bỏ (' + D.an.length + ')</button>' : '') + '</div>';
    if (tick) { $('#sctTkH').onclick = function(){ tick = null; veDs(); }; $('#sctTkB').onclick = function(){ var b = this, ks = Object.keys(tick); if (hoiBo(ks)) { b.disabled = true; b.textContent = 'Đang bỏ…'; anMon(ks, 1); } }; }
    else if (xemAn) $('#sctAnD').onclick = function(){ xemAn = false; veDs(); };
    else { $('#sctTk').onclick = function(){ if (sua) { o.toast('Lưu hoặc hủy món đang sửa trước nhé'); return; } tick = {}; veDs(); }; if ($('#sctAn')) $('#sctAn').onclick = function(){ xemAn = true; q = ''; $('#sctQ').value = ''; veDs(); }; }
  }
  function hoiBo(ks){ var co = ks.filter(function(k){ var c = C[k]; return c.dl.length || c.ct && (c.ct.ds.length || c.ct.buoc.length); }).map(function(k){ return tenD(C[k].ten); });
    return confirm('Bỏ ' + (ks.length === 1 ? tenD(C[ks[0]].ten) : ks.length + ' món') + ' khỏi sổ công thức?' + (co.length ? '\n\nCó công thức rồi: ' + co.slice(0, 8).join(', ') + (co.length > 8 ? ' và ' + (co.length - 8) + ' món nữa' : '') + '.' : '') + '\n\nLấy lại được trong Món đã bỏ, công thức vẫn còn.'); }
  function anMon(ks, an){ return o.api('chu_ct_an', { ks:ks, an:an }).then(function(){
      var tu = an ? 'ds' : 'an', den = an ? 'an' : 'ds', di = D[tu].filter(function(c){ return ks.indexOf(c.k) >= 0; }); D[tu] = D[tu].filter(function(c){ return ks.indexOf(c.k) < 0; }); D[den] = D[den].concat(di).sort(function(a, b){ return (b.ban || 0) - (a.ban || 0); });
      tick = null; if (!D.an.length) xemAn = false; if (an && ks.indexOf(cur) >= 0) { cur = ''; E = null; sua = false; } o.toast(an ? 'Đã bỏ ' + ks.length + ' món khỏi sổ ✓' : 'Đã lấy lại ' + tenD(C[ks[0]].ten) + ' ✓'); veDs(); veCt(); return true; })
    .catch(function(e){ o.toast('Chưa làm được: ' + e.message); veDs(); }); }
  function taoMoi(){
    if (ban() && !confirm('Món đang mở có thay đổi chưa lưu. Bỏ thay đổi?')) return;
    var el = $('#sctCt'), me = loc === 'me'; cur = ''; E = null; veDs();
    el.innerHTML = '<div class="sct-c"><h3>Công thức mới</h3><div class="chips" style="margin-bottom:10px"><button class="chip' + (me ? '' : ' on') + '" data-lm="mon">Món bán</button><button class="chip' + (me ? ' on' : '') + '" data-lm="me">Nước chấm, đồ nấu sẵn</button></div><div class="sct-f"><input class="sct-i" style="flex:1;min-width:180px" id="sctTm" placeholder="Tên công thức" maxlength="80"><button class="sct-b" id="sctTmB">Tạo</button></div></div>';
    on('[data-lm]', function(b){ me = b.getAttribute('data-lm') === 'me'; on('[data-lm]', function(){}); [].forEach.call(box.querySelectorAll('[data-lm]'), function(x){ x.classList.toggle('on', x === b); }); gan(); });
    function gan(){ [].forEach.call(box.querySelectorAll('[data-lm]'), function(x){ x.onclick = function(){ me = x.getAttribute('data-lm') === 'me'; [].forEach.call(box.querySelectorAll('[data-lm]'), function(y){ y.classList.toggle('on', y === x); }); }; }); } gan();
    function tao(){ var t = $('#sctTm').value.trim(), k = kd(t); if (!k) { o.toast('Gõ tên công thức'); return; } if (D.an.some(function(c){ return c.k === k; })) { anMon([k], 0).then(function(x){ if (x) { loc = C[k].loai; chon(k); } }); return; } if (C[k]) { o.toast('Đã có công thức này, mình mở lên'); chon(k); return; }
      var c = { k:k, ten:t, loai:me ? 'me' : 'mon', ban:0, gia:null, dl:[], ct:null, moi:1 }; D.ds.unshift(c); C[k] = c; loc = c.loai; q = ''; $('#sctQ').value = ''; chon(k); }
    $('#sctTmB').onclick = tao; $('#sctTm').onkeydown = function(e){ if (e.key === 'Enter' && !e.isComposing) tao(); }; $('#sctTm').focus();
  }
  function veKpi(){
    var c = C[cur], v = von(E.ds, c.loai === 'me' ? [cur] : []), nut = '', b = E.gia > 0 ? E.gia : c.gia ? c.gia.gia : 0, tu = E.gia > 0 ? 'giá anh nhập' : c.gia ? c.gia.tu : 'chưa có giá', thieu = v.thieu ? 'chưa đủ, thiếu giá ' + v.thieu + ' thứ' : '';
    function o1(l, s, x, cl){ return '<div class="kpi ' + (cl || '') + '"><small>' + l + '</small><b>' + s + '</b><span>' + (x || '') + '</span></div>'; }
    if (c.loai === 'me') { var g = giaMe(cur); $('#sctK').innerHTML = o1('Tiền nguyên liệu 1 mẻ', tien(v.t), thieu) + o1('1 mẻ nấu ra', E.ra > 0 ? so(E.ra) + ' ' + esc(hdv(E.raDv)) : g.tam ? '≈ ' + so(g.tam) + ' g' : '–', E.ra > 0 ? '' : 'tạm cộng nguyên liệu, cân thật rồi bấm Sửa để điền') + o1('Giá vốn', g.loi || g.thieu ? '–' : tien(g.g * (/^(g|ml)$/.test(g.dv) ? 100 : 1)), g.loi ? esc(g.loi) : g.thieu ? 'điền đủ giá mới tính được' : 'cho ' + (/^(g|ml)$/.test(g.dv) ? '100 ' : '1 ') + esc(hdv(g.dv))); }
    else { var du = !v.thieu && E.ds.length && b; $('#sctK').innerHTML = o1('Giá bán 1 phần', b ? tien(b) : '–', esc(tu)) + o1('Giá vốn 1 phần', E.ds.length ? tien(v.t) : '–', thieu) + o1('Còn lại 1 phần', du ? tien(b - v.t) : '–', 'mới trừ tiền nguyên liệu', du ? b > v.t ? 'g' : 'r' : '') + o1('Giá vốn chiếm', du ? so(Math.round(v.t / b * 1000) / 10) + '%' : '–', 'so với giá bán'); }
    E.ds.forEach(function(d, i){ var r = tienD(d, []), el = $('#sctT' + i); if (el) el.innerHTML = r.loi ? '<span class="sct-x">–</span>' : tien(r.t * n); }); if ($('#sctTg')) $('#sctTg').textContent = tien(v.t * n);
    veLuu();
  }
  function veLuu(){ ghiMoc(); var el = $('#sctL'), c = C[cur]; if (!el) return; if (!sua) { el.innerHTML = ''; return; } var co = ban() || !!c.moi;
    if (!el.firstChild) { el.innerHTML = '<div class="sct-s"><b id="sctLt"></b><span class="sct-f"><button class="sct-b o" id="sctBo">Hủy</button><button class="sct-b" id="sctLuu">Lưu công thức</button></span></div>'; $('#sctLuu').onclick = luuCt;
      $('#sctBo').onclick = function(){ if (luu || (ban() && !confirm('Hủy các chỗ vừa sửa, giữ công thức như cũ?'))) return; if (c.moi) { D.ds = D.ds.filter(function(x){ return x !== c; }); delete C[cur]; cur = ''; E = null; sua = false; } else nap(cur); veHet(); }; }
    $('#sctLt').textContent = co ? 'Bản nháp, chưa lưu' : 'Đang sửa, chưa đổi gì'; if (!luu) $('#sctLuu').disabled = !co; }
  function veTinh(){ if (!$('#sctTi')) return;
    var a = doc(go); $('#sctTi').innerHTML = a.map(function(r, i){
      var kh = (r.khac || r.goi || []).map(function(x){ return '<button class="chip" data-kh="' + i + '" data-t="' + esc(x.t) + '">' + esc(tenD(x.t)) + '</button>'; }).join(' ');
      return '<div style="margin-bottom:5px">' + (!r.d ? '<span class="sct-x">' + esc(r.loi) + '</span>' : esc(tenD(r.d.nvl)) + ' ' + so(r.d.sl) + ' ' + esc(hdv(r.d.dv)) + (r.r.loi ? ' <span class="sct-x">' + esc(r.moi ? 'chưa có trong kho, bấm Thêm rồi điền giá' : r.r.loi + ', bấm Thêm rồi điền') + '</span>' : ' = ' + tien(r.r.t))) + (kh ? '<div class="sct-f" style="margin-top:4px;font-weight:500;color:var(--muc2)">' + (r.d ? 'Hay là' : 'Có trong kho') + ' ' + kh + '</div>' : '') + '</div>'; }).join('');
    on('[data-kh]', function(b){ var i = +b.getAttribute('data-kh'), p = go.split(/,\s+|;|\n/).filter(function(x){ return x.trim(); }), t = tenD(b.getAttribute('data-t')).replace(/,\s+/g, ' '); p[i] = a[i].d ? t + ' ' + so(a[i].d.sl) + ' ' + hdv(a[i].d.dv) : t + ' '; go = p.join(', '); $('#sctGo').value = go; veTinh(); $('#sctGo').focus(); });
  }
  function vePan(){
    var el = $('#sctP'); if (!pan || !E) { el.innerHTML = ''; return; }
    var x = M[kd(pan)], d = E.ds.filter(function(y){ return kd(y.nvl) === kd(pan) && !y.me; })[0] || { dv:'g' }, a = qd(d.dv), kl = /^(g|ml)$/.test(a[0]), hoiQ = !!(x && x.gia > 0 && !x.tay && !(x.quy > 0) && !NHO[ndv(x.dv)] && a[0] !== ndv(x.dv));
    el.innerHTML = '<div class="sct-p"><b>' + esc(tenD(pan)) + '</b>' + (hoiQ ? '<div class="sub">Mua ' + tien(x.gia) + ' 1 ' + esc(hdv(x.dv) || 'đơn vị') + ' (' + esc(String(x.tu).replace(/^\d{4}-(\d\d)-(\d\d)/, '$2/$1')) + '). Nhập một lần là app nhớ.</div><div class="sct-f" style="margin-top:8px">1 ' + esc(hdv(x.dv) || 'đơn vị') + ' được <input class="sct-i sct-n" id="sctPg" inputmode="decimal"> ' + esc(hdv(a[0]))
      : '<div class="sub">' + (x && x.tay ? 'Đang dùng giá anh nhập, giá hóa đơn mới sẽ không đè lên.' : 'Giá anh nhập ở đây được ưu tiên hơn giá hóa đơn.') + '</div><div class="sct-f" style="margin-top:8px">Giá <input class="sct-i sct-n" style="width:110px" id="sctPg" inputmode="numeric" value="' + (x && x.tay ? tien(x.tay.gia).slice(0, -1) : '') + '">đ cho <input class="sct-i sct-n" id="sctPc" inputmode="decimal" value="' + (x && x.tay ? so(x.tay.cho) : 1) + '"> <span id="sctPv">' + esc(x && x.tay ? hdv(x.tay.dv) : a[0] === 'g' ? 'kg' : a[0] === 'ml' ? 'lít' : hdv(d.dv)) + '</span>') +
      ' <button class="sct-b" id="sctPl">Lưu giá</button><button class="sct-b o" id="sctPd">Đóng</button>' + (x && x.tay ? '<button class="sct-l" id="sctPb">Bỏ giá này, lấy theo hóa đơn</button>' : '') + '</div></div>';
    var dvP = x && x.tay ? x.tay.dv : a[0] === 'g' ? 'kg' : a[0] === 'ml' ? 'lít' : d.dv;
    var gui = function(p){ var ten = pan, b = $('#sctPl'); b.disabled = true; o.api('chu_ct_gia', Object.assign({ t:ten }, p)).then(function(){ var k = kd(ten), y = M[k]; if (!y) { y = M[k] = { k:k, t:ten, dv:p.dv, quy:'', dvg:'', hao:0, gia:'', tu:'' }; D.nvl.push(y); } if (p.bo) delete y.tay; else if (p.quy) { y.quy = p.quy; y.dvg = p.dv; } else y.tay = { gia:p.gia, cho:p.cho, dv:p.dv }; pan = null; o.toast('Đã lưu giá ' + tenD(ten) + ' ✓'); veCt(); }).catch(function(e){ b.disabled = false; o.toast('Chưa lưu được: ' + e.message); }); };
    $('#sctPd').onclick = function(){ pan = null; vePan(); }; if ($('#sctPb')) $('#sctPb').onclick = function(){ gui({ bo:1 }); };
    $('#sctPl').onclick = function(){ if (hoiQ) { var v = num($('#sctPg').value); if (!(v > 0)) { o.toast('Điền số ' + hdv(a[0])); return; } gui({ quy:v, dv:a[0] }); return; } var g = numT($('#sctPg').value), c = num($('#sctPc').value); if (!(g > 0) || !(c > 0)) { o.toast('Điền đủ giá và số lượng'); return; } gui({ gia:g, cho:c, dv:dvP }); };
  }
  function veCt(){
    var el = $('#sctCt'); if (!E) { el.innerHTML = '<div class="empty">Gõ tên món, hoặc bấm một món bên trái.</div>'; return; }
    var c = C[cur], me = c.loai === 'me', dvn = me ? 'mẻ' : 'phần';
    el.innerHTML = '<div class="sct-h"><div><h2>' + esc(tenD(c.ten)) + '</h2>' + (sua ? '<label class="sub">Nấu khoảng <input class="sct-i sct-n" style="width:62px;padding:3px 8px" id="sctPh" inputmode="numeric" value="' + so(E.phut) + '"> phút</label>' : E.phut ? '<div class="sub">Nấu khoảng ' + so(E.phut) + ' phút</div>' : '') + '<div class="sub" id="sctNg">' + (c.moi ? 'Công thức mới, chưa lưu' : c.luc ? 'Cập nhật ' + gioV(c.luc) : 'Chưa sửa lần nào trên app') + '</div></div><div class="sct-f"><div class="chips">' + (me ? [1, 2, 3] : [1, 5, 10]).map(function(x){ return '<button class="chip' + (x === n ? ' on' : '') + '" data-n="' + x + '">' + x + ' ' + dvn + '</button>'; }).join('') + '</div><input class="sct-i sct-n" style="width:70px;padding:4px 8px" id="sctN" inputmode="numeric" placeholder="khác" aria-label="Số ' + dvn + ' khác"></div></div><div class="sct-f" style="margin-bottom:12px">' + (sua ? '<button class="chip" id="sctUn" title="Ctrl Z hoặc ⌘ Z">⟲ Quay lại</button><button class="chip" id="sctRe">⟳ Làm lại</button>' : '<button class="sct-b" id="sctSua">✏️ Sửa công thức</button>') + '<button class="chip" id="sctBcM">🕘 Bản mặc định, bản cũ</button></div><div id="sctBc"></div>' +
      '<div class="kpis" id="sctK"></div>' + (sua && !me ? '<div class="sct-c sct-f">Giá bán 1 phần <input class="sct-i sct-n" style="width:120px" id="sctGi" inputmode="numeric" value="' + (E.gia > 0 ? tien(E.gia).slice(0, -1) : '') + '">đ <span class="sub">Để trống thì lấy theo menu hoặc Sapo. Chỉ để tính ở đây, không đổi giá trên menu.</span></div>' : '') +
      '<div class="sct-c"><h3>Nguyên liệu cho ' + so(n) + ' ' + dvn + '</h3>' + (sua ? '<div class="sct-f" style="flex-wrap:nowrap"><input class="sct-i sct-w" id="sctGo" placeholder="Gõ: hạt nêm 20g, gas 3000đ" autocomplete="off"><button class="sct-b" id="sctAd">＋ Thêm</button></div><div class="sct-t" id="sctTi"></div>' : '') + '<div id="sctP"></div>' + (sua && vua ? '<div class="sct-p sct-f" style="justify-content:space-between"><span>Vừa bỏ <b>' + esc(tenD(vua.d.nvl)) + ' ' + so(vua.d.sl * n) + ' ' + esc(hdv(vua.d.dv)) + '</b></span><button class="sct-b" id="sctVu">Lấy lại</button></div>' : '') +
      (E.ds.length ? '<div class="sct-o"><table><tr><th>Nguyên liệu</th><th>Lượng</th><th class="sct-a">Giá đang tính</th><th class="sct-r">Thành tiền</th><th></th></tr>' + E.ds.map(function(d, i){ var g = gia(d, []), r = tienD(d, []), l = /^(g|ml)$/.test(g.dv) ? [1000, g.dv === 'g' ? 'kg' : 'lít'] : [1, hdv(g.dv)];
        return '<tr><td><b>' + esc(tenD(d.nvl)) + '</b>' + (d.dl ? '<small>tính chung với tủ bếp</small>' : d.me ? '<small>đồ nấu sẵn</small>' : '') + (r.loi && !d.me ? '<small><button class="sct-g sct-x" data-gi="' + i + '">' + esc(r.loi) + ', bấm để điền</button></small>' : r.loi ? '<small class="sct-x">' + esc(r.loi) + '</small>' : '') + '</td><td style="white-space:nowrap">' + (sua ? '<input class="sct-i sct-n" inputmode="decimal" data-sl="' + i + '" aria-label="Lượng ' + esc(d.nvl) + '" value="' + so(d.sl * n) + '">' : '<b>' + so(d.sl * n) + '</b>') + ' ' + esc(hdv(d.dv)) + '</td><td class="sct-a">' + (g.loi || g.tien ? '–' : (d.me || !g.g ? (g.g ? tien(g.g * l[0]) + '/' + esc(l[1]) : '0đ') : '<button class="sct-g" data-gi="' + i + '">' + tien(g.g * l[0]) + '/' + esc(l[1]) + '</button>') + '<small>' + esc(String(g.tu || '').replace(/^\d{4}-(\d\d)-(\d\d)/, '$2/$1')) + (g.hao > 0 ? ', đã tính hao ' + so(Math.round(g.hao * 100)) + '%' : '') + '</small>') + '</td><td class="sct-r" id="sctT' + i + '"></td><td>' + (sua ? '<button class="sct-g" style="text-decoration:none;padding:4px 8px" aria-label="Bỏ ' + esc(d.nvl) + '" data-xo="' + i + '">✕</button>' : '') + '</td></tr>'; }).join('') +
        '<tr><td colspan="2"><b>Tổng tiền nguyên liệu</b></td><td class="sct-a"></td><td class="sct-r" id="sctTg"></td><td></td></tr></table></div>' : '<p class="sub">Chưa có nguyên liệu nào. ' + (sua ? 'Gõ vào ô trên để thêm.' : 'Bấm Sửa công thức để thêm.') + '</p>') +
      (me && sua ? '<div class="sct-f" style="margin-top:10px"><b>1 mẻ nấu ra được</b> <input class="sct-i sct-n" id="sctRa" inputmode="decimal" value="' + so(E.ra) + '"> <select class="sct-i" id="sctRv">' + ['g', 'ml', 'phần', 'cái'].map(function(x){ return '<option' + (x === E.raDv ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select><span class="sub">Để trống thì app tạm cộng nguyên liệu. Cân thật rồi điền vào sẽ đúng hơn.</span></div>' : '') + '</div>' +
      '<div class="sct-c"><div class="sct-f" style="justify-content:space-between"><h3>Cách nấu</h3>' + '</div>' + (!sua ? (E.buoc.length ? '<ol>' + E.buoc.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '<p class="sub">Chưa ghi cách nấu. Bấm Sửa công thức để ghi.</p>') + (E.meo ? '<p style="margin:10px 0 0;white-space:pre-line"><b>Mẹo:</b> ' + esc(E.meo) + '</p>' : '') : '<div class="sub">Mỗi dòng là một bước.</div><textarea class="sct-i" id="sctBu" rows="' + Math.min(18, E.buoc.length * 2 + 3) + '"></textarea><div class="sub" style="margin-top:8px">Mẹo, lưu ý</div><textarea class="sct-i" style="min-height:64px" id="sctMe"></textarea>') + '</div>' +
      (!sua || c.moi ? '' : '<button class="sct-l sct-x" id="sctXo">Bỏ món này khỏi sổ công thức</button>') + '<div id="sctL"></div>';
    veKpi(); vePan(); veU(); veBc();
    if (sua) { $('#sctGo').value = go; veTinh(); $('#sctUn').onclick = function(){ lui(); }; $('#sctRe').onclick = function(){ lui(1); }; } else $('#sctSua').onclick = function(){ sua = true; veCt(); }; $('#sctBcM').onclick = function(){ if (bc) { bc = null; veBc(); } else taiBc(); };
    if ($('#sctVu')) $('#sctVu').onclick = function(){ var v = vua; vua = null; E.ds.splice(Math.min(v.i, E.ds.length), 0, v.d); veCt(); };
    on('[data-n]', function(b){ n = +b.getAttribute('data-n'); veCt(); }); $('#sctN').onchange = function(){ var v = num(this.value); if (v > 0) { n = v; veCt(); } };
    on('[data-sl]', function(b){ E.ds[+b.getAttribute('data-sl')].sl = num(b.value) / n; veKpi(); }, 'oninput');
    on('[data-xo]', function(b){ var d = E.ds[+b.getAttribute('data-xo')]; if (d.dl && !confirm('Bỏ ' + tenD(d.nvl) + ' thì phần kiểm tủ bếp cũng không trừ món này nữa. Bỏ?')) return; var i = +b.getAttribute('data-xo'); vua = { d:d, i:i }; E.ds.splice(i, 1); veCt(); });
    on('[data-gi]', function(b){ pan = E.ds[+b.getAttribute('data-gi')].nvl; vePan(); $('#sctPg').focus(); });
    if (sua) { $('#sctGo').oninput = function(){ go = this.value; veTinh(); }; $('#sctGo').onkeydown = function(e){ if (e.key === 'Enter' && !e.isComposing) them(); }; $('#sctAd').onclick = them;
    $('#sctPh').oninput = function(){ E.phut = num(this.value) || ''; veLuu(); }; }
    if ($('#sctGi')) $('#sctGi').oninput = function(){ E.gia = numT(this.value) || ''; veKpi(); };
    if ($('#sctRa')) { $('#sctRa').oninput = function(){ E.ra = num(this.value) || ''; veKpi(); }; $('#sctRv').onchange = function(){ E.raDv = this.value; veKpi(); }; }
    if ($('#sctBu')) { $('#sctBu').value = E.buoc.join('\n'); $('#sctMe').value = E.meo; $('#sctBu').oninput = function(){ E.buoc = this.value.split('\n').map(function(x){ return x.replace(/^\s*\d+[.)]\s*/, '').trim(); }).filter(Boolean); veLuu(); }; $('#sctMe').oninput = function(){ E.meo = this.value.trim(); veLuu(); }; }
    if ($('#sctXo')) $('#sctXo').onclick = function(){ if (ban()) { o.toast('Lưu hoặc hủy chỗ đang sửa trước nhé'); return; } if (hoiBo([cur])) anMon([cur], 1); };
  }
  function luuCt(){
    if (luu) return; var c = C[cur], sai = E.ds.filter(function(d){ return !(d.sl > 0); })[0]; if (sai) { o.toast(tenD(sai.nvl) + ' chưa có số lượng'); return; }
    var dl = E.ds.filter(function(d){ return d.dl; }), p = { ten:c.ten, loai:c.loai, ds:E.ds.filter(function(d){ return !d.dl; }), buoc:E.buoc, meo:E.meo, phut:E.phut, gia:E.gia, ra:E.ra, raDv:E.raDv };
    if (c.moi) p.moi = 1; p.dl = dl.filter(function(d){ return !c.dl.some(function(x){ return x.nvl === d.nvl && x.sl === d.sl; }); }); p.dlBo = c.dl.filter(function(x){ return !dl.some(function(d){ return d.nvl === x.nvl; }); }).map(function(x){ return x.nvl; });
    var k = cur, chup = JSON.stringify(E), b = $('#sctLuu'); luu = true; b.disabled = true; b.textContent = 'Đang lưu…';
    o.api('chu_ct_luu', p).then(function(j){ luu = false; var e = JSON.parse(chup); c.luc = j.luc || ''; c.dl = e.ds.filter(function(d){ return d.dl; }).map(function(d){ return { nvl:d.nvl, sl:d.sl, dv:d.dv }; }); c.ct = { ds:p.ds, buoc:e.buoc, meo:e.meo, phut:e.phut, gia:e.gia, ra:e.ra, raDv:e.raDv }; delete c.moi; o.toast('Đã lưu ' + tenD(c.ten) + ' ✓ Công thức cũ vẫn còn trong Bản cũ.'); if (cur === k) { goc = chup; bc = null; if (!ban()) { sua = false; U = []; R = []; moc0 = goc; vua = null; pan = null; go = ''; } veDs(); veCt(); } })
      .catch(function(e){ luu = false; o.toast('Chưa lưu được: ' + e.message); if (b.isConnected) { b.disabled = false; b.textContent = 'Lưu công thức'; } });
  }
  return { mo:mo };
};
})();
