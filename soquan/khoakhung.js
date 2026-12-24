/* KHÓA KHUNG (24/12/2026): màn nào gọi GamKhoaKhung(phần tử) thì chỉ kéo lên xuống, không trượt ngang, không phóng to.
   Rời màn đó thì tự mở khóa, các màn khác (xem hóa đơn…) vẫn phóng to được. */
(function(){
'use strict';
var KHOA = ', maximum-scale=1', st = document.createElement('style');
st.textContent = '.v.khoakhung{min-height:100vh}.khoakhung{overflow-x:hidden;overflow-x:clip;overscroll-behavior-x:none}.khoakhung,.khoakhung *{touch-action:pan-y!important}.khoakhung .kscr{overflow-x:hidden}.khoakhung .cu,.khoakhung .cu *{touch-action:pan-x pan-y!important}.khoakhung .cu{overscroll-behavior-x:none}.khoakhung input{font-size:16px!important}';
document.head.appendChild(st);
function cua(){ var w = window, a = []; try { for (;;) { a.push(w.document); if (w === w.parent) break; w = w.parent; } } catch(e){} return a; } // cả các khung ngoài cùng trang
var MINH = 'k' + Math.random(); // mỗi khung giữ khóa riêng: khung tải sẵn ở nền không gỡ khóa của màn đang mở
function dat(on){ cua().forEach(function(d){ var m = d.querySelector('meta[name=viewport]'); if (!m) return; var g = d._khoaKhung = d._khoaKhung || {}; if (on) g[MINH] = 1; else delete g[MINH];
  var goc = m.content.replace(KHOA, ''), moi = Object.keys(g).length ? goc + KHOA : goc; if (m.content !== moi) m.content = moi; }); }
window.GamKhoaKhung = function(el){ if (!el) return; el.classList.add('khoakhung');
  var xem = function(){ dat(innerWidth > 0 && el.getClientRects().length > 0); }; xem(); // khung đang ẩn thì không khóa
  if (el._kk) return; el._kk = 1;
  if (window.MutationObserver) new MutationObserver(xem).observe(el, { attributes: true, attributeFilter: ['class'] }); // đổi màn trong app
  if (window.IntersectionObserver) new IntersectionObserver(xem).observe(el); }; // khung ngoài đổi tab
window.addEventListener('pagehide', function(){ dat(false); });
})();
