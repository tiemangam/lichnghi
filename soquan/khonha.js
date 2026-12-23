/* KHO NHÀ GẶM (23/12/2026) – dùng chung cho Sổ Quán và app quản lý.
   Màn: Xuất kho · Bếp nhập · Đặt hàng · Kiểm kê · Hôm nay; và khung "Nhập kho" gắn dưới hóa đơn.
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
'.kn .kn-ld{padding:30px 0;text-align:center;color:var(--muc2)}.kn select.kn-in{appearance:auto}.kn .kn-w{display:flex;flex-wrap:wrap;gap:6px}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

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
var PV = ['nuoc','trang','bb'], BP = { bep:'Bếp', pv:'Phục vụ', tn:'Thu ngân' }, LOAI = { nhap:'Nhập', lam:'Bếp nhập', xuat:'Xuất', kiem:'Kiểm kê' };
function laPV(x){ return PV.indexOf(x.nhom) >= 0 || /tiger|sai gon|bia/.test(x.k); }

function taoKho(o){   // o = { api(name, body) → Promise, toast(msg, ms), vai() }
  var D = null, dang = null, lsk = 'gam_km_dau';
  function nho(){ try { var c = JSON.parse(localStorage.getItem(lsk) || 'null'); return c && c.items ? c : null; } catch(e){ return null; } }
  function tai(lai){ if (dang) return dang; if (D && !lai) return Promise.resolve(D);
    dang = o.api('nv_km_dau', {}).then(function(j){ dang = null; D = j; try { localStorage.setItem(lsk, JSON.stringify(j)); } catch(e){} return j; }, function(e){ dang = null; throw e; }); return dang; }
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
  function tron(v, it){ return it && kd(it.dv) === 'con' ? Math.max(1, Math.round(v)) : v; }   // gà mua theo ký → số con chẵn
  function khung(el, dong, giu, doi){   // giu: {key: {kho, hs, bo}} – lựa chọn tay của lần này; dong: [{ten, sl, dv}]
    var d = sau(); el.classList.add('kn'); if (!d) { el.innerHTML = '<div class="kn-nt">Đang tải danh sách kho…</div>'; tai().then(function(){ if (el.isConnected) { khung(el, dong, giu, doi); if (doi) doi(); } }).catch(function(e){ el.innerHTML = '<div class="kn-nt r">Chưa tải được kho: '+esc(e.message)+'. Vẫn lưu hóa đơn được, chỉ chưa nhập kho.</div>'; }); return null; }
    var vao = [], ko = [], moi = [], tuoi = [];
    dong.forEach(function(x){ if (!x.ten) return; var k = kd(x.ten)+'|'+dvk(x.dv), g = giu[k] || ghepCua(d, x.ten, x.dv), z = { x:x, k:k, g:g }; (!g ? moi : g.bo ? ko : g.bep ? tuoi : vao).push(z); });
    var sel = function(z){ var by = {}; d.items.forEach(function(i){ (by[i.nhom] = by[i.nhom] || []).push(i); }); return '<select class="kn-in" data-ch="'+esc(z.k)+'" style="margin:6px 0 0"><option value="">Chọn món trong kho…</option>'+d.nhomDs.filter(function(g){ return by[g.id]; }).map(function(g){ return '<optgroup label="'+esc(g.ten)+'">'+by[g.id].slice().sort(function(a,b){ return a.t.localeCompare(b.t,'vi'); }).map(function(i){ return '<option value="'+esc(i.t)+'"'+(z.g && z.g.kho===i.t ? ' selected' : '')+'>'+esc(ten(i.t))+' ('+esc(dv(i.dv))+')</option>'; }).join('')+'</optgroup>'; }).join('')+'</select>'; };
    var rVao = function(z){ var it = gm(d, z.g.kho), dK = it ? dv(it.dv) : '', sl = num(z.x.sl), q = sl === '' ? '' : tron(sl * z.g.hs, it), sua = z.g.sua;
      return '<div class="kn-r" style="flex-wrap:wrap"><span class="kn-n"><b>'+esc(ten(z.g.kho))+(z.g.doan ? ' <span class="kn-t y">app đoán</span>' : '')+'</b><small>hóa đơn: '+esc(z.x.ten)+' '+so(sl)+' '+esc(z.x.dv||'')+'</small></span><span class="xa" style="font:800 17px var(--KH)">'+(q === '' ? '?' : '+'+so(q))+' <small style="font:500 12px system-ui">'+esc(dK)+'</small></span><button class="kn-b o s" data-sua="'+esc(z.k)+'" style="padding:5px 9px">✎</button>'+
        (sua ? '<div style="width:100%">'+sel(z)+'<div style="display:flex;gap:8px;align-items:center;margin-top:7px;font-size:14px">1 '+esc(z.x.dv||'đơn vị')+' = <input class="kn-i" data-hs="'+esc(z.k)+'" inputmode="decimal" value="'+so(z.g.hs)+'"> '+esc(dK)+' <button class="kn-b o s" data-bo="'+esc(z.k)+'" style="margin-left:auto">Không vào kho</button></div></div>' : '')+'</div>'; };
    el.innerHTML = '<div class="kn-h">📦 Nhập kho luôn</div>'+
      (moi.length ? '<div class="kn-card" style="background:var(--vangn)">'+moi.map(function(z){ return '<div class="kn-r" style="flex-wrap:wrap"><span class="kn-n"><b>'+esc(z.x.ten)+'</b><small>'+so(num(z.x.sl))+' '+esc(z.x.dv||'')+' · món mới gặp, trả lời 1 lần là app nhớ</small></span><button class="kn-b s" data-vao="'+esc(z.k)+'">Vào kho</button><button class="kn-b o s" data-bo="'+esc(z.k)+'">Không</button></div>'; }).join('')+'</div>' : '')+
      (vao.length ? '<div class="kn-card">'+vao.map(rVao).join('')+'</div>' : !moi.length && !tuoi.length ? '<div class="kn-nt">Hóa đơn này chỉ ghi chi phí, không có món nào tự vào kho. Đồ tươi thì bếp nhập.</div>' : '')+
      (tuoi.length ? '<div class="kn-nt g">🍳 <b>Bếp nhập kho:</b> '+tuoi.map(function(z){ return esc(z.x.ten); }).join(', ')+'. Hóa đơn chỉ ghi vào chi phí.</div>' : '')+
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
      ghepMoi: vao.concat(ko).filter(function(z){ return z.g && (z.g.tay || z.g.doan) && (z.g.bo || z.g.kho); }).map(function(z){ return { ten:z.x.ten, dv:z.x.dv||'', kho:z.g.kho||'', hs:z.g.hs||1, bo:z.g.bo ? 1 : 0 }; }) };
  }

  /* ===== màn Kho ===== */
  var V = { tab:'xuat', bp:'', q:'', x:{}, l:{}, lu:{}, ky:{}, dat:null, moi:'', dx:{}, dbp:'', kk:{}, kkn:'', kq:null, so:null, idX:ma('XK'), idL:ma('NB'), idK:ma('KK'), them:{} }, box = null;
  function mo(el, tab){ box = el; el.classList.add('kn'); if (tab) V.tab = tab; if (!V.bp) V.bp = /bếp/i.test(o.vai()) ? 'bep' : /thu ngân|kế toán/i.test(o.vai()) ? 'tn' : /phục vụ/i.test(o.vai()) ? 'pv' : 'bep';
    D = D || nho(); ve(); tai(true).then(ve).catch(function(e){ if (!D) el.innerHTML = '<div class="kn-nt r">Chưa tải được: '+esc(e.message)+'</div>'; else o.toast('Chưa cập nhật được số kho mới: '+e.message, 5000); }); if (V.tab === 'dat') taiDat(); if (V.tab === 'so') taiSo(); }
  function chon(t){ V.tab = t; V.q = ''; ve(); window.scrollTo(0,0); if (t === 'dat') taiDat(); if (t === 'so') taiSo(); }
  function ve(){
    if (!box || !box.isConnected) return; var a = document.activeElement; if (a && box.contains(a) && a.tagName === 'INPUT') { a.addEventListener('blur', function(){ setTimeout(ve, 30); }, { once:true }); return; }
    if (!D) { box.innerHTML = '<div class="kn-ld">Đang tải số kho…</div>'; return; }
    var tabs = [['xuat','⬆ Xuất kho'],['lam','⬇ Bếp nhập'],['dat','🛒 Đặt hàng']]; if (D.kiem) tabs.push(['kiem','📋 Kiểm kê']); tabs.push(['so','📒 Hôm nay']);
    box.innerHTML = '<div class="kn-w" style="padding:2px 0 10px">'+tabs.map(function(t){ return '<button class="kn-c'+(V.tab===t[0]?' on':'')+'" style="padding:8px 12px" data-t="'+t[0]+'">'+t[1]+'</button>'; }).join('')+'</div><div id="knB"></div>';
    on('[data-t]', function(b){ chon(b.getAttribute('data-t')); });
    ({ xuat:veXuat, lam:veLam, dat:veDat, kiem:veKiem, so:veSo }[V.tab] || veXuat)();
  }
  function B(){ return box.querySelector('#knB'); }
  function on(s, f, ev){ [].forEach.call(box.querySelectorAll(s), function(b){ b[ev||'onclick'] = function(){ f(b); }; }); }
  function goc(){ return D.ngayGoc ? '<p style="font-size:12px;color:var(--muc2);margin:0 0 8px;text-align:center">Số kho cuối ngày '+dm(D.ngayGoc)+', cộng trừ phiếu nhập xuất sau ngày đó.</p>' : ''; }
  function conTxt(x){ return '<small>kho <span class="'+(x.tt ? 'do' : '')+'">'+so(x.ton)+' '+esc(dv(x.dv))+'</span>'+(x.tu != null ? ' · tủ bếp còn '+so(Math.max(0,x.tu))+' '+esc(dv(x.dv)) : '')+'</small>'; }
  function hang(x, M, extra){ var v = M[x.t]; return '<div class="kn-r"><span class="kn-n"><b>'+esc(ten(x.t))+'</b>'+(extra ? extra(x) : conTxt(x))+'</span><span class="kn-q"><button data-tru="'+esc(x.t)+'">−</button><input class="kn-i'+(v ? ' co' : '')+'" data-sl="'+esc(x.t)+'" inputmode="decimal" value="'+(v == null ? '' : esc(String(v).replace('.',',')))+'" placeholder="0"><button data-cong="'+esc(x.t)+'">+</button></span></div>'; }
  function ganSl(M, xong){
    var set = function(t, v){ if (v === '' || !(v > 0)) delete M[t]; else M[t] = Math.round(v*1000)/1000; };
    on('[data-tru]', function(b){ var t = b.getAttribute('data-tru'); set(t, (M[t]||0) - 1); capO(t, M, xong); }); on('[data-cong]', function(b){ var t = b.getAttribute('data-cong'); set(t, (M[t]||0) + 1); capO(t, M, xong); });
    on('[data-sl]', function(b){ set(b.getAttribute('data-sl'), num(b.value)); b.classList.toggle('co', !!M[b.getAttribute('data-sl')]); xong(); }, 'oninput');
  }
  function capO(t, M, xong){ [].forEach.call(box.querySelectorAll('[data-sl]'), function(i){ if (i.getAttribute('data-sl') === t) { i.value = M[t] ? so(M[t]) : ''; i.classList.toggle('co', !!M[t]); } }); xong(); }
  function timO(){ return '<input class="kn-in" id="knQ" placeholder="🔍 Tìm hoặc thêm món khác" value="'+esc(V.q)+'">'; }
  function ganTim(veLai){ var i = box.querySelector('#knQ'); if (!i) return; i.oninput = function(){ V.q = i.value; veLai(); var n = box.querySelector('#knQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }; }

  /* --- Xuất --- */
  function veXuat(){
    var bp = V.bp, q = kd(V.q), ds = D.items.filter(function(x){ return q ? kd(x.t).indexOf(q) >= 0 : V.x[x.t] || ((bp === 'bep') !== laPV(x) && x.nG > 0 && x.nB <= x.nG); });
    ds.sort(function(a,b){ return q ? a.t.localeCompare(b.t,'vi') : b.nG - a.nG || a.t.localeCompare(b.t,'vi'); }); if (!q && !V.them.x && ds.length > 14) { var cat = ds.length - 14; ds = ds.filter(function(x,i){ return i < 14 || V.x[x.t]; }); }
    B().innerHTML = '<div class="kn-seg">'+Object.keys(BP).map(function(k){ return '<button data-bp="'+k+'" class="'+(bp===k?'on':'')+'">'+BP[k]+'</button>'; }).join('')+'</div>'+timO()+(V.suaX ? '<div class="kn-nt">Đang sửa phiếu '+esc(V.suaX)+' của em. Lưu là thay số cũ.</div>' : '')+
      '<div class="kn-card">'+(ds.map(function(x){ return hang(x, V.x); }).join('') || '<p style="padding:12px 0;margin:0;color:var(--muc2)">Không thấy món này trong kho.</p>')+'</div>'+(cat ? '<button class="kn-mo" id="knThem">Xem thêm '+cat+' món hay xuất ▾</button>' : '')+goc()+'<div class="kn-ft"><button class="kn-b" id="knL"></button></div>';
    var nut = function(){ var n = Object.keys(V.x).length, b = box.querySelector('#knL'); b.textContent = n ? 'Lưu phiếu xuất · '+n+' món' : 'Gõ số món cần xuất'; b.disabled = !n || V.dang; };
    on('[data-bp]', function(b){ V.bp = b.getAttribute('data-bp'); V.them.x = 0; veXuat(); }); on('#knThem', function(){ V.them.x = 1; veXuat(); }); ganSl(V.x, nut); ganTim(veXuat); nut();
    on('#knL', function(){ var qua = Object.keys(V.x).filter(function(t){ var x = gm(D, t); return x && V.x[t] > x.ton && !V.suaX; });
      if (qua.length && !confirm('Kho đang ghi ít hơn số em xuất: '+qua.map(function(t){ return ten(t)+' còn '+so(gm(D,t).ton); }).join(', ')+'. Vẫn lưu?')) return;
      luu('nv_km_xuat', { id:V.idX, bp:V.bp, ds:Object.keys(V.x).map(function(t){ return { t:t, sl:V.x[t] }; }) }, function(){ V.x = {}; V.idX = ma('XK'); V.suaX = ''; }); });
  }
  function luu(api, body, ok){ V.dang = 1; var b = box.querySelector('#knL'); if (b) { b.disabled = true; b.textContent = 'Đang lưu…'; }
    o.api(api, body).then(function(){ V.dang = 0; ok(); o.toast('Đã lưu ✓ kho đã cập nhật'); V.tab = 'so'; V.so = null; V.q = ''; ve(); taiSo(); tai(true).then(function(){ if (V.tab !== 'so') ve(); }).catch(function(){}); window.scrollTo(0,0); })
      .catch(function(e){ V.dang = 0; ve(); o.toast('Chưa lưu được: '+e.message+'. Số em gõ vẫn còn, bấm lưu lại nhé', 8000); }); }

  /* --- Bếp nhập đồ tự làm --- */
  function veLam(){
    var q = kd(V.q), tu = /^(rut|chan|nuoc lau|vit|dui|ga |bo |thit heo|ca dieu|ca loc|sun|hen|rang muc|trung muc|cari|xoi|banh flan)/, ds = D.items.filter(function(x){ return q ? kd(x.t).indexOf(q) >= 0 : V.l[x.t] || (tu.test(x.k) && x.nT > 0); });
    ds.sort(function(a,b){ return q ? 0 : b.nT - a.nT; });
    var phu = function(x){ var ky = V.ky[x.t] || x.ky, p = dvk(x.dv) === 'phan', u = V.lu[x.t] || (ky && p ? 'kg' : 'dv'), v = V.l[x.t];
      return conTxt(x)+(p ? '<span class="kn-u"><button data-u="'+esc(x.t)+'|kg" class="'+(u==='kg'?'on':'')+'">ký</button><button data-u="'+esc(x.t)+'|dv" class="'+(u==='dv'?'on':'')+'">phần</button></span>' : '')+(p && u === 'kg' && v ? '<small class="xa">'+(ky ? '= '+so(v*ky)+' phần' : '')+'</small>' : '')+(p && u === 'kg' && !x.ky ? '<small>1 ký = <input class="kn-i" style="width:48px;padding:3px 6px" data-ky="'+esc(x.t)+'" inputmode="decimal" value="'+so(V.ky[x.t]||'')+'"> phần</small>' : ''); };
    B().innerHTML = '<div class="kn-nt g"><b>Đồ tươi</b> (gà, vịt, cá, hến, sụn, thịt) và <b>đồ bếp làm xong</b> thì nhập ở đây. Giấm, muối, đường, bột, trứng, nem chả đã tự vào kho theo hóa đơn, đừng nhập lại.</div>'+timO()+(V.suaL ? '<div class="kn-nt">Đang sửa phiếu '+esc(V.suaL)+' của em. Lưu là thay số cũ.</div>' : '')+'<div class="kn-card">'+ds.map(function(x){ return hang(x, V.l, phu); }).join('')+'</div>'+goc()+'<div class="kn-ft"><button class="kn-b" id="knL"></button></div>';
    var nut = function(){ var n = Object.keys(V.l).length, b = box.querySelector('#knL'); b.textContent = n ? 'Lưu phiếu nhập · '+n+' món' : 'Gõ số món vừa làm xong'; b.disabled = !n || V.dang; };
    var don = function(x){ return dvk(x.dv) === 'phan' ? V.lu[x.t] || ((V.ky[x.t] || x.ky) ? 'kg' : 'dv') : 'dv'; };
    ganSl(V.l, nut); ganTim(veLam); nut(); on('[data-u]', function(b){ var p = b.getAttribute('data-u').split('|'); V.lu[p[0]] = p[1]; veLam(); }); on('[data-ky]', function(b){ var v = num(b.value); if (v > 0) V.ky[b.getAttribute('data-ky')] = v; }, 'oninput');
    on('.kn-i[data-sl]', function(){ setTimeout(function(){ if (V.tab === 'lam') veLam(); }, 60); }, 'onchange');
    on('#knL', function(){ var loi = '', ky = [], ds2 = Object.keys(V.l).map(function(t){ var x = gm(D, t), u = don(x), h = V.ky[t] || x.ky; if (u === 'kg') { if (!h) loi = ten(t); else if (V.ky[t]) ky.push({ t:t, ky:V.ky[t] }); } return { t:t, sl: u === 'kg' ? Math.round(V.l[t]*(h||0)*1000)/1000 : V.l[t], ghi: u === 'kg' ? so(V.l[t])+' ký' : '' }; });
      if (loi) { o.toast('Món '+loi+': ghi giúp 1 ký = mấy phần', 5000); return; } luu('nv_km_lam', { id:V.idL, ds:ds2, ky:ky }, function(){ V.l = {}; V.idL = ma('NB'); V.suaL = ''; V.ky = {}; }); });
  }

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
      '<div class="kn-h">Đơn 7 ngày gần đây</div>'+(j.don.map(function(d){ return '<div class="kn-card"><div class="kn-r" style="flex-wrap:wrap"><span class="kn-n"><b>'+esc(d.moi)+'</b><small>'+dm(d.ngay)+' '+esc(d.gio)+' · '+esc(d.nguoi)+'<br>'+d.ds.map(function(y){ return esc(ten(y.ten))+' '+so(y.sl)+' '+esc(y.dv||''); }).join(', ')+'</small></span><span class="kn-t '+(d.tt==='ve'?'g':'y')+'">'+(d.tt==='ve'?'đã về':'chờ giao')+'</span>'+(d.tt==='cho' ? '<div class="kn-w" style="width:100%"><button class="kn-b s" data-cd="'+esc(d.id)+'">📋 Chép tin</button><button class="kn-b o s" data-dv="'+esc(d.id)+'">Hàng đã về</button><button class="kn-b o s" data-dh="'+esc(d.id)+'">Hủy đơn</button></div>' : '')+'</div></div>'; }).join('') || '<p style="color:var(--muc2);margin:0">Chưa có đơn nào.</p>')+goc();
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

  /* --- Kiểm kê: không cho thấy số app lúc đếm --- */
  function veKiem(){
    if (V.kq) return veKq();
    var by = {}; D.items.forEach(function(x){ (by[x.nhom] = by[x.nhom] || []).push(x); }); var ng = D.nhomDs.filter(function(g){ return by[g.id]; }); if (!by[V.kkn]) V.kkn = ng[0] && ng[0].id;
    var ds = (by[V.kkn] || []).slice().sort(function(a,b){ return a.t.localeCompare(b.t,'vi'); });
    B().innerHTML = '<div class="kn-nt g">Đếm thấy bao nhiêu gõ bấy nhiêu, hết thì gõ 0. Chỉ đếm trong kho, không tính tủ bếp. Món nào không đếm thì để trống.</div><div class="kn-w" style="margin-bottom:10px">'+ng.map(function(g){ var c = by[g.id].filter(function(x){ return x.t in V.kk; }).length; return '<button class="kn-c'+(g.id===V.kkn?' on':'')+'" data-kn="'+g.id+'">'+esc(g.ten)+(c ? ' '+c+'/'+by[g.id].length : '')+'</button>'; }).join('')+'</div>'+
      '<div class="kn-card">'+ds.map(function(x){ return '<div class="kn-r"><span class="kn-n"><b>'+esc(ten(x.t))+'</b><small>'+esc(dv(x.dv))+'</small></span><input class="kn-i'+(x.t in V.kk ? ' co':'')+'" data-kk="'+esc(x.t)+'" inputmode="decimal" placeholder="…" value="'+(x.t in V.kk ? so(V.kk[x.t]) : '')+'"></div>'; }).join('')+'</div><div class="kn-ft"><button class="kn-b" id="knL"></button></div>';
    var nut = function(){ var n = Object.keys(V.kk).length, b = box.querySelector('#knL'); b.textContent = n ? 'Gửi kiểm kê · '+n+' món' : 'Gõ số đếm được'; b.disabled = !n || V.dang; }; nut();
    on('[data-kn]', function(b){ V.kkn = b.getAttribute('data-kn'); veKiem(); }); on('[data-kk]', function(b){ var v = num(b.value), t = b.getAttribute('data-kk'); if (v === '' || v < 0) delete V.kk[t]; else V.kk[t] = v; b.classList.toggle('co', t in V.kk); nut(); }, 'oninput');
    on('#knL', function(){ guiKiem({}); });
  }
  function guiKiem(ly){ V.dang = 1; var b = box.querySelector('#knL'); if (b) { b.disabled = true; b.textContent = 'Đang gửi…'; }
    return o.api('nv_km_kiem_luu', { id:V.idK, ds:Object.keys(V.kk).map(function(t){ return { t:t, dem:V.kk[t], ly:ly[t] || '' }; }) }).then(function(r){ V.dang = 0; V.kq = r; V.kly = ly; ve(); return r; }).catch(function(e){ V.dang = 0; ve(); o.toast('Chưa gửi được: '+e.message, 7000); throw e; }); }
  function lechTo(d){ return Math.abs(d.dem-d.app) > Math.max(0.25, Math.abs(d.app)*0.03); }
  function veKq(){
    var r = V.kq, lech = r.ds.filter(lechTo), khop = r.ds.length - lech.length, chua = lech.filter(function(d){ return !V.kly[d.t]; }).length;
    B().innerHTML = '<div class="kn-nt '+(lech.length?'':'g')+'">'+(lech.length ? '<b>'+khop+' món khớp, '+lech.length+' món lệch.</b> Chọn lý do cho món lệch rồi gửi. Đếm nhầm thì bấm Đếm lại.' : '<b>Khớp hết '+r.ds.length+' món 👍</b> Đã gửi, chờ anh Đạt duyệt.')+'</div>'+
      lech.map(function(d){ var l = d.dem-d.app; return '<div class="kn-card" style="padding:11px 13px"><div style="display:flex;justify-content:space-between;gap:8px"><span><b>'+esc(ten(d.t))+'</b><small style="display:block;color:var(--muc2)">app '+so(d.app)+' · đếm '+so(d.dem)+'</small></span><span class="kn-t '+(l<0?'r':'y')+'" style="align-self:center">'+(l<0?'Hụt ':'Dư ')+so(Math.abs(l))+' '+esc(dv(d.dv))+'</span></div><div class="kn-w" style="margin-top:8px">'+D.lyDo.map(function(y){ return '<button class="kn-c'+(V.kly[d.t]===y?' on':'')+'" style="padding:6px 11px;font-size:12.5px" data-ly="'+esc(d.t+'|'+y)+'">'+y+'</button>'; }).join('')+'</div></div>'; }).join('')+
      '<div class="kn-ft"><div style="display:flex;gap:8px"><button class="kn-b o" id="knLai">Đếm lại</button><button class="kn-b" id="knL"'+(lech.length && chua ? ' disabled' : '')+'>'+(lech.length ? (chua ? 'Còn '+chua+' món chưa chọn lý do' : 'Gửi anh Đạt duyệt') : 'Xong')+'</button></div></div>';
    on('[data-ly]', function(b){ var p = b.getAttribute('data-ly').split('|'); V.kly[p[0]] = p[1]; veKq(); }); on('#knLai', function(){ V.kq = null; veKiem(); });
    var xong = function(){ V.kq = null; V.kk = {}; V.idK = ma('KK'); chon('xuat'); }; on('#knL', function(){ if (!lech.length) return xong(); guiKiem(V.kly).then(function(){ o.toast('Đã gửi ✓ chờ anh Đạt duyệt', 4000); xong(); }).catch(function(){}); });
  }

  /* --- Hôm nay: hình tổng gửi Zalo --- */
  function taiSo(){ var ng = V.ngay || hn(); o.api('nv_km_so', { ngay:ng }).then(function(j){ V.so = j; V.soN = ng; if (V.tab === 'so') ve(); }).catch(function(e){ if (B() && V.tab === 'so') B().innerHTML = '<div class="kn-nt r">Chưa tải được: '+esc(e.message)+'</div>'; }); }
  function veSo(){
    var ng = V.ngay || hn(), j = V.so && V.soN === ng ? V.so : null, L = V.loc || 'xuat';
    var nav = '<div style="display:flex;gap:8px;align-items:center;margin-bottom:9px"><button class="kn-c" id="knTr">‹</button><b style="flex:1;text-align:center">'+(ng===hn()?'Hôm nay ':'Ngày ')+dm(ng)+'</b><button class="kn-c" id="knSa"'+(ng>=hn()?' disabled style="opacity:.35"':'')+'>›</button></div><div class="kn-seg">'+[['xuat','Xuất'],['lam','Bếp nhập'],['nhap','Nhập hóa đơn']].map(function(t){ return '<button data-lo="'+t[0]+'" class="'+(L===t[0]?'on':'')+'">'+t[1]+'</button>'; }).join('')+'</div>';
    var ds = j ? j.ds.filter(function(p){ return p.loai === L; }).reverse() : [];
    B().innerHTML = nav+(!j ? '<div class="kn-ld">Đang tải…</div>' : !ds.length ? '<div class="kn-nt">Chưa có phiếu nào.</div>' : '<div class="kn-ph" id="knHinh"><div class="hd">Gặm<span>'+(L==='xuat'?'XUẤT KHO':L==='lam'?'BẾP NHẬP KHO':'NHẬP KHO THEO HÓA ĐƠN')+'<br>'+dm(ng)+'/'+ng.slice(0,4)+'</span></div><div class="bd">'+ds.map(function(p){ return '<div class="kn-h">'+esc(p.gio)+' · '+esc(p.nguoi)+(L==='xuat'?' · '+BP[p.bp]:L==='nhap'&&p.ds[0]?' · '+esc(p.ds[0].ghi):'')+(p.sua?' <span class="kn-t y">đã sửa</span>':'')+'</div>'+p.ds.map(function(d){ return '<div class="kn-l"><span>'+esc(ten(d.t))+(L==='lam'&&d.ghi?' <small style="color:var(--muc2)">('+esc(d.ghi)+')</small>':'')+'</span><b>'+so(d.sl)+' '+esc(dv(d.dv))+'</b></div>'; }).join(''); }).join('')+'</div></div>'+
      '<button class="kn-b" id="knChup">⬇ Lưu hình gửi Zalo</button>'+(ng===hn() && L!=='nhap' ? ds.filter(function(p){ return p.nguoi === D.ten; }).map(function(p){ return '<button class="kn-mo" data-sp="'+esc(p.id)+'">✏️ Sửa phiếu '+esc(p.gio)+' của em</button>'; }).join('') : ''));
    var di = function(n){ var t = new Date(Date.parse(ng+'T00:00:00Z')+n*864e5).toISOString().slice(0,10); if (t > hn()) return; V.ngay = t; V.so = null; ve(); taiSo(); };
    on('#knTr', function(){ di(-1); }); on('#knSa', function(){ di(1); }); on('[data-lo]', function(b){ V.loc = b.getAttribute('data-lo'); veSo(); }); on('#knChup', function(b){ chup(box.querySelector('#knHinh'), 'kho-'+L+'-'+ng+'.png', b); });
    on('[data-sp]', function(b){ var p = ds.filter(function(x){ return x.id === b.getAttribute('data-sp'); })[0]; if (p.loai === 'xuat') { V.x = {}; p.ds.forEach(function(d){ V.x[d.t] = d.sl; }); V.idX = p.id; V.bp = p.bp; V.suaX = p.gio; chon('xuat'); } else { V.l = {}; p.ds.forEach(function(d){ V.l[d.t] = d.sl; V.lu[d.t] = 'dv'; }); V.idL = p.id; V.suaL = p.gio; chon('lam'); } });
  }
  function chup(el, tenF, nut){
    var chay = function(){ nut.disabled = true; window.html2canvas(el, { scale:2, backgroundColor:'#F5ECD7' }).then(function(cv){ nut.disabled = false; cv.toBlob(function(bl){ var f = new File([bl], tenF, { type:'image/png' }); if (navigator.canShare && navigator.canShare({ files:[f] })) { navigator.share({ files:[f] }).catch(function(){}); return; } var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = tenF; document.body.appendChild(a); a.click(); a.remove(); }, 'image/png'); }).catch(function(){ nut.disabled = false; o.toast('Không chụp được hình'); }); };
    if (window.html2canvas) return chay(); var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'; s.onload = chay; s.onerror = function(){ o.toast('Chưa tải được công cụ chụp hình'); }; document.head.appendChild(s);
  }
  return { mo:mo, khung:khung, tai:tai, xoaNho:function(){ D = null; try { localStorage.removeItem(lsk); } catch(e){} V.x = {}; V.l = {}; V.kk = {}; V.kq = null; V.bp = ''; V.dbp = ''; V.dat = null; V.so = null; } };
}
window.KhoNha = { tao:taoKho, kd:kd, so:so, num:num, dv:dv, ten:ten, dm:dm, esc:esc, dvk:dvk };
})();
