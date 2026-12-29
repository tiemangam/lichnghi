/* KIỂM KÊ CHUNG (29/12/2026, anh Đạt duyệt mẫu) – dùng chung cho Sổ Quán, app quản lý và Điều hành.
   Kiểm kê bếp / phục vụ / dụng cụ: thấy số kho đang ghi, gõ số đếm, món lệch chọn lý do, lưu là đổi liền.
   Cân chân gà tối: phục vụ gửi số cân (không thấy số máy), quản lý so rồi duyệt. Lịch sử: ai kiểm, lệch bao nhiêu, vì sao. */
(function(){
'use strict';
var css = '.kkn{--x:#445803;--t:#FFF8E8;--v:#F6C33B;--vn:#FBE6AE;--d:#C5281C;--m:#7A6526;--k:#E8D9B4;color:var(--x);font-size:15px;line-height:1.4;text-align:left}.kkn *{box-sizing:border-box}.kkn button{font:inherit;color:inherit;cursor:pointer;margin:0}.kkn input{font-family:inherit;margin:0}.kkn p{margin:0}.kkn .do{color:var(--d)!important}.kkn .nho{font-size:13px;color:var(--m);margin:8px 2px}'+
'.kkn .kk-b{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-bottom:12px}.kkn .kk-b button{border:2px solid var(--x);border-radius:12px;background:var(--t);min-height:46px;padding:6px;font-weight:700}.kkn .kk-b .on{background:var(--x);color:var(--t)}.kkn .kk-b u{text-decoration:none;background:var(--d);color:#fff;border-radius:99px;padding:1px 7px;margin-left:5px;font-size:13px}'+
'.kkn .kk-c{display:flex;gap:7px;overflow-x:auto;padding-bottom:10px;scrollbar-width:none}.kkn .kk-c::-webkit-scrollbar{display:none}.kkn .kk-c button,.kkn .kk-y button{flex:none;border:1px solid var(--k);background:var(--t);border-radius:99px;min-height:38px;padding:7px 13px;font-size:13.5px;font-weight:600;white-space:nowrap}.kkn .kk-c .on,.kkn .kk-y .on{background:var(--v);border-color:var(--v)}'+
'.kkn .kk-n{background:var(--vn);border-radius:12px;padding:10px 12px;font-size:13.5px;margin-bottom:12px}.kkn .kk-n.kk-r{background:#FBE7E2;color:#8E1F15}.kkn .kk-q{width:100%;border:1px solid var(--k);background:var(--t);border-radius:12px;padding:11px 13px;font-size:16px;color:var(--x);margin-bottom:10px}'+
'.kkn .kk-m{background:var(--t);border-radius:14px;border:2px solid transparent;padding:12px;margin-bottom:9px}.kkn .kk-m.th{border-color:var(--d)}.kkn .kk-m h4{font:700 16px/1.3 inherit;font-size:16px;margin:0 0 8px;color:var(--x)}.kkn .kk-o{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;align-items:end}.kkn .kk-o small{display:block;font-size:12.5px;color:var(--m);margin-bottom:3px}.kkn .kk-o strong{display:block;min-height:44px;font-size:20px;line-height:44px;font-weight:700}.kkn .kk-o input{width:100%;height:44px;border:2px solid var(--x);border-radius:10px;background:#fff;color:var(--x);text-align:center;font-size:20px;font-weight:700;padding:0 4px}'+
'.kkn .kk-y{display:flex;flex-wrap:wrap;gap:6px}.kkn .kk-y p{width:100%;font-size:13.5px;margin-top:10px}.kkn .kk-l{position:sticky;bottom:var(--kkd,10px);z-index:3;padding-top:6px}.kkn .kk-g{display:block;width:100%;border:0;border-radius:14px;min-height:52px;padding:12px;background:var(--x);color:var(--t)!important;font-weight:700!important;font-size:17px!important}.kkn .kk-g:disabled{opacity:1;background:#A9AE85}.kkn .kk-g.v{background:var(--t);color:var(--x)!important;border:2px solid var(--x)}.kkn .kk-2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}'+
'.kkn .kk-h{display:block;width:100%;text-align:left;background:var(--t);border:2px solid transparent;border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:14px}.kkn .kk-h.on{border-color:var(--v)}.kkn .kk-h b{display:block;font-size:15px}.kkn .kk-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 12px}.kkn .kk-3 div{background:var(--t);border-radius:12px;padding:10px;font-size:12.5px}.kkn .kk-3 b{display:block;font-size:24px;line-height:1.2}'+
'.kkn table.kk-t{width:100%;border-collapse:collapse;background:var(--t);border-radius:12px;overflow:hidden}.kkn .kk-t th{background:var(--x)!important;color:var(--t)!important;font-size:12.5px;font-weight:700;padding:8px 6px;text-align:right!important;text-transform:none;letter-spacing:0}.kkn .kk-t td{padding:9px 6px;text-align:right!important;border:0;border-top:1px solid var(--k);vertical-align:top;color:var(--x)}.kkn .kk-t th:first-child,.kkn .kk-t td:first-child{text-align:left!important;padding-left:11px}.kkn .kk-t td:last-child,.kkn .kk-t th:last-child{padding-right:11px}.kkn .kk-t small{display:block;color:var(--m);font-size:12.5px}'+
'.kkn .kk-s{display:flex;justify-content:space-between;gap:10px;padding:3px 0;font-size:14.5px}.kkn .kk-s.t{border-top:1px solid var(--k);margin-top:4px;padding-top:7px;font-weight:700;font-size:16px}.kkn h3.kk-d{font-size:18px;font-weight:700;margin:16px 0 8px;color:var(--x)}'+
'.kkn .kk-w{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.kkn .kk-w+.kk-l,.kkn [data-ds]+.kk-l{margin-top:8px}.kkn .kk-w.m1{grid-template-columns:1fr}.kkn .kk-w button{display:block;width:100%;border:0;padding:0;background:var(--t);border-radius:18px;overflow:hidden;box-shadow:0 2px 0 #E6D9B8,0 8px 18px rgba(68,60,3,.1);text-align:center}.kkn .kk-w b{display:flex;align-items:center;justify-content:center;min-height:50px;background:var(--x);color:var(--t);font:400 19px/1.25 var(--so,var(--H,inherit));text-transform:uppercase;padding:6px 8px}.kkn .kk-w.m1 b{font-size:23px;min-height:58px}.kkn .kk-w span{display:block;padding:9px 8px 11px;font-size:14.5px;color:var(--m)}.kkn .kk-w .co span{background:var(--vn);color:var(--x);font-weight:700}.kkn .kk-w .xo span{background:#EDEFD2;color:var(--x);font-weight:700}.kkn .kk-w .th span{background:#FBE7E2;color:#8E1F15;font-weight:700}'+
'.kkn .kk-v{display:flex;align-items:center;gap:10px;margin:0 0 10px}.kkn .kk-v button{flex:none;border:2px solid var(--x);background:var(--t);border-radius:99px;min-height:44px;padding:6px 15px;font-weight:700;font-size:14.5px}.kkn .kk-v h3{margin:0;font:400 21px/1.25 var(--so,var(--H,inherit));text-transform:uppercase;color:var(--x);min-width:0}.kkn .kk-l.hai{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px}.kkn .kk-l.hai .v{width:auto;padding:12px 16px}@media(min-width:900px){.kkn.kk-rong{max-width:760px}}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
function esc(t){ return String(t == null ? '' : t).replace(/[&<>"']/g, function(c){ return '&#'+c.charCodeAt(0)+';'; }); }
function so(n){ return String(Math.round(n*100)/100).replace('.', ',').replace('-', '−'); }
function so1(n){ return so(Math.round(n*10)/10); }
function dau(n){ return (n > 0 ? '+' : '')+so(n); }
function num(v){ v = String(v == null ? '' : v).trim().replace(',', '.'); if (v === '') return null; v = Number(v); return v >= 0 ? v : NaN; }
function r3(n){ return Math.round(n*1000)/1000; }
function dm(d){ return d.slice(8,10)+'/'+d.slice(5,7); }
function kd(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim(); }
function hoa(t){ return String(t||'').replace(/(^|\s)(\S)/g, function(m,a,b){ return a+b.toUpperCase(); }); }
function hn(){ return new Date(Date.now()+7*3600e3).toISOString().slice(0,10); }
function ma(t){ return t+hn().replace(/-/g,'')+Math.random().toString(36).slice(2,8).toUpperCase(); }
var TEN = { bep:'Bếp', pv:'Phục vụ', dc:'Dụng cụ', cg:'Cân chân gà' }, TENK = { bep:'Kiểm kê bếp', pv:'Kiểm kê phục vụ', dc:'Kiểm kê dụng cụ', cg:'Cân chân gà tối' };

window.KiemKe = function(o){   // o = { api, toast, chu, gm, xong }
  var P = o.chu ? 'chu_kk' : 'nv_kk', J = null, box = null, loi = '', dang = 0, S = moi(), lan = 0;
  function moi(){ return { man:'', b:'', n:'', q:'', dem:{}, ly:{}, id:{}, lai:null, can:{}, idC:ma('CC'), lyD:{}, xem:'', loc:'' }; }
  function on(s, f, ev){ [].forEach.call(box.querySelectorAll(s), function(b){ b[ev||'onclick'] = function(){ f(b); }; }); }
  function khoa(){ return 'gam_kk_nhap_'+kd(J.ten).replace(/\s+/g,'_'); }
  function nho(){ try { localStorage.setItem(khoa(), JSON.stringify({ d:J.homNay, dem:S.dem, ly:S.ly })); } catch(e){} }   // tắt máy giữa chừng vẫn còn số đang đếm trong ngày
  function nhoLai(){ try { var x = JSON.parse(localStorage.getItem(khoa()) || 'null'); if (x && x.d === J.homNay) { S.dem = x.dem || {}; S.ly = x.ly || {}; } } catch(e){} }
  function nhan(j){ var dau1 = !J || J.ten !== j.ten; J = j; loi = ''; if (dau1) nhoLai(); if (o.dem) o.dem(j.phieu.filter(function(p){ return p.tt === 'cho'; }).length); }
  function mo(el){ box = el; ve(); tai(); }
  function tai(){ var n = ++lan; o.api(P, {}).then(function(j){ if (n !== lan) return; nhan(j); veNhe(); }).catch(function(e){ if (n !== lan) return; loi = e.message; if (!J) ve(); else o.toast('Chưa cập nhật được số mới: '+e.message, 5000); }); }
  function veNhe(){ var a = document.activeElement; if (box && a && box.contains(a) && a.tagName === 'INPUT') { a.addEventListener('blur', function(){ setTimeout(ve, 30); }, { once:true }); return; } ve(); }
  function gui(viec, body, xong){ if (dang) return; dang = 1; lan++; capNut(); o.api(P+viec, body).then(function(j){ dang = 0; nhan(j); xong(); ve(); if (o.xong) o.xong(); }).catch(function(e){ dang = 0; ve(); o.toast('Chưa lưu được: '+e.message, 8000); if (/tải lại|đang ghi/.test(e.message)) tai(); }); }
  var capNut = function(){};

  function ve(){
    if (!box || !box.isConnected) return; box.innerHTML = '<div class="kkn'+(o.gm ? '' : ' kk-rong')+'"'+(o.gm ? ' style="--kkd:calc(92px + env(safe-area-inset-bottom))"' : '')+'></div>'; var el = box.firstChild; capNut = function(){};
    if (!J) { el.innerHTML = loi ? '<div class="kk-n kk-r">Chưa tải được: '+esc(loi)+'</div><button class="kk-g" data-tl>Tải lại</button>' : '<div class="kk-n">Đang tải…</div>'; on('[data-tl]', function(){ loi = ''; ve(); tai(); }); return; }
    var m = [], cho = J.phieu.filter(function(p){ return p.tt === 'cho'; }).length; if (J.quyen.length) m.push(['kk','Kiểm kê']); if (J.can) m.push(['can', J.vai === 'ql' ? 'Duyệt cân'+(cho ? '<u>'+cho+'</u>' : '') : 'Cân chân gà']); m.push(['ls','Lịch sử']);
    if (!m.some(function(x){ return x[0] === S.man; })) S.man = m[0][0];
    el.innerHTML = '<div class="kk-b">'+m.map(function(x){ return '<button data-man="'+x[0]+'" class="'+(S.man === x[0] ? 'on' : '')+'">'+x[1]+'</button>'; }).join('')+'</div><div class="kk-than"></div>';
    on('[data-man]', function(b){ S.man = b.getAttribute('data-man'); S.lai = null; S.n = ''; S.q = ''; ve(); }); ({ kk:veDem, can:veCan, ls:veLs })[S.man](el.lastChild);
  }

  /* ---- đếm ---- */
  function gt(m){ return num(S.dem[m.id]); }
  function lech(m){ var v = gt(m); if (v === null) return null; if (v !== v) return NaN; var l = r3(v-m.may); return Math.abs(l) < m.sai ? 0 : l; }
  function thieu(m){ var l = lech(m); return !!l && !m.dau && !m.tu && !S.ly[m.id]; }
  function boSot(m){ return !!m.du && gt(m) === null && J.mon[S.b].some(function(x){ return x.du === m.du && gt(x) !== null; }); }   // món phải đếm chung cả nhóm (nước chai ở tủ phục vụ)
  function hong(m){ var l = lech(m); return thieu(m) || l !== l && l !== null || boSot(m); }
  function len(){ window.scrollTo(0,0); }
  // lùi một nấc: món → nhóm → chọn bên; hết nấc thì trả false
  function lui(){ if (!J || S.man !== 'kk' || dang) return !!dang; if (S.lai) { S.lai = null; S.n = ''; } else if (S.n || S.q) { S.n = ''; S.q = ''; } else if (S.b && J.quyen.length > 1) S.b = ''; else return false; ve(); len(); return true; }
  function veDem(el){   // chọn bên → chọn nhóm → đếm món trong nhóm; lưu một lần cho cả bên
    if (J.quyen.length === 1) S.b = J.quyen[0]; else if (J.quyen.indexOf(S.b) < 0) S.b = '';
    var dem = function(ds){ return ds.filter(function(m){ return gt(m) !== null; }).length; };
    if (!S.b) {
      el.innerHTML = '<div class="kk-w m1">'+['pv','bep','dc'].filter(function(b){ return J.quyen.indexOf(b) >= 0; }).map(function(b){ var n = dem(J.mon[b]), nh = {}; J.mon[b].forEach(function(m){ nh[m.n] = 1; }); return '<button data-b="'+b+'" class="'+(n ? 'co' : '')+'"><b>'+TENK[b]+'</b><span>'+(n ? 'Đang đếm dở '+n+' món, chưa lưu' : Object.keys(nh).length+' nhóm, '+J.mon[b].length+' món')+'</span></button>'; }).join('')+'</div>';
      on('[data-b]', function(b){ S.b = b.getAttribute('data-b'); S.n = ''; S.q = ''; ve(); len(); }); return;
    }
    var tat = J.mon[S.b], nh = [], co = {}; tat.forEach(function(m){ if (!co[m.n]) { co[m.n] = []; nh.push(m.n); } co[m.n].push(m); }); if (nh.indexOf(S.n) < 0) S.n = '';
    var ds = S.lai || S.n, dau1 = S.lai ? 'Kiểm lại '+S.lai.length+' món' : S.n || TENK[S.b];
    el.innerHTML = (ds || J.quyen.length > 1 ? '<div class="kk-v"><button data-lui>‹ '+(S.lai ? 'Các nhóm' : S.n ? 'Các nhóm' : 'Quay lại')+'</button><h3>'+esc(dau1)+'</h3></div>' : '<div class="kk-v"><h3>'+esc(dau1)+'</h3></div>')+
      (ds ? '' : '<div class="kk-n">'+(S.b === 'dc' ? 'Đếm dụng cụ đang có trong quán.' : 'Đếm trong kho, không tính đồ đã lấy ra dùng. Nên đếm sau khi đóng cửa hoặc trước 10:30 sáng.')+' Bấm từng nhóm để đếm, xong hết thì lưu một lần. Món nào để trống thì giữ số cũ.</div>'+
      (S.b !== 'dc' && J.ngayGoc && J.ngayGoc < J.homNay && gio() >= '10:30' ? '<div class="kk-n kk-r">Chưa có báo cáo bán hôm nay, nên số kho chưa trừ hàng bán hôm nay. Món bán được sẽ thấy lệch là vì vậy.</div>' : '')+'<input class="kk-q" placeholder="Tìm món" aria-label="Tìm món" value="'+esc(S.q)+'">')+
      '<div data-ds></div><div class="kk-l'+(ds ? ' hai' : '')+'">'+(ds ? '<button class="kk-g v" data-lui>Nhóm khác</button>' : '')+'<button class="kk-g" data-luu></button></div>';
    var veNhom = function(){ var k = el.querySelector('[data-ds]'); k.innerHTML = '<div class="kk-w">'+nh.map(function(n){ var c = dem(co[n]), h = co[n].filter(hong).length; return '<button data-n="'+esc(n)+'" class="'+(h ? 'th' : c === co[n].length ? 'xo' : c ? 'co' : '')+'"><b>'+esc(n)+'</b><span>'+(h ? 'Còn '+h+' món chưa xong' : c === co[n].length ? 'Đã đếm đủ '+c+' món' : c ? 'Đã đếm '+c+'/'+co[n].length+' món' : co[n].length+' món')+'</span></button>'; }).join('')+'</div>';
      on('[data-n]', function(b){ S.n = b.getAttribute('data-n'); S.q = ''; ve(); len(); }); };
    var than = function(){ if (ds || S.q.trim()) veMon(el); else veNhom(); };
    on('[data-lui]', lui); on('.kk-q', function(i){ S.q = i.value; than(); capNut(); }, 'oninput');
    var nut = el.querySelector('[data-luu]'); capNut = function(){
      var c = tat.filter(function(m){ return gt(m) !== null; }), s = c.filter(function(m){ return lech(m) !== lech(m); }), t = c.filter(thieu), z = tat.filter(boSot); nut.disabled = !!dang || !c.length || !!s.length;
      nut.textContent = dang ? 'Đang lưu…' : !c.length ? 'Gõ số đếm được' : s.length ? 'Số chưa đúng: '+s[0].t : t.length ? 'Còn '+t.length+' món thiếu lý do' : z.length ? 'Còn thiếu '+z[0].t : 'Lưu '+c.length+' món';
    }; than(); capNut();
    nut.onclick = function(){
      var c = tat.filter(function(m){ return gt(m) !== null; }), t = c.filter(thieu).concat(tat.filter(boSot)); if (t.length) { S.q = ''; if (!S.lai || S.lai.indexOf(t[0].id) < 0) { S.lai = null; S.n = t[0].n; } ve(); var e = box.querySelector('.kk-m.th'); if (e) e.scrollIntoView({ block:'center', behavior:'smooth' }); return; }
      var b = S.b, id = S.id[b] || (S.id[b] = ma('KK')); gui('_luu', { id:id, b:b, ds:c.map(function(m){ return { id:m.id, dem:gt(m), ly:lech(m) ? S.ly[m.id] || '' : '' }; }) }, function(){ c.forEach(function(m){ delete S.dem[m.id]; delete S.ly[m.id]; }); delete S.id[b]; nho(); S.lai = null; S.n = ''; S.q = ''; S.man = 'ls'; S.loc = ''; S.xem = id; len(); o.toast('✓ Đã lưu, kho đổi theo số đếm', 4000); });
    };
  }
  function gio(){ return new Date(Date.now()+7*3600e3).toISOString().slice(11,16); }
  function veMon(el){
    var q = kd(S.q), ds = J.mon[S.b].filter(function(m){ return S.lai ? S.lai.indexOf(m.id) >= 0 : q && !S.n ? kd(m.t).indexOf(q) >= 0 : m.n === S.n; }), k = el.querySelector('[data-ds]'); k.innerHTML = ds.length ? '' : '<div class="kk-n">Không thấy món nào.</div>';
    ds.forEach(function(m){
      var e = document.createElement('div'); k.appendChild(e); e.innerHTML = '<h4>'+esc(m.t)+'</h4><div class="kk-o"><div><small>Kho đang ghi</small><strong class="'+(m.may < 0 ? 'do' : '')+'">'+so(m.may)+'</strong></div><label><small>Đếm thật ('+esc(String(m.dv||'').toLowerCase())+')</small><input inputmode="decimal" autocomplete="off" value="'+esc(S.dem[m.id] || '')+'"></label><div><small>Chênh lệch</small><strong data-l></strong></div></div><div class="kk-y"></div>';
      var cap = function(){ var l = lech(m), y = e.querySelector('.kk-y'), z = e.querySelector('[data-l]'); e.className = 'kk-m'+(hong(m) ? ' th' : ''); z.textContent = l === null ? '' : l !== l ? 'Sai số' : l ? dau(l) : 'Khớp'; z.className = l < 0 || l !== l ? 'do' : '';
        y.innerHTML = l && m.tu ? '<p>'+(l < 0 ? 'Phần thiếu tính là đã dùng.' : 'Dư so với app, có thể quên bấm Lấy lên.')+'</p>' : l && m.dau ? '<p>Cân lần đầu, lấy số này làm mốc.</p>' : l ? '<p>Lý do lệch</p>'+(S.b === 'dc' ? J.ly.dc : J.ly.kho).map(function(t){ return '<button type="button" class="'+(S.ly[m.id] === t ? 'on' : '')+'">'+esc(t)+'</button>'; }).join('') : ''; [].forEach.call(y.querySelectorAll('button'), function(b){ b.onclick = function(){ S.ly[m.id] = b.textContent; nho(); cap(); }; }); capNut(); };
      e.querySelector('input').oninput = function(){ if (this.value.trim()) S.dem[m.id] = this.value; else { delete S.dem[m.id]; delete S.ly[m.id]; } delete S.id[S.b]; nho(); cap(); }; cap();
    });
  }

  /* ---- cân chân gà buổi tối ---- */
  function kgCan(l){ var c = S.can[l.id] || {}, t = num(c.tui), g = num(c.le); if (t === null && g === null) return null; if (t !== t || g !== g || (t || 0) % 1 || t > 50 || g > 20000) return NaN; return (t||0)*l.tui+(g||0); }
  function veCan(el){
    var ql = J.vai === 'ql', cho = J.phieu.filter(function(p){ return p.tt === 'cho'; }), lai = J.phieu.filter(function(p){ return p.tt === 'lai'; }), h = '';
    if (ql) h = cho.length ? '' : '<div class="kk-n">Chưa có phiếu cân nào chờ duyệt.</div>'; else h = lai.map(function(p){ return '<div class="kk-n kk-r"><b>'+esc(hoa(p.boi))+' nhờ cân lại:</b> '+p.ds.map(function(d){ return esc(d.ten); }).join(', ')+'</div>'; }).join('')+cho.map(function(p){ return '<div class="kk-n"><b>Đã gửi lúc '+esc(p.gio)+' ngày '+dm(p.ngay)+', chờ quản lý duyệt.</b><br>'+p.ds.map(function(d){ return esc(d.ten)+' '+so1(d.can)+' phần'; }).join(', ')+'. Cân sai thì cân lại rồi gửi, số mới thay số cũ.</div>'; }).join('');
    el.innerHTML = h+(ql ? cho.map(vePhieu).join('') : '')+'<h3 class="kk-d">'+(ql ? 'Hoặc tự cân' : 'Cân tủ phục vụ tối nay')+'</h3><div class="kk-n">Đếm túi còn nguyên, rồi múc chân gà trong túi đang bán dở ra cân, ghi số gram. Loại nào hết thì ghi 0. Cân sau khi bán xong.</div><div data-ds></div><div class="kk-l" style="position:static"><button class="kk-g" data-gui></button></div>';
    var k = el.querySelector('[data-ds]'), nut = el.querySelector('[data-gui]');
    J.loai.forEach(function(l){ var c = S.can[l.id] || (S.can[l.id] = {}), e = document.createElement('div'); k.appendChild(e); e.innerHTML = '<h4>'+esc(l.ten)+'</h4><div class="kk-o"><label><small>Túi nguyên</small><input data-k="tui" inputmode="numeric" autocomplete="off" value="'+esc(c.tui||'')+'"></label><label><small>Túi dở (gram)</small><input data-k="le" inputmode="numeric" autocomplete="off" value="'+esc(c.le||'')+'"></label><div><small>Tổng</small><strong></strong></div></div>';
      var cap = function(){ var g = kgCan(l), z = e.querySelector('strong'); e.className = 'kk-m'+(g !== g ? ' th' : ''); z.textContent = g === null ? '' : g !== g ? 'Sai số' : so1(g/l.tui*4)+' phần'; z.className = g !== g ? 'do' : ''; capNut(); };
      [].forEach.call(e.querySelectorAll('input'), function(i){ i.oninput = function(){ c[i.getAttribute('data-k')] = i.value; S.idC = ma('CC'); cap(); }; }); e._cap = cap; });
    capNut = function(){ var a = J.loai.map(kgCan), n = a.filter(function(g){ return g !== null; }).length, s = a.some(function(g){ return g !== g; }); nut.disabled = !!dang || !n || s; nut.textContent = dang ? 'Đang gửi…' : s ? 'Có số chưa đúng' : !n ? 'Ghi số cân' : ql ? 'Ghi số cân '+n+' loại' : 'Gửi quản lý duyệt '+n+' loại'; if (ql) [].forEach.call(el.querySelectorAll('[data-dy]'), function(b){ nutDuyet(b); }); };
    [].forEach.call(k.children, function(e){ e._cap(); }); capNut();
    nut.onclick = function(){ gui('_can', { id:S.idC, ds:J.loai.filter(function(l){ return kgCan(l) !== null; }).map(function(l){ var c = S.can[l.id]; return { l:l.id, tui:num(c.tui) || 0, le:num(c.le) || 0 }; }) }, function(){ S.can = {}; S.idC = ma('CC'); window.scrollTo(0,0); o.toast(ql ? '✓ Đã ghi, coi chênh lệch rồi bấm duyệt' : '✓ Đã gửi, chờ quản lý duyệt', 4000); }); };
    on('[data-lyd]', function(b){ var a = b.getAttribute('data-lyd').split('|'); (S.lyD[a[0]] = S.lyD[a[0]] || {})[a[1]] = a[2]; [].forEach.call(b.parentNode.querySelectorAll('button'), function(z){ z.className = z === b ? 'on' : ''; }); b.closest('.kk-m').className = 'kk-m'; capNut(); });
    on('[data-dy]', function(b){ var p = tim(b.getAttribute('data-dy')); gui('_duyet', { dot:p.dot, ok:1, ds:p.ds.map(function(d){ return { l:d.l, ly:(S.lyD[p.dot]||{})[d.l] || '' }; }) }, function(){ delete S.lyD[p.dot]; o.toast('✓ Đã duyệt, tủ phục vụ đổi theo số cân', 4000); }); });
    on('[data-cl]', function(b){ gui('_duyet', { dot:b.getAttribute('data-cl'), ok:0 }, function(){ o.toast('Đã nhờ cân lại', 4000); }); });
  }
  function tim(d){ return J.phieu.filter(function(p){ return p.dot === d; })[0]; }
  function lechC(d){ return Math.round((d.can-d.may)*10)/10; }
  function canLy(p){ return p.ds.filter(function(d){ return d.moc && Math.abs(lechC(d)) >= .5 && !(S.lyD[p.dot]||{})[d.l]; }).length; }
  function nutDuyet(b){ var p = tim(b.getAttribute('data-dy')), n = canLy(p); b.disabled = !!dang || !p.coBan || !!n; b.textContent = !p.coBan ? 'Chờ số bán' : n ? 'Còn '+n+' loại chưa có lý do' : 'Duyệt'; }
  function vePhieu(p){
    return '<h3 class="kk-d" style="margin-top:4px">'+esc(hoa(p.ai))+' cân lúc '+esc(p.gio)+' ngày '+dm(p.ngay)+'</h3>'+(p.coBan ? '' : '<div class="kk-n kk-r">Chưa có báo cáo bán ngày '+dm(p.canNgay)+' nên số máy chưa trừ đủ. Gửi báo cáo Sapo xong thì duyệt được.</div>')+p.ds.map(function(d){
      var l = lechC(d), ly = (S.lyD[p.dot]||{})[d.l], can = d.moc && Math.abs(l) >= .5, dg = function(t, v, c){ return '<div class="kk-s'+(c||'')+'"><span>'+t+'</span><span>'+v+'</span></div>'; };
      return '<div class="kk-m'+(can && p.coBan && !ly ? ' th' : '')+'"><h4>'+esc(d.ten)+'</h4>'+dg(d.moc ? 'Lần cân trước, ngày '+dm(d.moc) : 'Chưa cân lần nào', so1(d.dau))+dg('Lấy lên', '+'+so1(d.lay))+dg('Đã bán', '−'+so1(d.ban))+dg('Trên máy phải còn', so1(d.may)+' phần', ' t')+dg('Cân thật'+(d.tui || d.le ? ' ('+[d.tui ? d.tui+' túi' : '', d.le ? d.le+' g' : ''].filter(Boolean).join(' + ')+')' : ''), so1(d.can)+' phần', ' t')+
        (!p.coBan || !d.moc ? '' : '<div class="kk-s t"><span>Chênh lệch</span><span class="'+(l < 0 ? 'do' : '')+'">'+(!l ? 'Khớp' : (l < 0 ? 'Thiếu ' : 'Dư ')+so1(Math.abs(l))+' phần')+'</span></div>')+
        (!p.coBan ? '' : !d.moc ? '<p class="nho">Cân lần đầu, lấy số cân này làm mốc.</p>' : can ? '<div class="kk-y"><p>Lý do</p>'+J.ly.cg.map(function(t){ return '<button type="button" data-lyd="'+esc(p.dot+'|'+d.l+'|'+t)+'" class="'+(ly === t ? 'on' : '')+'">'+esc(t)+'</button>'; }).join('')+'</div>' : '')+'</div>'; }).join('')+
      '<div class="kk-2" style="margin:0 0 18px"><button class="kk-g v" data-cl="'+esc(p.dot)+'">Nhờ cân lại</button><button class="kk-g" data-dy="'+esc(p.dot)+'"></button></div>';
  }

  /* ---- lịch sử ---- */
  function lechL(d){ var l = r3(d.dem-d.app); return Math.abs(l) < (/^cg:/.test(d.id) ? .05 : .005) ? 0 : l; }
  function veLs(el){
    var co = {}; J.ls.forEach(function(x){ co[x.b] = 1; }); var b = ['bep','pv','dc','cg'].filter(function(k){ return co[k]; }); if (S.loc && !co[S.loc]) S.loc = ''; var ds = J.ls.filter(function(x){ return !S.loc || x.b === S.loc; }), x = ds.filter(function(y){ return y.id === S.xem; })[0];
    if (!J.ls.length) { el.innerHTML = '<div class="kk-n">Chưa có lần kiểm kê nào.</div>'; return; }
    el.innerHTML = (b.length > 1 ? '<div class="kk-c"><button data-lo="" class="'+(S.loc ? '' : 'on')+'">Tất cả</button>'+b.map(function(k){ return '<button data-lo="'+k+'" class="'+(S.loc === k ? 'on' : '')+'">'+TEN[k]+'</button>'; }).join('')+'</div>' : '')+(S.loc === 'cg' ? tongCg(ds) : '')+ds.map(function(y){ var n = y.ds.filter(lechL).length; return '<button class="kk-h'+(y === x ? ' on' : '')+'" data-x="'+esc(y.id)+'"><b>'+TENK[y.b]+', '+dm(y.ngay)+' lúc '+esc(y.gio)+'</b>'+esc(hoa(y.ai))+(y.duyet ? ' cân, '+esc(hoa(y.duyet))+' duyệt' : ' kiểm')+'. '+y.ds.length+' món, '+(n ? '<span class="do">lệch '+n+'</span>' : 'khớp hết')+'</button>'+(y === x ? baoCao(y) : ''); }).join('');
    on('[data-lo]', function(k){ S.loc = k.getAttribute('data-lo'); S.xem = ''; ve(); }); on('[data-x]', function(k){ var i = k.getAttribute('data-x'); S.xem = S.xem === i ? '' : i; ve(); });
    on('[data-kl]', function(){ S.b = x.b; S.lai = x.ds.map(function(d){ return d.id; }).filter(function(i){ return J.mon[x.b].some(function(m){ return m.id === i; }); }); S.lai.forEach(function(i){ delete S.dem[i]; delete S.ly[i]; }); S.man = 'kk'; ve(); window.scrollTo(0,0); });
  }
  function tongCg(ds){ var t = {}, k = []; ds.forEach(function(x){ x.ds.forEach(function(d){ if (d.dau) return; var n = d.t.split(',')[0], a = t[n]; if (!a) { a = t[n] = { n:0, th:0, du:0 }; k.push(n); } var l = lechL(d); a.n++; if (l < 0) a.th -= l; else a.du += l; }); }); return k.length ? '<h3 class="kk-d" style="margin-top:0">Cộng 60 ngày gần đây</h3><table class="kk-t" style="margin-bottom:12px"><tr><th>Loại</th><th>Số lần cân</th><th>Thiếu</th><th>Dư</th></tr>'+k.map(function(n){ return '<tr><td><b>'+esc(n)+'</b></td><td>'+t[n].n+'</td><td class="do"><b>'+so1(t[n].th)+'</b></td><td><b>'+so1(t[n].du)+'</b></td></tr>'; }).join('')+'</table>' : ''; }
  function baoCao(x){
    var l = x.ds.filter(lechL), th = l.filter(function(d){ return lechL(d) < 0; }).length, ds = l.concat(x.ds.filter(function(d){ return !lechL(d); }));
    return '<div class="kk-3"><div><b>'+x.ds.length+'</b>món đã đếm</div><div><b class="do">'+th+'</b>món thiếu</div><div><b>'+(l.length-th)+'</b>món dư</div></div>'+(x.cb ? '<div class="kk-n kk-r">Lúc kiểm chưa có báo cáo bán trong ngày, nên món bán được có thể lệch vì vậy.</div>' : '')+
      '<table class="kk-t"><tr><th>Món</th><th>Kho ghi</th><th>Đếm thật</th><th>Lệch</th></tr>'+ds.map(function(d){ var v = lechL(d); return '<tr><td><b>'+esc(d.t)+'</b><small>'+esc(d.dau ? 'Cân lần đầu' : v ? d.ly : 'Khớp')+'</small></td><td>'+so(d.app)+'</td><td><b>'+so(d.dem)+'</b><small>'+esc(String(d.dv||'').toLowerCase())+'</small></td><td class="'+(v < 0 ? 'do' : '')+'"><b>'+(v ? dau(v) : '0')+'</b></td></tr>'; }).join('')+'</table>'+(x.b !== 'cg' && J.quyen.indexOf(x.b) >= 0 ? '<button class="kk-g v" style="margin:10px 0 0" data-kl>Kiểm kê lại các món này</button>' : '')+'<div style="height:16px"></div>';
  }
  return { mo:mo, lui:lui, xoaNho:function(){ J = null; S = moi(); lan++; } };
};
})();
