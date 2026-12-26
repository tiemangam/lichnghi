/* TỦ CHÂN GÀ (25/12/2026) – dùng chung Sổ Quán, app quản lý, Điều hành.
   Bếp nhập theo ký → vào tủ bếp + kho. Phục vụ lấy lên = chuyển tủ, kho không đổi. Bán trong ngày trừ tủ phục vụ 1 lần. */
(function(){
'use strict';
var css = '.cg .cgn{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:7px 8px 7px 14px;background:var(--the);border-radius:18px;box-shadow:var(--bong)}.cg .cgn>b{flex:none;font:700 15px var(--B);color:var(--xanh)}.cg .cgn>button{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--xanh);color:var(--kem);display:grid;place-items:center;padding:0}.cg .cgn>button:disabled{opacity:.25}.cg .cgn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.cg .cgn label{position:relative;flex:1;min-width:0;height:44px;margin:0;border-radius:99px;box-shadow:inset 0 0 0 2px var(--xanh);display:grid;place-items:center;font:700 16px var(--B);color:var(--xanh);white-space:nowrap;overflow:hidden}.cg .cgn.cu label{background:#F6C33B}.cg .cgn input{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;padding:0;cursor:pointer;font-size:16px}.cg .cgn-n{margin:-3px 4px 10px;font:600 14px/1.35 var(--B);color:var(--xanh)}.cg .cgn-n:empty{display:none}'+
'.cg{--nen:#F5ECD7;--the:#FFFCF5;--xanh:#445803;--xanhn:#EBEED8;--kem:#F8E8C4;--do:#B11002;--don:#FBE7E2;--muc:#2C2418;--muc2:#6E604A;--vangn:#FBEFD2;--vien:#E7D9B9;--H:"Baloo 2","Be Vietnam Pro",system-ui,sans-serif;--B:"Be Vietnam Pro",system-ui,sans-serif;--bong:0 2px 12px rgba(44,36,24,.08);color:var(--muc);font:400 15px/1.45 var(--B);text-align:left}'+
'.cg *{box-sizing:border-box}.cg button,.cg input{font:inherit;color:inherit;margin:0}.cg button{cursor:pointer;touch-action:manipulation}.cg h2,.cg h3{font-family:var(--H);margin:0;line-height:1.2;color:var(--xanh)}.cg p{margin:0}'+
'.cg .tit{margin:18px 2px 8px}.cg .tit h3{font-size:17px}.cg .luoi{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:760px}.cg .o{background:var(--the);border:2.5px solid transparent;border-radius:18px;box-shadow:var(--bong);padding:8px 11px 12px;text-align:left;display:flex;flex-direction:column}.cg .o svg{width:92px;margin:0 auto 2px}.cg .o h3{font-size:16px;color:var(--muc)}.cg .o .cu{font-size:12.5px;color:var(--muc2);margin:2px 0 0}.cg .o .cu b{color:var(--do)}.cg .o.het svg{filter:grayscale(1);opacity:.4}'+
'.cg .o dl{margin:7px 0 0;width:100%}.cg .o dl div{display:flex;justify-content:space-between;align-items:baseline;gap:4px;padding:5px 0;border-top:1px dashed var(--vien)}.cg .o dt{font-size:12.5px;color:var(--muc2)}.cg .o dd{margin:0;text-align:right;font:800 18px/1.1 var(--H);white-space:nowrap}.cg .o dd small{display:block;text-transform:none;letter-spacing:0;font:500 12px/1.3 var(--B);color:var(--muc2)}.cg .o .tg dt{font-weight:700;color:var(--muc)}.cg .o .tb dd{color:var(--do)}.cg .o .tp dd{color:var(--xanh)}'+
'.cg .btn{display:block;width:100%;border:0;border-radius:14px;padding:15px 12px;font-weight:700;font-size:16px;background:var(--xanh);color:#fff}.cg .btn.o2{background:var(--the);color:var(--xanh);border:1.5px solid var(--xanh)}.cg .btn[disabled]{opacity:.45;cursor:default}.cg .btn+.btn{margin-top:8px}.cg .card{background:var(--the);border-radius:16px;box-shadow:var(--bong);padding:12px 14px}'+
'.cg .nhap{display:flex;align-items:center;gap:10px;margin:4px 0}.cg .nhap input{flex:1;min-width:0;width:100%;border:1.5px solid var(--vien);border-radius:14px;background:#fff;text-align:center;font:800 32px/1.2 var(--H);color:var(--xanh);padding:6px}.cg .tron{width:52px;height:52px;flex:none;border:0;border-radius:50%;background:var(--xanhn);color:var(--xanh);font:800 26px/1 system-ui;padding:0}.cg .ra{font:800 27px/1.2 var(--H);color:var(--xanh);text-align:center;margin:6px 0 12px;min-height:33px}.cg .nho{font-size:13px;color:var(--muc2);text-align:center;margin:4px 0 12px}.cg .hoac{text-align:center;color:var(--muc2);font-size:13.5px;margin:10px 0 4px}'+
'.cg .tl{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px}.cg .tl b{font:800 19px/1.2 var(--H)}.cg .tl small{font-size:13.5px;color:var(--muc2)}.cg .tuis{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.cg .tuis button{border:2px solid var(--vien);background:#fff;border-radius:14px;min-height:56px;padding:0;font:800 25px/1 var(--H);color:var(--xanh)}.cg .tuis .on{background:var(--xanh);border-color:var(--xanh);color:#fff}.cg .tl.le{align-items:center;margin:16px 0 0}.cg .tl.le input{width:120px;border:1.5px solid var(--vien);border-radius:14px;background:#fff;text-align:center;font:800 27px/1.2 var(--H);color:var(--xanh);padding:6px}'+
'.cg-dim{position:fixed;inset:0;background:rgba(44,36,24,.5);display:flex;align-items:flex-end;justify-content:center;z-index:45}.cg .sheet{background:var(--nen);width:100%;max-width:560px;max-height:93vh;overflow:auto;border-radius:24px 24px 0 0;padding:14px 14px 22px}.cg .sh{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.cg .sh h2{font-size:20px}.cg .sh button{border:0;background:var(--the);border-radius:12px;padding:9px 14px;font-weight:600;flex:none}'+
'.cg .nhan{background:#fff;border:2px dashed var(--muc2);border-radius:14px;padding:14px;text-align:center;margin:12px 0}.cg .nhan b{display:block;font:800 27px/1.2 var(--H)}.cg .nhac{background:var(--don);color:var(--do);border-radius:12px;padding:10px 12px;font-weight:600;font-size:14px;margin-bottom:8px}'+
'.cg .tab{display:flex;background:var(--the);border-radius:99px;padding:4px;margin-bottom:12px;box-shadow:var(--bong);max-width:560px}.cg .tab button{flex:1;border:0;background:none;border-radius:99px;padding:11px 6px;font-weight:700;color:var(--muc2)}.cg .tab .on{background:var(--xanh);color:#fff}.cg .tab u{text-decoration:none;background:var(--do);color:#fff;border-radius:99px;padding:1px 8px;font-size:12.5px;margin-left:5px}'+
'.cg .nd{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--the);border:2.5px solid transparent;border-radius:16px;padding:8px 12px;margin-bottom:8px}.cg .nd svg{width:66px;flex:none}.cg .nd span{flex:1;font-size:13.5px;color:var(--muc2)}.cg .nd span b{display:block;font:800 19px/1.2 var(--H);color:var(--muc)}.cg .nd em{font-style:normal;font-weight:700;color:var(--do);display:block}.cg .nd strong{font:800 19px/1.15 var(--H);text-align:right;white-space:nowrap}.cg .nd strong small{display:block;font:500 12.5px var(--B);color:var(--muc2)}.cg .nd.on{border-color:var(--do);background:#fff}'+
'.cg .bang{background:var(--the);border-radius:16px;box-shadow:var(--bong);overflow:hidden;max-width:760px}.cg .bang table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0}.cg .bang th{font:700 12px/1.25 var(--B);background:var(--xanh);color:var(--kem);padding:8px 3px;vertical-align:middle;text-align:center;text-transform:none;letter-spacing:0;border:0;white-space:normal}.cg .bang th:first-child{width:23%;text-align:left;padding-left:10px}'+
'.cg .bang td{border:0;border-top:1px solid var(--vien);border-left:1px solid var(--vien);padding:0;text-align:center;height:50px;font-size:12px;vertical-align:middle;color:var(--muc)}.cg .bang td:first-child{border-left:0;text-align:left;padding:7px 4px 7px 10px;line-height:1.3}.cg .bang td:first-child b{font:800 15px/1.2 var(--H);display:block}.cg .bang td button{border:0;background:none;width:100%;min-height:50px;padding:7px 0}.cg .bang .so{font:800 15.5px/1.15 var(--H);display:block;white-space:nowrap}.cg .bang small{font-size:11px;color:var(--muc2);display:block;white-space:nowrap}.cg .v{color:var(--xanh)}.cg .x{color:var(--do)}.cg .bang .bt{display:block;margin:3px auto 0;width:17px;height:17px}'+
'.cg .bang .con.b td{background:var(--don)}.cg .bang .con.b .so,.cg .bang .con.b b{color:var(--do)}.cg .bang .con.p td{background:var(--xanhn)}.cg .bang .con.p .so,.cg .bang .con.p b{color:var(--xanh)}.cg .bang .kk td{background:var(--vangn)}.cg .bt2{width:17px;height:17px;vertical-align:-4px}'+
'.cg .ly{width:100%;border:1.5px solid var(--vien);border-radius:12px;padding:12px;background:#fff;margin:8px 0 10px}.cg .doi{font:800 22px/1.3 var(--H);margin:4px 0}.cg .doi s{color:var(--muc2);font-weight:600}.cg .hai{display:flex;gap:8px;margin-top:10px}.cg .hai .btn{margin:0}'+
'.cg .dm{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px dashed var(--vien)}.cg .dm>div{flex:1;min-width:0}.cg .dm b{display:block;font:800 17px/1.2 var(--H)}.cg .dm.b b{color:var(--do)}.cg .dm.p b{color:var(--xanh)}.cg .dm small{color:var(--muc2);font-size:13px}.cg .dm input{width:92px;flex:none;border:1.5px solid var(--vien);border-radius:12px;background:#fff;text-align:center;font:800 21px var(--H);padding:8px 4px}.cg .dm input[type=date]{width:150px;font:700 15px var(--B)}.cg .dm i{font-style:normal;font-weight:700;font-size:13px;display:block}'+
'.cg .xem{text-align:center}.cg .xem .to{font:800 32px/1.2 var(--H);margin:2px 0}.cg .xem .to small{font:600 17px var(--B);color:var(--muc2)}.cg .ls2{border-top:1px dashed var(--vien);margin-top:12px;padding-top:10px}.cg .ls2 b{font:800 18px var(--H)}@media(max-width:340px){.cg .o svg{width:76px}}';
var st = document.createElement('style'); st.textContent = css.replace(/background:#fff(?![0-9a-f])/gi, 'background:var(--tr,#fff)').replace(/([;{])color:#fff(?![0-9a-f])/gi, '$1color:var(--tr,#fff)'); document.head.appendChild(st);

var LOAI = [
  { id:'cs', ten:'Chân gà muối sả ớt', ngan:'Chân sả ớt', nhan:'CHÂN SẢ ỚT', nuoc:'#F0DC8C', rut:0, thai:0 },
  { id:'rt', ten:'Rút xương sốt Thái', ngan:'Rút Thái', nhan:'RÚT SỐT THÁI', nuoc:'#EE8A4B', rut:1, thai:1 },
  { id:'rs', ten:'Rút xương sả ớt', ngan:'Rút sả ớt', nhan:'RÚT SẢ ỚT', nuoc:'#F0DC8C', rut:1, thai:0 },
  { id:'ct', ten:'Chân gà sốt Thái', ngan:'Chân Thái', nhan:'CHÂN SỐT THÁI', nuoc:'#EE8A4B', rut:0, thai:1 }];
var TUI = 4;   // 1 túi đóng sẵn = 4 phần, gram tính từ tỉ lệ trong Sheet
function r2(n){ return Math.round(n*1000)/1000; }   // tính tới gram, hiện tới 10 gram
function so(n){ return String(Math.round(n*100)/100).replace('.', ',').replace('-', '−'); }
function so3(n){ return String(r2(n)).replace('.', ','); }
function esc(t){ return String(t == null ? '' : t).replace(/[&<>"']/g, function(c){ return '&#'+c.charCodeAt(0)+';'; }); }
function dm(d){ return d.slice(8,10)+'/'+d.slice(5,7); }
function lui(d, n){ return new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10); }
var THU = ['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'], LUI = 30;   // nhập bù tối đa 30 ngày
function hn(){ return new Date(Date.now()+7*3600e3).toISOString().slice(0,10); }
function ma(){ return 'T'+hn().replace(/-/g,'')+Math.random().toString(36).slice(2,8).toUpperCase(); }
function L(id){ return LOAI.filter(function(l){ return l.id === id; })[0]; }
function chan(x, y, g, rut){
  var d = rut ? 'M0 5C1-3 1-6 0-9M0 5C-4 9-9 10-12 15M0 5C0 11 1 14 0 19M0 5C4 9 9 10 12 15' : 'M0 4V-21M0 4C-4 8-9 9-12 15M0 4V19M0 4C4 8 9 9 12 15';
  return '<g transform="translate('+x+' '+y+') rotate('+g+')" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'" stroke="#7A5427" stroke-width="'+(rut?10.5:9)+'"/><path d="'+d+'" stroke="#FFF1CF" stroke-width="'+(rut?7.5:6)+'"/>'+(rut ? '' : '<circle cx="-2.6" cy="-23" r="4" fill="#fff" stroke="#7A5427" stroke-width="1.5"/><circle cx="2.6" cy="-23" r="4" fill="#fff" stroke="#7A5427" stroke-width="1.5"/>')+'</g>';
}
function ot(x, y, g){ return '<g transform="translate('+x+' '+y+') rotate('+g+')"><path d="M-8 0C-4-5 5-4 9 2C3 4-5 4-8 0Z" fill="#C4200F"/><path d="M-8 0l-4-2" stroke="#445803" stroke-width="2.4" stroke-linecap="round"/></g>'; }
function sa(x, y){ return '<circle cx="'+x+'" cy="'+y+'" r="4.6" fill="#F7F4D0" stroke="#7E9A2B" stroke-width="1.6"/><circle cx="'+x+'" cy="'+y+'" r="1.8" fill="none" stroke="#7E9A2B"/>'; }
function chanh(x, y){ return '<circle cx="'+x+'" cy="'+y+'" r="7.5" fill="#EAF2B4" stroke="#6E9420" stroke-width="2.4"/><path d="M'+(x-5)+' '+y+'h10M'+x+' '+(y-5)+'v10" stroke="#6E9420" stroke-width="1.2"/>'; }
function hinh(l, ngay){
  return '<svg viewBox="0 0 120 124" aria-hidden="true"><path d="M50 27C44 18 40 11 45 7C51 10 54 5 60 8C66 5 69 10 75 7C80 11 76 18 70 27Z" fill="#fff" stroke="#8E8267" stroke-width="2" stroke-linejoin="round"/><path d="M50 30C36 36 14 48 13 78C12 105 24 117 60 117C96 117 108 105 107 78C106 48 84 36 70 30Z" fill="#fff" stroke="#8E8267" stroke-width="2.4"/>'+
    '<path d="M18 62C32 56 44 66 60 61C76 56 90 66 102 61C105 68 105 74 104 80C103 103 92 113 60 113C28 113 17 103 16 80C16 73 16 68 18 62Z" fill="'+l.nuoc+'"/>'+chan(38,80,-16,l.rut)+chan(80,79,18,l.rut)+chan(59,85,3,l.rut)+
    (l.thai ? chanh(32,104)+chanh(91,102)+ot(62,109,-8) : sa(29,103)+sa(94,101)+sa(75,108)+ot(48,109,14))+'<path d="M27 58C31 50 37 45 43 42" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M48 28.5h24" stroke="#B11002" stroke-width="5" stroke-linecap="round"/>'+
    (ngay ? '<path d="M71 29l8 5" stroke="#B11002" stroke-width="2"/><g transform="rotate(7 94 38)"><rect x="75" y="27" width="42" height="21" rx="5" fill="#FBEFD2" stroke="#B11002" stroke-width="1.8"/><text x="96" y="41.8" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="12.5" fill="#B11002">'+dm(ngay)+'</text></g>' : '')+'</svg>';
}
var BUT = '<svg class="bt" viewBox="0 0 20 20" role="img" aria-label="Đã chỉnh sửa"><circle cx="10" cy="10" r="10" fill="#C9932E"/><path d="M6 14l.7-2.9 5.6-5.6 2.2 2.2-5.6 5.6z" fill="#fff"/></svg>',
  CHO = '<svg class="bt" viewBox="0 0 20 20" role="img" aria-label="Chờ duyệt"><circle cx="10" cy="10" r="10" fill="#6E604A"/><path d="M10 5v5.4l3.4 2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';

function tao(o){   // o = { api, toast, chu, xong(j), gm }   gm = giao diện mới (khogam.css), chỉ Sổ Quán
  var P = o.chu ? 'chu_cg' : 'nv_cg', J = null, box = null, dim = null, tab = 'tu', tai0 = 0, T = null, cu = [];   // T = tấm đang mở
  var DS = o.gm ? ['cs','rs','ct','rt'].map(L) : LOAI;   // giao diện mới: hàng trên sả ớt (xanh), hàng dưới Thái (vàng)
  function hs(l){ return J.hs[l]; }
  function phS(l, kg){ return so(Math.round(kg*hs(l)*10)/10); }
  function ph(l, kg){ return so(Math.round(kg*hs(l)*10)/10)+' phần'; }
  function tui(l){ return r2(TUI/hs(l)); }
  function gr(kg){ return Math.round(kg*1000)+' g'; }
  // tách số ký ra túi đóng sẵn + gram lẻ, lần nhập cũ cũng đọc được
  function tach(l, kg){ var g = Math.round(Math.abs(kg)*1000), t = Math.round(tui(l)*1000), n = Math.floor((g+2)/t), e = g-n*t; return [n, e < 3 ? 0 : e]; }
  function goi(l, kg){ var a = tach(l, kg); return tenTui(a[0], a[1]/1000); }
  function docLe(){ var v = String(T.le || '').trim().replace(',', '.'); if (v === '') return 0; v = +v; return v > 0 && v < 1 ? r2(v) : v === 0 ? 0 : v >= 10 && v <= 20000 ? r2(v/1000) : NaN; }   // gõ 200 (gram) hay 0,2 (ký)
  function nn(){ return T.nn || J.homNay; }   // ngày nhập đang chọn
  function tenNgay(d){ return (d === J.homNay ? 'Hôm nay' : d === lui(J.homNay, -1) ? 'Hôm qua' : THU[new Date(d).getUTCDay()])+', '+dm(d); }
  function oNgay(){ var m = function(n, t, p){ return '<button type="button" data-nn="'+n+'" aria-label="'+t+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg></button>'; };
    return '<div class="cgn"><b>Ngày</b>'+m(-1, 'Lùi một ngày', 'M15 5l-7 7 7 7')+'<label><span></span><input type="date" data-o="nn" min="'+lui(J.homNay, -LUI)+'" max="'+J.homNay+'" aria-label="Chọn ngày nhập"></label>'+m(1, 'Tới một ngày', 'M9 5l7 7-7 7')+'</div><p class="cgn-n"></p>'; }
  function datNgay(d){ var a = lui(J.homNay, -LUI); d = !d || d > J.homNay ? J.homNay : d < a ? a : d; T.nn = d === J.homNay ? '' : d; veNgay(); }
  // chỉ đổi chữ tại chỗ, không vẽ lại tấm: vẽ lại thì bảng lịch của điện thoại bị đóng
  function veNgay(){ var h = q('.cgn'); if (!h) return; var d = nn(), co = J.tu[T.l].lo[d]; h.className = 'cgn'+(T.nn ? ' cu' : ''); h.querySelector('span').textContent = tenNgay(d); var i = h.querySelector('input'); if (i.value !== d) i.value = d;
    h.querySelector('[data-nn="1"]').disabled = !T.nn; h.querySelector('[data-nn="-1"]').disabled = d <= lui(J.homNay, -LUI); q('.cgn-n').textContent = T.nn && co > 0 ? 'Ngày '+dm(d)+' đang có '+ph(T.l, co)+', nhập nữa là cộng thêm.' : ''; nut(); }
  function khi(x){ return x.bu ? 'Ngày '+dm(x.d)+', nhập bù lúc '+esc(x.g)+' ngày '+dm(x.bu) : ''; }
  function hai(l, kg){ return so(kg)+' kg · '+ph(l, kg); }
  function ngays(l){ var x = J.tu[l].lo; return Object.keys(x).filter(function(d){ return x[d] > 0; }).sort(); }
  function nhan(j){ if (J && j.homNay !== J.homNay) cu = []; J = j; if (o.cho) o.cho().forEach(function(c){ ap(c.x); }); if (o.xong) o.xong(j); }
  function mo(el, t){ box = el; el.classList.add('cg'); if (o.gm) el.classList.add('gm'); if (t) tab = t; ve(); tai(); }
  function tai(){ var n = ++tai0; o.api(P, {}).then(function(j){ if (n !== tai0) return; nhan(j); ve(); }).catch(function(e){ if (n !== tai0) return; if (!J && box) box.innerHTML = '<div class="card">Chưa tải được: '+esc(e.message)+'</div>'; else o.toast('Chưa cập nhật được số mới: '+e.message, 5000); }); }
  function ve(){
    if (!box || !box.isConnected) return; if (!J) { box.innerHTML = '<div class="card" style="text-align:center">Đang tải…</div>'; return; }
    var v = J.vai; if (tab === 'duyet' && v !== 'ql') tab = 'tu';
    box.innerHTML = '<div class="'+(o.gm ? 'g-tab' : 'tab')+'"><button data-tab="tu" class="'+(tab==='tu'?'on':'')+'">Trong tủ</button>'+(o.gm ? '<button data-tab="tem" class="'+(tab==='tem'?'on':'')+'">Tem dán</button>' : '')+'<button data-tab="so" class="'+(tab==='so'?'on':'')+'">Báo cáo</button>'+(v === 'ql' ? '<button data-tab="duyet" class="'+(tab==='duyet'?'on':'')+'">Duyệt'+(J.xin.length ? '<u>'+J.xin.length+'</u>' : '')+'</button>' : '')+'</div>'+(tab === 'tu' ? veTu() : tab === 'tem' ? veTem() : tab === 'so' ? veSo() : veDuyet());
    gan(box);
  }
  function vach(a, b, n){ a = Math.max(0, a); b = Math.max(0, b); var t = a+b, k = t ? Math.round(n*a/t) : 0, h = ''; for (var i = 0; i < n; i++) h += '<i class="'+(!t ? 'k' : i < k ? '' : 'p')+'"></i>'; return '<div class="vach">'+h+'</div>'; }
  function veTuG(){ return '<div class="g-luoiO">'+DS.map(function(l){ var t = J.tu[l.id], d = ngays(l.id)[0], c = function(n, v){ return '<span>'+n+'<strong>'+phS(l.id, v)+'</strong>'+so(v)+' kg</span>'; };
    return '<button class="g-oo tuO'+(l.thai ? ' v' : '')+'" data-mo="'+l.id+'"><span class="ten"><b>'+l.ngan+'</b></span><span class="than"><span class="lon">'+phS(l.id, t.bep+t.pv)+'<small>phần</small></span>'+vach(t.bep, t.pv, 16)+'<span class="hai2">'+c('Tủ bếp', t.bep)+c('Phục vụ', t.pv)+'</span><span class="cu2">'+(!t.can && J.vai === 'ql' ? 'Chưa cân lần đầu' : d ? 'Túi cũ nhất: '+dm(d) : 'Tủ bếp hết')+'</span></span></button>'; }).join('')+'</div>'; }
  function tong(){ if (!J) return null; var a = 0, b = 0; LOAI.forEach(function(l){ a += Math.round(J.tu[l.id].bep*hs(l.id)*10)/10; b += Math.round(J.tu[l.id].pv*hs(l.id)*10)/10; }); return { bep:a, pv:b }; }
  function tom(){ var t = tong(); return { tong:t ? so(Math.round((t.bep+t.pv)*10)/10) : '…', ds:DS.map(function(l){ return [l.ngan, J ? phS(l.id, J.tu[l.id].bep+J.tu[l.id].pv) : '…']; }) }; }
  function nap(cb){ var n = ++tai0; o.api(P, {}).then(function(j){ if (n !== tai0) return; nhan(j); ve(); if (cb) cb(); }).catch(function(){}); }
  /* Tem dán túi: mỗi ngày làm túi, mỗi loại một tem, nhìn vào chép lên túi. Nhập bù thì tem nằm ở ngày làm túi, dòng dưới ghi ngày bấm máy. */
  function veTem(){
    var by = {}, co = {}, tai1 = {}, truoc = cu.length ? cu.truoc : J.truoc, them = function(x){ if (x.k !== 'nhap' || !(x.kg > 0) || co[x.id]) return; co[x.id] = 1; var n = by[x.d] || (by[x.d] = {}); (n[x.l] = n[x.l] || []).push(x); };
    J.ngay.concat(cu).forEach(function(n){ tai1[n.d] = 1; n.so.forEach(them); }); (J.bu || []).forEach(them);
    var ds = Object.keys(by).sort().reverse();
    return (by[J.homNay] ? '' : '<p class="g-nhan">Hôm nay '+dm(J.homNay)+' chưa nhập túi nào.</p>')+ds.map(function(d){
      return '<div class="tit"><h3>Chân gà ngày '+dm(d)+'</h3></div>'+(tai1[d] || !truoc ? '' : '<p class="g-nhan">Chỉ có phần mới nhập hôm nay.</p>')+'<div class="g-tem">'+DS.filter(function(l){ return by[d][l.id]; }).map(function(l){ return tem(l, d, by[d][l.id]); }).join('')+'</div>'; }).join('')+
      (truoc ? '<button class="g-nut o" data-truoc="'+truoc+'">Xem ngày trước</button>' : '');
  }
  function hoa(t){ return String(t || '').replace(/(^|\s)(\S)/g, function(m, a, b){ return a+b.toUpperCase(); }); }
  function suaChu(l, e){ return esc(hoa(e.ai))+' sửa '+esc(luc(e.luc))+': '+(goi(l, e.tu) || '0')+' → '+(goi(l, e.den) || '0')+(e.ly ? ' ('+esc(e.ly)+')' : ''); }
  // bấm tem: một lần nhập thì mở sửa luôn, nhiều lần thì chọn lần nào
  function moTem(ids){ var ds = ids.split(' ').map(dong1).filter(Boolean); if (!ds.length) return; if (ds.length < 2) return quyen(ds[0]) ? sua(ds[0]) : xem(ds[0]); T = {};
    tam(L(ds[0].l).ten, '<p class="g-nhan">Ngày '+dm(ds[0].d)+' nhập '+ds.length+' lần. Bấm vào lần cần sửa.</p><div class="g-ds">'+ds.map(function(x){ return '<button class="g-d chon" data-tem="'+esc(x.id)+'"><span><b>'+esc(hoa(x.ai))+' nhập</b><small>'+esc(x.g)+' ngày '+dm(x.bu || x.d)+'</small></span><strong>'+phS(x.l, x.kg)+' phần<small>'+goi(x.l, x.kg)+'</small></strong></button>'; }).join('')+'</div>'); }
  function tem(l, d, ds){ var kg = 0, n = 0, le = []; ds.forEach(function(x){ var a = tach(l.id, x.kg); kg = r2(kg+x.kg); n += a[0]; if (a[1]) le.push(a[1]+'\u00a0g'); });
    var bam = ds[0].id, o1 = bam ? 'button' : 'div'; return '<'+o1+' class="tem"'+(bam ? ' data-tem="'+ds.map(function(x){ return esc(x.id); }).join(' ')+'"' : '')+'><b>'+l.ten+'</b><i>Ngày '+dm(d)+'</i><strong>'+phS(l.id, kg)+' <small>phần</small></strong><em>'+(n ? [n+' túi'] : []).concat(le).join(' + ')+'</em>'+ds.map(function(x){ return x.ai ? '<span>'+esc(hoa(x.ai))+' nhập<br>'+esc(x.g)+' ngày '+dm(x.bu || x.d)+(x.ls ? ', đã sửa' : '')+'</span>' : ''; }).join('')+(bam && quyen(ds[0]) ? '<u>Bấm để sửa</u>' : '')+'</'+o1+'>'; }
  function veSoG(){
    var ds = J.ngay.concat(cu), truoc = cu.length ? cu.truoc : J.truoc, V2 = { nhap:'nhập', lay:'lấy' };
    return ds.map(function(n, i){
      var hang = [], by = {}; n.so.forEach(function(x){ var k = x.g+x.ai+x.k+x.bu, h = by[k]; if (!h || h.o[x.l]) { h = by[k] = { x:x, o:{} }; hang.push(h); } h.o[x.l] = x; });
      var con = function(t, f, c){ return '<tr class="'+c+'"><td>'+t+'</td>'+DS.map(function(l){ var v = n.con[l.id][f]; return '<td>'+phS(l.id, v)+'<small>'+so(v)+' kg</small></td>'; }).join('')+'</tr>'; };
      return '<div class="tit"'+(i ? '' : ' style="margin-top:4px"')+'><h3>'+(n.d === J.homNay ? 'Chân gà hôm nay ' : 'Chân gà ngày ')+dm(n.d)+'</h3></div><div class="g-ds"><table><colgroup><col style="width:29%"><col><col><col><col></colgroup><tbody>'+
        hang.map(function(h){ return '<tr'+(h.x.k === 'kiem' ? ' class="kk"' : '')+'><td>'+esc(h.x.g)+'<small>'+(h.x.bu ? 'ngày '+dm(h.x.bu)+'<br>' : '')+esc(hoa(h.x.ai))+' '+(V2[h.x.k] || 'kiểm '+tuKiem(h.x))+'</small></td>'+'<td colspan="4" class="lan">'+DS.filter(function(l){ return h.o[l.id]; }).map(function(l){ var x = h.o[l.id], am = dau(x) !== 'v'; return '<button data-xem="'+esc(x.id)+'"'+(am ? ' class="do"' : '')+'><b>'+l.ngan+'</b><span>'+(x.kg ? (x.k === 'nhap' ? '' : am ? '−' : '+')+phS(l.id, Math.abs(x.kg))+' <u>phần</u><small>'+(x.k === 'kiem' ? so(Math.abs(x.kg))+' kg' : goi(l.id, x.kg))+'</small>' : x.k === 'kiem' ? 'Khớp' : '0')+(cho(x) ? CHO : x.ls ? BUT : '')+'</span>'+(x.k === 'kiem' ? [] : x.ls || []).map(function(e){ return '<i>'+suaChu(l.id, e)+'</i>'; }).join('')+'</button>'; }).join('')+'</td></tr>'; }).join('')+
        '<tr><th>Phần</th>'+DS.map(function(l){ return '<th>'+l.ngan+'</th>'; }).join('')+'</tr>'+(Object.keys(n.ban).length ? '<tr><td>Đã bán<small>cả ngày</small></td>'+DS.map(function(l){ var v = n.ban[l.id]; return v ? '<td class="do">−'+phS(l.id, v)+'<small>'+so(v)+' kg</small></td>' : '<td></td>'; }).join('')+'</tr>' : '')+con('Tủ bếp', 'bep', 'kb')+con('Phục vụ', 'pv', 'kp')+'</tbody></table></div>'; }).join('')+
      '<p class="g-nhan">Bấm vào ô để sửa số.</p>'+(truoc ? '<button class="g-nut o" data-truoc="'+truoc+'">Xem ngày trước</button>' : '');
  }
  function veTu(){ if (o.gm) return veTuG(); return '<div class="luoi">'+LOAI.map(function(l){ var t = J.tu[l.id], d = ngays(l.id)[0], dg = function(n, v, c){ return '<div class="'+c+'"><dt>'+n+'</dt><dd>'+so(v)+' kg<small>'+ph(l.id, v)+'</small></dd></div>'; };
    return '<button class="o'+(t.bep > 0 || t.pv > 0 ? '' : ' het')+'" data-mo="'+l.id+'">'+hinh(l, d)+'<h3>'+l.ten+'</h3><span class="cu">'+(!t.can && J.vai === 'ql' ? '<b>Chưa cân lần đầu</b>' : d ? 'Cũ nhất: <b>'+dm(d)+'</b>' : '<b>Tủ bếp hết</b>')+'</span><dl>'+dg('Tủ bếp', t.bep, 'tb')+dg('Phục vụ', t.pv, 'tp')+dg('Tổng', r2(t.bep+t.pv), 'tg')+'</dl></button>'; }).join('')+'</div>'; }
  /* --- báo cáo --- */
  function dau(x){ return x.k === 'nhap' || (x.k === 'kiem' && x.kg >= 0) ? 'v' : 'x'; }
  function chu(x){ return x.kg ? (dau(x) === 'v' ? '+' : '−')+so(Math.abs(x.kg))+' kg' : x.k === 'kiem' ? 'Khớp' : '0 kg'; }
  function cho(x){ return x.xin && x.xin.tt === 'cho'; }
  function tuKiem(x){ var a = (x.ct||[]).map(function(c){ return c.n === 'pv'; }), p = a.indexOf(true) >= 0, b = a.indexOf(false) >= 0; return p && b ? 'cả hai tủ' : p ? 'tủ phục vụ' : 'tủ bếp'; }
  function veSo(){
    if (o.gm) return veSoG();
    var ds = J.ngay.concat(cu), truoc = cu.length ? cu.truoc : J.truoc;
    return ds.map(function(n, i){
      var hang = [], by = {}; n.so.forEach(function(x){ var k = x.g+x.ai+x.k, h = by[k]; if (!h || h.o[x.l]) { h = by[k] = { x:x, o:{} }; hang.push(h); } h.o[x.l] = x; });
      var con = function(t, f, c){ return '<tr class="con '+c+'"><td><b>'+t+'</b>còn lại</td>'+LOAI.map(function(l){ var v = n.con[l.id][f]; return '<td><span class="so">'+so(v)+' kg</span><small>('+ph(l.id, v)+')</small></td>'; }).join('')+'</tr>'; };
      return '<div class="tit"'+(i ? '' : ' style="margin-top:4px"')+'><h3>'+(n.d === J.homNay ? 'Hôm nay ' : 'Ngày ')+dm(n.d)+'</h3></div><div class="bang"><table><thead><tr><th>Giờ</th>'+LOAI.map(function(l){ return '<th>'+l.ngan+'</th>'; }).join('')+'</tr></thead><tbody>'+
        hang.map(function(h){ return '<tr'+(h.x.k === 'kiem' ? ' class="kk"' : '')+'><td><b>'+esc(h.x.g)+'</b>'+esc(h.x.ai)+' '+{ nhap:'nhập', lay:'lấy', kiem:'kiểm '+tuKiem(h.x) }[h.x.k]+(h.x.bu ? ' bù '+dm(h.x.bu) : '')+'</td>'+LOAI.map(function(l){ var x = h.o[l.id]; return x ? '<td><button data-xem="'+esc(x.id)+'"><span class="so '+dau(x)+'">'+chu(x)+'</span>'+(x.kg ? '<small>('+ph(l.id, Math.abs(x.kg))+')</small>' : '')+(cho(x) ? CHO : x.ls ? BUT : '')+'</button></td>' : '<td></td>'; }).join('')+'</tr>'; }).join('')+
        (Object.keys(n.ban).length ? '<tr><td><b>Đã bán</b>cả ngày</td>'+LOAI.map(function(l){ var v = n.ban[l.id]; return v ? '<td><span class="so x">−'+so(v)+' kg</span><small>('+ph(l.id, v)+')</small></td>' : '<td></td>'; }).join('')+'</tr>' : '')+con('Tủ bếp', 'bep', 'b')+con('Phục vụ', 'pv', 'p')+'</tbody></table></div>'; }).join('')+
      (truoc ? '<button class="btn o2" data-truoc="'+truoc+'" style="margin-top:12px;max-width:560px">Xem ngày trước</button>' : '')+
      '<p class="nho" style="margin-top:12px">'+BUT.replace('bt','bt2')+' Đã chỉnh sửa &nbsp; '+CHO.replace('bt','bt2')+' Chờ duyệt<br>Bấm vào ô để xem ai sửa, hoặc để sửa số.</p>';
  }
  function dong1(id){ var r = null; J.ngay.concat(cu).forEach(function(n){ n.so.forEach(function(x){ if (x.id === id) r = x; }); }); J.xin.concat(J.bu || []).forEach(function(x){ if (x.id === id) r = r || x; }); return r; }
  function quyen(x){ var v = J.vai, tuDo = x.k === 'nhap' && x.d >= lui(J.homNay, -LUI); if (x.k === 'kiem' || (cho(x) && !tuDo)) return ''; if (v !== 'ql' && v !== 'tn' && v !== (x.k === 'nhap' ? 'bep' : 'pv')) return ''; return tuDo || (x.bu || x.d) === J.homNay || v === 'ql' ? 'sua' : 'xin'; }   // lần nhập trong 30 ngày: sửa thẳng, không chờ duyệt
  function luc(s){ var m = /(\d{4})-(\d{2})-(\d{2}).*?(\d{2}:\d{2})/.exec(s) , n = /(\d{1,2})\/(\d{1,2}).*?(\d{2}:\d{2})/.exec(s); return m ? m[4]+', ngày '+m[3]+'/'+m[2] : n ? n[3]+', ngày '+n[1]+'/'+n[2] : s; }
  function veDuyet(){ return J.xin.length ? J.xin.map(function(x){ var z = x.xin; return '<div class="card" style="margin-bottom:10px;max-width:560px"><strong>'+esc(z.ai)+' xin sửa '+(x.k === 'lay' ? 'lần lấy' : 'lần nhập')+' ngày '+dm(x.d)+', '+esc(x.g)+'</strong><br>'+L(x.l).ten+(x.n ? ', bịch ngày '+dm(x.n) : '')+'<div class="doi"><s>'+so(x.kg)+' kg</s> → '+so(z.moi)+' kg, '+ph(x.l, z.moi)+'</div>Lý do: '+esc(z.ly)+'<div class="hai"><button class="btn o2" data-khong="'+esc(x.id)+'">Không duyệt</button><button class="btn" data-duyet="'+esc(x.id)+'">Duyệt</button></div></div>'; }).join('') : '<div class="card">Không có yêu cầu nào chờ duyệt.</div>'; }
  /* --- tấm trượt lên --- */
  function tam(ten, h, phu){ if (!dim) { dim = document.createElement('div'); dim.className = 'cg cg-dim'+(o.gm ? ' gm' : ''); dim.onclick = function(e){ if (e.target === dim) dong(); }; document.body.appendChild(dim); } if (o.gm) { dim.scrollTop = 0; dim.innerHTML = '<div class="sheet" role="dialog" aria-label="'+esc(ten)+'"><div class="g-dau con"><button class="g-lui" data-dong="1" aria-label="Quay lại"><svg class="l" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div><h1>'+esc(ten)+'</h1>'+(phu ? '<p>'+esc(phu)+'</p>' : '')+'</div></div><div class="g-ran"></div><div class="g-b">'+h+'</div></div>'; } else dim.innerHTML = '<div class="sheet" role="dialog" aria-label="'+esc(ten)+'"><div class="sh"><h2>'+esc(ten)+'</h2><button data-dong="1">Đóng</button></div>'+h+'</div>'; gan(dim); }
  function dong(){ if (T && T.gui) return; if (dim) dim.remove(); dim = null; T = null; }
  function oNhap(){ return '<div class="nhap"><button class="tron" data-kg="-0.1" aria-label="Bớt 1 lạng">−</button><input data-o="kg" inputmode="decimal" autocomplete="off" placeholder="0 kg" aria-label="Số ký" value="'+esc(T.go)+'"><button class="tron" data-kg="0.1" aria-label="Thêm 1 lạng">+</button></div><div class="ra" data-o="ra"></div>'; }
  function doc(v){ v = String(v).trim().replace(',', '.'); if (v === '') return null; v = +v; if (!(v >= 0)) return NaN; if (v >= 100) v = v/1000; return v <= 50 ? r2(v) : NaN; }
  function q(s){ return dim && dim.querySelector(s); }
  function oBep(){ return J.vai === 'bep' || (J.vai !== 'pv' && !!o.nha && o.nha() === 'bep'); }   // quản lý đang đứng bên Bếp cũng mở thẳng phần Nhập
  function moLoai(id){ T = { l:id, viec: oBep() ? 'nhap' : 'lay', ngay:'', go:'', tui:0, le:'', id:ma(), dem:{}, them:[] }; veMo(); }
  function veMoG(){
    var l = L(T.l), v = J.vai, a = ngays(T.l), lo = J.tu[T.l].lo, lay1 = T.viec === 'lay', h = '', k = 0, cuon = dim ? dim.scrollTop : 0;
    if (T.viec === 'kiem') h = veKiem();
    else if (lay1 && !a.length) h = '<div class="g-tay">Tủ bếp hết loại này rồi, chờ bếp nhập thêm.</div>';
    else {
      if (lay1) { if (a.indexOf(T.ngay) < 0) T.ngay = a[0]; k = lo[T.ngay];
        h = '<div class="g-nd'+(a.length > 2 ? ' nh n'+Math.min(a.length, 4) : a.length > 1 ? ' hai' : '')+'">'+a.map(function(d, i){ var n = Math.round((Date.parse(J.homNay)-Date.parse(d))/864e5); return '<button class="nd'+(d === T.ngay ? ' on' : '')+'" data-ngay="'+d+'" aria-pressed="'+(d === T.ngay)+'"><span><b>'+(a.length > 2 ? '' : 'Ngày ')+dm(d)+'</b>'+(!i && a.length > 1 ? '<em>Cũ nhất'+(a.length > 2 ? '' : ', lấy trước')+'</em>' : n ? 'Đã '+n+' ngày' : a.length > 2 ? 'Hôm nay' : 'Mới vô hôm nay')+'</span><strong>'+ph(T.l, lo[d])+'<small>'+so(lo[d])+' kg</small></strong></button>'; }).join('')+'</div>'+(T.ngay !== a[0] ? '<div class="nhac">Còn túi '+dm(a[0])+' cũ hơn, lấy trước nhé.</div>' : ''); }
      h += (lay1 ? '' : oNgay())+'<div class="g-tay"><div class="g-hang'+(lay1 ? ' g-het' : '')+'"><div><h2>Mấy túi?</h2><small>1 túi '+gr(tui(T.l))+', '+TUI+' phần</small></div>'+(lay1 ? '<button class="g-nut o" data-lay="'+k+'">Lấy hết '+ph(T.l, k)+'</button>' : '')+'</div><div class="g-luoi">'+[1,2,3,4,5,6,7,8,9,10].map(function(n){ return '<button data-tui="'+n+'" aria-pressed="'+(T.tui === n)+'"'+(T.tui === n ? ' class="on"' : '')+'>'+n+'</button>'; }).join('')+'</div></div><div class="g-tay le"><h2>'+(lay1 ? 'Lấy lẻ thêm' : 'Còn dư')+'<small>gram</small></h2><span class="g-bt"><button type="button" data-gr="-100" aria-label="Bớt 100 gram">−</button><input data-o="le" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Số gram lẻ" value="'+esc(T.le)+'"><button type="button" data-gr="100" aria-label="Thêm 100 gram">+</button></span></div>'+
        '<div class="g-day"><div class="g-luu g-mot"><div class="g-tong"><span>'+(lay1 ? 'Lấy lên' : 'Nhập được')+'</span><span class="lon" data-o="ra"></span></div><button class="g-nut'+(lay1 ? ' r' : '')+'" data-ok="1"></button></div></div>';
    }
    tam(l.ten, (v === 'pv' || v === 'bep' ? '' : '<div class="g-tab">'+(function(a){ return oBep() ? a.reverse() : a; })(['<button data-viec="lay" class="'+(lay1 ? 'on r' : '')+'">Lấy lên</button>', '<button data-viec="nhap" class="'+(T.viec === 'nhap' ? 'on' : '')+'">Nhập</button>']).join('')+(v === 'ql' ? '<button data-viec="kiem" class="'+(T.viec === 'kiem' ? 'on' : '')+'">Kiểm kê</button>' : '')+'</div>')+h, 'Tủ bếp còn '+ph(T.l, J.tu[T.l].bep)); dim.scrollTop = cuon; nut(); veNgay();
  }
  function tuiKg(){ var e = docLe(); return e !== e ? NaN : vua(r2(T.tui*tui(T.l) + e)); }
  function nutG(b){
    var t = tuiKg(), lay1 = T.viec === 'lay', max = lay1 ? J.tu[T.l].lo[T.ngay] || 0 : 50, hong = t !== t, qua = t > max, e = docLe();
    [].forEach.call(dim.querySelectorAll('[data-tui]'), function(z){ z.disabled = lay1 && +z.dataset.tui !== T.tui && z.dataset.tui*tui(T.l) > max+.01; });
    var tru = q('[data-gr="-100"]'), cong = q('[data-gr="100"]'); if (tru) { tru.disabled = !hong && !e; cong.disabled = !hong && t+.1 > max+.001; }
    q('[data-o=ra]').innerHTML = (hong ? '0' : phS(T.l, t))+'<small>phần</small>'; b.disabled = hong || !t || qua;
    b.textContent = hong ? 'Số lẻ gõ bằng gram' : !t ? 'Chọn số túi' : qua ? (lay1 ? 'Tủ bếp không đủ' : 'Số lớn quá') : (lay1 ? 'Lấy ' : 'Nhập ')+tenTui(T.tui, e)+(!lay1 && T.nn ? ', ngày\u00a0'+dm(T.nn) : '');
  }
  function veMo(){
    if (o.gm) return veMoG();
    var l = L(T.l), v = J.vai, a = ngays(T.l), h = '', lo = J.tu[T.l].lo;
    if (T.viec === 'lay') {
      if (!a.length) h = '<div class="card">Tủ bếp hết loại này rồi, chờ bếp nhập thêm.</div>';
      else { if (a.indexOf(T.ngay) < 0) T.ngay = a[0]; var k = lo[T.ngay];
        h = a.map(function(d, i){ var n = Math.round((Date.parse(J.homNay)-Date.parse(d))/864e5); return '<button class="nd'+(d===T.ngay?' on':'')+'" data-ngay="'+d+'" aria-pressed="'+(d===T.ngay)+'">'+hinh(l, d)+'<span><b>Ngày '+dm(d)+'</b>'+(i ? '' : '<em>Cũ nhất, lấy trước</em>')+(n ? 'đã '+n+' ngày' : 'mới vô hôm nay')+'</span><strong>'+so(lo[d])+' kg<small>'+ph(T.l, lo[d])+'</small></strong></button>'; }).join('')+
          (T.ngay !== a[0] ? '<div class="nhac">Còn chân gà ngày '+dm(a[0])+' cũ hơn, lấy ngày đó trước nhé.</div>' : '')+'<div class="card"><button class="btn" data-lay="'+k+'">Lấy hết ngày '+dm(T.ngay)+' ('+so(k)+' kg)</button>'+(k > tui(T.l)+.01 ? '<button class="btn o2" data-lay="'+tui(T.l)+'">Lấy 1 túi, '+TUI+' phần</button>' : '')+'<p class="hoac">hoặc điền số khác</p>'+oNhap()+'<button class="btn" data-ok="1"></button></div>'; }
    } else if (T.viec === 'kiem') h = veKiem();
    else h = oNgay()+'<div class="card"><div class="tl"><b>Mấy túi?</b><small>1 túi '+gr(tui(T.l))+' = '+TUI+' phần</small></div><div class="tuis">'+[1,2,3,4,5,6,7,8,9,10].map(function(n){ return '<button data-tui="'+n+'" aria-pressed="'+(T.tui === n)+'"'+(T.tui === n ? ' class="on"' : '')+'>'+n+'</button>'; }).join('')+'</div><div class="tl le"><b>Còn dư</b><span><input data-o="le" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Số gram còn dư" value="'+esc(T.le)+'"> gram</span></div><div class="ra" data-o="ra"></div><button class="btn" data-ok="1"></button></div>';
    tam(l.ten, (v === 'pv' || v === 'bep' ? '' : '<div class="tab"><button data-viec="lay" class="'+(T.viec==='lay'?'on':'')+'">Lấy lên</button><button data-viec="nhap" class="'+(T.viec==='nhap'?'on':'')+'">Nhập vào</button>'+(v === 'ql' ? '<button data-viec="kiem" class="'+(T.viec==='kiem'?'on':'')+'">Kiểm kê</button>' : '')+'</div>')+'<p class="nho">Tủ bếp đang có <strong>'+hai(T.l, J.tu[T.l].bep)+'</strong></p>'+h); nut(); veNgay();
  }
  function veKiem(){
    var t = J.tu[T.l], o1 = function(k, ten, v, c){ return '<div class="dm '+c+'"><div><b>'+ten+'</b><small>Máy ghi '+hai(T.l, v)+'</small><i></i></div><input inputmode="decimal" autocomplete="off" data-dem="'+k+'" data-may="'+v+'" placeholder="0" aria-label="Số cân thật '+ten+'" value="'+esc(T.dem[k] || '')+'"></div>'; };
    var a = ngays(T.l).concat(T.them.filter(function(d){ return !(t.lo[d] > 0); })).sort();
    return '<div class="card"><p class="hoac" style="margin-top:0">Cân thật được bao nhiêu thì điền vào. Ô nào không cân thì để trống.</p>'+a.map(function(d){ return o1(d, 'Tủ bếp, ngày '+dm(d), t.lo[d] || 0, 'b'); }).join('')+'<div class="dm b"><div><b>Bịch ngày khác</b></div><input type="date" data-o="them" max="'+J.homNay+'" aria-label="Chọn ngày trên bịch"></div>'+o1('pv', 'Tủ phục vụ', t.pv, 'p')+'<button class="btn" data-kiem="1" style="margin-top:12px" disabled>Cập nhật theo số cân</button></div>';
  }
  function tenTui(n, e){ return [n ? n+' túi' : '', e ? gr(e) : ''].filter(Boolean).join(' + '); }
  function vua(k){ var m = J.tu[T.l].lo[T.ngay] || 0; return T.viec === 'lay' && !T.sua && k > 0 && Math.abs(k-m) < .01 ? m : k; }   // gõ số làm tròn → lấy hết, không để lại vài gram
  function nut(){
    if (!T || !dim) return; if (T.viec === 'kiem' && !T.sua) { var co = 0, sai = 0; [].forEach.call(dim.querySelectorAll('[data-dem]'), function(i){ var v = doc(i.value), t = i.parentNode.querySelector('i'), c = v === null ? 0 : r2(v-i.dataset.may); T.dem[i.dataset.dem] = i.value; if (v !== null) co++; if (v !== v) sai++; if (Math.abs(c) < .01) c = 0; t.className = c < 0 || v !== v ? 'x' : 'v'; t.textContent = v === null ? '' : v !== v ? 'Số chưa đúng' : c ? (c < 0 ? 'Thiếu ' : 'Dư ')+hai(T.l, Math.abs(c)) : 'Khớp'; }); q('[data-kiem]').disabled = !co || !!sai; return; }
    var b = q('[data-ok]'); if (!b) return; if (T.tg) return nutS(b); if (o.gm && !T.sua) return nutG(b); if (!T.sua && T.viec === 'nhap') { var e = docLe(), t = r2(T.tui*tui(T.l) + (e || 0)), hong = e !== e || t > 50; q('[data-o=ra]').textContent = hong ? '' : t ? '= '+ph(T.l, t) : ''; b.disabled = hong || !t; b.textContent = hong ? 'Số dư gõ bằng gram, ví dụ 200' : !t ? 'Bấm số túi' : 'Nhập '+tenTui(T.tui, e)+(T.nn ? ', ngày\u00a0'+dm(T.nn) : ''); return; }
    var k = vua(doc(T.go)), x = T.sua, max = x ? 1e9 : J.tu[T.l].lo[T.ngay] || 0, qua = !x && T.viec === 'lay' && k > max, sai2 = k === null || k !== k || (!x && !k);
    q('[data-o=ra]').textContent = qua ? 'Chỉ còn '+so(max)+' kg' : k > 0 ? '= '+ph(T.l, k) : ''; var thieu = x && !T.ly.trim();
    b.disabled = sai2 || qua || (x && (k === x.kg || thieu));
    b.textContent = x ? (sai2 ? 'Điền số đúng' : k === x.kg ? 'Chỉnh số ở trên trước' : thieu ? 'Điền lý do rồi lưu' : quyen(x) === 'xin' ? 'Gửi quản lý duyệt' : 'Lưu lại') : sai2 ? 'Gõ 0,5 (ký) hay 500 (gram)' : T.viec === 'lay' ? 'Lấy '+so(k)+' kg ngày '+dm(T.ngay) : 'Nhập '+so(k)+' kg, '+ph(T.l, k);
  }
  function gui(api, b, ok, bt){   // lỗi mạng: giữ nguyên tấm và mã, bấm lại không bị ghi 2 lần
    if (T && T.gui) return; var t = T || {}; t.gui = 1; tai0++; var chu0 = bt && bt.textContent; [].forEach.call((dim || box).querySelectorAll('button'), function(x){ x.disabled = true; }); if (bt) bt.textContent = 'Đang lưu…';
    o.api(P+api, b).then(function(j){ t.gui = 0; cu = []; nhan(j); dong(); ve(); ok(); }).catch(function(e){ t.gui = 0; if (dim) { [].forEach.call(dim.querySelectorAll('button'), function(x){ x.disabled = false; }); if (bt) bt.textContent = chu0; nut(); } else ve(); o.toast('Chưa lưu được: '+e.message, 7000); });
  }
  // giao diện mới: ghi ngay vào số trong máy, gửi ngầm qua hàng chờ của kho (o.gui); số máy chủ đã có mã này thì không cộng lần nữa
  function ap(x){ if (J.ngay.some(function(n){ return n.so.some(function(y){ return y.id === x.id; }); }) || (J.bu || []).some(function(y){ return y.id === x.id; })) return; var c = [J.tu[x.l]];
    J.ngay.forEach(function(n){ if (n.d === x.d) n.so.push(x); if (n.d >= x.d && n.con && n.con[x.l]) c.push(n.con[x.l]); });
    c.forEach(function(t){ var d = x.k === 'nhap' ? x.d : x.n, k = x.k === 'nhap' ? x.kg : -x.kg; t.bep = r2(t.bep+k); if (t.lo) t.lo[d] = r2((t.lo[d] || 0)+k); if (x.k === 'lay') t.pv = r2(t.pv+x.kg); }); }
  function gui2(api, b, k, chu){ var x = { id:b.id, d:b.ngay || J.homNay, bu:b.ngay ? J.homNay : '', g:new Date(Date.now()+252e5).toISOString().slice(11,16), k:k, l:b.l, n:b.lo || '', kg:b.kg, ai:J.ten }; tai0++; o.gui(P+api, b, chu, x); ap(x); dong(); ve(); }
  function lay(kg, bt){ var l = T.l, d = T.ngay, b = { id:T.id, l:l, lo:d, kg:kg };
    if (o.gui) { var chu = 'Đã lấy '+ph(l, kg)+' '+L(l).ngan+', bịch ngày '+dm(d); gui2('_lay', b, 'lay', chu.slice(3)); return o.xongLay(chu, [L(l).ten, ph(l, kg), so(kg)+' kg, bịch ngày '+dm(d)]); }
    gui('_lay', b, function(){ o.toast('✓ Đã lấy '+so(kg)+' kg ngày '+dm(d)+'. Tủ bếp còn '+so(J.tu[l].bep)+' kg', 5000); }, bt); }
  function xem(x){
    var qy = quyen(x), z = x.xin, l = x.l; T = {};
    tam(L(l).ten, '<div class="card"><div class="xem"><p><strong>'+esc(x.ai)+'</strong> '+(x.k === 'nhap' ? 'nhập vào' : x.k === 'lay' ? 'lấy lên phục vụ' : 'kiểm kê '+tuKiem(x))+'</p><div class="to '+dau(x)+'">'+(o.gm && x.kg && x.k !== 'kiem' ? ph(l, x.kg)+'</div><p><strong>'+goi(l, x.kg)+'</strong> ('+so(x.kg)+' kg)</p><div>' : chu(x)+(x.kg ? ' <small>('+ph(l, Math.abs(x.kg))+')</small>' : ''))+'</div><p>'+(khi(x) || esc(x.g)+', ngày '+dm(x.d))+(x.n ? '. Bịch ngày '+dm(x.n) : '')+'</p></div>'+
      (x.ct ? '<div class="ls2">'+x.ct.map(function(c){ return '<p style="margin:4px 0">'+(c.n === 'pv' ? 'Tủ phục vụ: ' : 'Bịch ngày '+dm(c.n)+': ')+'máy ghi '+so(c.may)+' kg, cân thật <strong>'+so(c.con)+' kg</strong></p>'; }).join('')+'</div>' : '')+
      (x.ls || []).map(function(e){ return '<div class="ls2"><strong>'+esc(e.ai)+' đã sửa</strong> lúc '+esc(luc(e.luc))+'<br><b>'+(o.gm ? (goi(l, e.tu) || '0')+' → '+(goi(l, e.den) || '0') : so(e.tu)+' kg → '+so(e.den)+' kg')+'</b><br>Lý do: '+esc(e.ly)+(e.duyet ? '<br>'+esc(e.duyet)+' duyệt' : '')+'</div>'; }).join('')+
      (z && z.tt === 'cho' ? '<div class="ls2"><strong>'+esc(z.ai)+' xin sửa, chờ duyệt</strong><br><b>'+so(x.kg)+' kg → '+so(z.moi)+' kg</b><br>Lý do: '+esc(z.ly)+'</div>' : z ? '<div class="ls2">Lần xin sửa gần nhất không được duyệt.</div>' : '')+
      (qy ? '<button class="btn o2" style="margin-top:14px" data-sua="'+esc(x.id)+'">'+(qy === 'xin' ? 'Xin sửa số này' : 'Sửa số này')+'</button>' : '')+'</div>');
  }
  // sửa một lần nhập bằng số túi + gram, giống lúc nhập
  var LYS = ['Đếm sai', 'Cân lại', 'Bấm nhầm'];
  function suaG(x){
    var a = tach(x.l, x.kg), ds = [], i; for (i = 1; i <= Math.max(10, a[0]); i++) ds.push(i); T = { sua:x, tg:1, l:x.l, tui:a[0], le:a[1] ? String(a[1]) : '', ly:LYS[0] };
    tam('Sửa: '+L(x.l).ten, '<p class="g-nhan">Túi ngày '+dm(x.d)+', '+esc(hoa(x.ai))+' nhập '+esc(x.g)+' ngày '+dm(x.bu || x.d)+'. Đang ghi <strong>'+(goi(x.l, x.kg) || '0')+'</strong>. Đúng ra là:</p>'+
      '<div class="g-tay"><div class="g-hang"><div><h2>Mấy túi?</h2><small>1 túi '+gr(tui(x.l))+', '+TUI+' phần</small></div></div><div class="g-luoi">'+ds.map(function(n){ return '<button data-tui="'+n+'" aria-pressed="'+(T.tui === n)+'"'+(T.tui === n ? ' class="on"' : '')+'>'+n+'</button>'; }).join('')+'</div></div>'+
      '<div class="g-tay le"><h2>Còn dư<small>gram</small></h2><span class="g-bt"><button type="button" data-gr="-100" aria-label="Bớt 100 gram">−</button><input data-o="le" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Số gram lẻ" value="'+esc(T.le)+'"><button type="button" data-gr="100" aria-label="Thêm 100 gram">+</button></span></div>'+
      '<div class="g-lys">'+LYS.map(function(t, i){ return '<button data-ly="'+t+'" aria-pressed="'+!i+'"'+(i ? '' : ' class="on"')+'>'+t+'</button>'; }).join('')+'</div>'+
      '<div class="g-day"><div class="g-luu g-mot"><div class="g-tong"><span>Sửa thành</span><span class="lon" data-o="ra"></span></div><button class="g-nut" data-ok="1"></button></div></div>'); nut();
  }
  function nutS(b){ var t = tuiKg(), e = docLe(), hong = t !== t, qua = t > 50, tru = q('[data-gr="-100"]'); tru.disabled = !hong && !e;
    q('[data-o=ra]').innerHTML = (hong ? '0' : phS(T.l, t))+'<small>phần</small>'; b.disabled = hong || qua || t === T.sua.kg;
    b.textContent = hong ? 'Số lẻ gõ bằng gram' : qua ? 'Số lớn quá' : t === T.sua.kg ? 'Chỉnh số ở trên' : !t ? 'Bỏ lần nhập này' : (quyen(T.sua) === 'xin' ? 'Xin sửa ' : 'Lưu ')+tenTui(T.tui, e); }
  function sua(x){
    if (o.gm && x.k === 'nhap') return suaG(x);
    T = { sua:x, l:x.l, go:so3(x.kg), ly:'' }; var xin = quyen(x) === 'xin';
    tam((xin ? 'Xin sửa: ' : 'Sửa: ')+L(x.l).ten, (xin ? '<div class="nhac">Đã qua ngày, phải chờ quản lý duyệt thì số mới đổi.</div>' : '')+'<div class="card"><p class="hoac" style="margin-top:0">'+(khi(x) || 'Ngày '+dm(x.d)+' lúc '+esc(x.g))+', '+esc(x.ai)+(x.k === 'lay' ? ' lấy ' : ' nhập ')+(o.gm && x.kg ? goi(x.l, x.kg)+', ' : '')+so(x.kg)+' kg'+(x.n ? ', bịch ngày '+dm(x.n) : '')+'. Đúng ra là:</p>'+oNhap()+'<label>Lý do sửa<input class="ly" data-o="ly" maxlength="120" placeholder="Ví dụ: cân nhầm, gõ nhầm số"></label><button class="btn" data-ok="1"></button></div>'); nut();
  }
  // mở thẳng tấm sửa từ Lịch sử kho; chưa có dòng đó trong máy thì tải rồi mở
  function suaId(id, sau, hong){
    var di = function(){ var x = dong1(id), qy = x && quyen(x); if (!x) hong('Không thấy lần này nữa, tải lại giúp nhé.'); else if (cho(x)) hong('Lần này đang chờ quản lý duyệt.'); else if (!qy) hong('Lần này không tự sửa được, báo quản lý giúp nhé.'); else { sua(x); T.sau = sau; } };
    if (J && dong1(id)) return di();
    var n = ++tai0; o.api(P, {}).then(function(j){ if (n === tai0) nhan(j); di(); }).catch(function(e){ hong('Chưa mở được: '+e.message); });
  }
  function xacNhan(b){
    var l = T.l, x = T.sua, nhap = !x && T.viec === 'nhap', n = T.tui, e = nhap ? docLe() : 0, k = (x ? T.tg : o.gm) ? tuiKg() : nhap ? r2(n*tui(l) + e) : vua(doc(T.go)); if (!(k >= 0)) return;
    if (x) { if (o.cho && o.cho().some(function(c){ return c.x.id === x.id; })) return o.toast('Lần nhập này đang gửi, chờ vài giây rồi bấm lưu lại nhé.', 4000); var xin = quyen(x) === 'xin', sauSua = T.sau; return gui('_sua', { id:x.id, moi:k, ly:T.ly.trim() }, function(){ if (sauSua) sauSua(); o.toast(xin ? 'Đã gửi, chờ quản lý duyệt' : '✓ Đã sửa thành '+(o.gm ? goi(l, k) || '0' : so(k)+' kg'), 4000); }, b); }
    if (T.viec === 'lay') return lay(k, b);
    var b1 = { id:T.id, l:l, kg:k }, ngN = nn(); if (T.nn) b1.ngay = T.nn; var xongN = function(){ T = {}; tam('Đã nhập, kho tự cộng rồi', o.gm ? '<p class="g-nhan">Ghi lên túi giống vầy:</p><div class="g-tem mot">'+tem(L(l), ngN, [{ kg:k }])+'</div><button class="g-nut" data-dong="1">Xong</button><button class="g-nut o" data-tab="tem" style="margin-top:12px">Xem các tem đã nhập</button>' : 'Ghi lên túi giống vầy:'+(n ? '<div class="nhan"><b>'+L(l).nhan+'</b><b>Ngày '+dm(ngN)+'</b>'+gr(tui(l))+', '+TUI+' phần</div>' : '')+(e ? '<div class="nhan"><b>'+L(l).nhan+'</b><b>Ngày '+dm(ngN)+'</b>Túi lẻ '+gr(e)+', '+ph(l, e)+'</div>' : '')+'<p class="nho">Tủ bếp giờ có '+hai(l, J.tu[l].bep)+'</p><button class="btn" data-dong="1">Xong</button>'); };
    if (o.gui) { gui2('_nhap', b1, 'nhap', 'nhập '+ph(l, k)+' '+L(l).ngan+(b1.ngay ? ' ngày '+dm(b1.ngay) : '')); return xongN(); } gui('_nhap', b1, xongN, b);
  }
  function gan(g){
    g.oninput = function(e){ var i = e.target, k = i.getAttribute('data-o'); if (k === 'kg') T.go = i.value; if (k === 'le') T.le = i.value; if (k === 'ly') T.ly = i.value; if (dim && k !== 'them') nut(); };
    g.onchange = function(e){ var i = e.target; if (i.getAttribute('data-o') === 'nn') return datNgay(i.value); if (i.getAttribute('data-o') === 'them' && i.value && i.value <= J.homNay && i.value >= '2026-01-01') { if (T.them.indexOf(i.value) < 0) T.them.push(i.value); var d = i.value; veMo(); var n = q('[data-dem="'+d+'"]'); if (n) n.focus(); } };
    var oN = g.querySelector('[data-o=nn]'); if (oN) oN.onclick = function(){ try { oN.showPicker(); } catch (e) {} };
    [].forEach.call(g.querySelectorAll('button'), function(b){ b.onclick = function(){ var d = b.dataset, l, a;
      if (d.dong) return dong(); if (d.tab) { if (dim) dong(); tab = d.tab; return ve(); } if (d.mo) return moLoai(d.mo); if (d.xem) return xem(dong1(d.xem)); if (d.sua) return sua(dong1(d.sua)); if (d.tem) return moTem(d.tem); if (d.ly) { T.ly = d.ly; [].forEach.call(dim.querySelectorAll('[data-ly]'), function(z){ var c = z.dataset.ly === T.ly; z.className = c ? 'on' : ''; z.setAttribute('aria-pressed', c); }); return; }
      if (d.nn) return datNgay(lui(nn(), +d.nn)); if (d.viec) { T.viec = d.viec; T.nn = ''; T.go = ''; T.tui = 0; T.le = ''; return veMo(); } if (d.ngay) { T.ngay = d.ngay; T.go = ''; T.tui = 0; T.le = ''; return veMo(); } if (d.lay) return lay(+d.lay, b); if (d.ok) return xacNhan(b);
      if (d.gr) { var g0 = docLe(); g0 = Math.max(0, (g0 !== g0 ? 0 : Math.round(g0*1000))+(+d.gr)); T.le = g0 ? String(g0) : ''; q('[data-o=le]').value = T.le; return nut(); }
      if (d.tui) { T.tui = T.tui === +d.tui ? 0 : +d.tui; [].forEach.call(dim.querySelectorAll('[data-tui]'), function(z){ var c = +z.dataset.tui === T.tui; z.className = c ? 'on' : ''; z.setAttribute('aria-pressed', c); }); return nut(); }
      if (d.kg) { T.go = so3(Math.max(0, r2((doc(T.go) || 0) + +d.kg))); q('[data-o=kg]').value = T.go; return nut(); }
      if (d.duyet || d.khong) return gui('_duyet', { id:d.duyet || d.khong, ok:d.duyet ? 1 : 0 }, function(){ o.toast(d.duyet ? '✓ Đã duyệt, số trong tủ đã đổi' : 'Đã báo không duyệt', 4000); }, b);
      if (d.kiem) { l = T.l; a = [].map.call(dim.querySelectorAll('[data-dem]'), function(i){ return { n:i.dataset.dem, con:doc(i.value) }; }).filter(function(z){ return z.con !== null; }); return gui('_kiem', { id:T.id, l:l, ds:a }, function(){ o.toast('✓ Đã cập nhật theo số cân. Còn '+so(r2(J.tu[l].bep+J.tu[l].pv))+' kg cả hai tủ', 5000); }, b); }
      if (d.truoc) { b.disabled = true; b.textContent = 'Đang tải…'; o.api(P, { den:d.truoc }).then(function(j){ cu = cu.concat(j.ngay); cu.truoc = j.truoc; ve(); }).catch(function(e){ b.disabled = false; b.textContent = 'Xem ngày trước'; o.toast(e.message, 5000); }); }
    }; });
  }
  return { mo:mo, dong:dong,
    // chữ ghi trong Lịch sử kho cho một lần bếp nhập: túi ngày nào, mấy túi + lẻ; chưa tải dòng đó thì trả ''
    ghiId:function(id){ var x = J && dong1(id); return x && x.k === 'nhap' && x.kg ? (x.bu ? 'túi ngày '+dm(x.d)+', ' : '')+goi(x.l, x.kg) : ''; }, suaId:suaId, tom:tom, nap:nap, nhan:function(j){ tai0++; cu = []; nhan(j); ve(); },
    // các lần lấy chân gà lên phục vụ trong 1 ngày (sổ kho chung không ghi vì chỉ đổi tủ); null = ngày cũ quá, chưa tải
    layNgay:function(d){ if (!J) return []; var n = J.ngay.concat(cu).filter(function(x){ return x.d === d; })[0]; return n ? n.so.filter(function(x){ return x.k === 'lay' && x.kg; }).map(function(x){ return { t:L(x.l).ten, dv:'phần', sl:Math.round(x.kg*hs(x.l)*10)/10, gio:x.g, nguoi:x.ai }; }) : J.ngay.length && d < J.ngay[J.ngay.length-1].d && J.truoc ? null : []; }, dangMo:function(){ return !!dim; }, xoaNho:function(){ dong(); J = null; cu = []; tab = 'tu'; } };
}
window.TuCG = { tao:tao, hinh:function(){ return hinh(LOAI[0]); } };
})();
