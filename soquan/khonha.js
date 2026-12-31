/* KHO NHÀ GẶM (23/12/2026) – dùng chung cho Sổ Quán và app quản lý.
   Màn (25/12): Nhập, lấy (ô hình, chia bếp / phục vụ, danh sách nhập lấy từ máy chủ KM_NT) · Lịch sử · Cuối ngày · Đặt hàng · Kiểm kê · Lịch sử; và khung "Nhập kho" gắn dưới hóa đơn.
   Không hiện giá, không hiện định lượng. */
(function(){
'use strict';
var css = '.kn{--nen:#F5ECD7;--the:#FFFCF5;--xanh:#445803;--xanhn:#EBEED8;--kem:#F8E8C4;--do:#B11002;--don:#FBE7E2;--muc:#2C2418;--muc2:#6E604A;--vangn:#FBEFD2;--vien:#E7D9B9;--KH:"Baloo 2","Be Vietnam Pro",system-ui,sans-serif;color:var(--muc);font-size:15px;line-height:1.45;text-align:left}'+
'.kn *{box-sizing:border-box}.kn button{font:inherit;color:inherit;cursor:pointer;margin:0}.kn .kn-tab{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.kn .kn-tab::-webkit-scrollbar{display:none}'+
'.kn .kn-c{flex:none;border:1.5px solid var(--vien);background:#fff;border-radius:99px;padding:8px 14px;font-weight:700;font-size:13.5px;color:var(--muc2);white-space:nowrap}.kn .kn-c.on{background:var(--xanh);border-color:var(--xanh);color:#fff}.kn .kn-c u{text-decoration:none;color:var(--do);margin-left:4px}.kn .kn-c.on u{color:var(--kem)}'+
'.kn .kn-seg{display:flex;background:#fff;border-radius:99px;padding:3px;margin-bottom:9px;max-width:520px}.kn .kn-seg button{flex:1;border:0;background:none;border-radius:99px;padding:8px 0;font-weight:700;font-size:13.5px;color:var(--muc2)}.kn .kn-seg .on{background:var(--xanh);color:#fff}'+
'.kn .kn-card{background:var(--the);border-radius:16px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:4px 13px;margin-bottom:10px}.kn .kn-r{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px dashed var(--vien)}.kn .kn-r:last-child{border-bottom:0}'+
'.kn .kn-n{flex:1;min-width:0}.kn .kn-n b{display:block;font-size:14.5px;line-height:1.25;color:var(--muc)}.kn .kn-n small{display:block;font-size:12px;color:var(--muc2)}.kn .do{color:var(--do)!important;font-weight:700}.kn .xa{color:var(--xanh)!important;font-weight:700}'+
'.kn .kn-q{display:flex;align-items:center;gap:6px;flex:none}.kn .kn-q button{width:34px;height:34px;border:0;border-radius:50%;background:var(--xanhn);color:var(--xanh);font:800 19px/1 system-ui;padding:0}.kn .kn-i{width:62px;border:1.5px solid var(--vien);background:#fff;border-radius:10px;padding:7px 8px;text-align:right;font:700 15px inherit;color:var(--muc);outline:none}.kn .kn-i:focus{border-color:var(--xanh)}.kn .kn-i.co{border-color:var(--xanh);background:#FAFBF1}'+
'.kn .kn-in{width:100%;border:1.5px solid var(--vien);background:#fff;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;color:var(--muc);outline:none;margin-bottom:9px}.kn .kn-b{display:block;width:100%;border:0;border-radius:14px;padding:13px;background:var(--xanh);color:#fff!important;font-weight:700;font-size:15.5px;text-align:center}.kn .kn-b[disabled]{opacity:.5}.kn .kn-b.o{background:var(--the);color:var(--xanh)!important;border:1.5px solid var(--xanh)}.kn .kn-b.s{width:auto;padding:7px 12px;font-size:13px;border-radius:10px;display:inline-block}'+
'.kn .kn-ft{position:sticky;bottom:0;padding:10px 0 14px;background:linear-gradient(rgba(245,236,215,0),var(--nen) 30%);z-index:3}.kn .kn-nt{background:var(--vangn);color:#6b4a0c;border-radius:12px;padding:8px 11px;font-size:13px;margin:0 0 10px}.kn .kn-nt.r{background:var(--don);color:var(--do)}.kn .kn-nt.g{background:var(--xanhn);color:var(--xanh)}'+
'.kn .kn-t{display:inline-block;border-radius:7px;font-size:11.5px;font-weight:700;padding:2px 8px;white-space:nowrap}.kn .kn-t.g{background:var(--xanhn);color:var(--xanh)}.kn .kn-t.y{background:var(--vangn);color:#8a5a06}.kn .kn-t.r{background:var(--don);color:var(--do)}.kn .kn-ck{flex:none;width:27px;height:27px;border:2px solid var(--vien);border-radius:8px;background:#fff;padding:0;font:800 16px/22px system-ui;text-align:center}.kn .kn-ck.on{background:var(--xanh);border-color:var(--xanh);color:#fff!important}'+
'.kn .kn-h{font:800 14px/1.2 var(--KH);color:var(--xanh);margin:12px 0 6px}.kn .kn-u{display:inline-flex;border:1.5px solid var(--vien);border-radius:99px;overflow:hidden;background:#fff;margin-top:4px}.kn .kn-u button{border:0;background:none;padding:3px 11px;font-size:12px;font-weight:700;color:var(--muc2)}.kn .kn-u .on{background:var(--xanh);color:#fff}.kn .kn-mo{border:0;background:none;color:var(--xanh);font-weight:700;font-size:13.5px;padding:8px 0;width:100%;text-align:center}'+
'.kn .kn-ph{background:var(--the);border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(44,36,24,.08);margin-bottom:10px;max-width:560px}.kn .kn-ph .hd{background:var(--xanh);color:var(--kem);padding:11px 15px;display:flex;justify-content:space-between;align-items:center;font:800 17px/1.2 var(--KH)}.kn .kn-ph .hd span{font:600 11.5px/1.4 inherit;text-align:right;font-size:12px}.kn .kn-ph .bd{padding:6px 15px 13px}.kn .kn-l{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:4px 0;border-bottom:1px dashed var(--vien)}.kn .kn-l:last-child{border:0}'+
'.kn .kn-ld{padding:30px 0;text-align:center;color:var(--muc2)}.kn select.kn-in{appearance:auto}.kn .kn-w{display:flex;flex-wrap:wrap;gap:6px}'+
'.kn .ke-khu{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(92px,1fr);gap:8px;margin-bottom:11px;overflow-x:auto}.kn .ke-khu button{background:#fff;border:1.5px solid var(--vien);border-radius:14px;padding:7px 4px;font-weight:700;font-size:13.5px;color:var(--muc2);line-height:1.35}.kn .ke-khu .on{background:var(--kem);border-color:var(--xanh);color:var(--xanh)}.kn .ke-khu i{display:block;font-style:normal;font-size:18px}'+
'.kn .ke-l{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:620px){.kn .ke-l{grid-template-columns:repeat(3,1fr)}}.kn .ke-o{background:var(--the);border-radius:16px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:11px 12px 12px;outline:2.5px solid transparent;display:flex;flex-direction:column}.kn .ke-o.vua{outline-color:var(--xanh)}.kn .ke-o>b{font-size:15px;line-height:1.25;color:var(--muc);flex:1}.kn .ke-h{display:flex;gap:8px;margin:6px 0 9px}.kn .ke-h span{flex:1;font-size:12px;color:var(--muc2)}.kn .ke-h span+span{flex:1.5}.kn .ke-h b{display:block;font:800 25px/1.1 var(--KH);color:var(--xanh);white-space:nowrap}.kn .ke-h b.do{color:var(--do)}.kn .ke-h small{font:600 13px "Be Vietnam Pro",system-ui,sans-serif;color:var(--muc2)}'+
'.kn .ke-n{display:flex;gap:7px}.kn .ke-n button{flex:1;border:0;border-radius:12px;min-height:48px;background:var(--xanh);color:#fff;font-weight:700;font-size:15.5px;touch-action:manipulation;-webkit-user-select:none;user-select:none}.kn .ke-n button:active{transform:scale(.97)}.kn .ke-n .tr{flex:none;width:80px;background:var(--don);color:var(--do);font:800 18px/1 system-ui}.kn .ke-n .tr small{display:block;font:600 11.5px/1.3 "Be Vietnam Pro",system-ui,sans-serif;margin-top:2px}'+
'.kn .ke-g{flex:none;width:92px;border-radius:12px;background:var(--kem);padding:5px 0;text-align:center;font:800 20px/1.15 var(--KH);color:var(--xanh)}.kn .ke-g small{display:block;font:600 11.5px "Be Vietnam Pro",system-ui,sans-serif;color:var(--muc2)}.kn .ke-bar{height:9px;border-radius:9px;background:var(--vien);overflow:hidden;margin:6px 0 11px}.kn .ke-bar i{display:block;height:100%;background:var(--xanh)}.kn .ke-ck{flex:none;width:44px;height:44px;border:2px solid var(--vien);border-radius:11px;background:#fff;font:800 23px/36px system-ui;padding:0;text-align:center}.kn .ke-ck.on{background:var(--xanh);border-color:var(--xanh);color:#fff}'+
'.kn .nh{background:var(--the);border:2.5px solid transparent;border-radius:16px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:10px 12px;margin-bottom:9px}.kn .nh.co{border-color:var(--xanh)}.kn .nh-d{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.kn .nh-d b{font-size:15.5px;color:var(--muc)}.kn .nh-d small{font-size:12px;color:var(--muc2);text-align:right}.kn .nh-c{display:flex;gap:7px;margin-top:7px}.kn .nh-c button{flex:1;border:0;background:var(--xanhn);border-radius:12px;text-align:center;padding:8px 2px;font:800 17px/1.15 var(--KH);color:var(--xanh);white-space:nowrap;min-width:0}.kn .nh-c small{display:block;font:500 11px "Be Vietnam Pro",system-ui,sans-serif}.kn .nh-c .on{background:var(--xanh);color:#fff}.kn .nh-c .kh{background:#fff;box-shadow:inset 0 0 0 1.5px var(--vien)}.kn .nh-c .kh.on{box-shadow:inset 0 0 0 2px var(--xanh);color:var(--xanh)}.kn .nh-2{display:flex;gap:8px;margin-top:10px;justify-content:space-between;flex-wrap:wrap}.kn .nh-2 label{font-size:12.5px;color:var(--muc2);font-weight:600}.kn .nh-2 .kn-q{margin-top:4px}'+
'.kn .ls{align-items:flex-start}.kn .ls-g{width:46px;flex:none;font:800 16px/1.3 var(--KH);color:var(--xanh)}.kn .ls-x b{text-decoration:line-through;opacity:.55}.kn .ls-s{color:#8a5a06!important;font-weight:600}.kn .ls-f{background:var(--xanhn);border-radius:12px;padding:10px 11px;margin:0 0 10px}.kn .ls-f .kn-q button{background:#fff}'+
'.kn .ph-t{width:100%;border-collapse:collapse;font-size:14px}.kn .ph-t th{font-size:11.5px;color:var(--muc2);text-align:center;padding:7px 2px;border:0;border-bottom:2px solid var(--xanh);background:none;text-transform:none;letter-spacing:0}.kn .ph-t td{padding:8px 3px;border:0;border-bottom:1px dashed var(--vien);text-align:center;color:var(--muc);vertical-align:middle}.kn .ph-t th:first-child,.kn .ph-t td:first-child{text-align:left}.kn .ph-t small{display:block;color:var(--muc2);font-size:12px;font-weight:400}.kn .ph-t .sl{font:800 18px/1.1 var(--KH);color:var(--xanh);background:var(--kem);white-space:nowrap}.kn .ph-t .kv{color:var(--xanh);font:800 15.5px var(--KH);background:var(--xanhn);padding:5px 8px}';
css += '.kn .h-tim{width:100%;border:1.5px solid var(--vien);border-radius:14px;background:#fff;padding:14px;font-size:17px;margin:0 0 12px;color:var(--muc);outline:none;font-family:inherit;-webkit-appearance:none}.kn .h-tim:focus{border-color:var(--xanh)}.kn .h-tit{font:800 18px/1.2 var(--KH);color:var(--xanh);margin:18px 2px 8px}.kn .h-tit.d{color:var(--do)}.kn .h-tit:first-child{margin-top:0}.kn .h-gr{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:620px){.kn .h-gr{grid-template-columns:repeat(4,1fr)}}.kn .h-gr button{position:relative;border:0;background:var(--the);border-radius:18px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:14px 8px;text-align:center;min-height:136px}.kn .h-gr i{font-style:normal;font-size:54px;line-height:1.3;display:block;height:76px}.kn .h-gr i svg{width:76px;margin-top:-4px}.kn .h-gr b{font:800 19px/1.2 var(--KH);display:block;color:var(--muc)}.kn .h-gr u{position:absolute;top:9px;right:9px;background:var(--xanh);color:#fff;border-radius:99px;padding:2px 10px;font-size:14px;font-weight:700;text-decoration:none}.kn .h-gr u.d{background:var(--do)}.kn .h-lui{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;padding:2px 0 12px;text-align:left}.kn .h-lui i{font:700 27px/44px system-ui;width:46px;height:46px;border-radius:50%;background:var(--the);box-shadow:0 2px 12px rgba(44,36,24,.08);text-align:center;flex:none;color:var(--xanh)}.kn .h-lui b{font:800 22px/1.2 var(--KH);color:var(--xanh)}.kn .h-lui.d b{color:var(--do)}.kn .h-m{display:flex;align-items:center;gap:9px;background:var(--the);border:2.5px solid transparent;border-radius:16px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:9px 10px;margin-bottom:9px}.kn .h-m.co{border-color:var(--xanh)}.kn .h-m.la{border-color:var(--do)}.kn .h-m em{font-style:normal;font-size:33px;line-height:1;flex:none;width:38px;text-align:center}.kn .h-m>span{flex:1;min-width:0}.kn .h-m b{font:800 18px/1.2 var(--KH);display:block;color:var(--muc)}.kn .h-m small{font-size:13.5px;color:var(--muc2);display:block}.kn .h-m small strong{color:var(--xanh);font-size:16px}.kn .h-m small .am{color:var(--do)}.kn .h-m.la small{color:var(--do);font-weight:700}.kn .h-so{display:flex;align-items:center;gap:6px;flex:none;background:#fff;border:2px solid var(--vien);border-radius:14px;padding:2px 10px 2px 4px;width:132px}.kn .h-so:focus-within{border-color:var(--xanh)}.kn .h-so input{border:0;background:none;outline:none;width:100%;min-width:0;text-align:right;font:800 30px/1.45 var(--KH);color:var(--xanh);padding:0}.kn .xu .h-so input{color:var(--do)}.kn .xu .h-m.co{border-color:var(--do)}.kn .h-so input::placeholder{color:#D8CDB2}.kn .h-so i{font-style:normal;font-weight:600;font-size:14px;color:var(--muc2)}.kn .h-m>u{text-decoration:none;font:800 24px/1 var(--KH);color:var(--do);min-width:20px;text-align:center}.kn .h-m .l1,.kn .h-m .t1{border:0;border-radius:14px;height:54px;flex:none;touch-action:manipulation;-webkit-user-select:none;user-select:none}.kn .h-m .l1{background:var(--do);color:#fff;font-size:18px;font-weight:700;padding:0 14px}.kn .h-m .t1{background:var(--nen);font-size:26px;width:46px;padding:0}.kn .h-dv{display:inline-flex;background:var(--nen);border-radius:12px;padding:3px;margin-top:6px}.kn .h-dv button{border:0;background:none;border-radius:9px;padding:8px 11px;font-size:15px;font-weight:700;color:var(--muc2)}.kn .h-dv .chon{background:var(--xanh);color:#fff}.kn .h-luu .kn-b{font-size:19px;padding:17px}.kn .xu .h-luu .kn-b{background:var(--do)}.kn .h-hn{text-align:right;font:800 17px/1.2 var(--KH);color:var(--xanh);white-space:nowrap}.kn .h-hn.d{color:var(--do)}.kn-dim{position:fixed;inset:0;background:rgba(44,36,24,.5);display:flex;align-items:flex-end;justify-content:center;z-index:45}.kn-dim>div{background:var(--nen);width:100%;max-width:560px;border-radius:24px 24px 0 0;padding:18px 16px 24px}.kn-dim h2{font:800 21px/1.2 var(--KH);color:var(--do);margin:0 0 10px}';
var st = document.createElement('style'); st.textContent = css.replace(/background:#fff(?![0-9a-f])/gi, 'background:var(--tr,#fff)').replace(/([;{])color:#fff(?![0-9a-f])/gi, '$1color:var(--tr,#fff)'); document.head.appendChild(st);

function kd(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim(); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function so(n){ return n===''||n==null||isNaN(n) ? '' : String(Math.round(n*100)/100).replace('.',','); }
function num(v){ v = String(v==null?'':v).trim().replace(',','.'); return v==='' || !isFinite(+v) ? '' : +v; }
function dv(s){ s = String(s||''); return s.length > 1 && s === s.toUpperCase() ? s.toLowerCase() : s.charAt(0).toLowerCase() + s.slice(1); }
function hn(){ return new Date(Date.now()+7*3600e3).toISOString().slice(0,10); }
function dm(s){ return String(s||'').slice(8,10)+'/'+String(s||'').slice(5,7); }
function ten(t){ t = String(t||'').replace(/\s*\(Giá thường\)/i,''); return t === t.toUpperCase() && /[A-ZÀ-Ỹ]{2}/.test(t) ? t.charAt(0) + t.slice(1).toLowerCase() : t; }
function ma(p){ return p + hn().replace(/-/g,'') + Math.random().toString(36).slice(2,7).toUpperCase(); }
function dvk(s){ var d = kd(s).replace(/\./g,''); if (/^(kg|ky|ki|kilo)$/.test(d)) return 'kg'; if (/^(trai|qua)$/.test(d)) return 'qua'; if (/^(vi|vy)$/.test(d)) return 'vi'; return d; }
function tok(s){ return kd(String(s||'').replace(/\(.*?\)/g,' ')).replace(/[^a-z0-9 ]/g,' ').split(' ').filter(function(w){ return w.length >= 2; }); }
var PV = ['nuoc','trang','bb'], BP = { bep:'Bếp', pv:'Phục vụ', tn:'Thu ngân' }, LOAI = { nhap:'Nhập', lam:'Nhập', xuat:'Xuất', kiem:'Kiểm kê' };
function goiK(k){ return String(k||'').replace(/\s*\(gia thuong\)$/, ''); }
function laPV(x){ return PV.indexOf(x.nhom) >= 0 || /tiger|sai gon|bia/.test(x.k); }

function taoKho(o){   // o = { api(name, body) → Promise, toast(msg, ms), vai(), gm, ra() }   gm = giao diện mới (khogam.css), chỉ Sổ Quán; ra = nút thoát khỏi màn kho
  var D = null, dang = null, lsk = 'gam_km_dau';
  /* Gom lệnh đọc (31/12/2026): mở kho cần 6 bảng số, gọi chung một lần cho máy chủ khỏi nghẽn lúc đầu ca và màn hình chỉ vẽ một lần. */
  var GOM = { nv_km_dau:1, nv_ke:1, nv_ke_goi:1, nv_nuoc:1, nv_chai:1, nv_cg:1 }, GM = null, gomTat = !!o.chu, apiG = o.api, SAN = null, luotNg = 0;
  function apiGom(n, b){
    if (!GOM[n]) SAN = null;   // vừa ghi gì đó thì số tải sẵn không còn đúng, phải hỏi lại máy chủ
    if (gomTat || !GOM[n] || Object.keys(b || {}).some(function(k){ return b[k]; })) return apiG(n, b);
    if (SAN && SAN.p[n] && Date.now()-SAN.luc < 20000) { var p = SAN.p[n]; delete SAN.p[n]; return p; }   // mở kho lúc đang tải sẵn: dùng luôn, khỏi gọi lần nữa
    if (!GM) { GM = { ds:[], p:{}, x:{} }; setTimeout(function(){ var g = GM; GM = null; guiGom(g); }, 0); }
    var g = GM; if (!g.p[n]) { g.ds.push(n); g.p[n] = new Promise(function(ok, no){ g.x[n] = [ok, no]; }); } return g.p[n];
  }
  function guiGom(g){
    var ng = luotNg, le = function(){ g.ds.forEach(function(n){ apiG(n, {}).then(g.x[n][0], g.x[n][1]); }); }; if (g.ds.length < 2) return le();
    apiG('nv_km_mo', { ds:g.ds }).then(function(j){ if (ng !== luotNg) j = { k:{} }; g.ds.forEach(function(n){ var r = j.k && j.k[n]; if (r && !r.loi) g.x[n][0](r); else g.x[n][1](new Error(r && r.loi || 'Chưa tải được')); }); },
      function(e){ if (/Không có lệnh/.test(e && e.message)) { gomTat = true; return le(); } g.ds.forEach(function(n){ g.x[n][1](e); }); });
  }
  o = Object.assign({}, o, { api:apiGom });
  function nho(){ try { var c = JSON.parse(localStorage.getItem(lsk) || 'null'); return c && c.items ? c : null; } catch(e){ return null; } }
  function tai(lai){ if (dang) return dang; if (D && !lai) return Promise.resolve(D);
    dang = o.api('nv_km_dau', {}).then(function(j){ dang = null; try { localStorage.setItem(lsk, JSON.stringify(j)); } catch(e){} D = apQ(j); return D; }, function(e){ dang = null; throw e; }); return dang; }
  function sau(){ return D || nho(); }
  function gm(d, t){ var k = kd(t); return d.items.filter(function(x){ return x.k === k; })[0] || null; }

  /* ===== khung "Nhập kho" dưới hóa đơn ===== */
  function ghepCua(d, ten0, dv0){
    var M = d._gh || (d._gh = {}); if (!d._ghN) { d._ghN = 1; d.ghep.forEach(function(g){ M[g[0]] = g; }); }
    var k = kd(ten0), g = M[k + '|' + dvk(dv0)];
    if (!g && !dvk(dv0)) { var kk = Object.keys(M).filter(function(z){ return z.indexOf(k + '|') === 0; }); if (kk.length === 1 || kk.every(function(z){ return M[z].length === 1; }) && kk.length) g = M[kk[0]]; }
    if (g) return g.length === 1 ? { bo:1 } : g[3] ? { kho:g[1], hs:g[2], bep:1 } : { kho:g[1], hs:g[2] };
    var a = tok(ten0), best = null, n = 0; if (!a.length) return null;
    d.items.forEach(function(x){ var b = tok(x.t); if (b.length && b.every(function(w){ return a.indexOf(w) >= 0; }) && a.length - b.length <= 1 && dvk(x.dv) === dvk(dv0)) { n++; if (!best || b.length > tok(best.t).length) best = x; } });
    return best ? { kho:best.t, hs:1, doan:1 } : null;
  }
  function tay(d, t){ return !!t && (d.tay || []).indexOf(goiK(kd(t))) >= 0; }   // món bếp, phục vụ đếm rồi tự nhập
  function tron(v, it){ return it && kd(it.dv) === 'con' ? Math.max(1, Math.round(v)) : v; }   // gà mua theo ký → số con chẵn
  function khung(el, dong, giu, doi){   // giu: {key: {kho, hs, bo}} – lựa chọn tay của lần này; dong: [{ten, sl, dv}]
    var d = sau(); el.classList.add('kn'); if (!d) { el.innerHTML = '<div class="kn-nt">Đang tải danh sách kho…</div>'; tai().then(function(){ if (el.isConnected) { khung(el, dong, giu, doi); if (doi) doi(); } }).catch(function(e){ el.innerHTML = '<div class="kn-nt r">Chưa tải được kho: '+esc(e.message)+'. Vẫn lưu hóa đơn được, chỉ chưa nhập kho.</div>'; }); return null; }
    if (!D && !dang) tai().then(function(){ if (el.isConnected) { if (doi) doi(); else khung(el, dong, giu, doi); } }).catch(function(){});   // đang dùng bản lưu trên máy → lấy bản mới rồi vẽ lại
    var vao = [], ko = [], moi = [], tuoi = [];
    dong.forEach(function(x){ if (!x.ten) return; var k = kd(x.ten)+'|'+dvk(x.dv), g = giu[k] || ghepCua(d, x.ten, x.dv), z = { x:x, k:k, g:g }; (!g ? moi : g.bo ? ko : g.bep || tay(d, g.kho) ? tuoi : vao).push(z); });
    var sel = function(z){ var by = {}; d.items.forEach(function(i){ (by[i.nhom] = by[i.nhom] || []).push(i); }); return '<select class="kn-in" data-ch="'+esc(z.k)+'" style="margin:6px 0 0"><option value="">Chọn món trong kho…</option>'+d.nhomDs.filter(function(g){ return by[g.id]; }).map(function(g){ return '<optgroup label="'+esc(g.ten)+'">'+by[g.id].slice().sort(function(a,b){ return a.t.localeCompare(b.t,'vi'); }).map(function(i){ return '<option value="'+esc(i.t)+'"'+(z.g && z.g.kho===i.t ? ' selected' : '')+'>'+esc(ten(i.t))+' ('+esc(dv(i.dv))+')</option>'; }).join('')+'</optgroup>'; }).join('')+'</select>'; };
    var daT = function(z){ return ((((d.hai || {}).tay) || {})[goiK(kd(z.g.kho))] || []).slice(-1)[0]; };
    var rVao = function(z){ var it = gm(d, z.g.kho), dK = it ? dv(it.dv) : '', sl = num(z.x.sl), q = sl === '' ? '' : tron(sl * z.g.hs, it), sua = z.g.sua;
      return '<div class="kn-r" style="flex-wrap:wrap"><span class="kn-n"><b>'+esc(ten(z.g.kho))+(z.g.doan ? ' <span class="kn-t y">app đoán</span>' : '')+'</b><small>hóa đơn: '+esc(z.x.ten)+' '+so(sl)+' '+esc(z.x.dv||'')+'</small>'+(daT(z) ? '<small style="color:var(--do)">Phục vụ đã nhập '+so(daT(z)[1])+' ngày '+dm(daT(z)[0])+', lần này chỉ ghi tiền</small>' : '')+'</span><span class="xa" style="font:800 17px var(--KH)">'+(q === '' ? '?' : '+'+so(q))+' <small style="font:500 12px system-ui">'+esc(dK)+'</small></span><button class="kn-b o s" data-sua="'+esc(z.k)+'" style="padding:5px 9px">✎</button>'+
        (sua ? '<div style="width:100%">'+sel(z)+'<div style="display:flex;gap:8px;align-items:center;margin-top:7px;font-size:14px">1 '+esc(z.x.dv||'đơn vị')+' = <input class="kn-i" data-hs="'+esc(z.k)+'" inputmode="decimal" value="'+so(z.g.hs)+'"> '+esc(dK)+' <button class="kn-b o s" data-bo="'+esc(z.k)+'" style="margin-left:auto">Không vào kho</button></div></div>' : '')+'</div>'; };
    el.innerHTML = '<div class="kn-h">📦 Nhập kho luôn</div>'+
      (moi.length ? '<div class="kn-card" style="background:var(--vangn)">'+moi.map(function(z){ return '<div class="kn-r" style="flex-wrap:wrap"><span class="kn-n"><b>'+esc(z.x.ten)+'</b><small>'+so(num(z.x.sl))+' '+esc(z.x.dv||'')+' · món mới gặp, trả lời 1 lần là app nhớ</small></span><button class="kn-b s" data-vao="'+esc(z.k)+'">Vào kho</button><button class="kn-b o s" data-bo="'+esc(z.k)+'">Không</button></div>'; }).join('')+'</div>' : '')+
      (vao.length ? '<div class="kn-card">'+vao.map(rVao).join('')+'</div>' : !moi.length && !tuoi.length ? '<div class="kn-nt">Hóa đơn này chỉ ghi chi phí, không có món nào vào kho.</div>' : '')+
      (tuoi.length ? '<div class="kn-nt g">🖐 <b>Chỉ ghi tiền, không cộng kho:</b> '+tuoi.map(function(z){ return esc(z.x.ten); }).join(', ')+'. Bếp, phục vụ đếm rồi nhập kho.</div>' : '')+
      (ko.length && vao.length ? '<button class="kn-mo" data-xemko="1">'+ko.length+' món dùng trong ngày, không vào kho '+(giu._mo ? '▴' : '▾')+'</button>' : '')+
      (ko.length && (giu._mo || !vao.length) ? '<div class="kn-card">'+ko.map(function(z){ return '<div class="kn-r"><span class="kn-n"><b>'+esc(z.x.ten)+'</b></span><button class="kn-b o s" data-vao="'+esc(z.k)+'">Vào kho</button></div>'; }).join('')+'</div>' : '');
    var lai = function(){ khung(el, dong, giu, doi); if (doi) doi(); }, tim = function(k){ return moi.concat(vao, ko).filter(function(z){ return z.k === k; })[0]; };
    var on = function(a, f, ev){ [].forEach.call(el.querySelectorAll('['+a+']'), function(b){ b[ev||'onclick'] = function(e){ if (e && e.preventDefault && !ev) e.preventDefault(); f(b.getAttribute(a), b); }; }); };
    on('data-vao', function(k){ giu[k] = { kho:'', hs:1, sua:1, tay:1 }; lai(); }); on('data-bo', function(k){ giu[k] = { bo:1, tay:1 }; lai(); });
    on('data-sua', function(k){ var z = tim(k); giu[k] = Object.assign({}, z.g, { sua: z.g.sua ? 0 : 1, tay:1 }); delete giu[k].doan; lai(); });
    on('data-ch', function(k, b){ var z = tim(k), it = gm(d, b.value); giu[k] = { kho:b.value, hs: it && dvk(it.dv) === dvk(z.x.dv) ? 1 : (z.g && z.g.hs) || 1, sua:1, tay:1 }; lai(); }, 'onchange');
    on('data-hs', function(k, b){ var z = tim(k), v = num(b.value); if (v > 0) { giu[k] = Object.assign({}, z.g, { hs:v, tay:1 }); lai(); } }, 'onchange'); on('data-xemko', function(){ giu._mo = !giu._mo; lai(); });
    var thieu = vao.filter(function(z){ return !z.g.kho; }).length, coSl = vao.filter(function(z){ return z.g.kho && num(z.x.sl) > 0; });
    return { chua: moi.length + thieu, n: coSl.length, kho: coSl.map(function(z){ return { t:z.g.kho, sl: tron(Math.round(num(z.x.sl)*z.g.hs*1000)/1000, gm(d, z.g.kho)) }; }),
      ghepMoi: vao.concat(ko, tuoi).filter(function(z){ return z.g && (z.g.tay || z.g.doan) && (z.g.bo || z.g.kho); }).map(function(z){ return { ten:z.x.ten, dv:z.x.dv||'', kho:z.g.kho||'', hs:z.g.hs||1, bo:z.g.bo ? 1 : 0 }; }) };
  }

  /* ===== màn Kho ===== */
  var V = { tab:'kho', man:'', nha:'', le:{}, hn:null, goi:null, mo:{}, mk:{}, ls:'tat', lb:'', lm:'', lai:'', fs:'', dem:null, bp:'', q:'', x:{}, l:{}, lu:{}, ky:{}, dat:null, moi:'', dx:{}, dbp:'', kk:{}, kkn:'', kq:null, so:null, idX:ma('XK'), idL:ma('NB'), idK:ma('KK'), them:{} }, box = null;
  function mo(el, tab){ box = el; el.classList.add('kn'); if (o.gm) el.classList.add('gm'); if (tab) V.tab = tab; if (!V.bp) V.bp = /bếp/i.test(o.vai()) ? 'bep' : /thu ngân|kế toán/i.test(o.vai()) ? 'tn' : /phục vụ/i.test(o.vai()) ? 'pv' : 'bep';
    D = D || apQ(nho()); ve(); tai(true).then(veNen).catch(function(e){ if (!D) el.innerHTML = '<div class="kn-nt r">Chưa tải được: '+esc(e.message)+'</div>'; else o.toast('Chưa cập nhật được số kho mới: '+e.message, 5000); }); if (V.tab === 'dat') taiDat(); if (V.tab === 'so') { taiSo(); napNgay(); } if (!o.chu) { guiCho(true); guiQ(true); taiKe(); taiGoi(); taiNc(); napCh(); if (o.gm) napCg(); else taiHn(); } }
  function chon(t){ V.tab = t; V.man = ''; V.q = ''; V.dem = null; ve(); window.scrollTo(0,0); if (t === 'dat') taiDat(); if (t === 'so') { taiSo(); napNgay(); } if (t === 'cuoi' || t === 'kho') taiKe(); if (t === 'kho') { taiNc(); napCh(); if (o.gm) napCg(); else taiHn(); } }
  function laPv(){ var v = kd(o.vai()); return /phuc vu/.test(v) && !/bep|quan ly/.test(v); }
  function ve(){
    if (!box || !box.isConnected) return; var a = document.activeElement; if (V.tab !== 'kho' && a && box.contains(a) && a.tagName === 'INPUT') { a.addEventListener('blur', function(){ setTimeout(ve, 30); }, { once:true }); return; }
    if (!D && !(V.tab === 'cuoi' && KE) && !(V.tab === 'so' && o.chu)) { box.innerHTML = '<div class="kn-ld">Đang tải số kho…</div>'; return; }
    if (o.gm) return veG();
    var tabs = [['kho','📦 Nhập, lấy'],['so','🕘 Lịch sử'],['cuoi','🌙 Cuối ngày'],['dat','🛒 Đặt hàng']]; if (D && D.kiem) tabs.push(['kiem','📋 Kiểm kê']);
    if (V.tab === 'kho' && V.man) { box.innerHTML = '<div id="knB"></div>'; return veKho(); }
    box.innerHTML = '<div class="kn-w" style="padding:2px 0 10px">'+tabs.map(function(t){ return '<button class="kn-c'+(V.tab===t[0]?' on':'')+'" style="padding:8px 12px" data-t="'+t[0]+'">'+t[1]+(t[0] === 'kiem' ? soCho() : '')+'</button>'; }).join('')+'</div><div id="knB"></div>';
    on('[data-t]', function(b){ chon(b.getAttribute('data-t')); });
    ({ kho:veKho, cuoi:veKe, dat:veDat, kiem:veKiem, so:veSo }[V.tab] || veKho)();
  }
  function B(){ return box.querySelector('#knB'); }
  function on(s, f, ev){ [].forEach.call(box.querySelectorAll(s), function(b){ b[ev||'onclick'] = function(){ f(b); }; }); }
  function goc(){ return D.ngayGoc ? '<p style="font-size:12px;color:var(--muc2);margin:0 0 8px;text-align:center">Số kho cuối ngày '+dm(D.ngayGoc)+', cộng trừ phiếu nhập xuất sau ngày đó.</p>' : ''; }
  function timO(){ return '<input class="kn-in" id="knQ" placeholder="'+(o.gm ? '' : '🔍 ')+'Tìm hoặc thêm món khác" value="'+esc(V.q)+'">'; }
  function ganTim(veLai){ var i = box.querySelector('#knQ'); if (!i) return; i.oninput = function(){ V.q = i.value; veLai(); var n = box.querySelector('#knQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }; }

  /* ===== 🧂 LẤY ĐỒ (24/12/2026): bấm "Lấy 1" là kho trừ liền, ghi tên người đang đăng nhập =====
     Bấm nhanh nhiều lần thì gom lại gửi 1 phiếu; mất mạng thì giữ trên máy, tự gửi lại (mỗi phiếu có mã riêng nên không ghi trùng). */
  var KE = null, duoi = /quanly/.test(location.pathname) ? '_ql' : '', lke = 'gam_ke'+duoi, lcho = 'gam_ke_cho'+duoi, CHO = [], hen = null, dangGui = false, keLan = 0, keTin = null, dayCho = 0;
  try { KE = JSON.parse(localStorage.getItem(lke) || 'null'); CHO = JSON.parse(localStorage.getItem(lcho) || '[]') || []; CHO.forEach(function(c){ c.gui = 1; }); } catch(e){ KE = null; CHO = []; }
  function r3(v){ return Math.round(v*1000)/1000; }
  function giuCho(){ try { localStorage.setItem(lcho, JSON.stringify(CHO)); if (KE) localStorage.setItem(lke, JSON.stringify(KE)); } catch(e){} }
  function choToi(){ return KE ? CHO.filter(function(c){ return c.ten === KE.ten; }) : []; }
  function taiKe(){ if (o.chu) return; if (CHO.length && KE && choToi().length) { guiCho(); return; } var lan = ++keLan;
    o.api('nv_ke', {}).then(function(j){ if (lan !== keLan || choToi().length || dayCho) return; KE = j; giuCho(); veNen(); guiCho(true); }).catch(function(e){ if ((V.tab !== 'cuoi' && V.tab !== 'kho') || !box || !box.isConnected) return; if (!KE && V.tab === 'cuoi') { if (B()) B().innerHTML = '<div class="kn-nt r">Chưa tải được: '+esc(e.message)+'</div>'; } else o.toast('Chưa cập nhật được số mới: '+e.message, 4000); }); }
  function mk(id){ return KE.ds.filter(function(m){ return m.id === id; })[0]; }
  function hien(m){ var d = 0; choToi().forEach(function(c){ if (c.ke === m.id) d += c.op === 'lay' ? c.sl : -c.sl; }); return { con: m.con == null ? null : Math.max(0, r3(m.con-d)), ton: m.ton == null ? null : r3(m.ton-d), toi: r3(m.toi+d) }; }
  function apDung(c){ var m = mk(c.ke); if (!m) return; var d = c.op === 'lay' ? c.sl : -c.sl; if (m.con != null) m.con = Math.max(0, r3(m.con-d)); if (m.ton != null) m.ton = r3(m.ton-d); m.toi = Math.max(0, r3(m.toi+d)); tinhCan(m); }
  function tinhCan(m){ var c = m.con == null || !(m.muc > 0) ? 0 : r3(m.muc-m.con); m.can = c <= 0 ? 0 : m.loc > 0 ? r3(Math.floor(c/m.loc+1e-9)*m.loc) : c; }
  function bam(id, op){ var m = mk(id), b = m.buoc || 1, c = null, h = hien(m); if (op === 'tru') { b = Math.min(b, h.toi); if (!(b > 0)) return; }
    CHO.forEach(function(x){ if (x.ke === id && !x.gui && x.ten === KE.ten) c = x; }); keLan++;
    if (c && c.op === op) c.sl = r3(c.sl+b); else if (c && op === 'tru' && c.sl >= b) { c.sl = r3(c.sl-b); if (!c.sl) CHO.splice(CHO.indexOf(c), 1); } else if (c && op === 'lay' && c.sl >= b) { c.sl = r3(c.sl-b); if (!c.sl) CHO.splice(CHO.indexOf(c), 1); } else CHO.push({ op:op, id:ma(op === 'lay' ? 'KE' : 'KT'), ke:id, sl:b, ten:KE.ten });
    keTin = { id:id, op:op, truoc:h.ton, sl:b }; giuCho(); clearTimeout(hen); hen = setTimeout(guiCho, 1300); try { if (navigator.vibrate) navigator.vibrate(15); } catch(e){} capLay(id); }
  function guiCho(im){ if (dangGui || o.chu || !KE) return; clearTimeout(hen); var c = choToi()[0]; if (!c) return; dangGui = true; c.gui = 1; giuCho();
    var het = function(){ dangGui = false; CHO = CHO.filter(function(x){ return x !== c; }); giuCho(); };
    o.api(c.op === 'lay' ? 'nv_ke_lay' : 'nv_ke_tru', { id:c.id, ke:c.ke, sl:c.sl }).then(function(){ apDung(c); het(); if (choToi().length) guiCho(); else { if (o.gm) { soMoi(); taiMoi(); } veNen(); hen = setTimeout(taiKe, 6000); } })
      .catch(function(e){ dangGui = false; if (/không có trong phần|Sai mã|Số lượng/.test(e.message)) { het(); o.toast('Chưa ghi được: '+e.message, 7000); veNen(); return; } if (!im) o.toast('Mạng yếu, app giữ lại và tự gửi sau. Đừng bấm lại nhé', 5000); hen = setTimeout(function(){ guiCho(true); }, 6000); }); }
  if (!o.chu) { document.addEventListener('visibilitychange', function(){ if (KE && choToi().length) guiCho(true); guiQ(true); }); window.addEventListener('online', function(){ guiCho(true); guiQ(true); }); }
  function gioNay(){ return new Date(Date.now()+7*3600e3).toISOString().slice(11,16); }
  function tenM(m){ return ten(m.nhan || m.t).replace(/^sate$/i, 'Sa tế').replace(/^Mắm nêm chai.*/i, 'Mắm nêm'); }
  function veKe(){ if (!KE) { B().innerHTML = '<div class="kn-ld">Đang tải…</div>'; return; } veCuoi(B()); }
  function veCuoi(el){
    if (V.dem) return veDem(el);
    var co = KE.ds.filter(function(m){ return m.con != null; }), x = {}; KE.xong.forEach(function(e){ (x[e.ke] = x[e.ke] || []).push(e); });
    var can = co.filter(function(m){ return m.can > 0; }), roi = co.filter(function(m){ return !m.can && x[m.id]; }), du = co.filter(function(m){ return !m.can && !x[m.id]; }), n = can.length+roi.length, cho = choToi().length || V.dang;
    var khu = {}; KE.khu.forEach(function(k){ khu[k.id] = k; });
    var dong = function(m){ var e = x[m.id] && x[m.id][x[m.id].length-1], ok = !m.can; return '<div class="kn-r"><span class="ke-g">Lấy '+so(ok ? e.sl : m.can)+'<small>'+esc(dv(m.dv))+'</small></span><span class="kn-n"><b>'+esc(tenM(m))+(khu[m.khu] && khu[m.khu].bp === 'pv' && KE.bp !== 'pv' ? ' <span class="kn-t y">Phục vụ</span>' : '')+'</b><small>'+(ok ? 'kệ đủ '+so(m.con) : 'kệ còn '+so(m.con)+' / '+so(m.muc)+(m.ton != null && m.ton <= 0 ? ' · <span class="do">kho ghi hết, báo đặt thêm</span>' : ''))+'</small>'+(ok ? '<small class="xa">'+esc(e.nguoi)+' đã lấy '+esc(e.gio)+'</small>' : '')+'</span><button class="ke-ck'+(ok ? ' on' : '')+'" '+(ok ? (e.nguoi === KE.ten && !dayCho ? 'data-bo="'+e.id+'"' : 'disabled') : 'data-ck="'+m.id+'"')+(cho ? ' disabled' : '')+'>'+(ok ? '✓' : '')+'</button></div>'; };
    el.innerHTML = !co.length ? '<div class="kn-nt">Chưa món nào có mức để đủ. Anh Đạt đặt trong Điều hành → Kho → Kệ bếp.</div>' :
      (n ? '<div class="kn-nt"><b>'+(gioNay() >= KE.gio ? 'Tới giờ lấy đồ cuối ngày.' : 'Cần lấy cho kệ đầy lại.')+'</b> Vô kho lấy đủ số dưới đây, lấy món nào tick món đó. Kho đã trừ lúc bấm lấy, tick ở đây không trừ nữa.</div><b style="font-size:14px">Đã lấy '+roi.length+' / '+n+' món</b><div class="ke-bar"><i style="width:'+Math.round(roi.length/n*100)+'%"></i></div><div class="kn-card">'+can.map(dong).join('')+roi.map(dong).join('')+'</div>' : '<div class="kn-nt g">Kệ đang đủ hết, khỏi lấy gì thêm.</div>')+
      (du.length && n ? '<p style="text-align:center;font-size:13px;color:var(--muc2);margin:0 0 10px">Còn đủ, khỏi lấy: '+du.map(function(m){ return esc(tenM(m)); }).join(', ')+'</p>' : '')+
      '<div class="kn-ft" style="display:flex;gap:8px"><button class="kn-b o" id="keDem" style="flex:1">'+(o.gm ? '' : '✎ ')+'Đếm lại</button>'+(can.length ? '<button class="kn-b" id="keHet" style="flex:2"'+(cho ? ' disabled' : '')+'>'+(V.dang ? 'Đang lưu…' : 'Đã lấy đủ hết')+'</button>' : '')+'</div>';
    if (o.gm) { el.insertAdjacentHTML('beforeend', '<button class="g-nut r" id="gNgay" style="margin-top:14px">Phiếu cả ngày</button>'); on('#gNgay', function(){ V.ls = 'ngay'; V.ngay = ''; chon('so'); }); }
    var gui = function(ds){ var gs = ds.map(function(m){ return { id:ma('KD'), ke:m.id }; }); ds.forEach(function(m,i){ KE.xong.push({ id:gs[i].id, ke:m.id, sl:m.can, gio:gioNay(), nguoi:KE.ten }); m.con = r3(m.con+m.can); tinhCan(m); }); dayCho++; keLan++; giuCho(); veKe(); o.api('nv_ke_day', { ds:gs }).then(function(){ dayCho--; if (!dayCho) { clearTimeout(hen); hen = setTimeout(taiKe, 3000); veNen(); } }).catch(function(e){ dayCho--; loi(e); }); };
    on('[data-ck]', function(b){ gui([mk(b.getAttribute('data-ck'))]); }); on('#keHet', function(){ gui(can); }); on('#keDem', function(){ V.dem = {}; veKe(); });
    on('[data-bo]', function(b){ V.dang = 1; veKe(); o.api('nv_ke_day_bo', { id:b.getAttribute('data-bo') }).then(function(){ return lai('Đã bỏ tick'); }).catch(loi); });
  }
  function lai(t){ return o.api('nv_ke', {}).then(function(j){ V.dang = 0; keLan++; KE = j; giuCho(); o.toast(t); if (V.tab === 'cuoi') ve(); }); }
  function loi(e){ V.dang = 0; if (V.tab === 'cuoi') ve(); o.toast('Chưa lưu được: '+e.message, 6000); taiKe(); }
  function veDem(el){
    var co = KE.ds.filter(function(m){ return m.con != null; });
    el.innerHTML = '<div class="kn-nt">Đếm trên kệ còn thật mấy rồi gõ vào. Ít hơn app là có bạn quên bấm lấy, app tự trừ kho phần thiếu và ghi tên người đếm.</div><div class="kn-card">'+co.map(function(m){ var v = V.dem[m.id]; return '<div class="kn-r"><span class="kn-n"><b>'+esc(tenM(m))+'</b><small>app đang ghi '+so(m.con)+' / '+so(m.muc)+' '+esc(dv(m.dv))+'</small></span><span class="kn-q"><button data-dt="'+m.id+'">−</button><input class="kn-i'+(v != null ? ' co' : '')+'" data-dm="'+m.id+'" inputmode="decimal" value="'+so(v != null ? v : m.con)+'"><button data-dc="'+m.id+'">+</button></span></div>'; }).join('')+'</div><div class="kn-ft" style="display:flex;gap:8px"><button class="kn-b o" id="keTh" style="flex:1">Thôi</button><button class="kn-b" id="keLu" style="flex:2"'+(V.dang || choToi().length ? ' disabled' : '')+'>Lưu số đếm</button></div>';
    var dat = function(id, v){ if (v === '' || v < 0) return; V.dem[id] = r3(v); }, i = function(id){ var m = mk(id); return V.dem[id] != null ? V.dem[id] : m.con; };
    on('[data-dt]', function(b){ var t = b.getAttribute('data-dt'); dat(t, Math.max(0, i(t)-1)); veKe(); }); on('[data-dc]', function(b){ var t = b.getAttribute('data-dc'); dat(t, i(t)+1); veKe(); }); on('[data-dm]', function(b){ dat(b.getAttribute('data-dm'), num(b.value)); b.classList.add('co'); }, 'oninput');
    on('#keTh', function(){ V.dem = null; veKe(); }); on('#keLu', function(b){ var ds = Object.keys(V.dem).filter(function(k){ return V.dem[k] !== mk(k).con; }).map(function(k){ return { ke:k, con:V.dem[k] }; }); if (!ds.length) { V.dem = null; veKe(); o.toast('Số trên kệ khớp hết'+(o.gm ? '' : ' 👍')); return; }
      V.dang = 1; b.disabled = true; b.textContent = 'Đang lưu…'; V.demId = V.demId || ma('DM'); o.api('nv_ke_dem', { id:V.demId, ds:ds }).then(function(){ V.dem = null; V.demId = ''; return lai('Đã lưu số đếm ✓'); }).catch(loi); });
  }


  /* ===== 📦 NHẬP, LẤY (25/12/2026) =====
     Ô hình to, bấm vào là gõ số. Danh sách "Nhập vào" lấy từ máy chủ (KM_NT): đó là các món hóa đơn KHÔNG cộng kho nữa.
     Số kho tải ngầm xong chỉ thay chữ "Kho còn", không vẽ lại màn, nên không nhảy số lúc đang gõ. */
  var CG = window.TuCG && !o.chu ? TuCG.tao({ api:o.api, toast:o.toast, gm:o.gm, nha:o.gm ? nha : null, gui:o.gm && !o.chu ? function(api, b, chu, x){ themQ({ api:api, b:b, chu:chu, x:x }); } : null, cho:function(){ return qToi().filter(function(c){ return c.x; }); }, xongLay:function(chu, dong){ xongG('x', [dong], chu); }, xong:function(j){ if (D) D.cgXin = j.xin.length; } }) : null;
  function vaiG(){ var v = kd(o.vai()); return /quan ly/.test(v) ? 'ql' : /thu ngan|ke toan/.test(v) ? 'tn' : laPv() ? 'pv' : 'bep'; }
  function nha(){ var v = vaiG(); return v === 'pv' || v === 'bep' ? v : V.nha || (o.gm ? 'pv' : 'bep'); }
  function theoK(k){ return D.items.filter(function(x){ return goiK(x.k) === k; })[0] || null; }
  function nhomN(){ return (D.nt || []).filter(function(g){ return g.bp === nha(); }); }
  function monN(k){ var r = null; (D.nt || []).forEach(function(g){ g.m.forEach(function(m){ if (m[0] === k) r = m; }); }); var it = theoK(k); if (!it) return null; r = r || [k, '', hinhM(k)]; return { k:k, it:it, ten:r[1] || ten(it.t), ic:r[2], x:r[3] || {}, dv:dv(it.dv) }; }
  function hinhM(k){ var a = [[/trung/,'🥚'],[/muc/,'🦑'],[/^nem/,'🍢'],[/^cha( |$)/,'🍥'],[/^moc/,'🍡'],[/sun|xuong/,'🦴'],[/^hen/,'🐚'],[/^ga /,'🐔'],[/vit/,'🦆'],[/^bo /,'🥩'],[/heo|thit/,'🐷'],[/^ca /,'🐟'],[/hat nem|bot ngot/,'🧂'],[/dau an/,'🫗'],[/dau phong|dau /,'🥜'],[/giay|khan/,'🧻'],[/nuoc rua|rua chen|xa phong|lau san/,'🧴'],[/sua/,'🥛'],[/bot/,'🌾'],[/duong/,'🍬'],[/muoi/,'🧂'],[/ot|sate/,'🌶️'],[/toi|hanh/,'🧄'],[/mi( |$)|bun|mien/,'🍜'],[/gao|xoi/,'🍚'],[/bao|tui|hop|ly|to |muong|dua/,'🛍️'],[/chao|bo$/,'🫙'],[/mam|nuoc|giam|tuong|dau hao/,'🍶']]; for (var i = 0; i < a.length; i++) if (a[i][0].test(k)) return a[i][1]; return '📦'; }
  function keNha(){ return KE ? KE.khu.filter(function(k){ return k.bp === nha() && KE.ds.some(function(m){ return m.khu === k.id; }); }) : []; }
  function tenKhu(k){ return k.bp === 'pv' && kd(k.ten) === 'phuc vu' ? 'Mắm nêm, muối chấm' : k.ten.replace(' · ', ', '); }
  function icKhu(k){ return k.bp === 'pv' && kd(k.ten) === 'phuc vu' ? '🧂' : k.ico || '🧂'; }
  function lkDs(){ var tk = {}; (D.nt || []).forEach(function(g){ if (g.bp === 'pv') g.m.forEach(function(m){ tk[m[0]] = tk[m[0]+' (gia thuong)'] = 1; }); }); ((KE && KE.ds) || []).forEach(function(m){ tk[kd(m.t)] = 1; }); return D.items.filter(function(x){ return !tk[x.k] && !laPV(x) && !/^(chan|rut) (sa|thai)$/.test(x.k) && ((x.nG > 0 && x.nB <= x.nG) || V.x[goiK(x.k)]); }).sort(function(a,b){ return b.nG - a.nG || a.t.localeCompare(b.t,'vi'); }); }
  function kho1(M){ return M === 'x' ? V.x : V.l; }
  function thung(m, M){ return M !== 'x' && m.x.th && !V.le[m.k]; }
  function soM(m, M){ var v = String(kho1(M)[m.k] || '').trim(); if (v === '') return 0; v = num(v); if (!(v > 0)) return NaN; if (thung(m, M)) v = v*m.x.th; return dvk(m.dv) === 'kg' && v >= 100 ? r3(v/1000) : r3(v); }
  function lan(m){ var g = V.goi && (V.goi[m.it.k] || [])[0]; return g ? +g[0] : 0; }
  function la(m, M){ var v = soM(m, M); return v !== v || (M === 'x' ? v > m.it.ton : (lan(m) && v > lan(m)*4) || (v > 1000 && dvk(m.dv) !== 'gam')); }
  function chuM(m, v, M){ return thung(m, M) ? so(r3(v/m.x.th))+' thùng' : so(v)+' '+m.dv; }
  function conM(m, M){ var v = soM(m, M); if (v !== v) return 'Số chưa đúng'; if (la(m, M)) return M === 'x' ? 'Kho ghi còn '+so(m.it.ton) : 'Số lớn quá?'; if (v && thung(m, M)) return '= <strong>'+so(v)+'</strong> '+esc(m.dv); if (v && m.x.r) return '= <strong>'+so(v*m.x.r)+'</strong> '+esc(m.x.rd); if (v && dvk(m.dv) === 'kg' && num(kho1(M)[m.k]) >= 100) return '= <strong>'+so(v)+'</strong> kg'; if (o.gm) return conG(m.it, m.dv); return 'Kho còn <strong'+(m.it.ton <= 0 ? ' class="am"' : '')+'>'+so(m.it.ton)+'</strong> '+esc(m.dv); }
  /* bánh đa, sữa chua: bấm nhập hoặc chờ hóa đơn. Hóa đơn hôm nay đã vào rồi thì khóa ô nhập, khỏi nhập chồng. */
  function hdVao(m){ return ((((D && D.hai) || {}).hd || {})[m.k] || []).filter(function(a){ return a[0] === hn(); })[0]; }
  function chuHai(g){ if (!(D && D.hai) || !g.m.some(function(x){ return x[3] && x[3].hd; })) return ''; var t = []; g.m.forEach(function(x){ var y = x[3] && x[3].hd && monN(x[0]); if (y && !hdVao(y)) t.push(y.ten); }); if (!t.length) return '';
    return '<p class="g-ncg">'+esc(t.join(', '))+': hóa đơn chưa có thì bấm nhập luôn. Mai thu ngân lưu hóa đơn, app không cộng thêm lần nữa.</p>'; }
  function hangM(m, M){ if (M !== 'x' && m.x.hd && (!(D && D.hai) || hdVao(m))) return o.gm ? '<div class="g-d tu"><span><b>'+esc(m.ten)+'</b><small>'+conG(m.it, m.dv)+'</small></span><span class="g-tu">'+(hdVao(m) ? 'Hóa đơn hôm nay<br>đã vào '+so(hdVao(m)[1])+' '+esc(m.dv) : 'Thu ngân nhập<br>hóa đơn là tự vào')+'</span></div>' : '<div class="h-m"><em>'+m.ic+'</em><span><b>'+esc(m.ten)+'</b><small>Tự vào kho theo hóa đơn. Kho còn '+so(m.it.ton)+' '+esc(m.dv)+'</small></span></div>'; var v = soM(m, M); if (o.gm) return hangMG(m, M, v); return '<div class="h-m'+(v ? (la(m, M) ? ' la' : ' co') : '')+'" data-hm="'+esc(m.k)+'"><em>'+m.ic+'</em><span><b>'+esc(m.ten)+'</b><small data-con="1">'+conM(m, M)+'</small>'+(M !== 'x' && m.x.th ? '<span class="h-dv">'+[['','thùng'],['1',m.dv]].map(function(u){ return '<button type="button" data-dvn="'+esc(m.k)+'" data-le="'+u[0]+'" class="'+(!!V.le[m.k] === !!u[0] ? 'chon' : '')+'">'+esc(u[1])+'</button>'; }).join('')+'</span>' : '')+'</span><span class="h-so"><input inputmode="decimal" autocomplete="off" data-so="'+esc(m.k)+'" data-mm="'+(M || '')+'" placeholder="0" aria-label="Số '+esc(m.ten)+'" value="'+esc(kho1(M)[m.k] || '')+'"><i>'+(thung(m, M) ? 'thùng' : esc(m.dv))+'</i></span></div>'; }
  function hangL(m){ var h = hien(m), b = m.buoc || 1; if (o.gm) return hangLG(m, h); return '<div class="h-m" data-hl="'+m.id+'"><em>'+hinhM(kd(m.nhan || m.t))+'</em><span><b>'+esc(tenM(m))+'</b><small>'+(h.ton == null ? 'Chưa có số kho' : 'Kho còn <strong'+(h.ton <= 0 ? ' class="am"' : '')+'>'+so(h.ton)+'</strong> '+esc(dv(m.dv)))+'</small></span>'+(h.toi > 0 ? '<button class="t1" data-tra="'+m.id+'" aria-label="Bấm nhầm, trả lại '+so(b)+' '+esc(tenM(m))+'">−</button><u>'+so(h.toi)+'</u>' : '')+'<button class="l1" data-lay1="'+m.id+'">Lấy '+so(b)+'</button></div>'; }
  function ganL(g){ if (o.gm) return ganLG(g); [].forEach.call(g.querySelectorAll('[data-lay1]'), function(b){ b.onclick = function(){ bam(b.getAttribute('data-lay1'), 'lay'); }; }); [].forEach.call(g.querySelectorAll('[data-tra]'), function(b){ b.onclick = function(){ bam(b.getAttribute('data-tra'), 'tru'); }; }); }
  function capLay(id){ if (V.tab !== 'kho') return; [].forEach.call(box.querySelectorAll('[data-hl="'+id+'"]'), function(e){ if (o.gm) { e.querySelector('small').innerHTML = conLG(mk(id), hien(mk(id))); return; } var t = document.createElement('div'); t.innerHTML = hangL(mk(id)); var n = t.firstChild; e.parentNode.replaceChild(n, e); ganL(n); }); }
  function daGo(M){ return Object.keys(kho1(M)).filter(function(k){ return String(kho1(M)[k]).trim() !== ''; }).map(monN).filter(Boolean); }
  function nutL(){ var b = box.querySelector('#hLuu'); if (!b) return; var M = b.getAttribute('data-mm'), a = daGo(M); b.disabled = V.dang || !a.length || a.some(function(m){ var v = soM(m, M); return v !== v; }); if (o.gm) { b.textContent = V.dang ? 'Đang lưu…' : a.length ? (M === 'x' ? 'Lấy ' : 'Lưu ')+a.length+' món' : M === 'x' ? 'Chọn món cần lấy' : 'Điền số lượng'; return; } b.textContent = V.dang ? 'Đang lưu…' : (M === 'x' ? 'Lấy ra' : 'Lưu')+(a.length > 1 ? ' '+a.length+' món' : ''); }
  function capCon(e){ var i = e.querySelector('[data-so]'); if (!i) return; var M = i.getAttribute('data-mm'), m = monN(i.getAttribute('data-so')); if (!m) return; var v = soM(m, M); e.classList.toggle('la', !!v && la(m, M) || v !== v); e.classList.toggle('co', !!v && !la(m, M)); e.querySelector('[data-con]').innerHTML = conM(m, M); }
  function nutH(M){ return '<div class="kn-ft h-luu"><button class="kn-b" id="hLuu" data-mm="'+(M || '')+'"></button></div>'; }
  function oG(id, ic, t, n, d){ return '<button data-man="'+esc(id)+'"><i>'+ic+'</i><b>'+esc(t)+'</b>'+(n ? '<u'+(d ? ' class="d"' : '')+'>'+n+'</u>' : '')+'</button>'; }
  function oCg(){ return CG ? oG('cg', TuCG.hinh(), 'Chân gà', vaiG() === 'ql' ? D.cgXin : 0, 1) : ''; }
  function dsNha(){
    var pv = nha() === 'pv', l = (pv ? oCg() : '')+keNha().map(function(k){ return oG('ke:'+k.id, esc(icKhu(k)), tenKhu(k)); }).join('')+(pv ? '' : oG('lk', '📦', 'Món khác', daGo('x').length, 1)),
      n = (pv ? '' : oCg())+nhomN().map(function(g){ return oG('nt:'+g.id, g.ic, g.ten, g.m.filter(function(m){ return String(V.l[m[0]] || '').trim() !== ''; }).length); }).join('');
    return '<div class="h-tit d">Lấy ra</div><div class="h-gr">'+l+'</div><div class="h-tit">Nhập vào</div><div class="h-gr">'+n+'</div>'+dsHn();
  }
  function dsHn(){
    var g = {}, a = []; ((V.hn && V.hn.ds) || []).forEach(function(x){ if (!x.song || !x.sl || (x.loai !== 'xuat' && x.loai !== 'lam') || (x.bp === 'pv' ? 'pv' : 'bep') !== nha()) return; var k = x.loai+x.nguoi+x.t, y = g[k]; if (!y) { y = g[k] = { x:x, sl:0 }; a.push(y); } y.sl = r3(y.sl+x.sl); });
    return a.length ? '<div class="h-tit">Hôm nay</div><div class="kn-card">'+a.slice(0, V.them.hn ? 99 : 6).map(function(y){ var x = y.x, xu = x.loai === 'xuat'; return '<div class="kn-r"><span class="kn-n"><b>'+esc(tenM(x))+'</b><small>'+esc(x.gio)+' '+esc(x.nguoi)+'</small></span><span class="h-hn'+(xu ? ' d' : '')+'">'+(xu ? '−' : '+')+so(y.sl)+' '+esc(dv(x.dv))+'</span></div>'; }).join('')+(a.length > 6 && !V.them.hn ? '<button class="kn-mo" id="hThem">Xem thêm</button>' : '')+'</div>' : '';
  }
  function dsTim(){
    var q = kd(V.q), l = [], n = [], pv = nha() === 'pv', co = {};
    keNha().forEach(function(k){ KE.ds.forEach(function(m){ if (m.khu === k.id && kd(tenM(m)+' '+m.t).indexOf(q) >= 0) l.push(hangL(m)); }); });
    if (!pv) D.items.forEach(function(x){ var k = goiK(x.k); if (l.length < 12 && x.k.indexOf(q) >= 0 && !laPV(x) && !/^(chan|rut) (sa|thai)$/.test(x.k) && !((KE && KE.ds) || []).some(function(m){ return kd(m.t) === x.k; })) l.push('<div class="h-m"><em>'+hinhM(k)+'</em><span><b>'+esc(monN(k).ten)+'</b><small>'+conM({ k:k, it:x, x:{}, dv:dv(x.dv) }, 'x')+'</small></span><button class="l1" data-lk="'+esc(k)+'">Lấy</button></div>'); });
    nhomN().forEach(function(g){ g.m.forEach(function(m){ var y = monN(m[0]); if (y && kd(y.ten+' '+m[0]).indexOf(q) >= 0) { n.push(hangM(y)); co[m[0]] = 1; } }); });
    var cg = /^(ch|chan|rut)/.test(q) ? '<div class="h-gr" style="margin-bottom:10px">'+oCg()+'</div>' : '';
    return cg+(n.length ? '<div class="h-tit" style="margin-top:4px">Nhập vào</div>'+n.join('')+nutH() : '')+(l.length ? '<div class="h-tit d">Lấy ra</div>'+l.join('') : '')+(cg || n.length || l.length ? '' : '<div class="kn-nt">Không có món này.</div>');
  }
  function veKho(){
    var el = B(), m = V.man, a = m.split(':'), g, h, ds; if (!D || !D.nt) { el.innerHTML = '<div class="kn-ld">Đang tải số kho…</div>'; return; }
    var dau = function(t, d){ return '<button class="h-lui'+(d ? ' d' : '')+'" id="hLui"><i>‹</i><b>'+esc(t)+'</b></button>'; };
    if (m === 'cg' && CG) { el.innerHTML = dau('Tủ chân gà')+'<div id="hCg"></div>'; CG.mo(el.querySelector('#hCg')); }
    else if (a[0] === 'ke' && KE && (g = keNha().filter(function(k){ return k.id === a[1]; })[0])) el.innerHTML = dau('Lấy ra: '+tenKhu(g), 1)+KE.ds.filter(function(x){ return x.khu === g.id; }).map(hangL).join('');
    else if (m === 'lk') { ds = lkDs(); if (V.lkDau) ds = ds.filter(function(x){ return goiK(x.k) === V.lkDau; }).concat(D.items.filter(function(x){ return goiK(x.k) === V.lkDau && ds.indexOf(x) < 0; }), ds.filter(function(x){ return goiK(x.k) !== V.lkDau; })); h = V.them.lk ? ds : ds.filter(function(x, i){ return i < 14 || V.x[goiK(x.k)]; });
      el.innerHTML = '<div class="xu">'+dau('Lấy ra: món khác', 1)+h.map(function(x){ return hangM(monN(goiK(x.k)), 'x'); }).join('')+(h.length < ds.length ? '<button class="kn-mo" id="hLk">Xem thêm '+(ds.length-h.length)+' món</button>' : '')+nutH('x')+'</div>'; }
    else if (a[0] === 'nt' && (g = nhomN().filter(function(x){ return x.id === a[1]; })[0])) el.innerHTML = dau(g.ten)+g.m.map(function(x){ var y = monN(x[0]); return y ? hangM(y) : ''; }).join('')+nutH();
    else { V.man = ''; if (m) return ve(); el.innerHTML = (vaiG() === 'ql' || vaiG() === 'tn' ? '<div class="kn-seg"><button data-nha="bep" class="'+(nha()==='bep'?'on':'')+'">Bếp</button><button data-nha="pv" class="'+(nha()==='pv'?'on':'')+'">Phục vụ</button></div>' : '')+'<input class="h-tim" id="hTim" type="search" aria-label="Tìm món" placeholder="🔍 Tìm món" value="'+esc(V.q)+'"><div id="hKq"></div>'; kqTim();
      on('[data-nha]', function(b){ V.nha = b.getAttribute('data-nha'); V.l = {}; V.x = {}; V.q = ''; ve(); }); on('#hTim', function(b){ V.q = b.value; kqTim(); }, 'oninput'); return; }
    on('#hLui', function(){ V.man = ''; V.lkDau = ''; ve(); window.scrollTo(0,0); taiHn(); }); ganK();
  }
  function kqTim(){ var k = box.querySelector('#hKq'); if (!k) return; if (o.gm) return kqG(k); k.innerHTML = V.q.trim() ? dsTim() : dsNha(); ganK(); }

  /* ===== LƯU TỨC THÌ (25/12/2026, chỉ giao diện mới): bấm 1 lần là xong, số nằm trong máy rồi tự gửi ngầm. Mạng yếu thì giữ lại, gửi tới khi được; mã phiếu cố định nên gửi lại không ghi 2 lần. ===== */
  var lq = 'gam_km_cho'+duoi, Q = [], qGui = false, qHen = null; try { Q = JSON.parse(localStorage.getItem(lq) || '[]') || []; } catch(e){ Q = []; }
  function giuQ(){ try { localStorage.setItem(lq, JSON.stringify(Q)); } catch(e){} }
  function qToi(){ var t = Q.length && (D || nho() || {}).ten; return t ? Q.filter(function(c){ return c.ten === t; }) : []; }
  function apQ(d){ if (d && d.items && Q.length) Q.forEach(function(c){ if (c.ten === d.ten) apQ1(d, c); }); return d; }
  function apQ1(d, c){ if (!c.x) c.b.ds.forEach(function(y){ var it = gm(d, y.t); if (it && it.ton != null) it.ton = r3(it.ton+(c.api === 'nv_km_xuat' ? -y.sl : y.sl)); }); }
  function themQ(c){ c.ten = D.ten; Q.push(c); giuQ(); if (!c.x) apQ1(D, c); try { if (navigator.vibrate) navigator.vibrate(15); } catch(e){} setTimeout(guiQ, 0); }
  function taiMoi(){ return (dang ? dang.catch(function(){}) : Promise.resolve()).then(function(){ return tai(true); }).then(veNen, function(){}); }
  function soMoi(){ if (V.tab === 'so' && box && box.isConnected) { if (!V.fs) taiSo(); } else V.so = null; }
  function guiQ(im){ if (qGui || o.chu) return; clearTimeout(qHen); var c = qToi()[0]; if (!c) return; qGui = true;
    var het = function(){ qGui = false; Q = Q.filter(function(x){ return x !== c; }); giuQ(); }, tiep = function(){ if (qToi().length) return guiQ(im); soMoi(); taiMoi(); taiKe(); };
    o.api(c.api, c.b).then(function(j){ het(); if (c.x && CG) CG.nhan(j); tiep(); }).catch(function(e){ var m = String(e && e.message || ''), mang = /Mất mạng|Mạng chậm|Mạng yếu/.test(m);
      if (/Phiếu ngày trước/.test(m)) { het(); return tiep(); }   // đã ghi từ hôm trước rồi, chỉ là lúc đó máy không nhận được trả lời
      if (!mang) c.lan = (c.lan || 0)+1; if (!mang && (c.lan > 20 || !/bận|lock|service|server|time|exception|error|quota|too many|lỗi/i.test(m))) { het(); hongQ(c, m); if (c.x) napCg(); return tiep(); }
      qGui = false; giuQ(); if (!im) o.toast('Mạng yếu, app giữ lại và tự gửi sau. Đừng bấm lại nhé', 5000); qHen = setTimeout(function(){ guiQ(true); }, 6000); }); }
  function hongQ(c, m){ var d = document.createElement('div'); d.className = 'kn kn-dim gm g-hoi'; d.innerHTML = '<div role="dialog" aria-label="Số chưa lưu được"><h2>Số này chưa lưu được</h2><p class="g-ai"><b>'+esc(c.chu)+'</b><br>'+esc(m)+'</p><button class="g-nut">Đã hiểu</button></div>'; document.body.appendChild(d); d.onclick = function(e){ if (e.target.closest('button')) d.remove(); }; }

  /* Lưu xong: bếp chỉ báo 1 dòng. Phục vụ, quản lý, thu ngân có thêm nút lưu hình phiếu của lần đó, không bấm thì tự ẩn. Hình cả ngày nằm trong Lịch sử, Cả ngày. */
  function h2(n){ return (n < 10 ? '0' : '')+n; }
  function xongG(M, ds, chu){
    var cu = document.querySelector('.g-xong'); if (cu) cu.remove(); if (vaiG() === 'bep') return o.toast('✓ '+chu, 4000);
    var g = gioNay(), xu = M === 'x', d = document.createElement('div'); d.className = 'kn gm g-xong'; d.innerHTML = '<div role="status"><p>✓ '+esc(chu)+'</p><button class="g-nut r">Lưu hình gửi Zalo</button></div>'; document.body.appendChild(d);
    var t = setTimeout(function(){ d.remove(); }, 9000);
    d.querySelector('button').onclick = function(){ clearTimeout(t); d.remove();
      vePhieu({ loai:xu ? 'XUẤT KHO' : 'NHẬP KHO', ten:xu ? 'LẤY RA' : 'NHẬP VÀO', phai:[(xu ? 'Người lấy: ' : 'Người nhập: ')+hoa((D && D.ten) || ''), ds.length+' món'], cot:[[xu ? 'LẤY RA' : 'NHẬP VÀO', 530],['TỒN KHO', 688]], gio:g,
        ds:ds.map(function(x){ return { t:x[0], nho:x[2], so:[[x[1], 1], x[3] == null ? ['–'] : [so(x[3]).replace('-', '−'), 0, x[3] <= 0]] }; }) }, 'phieu-'+(xu ? 'xuat' : 'nhap')+'-'+hn()+'-'+g.replace(':', '')+'.png').then(guiAnh, function(e){ o.toast(e.message); }); };
  }
  /* Phiếu gửi Zalo cùng khổ, cùng kiểu với phiếu chi đi chợ (anh Đạt chốt 29/12/2026): rộng 720, một cột từ trên xuống, dòng đậm dòng nhạt xen kẽ.
     p = { loai, ten, phai:[2 dòng bên phải], cot:[[tên cột, mép phải]], gio, ds:[{ t, nho, so:[[chữ, đậm, đỏ]] }], tong:[chữ] } */
  function vePhieu(p, tenF){
    var F = '"Be Vietnam Pro", system-ui, sans-serif', FH = '"Baloo 2", "Be Vietnam Pro", sans-serif', cho = document.fonts && document.fonts.load ? Promise.race([Promise.all(['700 40px "Baloo 2"','500 16px "Be Vietnam Pro"','600 19px "Be Vietnam Pro"','700 17px "Be Vietnam Pro"'].map(function(f){ return document.fonts.load(f, 'ẶỢđ'); })), new Promise(function(r){ setTimeout(r, 1500); })]) : Promise.resolve();
    return cho.catch(function(){}).then(function(){ return new Promise(function(ok, no){
      var W = 720, S = 2, rowH = 46, P = W-32, H = 221+p.ds.length*rowH+(p.tong ? 54 : 0)+118+78, c = document.createElement('canvas'), x = c.getContext('2d'), i, k; c.width = W*S; c.height = H*S; x.scale(S, S);
      var XANH = '#445803', KEM = '#F8E8C4', DO = '#B11002', MUC = '#2A2216', MUC2 = '#6E604A';
      var chu = function(t, a, b, f, m, l){ x.font = f; x.fillStyle = m; x.textAlign = l || 'left'; x.fillText(t, a, b); }, vua = function(t, f, w){ x.font = f; if (x.measureText(t).width <= w) return t; while (t.length > 1 && x.measureText(t+'…').width > w) t = t.slice(0, -1); return t+'…'; };
      x.fillStyle = '#EFE6D2'; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(68,88,3,.07)'; for (i = 4; i < H; i += 8) for (k = 4; k < W; k += 8) x.fillRect(k-.8, i-.8, 1.6, 1.6);
      x.fillStyle = XANH; x.fillRect(0, 0, W, 156); x.fillStyle = DO; x.fillRect(0, 156, W, 5);
      chu('GẶM', 32, 84, '700 64px '+FH, KEM); var lw = x.measureText('GẶM').width; x.fillStyle = DO; x.fillRect(48+lw, 36, 4, 48); chu('PHIẾU', 62+lw, 56, '600 15px '+F, KEM); chu(p.loai, 62+lw, 78, '600 15px '+F, KEM); chu(p.ten, 32, 132, '700 30px '+FH, KEM);
      chu(thuG().toUpperCase()+' · '+dm(hn())+'/'+hn().slice(0, 4), P, 56, '700 19px '+F, KEM, 'right'); chu(p.phai[0], P, 92, '500 16px '+F, KEM, 'right'); chu(p.phai[1], P, 128, '500 16px '+F, KEM, 'right');
      var y = 204, W1 = p.cot[0][1]-(p.cot.length > 2 ? 160 : 190); chu('#', 32, y, '600 13px '+F, MUC2); chu('TÊN MÓN', 70, y, '600 13px '+F, MUC2); p.cot.forEach(function(a){ chu(a[0], a[1], y, '600 13px '+F, MUC2, 'right'); }); y += 14; x.fillStyle = XANH; x.fillRect(32, y, W-64, 3); y += 3;
      p.ds.forEach(function(m, n){
        if (n%2) { x.fillStyle = 'rgba(196,178,136,.42)'; x.fillRect(32, y, W-64, rowH); } var ty = y+30;
        chu(String(n+1), 36, ty, '500 15px '+F, MUC2); var t = vua(m.t, '600 19px '+F, W1); chu(t, 70, ty, '600 19px '+F, MUC); var tw = x.measureText(t).width; if (m.nho) chu(vua('('+m.nho+')', '500 15px '+F, Math.max(40, W1-tw)), 78+tw, ty, '500 15px '+F, MUC2);
        m.so.forEach(function(a, q){ chu(a[0], p.cot[q][1]-(p.cot[q][1] === P ? 4 : 0), ty, (a[1] ? '700 18px ' : '500 16px ')+F, a[2] ? DO : a[1] ? MUC : MUC2, 'right'); }); y += rowH; });
      x.setLineDash([5, 4]); x.strokeStyle = XANH; x.lineWidth = 1.5; x.beginPath(); x.moveTo(32, y+1); x.lineTo(P, y+1); x.stroke(); x.setLineDash([]);
      if (p.tong) { chu('Tổng', 70, y+36, '700 24px '+FH, XANH); p.tong.forEach(function(t, q){ chu(t, p.cot[q][1]-(p.cot[q][1] === P ? 4 : 0), y+36, '700 24px '+FH, XANH, 'right'); }); }
      x.fillStyle = XANH; x.fillRect(0, H-78, W, 78); x.fillStyle = DO; x.fillRect(32, H-56, 3, 36); chu('TIỆM ĂN GẶM · 8/10 NGUYỄN THIỆN THUẬT, BÌNH THẠNH', 44, H-42, '500 13.5px '+F, KEM); chu('Lưu lúc '+dm(hn())+'/'+hn().slice(0, 4)+' '+p.gio, 44, H-22, '500 13.5px '+F, KEM);
      x.save(); x.translate(W-96, H-136); x.rotate(-.2); x.globalAlpha = .85; x.strokeStyle = DO; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 46, 0, 7); x.stroke(); x.lineWidth = 1.2; x.beginPath(); x.arc(0, 0, 38, 0, 7); x.stroke(); chu('GẶM', 0, 6, '700 24px '+FH, DO, 'center'); chu('TỪ NĂM 2015', 0, 22, '600 9.5px '+F, DO, 'center'); x.restore();
      c.toBlob(function(b){ b ? ok(new File([b], tenF, { type:'image/png' })) : no(new Error('Không làm được hình')); }, 'image/png'); }); });
  }
  function veAnh(el, tenF){ return new Promise(function(ok, no){
    var chay = function(){ window.html2canvas(el, { scale:2, backgroundColor:o.gm ? '#F6EAD0' : '#F5ECD7' }).then(function(cv){ cv.toBlob(function(bl){ bl ? ok(new File([bl], tenF, { type:'image/png' })) : no(new Error('Không chụp được hình')); }, 'image/png'); }).catch(function(){ no(new Error('Không chụp được hình')); }); };
    if (window.html2canvas) return chay(); var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'; s.onload = chay; s.onerror = function(){ no(new Error('Chưa tải được công cụ chụp hình')); }; document.head.appendChild(s); }); }
  // điện thoại: mở bảng chia sẻ để chọn Zalo; máy tính: tải hình về. Mạng chậm quá thì điện thoại đòi chạm thêm 1 lần mới cho mở bảng chia sẻ
  function guiAnh(f){
    if (navigator.canShare && navigator.canShare({ files:[f] })) return navigator.share({ files:[f] }).catch(function(e){ if (!o.gm || !e || e.name !== 'NotAllowedError') return;
      var d = document.createElement('div'); d.className = 'kn kn-dim gm g-hoi'; d.innerHTML = '<div role="dialog" aria-label="Gửi hình phiếu"><h2>Hình phiếu xong rồi</h2><button class="g-nut r">Gửi hình qua Zalo</button></div>'; document.body.appendChild(d);
      d.onclick = function(e){ var b = e.target.closest('button'); if (e.target !== d && !b) return; d.remove(); if (b) navigator.share({ files:[f] }).catch(function(){}); }; });
    var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ===== GIAO DIỆN MỚI (25/12/2026, mẫu 8 anh Đạt chốt) ===== màu và kiểu ở khogam.css; số liệu, cách lưu dùng chung với phần trên.
     Lấy đồ: mỗi lần bấm nút Lấy ở dòng món là thêm 1, đủ rồi bấm Lấy … món ở dưới 1 lần, vẫn đi qua hàng chờ CHO nên mất mạng tự gửi lại. */
  var IG = { kho:'<path d="M3 8.5 12 4l9 4.5V20H3zM8 20v-7h8v7M8 16.5h8"/>', so:'<path d="M4 5.5h16M4 12h16M4 18.5h10"/>', cuoi:'<path d="M20 14.2A8.2 8.2 0 1 1 9.8 4 6.6 6.6 0 0 0 20 14.2z"/>', dat:'<path d="M6 3.5h12V20.5l-3-2-3 2-3-2-3 2zM9 8.5h6M9 12.5h6"/>', kiem:'<path d="M5 4h14v16H5zM8.5 12l2.5 2.5 4.5-5"/>', lui:'<path d="M15 5l-7 7 7 7"/>', tim:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>' };
  function ic(n, s){ s = s || 24; return '<svg class="l" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true">'+IG[n]+'</svg>'; }
  function thuG(){ return ['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][new Date(hn()+'T00:00:00Z').getUTCDay()]; }
  function cheG(){ return V.che || (nha() === 'pv' ? 'lay' : 'nhap'); }
  function napCg(){ if (CG) CG.nap(function(){ giuO('cg', CG.tom()); if (V.tab === 'kho' && !V.man && !V.q.trim()) kqNen(); }); }
  // số mới về lúc ngón tay đang bấm: chờ thả tay rồi mới vẽ, không thì nút bị thay giữa chừng, bấm không ăn
  var NGON = false, veCho = null, hNgon = null;
  if (!o.chu) { document.addEventListener('pointerdown', function(){ clearTimeout(hNgon); NGON = true; hNgon = setTimeout(thaTay, 3000); }, true); ['pointerup','pointercancel'].forEach(function(e){ document.addEventListener(e, function(){ clearTimeout(hNgon); hNgon = setTimeout(thaTay, 350); }, true); }); }
  function thaTay(){ NGON = false; var f = veCho; veCho = null; if (f) f(); }
  function kqNen(){ if (NGON) { veCho = veCho || function(){ if (box && box.isConnected && D && V.tab === 'kho' && !V.man && !V.q.trim()) kqTim(); }; return; } kqTim(); }
  // chữ trên ô Nước, Tủ nước chai, Tủ chân gà lần trước: hiện liền cho đủ chỗ, số mới về chỉ thay số, màn hình không nhảy
  var lo1 = 'gam_km_o'+duoi, OC = {}; try { OC = JSON.parse(localStorage.getItem(lo1) || '{}') || {}; } catch(e){ OC = {}; }
  function giuO(k, v){ if (!D) return; if (OC.ten !== D.ten) OC = { ten:D.ten }; OC[k] = v; try { localStorage.setItem(lo1, JSON.stringify(OC)); } catch(e){} }
  function oCu(k){ return D && OC.ten === D.ten ? OC[k] : null; }
  function kl(){ return V.kl || (V.kl = {}); }
  function dauG(t, p){ return '<div class="g-dau con"><button class="g-lui" id="gLui" aria-label="Quay lại">'+ic('lui', 28)+'</button><div><h1>'+esc(t)+'</h1>'+(p ? '<p>'+esc(p)+'</p>' : '')+'</div></div><div class="g-ran"></div>'; }
  function navG(){ var a = [['kho','Kho'],['cuoi','Cuối ngày'],['dat','Đặt hàng'],['so','Lịch sử']]; if (D && D.kiem) a.push(['kiem','Kiểm kê']); return '<div><div class="g-nav">'+a.map(function(t){ return '<button data-t="'+t[0]+'" class="'+(V.tab === t[0] ? 'on' : '')+'"'+(t[0] === 'kiem' ? ' style="position:relative"' : '')+'>'+ic(t[0])+t[1]+(t[0] === 'kiem' ? soCho() : '')+'</button>'; }).join('')+'</div></div>'; }
  function nutLuu(M){ return '<div class="g-luu"><button class="g-nut'+(M === 'x' ? ' r' : '')+'" id="hLuu" data-mm="'+(M || '')+'"></button></div>'; }
  function nutLay(){ return '<div class="g-luu"><button class="g-nut r" id="gLay"></button></div>'; }
  function dayG(h){ var d = box.querySelector('#gDay'); if (d) d.innerHTML = h; }
  function ttK(m){ var x = D.items.filter(function(y){ return y.k === kd(m.t); })[0]; return x ? x.tt : ''; }
  function conG(it, d){ var t = it.ton, c = t <= 0 ? ', đã hết' : it.tt ? ', sắp hết' : ''; return (c ? '<span class="do">' : '<span>')+'Còn '+so(t).replace('-', '−')+' '+esc(d)+(t < 0 ? '' : c)+'</span>'; }
  function chuSo(v){ return v ? String(r3(v)).replace('.', ',') : ''; }
  function hangMG(m, M, v){ var n = esc(m.ten); return '<div class="g-d'+(v || v !== v ? (la(m, M) || v !== v ? ' la' : ' co') : '')+'" data-hm="'+esc(m.k)+'"><span><b>'+n+'</b><small data-con="1">'+conM(m, M)+'</small>'+(M !== 'x' && m.x.th ? '<span class="g-dv">'+[['','thùng'],['1',m.dv]].map(function(u){ return '<button type="button" data-dvn="'+esc(m.k)+'" data-le="'+u[0]+'" class="'+(!!V.le[m.k] === !!u[0] ? 'chon' : '')+'">'+esc(u[1])+'</button>'; }).join('')+'</span>' : '')+'</span><span class="g-bt'+(M === 'x' ? ' lay' : '')+'"><button type="button" data-cong="-1" aria-label="Bớt '+n+'">−</button><input inputmode="decimal" autocomplete="off" data-so="'+esc(m.k)+'" data-mm="'+(M || '')+'" placeholder="0" aria-label="Số '+n+'" value="'+esc(kho1(M)[m.k] || '')+'"><button type="button" data-cong="1" aria-label="'+(M === 'x' ? 'Lấy ' : 'Thêm ')+n+'">'+(M === 'x' ? 'Lấy' : '+')+'</button></span></div>'; }
  function conLG(m, h){ return h.ton == null ? 'Chưa có số kho' : conG({ ton:h.ton, tt:ttK(m) }, dv(m.dv)); }
  function hangLG(m, h){ var v = kl()[m.id] || 0, n = esc(tenM(m)); return '<div class="g-d'+(v ? ' co' : '')+'" data-hl="'+m.id+'"><span><b>'+n+'</b><small>'+conLG(m, h)+'</small></span><span class="g-bt lay"><button type="button" data-kb="'+m.id+'" aria-label="Bớt '+n+'">−</button><input inputmode="decimal" autocomplete="off" data-ki="'+m.id+'" placeholder="0" aria-label="Số '+n+'" value="'+chuSo(v)+'"><button type="button" data-kt="'+m.id+'" aria-label="Lấy '+n+'">Lấy</button></span></div>'; }
  function ganLG(g){
    var dat = function(id, v, i, go){ v = v > 0 ? r3(v) : 0; if (v) kl()[id] = v; else delete kl()[id]; if (!go) i.value = chuSo(v); i.closest('.g-d').classList.toggle('co', !!v); nutLG(); };
    var f = function(a, d){ [].forEach.call(g.querySelectorAll('['+a+']'), function(b){ b.onclick = function(){ var id = b.getAttribute(a); dat(id, (kl()[id] || 0)+d*(mk(id).buoc || 1), b.parentNode.querySelector('input')); }; }); }; f('data-kb', -1); f('data-kt', 1);
    [].forEach.call(g.querySelectorAll('[data-ki]'), function(i){ i.oninput = function(){ dat(i.getAttribute('data-ki'), +num(i.value), i, 1); }; });
  }
  function nutLG(){ var b = box.querySelector('#gLay'); if (!b) return; var n = Object.keys(kl()).length; b.disabled = !n; b.textContent = n ? 'Lấy '+n+' món' : 'Chọn món cần lấy'; b.onclick = layG; }
  function layG(){ var a = Object.keys(kl()).map(function(id){ return { m:mk(id), sl:kl()[id] }; }).filter(function(x){ return x.m; }); if (!a.length) return; var ton1 = {}, chu = a.map(function(x){ return so(x.sl)+' '+dv(x.m.dv)+' '+tenM(x.m); }).join(', ');
    a.forEach(function(x){ CHO.push({ op:'lay', id:ma('KE'), ke:x.m.id, sl:x.sl, ten:KE.ten }); }); a.forEach(function(x){ ton1[x.m.id] = hien(x.m).ton; }); keLan++; giuCho(); V.kl = {}; V.man = ''; V.q = ''; ve(); window.scrollTo(0,0); xongG('x', a.map(function(x){ return [tenM(x.m), so(x.sl)+' '+dv(x.m.dv), '', ton1[x.m.id]]; }), 'Đã lấy '+chu); guiCho(); }
  // ô nhóm: tên to, dưới là từng món còn bao nhiêu. ds = [tên, số, đơn vị, sắp hết]
  function theG(id, t, ds, chua, r){ var h = ds.filter(function(x){ return x[3]; }).length, a = ds.length > (id === 'lk:bot' ? 12 : 7) ? ds.filter(function(x){ return x[3]; }).concat(ds.filter(function(x){ return !x[3]; })).slice(0, 6) : ds;
    return '<button class="g-oo'+(r ? ' r' : '')+'" data-man="'+esc(id)+'"><span class="ten"><b>'+esc(t)+'</b></span><span class="than">'+a.map(function(x){ return '<span class="g-m'+(x[3] ? ' do' : '')+'"><i>'+esc(x[0])+'</i><em><strong>'+(x[1] == null ? '…' : so(x[1]).replace('-', '−'))+'</strong> '+esc(x[2])+'</em></span>'; }).join('')+(ds.length > a.length ? '<span class="g-m them">và '+(ds.length-a.length)+' món nữa</span>' : '')+(chua ? '<span class="g-thep">Chưa lưu '+chua+' món</span>' : '<span class="g-tt'+(h ? ' do' : '')+'">'+(h ? h+' món sắp hết' : 'Đủ hàng')+'</span>')+'</span></button>'; }
  /* Nước (29/12/2026): quầy nước ngọt để sẵn số quy định, tối Sơn gửi báo cáo Sapo thì hiện số bán, quầy còn, châm thêm. Chỉ để coi, kho đã tự trừ theo số bán. */
  var NC = null, ncL = '';
  function taiNc(){ if (o.chu || !o.gm || vaiG() === 'bep') return; o.api('nv_nuoc', {}).then(function(j){ NC = j; ncL = ''; giuO('nc', j); veNc(); }).catch(function(e){ ncL = e && e.message || 'mất mạng'; veNc(); }); }
  function veNc(){ if (!box || !box.isConnected || V.tab !== 'kho') return; if (V.man === 'nc:quay') ve(); else if (!V.man && !V.q.trim() && D) kqNen(); }
  function dsNc(){ return ((NC && NC.ds) || []).map(function(x){ var chua = !(x.muc > 0), qua = !chua && NC.co && x.ban > x.muc; return { t:x.t, dv:x.dv, muc:x.muc, ban:x.ban, chua:chua, qua:qua, con:qua || chua ? null : r3(x.muc-x.ban), cham:qua || chua ? null : x.ban }; }); }
  function tongNc(ds, k){ return so(r3(ds.reduce(function(s, x){ return s+(x[k] || 0); }, 0))); }
  function theNc(r){ var c0; if (!NC && !ncL && (c0 = oCu('nc'))) { NC = c0.ngay === hn() ? c0 : Object.assign({}, c0, { ngay:hn(), co:false }); c0 = theNc(r); NC = null; return c0; } var ds = dsNc(), co = NC && NC.co, a = ds.length > 9 ? ds.slice(0, 8) : ds;
    return '<button class="g-oo'+(r ? ' r' : '')+'" data-man="nc:quay"><span class="ten"><b>Nước</b></span><span class="than">'+a.map(function(x){ return '<span class="g-m"><i>'+esc(x.t)+'</i><em><strong>'+(x.chua || x.qua ? '–' : !co ? so(x.muc) : so(x.cham))+'</strong> '+esc(x.dv)+'</em></span>'; }).join('')+(ds.length > a.length ? '<span class="g-m them">và '+(ds.length-a.length)+' món nữa</span>' : '')+'<span class="g-tt">'+(!NC ? (ncL ? 'Chưa tải được' : 'Đang tải…') : !co ? 'Chờ số bán' : tongNc(ds, 'cham') === '0' ? 'Quầy đủ' : 'Châm thêm '+tongNc(ds, 'cham'))+'</span></span></button>'; }
  function manNc(){
    if (!NC) return ncL ? '<div class="kn-nt r">Chưa tải được: '+esc(ncL)+'</div>' : '<p class="g-trong">Đang tải…</p>';
    var ds = dsNc(), co = NC.co, g = '<span class="mo">–</span>', sua = vaiG() === 'ql' ? '<button class="g-sua" data-man="ncs">Sửa số quy định</button>' : '';
    return '<div class="g-ncb'+(co ? ' co' : '')+'">'+(co ? 'Số bán hôm nay, '+(NC.ai ? esc(hoa(NC.ai))+' ' : '')+'gửi lúc '+esc(NC.gio)+'.' : 'Chưa có số bán hôm nay. Khoảng 21:45 Sơn gửi báo cáo Sapo là số tự hiện.')+'</div>'+
      '<div class="g-ds nu"><table><colgroup><col style="width:36%"><col><col><col><col style="width:19%"></colgroup><tr><th>Nước</th><th>Quầy đủ</th><th>Bán</th><th>Quầy còn</th><th class="ch">Châm thêm</th></tr>'+ds.map(function(x){ return '<tr><td>'+esc(x.t)+(x.qua ? '<small>Đã châm trong ngày</small>' : x.chua ? '<small>Chưa có số quy định</small>' : '')+'</td><td>'+(x.chua ? g : so(x.muc))+'</td><td class="do">'+(co ? so(x.ban) : g)+'</td><td>'+(co && !x.qua && !x.chua ? so(x.con) : g)+'</td><td class="ch">'+(!co || x.chua ? g : x.qua ? '<small>Đếm lại</small>' : x.cham ? so(x.cham) : 'Đủ')+'</td></tr>'; }).join('')+
      (co ? '<tr class="tg"><td>Tổng</td><td>'+tongNc(ds, 'muc')+'</td><td class="do">'+tongNc(ds, 'ban')+'</td><td>'+tongNc(ds, 'con')+'</td><td class="ch">'+tongNc(ds, 'cham')+'</td></tr>' : '')+'</table></div>'+
      '<p class="g-ncg">Chỉ để coi và đối chiếu, khỏi bấm lấy. Kho đã tự trừ theo số bán.</p>'+(co ? '<button class="g-nut r" id="gNcH">Lưu hình gửi Zalo</button>' : '')+sua;
  }
  function hinhNc(b){ var ds = dsNc(); b.disabled = true; vePhieu({ loai:'QUẦY NƯỚC', ten:'CHÂM QUẦY', phai:['Người coi: '+hoa((D && D.ten) || ''), 'Số bán lúc '+NC.gio], cot:[['QUẦY ĐỦ', 390],['BÁN', 474],['QUẦY CÒN', 580],['CHÂM THÊM', 688]], gio:gioNay(),
      ds:ds.map(function(x){ return { t:x.t, nho:'', so:[[x.chua ? '–' : so(x.muc)], [so(x.ban)], [x.qua || x.chua ? '–' : so(x.con)], [x.chua ? '–' : x.qua ? 'Đếm lại' : x.cham ? so(x.cham) : 'Đủ', 1]] }; }), tong:['muc','ban','con','cham'].map(function(k){ return tongNc(ds, k); }) }, 'cham-nuoc-'+hn()+'.png').then(function(f){ b.disabled = false; guiAnh(f); }, function(e){ b.disabled = false; o.toast(e.message); }); }
  function manNcs(){ if (!NC) return '<p class="g-trong">Đang tải…</p>'; return '<div class="g-ds">'+NC.ds.map(function(x){ var n = esc(x.t); return '<div class="g-d"><span><b>'+n+'</b><small>'+esc(x.dv)+'</small></span><span class="g-bt"><button type="button" data-nct="-1" aria-label="Bớt '+n+'">−</button><input inputmode="numeric" autocomplete="off" data-nci="'+esc(x.k)+'" placeholder="0" aria-label="Số quy định '+n+'" value="'+(x.muc || '')+'"><button type="button" data-nct="1" aria-label="Thêm '+n+'">+</button></span></div>'; }).join('')+'</div><p class="g-ncg">Loại nào để 0 thì vẫn hiện tên, chưa tính số châm thêm.</p>'; }
  function ganNcs(){
    on('[data-nct]', function(b){ var i = b.parentNode.querySelector('input'); i.value = Math.min(999, Math.max(0, (parseInt(i.value, 10) || 0)+(+b.getAttribute('data-nct')))) || ''; });
    on('#gNcL', function(b){ var m = {}; [].forEach.call(box.querySelectorAll('[data-nci]'), function(i){ m[i.getAttribute('data-nci')] = parseInt(i.value, 10) || 0; }); b.disabled = true; b.textContent = 'Đang lưu…';
      o.api('nv_nuoc_muc', { muc:m }).then(function(j){ NC = j; ncL = ''; o.toast('✓ Đã lưu số quy định', 3000); if (V.man === 'ncs') vao('nc:quay'); }).catch(function(e){ b.disabled = false; b.textContent = 'Lưu số quy định'; o.toast('Chưa lưu được: '+(e && e.message || ''), 6000); }); });
  }
  // tủ nước chai nấu tại quán (tuchai.js): chỉ bên phục vụ
  var CH = window.TuChai && o.gm && !o.chu ? TuChai.tao({ api:o.api, toast:o.toast, gui:guiAnh, ve:function(){ if (box && box.isConnected && V.tab === 'kho' && V.man === 'ch') ve(); } }) : null;
  function napCh(){ if (CH && vaiG() !== 'bep') CH.tai(function(){ var t = CH.tom(); if (t.co) giuO('ch', t); if (!box || !box.isConnected || V.tab !== 'kho') return; if (V.man === 'ch') ve(); else if (!V.man && !V.q.trim() && D) kqNen(); }); }
  function theCh(r){ var t = CH.tom(); if (t.co == null && !t.loi) t = oCu('ch') || t; return '<button class="g-oo'+(r ? ' r' : '')+'" data-man="ch"><span class="ten"><b>Tủ nước chai</b></span><span class="than">'+(t.co ? t.ds : []).map(function(x){ return '<span class="g-m"><i>'+esc(x[0])+'</i><em><strong>'+x[1]+'</strong> chai</em></span>'; }).join('')+'<span class="g-tt">'+(t.loi ? 'Chưa tải được' : t.co == null ? 'Đang tải…' : t.co ? 'Tủ bếp '+t.bep+', phục vụ '+t.pv : 'Đếm chai lần đầu')+'</span></span></button>'; }
  function theCg(r){ if (!CG) return ''; var x = vaiG() === 'ql' && D.cgXin, t = CG.tom(); if (t.tong === '…') t = oCu('cg') || t; return '<button class="g-oo cgO'+(r ? ' r' : '')+'" data-man="cg"><span class="ten"><b>Tủ chân gà</b></span><span class="than">'+t.ds.map(function(y){ return '<span class="g-m"><i>'+esc(y[0])+'</i><em><strong>'+y[1]+'</strong> phần</em></span>'; }).join('')+(x ? '<span class="g-thep">'+x+' chờ duyệt</span>' : '<span class="g-tt">Tất cả '+t.tong+' phần</span>')+'</span></button>'; }
  /* Bếp lấy ra, chia theo nhóm (25/12/2026): nhóm món bán trùng tên với bên Nhập vào, còn lại là bột, trứng, giấm. Món chưa rõ nhóm mới rơi vào Món khác.
     Món bán ra Sapo đã tự trừ kho (nB > nG) thì chỉ hiện số, không có nút Lấy, khỏi trừ 2 lần; tìm tên món vẫn lấy tay được. */
  var NHOML = [['giam','Giấm, chanh, ớt'],['ga','Gà, vịt, sụn'],['bo','Bò, heo, cá, hến'],['nem','Nem, chả, mộc'],['pt','Hàng Phan Thiết'],['mi','Mì, xôi, kẹo'],['nau','Vịt nấu, cà ri'],['lau','Nước lẩu'],['khac','Món khác'],['trung','Trứng, đậu, hành'],['bot','Các loại bột']];
  function nhomL(x){ var k = goiK(x.k); if (/^(mi|keo|xoi)\b/.test(k)) return 'mi'; var g = (D.nt || []).filter(function(y){ return y.bp !== 'pv' && y.m.some(function(m){ return m[0] === k; }); })[0]; if (g) return NHOML.some(function(n){ return n[0] === g.id; }) ? g.id : 'khac';
    return /^bot\b/.test(k) ? 'bot' : /\bmuc\b/.test(k) ? 'pt' : /^trung\b/.test(k) ? 'trung' : { kho:'mi', trung:'trung', hanh:'trung', gv:'giam', ga:'ga', chan:'ga', thit:'bo', hs:'bo', cha:'nem', lau:'lau', chinh:'mi' }[x.nhom] || 'khac'; }
  function lkNhom(){ var lay = lkDs(), tk = {}, o = {}; ((KE && KE.ds) || []).forEach(function(m){ tk[goiK(kd(m.t))] = 1; }); (D.nt || []).forEach(function(g){ if (g.bp === 'pv') g.m.forEach(function(m){ tk[m[0]] = 1; }); });
    if (V.lkDau) D.items.forEach(function(x){ if (goiK(x.k) === V.lkDau) lay = [x].concat(lay.filter(function(y){ return y !== x; })); });
    var tu = D.items.filter(function(x){ return lay.indexOf(x) < 0 && x.nB > 0 && !tk[goiK(x.k)] && !laPV(x) && !/^(chan|rut) (sa|thai)$/.test(x.k); }).sort(function(a, b){ return a.t.localeCompare(b.t, 'vi'); });
    D.items.forEach(function(x){ if (!(x.nG > 0) && !(x.nB > 0) && lay.indexOf(x) < 0 && !tk[goiK(x.k)] && !laPV(x) && !/^(chan|rut) (sa|thai)$/.test(x.k)) lay.push(x); });   // lâu rồi không xuất cũng phải hiện, khỏi tưởng thiếu món
    lay.forEach(function(x){ var g = nhomL(x); (o[g] = o[g] || { lay:[], tu:[] }).lay.push(x); }); tu.forEach(function(x){ var g = nhomL(x); (o[g] = o[g] || { lay:[], tu:[] }).tu.push(x); });
    return NHOML.filter(function(n){ return o[n[0]]; }).map(function(n){ return { id:n[0], ten:n[1], lay:o[n[0]].lay, tu:o[n[0]].tu }; }); }
  function hangTu(x){ var m = monN(goiK(x.k)); return '<div class="g-d tu"><span><b>'+esc(m.ten)+'</b><small>'+conG(x, m.dv)+'</small></span><span class="g-tu">Tự trừ khi bán</span></div>'; }
  function oG2(){   // các ô của màn đang mở, theo thứ tự đã sửa (nếu có)
    var pv = nha() === 'pv', lay = cheG() === 'lay', a = [];
    if (pv && lay) { a.push(['nc:quay', 'Nước', [], 0]); if (CH) a.push(['ch', 'Tủ nước chai', [], 0]); }
    if (lay) { keNha().forEach(function(k){ var ds = KE.ds.filter(function(m){ return m.khu === k.id; }); a.push([ 'ke:'+k.id, tenKhu(k), ds.map(function(m){ var t = hien(m).ton; return [tenM(m), t, dv(m.dv), t != null && t <= 0 || ttK(m)]; }), ds.filter(function(m){ return kl()[m.id]; }).length ]); }); if (!pv) lkNhom().forEach(function(g){ a.push([ 'lk:'+g.id, g.ten, g.lay.concat(g.tu).map(function(x){ return [monN(goiK(x.k)).ten, x.ton, dv(x.dv), x.tt]; }), g.lay.filter(function(x){ return String(V.x[goiK(x.k)] || '').trim() !== ''; }).length ]); }); }
    else nhomN().forEach(function(g){ var ds = g.m.map(function(m){ return monN(m[0]); }).filter(Boolean); a.push([ 'nt:'+g.id, g.ten, ds.map(function(x){ return [x.ten, x.it.ton, x.dv, x.it.tt]; }), g.m.filter(function(m){ return String(V.l[m[0]] || '').trim() !== ''; }).length ]); });
    var tt = (D.xep || {})[nha()+':'+cheG()] || []; if (!tt.length) return a;
    return a.map(function(x, i){ var n = tt.indexOf(x[0]); return [n < 0 ? (x[0] === 'nc:quay' || x[0] === 'ch' ? -1 : 999) : n, i, x]; }).sort(function(x, y){ return x[0]-y[0] || x[1]-y[1]; }).map(function(x){ return x[2]; });
  }
  /* Sửa thứ tự ô: bấm Lên / Xuống, bấm Xong (hoặc quay lại) là lưu cho cả bộ phận. */
  function xepG(){ var a = oG2(); if (!V.xep) V.xep = a.map(function(x){ return x[0]; }); var T = {}; a.forEach(function(x){ T[x[0]] = x[1]; }); V.xep = V.xep.filter(function(k){ return T[k]; });
    return '<div class="g-ds">'+V.xep.map(function(k, i){ return '<div class="g-d xep'+(k === V.xepK ? ' vua' : '')+'"><strong>'+(i+1)+'</strong><b>'+esc(T[k])+'</b><button data-xep="'+i+'" data-d="-1"'+(i ? '' : ' disabled')+' aria-label="Đưa '+esc(T[k])+' lên">Lên</button><button data-xep="'+i+'" data-d="1"'+(i < V.xep.length-1 ? '' : ' disabled')+' aria-label="Đưa '+esc(T[k])+' xuống">Xuống</button></div>'; }).join('')+'</div>'+((D.xep || {})[nha()+':'+cheG()] ? '<button class="g-sua" id="gXepDau">Trả về thứ tự ban đầu</button>' : ''); }
  function luuXep(ds){ var k = nha()+':'+cheG(), cu = (D.xep || {})[k], nay = oG2().map(function(x){ return x[0]; }), moi = ds || V.xep || []; V.xep = null; V.xepK = ''; V.man = ''; 
    if (!ds && moi.join() === nay.join()) { ve(); window.scrollTo(0,0); return; } D.xep = D.xep || {}; if (moi.length) D.xep[k] = moi; else delete D.xep[k]; ve(); window.scrollTo(0,0);
    o.api('nv_km_xep', { bp:k.split(':')[0], che:k.split(':')[1], ds:moi }).then(function(j){ D.xep = j.xep; try { var n = JSON.parse(localStorage.getItem(lsk)); n.xep = j.xep; localStorage.setItem(lsk, JSON.stringify(n)); } catch(e){} o.toast('✓ Đã lưu thứ tự', 2500); }).catch(function(e){ if (cu) D.xep[k] = cu; else delete D.xep[k]; if (V.tab === 'kho' && !V.man) ve(); o.toast('Chưa lưu được thứ tự: '+(e && e.message || ''), 5000); }); }
  function nhaG(){
    var pv = nha() === 'pv', lay = cheG() === 'lay', a = oG2();
    var cg = lay === pv && CG ? 1 : 0; return '<div class="g-luoiO">'+(cg ? theCg(!a.length) : '')+a.map(function(x, i){ var r = (a.length+cg)%2 && i === a.length-1; return x[0] === 'nc:quay' ? theNc(r) : x[0] === 'ch' ? theCh(r) : theG(x[0], x[1], x[2], x[3], r); }).join('')+'</div>'+(lay && !KE ? '<p class="g-trong">Đang tải…</p>' : a.length > 1 ? '<button class="g-sua" data-xepmo="1">Sửa thứ tự các ô</button>' : '');
  }
  function timG(lay){   // trả về [html, có nút lưu nào]
    var q = kd(V.q), h = '', pv = nha() === 'pv', co = 0;
    if (lay) {
      keNha().forEach(function(k){ KE.ds.forEach(function(m){ if (m.khu === k.id && kd(tenM(m)+' '+m.t).indexOf(q) >= 0) { h += hangL(m); co++; } }); });
      if (!pv) { var n = 0; D.items.forEach(function(x){ var k = goiK(x.k); if (n < 12 && x.k.indexOf(q) >= 0 && !laPV(x) && !/^(chan|rut) (sa|thai)$/.test(x.k) && !((KE && KE.ds) || []).some(function(m){ return kd(m.t) === x.k; })) { n++; h += '<div class="g-d"><span><b>'+esc(monN(k).ten)+'</b><small>'+conG(x, dv(x.dv))+'</small></span><button class="g-nut r nho" data-lk="'+esc(k)+'">Lấy</button></div>'; } }); }
    } else nhomN().forEach(function(g){ g.m.forEach(function(m){ var y = monN(m[0]); if (y && kd(y.ten+' '+m[0]).indexOf(q) >= 0) { h += hangM(y); co++; } }); });
    var cg = lay === pv && /^(ch|chan|rut)/.test(q) ? '<div class="g-luoiO" style="margin-bottom:12px">'+theCg(1)+'</div>' : '';
    return [cg+(h ? '<div class="g-ds">'+h+'</div>' : ''), co];
  }
  function kqG(k){
    var lay = cheG() === 'lay', q = V.q.trim(), t;
    if (!q) { t = nhaG(); if (k._h === t && k.firstChild) return; k.innerHTML = t; k._h = t; dayG(navG()); }
    else { k._h = null; t = timG(lay); k.innerHTML = t[0] || (timG(!lay)[0] ? '<p class="g-trong">Món này nằm bên '+(lay ? 'Nhập vào' : 'Lấy ra')+'.</p><button class="g-nut'+(lay ? '' : ' r')+'" data-che="'+(lay ? 'nhap' : 'lay')+'">Qua '+(lay ? 'Nhập vào' : 'Lấy ra')+'</button>' : '<p class="g-trong">Không có món này.</p>'); dayG(t[1] ? (lay ? nutLay() : nutLuu()) : navG()); }
    on('[data-xepmo]', function(){ V.xep = null; V.xepK = ''; vao('xep'); }); ganK(); nutLG(); on('[data-t]', function(b){ chon(b.getAttribute('data-t')); }); on('[data-che]', function(b){ V.che = b.getAttribute('data-che'); tabG(); kqTim(); });
  }
  function chaoG(){ var t = String((D && D.ten) || '').trim().replace(/\s+(bếp|phục vụ)$/i, ''); return 'Chào '+(t ? t.charAt(0).toUpperCase()+t.slice(1) : 'bạn')+', ngày mới vui nha!'; }
  function tabG(){ var c0 = box.querySelector('#gHoi'); if (c0) c0.textContent = 'Hôm nay bạn '+(cheG() === 'lay' ? 'lấy' : 'nhập')+' gì?'; [].forEach.call(box.querySelectorAll('.g-tab [data-che]'), function(b){ var c = b.getAttribute('data-che'); b.className = c === cheG() ? 'on' : ''; }); }
  function veG(){
    var T = { so:'Lịch sử', cuoi:'Cuối ngày', dat:'Đặt hàng', kiem:'Kiểm kê' }, day = '<div class="g-day" id="gDay"></div>', a = V.man.split(':'), g, h, ds, el;
    if (V.tab !== 'kho') { box.innerHTML = dauG(T[V.tab], thuG()+', '+dm(hn()))+'<div class="g-b" id="knB"></div>'+day; dayG(navG()); on('[data-t]', function(b){ chon(b.getAttribute('data-t')); }); on('#gLui', lui); ({ cuoi:veKe, dat:veDat, kiem:veKiem, so:veSo })[V.tab](); return; }
    if (!D.nt) { box.innerHTML = '<div class="kn-ld">Đang tải số kho…</div>'; return; }
    var khungG = function(t, p, b, d){ box.innerHTML = dauG(t, p)+'<div class="g-b" id="knB">'+b+'</div>'+day; dayG(d); };
    if (V.man === 'cg' && CG) { var v = vaiG(); khungG('Tủ chân gà', v === 'bep' ? 'Đếm sai thì qua Tem dán, bấm vào tem để sửa' : v === 'pv' ? 'Bấm một loại để lấy lên' : 'Bấm một loại để nhập, lấy', '<div id="hCg"></div>', ''); CG.mo(box.querySelector('#hCg'), V.cgVao ? '' : 'tu'); V.cgVao = 1; }
    else if (V.man === 'ch' && CH) { var cx = CH.noi(); khungG(cx.t, cx.p, cx.b, cx.d ? '<div class="g-luu tc-nut'+(cx.mot ? ' mot' : '')+'">'+cx.d+'</div>' : navG()); CH.gan(box); }
    else if (V.man === 'nc:quay') { khungG('Nước', 'Quầy nước, '+dm(hn()), manNc(), navG()); on('#gNcH', hinhNc); }
    else if (V.man === 'ncs' && vaiG() === 'ql') { khungG('Số quy định trên quầy', 'Chỉ quản lý sửa được', manNcs(), '<div class="g-luu"><button class="g-nut" id="gNcL"'+(NC ? '' : ' disabled')+'>Lưu số quy định</button></div>'); ganNcs(); }
    else if (V.man === 'xep') { khungG('Sửa thứ tự', 'Ô hay dùng thì đưa lên trên', xepG(), '<div class="g-luu"><button class="g-nut" id="gXepOk">Xong</button></div>');
      on('[data-xep]', function(b){ var i = +b.getAttribute('data-xep'), j = i + +b.getAttribute('data-d'), t = V.xep[i], y = window.pageYOffset; if (j < 0 || j >= V.xep.length) return; V.xep[i] = V.xep[j]; V.xep[j] = t; V.xepK = t; ve(); window.scrollTo(0, y); });
      on('#gXepOk', function(){ luuXep(); }); on('#gXepDau', function(){ luuXep([]); }); }
    else if (a[0] === 'ke' && KE && (g = keNha().filter(function(k){ return k.id === a[1]; })[0])) khungG(tenKhu(g), 'Cần mấy, bấm Lấy mấy lần', '<div class="g-ds">'+KE.ds.filter(function(x){ return x.khu === g.id; }).map(hangL).join('')+'</div>', nutLay());
    else if (a[0] === 'lk' && (g = lkNhom().filter(function(x){ return x.id === a[1]; })[0])) khungG(g.ten, !g.lay.length ? 'Bán tới đâu, app tự trừ tới đó' : g.lay.some(function(x){ return dvk(x.dv) === 'gam'; }) ? 'Bấm Lấy cho tới đủ số' : 'Cần mấy, bấm Lấy mấy lần', '<div class="g-ds">'+g.lay.map(function(x){ return hangM(monN(goiK(x.k)), 'x'); }).join('')+g.tu.map(hangTu).join('')+'</div>', g.lay.length ? nutLuu('x') : navG());
    else if (a[0] === 'nt' && (g = nhomN().filter(function(x){ return x.id === a[1]; })[0])) khungG(g.ten, 'Nhập vào bao nhiêu?', '<div class="g-ds">'+g.m.map(function(x){ var y = monN(x[0]); return y ? hangM(y) : ''; }).join('')+'</div>'+chuHai(g), nutLuu());
    else {
      V.man = ''; var hai = vaiG() === 'ql' || vaiG() === 'tn', d = hn();
      box.innerHTML = '<div class="g-dau nha"><div class="g-h"><button class="g-lui" id="gRa" aria-label="Ra khỏi kho">'+ic('lui', 28)+'</button><p class="g-chao">'+esc(chaoG())+'<span id="gHoi"></span></p><div class="g-moc">'+thuG()+'<strong>'+(+d.slice(8,10))+'/'+(+d.slice(5,7))+'</strong></div></div><div class="g-hg"><label class="g-tim">'+ic('tim', 20)+'<input id="hTim" type="search" placeholder="Tìm món" aria-label="Tìm món" autocomplete="off" value="'+esc(V.q)+'"></label>'+(hai ? '<div class="g-gat" role="group" aria-label="Xem kho của">'+[['pv','Phục vụ'],['bep','Bếp']].map(function(x){ return '<button data-nha="'+x[0]+'" aria-pressed="'+(nha() === x[0])+'"'+(nha() === x[0] ? ' class="on"' : '')+'>'+x[1]+'</button>'; }).join('')+'</div>' : '')+'</div></div><div class="g-ran"></div><div class="g-b" id="knB">'+'<div class="g-tab"><button data-che="nhap">Nhập vào</button><button data-che="lay">Lấy ra</button></div><div id="hKq"></div></div>'+day;
      tabG(); kqTim(); on('#gRa', function(){ if (o.ra) o.ra(); }); on('#hTim', function(b){ V.q = b.value; kqTim(); }, 'oninput');
      on('[data-nha]', function(b){ V.nha = b.getAttribute('data-nha'); V.che = ''; V.l = {}; V.x = {}; V.kl = {}; V.q = ''; ve(); }); return; }
    on('#gLui', lui); on('.g-nav [data-t]', function(b){ chon(b.getAttribute('data-t')); }); ganK(); nutLG();
  }
  // nút quay lại trong màn, và nút quay lại của điện thoại: còn lớp nào đóng lớp đó, hết lớp thì trả về false
  function lui(){ var d = document.querySelector('.kn-dim'); if (d) { d.remove(); return true; } if (CG && CG.dangMo()) { CG.dong(); return true; } if (!box || !box.isConnected) return false; if (V.tab === 'kiem' && KK && KK.lui()) return true; if (V.tab !== 'kho') { chon('kho'); return true; } if (V.man === 'xep') { luuXep(); return true; } if (V.man === 'ch' && CH && CH.lui()) return true; if (V.man === 'ncs') { vao('nc:quay'); return true; } if (V.man || V.q) { V.man = ''; V.q = ''; V.lkDau = ''; V.cgVao = 0; ve(); window.scrollTo(0,0); napCg(); return true; } return false; }
  function vao(m){ if (m === 'ch' && CH) CH.vao(); V.man = m; V.q = ''; ve(); window.scrollTo(0,0); if (m === 'nc:quay') taiNc(); if (m === 'ch') napCh(); }
  function ganK(){
    on('[data-man]', function(b){ vao(b.getAttribute('data-man')); }); on('#hThem', function(){ V.them.hn = 1; kqTim(); }); on('#hLk', function(){ V.them.lk = 1; veKho(); });
    on('[data-lk]', function(b){ V.lkDau = b.getAttribute('data-lk'); vao(o.gm ? 'lk:'+nhomL(monN(V.lkDau).it) : 'lk'); var i = box.querySelector('[data-so]'); if (i && o.gm) { if (!i.value) i.parentNode.querySelector('[data-cong="1"]').click(); } else if (i) i.focus(); });
    ganL(box); on('[data-hm]', function(){}); [].forEach.call(box.querySelectorAll('[data-hm]'), ganM); on('#hLuu', function(b){ bamLuu(b.getAttribute('data-mm')); }); nutL();
  }
  function ganM(e){
    if (!o.gm) e.onclick = function(ev){ if (!ev.target.closest('button,input')) e.querySelector('input').focus(); };
    var i = e.querySelector('[data-so]'), M = i.getAttribute('data-mm'), k = i.getAttribute('data-so'); i.oninput = function(){ kho1(M)[k] = i.value; if (M !== 'x' && !V.idL) V.idL = ma('NB'); capCon(e); nutL(); };
    [].forEach.call(e.querySelectorAll('[data-cong]'), function(b){ b.onclick = function(){ var m = monN(k), kg = dvk(m.dv) === 'kg', n = (+num(i.value) || 0)+(+b.getAttribute('data-cong'))*(dvk(m.dv) === 'gam' ? 100 : 1); if (kg && n >= 100 && +num(i.value) < 100) return; i.value = chuSo(Math.max(0, n)); i.oninput(); }; });
    [].forEach.call(e.querySelectorAll('[data-dvn]'), function(b){ b.onclick = function(){ if (b.getAttribute('data-le')) V.le[k] = 1; else delete V.le[k]; var t = document.createElement('div'); t.innerHTML = hangM(monN(k), M); var n = t.firstChild; e.parentNode.replaceChild(n, e); ganM(n); nutL(); if (!o.gm) n.querySelector('input').focus(); }; });
  }
  function bamLuu(M){
    if (V.dang) return; var a = daGo(M), l = a.filter(function(m){ return la(m, M); }); if (!a.length) return; if (!l.length) return hoiLuu(M, a);
    var d = document.createElement('div'); d.className = 'kn kn-dim'+(o.gm ? ' gm' : ''); d.innerHTML = '<div role="dialog" aria-label="Kiểm lại số"><h2>Số này đúng không?</h2><div class="kn-card" style="padding:10px 14px">'+l.map(function(m){ return '<div style="font:'+(o.gm ? '400' : '800')+' 21px/1.4 var(--KH)">'+esc(m.ten)+': '+esc(chuM(m, soM(m, M), M))+'</div><div style="color:var(--muc2);margin-bottom:6px">'+(M === 'x' ? 'Kho ghi còn '+so(m.it.ton)+' '+esc(m.dv) : lan(m) ? 'Lần trước '+esc(chuM(m, lan(m), M)) : '')+'</div>'; }).join('')+'</div><div style="display:flex;gap:8px"><button class="kn-b o" data-d="1">Đúng</button><button class="kn-b" data-s="1">Sửa lại</button></div></div>';
    d.onclick = function(e){ var b = e.target.closest('button'); if (e.target !== d && !b) return; d.remove(); if (b && b.getAttribute('data-d')) hoiLuu(M, a); }; document.body.appendChild(d);
  }
  function hoiLuu(M, a){ if (!o.gm) return luuK(M, a); var b = { id:(M === 'x' ? V.idX : V.idL) || ma(M === 'x' ? 'XK' : 'NB'), ngay:hn(), bp:nha(), ds:a.map(function(m){ return { t:m.it.t, sl:soM(m, M), ghi:thung(m, M) ? chuM(m, soM(m, M), M) : '' }; }) };
    var ph = a.map(function(m){ return [m.ten, chuM(m, soM(m, M), M), thung(m, M) ? so(soM(m, M))+' '+m.dv : '']; }), chu = (M === 'x' ? 'Đã lấy ' : 'Đã nhập ')+ph.map(function(x){ return x[1]+' '+x[0]; }).join(', ');
    if (M === 'x') { V.x = {}; V.idX = ma('XK'); } else { V.l = {}; V.le = {}; V.idL = ma('NB'); } V.man = ''; V.lkDau = ''; V.q = ''; V.so = null;
    themQ({ api:M === 'x' ? 'nv_km_xuat' : 'nv_km_lam', b:b, chu:chu.slice(3) }); a.forEach(function(m, i){ ph[i][3] = m.it.ton; }); ve(); window.scrollTo(0,0); xongG(M, ph, chu); }
  function luuK(M, a){ var pid = M === 'x' ? V.idX : V.idL;
    var ds = a.map(function(m){ return { t:m.it.t, sl:soM(m, M), ghi:thung(m, M) ? chuM(m, soM(m, M), M) : '' }; }), t = a.map(function(m){ return chuM(m, soM(m, M), M)+' '+m.ten; }).join(', '); V.dang = 1; nutL(); [].forEach.call(box.querySelectorAll('[data-so]'), function(i){ i.disabled = true; });
    o.api(M === 'x' ? 'nv_km_xuat' : 'nv_km_lam', { id:pid, bp:nha(), ds:ds }).then(function(r){ V.dang = 0; (r.ds || []).forEach(function(x){ var it = gm(D, x.t); if (it) it.ton = x.ton; }); if (M === 'x') { V.x = {}; V.idX = ma('XK'); } else { V.l = {}; V.le = {}; V.idL = ma('NB'); } V.man = ''; V.lkDau = ''; V.q = ''; if (V.tab === 'kho') { ve(); window.scrollTo(0,0); } o.toast((M === 'x' ? '✓ Đã lấy ' : '✓ Đã nhập ')+t, 5000); V.so = null; taiHn(); taiKe(); tai(true).then(veNen).catch(function(){}); })
      .catch(function(e){ V.dang = 0; [].forEach.call(box.querySelectorAll('[data-so]'), function(i){ i.disabled = false; }); nutL(); o.toast('Chưa lưu được: '+e.message+'. Số vẫn còn, bấm lại nhé', 7000); });
  }
  // số mới tải ngầm về: đang ở trong nhóm hoặc đang tìm thì chỉ thay chữ "Kho còn"
  /* Tải sẵn (31/12/2026): vừa mở Nhà Gặm là lấy số kho ngầm, tới lúc bấm vào kho đã có số. 10 phút mới lấy lại một lần. */
  var sanLuc = 0;
  function san(){ if (o.chu || !o.gm || !o.vai() || gomTat || Date.now()-sanLuc < 600000 || (box && box.isConnected && box.offsetParent)) return; sanLuc = Date.now();
    D = D || apQ(nho()); var g = null, im = function(){}; tai(true).then(veNen, function(){ sanLuc = 0; SAN = null; }); taiKe(); taiGoi(); taiNc(); napCh(); napCg(); g = GM; if (g) SAN = { luc:Date.now(), p:Object.assign({}, g.p) }; if (g) g.ds.forEach(function(n){ g.p[n].catch(im); }); }
  function veNen(){
    if (!box || !box.isConnected) return; if (V.tab !== 'kho') { if (!V.dem && V.tab !== 'kiem') ve(); return; }
    if (!box.querySelector('#hTim') && !box.querySelector('#hLui') && !box.querySelector('#gLui')) { if (NGON) { veCho = veNen; return; } return ve(); } if (V.man === 'cg' || V.man === 'ch') return;
    if (V.man || V.q.trim()) { [].forEach.call(box.querySelectorAll('[data-hm]'), capCon); [].forEach.call(box.querySelectorAll('[data-hl]'), function(e){ var id = e.getAttribute('data-hl'); if (KE && mk(id)) capLay(id); }); return; }
    kqNen();
  }
  function taiHn(){ if (o.chu || o.gm) return; o.api('nv_ke_ls', { ngay:hn() }).then(function(j){ V.hn = j; if (V.tab === 'kho' && !V.man && !V.q.trim()) kqTim(); }).catch(function(){}); }
  function taiGoi(){ if (o.chu) return; o.api('nv_ke_goi', {}).then(function(j){ V.goi = j.goi; }).catch(function(){}); }

  /* --- Đặt hàng --- */
  function taiDat(){ o.api(o.chu ? 'chu_km_dat' : 'nv_km_dat', {}).then(function(j){ V.dat = j; if (V.tab === 'dat') ve(); }).catch(function(e){ if (!V.dat && B()) B().innerHTML = '<div class="kn-nt r">Chưa tải được: '+esc(e.message)+'</div>'; }); }
  function tinDon(m, ds){ return 'Gặm đặt hàng nha:\n'+ds.map(function(d){ return '• '+ten(d.ten)+': '+so(d.sl)+' '+(d.dv||''); }).join('\n')+'\nGiao 8/10 Nguyễn Thiện Thuật. Cảm ơn ạ!'; }
  function chep(t, msg){ var ok = function(){ o.toast(msg || 'Đã chép, dán vào Zalo cho mối nha', 4000); }, cu = function(){ var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch(e){ o.toast('Máy không cho chép'); } a.remove(); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, cu); else cu(); }
  function veDat(){
    var j = V.dat; if (!j) { B().innerHTML = '<div class="kn-ld">Đang tải các mối…</div>'; return; }
    if (!V.dbp) V.dbp = V.bp === 'bep' ? 'bep' : 'pv';
    var dsM = j.moi.filter(function(m){ return !m.an && m.bp === V.dbp; }), m = dsM.filter(function(x){ return x.k === V.moi; })[0] || dsM[0]; V.moi = m ? m.k : '';
    var X = m ? (V.dx[m.k] || (V.dx[m.k] = { s:{}, id:ma('DH') })) : null;
    if (X && !X.dau) { X.dau = 1; m.mon.forEach(function(z){ if (z.tt && !daDat(z)) X.s[z.ten] = z.hay; }); }
    function daDat(z){ return j.don.some(function(d){ return d.tt === 'cho' && d.ds.some(function(y){ return y.ten === z.ten || (z.kho && y.kho === z.kho); }); }); }
    var ro = function(z, i){ var onn = z.ten in X.s; return '<div class="kn-r"><button class="kn-ck'+(onn?' on':'')+'" data-ck="'+i+'">'+(onn?'✓':'')+'</button><span class="kn-n" data-ck2="'+i+'"><b>'+esc(ten(z.ten))+'</b>'+(z.kho ? '<small class="'+(z.tt?'do':'')+'">còn '+so(z.ton)+' '+esc(dv(z.dvK))+(z.tt==='het'?' · đã hết':z.tt?' · sắp hết':'')+'</small>' : '<small>mua gần nhất '+dm(z.cuoi)+'</small>')+(daDat(z) ? '<small class="xa">đã đặt, chờ giao</small>' : '')+'</span>'+
      (onn ? '<span class="kn-q"><button data-dt="'+i+'">−</button><input class="kn-i co" data-ds="'+i+'" inputmode="decimal" value="'+so(X.s[z.ten])+'"><button data-dc="'+i+'">+</button><small style="min-width:32px">'+esc(z.dv||'')+'</small></span>' : '<span style="font-size:12.5px;color:var(--muc2)">không đặt</span>')+'</div>'; };
    var q = kd(V.q), mon = m ? m.mon.map(function(z,i){ return { z:z, i:i }; }).filter(function(a){ return !q || kd(a.z.ten).indexOf(q) >= 0; }) : [], nh = V.them['d'+V.moi] || q ? mon : mon.filter(function(a,i){ return i < 12 || a.z.ten in X.s; });
    B().innerHTML = '<div class="kn-seg"><button data-db="bep" class="'+(V.dbp==='bep'?'on':'')+'">Bếp</button><button data-db="pv" class="'+(V.dbp==='pv'?'on':'')+'">Phục vụ</button></div>'+
      '<div class="kn-tab">'+dsM.map(function(x){ var n = x.mon.filter(function(z){ return z.tt && !daDat(z); }).length; return '<button class="kn-c'+(x.k===V.moi?' on':'')+'" data-m="'+esc(x.k)+'">'+esc(x.ten)+(n?'<u>'+n+'</u>':'')+'</button>'; }).join('')+'</div>'+
      (m ? (m.mon.length > 12 ? timO() : '')+'<div class="kn-card">'+nh.map(function(a){ return ro(a.z, a.i); }).join('')+'</div>'+(nh.length < mon.length ? '<button class="kn-mo" id="knThem">Xem thêm '+(mon.length-nh.length)+' món của mối này ▾</button>' : '')+'<div class="kn-ft"><button class="kn-b" id="knL"></button></div>' : '<div class="kn-nt">Chưa có mối nào.</div>')+
      '<div class="kn-h">Đơn 7 ngày gần đây</div>'+(j.don.map(function(d){ return '<div class="kn-card"><div class="kn-r" style="flex-wrap:wrap"><span class="kn-n"><b>'+esc(d.moi)+'</b><small>'+dm(d.ngay)+' '+esc(d.gio)+' · '+esc(d.nguoi)+'<br>'+d.ds.map(function(y){ return esc(ten(y.ten))+' '+so(y.sl)+' '+esc(y.dv||''); }).join(', ')+'</small></span><span class="kn-t '+(d.tt==='ve'?'g':'y')+'">'+(d.tt==='ve'?'đã về':'chờ giao')+'</span>'+(d.tt==='cho' ? '<div class="kn-w" style="width:100%"><button class="kn-b s" data-cd="'+esc(d.id)+'">'+(o.gm ? '' : '📋 ')+'Chép tin</button><button class="kn-b o s" data-dv="'+esc(d.id)+'">Hàng đã về</button><button class="kn-b o s" data-dh="'+esc(d.id)+'">Hủy đơn</button></div>' : '')+'</div></div>'; }).join('') || '<p style="color:var(--muc2);margin:0">Chưa có đơn nào.</p>')+goc();
    on('[data-db]', function(b){ V.dbp = b.getAttribute('data-db'); V.moi = ''; V.q = ''; veDat(); }); on('[data-m]', function(b){ V.moi = b.getAttribute('data-m'); V.q = ''; veDat(); }); on('#knThem', function(){ V.them['d'+V.moi] = 1; veDat(); }); ganTim(veDat);
    if (m) { var bat = function(b, a){ var z = m.mon[+b.getAttribute(a)]; if (z.ten in X.s) delete X.s[z.ten]; else X.s[z.ten] = z.hay; veDat(); }; on('[data-ck]', function(b){ bat(b,'data-ck'); }); on('[data-ck2]', function(b){ bat(b,'data-ck2'); });
      on('[data-dt]', function(b){ var z = m.mon[+b.getAttribute('data-dt')]; X.s[z.ten] = Math.max(1, X.s[z.ten]-1); veDat(); }); on('[data-dc]', function(b){ var z = m.mon[+b.getAttribute('data-dc')]; X.s[z.ten]++; veDat(); }); on('[data-ds]', function(b){ var v = num(b.value); if (v > 0) X.s[m.mon[+b.getAttribute('data-ds')].ten] = v; }, 'oninput');
      var n = Object.keys(X.s).length, l = box.querySelector('#knL'); l.textContent = n ? 'Đặt '+n+' món · '+m.ten : 'Tick món cần đặt'; l.disabled = !n || V.dang;
      on('#knL', function(){ var ds = m.mon.filter(function(z){ return z.ten in X.s; }).map(function(z){ return { ten:z.ten, sl:X.s[z.ten], dv:z.dv, kho:z.kho, hs:z.hs }; }); V.dang = 1; l.disabled = true; l.textContent = 'Đang lưu…';
        o.api(o.chu ? 'chu_km_dat_luu' : 'nv_km_dat_luu', { id:X.id, moi:m.ten, bp:m.bp, ds:ds }).then(function(){ V.dang = 0; delete V.dx[m.k]; V.dx[m.k] = { s:{}, id:ma('DH'), dau:1 }; chep(tinDon(m, ds), 'Đã đặt ✓ Tin đã chép sẵn, dán vào Zalo cho mối nha'); taiDat(); }).catch(function(e){ V.dang = 0; veDat(); o.toast('Chưa lưu được: '+e.message, 7000); }); }); }
    var P = o.chu ? 'chu_km_dat_' : 'nv_km_dat_';
    on('[data-cd]', function(b){ var d = j.don.filter(function(x){ return x.id === b.getAttribute('data-cd'); })[0]; chep(tinDon(d, d.ds)); });
    on('[data-dv]', function(b){ o.api(P+'ve', { id:b.getAttribute('data-dv') }).then(function(){ o.toast('Đã ghi hàng về. Nhớ chụp hóa đơn để nhập kho nha', 5000); taiDat(); }).catch(function(e){ o.toast(e.message, 5000); }); });
    on('[data-dh]', function(b){ if (confirm('Hủy đơn này?')) o.api(P+'huy', { id:b.getAttribute('data-dh') }).then(taiDat).catch(function(e){ o.toast(e.message, 5000); }); });
  }

  /* --- Kiểm kê: màn chung trong kiemke.js --- */
  var KK = null;
  function veKiem(){ if (!window.KiemKe) { B().innerHTML = '<div class="kn-nt r">Chưa tải được phần kiểm kê, mở lại app giúp nhé.</div>'; return; }
    KK = KK || KiemKe({ api:o.api, toast:o.toast, gm:o.gm, dem:function(n){ if (D && D.kkCho !== n) { D.kkCho = n; var b = box && box.querySelector('[data-t="kiem"]'); if (b) { var u = b.querySelector('u'); if (u) u.remove(); if (n) b.insertAdjacentHTML('beforeend', soCho()); } } }, xong:function(){ V.so = null; tai(true).catch(function(){}); if (o.gm) napCg(); } }); KK.mo(B()); }
  function soCho(){ return D && D.kkCho ? '<u style="text-decoration:none;background:#C5281C;color:#fff;border-radius:99px;padding:0 6px;font-size:12px;line-height:18px;margin-left:4px'+(o.gm ? ';position:absolute;top:5px;right:12%' : '')+'">'+D.kkCho+'</u>' : ''; }

  /* --- Lịch sử kho: ai cũng xem; tự sửa dòng của mình trong ngày, qua ngày thì xin; chỉ anh Đạt xóa (Điều hành) --- */
  function taiSo(){ var ng = V.ngay || hn(); o.api(o.chu ? 'chu_ke_ls' : 'nv_ke_ls', { ngay:ng }).then(function(j){ V.so = j; V.soN = ng; if (o.lsXong) o.lsXong(j); if (V.tab === 'so' && !V.fs) ve(); }).catch(function(e){ if (B() && V.tab === 'so') B().innerHTML = '<div class="kn-nt r">Chưa tải được: '+esc(e.message)+'</div>'; }); }
  function xoaChu(x){ var c = x.cu[x.cu.length-1]; return !x.song && c && /^anh Đạt .*· xóa$/.test(c.bo); }
  function lucBo(b){ var a = String(b).split(' · '), g = /(\d{1,2}:\d{2})/.exec(a[1] || ''); return { ai:a[0], gio:g ? g[1] : '', ly:a.slice(2).join(' · ') }; }
  function veSo(){
    var ng = V.ngay || hn(), nay = ng === hn(), j = V.so && V.soN === ng ? V.so : null, L = V.ls;
    var nav = '<div style="display:flex;gap:8px;align-items:center;margin-bottom:9px"><button class="kn-c" id="knTr">‹</button><b style="flex:1;text-align:center">'+(nay ? 'Hôm nay ' : 'Ngày ')+dm(ng)+'</b><button class="kn-c" id="knSa"'+(nay ? ' disabled style="opacity:.35"' : '')+'>›</button></div>'+(o.gm ? '' : '<div class="kn-seg">'+[['tat','Lịch sử'],['xuat','Phiếu xuất'],['nhap','Phiếu nhập']].map(function(t){ return '<button data-lo="'+t[0]+'" class="'+(L===t[0]?'on':'')+'">'+t[1]+'</button>'; }).join('')+'</div>');
    B().innerHTML = nav+(!j ? '<div class="kn-ld">Đang tải…</div>' : L === 'tat' ? lichSu(j, nay) : L === 'ngay' ? phieuNgay(j, ng) : phieu(j, L, ng));
    var di = function(n){ var t = new Date(Date.parse(ng+'T00:00:00Z')+n*864e5).toISOString().slice(0,10); if (t > hn()) return; V.ngay = t; V.so = null; V.fs = ''; ve(); taiSo(); };
    on('#knTr', function(){ di(-1); }); on('#knSa', function(){ di(1); }); on('[data-lo]', function(b){ V.ls = b.getAttribute('data-lo'); V.fs = ''; veSo(); napNgay(); }); on('[data-lb]', function(b){ V.lb = b.getAttribute('data-lb'); V.lai = ''; V.fs = ''; veSo(); }); on('[data-lm]', function(b){ V.lm = b.getAttribute('data-lm'); V.fs = ''; veSo(); }); on('[data-lai]', function(b){ V.lai = b.getAttribute('data-lai'); V.fs = ''; veSo(); });
    on('[data-hinh]', function(b){ hinhNgay(j, ng, b.getAttribute('data-hinh'), b.getAttribute('data-bc'), b); });
    on('#knChup', function(b){ chup(box.querySelector('#knHinh'), 'phieu-'+(L==='ngay'?'ca-ngay':L==='xuat'?'xuat':'nhap')+'-kho-'+ng+'.png', b); });
    if (!j) return; var tim = function(b, a){ return j.ds[+b.getAttribute(a)]; };
    on('[data-fs]', function(b){ var i = b.getAttribute('data-fs'), xc = j.ds[+i];
      if (CG && CG.suaId && /^CG-/.test(String(xc.id))) { var chuB = b.textContent; b.disabled = true; b.textContent = '…'; var tra = function(){ if (b.isConnected) { b.disabled = false; b.textContent = chuB; } };   // chân gà sửa ngay trong tấm của tủ chân gà
        CG.suaId(xc.id.slice(3), function(){ taiSo(); tai(true).catch(function(){}); }, function(m){ tra(); o.toast(m, 5000); }); setTimeout(tra, 1500); return; }
      V.fs = V.fs === i ? '' : i; V.fsl = j.ds[+i].sl; V.fly = ''; veSo(); });
    var doi = function(v){ if (v === '' || v < 0) return; V.fsl = r3(v); var x = j.ds[+V.fs], n = box.querySelector('#fsL'); if (n) n.textContent = chuNut(x, nay); };
    on('#fsT', function(){ doi(Math.max(0, V.fsl-1)); box.querySelector('#fsI').value = so(V.fsl); }); on('#fsC', function(){ doi(V.fsl+1); box.querySelector('#fsI').value = so(V.fsl); }); on('#fsI', function(b){ doi(num(b.value)); }, 'oninput'); on('#fsY', function(b){ V.fly = b.value; }, 'oninput');
    on('#fsL', function(b){ var x = j.ds[+V.fs]; if (V.fsl === x.sl) { V.fs = ''; veSo(); return; } if (!nay && !String(V.fly).trim()) { o.toast('Ghi giúp lý do để anh Đạt duyệt'); box.querySelector('#fsY').focus(); return; } b.disabled = true; b.textContent = 'Đang gửi…';
      (nay ? o.api('nv_ke_sua', { id:x.id, t:x.t, sl:V.fsl }) : o.api('nv_ke_xin', { id:ma('XS'), pid:x.id, t:x.t, sl:V.fsl, ly:V.fly })).then(function(){ V.fs = ''; o.toast(nay ? 'Đã sửa ✓ kho đã cập nhật' : 'Đã gửi, chờ anh Đạt duyệt'); taiSo(); tai(true).catch(function(){}); }).catch(function(e){ b.disabled = false; b.textContent = chuNut(x, nay); o.toast('Chưa được: '+e.message, 6000); }); });
    on('[data-xc]', function(b){ var x = tim(b, 'data-xc'); if (b.getAttribute('data-hoi') !== '1') { b.setAttribute('data-hoi','1'); b.textContent = 'Xóa thật?'; setTimeout(function(){ if (b.isConnected) { b.removeAttribute('data-hoi'); b.textContent = 'Xóa'; } }, 4000); return; } b.disabled = true; b.textContent = '…'; o.api('chu_ke_xoa', { id:x.id, t:x.t }).then(function(){ o.toast('Đã xóa, kho cộng trừ lại ✓'); taiSo(); }).catch(function(e){ b.disabled = false; b.textContent = 'Xóa'; o.toast(e.message, 6000); }); });
  }
  function chuNut(x, nay){ var d = dv(x.dv); return !nay ? 'Gửi anh Đạt duyệt' : V.fsl === x.sl ? 'Thôi, không sửa' : !V.fsl ? 'Bấm nhầm, bỏ dòng này' : 'Sửa '+so(x.sl)+' thành '+so(V.fsl)+' '+d; }
  /* Lọc Lịch sử (25/12/2026): nhân viên chỉ thấy việc của mình (máy chủ cũng chặn), quản lý chọn Bếp / Phục vụ rồi chọn từng người. Từng lần và Cả ngày dùng chung bộ lọc. */
  function toiSo(){ return (KE && KE.ten) || (D && D.ten) || ''; }
  function xemHet(){ return !o.gm || vaiG() === 'ql'; }
  function theoBp(ds){ var lb = xemHet() ? V.lb : ''; return ds.filter(function(x){ return !lb || (x.bp === 'pv' ? 'pv' : 'bep') === lb; }); }
  function locSo(ds){ if (!o.gm) return ds; var ai = xemHet() ? V.lai : toiSo(); return ds.filter(function(x){ return (xemHet() && !ai || x.nguoi === ai) && (!V.lm || (V.lm === 'lay' ? x.loai === 'xuat' : x.loai === 'lam' || x.loai === 'nhap')); }); }
  function hoa(t){ t = String(t || ''); return t.charAt(0).toUpperCase()+t.slice(1); }
  // một khung gọn, mỗi dòng một câu hỏi, nút cùng cỡ cùng chữ; tên người chỉ hiện ai có nhập, lấy trong ngày
  function nutLoc(ds){
    var het = xemHet(), co = {}, ai; theoBp(ds).forEach(function(x){ if (x.nguoi) co[x.nguoi] = 1; }); if (V.lai) co[V.lai] = 1; ai = Object.keys(co).sort(function(a, b){ return a.localeCompare(b, 'vi'); });
    var hang = function(t, th, nay, a, c){ return '<div class="g-lh"><span>'+t+'</span><div class="'+(c || '')+'" role="group" aria-label="'+t+'">'+a.map(function(x){ return '<button '+th+'="'+esc(x[0])+'" aria-pressed="'+(nay === x[0])+'"'+(nay === x[0] ? ' class="on"' : '')+'>'+esc(x[1])+'</button>'; }).join('')+'</div></div>'; };
    return '<div class="g-loc">'+hang('Xem', 'data-lo', V.ls, [['tat','Từng lần'],['ngay','Cả ngày']])+(het ? hang('Bộ phận', 'data-lb', V.lb, [['','Tất cả'],['bep','Bếp'],['pv','Phục vụ']]) : '')+
      hang('Loại', 'data-lm', V.lm, [['','Cả hai'],['nhap','Nhập vào'],['lay','Lấy ra']])+(het && ai.length ? hang('Người', 'data-lai', V.lai, [['','Tất cả']].concat(ai.map(function(t){ return [t, hoa(t)]; })), 'ng') : '')+'</div>';
  }
  function chuaCo(){ return (xemHet() ? V.lai || ({ bep:'Bếp', pv:'Phục vụ' }[V.lb] || 'Ngày này') : 'Bạn')+' chưa '+(V.lm === 'lay' ? 'lấy ra món nào' : V.lm === 'nhap' ? 'nhập vào món nào' : 'nhập hay lấy món nào')+(xemHet() && !V.lai && !V.lb ? '' : ' trong ngày này')+'.'; }
  function lichSu(j, nay){
    var lb = o.gm ? '' : V.lb, toi = o.chu ? '' : toiSo(), ds = j.ds.map(function(x,i){ x.i = i; return x; }).filter(function(x){ return (o.chu || !xoaChu(x)) && (!lb || (lb === 'pv' ? x.bp === 'pv' : x.bp !== 'pv')); }), cg = CGL ? CGL.layNgay(V.ngay || hn()) : [];
    if (cg && cg.length && lb !== 'bep') ds = ds.concat(cg.map(function(x){ return { cg:1, i:'cg', t:x.t, dv:x.dv, sl:x.sl, gio:x.gio, nguoi:x.nguoi, loai:'xuat', bp:'pv', song:1, cu:[], ghi:'từ tủ bếp lên tủ phục vụ' }; })).sort(function(a, b){ return a.gio < b.gio ? 1 : a.gio > b.gio ? -1 : 0; });
    var V2 = { xuat:'lấy', lam:'nhập', nhap:'nhập', kiem:'kiểm kê' }, loc = o.gm ? nutLoc(ds) : ''; if (o.gm) ds = locSo(theoBp(ds));
    return o.gm ? loc+thanSo() : '<div class="kn-w" style="margin-bottom:9px">'+[['','Tất cả'],['bep','Bếp'],['pv','Phục vụ']].map(function(t){ return '<button class="kn-c'+(lb===t[0]?' on':'')+'" style="padding:6px 13px" data-lb="'+t[0]+'">'+t[1]+'</button>'; }).join('')+'</div>'+thanSo();
    function thanSo(){ return (nay || o.chu ? '' : '<div class="kn-nt">Qua ngày rồi thì không tự sửa được. Bấm <b>Xin sửa</b>, anh Đạt duyệt thì số kho mới đổi.</div>')+
      (ds.length ? '<div class="kn-card">'+ds.map(function(x){ var d = esc(dv(x.dv)), dau = x.cu[0], c = x.cu[x.cu.length-1], b = c && lucBo(c.bo), cua = x.song && !x.cg && (x.loai === 'xuat' || x.loai === 'lam'), i = String(x.i);
        return '<div class="kn-r ls"><span class="ls-g">'+esc(x.gio)+'</span><span class="kn-n'+(x.song ? '' : ' ls-x')+'"><b>'+esc(o.gm ? hoa(x.nguoi) : x.nguoi)+' '+V2[x.loai]+' '+so(x.song ? x.sl : dau.sl)+' '+d+' '+esc(tenM(x))+'</b><small><span class="kn-t '+(x.bp==='pv'?'y':'g')+'">'+(x.loai==='nhap'?'Hóa đơn':x.bp==='pv'?'Phục vụ':BP[x.bp]||'Bếp')+'</span>'+(x.tu != null && x.den != null ? '&nbsp; kho '+so(x.tu)+' → '+so(x.den) : '')+(ghiD(x) ? '&nbsp; '+esc(ghiD(x)) : '')+'</small>'+
          (b ? '<small class="ls-s">'+esc(b.ai)+' '+esc(b.ly.replace(/^duyệt sửa: /,'duyệt sửa, '))+(b.gio ? ' '+b.gio : '')+(x.song ? ' · '+so(dau.sl)+' còn '+so(x.sl) : '')+'</small>' : '')+(x.xin ? '<small style="margin-top:3px"><span class="kn-t '+(x.xin.tt==='cho'?'y':'r')+'">'+(x.xin.tt==='cho' ? 'Chờ anh Đạt duyệt: '+so(x.sl)+' thành '+so(x.xin.moi) : 'Anh Đạt không duyệt sửa')+'</span></small>' : '')+'</span>'+
          (!cua ? '' : o.chu ? '<button class="kn-b o s" style="color:var(--do)!important;border-color:var(--do)" data-xc="'+i+'">Xóa</button>' : x.nguoi === toi ? '<button class="kn-b o s" data-fs="'+i+'">'+(nay ? 'Sửa' : 'Xin sửa')+'</button>' : '')+'</div>'+
          (V.fs === i && cua && !o.chu ? '<div class="ls-f"><div style="display:flex;align-items:center;gap:10px"><b style="flex:1;font-size:14px">Số đúng là mấy '+d+'?</b><span class="kn-q"><button id="fsT">−</button><input class="kn-i co" id="fsI" inputmode="decimal" value="'+so(V.fsl)+'"><button id="fsC">+</button></span></div>'+(nay ? '' : '<input class="kn-in" id="fsY" style="margin:9px 0 0" placeholder="Lý do, vd: đếm lại có 36" value="'+esc(V.fly)+'">')+'<button class="kn-b" id="fsL" style="margin-top:9px;padding:11px">'+esc(chuNut(x, nay))+'</button></div>' : ''); }).join('')+'</div>' : '<div class="kn-nt">'+(o.gm ? esc(chuaCo()) : 'Ngày này chưa có ai nhập xuất trong app.')+'</div>')+(cg ? '' : '<div class="kn-nt">Ngày này đã lâu, phần lấy chân gà xem trong Tủ chân gà, Báo cáo.</div>'); }
  }
  // sổ chân gà nằm riêng: Sổ Quán dùng chung CG, Điều hành mở một bản chỉ để đọc
  var CGL = o.gm ? CG : o.chu && window.TuCG ? TuCG.tao({ api:o.api, toast:o.toast, chu:1 }) : null;
  function napNgay(){ if (CGL && (V.ls === 'ngay' || V.ls === 'tat')) CGL.nap(function(){ if (V.tab === 'so' && !V.fs && V.so) veSo(); }); }
  /* Cả ngày (25/12/2026): bảng trên màn và hình gửi Zalo dùng chung số, chia Bếp / Phục vụ, Lấy ra / Nhập vào, rồi theo nhóm món. */
  function nhomH(x){   // [mã, tên, thứ tự]
    var k = goiK(kd(x.t)), i, g, n; if (/^(chan|rut)\b/.test(k)) return ['cg', 'Chân gà', 0];
    if (/^(nuoc (mam|tuong|cot)|mam|hat nem|bot ngot|duong|muoi|dau (an|hao|dieu)|sa ?te|tuong|chao|giam|bo$|sua|gia vi|tieu|mat ong)\b/.test(k)) return ['gv', x.bp === 'pv' ? 'Mắm, muối, sốt' : 'Gia vị, sốt, sữa', 1];
    if (x.bp === 'pv') { g = (D.nt || []); for (i = 0; i < g.length; i++) if (g[i].bp === 'pv' && g[i].m.some(function(m){ return m[0] === k; })) return [g[i].id, g[i].ten, 2+i]; return ['khac', 'Món khác', 99]; }
    if (/^dau phong\b/.test(k)) return nhomH({ t:'hành', bp:x.bp });
    n = nhomL(theoK(k) || { k:k }); if (n === 'giam') return ['gv', 'Gia vị, sốt, sữa', 1]; if (n === 'khac' && /^(hanh|dau|toi)\b/.test(k)) n = 'trung';
    for (i = 0; i < NHOML.length; i++) if (NHOML[i][0] === n) return [n, NHOML[i][1], n === 'khac' ? 99 : 2+i]; return ['khac', 'Món khác', 99];
  }
  function ghiD(x){ return o.gm && CG && x.song && x.loai === 'lam' && /^CG-/.test(String(x.id)) && CG.ghiId(String(x.id).replace(/^CG-/, '')) || x.ghi; }
  function dsNgay(j, ng){ return j.ds.concat(((CG && CG.layNgay(ng)) || []).map(function(x){ x.song = 1; x.loai = 'xuat'; x.bp = 'pv'; x.ghi = ''; return x; })).filter(function(x){ return x.song && x.loai !== 'kiem' && x.ghi !== 'cân tủ chân gà'; }); }
  function gomNgay(ds, bp){   // [{bp, M, n, nhom:[{ten, ds:[món]}]}]
    var S = {}; ds.forEach(function(x){ var b = x.bp === 'pv' ? 'pv' : 'bep', M = x.loai === 'xuat' ? 'x' : 'l'; if (bp && b !== bp) return; var s = S[b+M] || (S[b+M] = { bp:b, M:M, n:0, g:{} }), h = nhomH(x), g = s.g[h[0]] || (s.g[h[0]] = { ten:h[1], tt:h[2], m:{} }), k = kd(x.t)+'|'+x.dv, y = g.m[k];
      if (!y) { var z = monN(goiK(kd(x.t))); y = g.m[k] = { ten:hoa(z ? z.ten : tenM(x)), dv:x.dv, sl:0, den:null, a:[] }; s.n++; } y.sl = r3(y.sl+x.sl); if (y.den == null) y.den = x.cuoi != null ? x.cuoi : x.den; y.a.push(x); });
    return ['bepx','bepl','pvx','pvl'].map(function(k){ return S[k]; }).filter(Boolean).map(function(s){ s.nhom = Object.keys(s.g).map(function(k){ return s.g[k]; }).sort(function(a, b){ return a.tt-b.tt; }); s.nhom.forEach(function(g){ g.ds = Object.keys(g.m).map(function(k){ return g.m[k]; }).sort(function(a, b){ return a.ten.localeCompare(b.ten, 'vi'); });
      g.ds.forEach(function(y){ y.a.sort(function(a, b){ return a.gio < b.gio ? -1 : a.gio > b.gio ? 1 : 0; }); }); }); return s; });
  }
  function tenBp(b){ return { bep:'Bếp', pv:'Phục vụ' }[b] || 'Bếp và phục vụ'; }
  function tenSec(s){ return tenBp(s.bp)+' '+(s.M === 'x' ? 'lấy ra' : 'nhập vào'); }
  function phieuNgay(j, ng){
    var bp = xemHet() ? V.lb : '', treo = qToi().length+choToi().length, het = dsNgay(j, ng), loc = locSo(het), ds = theoBp(loc), S = gomNgay(ds, ''), co = {};
    var bang = S.map(function(s){ return '<tr><td colspan="3" class="kv">'+tenSec(s)+'<i>'+s.n+' món</i></td></tr>'+s.nhom.map(function(g){ return '<tr><td colspan="3" class="nm">'+esc(g.ten)+'</td></tr>'+g.ds.map(function(y){ return '<tr><td><b>'+esc(y.ten)+'</b>'+(y.den == null ? '' : '<small>kho còn '+so(y.den)+'</small>')+'</td><td class="sl">'+so(y.sl)+'<small>'+esc(dv(y.dv))+'</small></td><td class="ai">'+y.a.map(function(x){ return '<span><b>'+esc(hoa(x.nguoi))+'</b> '+(y.a.length > 1 ? so(x.sl)+', ' : '')+esc(x.gio)+'</span>'; }).join('')+'</td></tr>'; }).join(''); }).join(''); }).join('');
    var nguoi = het.filter(function(x){ var a = xemHet() ? V.lai : toiSo(); return !a || x.nguoi === a; }); nguoi.forEach(function(x){ var M = x.loai === 'xuat' ? 'x' : 'l'; co[M] = co[M+(x.bp === 'pv' ? 'pv' : 'bep')] = 1; });
    var luu = !nguoi.length ? '' : treo ? '<button class="g-nut r" disabled>Đang gửi nốt '+treo+' lần…</button>' : '<div class="g-loc g-xh"><p>Lưu hình gửi Zalo</p>'+[['x','Báo cáo xuất'],['l','Báo cáo nhập']].map(function(m){ return '<div class="g-lh"><span>'+m[1]+'</span><div>'+(xemHet() ? [['','Tất cả'],['bep','Bếp'],['pv','Phục vụ']] : [['','Lưu hình']]).map(function(t){ return '<button data-hinh="'+t[0]+'" data-bc="'+m[0]+'" aria-label="Lưu hình '+m[1].toLowerCase()+', '+t[1].toLowerCase()+'"'+(co[m[0]+t[0]] ? '' : ' disabled')+'>'+t[1]+'</button>'; }).join('')+'</div></div>'; }).join('')+'</div>';
    return nutLoc(het)+luu+(ds.length ? '<div class="kn-ph g-ngay"><div class="bd"><table class="ph-t"><tr><th>Món</th><th>Tổng</th><th>Ai, lúc nào</th></tr>'+bang+'</table></div></div>' : '<div class="kn-nt">'+esc(chuaCo())+'</div>')+
      (!CG || CG.layNgay(ng) || bp === 'bep' ? '' : '<p class="g-ai">Ngày này đã lâu, phần lấy chân gà xem trong Tủ chân gà, Báo cáo.</p>');
  }
  /* Hình gửi Zalo: báo cáo xuất và báo cáo nhập là 2 hình riêng, chỉ có món, số, kho còn (ai, lúc nào thì xem trên app). Khổ ngang rộng, 2 cột (nhiều món quá thì 3 cột), chia nhóm, coi trọn trên một màn điện thoại. */
  function hinhNgay(j, ng, bp, M, nut){
    var ai = xemHet() ? V.lai : toiSo(), S = gomNgay(dsNgay(j, ng).filter(function(x){ return (M === 'x') === (x.loai === 'xuat') && (!ai || x.nguoi === ai); }), bp), k = document.createElement('div'), chu = nut.textContent; if (!S.length) { o.toast('Chưa có món nào để lưu hình'); return; }
    var dong = function(y){ return '<div class="zd"><b>'+esc(y.ten)+'</b><strong>'+so(y.sl)+' <small>'+esc(dv(y.dv))+'</small></strong><span'+(y.den != null && y.den <= 0 ? ' class="do"' : '')+'>'+(y.den == null ? '–' : so(y.den))+'</span></div>'; };
    var dau = '<div class="zd zt"><b>Món</b><strong>'+(M === 'x' ? 'Xuất' : 'Nhập')+'</strong><span>Tồn kho</span></div>';
    var khoi = []; S.forEach(function(s, si){ khoi[si] = []; s.nhom.forEach(function(g){ var n = g.ds.length, c = n > 6 ? Math.ceil(n/Math.ceil(n/5)) : n; for (var i = 0; i < n; i += c) khoi[si].push('<div class="zn'+(i ? ' tiep' : '')+'"><h4>'+esc(g.ten)+(i ? ' (tiếp)' : '')+'</h4>'+g.ds.slice(i, i+c).map(dong).join('')+'</div>'); }); });
    // chia khối vào cột theo đúng thứ tự, sao cho cột cao nhất là thấp nhất
    var chia = function(h, C){ var tot = null, thu = function(cat, tu){ if (cat.length === C-1) { var m = 0, d = 0; cat.concat(h.length).forEach(function(c){ var t = 0; for (; d < c; d++) t += h[d]; m = Math.max(m, t); }); if (!tot || m < tot[0]) tot = [m, cat]; return; } for (var i = tu; i <= h.length; i++) thu(cat.concat(i), i); }; thu([], 1); return tot[1].concat(h.length); };
    var dung = function(W, C){
      k.style.width = W+'px'; k.innerHTML = '<div class="zh"><div><b>'+(M === 'x' ? 'Báo cáo xuất kho' : 'Báo cáo nhập kho')+'</b><span>Tiệm Ăn Gặm</span></div><div><b>'+dm(ng)+'/'+ng.slice(0,4)+'</b><span>'+esc(ai ? hoa(ai)+(bp ? ', '+tenBp(bp).toLowerCase() : '') : tenBp(bp))+'</span></div></div>'+
        S.map(function(s){ return '<div class="zs"><h3>'+tenBp(s.bp)+'<i>'+s.n+' món</i></h3><div class="zc">'+Array(C+1).join('<div></div>')+'</div></div>'; }).join('')+'<div class="zf">Người lưu: '+esc(hoa((D && D.ten) || ''))+(ng === hn() ? ', lúc '+gioNay() : '')+'</div>';
      [].forEach.call(k.querySelectorAll('.zc'), function(z, si){ var c = z.children; c[0].innerHTML = khoi[si].join(''); var h = [].map.call(c[0].children, function(e){ return e.offsetHeight; }), cat = chia(h, C), d = 0; cat.forEach(function(e, i){ c[i].innerHTML = e > d ? dau+khoi[si].slice(d, e).join('') : ''; d = e; }); });
    };
    k.className = 'kn gm g-zalo'; document.body.appendChild(k); nut.disabled = true; nut.textContent = 'Đang làm…';
    var xong = function(){ k.remove(); nut.disabled = false; nut.textContent = chu; };
    (document.fonts && document.fonts.ready || Promise.resolve()).then(function(){ dung(700, 2); if (k.offsetHeight > 700*2.1) dung(1080, 3); return veAnh(k, 'bao-cao-'+(M === 'x' ? 'xuat' : 'nhap')+'-'+(ai ? kd(ai).replace(/\s+/g, '-') : bp === 'pv' ? 'phuc-vu' : bp || 'tat-ca')+'-'+ng+'.png'); }).then(function(f){ xong(); guiAnh(f); }, function(e){ xong(); o.toast(e.message); });
  }
  function phieu(j, L, ng){
    var xu = L === 'xuat', g = {}, tt = [], n = 0, ng2 = {}; j.ds.forEach(function(x){ if (!x.song || (xu ? x.loai !== 'xuat' : x.loai !== 'lam' && x.loai !== 'nhap')) return; n++; ng2[x.nguoi] = 1;
      var k = xu ? x.khu || 'le' : x.loai, h = g[k] || (g[k] = {}), t = kd(x.t), y = h[t] || (h[t] = { t:x.t, dv:x.dv, sl:0, ai:{}, thu:[], ghi:[], tu:null, den:null }); y.sl = r3(y.sl+x.sl); y.ai[x.nguoi] = r3((y.ai[x.nguoi]||0)+x.sl); if (/ký/.test(x.ghi)) y.ghi.push(x.ghi); if (x.tu != null) { y.den = y.den == null ? x.den : y.den; y.tu = x.tu; } });
    j.khu.forEach(function(k){ if (g[k.id]) tt.push([k.id, (o.gm ? '' : k.ico+' ')+k.ten]); }); [['khac','Kệ đã cất'],['le',tt.length ? 'Xuất khác' : 'Xuất kho'],['lam','Bếp, phục vụ nhập'],['nhap','Theo hóa đơn']].forEach(function(k){ if (g[k[0]]) tt.push(k); });
    if (!n) return '<div class="kn-nt">Ngày này chưa có '+(xu ? 'ai lấy đồ' : 'món nào nhập')+'.</div>';
    var mon = 0, co = false; tt.forEach(function(k){ Object.keys(g[k[0]]).forEach(function(t){ mon++; if (g[k[0]][t].tu != null) co = true; }); });
    return '<div class="kn-ph" id="knHinh"><div class="hd">Phiếu '+(xu ? 'xuất' : 'nhập')+' kho<span>Tiệm Ăn Gặm<br>'+dm(ng)+'/'+ng.slice(0,4)+'</span></div><div class="bd"><table class="ph-t"><tr><th>Món</th><th>'+(xu ? 'Xuất' : 'Nhập')+'</th><th>'+(xu ? 'Ai lấy' : 'Ai nhập')+'</th>'+(co ? '<th>Kho còn</th>' : '')+'</tr>'+tt.map(function(k){ var h = g[k[0]]; return '<tr><td colspan="'+(co?4:3)+'" class="kv">'+esc(k[1])+'</td></tr>'+Object.keys(h).map(function(t){ var y = h[t], ai = Object.keys(y.ai); return '<tr><td><b>'+esc(tenM(y))+'</b>'+(y.ghi.length ? '<small>'+esc(y.ghi.join(', '))+'</small>' : '')+'</td><td class="sl">'+so(y.sl)+'<small>'+esc(dv(y.dv))+'</small></td><td style="font-size:13px">'+ai.map(function(a){ return esc(a)+(ai.length > 1 ? ' '+so(y.ai[a]) : ''); }).join('<br>')+'</td>'+(co ? '<td>'+(y.den == null ? '' : so(y.den)+'<small>từ '+so(y.tu)+'</small>')+'</td>' : '')+'</tr>'; }).join(''); }).join('')+'</table><p style="margin:10px 0 0;font-size:12.5px;color:var(--muc2)">'+mon+' món, '+Object.keys(ng2).length+' bạn '+(xu ? 'lấy' : 'nhập')+'.</p></div></div><button class="kn-b" id="knChup">'+(o.gm ? '' : '⬇ ')+'Lưu hình gửi Zalo</button>';
  }
  function chup(el, tenF, nut){ nut.disabled = true; veAnh(el, tenF).then(function(f){ nut.disabled = false; guiAnh(f); }, function(e){ nut.disabled = false; o.toast(e.message); }); }
  // lần trước nhập xong tắt app liền, phiếu còn nằm trong máy: mở app lên là gửi tiếp, khỏi chờ vào màn kho
  if (!o.chu && (Q.length || CHO.length)) setTimeout(function(){ if (o.vai()) { guiQ(true); guiCho(true); } }, 1500);
  return { mo:mo, san:san, khung:khung, tai:tai, lui:lui, xoaNho:function(){ luotNg++; SAN = null; sanLuc = 0; dang = null; OC = {}; try { localStorage.removeItem(lo1); } catch(e){} if (CH) CH.xoaNho(); NC = null; ncL = ''; V.kl = {}; V.che = ''; V.cgVao = 0; D = null; KE = null; V.goi = null; V.dem = null; V.ls = 'tat'; V.ngay = ''; try { localStorage.removeItem(lke); } catch(e){} try { localStorage.removeItem(lsk); } catch(e){} V.x = {}; V.l = {}; V.le = {}; V.man = ''; V.nha = ''; V.hn = null; if (CG) CG.xoaNho(); if (KK) KK.xoaNho(); V.bp = ''; V.dbp = ''; V.dat = null; V.so = null; V.lb = ''; V.lm = ''; V.lai = ''; } };
}
window.KhoNha = { tao:taoKho, kd:kd, so:so, num:num, dv:dv, ten:ten, dm:dm, esc:esc, dvk:dvk };
})();
