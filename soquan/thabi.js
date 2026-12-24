/* THẢ BI TRÚNG QUÀ (24/12/2026) – dùng chung cho Sổ Quán (nhân viên bấm) và app quản lý (châm quà).
   Bấm là lưu ngay trên máy + đổi số liền, gửi lên sau; mất mạng thì giữ lại, có mạng tự gửi. Không hiện giá vốn. */
(function(){
'use strict';
var MAU = { do:{ten:'Đỏ',nho:'không trúng',c:'#C4281A',v:'#8E1409',chu:'#fff'}, vang:{ten:'Vàng',nho:'trúng quà',c:'#F2BE3A',v:'#B98312',chu:'#2C2418'}, xanh:{ten:'Xanh',nho:'trúng quà',c:'#4F8FBF',v:'#2C6590',chu:'#fff'}, trang:{ten:'Trắng',nho:'quà lớn',c:'#FFFDF6',v:'#B7A887',chu:'#2C2418'} };
var K = ['do','vang','xanh','trang'], Q = K.slice(1), DAY = 54, IT = 5;
var css = '.bi{--the:#FFFCF5;--xanh:#445803;--xanhn:#EBEED8;--do:#B11002;--don:#FBE7E2;--muc:#2C2418;--muc2:#6E604A;--vien:#E7D9B9;--BH:"Baloo 2","Be Vietnam Pro",system-ui,sans-serif;color:var(--muc);font-size:15px;line-height:1.45}.bi *{box-sizing:border-box}.bi button,.bi input{font:inherit;color:inherit}.bi button{cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}'+
'.bi-ke{display:grid;grid-template-columns:1fr 1fr;gap:12px 10px}.bi-o{position:relative}.bi-hu{width:100%;height:100%;border:0;background:var(--the);border-radius:18px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:8px 6px 10px;text-align:center}.bi-hu:active{transform:scale(.97)}.bi-hu svg{display:block;margin:0 auto;width:100px;height:112px}'+
'.bi-go{display:block;height:9px;margin:-3px 8px 0;border-radius:3px;background:linear-gradient(#a8743f,#7c4f26)}.bi-tr{width:92px;height:92px;border-radius:50%;margin:6px auto 2px;display:grid;place-content:center;font:800 21px/1.05 var(--BH);border:4px solid #fff;box-shadow:0 3px 0 rgba(44,36,24,.25),0 0 0 1px var(--vien)}.bi-tr small{font:600 11.5px "Be Vietnam Pro",system-ui,sans-serif}'+
'.bi-de{display:block;font-size:13px;color:var(--muc2)}.bi-de b{color:var(--muc);font-size:17px}.bi .bi-it{color:var(--do)!important}.bi .bi-tru{position:absolute;top:6px;right:6px;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--vien);background:#fff;font:800 26px/1 var(--BH);color:var(--do);padding:0}.bi .bi-tru[disabled]{opacity:.3;cursor:default}'+
'.bi-tin{min-height:40px;margin-top:10px;background:var(--xanhn);color:var(--xanh);border-radius:12px;padding:9px 12px;font-weight:600;font-size:14px}.bi-tin.r{background:var(--don);color:var(--do)}.bi-gui{font-size:12.5px;color:var(--muc2);margin-top:6px;text-align:center;min-height:19px}'+
'.bi-c{background:var(--the);border-radius:16px;box-shadow:0 2px 12px rgba(44,36,24,.08);padding:12px 13px;margin-top:10px}.bi-c h3{font:700 17px/1.3 var(--BH);color:var(--xanh);margin:0 0 4px}.bi-nv{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}.bi-nv b{display:block;font:800 24px/1.2 var(--BH)}.bi-m{display:inline-block;width:13px;height:13px;border-radius:50%;border:1px solid rgba(44,36,24,.3);margin-right:6px;vertical-align:-1px}'+
'.bi-d{display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px solid var(--vien)}.bi-ch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}.bi-ch button{flex:1;min-width:56px;border:1.5px solid var(--vien);background:#fff;border-radius:12px;padding:11px 0;font-weight:700}.bi-ch button.on{background:var(--xanh);color:#fff;border-color:var(--xanh)}.bi-in{width:100%;border:1.5px solid var(--vien);border-radius:12px;padding:10px 12px;background:#fff;font-size:16px!important;margin-bottom:10px}.bi-lu{width:100%;border:0;border-radius:14px;padding:13px;font-weight:700;background:var(--xanh);color:#fff!important}'+
'.bi-dt b{font:800 26px/1.2 var(--BH);display:block}.bi-s{font-size:13px;color:var(--muc2)}.bi button:focus-visible,.bi input:focus-visible{outline:3px solid #445803;outline-offset:2px}.bi-ql{max-width:560px;margin:0 auto}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
function now(){ return new Date(Date.now() + 7 * 3600e3).toISOString(); }
function hn(){ return now().slice(0, 10); }
function doc(k, d){ try { return JSON.parse(localStorage.getItem(k)) || d; } catch(e){ return d; } }
function ghi(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function hu(k){ var m = MAU[k], s = '';
  for (var i = 0; i < DAY; i++) { var r = Math.floor(i / 6), x = +(25 + (i % 6) * 13.2 + (r % 2 ? 3 : 0)).toFixed(1), y = +(121 - r * 9.6).toFixed(1);
    s += k === 'do' ? '<circle class="b" style="display:none" cx="' + x + '" cy="' + y + '" r="6" fill="' + m.c + '" stroke="' + m.v + '"/>' : '<g class="b" style="display:none" fill="' + m.c + '" stroke="' + m.v + '" stroke-width=".9"><path d="M' + (x - 7) + ' ' + (y - 4) + 'l4 4-4 4zM' + (x + 7) + ' ' + (y - 4) + 'l-4 4 4 4z"/><circle cx="' + x + '" cy="' + y + '" r="4.6"/></g>'; }
  return '<svg viewBox="0 0 118 132" aria-hidden="true"><path d="M27 20h64v7c0 6 15 8 15 20v70c0 8-5 12-12 12H24c-7 0-12-4-12-12V47c0-12 15-14 15-20z" fill="#EAF1E6" stroke="#93A38C" stroke-width="2"/>' + s + '<path d="M21 50v56" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><rect x="22" y="7" width="74" height="15" rx="4" fill="' + m.c + '" stroke="' + m.v + '" stroke-width="1.5"/><circle cx="59" cy="5" r="4" fill="' + m.v + '"/></svg>'; }
function cham(k){ return '<i class="bi-m" style="background:' + MAU[k].c + '"></i>' + MAU[k].ten; }

window.ThaBi = function(o){  // o = { api, khoa: tên ngăn lưu trên máy, ql: function → có phải quản lý }
  var KS = 'gam_bi' + (o.khoa || ''), KQ = KS + '_q';
  var may = doc(KS, null), q = doc(KQ, []), gui = false, lan = 0, hen = 0, loi = '', box = null, qbox = null, E = {}, dtHn = null, F = { mau:'vang', sl:20, dem:false };
  function so(){ var h = hn(), d = { do:0, vang:0, xanh:0, trang:0 }, c = null;
    if (may) { if (may.ngay === h) K.forEach(function(k){ d[k] = +may.dem[k] || 0; }); c = { vang:+may.con.vang||0, xanh:+may.con.xanh||0, trang:+may.con.trang||0 }; }
    q.forEach(function(e){ var t = e.loai === 'tha' || e.loai === 'tru';
      if (t && e.ngay === h) d[e.mau] += e.sl;
      if (c && e.mau !== 'do') { if (e.loai === 'dem') c[e.mau] = e.sl; else c[e.mau] += t ? -e.sl : e.sl; } });
    K.forEach(function(k){ d[k] = Math.max(0, d[k]); });
    return { d: d, c: c, tong: d.do + d.vang + d.xanh + d.trang }; }
  function them(mau, loai, sl){ var t = now(); q.push({ id: 'B' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ngay: t.slice(0, 10), gio: t.slice(11, 16), mau: mau, loai: loai, sl: sl }); ghi(KQ, q); loi = ''; henGui(700); }
  function henGui(ms){ if (!hen) hen = setTimeout(function(){ hen = 0; day(); }, ms); }
  function day(){ if (gui || !q.length) return; gui = true; lan++; var lo = q.slice(0, 200), ids = {}; lo.forEach(function(e){ ids[e.id] = 1; }); veGui();
    o.api('nv_bi_ghi', { ds: lo }).then(function(j){ gui = false; loi = ''; day.cho = 0; q = q.filter(function(e){ return !ids[e.id]; }); ghi(KQ, q); nhan(j); if (q.length) henGui(300); })
      .catch(function(e){ gui = false; loi = String(e && e.message || e); day.cho = Math.min(30000, (day.cho || 2000) * 2); henGui(day.cho); veGui(); }); }
  function nhan(j){ may = { ngay: j.ngay, dem: j.dem, con: j.con }; ghi(KS, may); ve(); }
  function tai(){ if (q.length || gui) { day(); return; } var l = lan; o.api('nv_bi_xem', {}).then(function(j){ if (l === lan && !q.length) nhan(j); }).catch(function(e){ if (!may) { loi = String(e && e.message || e); veGui(); } }); }
  function hien(el){ return el && el.isConnected && el.offsetParent !== null; }
  setInterval(function(){ if (!document.hidden && (hien(box) || hien(qbox))) tai(); }, 30000);
  function dayNgay(){ if (hen) { clearTimeout(hen); hen = 0; } day(); }
  window.addEventListener('online', dayNgay);
  document.addEventListener('visibilitychange', function(){ if (document.hidden) dayNgay(); else if (hien(box) || hien(qbox)) { ve(); tai(); } else dayNgay(); });
  if (q.length) henGui(1500);

  function tin(s, r){ if (!E.tin) return; E.tin.textContent = s; E.tin.className = 'bi-tin' + (r ? ' r' : ''); }
  function veGui(){ var s = loi ? (q.length ? 'Đã lưu ' + q.length + ' lượt trên máy, chưa gửi được. App tự gửi lại.' : 'Chưa tải được: ' + loi) : q.length ? 'Đã lưu trên máy, đang gửi…' : may ? '✓ Đã gửi hết' : 'Đang tải…';
    [E.gui, E.qgui].forEach(function(x){ if (x && x.textContent !== s) { x.textContent = s; x.className = 'bi-gui' + (loi ? ' bi-it' : ''); } }); }
  function bam(k){ them(k, 'tha', 1); if (navigator.vibrate) try { navigator.vibrate(25); } catch(e){} var s = ve(), c = s.c && k !== 'do' ? s.c[k] : null, t = 'Đã lưu 1 lần ' + MAU[k].ten;
    if (k === 'do') tin(t + ', không trúng.'); else if (c == null) tin(t + '.'); else if (c < 0) tin(t + '. Trong máy hũ này đã hết quà, báo quản lý đếm lại.', 1); else if (c <= IT) tin(t + '. Hũ còn ' + c + ' phần, báo quản lý châm thêm.', 1); else tin(t + '. Hũ còn ' + c + ' phần.'); }
  function tru(k){ if (!so().d[k]) return; them(k, 'tru', -1); var s = ve(); tin('Đã trừ 1 lần ' + MAU[k].ten + ', còn ' + s.d[k] + ' lần.' + (k !== 'do' && s.c ? ' Quà trả lại hũ: ' + Math.max(0, s.c[k]) + ' phần.' : '')); }
  // chỉ đổi đúng chữ và đúng viên quà vừa thay đổi nên bấm liên tục vẫn mượt
  function ve(){ var s = so();
    if (box) { K.forEach(function(k){ var e = E[k], n = Math.max(0, Math.min(DAY, k === 'do' ? s.d.do : s.c ? s.c[k] : 0));
        for (var i = Math.min(n, e.n); i < Math.max(n, e.n); i++) e.b[i].style.display = i < n ? '' : 'none'; e.n = n;
        e.dem.textContent = s.d[k]; e.bc.textContent = s.d[k]; e.tru.disabled = !s.d[k];
        if (e.con) { e.con.textContent = s.c ? Math.max(0, s.c[k]) : '–'; e.con.className = s.c && s.c[k] <= IT ? 'bi-it' : ''; } });
      E.tong.textContent = 'Hôm nay có ' + s.tong + ' lần thả'; }
    if (qbox) { Q.forEach(function(k){ var x = E['q' + k]; x.textContent = s.c ? Math.max(0, s.c[k]) : '–'; x.className = s.c && s.c[k] <= IT ? 'bi-it' : ''; });
      E.qt.innerHTML = K.map(function(k){ return '<div><b>' + s.d[k] + '</b>' + cham(k) + '</div>'; }).join(''); E.qtong.textContent = 'Hôm nay có ' + s.tong + ' lần thả'; }
    veGui(); return s; }

  function mo(el){ // màn nhân viên
    if (box !== el || !el.firstChild) { box = el; el.className = 'bi';
      el.innerHTML = '<div class="bi-ke">' + K.map(function(k){ var m = MAU[k]; return '<div class="bi-o"><button class="bi-hu" data-b="' + k + '" aria-label="Bi ' + m.ten + ', ' + m.nho + '">' + hu(k) + '<span class="bi-go"></span><span class="bi-tr" style="background:' + m.c + ';color:' + m.chu + '">' + m.ten + '<small>' + m.nho + '</small></span><span class="bi-de">Hôm nay <b class="n">0</b>' + (k === 'do' ? ' lần' : ' · còn <b data-c="' + k + '">–</b>') + '</span></button><button class="bi-tru" data-t="' + k + '" aria-label="Trừ 1 lần ' + m.ten + '">−</button></div>'; }).join('') + '</div>' +
        '<div class="bi-tin" role="status">Bill 200.000đ: 1 lần thả. 500.000đ: 2 lần. Cứ thêm 500.000đ là thêm 1 lần.</div><div class="bi-gui"></div><div class="bi-c"><h3></h3><div class="bi-nv">' + K.map(function(k){ return '<div><b data-n="' + k + '">0</b>' + cham(k) + '</div>'; }).join('') + '</div></div><div class="bi-qlo"></div>';
      var $ = function(s){ return el.querySelector(s); };
      K.forEach(function(k){ var h = $('[data-b=' + k + ']'); E[k] = { b: h.querySelectorAll('.b'), n: 0, dem: h.querySelector('.n'), con: h.querySelector('[data-c]'), tru: $('[data-t=' + k + ']'), bc: $('[data-n=' + k + ']') }; h.onclick = function(){ bam(k); }; E[k].tru.onclick = function(){ tru(k); }; });
      E.tin = $('.bi-tin'); E.gui = $('.bi-gui'); E.tong = $('h3'); }
    var lo = el.querySelector('.bi-qlo'); if (o.ql && o.ql()) moQL(lo, true); else { lo.innerHTML = ''; if (qbox === lo) qbox = null; }
    ve(); tai(); }
  function moQL(el, gon){ // phần quản lý: doanh thu hôm nay, quà trong hũ, châm / đếm lại
    if (qbox !== el || !el.firstChild) { qbox = el; el.className = 'bi bi-ql' + (gon ? ' bi-qlo' : '');
      el.innerHTML = '<div class="bi-c bi-dt"><span class="bi-s">Doanh thu hôm nay</span><b>…</b><span class="bi-s dtn"></span></div><div class="bi-c"' + (gon ? ' style="display:none"' : '') + '><h3 class="qtong"></h3><div class="bi-nv qt"></div></div><div class="bi-c"><h3>Quà còn trong hũ</h3>' + Q.map(function(k){ return '<div class="bi-d"><span>' + cham(k) + '</span><span>còn <b data-q="' + k + '">–</b> phần</span></div>'; }).join('') + '</div><div class="bi-c qf"></div><div class="bi-gui"></div>';
      Q.forEach(function(k){ E['q' + k] = el.querySelector('[data-q=' + k + ']'); }); E.qt = el.querySelector('.qt'); E.qtong = el.querySelector('.qtong'); E.qgui = el.querySelector('.bi-gui'); veF(); }
    ve(); if (!gon) tai(); taiDT(); }
  function taiDT(){ var el = qbox; if (!el) return; var b = el.querySelector('.bi-dt b'), n = el.querySelector('.dtn');
    var v = function(j){ var co = j && j.ngay === hn() && j.dt != null; b.textContent = co ? Math.round(j.dt).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ' : 'Chưa có số Sapo'; n.textContent = co ? '' : 'Gửi file Sapo hôm nay lên là hiện.'; };
    if (dtHn) v(dtHn); o.api('nv_bi_dt', {}).then(function(j){ dtHn = j; v(j); }).catch(function(e){ if (!dtHn) { b.textContent = '–'; n.textContent = 'Chưa tải được: ' + e.message; } }); }
  function veF(){ var f = qbox.querySelector('.qf');
    f.innerHTML = '<div class="bi-ch"><button data-l="0"' + (F.dem ? '' : ' class="on"') + '>Châm thêm</button><button data-l="1"' + (F.dem ? ' class="on"' : '') + '>Đếm lại hũ</button></div><div class="bi-s">Hũ nào?</div><div class="bi-ch">' + Q.map(function(k){ return '<button data-m="' + k + '"' + (F.mau === k ? ' class="on"' : '') + '>' + cham(k) + '</button>'; }).join('') + '</div>' +
      '<label class="bi-s" for="biSl' + KS + '">' + (F.dem ? 'Trong hũ đang có bao nhiêu phần?' : 'Châm thêm bao nhiêu phần?') + '</label>' + (F.dem ? '' : '<div class="bi-ch">' + [5, 10, 20, 30].map(function(n){ return '<button data-s="' + n + '"' + (F.sl === n ? ' class="on"' : '') + '>+' + n + '</button>'; }).join('') + '</div>') +
      '<input class="bi-in" id="biSl' + KS + '" inputmode="numeric" autocomplete="off" placeholder="Hoặc gõ số" value="' + (F.sl === '' ? '' : F.sl) + '"><button class="bi-lu">' + (F.dem ? 'Lưu số đếm lại' : 'Châm vào hũ ' + MAU[F.mau].ten) + '</button>';
    var i = f.querySelector('input'); i.oninput = function(){ F.sl = i.value.replace(/\D/g, '') === '' ? '' : +i.value.replace(/\D/g, ''); [].forEach.call(f.querySelectorAll('[data-s]'), function(b){ b.classList.toggle('on', +b.getAttribute('data-s') === F.sl); }); };
    f.onclick = function(e){ var b = e.target.closest('button'); if (!b) return; var a = function(n){ return b.getAttribute(n); };
      if (a('data-l')) { F.dem = a('data-l') === '1'; F.sl = F.dem ? '' : 20; veF(); } else if (a('data-m')) { F.mau = a('data-m'); veF(); } else if (a('data-s')) { F.sl = +a('data-s'); veF(); }
      else { if (F.sl === '' || F.sl > 1000 || (!F.dem && F.sl < 1)) { o.toast('Gõ số phần quà, tối đa 1.000'); return; }
        them(F.mau, F.dem ? 'dem' : 'cham', F.sl); var s = ve(); o.toast((F.dem ? 'Đã ghi lại: hũ ' + MAU[F.mau].ten + ' có ' : 'Đã châm ' + F.sl + ' phần. Hũ ' + MAU[F.mau].ten + ' có ') + (s.c ? s.c[F.mau] : F.sl) + ' phần'); F.sl = F.dem ? '' : 20; veF(); } }; }
  return { mo: mo, moQL: moQL };
};
window.ThaBi.MAU = MAU;
})();
