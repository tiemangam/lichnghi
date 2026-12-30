/* 🕘 CHẤM CÔNG – dùng chung: Nhà Gặm (nhắc), Sổ Quán (màn chấm công), Quản lý + Điều hành (máy ở quán tự báo mạng) */
(function(){
'use strict';
var EXEC0 = 'https://script.google.com/macros/s/AKfycbyuPUKFDtEW-Trp-Ycwkv4lC7eoYnUEA_WL0p0veag0qSTb5xisMXHqURxYKUC36CZs/exec';
var ls = { get: function(k){ try { return localStorage.getItem(k) || ''; } catch(e){ return ''; } }, set: function(k, v){ try { localStorage.setItem(k, v); return true; } catch(e){ return false; } }, del: function(k){ try { localStorage.removeItem(k); } catch(e){} } };
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
function maMoi(){ var a = new Uint8Array(16); crypto.getRandomValues(a); return [].map.call(a, function(b){ return ('0' + b.toString(16)).slice(-2); }).join(''); }
function mayId(){ var m = ls.get('gam_cc_may'); if (!m) { m = maMoi(); ls.set('gam_cc_may', m); if (ls.get('gam_cc_may') !== m) return ''; try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch(e){} } return m; }
function tenMay(){ var ua = navigator.userAgent || '', m = /iPhone|iPad|Android[^;)]*|Windows|Macintosh/.exec(ua), t = m ? m[0] : 'Máy', mm = /;\s*([^;)]+)\s+Build\//.exec(ua); return (t + (mm ? ' ' + mm[1] : '')).slice(0, 60); }
function lay(url, ac){ return fetch(url, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ac ? ac.signal : undefined }).then(function(r){ return r.text(); }).then(function(s){ var m = /(\d{1,3}\.){3}\d{1,3}/.exec(s); if (!m) throw new Error('ip'); return m[0]; }); }
// iPhone bật Chuyển tiếp riêng tư iCloud (hoặc VPN 1.1.1.1): địa chỉ đọc được không phải của wifi đang dùng
function laAn(ip){ return /^(104\.28|146\.75|140\.248|172\.(22[4-9]|23\d))\./.test(ip || ''); }
var CACH_AN = '<ol style="margin:8px 0 0;padding-left:20px;line-height:1.6"><li>Vào <b>Cài đặt</b> của iPhone → <b>Wi-Fi</b>.</li><li>Bấm chữ <b>ⓘ</b> cạnh tên wifi quán.</li><li>Tắt <b>Giới hạn theo dõi địa chỉ IP</b>.</li><li>Tắt hẳn app này rồi mở lại.</li></ol><div style="margin-top:8px">Máy có bật VPN hoặc app 1.1.1.1 thì tắt luôn. Chỉ cần làm một lần với wifi quán.</div>';
// địa chỉ mạng đang dùng: không nhớ lại, vì vừa đổi 4G ↔ wifi là khác liền
// hỏi ba nơi cùng lúc, nơi nào trả lời trước thì lấy. Quá 4 giây thì trả rỗng = chưa đọc được (không có nghĩa là không có wifi)
function layIP(){ return new Promise(function(ok){
  var ac = window.AbortController ? new AbortController() : null, con = 3, xong = false, t = setTimeout(function(){ het(''); }, 4000);
  function het(ip){ if (xong) return; xong = true; clearTimeout(t); if (ac) ac.abort(); ok(ip); }
  ['https://api.ipify.org', 'https://ipv4.icanhazip.com', 'https://checkip.amazonaws.com'].forEach(function(u){ lay(u, ac).then(het, function(){ if (!--con) het(''); }); });
}); }
// vị trí điện thoại: chỉ hỏi lúc bấm. Chờ tối đa 12 giây lấy lần rõ nhất
function layVT(){ return new Promise(function(ok, hu){
  if (!navigator.geolocation) return hu(new Error('Máy này không có định vị.'));
  var tot = null, id = null, xong = false, t = setTimeout(function(){ het(); }, 12000);
  function het(e){ if (xong) return; xong = true; clearTimeout(t); if (id != null) navigator.geolocation.clearWatch(id); if (tot) ok(tot); else { var x = new Error(e && e.code === 1 ? 'Em chưa cho app xem vị trí.' : 'Chưa đọc được vị trí. Em bật Định vị của điện thoại rồi bấm lại.'); x.chan = !!(e && e.code === 1); hu(x); } }
  id = navigator.geolocation.watchPosition(function(p){ var c = p.coords; if (!tot || c.accuracy < tot.acc) tot = { lat: c.latitude, lng: c.longitude, acc: Math.round(c.accuracy) }; if (tot.acc <= 40) het(); }, function(e){ if (e.code === 1) het(e); }, { enableHighAccuracy: true, maximumAge: 0, timeout: 12000 });
  if (xong) navigator.geolocation.clearWatch(id);
}); }
var CACH_VT = '<ul style="margin:8px 0 0;padding-left:20px;line-height:1.6"><li><b>iPhone:</b> Cài đặt → Quyền riêng tư &amp; Bảo mật → Dịch vụ định vị → bật lên, chọn <b>Trang web Safari</b> → <b>Khi dùng ứng dụng</b>, bật <b>Vị trí chính xác</b>.</li><li><b>Android:</b> bật <b>Vị trí</b>, rồi Cài đặt → Ứng dụng → <b>Chrome</b> → Quyền → Vị trí → <b>Cho phép khi dùng</b>.</li><li>Tắt hẳn app này rồi mở lại, bấm chấm công, chọn <b>Cho phép</b>.</li></ul>';
function goi(api, body, han){ body = Object.assign({ api: api }, body); var ac = window.AbortController ? new AbortController() : null, t = setTimeout(function(){ if (ac) ac.abort(); }, han || 20000);
  return fetch(ls.get('gam_sq_exec') || EXEC0, { method: 'POST', body: JSON.stringify(body), signal: ac ? ac.signal : undefined }).then(function(r){ return r.json(); }).then(function(j){ clearTimeout(t); if (!j.ok) throw new Error(j.error || 'Lỗi'); return j; }, function(){ clearTimeout(t); throw new Error('Mạng chậm'); }); }
function cho(ms){ return new Promise(function(ok){ setTimeout(ok, ms); }); }
function loiMang(e){ return /Mất mạng|Mạng chậm|bận|lock|quá nhiều|too many|service|timed? ?out/i.test(e && e.message || ''); }
// gửi, mạng yếu thì tự gửi lại. Mỗi lần gửi đọc lại địa chỉ mạng (vừa nối wifi là nhận liền); cùng mã rid nên máy chủ chỉ ghi một lần
function ben(fn, api, body, hans){ var i = 0;
  return (function lan(){ return layIP().then(function(ip){ return fn(api, Object.assign({}, body, { may: mayId(), ip: ip }), hans[i]).then(function(j){ if (ip && j.wifi === 'ok') nhoIP(ip); j._ip = ip; return j; }); }).catch(function(e){ if (!loiMang(e) || ++i >= hans.length) throw e; return cho(i * 1200).then(lan); }); })();
}
var BAM = [15000, 20000, 25000];
// mã của một lần bấm: bấm lại sau khi lỗi mạng thì vẫn dùng mã cũ, khỏi ghi hai lần
var _rid = {}; function rid(k){ var x = _rid[k]; if (!x || Date.now() - x.t > 15 * 60e3) x = _rid[k] = { m: maMoi(), t: Date.now() }; return x.m; }
function ridXong(k){ delete _rid[k]; }
// những địa chỉ máy chủ đã xác nhận là wifi quán, để hiện "đang dùng wifi quán" ngay. Có ghi được hay không vẫn do máy chủ quyết
function dsIP(){ try { return JSON.parse(ls.get('gam_cc_ipq') || '[]').filter(function(x){ return Date.now() - x.t < 3 * 86400e3; }); } catch(e){ return []; } }
function nhoIP(ip){ ls.set('gam_cc_ipq', JSON.stringify(dsIP().filter(function(x){ return x.ip !== ip; }).concat({ ip: ip, t: Date.now() }).slice(-8))); }
function quenIP(ip){ ls.set('gam_cc_ipq', JSON.stringify(dsIP().filter(function(x){ return x.ip !== ip; }))); }
function laIPQuan(ip){ return !!ip && dsIP().some(function(x){ return x.ip === ip; }); }
function gioVN(n){ return String(Math.round((n || 0) * 100) / 100).replace('.', ','); }
function gioHien(g){ var m = /^(\d+):(\d\d)$/.exec(g || ''); if (!m) return g || ''; return +m[1] >= 24 ? ('0' + (+m[1] - 24)).slice(-2) + ':' + m[2] + ' (qua đêm)' : g; }

/* ---------- máy ở quán: chỉ chạy trên máy anh Đạt đã đặt ---------- */
function nhip(){ var mq = ls.get('gam_cc_mq'); if (!mq) return; layIP().then(function(ip){ if (ip) return goi('cc_nhip', { mq: mq, ip: ip }).then(function(j){ if (!j.la) ls.del('gam_cc_mq'); }); }).catch(function(){}); }
if (ls.get('gam_cc_mq')) { setTimeout(nhip, 4000); setInterval(nhip, 20 * 60e3); window.addEventListener('online', function(){ setTimeout(nhip, 3000); }); }

/* ---------- nhắc trên màn hình ---------- */
function canhNhac(moManCC){
  var dang = false, cuoi = 0;
  function kiem(){
    var pin = ls.get('gam_sq_pin'); if (!pin || dang || document.hidden || Date.now() - cuoi < 60e3 || !ls.get('gam_cc_dk')) return;
    dang = true; cuoi = Date.now();
    layIP().then(function(ip){ return goi('nv_cc', { pin: pin, may: mayId(), ip: ip }); }).then(function(j){
      dang = false;
      if (j.may.tt !== 'ok') return;
      if (j.hoi) hoi(j);
      else if (j.nhac === 'ra') hien('🌙 Bạn xong việc chưa?', 'Nhớ chấm công ra, coi chừng quên nhé! Em vào ca từ ' + esc(j.mo.vao) + '.', 'Chấm công ra', 'ra' + j.ngay);
    }).catch(function(){ dang = false; });
  }
  // ở quán mà chưa chấm: hỏi to giữa màn hình, bấm "Bỏ qua" là làm việc khác được. Mỗi ca hỏi 2 lần là thôi
  function hoi(j){
    var khoa = j.ngay + (j.hoi.ca || ''), n = ls.get('gam_cc_hoi').split('|'), lan = n[0] === khoa ? +n[1] || 0 : 0;
    if (lan >= 2 || (lan === 1 && (Date.now() - (+n[2] || 0) < 10 * 60e3 || (j.hoi.ca && j.nhac !== 'vao')))) return;
    if (document.getElementById('ccNhacBox') || document.querySelector('#v-cc:not(.hide)')) return;
    ls.set('gam_cc_hoi', khoa + '|' + (lan + 1) + '|' + Date.now());
    var d = document.createElement('div'), ban = false; d.id = 'ccNhacBox';
    d.style.cssText = 'position:fixed;inset:0;z-index:99990;background:rgba(30,25,15,.6);color:#2C2418;display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Be Vietnam Pro",system-ui,sans-serif';
    function ve(loi){
      d.innerHTML = '<div role="dialog" aria-modal="true" style="width:100%;max-width:380px;text-align:center;background:#FFFCF5;border-radius:24px;padding:22px 20px 10px"><div style="font-size:44px">🕘</div><div style="font:800 27px/1.25 \'Baloo 2\',sans-serif;color:#445803;margin-top:4px">' + esc(j.ten) + ' ơi, chấm công chưa?</div><div style="font-size:15px;line-height:1.5;margin:8px 0 18px">' + (loi ? '<b style="color:#A3312A">' + esc(loi) + '</b>' : 'Em đang ở quán mà chưa chấm công vào' + (j.hoi.ca ? ' ca ' + esc(j.hoi.ca) : '') + '.') + '</div><button data-a="1"' + (ban ? ' disabled' : '') + ' style="width:100%;border:0;border-radius:16px;padding:18px;background:#445803;color:#fff;font:700 19px \'Be Vietnam Pro\',sans-serif">' + (ban ? 'Đang ghi…' : 'Chấm công vào') + '</button>' + (loi ? '<button data-a="2" style="width:100%;margin-top:10px;border:1.5px solid #445803;background:none;border-radius:16px;padding:13px;color:#445803;font:600 15px \'Be Vietnam Pro\',sans-serif">Mở màn chấm công</button>' : '') + '<button data-a="0" style="width:100%;border:0;background:none;padding:16px;margin-top:4px;color:#6E604A;font:600 16px \'Be Vietnam Pro\',sans-serif">Bỏ qua</button></div>';
    }
    d.onclick = function(e){ var a = e.target.getAttribute('data-a'); if (a == null || ban) return;
      if (a === '0') return d.remove();
      if (a === '2') { d.remove(); return moManCC(); }
      ban = true; ve();
      ben(goi, 'nv_cc_bam', { pin: ls.get('gam_sq_pin'), muon: 'vao', cu: 1, rid: rid('vao') }, BAM).then(function(k){ if (k.tu) throw new Error(k.tu); ridXong('vao'); d.innerHTML = '<div style="background:#FFFCF5;border-radius:24px;padding:30px;text-align:center;font:800 27px/1.3 \'Baloo 2\',sans-serif;color:#445803">✓ Đã chấm công vào<br>Làm vui nha ' + esc(j.ten) + '!</div>'; setTimeout(function(){ d.remove(); }, 1300); }).catch(function(e){ ban = false; ve(loiMang(e) ? 'Mạng đang yếu, chưa ghi được. Em bấm lại nhé.' : e.message || 'Chưa ghi được, em bấm lại nhé.'); });
    };
    ve(); document.body.appendChild(d);
  }
  function hien(tit, txt, nut, khoa){
    var n = ls.get('gam_cc_nhac').split('|'); if (n[0] === khoa && Date.now() - (+n[1] || 0) < 10 * 60e3) return;
    if (document.getElementById('ccNhacBox') || document.querySelector('#v-cc:not(.hide)')) return;
    ls.set('gam_cc_nhac', khoa + '|' + Date.now());
    var d = document.createElement('div'); d.id = 'ccNhacBox';
    d.style.cssText = 'position:fixed;inset:0;z-index:99990;background:rgba(30,25,15,.55);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Be Vietnam Pro",system-ui,sans-serif';
    d.innerHTML = '<div role="dialog" aria-modal="true" style="background:#FFFCF5;color:#2C2418;width:100%;max-width:380px;border-radius:22px;padding:22px 18px 14px;text-align:center"><div style="font:800 24px/1.25 \'Baloo 2\',sans-serif;color:#445803">' + tit + '</div><div style="font-size:15px;line-height:1.5;margin:8px 0 16px">' + txt + '</div><button data-a="1" style="width:100%;border:0;border-radius:14px;padding:14px;background:#445803;color:#fff;font:700 16px \'Be Vietnam Pro\',sans-serif">' + nut + '</button><button data-a="0" style="width:100%;border:0;background:none;padding:12px;color:#6E604A;font:600 15px \'Be Vietnam Pro\',sans-serif">Để chút nữa</button></div>';
    d.onclick = function(e){ var a = e.target.getAttribute('data-a'); if (a == null) return; d.remove(); if (a === '1') moManCC(); };
    document.body.appendChild(d);
  }
  setTimeout(kiem, 400); setInterval(kiem, 5 * 60e3);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) setTimeout(kiem, 300); });
  window.addEventListener('online', function(){ setTimeout(kiem, 2500); });
  if (navigator.connection && navigator.connection.addEventListener) navigator.connection.addEventListener('change', function(){ setTimeout(kiem, 3000); });
}

/* ---------- màn chấm công trong Sổ Quán ---------- */
function Man(o){ // o: {api, toast, box}
  var J = null, IP = null, lech = 0, dang = false, dangTai = 0, loi = '', xemBC = false, dvLoi = null, dangVT = false, luot = 0, tuMay = false, luc = 0, bd = 0;
  var THU = ['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
  function dmy(s){ var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function bay(){ return new Date(Date.now() + lech + 7 * 3600e3).toISOString(); }
  function hien(){ return !!document.querySelector('#v-cc:not(.hide)') && !document.hidden; }
  function nhan(j){ _rid = {}; J = j; IP = '_ip' in j ? j._ip : IP; if (j.wifi === 'ok') dvLoi = null; else if (IP) quenIP(IP); lech = j.ms - Date.now(); loi = ''; tuMay = false; luc = Date.now(); if (j.may.tt === 'ok') { ls.set('gam_cc_dk', '1'); ls.set('gam_cc_j', JSON.stringify({ j: j, lech: lech })); } ve(); return j; }
  // mở màn là thấy liền: số của lần trước trong ngày, cùng người. Xong mới hỏi máy chủ
  function layCu(){ try { var c = JSON.parse(ls.get('gam_cc_j') || 'null'); if (!c || c.j.ten !== ls.get('gam_sq_ten') || c.j.ngay !== new Date(Date.now() + c.lech + 7 * 3600e3).toISOString().slice(0, 10)) return; J = c.j; lech = c.lech; tuMay = true; luc = 0; J.nhac = ''; } catch(e){} }
  function tai(){ if (!mayId()) { loi = 'Trình duyệt này không lưu được dữ liệu (đang mở ẩn danh?). Em mở app Nhà Gặm từ màn hình chính nhé.'; ve(); return Promise.resolve(); }
    if (dang) return Promise.resolve(); var n = ++luot; dangTai = n; if (!J || loi) { loi = ''; ve(); }
    layIP().then(function(ip){ if (n !== luot || !ip) return; if (IP !== ip) { IP = ip; if (J && tuMay) ve(); } });
    return ben(o.api, 'nv_cc', {}, [15000, 20000]).then(function(j){ if (n !== luot) return; dangTai = 0; nhan(j); }).catch(function(e){ if (n !== luot) return; dangTai = 0; loi = loiMang(e) ? 'Mạng đang yếu, chưa cập nhật được. ' + (J ? 'Em vẫn bấm chấm công được.' : 'Em kiểm tra wifi rồi bấm Thử lại.') : e.message; ve(); }); }
  function xongGui(){ dang = false; dangVT = false; }
  function hong(e, k){ xongGui(); if (loiMang(e)) { loi = 'Mạng yếu quá, app gửi 3 lần chưa được. Em bấm lại nút chấm công, không sợ bị ghi hai lần.'; ve(); } else { if (k) ridXong(k); o.toast(e.message, 6000); loi = ''; tai(); ve(); } throw e; }
  function batDau(){ dang = true; luot++; dangTai = 0; bd = Date.now(); loi = ''; ve(); }
  function gui(api, body, k){ if (dang) return Promise.reject(new Error('')); batDau(); k = k || api;
    return ben(o.api, api, Object.assign({ rid: rid(k), tenMay: tenMay() }, body), BAM).then(function(j){ xongGui(); ridXong(k); nhan(j); return j; }).catch(function(e){ return hong(e, k); }); }
  // bấm là gửi liền. Máy chủ nói không phải wifi quán thì mới hỏi vị trí điện thoại rồi gửi lần nữa
  function bam(m){ if (dang) return Promise.reject(new Error('')); batDau(); dvLoi = null;
    var b = { muon: m, rid: rid(m), tenMay: tenMay(), cu: Date.now() - luc > 10 * 60e3 ? 1 : 0 };
    var vt = function(j){ dangVT = true; ve(); return layVT().then(function(v){ dangVT = false; bd = Date.now(); ve(); return ben(o.api, 'nv_cc_bam', Object.assign({ vt: v }, b), BAM); }, function(e){ nhan(j); dang = true; e.mang = 1; throw e; }); };
    return ben(o.api, 'nv_cc_bam', b, BAM).then(function(j){ if (!j.tu) return j; return j.dv ? vt(j) : j; })
      .then(function(j){ if (j.tu) { nhan(j); var e = new Error(j.tu); e.mang = 1; throw e; } xongGui(); ridXong(m); nhan(j); return j; })
      .catch(function(e){ if (!e.mang) return hong(e, m); xongGui(); dvLoi = e; o.toast(e.message, 6000); ve(); throw e; }); }
  // mạng vừa đổi, hoặc đang báo không thấy wifi: tự xem lại, bạn không phải bấm gì
  function xemMang(){ if (!hien() || dang || dangTai || xemBC || !J) return; layIP().then(function(ip){ if (!ip || dang || dangTai || (ip === IP && !tuMay)) return; IP = ip; tai(); }); }
  function ve(){
    if (xemBC) return;
    var b = o.box, h = '';
    if (!J) { b.innerHTML = loi ? '<div class="note r">' + esc(loi) + '</div><button class="btn o" data-a="lai" style="margin-top:12px">Thử lại</button>' : '<p class="sub" style="padding:30px 0;text-align:center">Đang kiểm tra wifi và máy của em…</p>'; gan(); return; }
    var j = J, khac = j.may.tt === 'khac', moi = j.may.tt === 'chua' && !j.may.coMay, okMay = j.may.tt === 'ok' || moi, an = j.wifi === 'an' && !tuMay, wifi = tuMay ? laIPQuan(IP) : j.wifi === 'ok', chuaRo = tuMay ? !wifi : !wifi && !an && !j.coIp && j.wifi !== 'chuacai', dv = !wifi && !chuaRo && !!j.dv && okMay, ngay = bay().slice(0, 10);
    if (loi) h += '<div class="note r">' + esc(loi) + '</div>';
    if (khac) h += '<div class="note r"><b>Máy này đã đăng ký cho ' + esc(j.may.cua) + '</b></div>';
    else if (j.may.tt === 'cho') h += '<div class="note"><b>Đang chờ anh Đạt duyệt máy này</b></div>';
    else if (chuaRo) h += '<div class="note"><b>' + (dangTai || tuMay ? 'Đang kiểm tra wifi…' : 'Chưa đọc được mạng của máy') + '</b><br>Em cứ bấm chấm công, khỏi cần chờ.</div>';
    else if (dv) h += '<div class="note"><b>Chưa thấy wifi quán</b><br>Em đang ở quán thì cứ bấm chấm công, app xem vị trí điện thoại.</div>';
    else if (an) h += '<div class="note"><b>iPhone đang ẩn địa chỉ mạng</b><br>Em nối đúng wifi rồi app vẫn không nhận ra được.</div>';
    else if (j.wifi === 'chuacai') h += '<div class="note"><b>Quán chưa cài wifi chấm công.</b> Chờ anh Đạt cài xong là dùng được.</div>';
    else h += wifi ? '<div class="note g"><b>✓ Đang dùng wifi quán</b></div>' : '<div class="note r"><b>Chưa kết nối wifi quán</b></div>';
    var tenCa = (j.ca || []).map(function(c){ return c.ca === 'FULL' ? 'Full' : c.ca; }).join(', ');
    if (!khac) h += '<div style="text-align:center;margin:14px 0 4px"><div style="font:800 34px/1.15 \'Baloo 2\',sans-serif;color:var(--xanh)">' + esc(j.ten) + '</div><div class="sub" style="font-size:16px">' + esc(j.vai) + (tenCa ? ', ca ' + tenCa : '') + '</div></div>';
    h += '<div class="ccgio" id="ccGio">' + bay().slice(11, 16) + '</div><div class="sub" style="text-align:center">' + (j.mo ? 'Đang trong ca, vào lúc ' + esc(j.mo.vao) : THU[new Date(ngay + 'T00:00:00Z').getUTCDay()] + ', ' + dmy(ngay)) + '</div>';
    if (!khac && j.ca && j.ca.length) h += '<div class="sub" style="text-align:center;margin-top:4px">Giờ làm <b>' + j.ca.map(function(c){ return esc(c.vao) + ' – ' + esc(c.ra); }).join(', ') + '</b></div>';
    if (j.may.tt === 'chua' && !moi) {
      h += '<button class="btn cc" data-a="dk"' + (dang ? ' disabled' : '') + '>Đăng ký máy này</button><div class="card">' + (j.may.coMay ? 'Em đã có một máy khác. Anh Đạt duyệt máy này thì máy cũ hết chấm công được.' : 'Đăng ký một lần, chờ anh Đạt duyệt là chấm công được. Mỗi máy chỉ chấm cho một người, em nhớ dùng điện thoại của mình.') + '</div>';
    } else if (j.may.tt !== 'cho') {
      var ra = !!j.mo, coTruoc = j.hn.length && !ra, chu = khac ? 'Chấm công' : ra ? 'Chấm công ra' : j.muon === 'quenvao' ? 'Chấm công ra' : coTruoc ? 'Vào ca lại' : 'Chấm công vào', duoc = okMay && (wifi || dv || chuaRo);
      if (okMay && j.muon === 'quenvao') h += '<div class="note">Hôm nay em chưa bấm vào ca. Bấm ra bây giờ thì app tính giờ vào = giờ vô ca + 30 phút. Muốn ghi đúng giờ thì bấm “Em quên bấm” bên dưới.</div>';
      h += '<button class="btn cc' + (duoc ? (ra || j.muon === 'quenvao' ? ' ra' : '') : ' tat') + '" data-a="bam"' + (dang ? ' disabled' : '') + '>' + (dangVT ? 'Đang xem vị trí…' : dang ? 'Đang ghi…' : chu) + '</button><div class="sub" id="ccCho" style="text-align:center;min-height:20px;margin-top:6px"></div>';
      if (moi) h += '<div class="note"><b>Bấm chấm công là máy này được nhớ cho ' + esc(j.ten) + '.</b><br>Mỗi máy chỉ chấm cho một người, em nhớ dùng điện thoại của mình. Đổi máy khác thì phải chờ anh Đạt duyệt.</div>';
      if (khac) h += '<div class="card">Máy này không chấm công cho người khác được. Em dùng điện thoại đã đăng ký của em.</div>';
      else if (chuaRo) h += '';
      else if (dv) {
        if (dvLoi) h += '<div class="card"><b>' + esc(dvLoi.message) + '</b>' + (dvLoi.chan ? CACH_VT : '') + (an ? '<div style="margin-top:10px"><b>Hoặc cho app nhận ra wifi quán</b>' + CACH_AN + '</div>' : '') + '</div>' + (j.coIp && !an ? '<button class="btn o" data-a="xin" style="margin-top:10px"' + (dang ? ' disabled' : '') + '>Em đang ở quán, gửi anh Đạt duyệt</button>' : '');
        else h += '<div class="card">Điện thoại hỏi vị trí thì em bấm <b>Cho phép</b>. App chỉ xem lúc em bấm chấm công, và chỉ lưu em cách quán bao nhiêu mét.</div>';
        h += '<button class="btn ph" data-a="lai" style="margin-top:8px"' + (dang ? ' disabled' : '') + '>Kiểm tra lại wifi</button>';
      }
      else if (an) h += '<div class="card"><b>Cách mở, làm một lần</b>' + CACH_AN + '</div><button class="btn o" data-a="lai" style="margin-top:10px"' + (dang ? ' disabled' : '') + '>Kiểm tra lại</button>';
      else if (!wifi) h += '<div class="card">' + (j.wifi === 'chuacai' ? 'Em đang ở quán thì kết nối wifi quán rồi bấm nút dưới, anh Đạt duyệt từ xa là xong.' : 'Em bật wifi, chọn wifi của quán rồi bấm kiểm tra lại. Dùng 4G thì chưa chấm công được.') + '</div><button class="btn o" data-a="lai" style="margin-top:10px"' + (dang ? ' disabled' : '') + '>Kiểm tra lại</button>' + (okMay && j.coIp ? '<button class="btn ph" data-a="xin" style="margin-top:8px"' + (dang ? ' disabled' : '') + '>' + (j.wifi === 'chuacai' ? 'Em đang dùng wifi quán, gửi anh Đạt duyệt' : 'Em đang dùng wifi quán mà app không nhận') + '</button>' : '');
    } else h += '<button class="btn o" data-a="lai" style="margin-top:14px">Kiểm tra lại</button>';
    if (!khac) {
      var tong = 0, r = '';
      j.hn.forEach(function(x, i){ if (x.tt !== 'cho') tong += x.h; var tr = j.hn[i - 1];
        if (tr && tr.ra && tr.ra < x.vao) r += '<div class="ccr sub"><span>Nghỉ ' + gioHien(tr.ra) + ' – ' + x.vao + '</span><span>không tính</span></div>';
        r += '<div class="ccr"><span>' + (j.hn.length > 1 ? 'Lần ' + (i + 1) + ': ' : '') + esc(x.vao) + ' – ' + (x.ra ? gioHien(x.ra) : 'đang làm') + (x.tinh ? ' <small class="sub">(tính từ ' + x.tinh + ')</small>' : '') + (x.dau ? ' ★' : '') + '</span><b>' + (x.tt === 'cho' ? '<span class="pill y">chờ duyệt</span>' : gioVN(x.h) + ' giờ') + '</b></div>'; });
      (j.tre || []).forEach(function(t){ r += '<div class="ccr"><span>Ca ' + esc(t.vao) + '</span><span class="pill y">trễ ' + (t.phut < 60 ? '' : Math.floor(t.phut / 60) + ' tiếng ') + (t.phut % 60 ? t.phut % 60 + ' phút' : '') + '</span></div>'; });
      h += '<div class="card">' + r + '<div class="ccr"><span>Hôm nay</span><b>' + (j.hn.length ? gioVN(tong) + ' giờ' : 'Chưa chấm') + '</b></div><div class="ccr"><span>Tháng này</span><b>' + gioVN(j.thang) + ' giờ</b></div>' + (j.may.tt === 'ok' ? '<div class="ccr"><span>Điện thoại chấm công</span><b>Máy này ✓</b></div>' : '') + '</div>';
      if (okMay && j.treo) h += '<div class="note"><b>Ngày ' + dmy(j.treo.ngay).slice(0, 5) + ' em quên bấm ra</b> (vào lúc ' + esc(j.treo.vao) + ').<button class="btn o" data-a="treo" style="margin-top:8px">Báo giờ ra hôm đó</button></div>';
      if (okMay) h += '<button class="btn ph" data-a="quen" style="margin-top:12px">Em quên bấm ' + (j.mo ? 'ra' : 'vào') + '</button>';
    }
    if (!khac) h += '<button class="btn o" data-a="bc" style="margin-top:12px">📅 Xem giờ công từng ngày</button>';
    b.innerHTML = h; gan();
  }
  // báo cáo riêng: giờ từng ngày, ngày quên chấm. Không có lương
  function baoCao(th){
    o.box.innerHTML = '<p class="sub" style="padding:30px 0;text-align:center">Đang tải giờ công của em…</p>'; xemBC = true;
    o.api('nv_cc_bc', { thang: th || '' }, 30000).then(function(j){
      if (!xemBC) return; var p = j.thang.split('-'), doi = function(n){ return new Date(Date.UTC(+p[0], +p[1] - 1 + n, 1)).toISOString().slice(0, 7); };
      var h = '<button class="btn ph" data-b="ve">‹ Về chấm công</button><div class="ccr" style="align-items:center;border:0"><button class="btn ph" style="width:auto" data-b="lui" aria-label="Tháng trước"' + (j.dau && j.dau < j.thang ? '' : ' disabled') + '>‹</button><b style="font-size:19px;color:var(--xanh)">Tháng ' + p[1] + '/' + p[0] + '</b><button class="btn ph" style="width:auto" data-b="toi" aria-label="Tháng sau"' + (j.thang < j.nay ? '' : ' disabled') + '>›</button></div>';
      h += '<div class="card"><div class="ccr"><span>Tổng giờ làm</span><b>' + gioVN(j.tong) + ' giờ</b></div><div class="ccr"><span>Số ngày làm</span><b>' + j.soNgay + ' ngày</b></div><div class="ccr"><span>Lần quên chấm</span><b' + (j.quen ? ' style="color:#A3312A"' : '') + '>' + j.quen + ' lần</b></div>' + (j.cho ? '<div class="ccr"><span>Chờ anh Đạt duyệt</span><b>' + j.cho + ' lần</b></div>' : '') + '</div>';
      h += j.ngay.map(function(n){ var t = new Date(n.ngay + 'T00:00:00Z').getUTCDay();
        return '<div class="card"><div class="ccr"><b>' + THU[t] + ', ' + dmy(n.ngay).slice(0, 5) + '</b><b>' + (n.khong ? '<span style="color:#A3312A">Không chấm công</span>' : gioVN(n.h) + ' giờ') + '</b></div>' + n.doan.map(function(x){ return '<div class="ccr"><span>' + (x.tinhVao !== x.vao ? esc(x.vao) + ' <small class="sub">(tính ' + esc(x.tinhVao) + ')</small>' : esc(x.vao)) + ' – ' + (x.ra ? gioHien(x.ra) + (x.tinhRa && x.tinhRa !== x.ra ? ' <small class="sub">(tính ' + gioHien(x.tinhRa) + ')</small>' : '') : x.mo ? 'đang làm' : 'quên bấm') + (x.quen && x.dau ? '<br><small style="color:#A3312A">★ ' + esc(x.dau) + '</small>' : '') + '</span><span style="white-space:nowrap">' + (x.tt === 'cho' ? '<span class="pill y">chờ duyệt</span>' : gioVN(x.h) + ' giờ') + '</span></div>'; }).join('') + '</div>'; }).join('') || '<div class="card">Tháng này em chưa chấm công lần nào.</div>';
      o.box.innerHTML = h;
      [].forEach.call(o.box.querySelectorAll('[data-b]'), function(x){ x.onclick = function(){ var a = x.getAttribute('data-b'); if (a === 've') { xemBC = false; ve(); tai(); } else baoCao(doi(a === 'lui' ? -1 : 1)); }; });
    }).catch(function(e){ xemBC = false; o.toast(e.message); ve(); });
  }
  function form(loai, id, tit, mo){
    var d = document.createElement('div'); d.className = 'dim';
    d.innerHTML = '<div class="sheet"><h3 style="font-size:20px;color:var(--xanh)">' + tit + '</h3><p class="sub" style="margin:6px 0 10px">' + mo + ' Anh Đạt duyệt xong mới tính vào giờ công. <b>' + (Date.now() < Date.UTC(2026, 11, 31, 17) ? 'Từ ngày 1/1/2027, mỗi' : 'Mỗi') + ' lần quên bị trừ 30 phút, từ lần thứ 4 trong tháng trừ 1 tiếng.</b></p><input class="in" type="time" style="font-size:22px;text-align:center"><button class="btn" data-ok style="margin-top:12px">Gửi anh duyệt</button><button class="btn ph" data-x style="margin-top:8px">Thôi</button></div>';
    document.body.appendChild(d); var bo = function(){ d.remove(); };
    d.onclick = function(e){ if (e.target === d) bo(); }; d.querySelector('[data-x]').onclick = bo;
    d.querySelector('[data-ok]').onclick = function(){ var g = d.querySelector('input').value; if (!g) { o.toast('Em chọn giờ giúp nhé'); return; } bo(); gui('nv_cc_quen', { loai: loai, id: id || '', gio: g }).then(function(){ o.toast('Đã gửi, chờ anh Đạt duyệt'); }).catch(function(){}); };
  }
  function gan(){ [].forEach.call(o.box.querySelectorAll('[data-a]'), function(x){ x.onclick = function(){ var a = x.getAttribute('data-a');
    if (a === 'lai') { x.disabled = true; x.textContent = 'Đang kiểm tra…'; dvLoi = null; tai(); }
    else if (a === 'bc') baoCao();
    else if (a === 'dk') gui('nv_cc_may', { tenMay: tenMay() }).then(function(){ o.toast('Đã gửi, chờ anh Đạt duyệt'); }).catch(function(){});
    else if (a === 'bam' || a === 'xin') { var m = J.muon; (a === 'bam' ? bam(m) : gui('nv_cc_bam', { muon: m, xin: 1 }, 'xin' + m)).then(function(j){ var c = j.hn[j.hn.length - 1] || {}; o.toast(a === 'xin' ? 'Đã ghi giờ, chờ anh Đạt duyệt' : m === 'vao' ? 'Đã vào ca lúc ' + c.vao + ' ✓' : 'Đã ra ca ✓ Em về cẩn thận nha', 4000); }).catch(function(){}); }
    else if (a === 'treo') form('ra', J.treo.id, 'Ngày ' + dmy(J.treo.ngay).slice(0, 5) + ' em ra lúc mấy giờ?', 'Em vào ca lúc ' + esc(J.treo.vao) + '.');
    else if (a === 'quen') J.mo ? form('ra', '', 'Em đã ra lúc mấy giờ?', 'Dùng khi em đi rồi mới nhớ là quên bấm ra.') : form('vao', '', 'Em vào ca lúc mấy giờ?', 'Dùng khi em đang làm mà quên bấm vào.');
  }; }); }
  setInterval(function(){ var g = document.getElementById('ccGio'); if (g && J) g.textContent = bay().slice(11, 16); }, 5000);
  setInterval(function(){ var c = document.getElementById('ccCho'), s = Math.round((Date.now() - bd) / 1000); if (c) c.textContent = !dang || dangVT || s < 4 ? '' : s < 15 ? 'Đang gửi, ' + s + ' giây' : 'Mạng chậm, app đang tự gửi lại (' + s + ' giây). Em đừng tắt app.'; }, 1000);
  setInterval(function(){ if (J && (tuMay || J.wifi !== 'ok')) xemMang(); }, 7000);
  window.addEventListener('online', function(){ setTimeout(xemMang, 800); });
  if (navigator.connection && navigator.connection.addEventListener) navigator.connection.addEventListener('change', function(){ setTimeout(xemMang, 1200); });
  document.addEventListener('visibilitychange', function(){ if (!document.hidden && !dang && !xemBC && document.querySelector('#v-cc:not(.hide)')) tai(); });
  return { mo: function(){ xemBC = false; if (!dang) { J = null; loi = ''; dvLoi = null; IP = null; layCu(); } ve(); tai(); } };
}
window.GamCC = { layIP: layIP, ben: ben, layVT: layVT, laAn: laAn, CACH_AN: CACH_AN, mayId: mayId, maMoi: maMoi, nhip: nhip, canhNhac: canhNhac, Man: Man };
})();
