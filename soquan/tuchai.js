/* TỦ NƯỚC CHAI (30/12/2026) – sâm, trà tắc, sả chanh, thốt nốt nấu tại quán, chai 1,5 lít. Dùng chung Sổ Quán và Điều hành.
   Nấu xong nhập vô tủ bếp, sáng lấy lên tủ phục vụ rã đông, cuối ngày đếm lại. Đã dùng × 6 ly so với Sapo, chỉ để tham khảo. Số tính ở backend (chXem_ trong KhoMoi.gs). */
(function(){
'use strict';
var css = '.tc{--x:#445803;--v:#F6C33B;--vn:#FBE6AE;--t:#FFF8E8;--s:var(--so,var(--H,"Baloo 2",sans-serif));--b:"Be Vietnam Pro",system-ui,sans-serif;color:var(--x);font:500 15px/1.4 var(--b);text-align:left;max-width:560px}.tc.tc.tc *{box-sizing:border-box}.tc.tc.tc button,.tc.tc.tc input{margin:0;color:inherit;-webkit-tap-highlight-color:transparent}.tc.tc.tc button{cursor:pointer;touch-action:manipulation}'+
'.tc.tc.tc .tc-tab{display:flex;gap:10px;margin:0 0 12px;padding:0;background:none;border:0}.tc.tc.tc .tc-tab button{flex:1;height:46px;border:0;border-radius:99px;background:var(--t);box-shadow:inset 0 0 0 2px var(--x);font:400 18px/1 var(--s);text-transform:uppercase}.tc.tc.tc .tc-tab .on{background:var(--v);box-shadow:0 3px 0 #D09A12}'+
'.tc.tc.tc .tc-luoi{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tc.tc.tc .tc-o{background:var(--t);border-radius:18px;overflow:hidden;box-shadow:0 2px 0 #E6D9B8,0 8px 18px rgba(68,60,3,.1)}.tc.tc.tc .tc-o h3{margin:0;background:var(--x);color:var(--t);text-align:center;font:400 19px/1.35 var(--s);padding:5px 8px 7px;text-transform:uppercase}.tc.tc.tc .tc-o>div{padding:6px 12px 9px}.tc.tc.tc .tc-o .tc-lon{font:400 34px/1.2 var(--s)}.tc.tc.tc .tc-o .tc-lon small{font:600 15px var(--b);margin-left:5px}.tc.tc.tc .tc-vach{display:flex;gap:2.5px;height:13px;margin:3px 0 6px}.tc.tc.tc .tc-vach i{flex:1;border-radius:2px;background:var(--x)}.tc.tc.tc .tc-vach .p{background:var(--v)}.tc.tc.tc .tc-vach .k{background:#E8D9B4}.tc.tc.tc .tc-h2{display:flex;justify-content:space-between;font-size:13px;line-height:1.3}.tc.tc.tc .tc-h2 span+span{text-align:right}.tc.tc.tc .tc-h2 strong{display:block;font:400 19px/1.3 var(--s)}'+
'.tc.tc.tc .tc-ds{background:var(--t);border-radius:18px;overflow:hidden;box-shadow:0 2px 0 #E6D9B8,0 8px 18px rgba(68,60,3,.1);margin:0 0 12px}.tc.tc.tc .tc-d{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:64px;padding:8px 13px}.tc.tc.tc .tc-d+.tc-d{border-top:2px dashed #E8D9B4}.tc.tc.tc .tc-d b{display:block;font:700 16.5px/1.3 var(--b)}.tc.tc.tc .tc-d small{display:block;font:500 14px/1.35 var(--b);color:#7A6526}.tc.tc.tc .tc-d small.do{color:#B11002;font-weight:600}.tc.tc.tc .tc-bt{flex:none;display:grid;grid-template-columns:46px 58px 46px;align-items:center;height:48px;border:2px solid var(--x);border-radius:99px;overflow:hidden;background:var(--t)}.tc.tc.tc .tc-bt button{height:100%;border:0;background:none;padding:0;font:600 26px/1 var(--b)}.tc.tc.tc .tc-bt button:active{background:#EDEFD2}.tc.tc.tc .tc-bt input{width:100%;height:100%;border:0;background:none;padding:0;text-align:center;font:400 24px/1 var(--s);outline:0;border-radius:0}.tc.tc.tc .tc-bt input::placeholder{color:#D2C08A;opacity:1}.tc.tc.tc .tc-bt:focus-within{box-shadow:0 0 0 3px var(--v)}'+
'.tc.tc.tc h4{margin:4px 2px 7px;font:700 17px/1.3 var(--b)}.tc.tc.tc .tc-gc{margin:0 4px 12px;font-size:14px;color:#7A6526}.tc.tc.tc .tc-bao{background:var(--vn);border-radius:16px;padding:11px 14px;margin:0 0 12px;font-size:15px}.tc.tc.tc .tc-bao.do{color:#B11002;font-weight:600}'+
'.tc.tc.tc .tc-ng{display:flex;justify-content:space-between;align-items:center;margin:0 0 10px;font:700 17px var(--b)}.tc.tc.tc .tc-ng button{width:48px;height:44px;border:2px solid var(--x);border-radius:14px;background:var(--t);font:600 22px/1 var(--b);padding:0}.tc.tc.tc .tc-ng button:disabled{opacity:.25}.tc.tc.tc .tc-hai{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px}.tc.tc.tc .tc-hai>div{background:#EDEFD2;border-radius:18px;padding:9px 13px;font:600 14px/1.3 var(--b)}.tc.tc.tc .tc-hai>div+div{background:var(--vn)}.tc.tc.tc .tc-hai b{display:block;font:400 32px/1.25 var(--s)}.tc.tc.tc .tc-hai small{font:600 15px var(--b)}'+
'.tc.tc.tc table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0}.tc.tc.tc th{font:700 13px/1.2 var(--b);padding:8px 2px;text-align:center!important;color:var(--x);background:none;border:0;text-transform:none;letter-spacing:0;white-space:normal;vertical-align:bottom}.tc.tc.tc td{height:39px;text-align:center!important;font:400 20px/1.2 var(--s);padding:2px;border:0;border-top:2px dashed #E8D9B4;color:var(--x);background:none;vertical-align:middle}.tc.tc.tc td:first-child{text-align:left!important;padding-left:13px;font:600 14px/1.2 var(--b)}.tc.tc.tc .bd td{height:30px;background:var(--x);color:#F8E8C4;font:700 14px/1.2 var(--b)!important;border:0}.tc.tc.tc .bd+tr td{border-top:0}.tc.tc.tc .kb td{background:#EDEFD2}.tc.tc.tc .kp td{background:var(--vn)}.tc.tc.tc .t2 td{border-top:2px solid var(--x);font-size:23px}.tc.tc.tc .t2 td:first-child{font-weight:800;font-size:15px}.tc.tc.tc .lc td{background:var(--vn);color:#B11002}.tc.tc.tc .lc td:first-child{color:#2C2418}'+
'.tc.tc.tc .tc-ls{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 13px}.tc.tc.tc .tc-ls+.tc-ls{border-top:2px dashed #E8D9B4}.tc.tc.tc .tc-ls b{display:block;font:600 15px/1.35 var(--b)}.tc.tc.tc .tc-ls small{font-size:13px;color:#7A6526}.tc.tc.tc .tc-ls.bo b{text-decoration:line-through;opacity:.55}.tc.tc.tc .tc-ls button{flex:none;min-height:44px;border:0;border-radius:99px;background:none;box-shadow:inset 0 0 0 1.5px var(--x);padding:0 13px;font:600 14px var(--b)}.tc.tc.tc .tc-ls button.chac{background:#B11002;color:#fff;box-shadow:none}.tc.tc.tc .tc-link{display:block;margin:4px auto 12px;min-height:44px;border:0;background:none;padding:0 16px;font:700 15px var(--b);text-decoration:underline;text-underline-offset:3px}.kn.gm:has(.g-luu.tc-nut:not(.mot)){padding-bottom:calc(158px + env(safe-area-inset-bottom))}'+
'.tc.tc.tc .tc-duoi{margin:14px 0 0}.tc-nut{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tc-nut .g-nut.o{grid-column:1/3}.tc-nut.mot{grid-template-columns:1fr}.tc.tc.tc .g-nut{min-height:52px;border:0;border-radius:99px;background:var(--x);color:var(--t);font:400 20px/1.2 var(--s);text-transform:uppercase;padding:8px 14px}.tc.tc.tc .g-nut.r{background:var(--v);color:var(--x)}.tc.tc.tc .g-nut.o{background:var(--t);color:var(--x);box-shadow:inset 0 0 0 2px var(--x)}.tc.tc.tc .g-nut:disabled{background:#EBDDB9;color:#7A6526}.tc.tc.tc .tc-lui{border:0;background:none;padding:10px 0;font:700 16px var(--b)}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
function so(v){ return v == null ? '–' : String(Math.round(v*10)/10).replace('.', ',').replace('-', '−'); }
function dm(d){ return d.slice(8)+'/'+d.slice(5, 7); }
function lui1(d, n){ return new Date(Date.parse(d)+n*864e5).toISOString().slice(0, 10); }
function ma(){ return 'CH'+Date.now().toString(36)+Math.random().toString(36).slice(2, 7); }
function hoa(t){ return String(t || '').replace(/(^|\s)(\S)/g, function(m, a, b){ return a+b.toUpperCase(); }); }

// o = { api, toast, chu, ve: vẽ lại màn (Sổ Quán), xong: có số mới }
function tao(o){
  var P = o.chu ? 'chu_chai' : 'nv_chai', J = null, loi = '', man = '', tab = 'tu', ngay = '', go = {}, id = '', gui = false, chac = '', luot = 0, el = null;
  function L(f){ return J.loai.map(f); }
  function tong(a){ return L(function(l){ return a[l.id]; }).reduce(function(x, y){ return x+y; }, 0); }
  function doc(k){ var s = String(go[k] == null ? '' : go[k]).trim().replace(',', '.'); if (s === '') return null; var v = Number(s); return v >= 0 && v <= 200 ? Math.round(v*10)/10 : NaN; }
  function lai(){ if (o.ve) o.ve(); else veChu(); }
  function nhan(j){ J = j; loi = ''; if (o.xong) o.xong(); }
  function tai(cb){ var n = ++luot; o.api(P, { ngay:ngay }).then(function(j){ if (n !== luot) return; nhan(j); if (cb) cb(); }).catch(function(e){ if (n !== luot) return; var m = e && e.message || 'mất mạng'; if (!J) loi = m; else if (man === '' && cb && cb.bao) o.toast('Chưa cập nhật được tủ nước chai: '+m, 5000); if (cb) cb(); }); }
  function vao(m){ man = m; go = {}; id = ma(); gui = false; chac = ''; lai(); window.scrollTo(0, 0); }

  var M = {
    lay: { t:'Lấy lên rã đông', p:'Đem từ tủ bếp lên tủ phục vụ', api:'_lay', c:' r', g:'Bấm xong, tủ bếp tự trừ và tủ phục vụ tự cộng.', nho:function(l, v){ return v > J.bep[l] ? '!Tủ bếp chỉ còn '+so(J.bep[l])+' chai' : 'Tủ bếp còn '+so(J.bep[l])+' chai'; } },
    nhap:{ t:'Nhập nước mới nấu', p:'Hôm nay nấu mấy chai?', api:'_nhap', c:'', g:'Loại nào hôm nay không nấu thì để trống.', nho:function(l){ return 'Tủ bếp còn '+so(J.bep[l])+' chai'; } },
    dem: { t:'Đếm cuối ngày', p:'Tủ phục vụ còn mấy chai?', api:'_dem', c:'', du:1, g:'Hết thì bấm dấu trừ cho ra số 0. Chai mở dở gõ 0,5 cũng được.', nho:function(l, v){ return v > J.pv[l] ? '!App ghi có '+so(J.pv[l])+'. Quên bấm Lấy lên?' : 'Trước khi đếm có '+so(J.pv[l])+' chai'; } },
    bep: { t:'Đếm lại tủ bếp', p:'Tủ bếp còn mấy chai?', api:'_bep', c:'', du:1, g:'Chỉ dùng khi số trong app khác số chai thật.', nho:function(l){ return 'App ghi '+so(J.bep[l])+' chai'; } }
  };
  function hang(k, t, nho){ var v = doc(k), s = v !== v ? '!Số chưa đúng' : nho ? nho(v) : ''; return '<div class="tc-d"><span><b>'+esc(t)+'</b><small data-nho="'+k+'"'+(s.charAt(0) === '!' ? ' class="do"' : '')+'>'+esc(s.replace(/^!/, ''))+'</small></span><span class="tc-bt"><button type="button" data-c="'+k+'" data-d="-1" aria-label="Bớt '+esc(t)+'">−</button><input data-i="'+k+'" inputmode="decimal" autocomplete="off" placeholder="'+(nho && M[man] && !M[man].du ? '0' : '?')+'" aria-label="Số chai '+esc(t)+'" value="'+esc(go[k] == null ? '' : go[k])+'"><button type="button" data-c="'+k+'" data-d="1" aria-label="Thêm '+esc(t)+'">+</button></span></div>'; }
  function keys(){ return man === 'dau' ? L(function(l){ return 'b.'+l.id; }).concat(L(function(l){ return 'p.'+l.id; })) : L(function(l){ return l.id; }); }
  function nutChu(){   // [chữ trên nút, bấm được không]
    if (gui) return ['Đang lưu…', 0]; var v = keys().map(doc), n = 0, hong = v.some(function(x){ return x !== x; }), thieu = v.some(function(x){ return x === null; }); v.forEach(function(x){ n += x || 0; });
    if (hong) return ['Coi lại số', 0]; if (man === 'dau' || M[man].du) return thieu ? ['Điền đủ các loại', 0] : [man === 'dem' ? 'Lưu số đếm' : 'Lưu', 1];
    if (v.some(function(x){ return x && x % 1; })) return ['Số chai phải tròn', 0]; if (!n) return ['Điền số chai', 0];
    if (man === 'lay' && L(function(l){ return doc(l.id) > J.bep[l.id]; }).some(Boolean)) return ['Tủ bếp không đủ', 0]; return [(man === 'lay' ? 'Lấy lên ' : 'Nhập ')+so(n)+' chai', 1];
  }
  function nutLuu(){ var a = nutChu(); return '<button class="g-nut'+(M[man] ? M[man].c : '')+'" data-luu="1"'+(a[1] ? '' : ' disabled')+'>'+a[0]+'</button>'; }

  function veTu(){ return '<div class="tc-luoi">'+L(function(l){ var b = J.bep[l.id], p = J.pv[l.id], t = b+p, k = t ? Math.round(16*b/t) : 0, h = ''; for (var i = 0; i < 16; i++) h += '<i class="'+(!t ? 'k' : i < k ? '' : 'p')+'"></i>';
    return '<div class="tc-o"><h3>'+esc(l.ten)+'</h3><div><span class="tc-lon">'+so(t)+'<small>chai</small></span><div class="tc-vach">'+h+'</div><div class="tc-h2"><span>Tủ bếp<strong>'+so(b)+'</strong></span><span>Phục vụ<strong>'+so(p)+'</strong></span></div></div></div>'; }).join('')+'</div>'+
    (J.vai === 'ql' ? '<button class="tc-link" data-m="bep" style="margin-top:14px">Số tủ bếp bị sai? Đếm lại tủ bếp</button>' : ''); }
  function veBc(){
    var b = J.bc, nay = !ngay || ngay === J.homNay, d = nay ? J.homNay : ngay, dau = '<div class="tc-ng"><button data-ng="-1" aria-label="Ngày trước"'+(d <= J.dau ? ' disabled' : '')+'>‹</button><span>'+(nay ? 'Hôm nay, ' : d === lui1(J.homNay, -1) ? 'Hôm qua, ' : 'Ngày ')+dm(d)+'</span><button data-ng="1" aria-label="Ngày sau"'+(nay ? ' disabled' : '')+'>›</button></div>';
    if (!b || b.d !== d) return dau+'<div class="tc-bao">Đang tải…</div>';
    var r = function(t, a, c, dau1){ return '<tr class="'+(c || '')+'"><td>'+t+'</td>'+L(function(l){ return '<td>'+(a && dau1 && a[l.id] > 0 ? '+' : '')+so(a ? a[l.id] : null)+'</td>'; }).join('')+'<td>'+(a && dau1 && tong(a) > 0 ? '+' : '')+so(a ? tong(a) : null)+'</td></tr>'; },
      bd = function(t){ return '<tr class="bd"><td colspan="6">'+t+'</td></tr>'; }, gop = function(f){ var a = {}; L(function(l){ a[l.id] = f(l.id); }); return a; },
      ly = b.dem && b.dung ? gop(function(l){ return b.dung[l]*J.ly; }) : null, lech = ly && b.ban && !b.nua ? gop(function(l){ return ly[l]-b.ban[l]; }) : null, am = lech && L(function(l){ return lech[l.id] < 0; }).some(Boolean), nhieu = b.dem && b.tu < d, coSua = L(function(l){ return b.sua[l.id]; }).some(Boolean),
      nhac = [];
    if (!b.dem) nhac.push(L(function(l){ return b.pv[l.id]; }).some(Boolean) || tong(b.lay) ? 'Chưa đếm cuối ngày, nên chưa tính ra được đã dùng bao nhiêu.' : 'Ngày này không có chai nào ở tủ phục vụ.');
    if (nhieu) nhac.push('Đã dùng và Sapo bán gồm luôn từ ngày '+dm(b.tu)+', vì mấy ngày đó chưa đếm.');
    if (b.nua) nhac.push('Bắt đầu dùng giữa ngày nên chưa so với Sapo.');
    if (!b.ban) nhac.push(nay ? 'Chưa có số Sapo. Khoảng 21:45 Sơn gửi báo cáo là tự hiện.' : 'Ngày này chưa có số Sapo.');
    return dau+'<div class="tc-hai"><div>Tủ bếp '+(nay ? 'đang còn' : 'cuối ngày')+'<b>'+so(tong(b.bep))+' <small>chai</small></b></div><div>Tủ phục vụ '+(nay ? 'đang còn' : 'cuối ngày')+'<b>'+so(tong(b.pv))+' <small>chai</small></b></div></div>'+
      '<div class="tc-ds"><table><colgroup><col style="width:29%"><col><col><col><col><col></colgroup><tbody><tr><th></th>'+L(function(l){ return '<th>'+esc(l.ten)+'</th>'; }).join('')+'<th>Tổng</th></tr>'+
      bd('Đầu ngày')+r('Tủ bếp', b.dbep)+r('Tủ phục vụ', b.dpv)+bd('Trong ngày')+r('Lấy ra xả', b.lay)+r('Nhập vô', b.nhap, '', 1)+(coSua ? r('Đếm lại tủ bếp', b.sua, '', 1) : '')+
      bd('Cuối ca còn lại'+(b.dem ? '' : ' (chưa đếm)'))+r('Tủ bếp', b.bep, 'kb')+r('Tủ phục vụ', b.pv, 'kp')+r('Tổng 2 tủ', gop(function(l){ return b.bep[l]+b.pv[l]; }), 't2')+
      bd('Tính ra bán, 1 chai '+J.ly+' ly')+r('Đã dùng (chai)', b.dem ? b.dung : null)+r('Quy ra ly', ly)+r('Sapo bán (ly)', b.ban)+r('Chênh lệch (ly)', lech, 'lc')+'</tbody></table></div>'+
      (nhac.length ? '<div class="tc-bao">'+nhac.join('<br>')+'</div>' : '')+(am ? '<div class="tc-bao do">Số âm là Sapo bán nhiều hơn số chai đã dùng. Coi lại lần đếm hoặc lần bấm Lấy lên.</div>' : '')+(lech ? '<p class="tc-gc">Chênh lệch là nhân viên uống, tặng khách. Số để tham khảo.</p>' : '')+
      (b.so.length ? '<h4>Đã bấm trong ngày</h4><div class="tc-ds">'+b.so.map(function(x){ var V = { nhap:'Nhập', lay:'Lấy lên', dem:'Đếm tủ phục vụ', bep:'Đếm tủ bếp', dau:'Đếm tủ phục vụ' }, du = x.k !== 'nhap' && x.k !== 'lay', s = L(function(l){ return du || x.so[l.id] ? so(x.so[l.id])+' '+l.ten.toLowerCase() : ''; }).filter(Boolean).join(', ');
        return '<div class="tc-ls'+(x.bo ? ' bo' : '')+'"><span><b>'+V[x.k]+': '+esc(s)+'</b><small>'+esc(x.g)+', '+esc(hoa(x.ai))+(x.bo ? '. '+esc(hoa(x.bo.split(' · ')[1]))+' đã bỏ' : '')+'</small></span>'+(x.sua ? '<button data-bo="'+esc(x.id)+'" class="'+(chac === x.id ? 'chac' : '')+'">'+(chac === x.id ? 'Chắc bỏ?' : 'Bấm sai, bỏ')+'</button>' : '')+'</div>'; }).join('')+'</div>' : '');
  }
  function noi(){   // {t, p, b: thân, d: nút dưới}
    var T = 'Tủ nước chai', w = function(h){ return '<div class="tc">'+h+'</div>'; };
    if (!J) return { t:T, p:'Chai 1,5 lít nấu tại quán', b:w('<div class="tc-bao'+(loi ? ' do' : '')+'">'+(loi ? 'Chưa tải được: '+esc(loi) : 'Đang tải…')+'</div>'), d:'' };
    if (!J.co) { if (man !== 'dau') { man = 'dau'; go = {}; id = ma(); } return { t:T, p:'Lần đầu dùng, đếm chai đang có', b:w('<h4>Tủ bếp, ngăn đông</h4><div class="tc-ds">'+L(function(l){ return hang('b.'+l.id, l.ten); }).join('')+'</div><h4>Tủ phục vụ</h4><div class="tc-ds">'+L(function(l){ return hang('p.'+l.id, l.ten); }).join('')+'</div><p class="tc-gc">Chỉ làm một lần. Loại nào hết thì bấm dấu trừ cho ra số 0.</p>'), d:nutLuu(), mot:1 }; }
    if (man === 'dau') man = '';
    if (M[man]) { var m = M[man], qua = man === 'dem' && J.demNgay !== J.homNay; return { t:m.t, p:m.p, b:w((qua ? '<div class="tc-bao">Đang đếm cho <b>hôm qua, '+dm(J.demNgay)+'</b>. Đếm xong rồi hãy bấm Lấy lên cho hôm nay.</div>' : '')+'<div class="tc-ds">'+L(function(l){ return hang(l.id, l.ten, function(v){ return m.nho(l.id, v); }); }).join('')+'</div><p class="tc-gc">'+m.g+'</p>'), d:nutLuu(), mot:1 }; }
    return { t:tab === 'bc' ? 'Báo cáo cuối ngày' : T, p:tab === 'bc' ? T : 'Chai 1,5 lít nấu tại quán', b:w('<div class="tc-tab"><button data-tab="tu" class="'+(tab === 'tu' ? 'on' : '')+'">Trong tủ</button><button data-tab="bc" class="'+(tab === 'bc' ? 'on' : '')+'">Báo cáo</button></div>'+(tab === 'bc' ? veBc() : veTu())),
      d:tab === 'bc' ? '' : '<button class="g-nut r" data-m="lay">Lấy lên</button><button class="g-nut" data-m="nhap">Nhập</button><button class="g-nut o" data-m="dem">Đếm cuối ngày</button>' };
  }
  function capNut(r){ var b = r.querySelector('[data-luu]'), a = nutChu(); if (b) { b.disabled = !a[1]; b.textContent = a[0]; } }
  function gan(r){
    var on = function(s, f){ [].forEach.call(r.querySelectorAll(s), function(b){ b.onclick = function(){ f(b); }; }); }, at = function(b, k){ return b.getAttribute('data-'+k); };
    var cap = function(k){ var s = r.querySelector('[data-nho="'+k+'"]'), v = doc(k), t = v !== v ? '!Số chưa đúng' : M[man] ? M[man].nho(k, v) : ''; if (s) { s.textContent = t.replace(/^!/, ''); s.className = t.charAt(0) === '!' ? 'do' : ''; } capNut(r); };
    on('.tc [data-tab]', function(b){ tab = at(b, 'tab'); ngay = ''; chac = ''; lai(); tai(lai); });
    on('[data-m]', function(b){ vao(at(b, 'm')); });
    on('.tc [data-ng]', function(b){ var n = lui1(ngay || J.homNay, +at(b, 'ng')); ngay = n >= J.homNay ? '' : n; chac = ''; lai(); tai(lai); });
    on('.tc [data-c]', function(b){ if (gui) return; var k = at(b, 'c'), v = doc(k) || 0; go[k] = String(Math.max(0, Math.min(200, v+(+at(b, 'd'))))).replace('.', ','); r.querySelector('[data-i="'+k+'"]').value = go[k]; cap(k); });
    [].forEach.call(r.querySelectorAll('.tc [data-i]'), function(i){ i.oninput = function(){ go[at(i, 'i')] = i.value; cap(at(i, 'i')); }; });
    on('.tc [data-bo]', function(b){ var x = at(b, 'bo'); if (gui) return; if (chac !== x) { chac = x; return lai(); } gui = true; b.disabled = true; b.textContent = 'Đang bỏ…'; o.api(P+'_bo', { id:x, ngay:ngay }).then(function(j){ luot++; gui = false; chac = ''; nhan(j); lai(); o.toast('✓ Đã bỏ lần bấm đó', 3000); }).catch(function(e){ gui = false; chac = ''; lai(); o.toast('Chưa bỏ được: '+(e && e.message || ''), 6000); }); });
    on('[data-luu]', function(){ if (gui || !nutChu()[1]) return; var a = {}, b = {}, m = man, body = { id:id }; L(function(l){ if (m === 'dau') { a[l.id] = doc('b.'+l.id); b[l.id] = doc('p.'+l.id); } else a[l.id] = doc(l.id) == null ? '' : doc(l.id); });
      if (m === 'dau') { body.bep = a; body.pv = b; } else body.so = a; gui = true; capNut(r); [].forEach.call(r.querySelectorAll('.tc [data-i]'), function(i){ i.disabled = true; }); var chu = nutXong(m);
      o.api(P+(m === 'dau' ? '_dau' : M[m].api), body).then(function(j){ luot++; gui = false; nhan(j); ngay = ''; if (man === m) { man = ''; go = {}; if (m === 'dem') tab = 'bc'; lai(); window.scrollTo(0, 0); } o.toast('✓ '+chu, 3500); }).catch(function(e){ gui = false; if (man === m) lai(); o.toast('Chưa lưu được: '+(e && e.message || '')+'. Bấm lưu lại nhé.', 6000); }); });   // bấm lại vẫn gửi đúng mã cũ nên không ghi hai lần
  }
  function nutXong(m){ var n = 0; keys().forEach(function(k){ n += doc(k) || 0; }); return m === 'lay' ? 'Đã lấy lên '+so(n)+' chai' : m === 'nhap' ? 'Đã nhập '+so(n)+' chai' : 'Đã lưu số đếm'; }
  function luiMan(){ if (gui) return true; if (M[man]) { man = ''; go = {}; lai(); window.scrollTo(0, 0); return true; } return false; }
  // Điều hành: tự vẽ trọn trong khung của mình
  function veChu(){ if (!el || !el.isConnected) return; var x = noi(); el.className = 'tc'; el.innerHTML = (M[man] ? '<button class="tc-lui" data-lui="1">‹ Quay lại</button>' : '')+(M[man] || !J || !J.co ? '<h4>'+esc(x.t)+': '+esc(x.p)+'</h4>' : '')+x.b+(x.d ? '<div class="tc-duoi tc-nut'+(x.mot ? ' mot' : '')+'">'+x.d+'</div>' : ''); gan(el); var l = el.querySelector('[data-lui]'); if (l) l.onclick = luiMan; }
  function moChu(e, t){ el = e; man = ''; go = {}; ngay = ''; gui = false; tab = t || 'bc'; veChu(); tai(veChu); }

  return { mo:moChu, noi:noi, gan:gan, lui:luiMan, tai:tai,
    vao:function(){ man = ''; go = {}; ngay = ''; tab = 'tu'; chac = ''; gui = false; },
    tom:function(){ return !J ? { loi:loi } : { co:J.co, ds:L(function(l){ return [l.ten, so(J.bep[l.id]+J.pv[l.id])]; }), bep:so(tong(J.bep)), pv:so(tong(J.pv)) }; },
    xoaNho:function(){ luot++; J = null; loi = ''; man = ''; go = {}; ngay = ''; gui = false; } };
}
window.TuChai = { tao:tao };
})();
