/* Vẽ voucher Gặm (kiểu tem) lên canvas 1536×1024.
   o = { loai: 'pt' | 'tien', gt: 10 | 300000, ma: 'KMXA', han: '08/01/2027', ghiChu: '' }
   Cần sẵn: ảnh nền (nen) đã xóa chữ, phông Lobster, Anton, Roboto Slab 800, Dancing Script 700, Be Vietnam Pro 600, Baloo 2 700. */
(function(){
  function rnd(seed){ var s = seed >>> 0 || 1; return function(){ s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  // lớp chữ riêng → làm giống in trên giấy cũ: lỗ in lấm tấm + hạt giấy + mép hơi mềm
  function inGiay(ctx, W, H, ve, seed, dam){
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    ve(x);
    var R = rnd(seed), d = dam || 1;
    // lỗ in rất nhỏ, mờ (không để lộ mảng đỏ)
    x.globalCompositeOperation = 'destination-out';
    for (var i = 0; i < 2200 * d; i++) { var r = .35 + R() * .75; x.globalAlpha = .12 + R() * .25; x.beginPath(); x.arc(R() * W, R() * H, r, 0, 6.3); x.fill(); }
    // hạt giấy: chấm sáng màu giấy + chấm tối li ti, chỉ nằm trên nét chữ
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-atop';
    for (i = 0; i < 5200 * d; i++) { var a = R(); x.fillStyle = a < .55 ? 'rgba(250,236,205,' + (.10 + R() * .16).toFixed(2) + ')' : 'rgba(40,25,10,' + (.05 + R() * .08).toFixed(2) + ')'; var sz = .6 + R() * 1.6; x.fillRect(R() * W, R() * H, sz, sz); }
    for (i = 0; i < 160 * d; i++) { var qx = R() * W, qy = R() * H; x.strokeStyle = 'rgba(250,236,205,.14)'; x.lineWidth = .5 + R() * .6; x.beginPath(); x.moveTo(qx, qy); x.lineTo(qx + (R() - .5) * 12, qy + (R() - .5) * 5); x.stroke(); }
    ctx.save(); ctx.filter = 'blur(.3px)'; ctx.globalAlpha = .97; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function tien(n){ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function vuaRong(x, t, font, max, co){ var s = co; x.font = font.replace('#', s + 'px'); while (x.measureText(t).width > max && s > 20) { s -= 2; x.font = font.replace('#', s + 'px'); } return s; }
  window.veVoucherGam = function(cv, nen, logo, o){
    var W = 1536, H = 1024; cv.width = W; cv.height = H; var ctx = cv.getContext('2d');
    ctx.drawImage(nen, 0, 0, W, H);
    inGiay(ctx, W, H, function(x){ x.drawImage(logo, 672, 92, 250, 141); }, 7, .5);
    var pt = o.loai === 'pt', gt = pt ? o.gt + '%' : tien(o.gt) + 'đ', ma = String(o.ma || '').toUpperCase().slice(0, 12);
    // dòng ghi chú – thẳng hàng, cùng kiểu chữ dòng địa chỉ
    if (o.ghiChu) inGiay(ctx, W, H, function(x){ x.fillStyle = '#F7E5B2'; x.textAlign = 'center'; x.textBaseline = 'middle'; vuaRong(x, o.ghiChu, '600 #/1 "Be Vietnam Pro"', 470, 25); x.fillText(o.ghiChu, 388, 204); }, 11, .5);
    // chữ trên dải băng kem
    inGiay(ctx, W, H, function(x){ x.save(); x.translate(396, 271); x.rotate(-5 * Math.PI / 180); x.fillStyle = '#8E1B12'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '34px Anton'; if ('letterSpacing' in x) x.letterSpacing = '1px'; x.fillText(pt ? 'TẶNG VOUCHER GIẢM' : 'TẶNG VOUCHER', 0, 2); x.restore(); }, 21, .6);
    // số to màu vàng, bóng xanh đậm
    inGiay(ctx, W, H, function(x){ x.save(); x.translate(408, 404); x.rotate(-5 * Math.PI / 180); x.textAlign = 'center'; x.textBaseline = 'middle';
      var s = vuaRong(x, gt, '#/1 Lobster', 405, pt ? 215 : 150); x.font = s + 'px/1 Lobster';
      x.fillStyle = '#34431A'; for (var k = 12; k >= 1; k--) x.fillText(gt, k, k);
      x.lineJoin = 'round'; x.lineWidth = 4; x.strokeStyle = '#E3A01C'; x.strokeText(gt, 0, 0); x.fillStyle = '#F7C531'; x.fillText(gt, 0, 0);
      x.restore(); }, 31, 1.4);
    // mã 4 chữ trong 4 ô
    inGiay(ctx, W, H, function(x){ x.fillStyle = '#A3160B'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 64px "Roboto Slab"'; if (ma.length <= 4) [191, 308, 423, 538].forEach(function(cx, i){ if (ma[i]) x.fillText(ma[i], cx, 632); }); else { vuaRong(x, ma, '800 # "Roboto Slab"', 450, 60); x.fillText(ma, 364, 632); } }, 41, .9);
    // hạn dùng
    inGiay(ctx, W, H, function(x){ x.fillStyle = '#3A2A1A'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 27px "Baloo 2"'; x.fillText('Hạn dùng: tới ' + o.han, 396, 724); }, 51, .6);
    // bảng hiệu căn nhà: viết lại đúng dấu
    inGiay(ctx, W, H, function(x){ x.save(); x.translate(1048, 493); x.rotate(5.5 * Math.PI / 180); x.scale(.76, 1); x.fillStyle = '#F1E2BE'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 15px "Baloo 2"'; x.fillText('Nơi có hương vị ký ức', 0, 0); x.restore(); }, 71, .2);
    // dải xanh: chữ uốn theo dải, cách đều mép trên dưới
    inGiay(ctx, W, H, function(x){
      var t = 'Cảm ơn bạn đã chọn Gặm', y = function(px){ var u = (px - 1000) / 100; return -0.4965 * u * u * u + 1.5168 * u * u + 5.9221 * u + 824.177; };
      x.font = '700 44px "Dancing Script"'; x.fillStyle = '#FBF0C8'; x.textAlign = 'left'; x.textBaseline = 'middle';
      var w = x.measureText(t).width, cx = 1012, px = cx - w / 2, ch = Array.from(t);
      ch.forEach(function(c){ var cw = x.measureText(c).width, m = px + cw / 2, a = Math.atan2(y(m + 1) - y(m - 1), 2);
        x.save(); x.translate(m, y(m) + 2); x.rotate(a); x.fillText(c, -cw / 2, 0); x.restore(); px += cw; });
    }, 61, .5);
  };
})();
