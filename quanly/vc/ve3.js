/* Vẽ voucher Gặm (mẫu tem anh Đạt gửi 08/12) lên canvas 1536×1024.
   Nền nen2.jpg giữ nguyên mọi chữ có sẵn; chỉ vẽ: mức giảm (10% / 100.000đ), 4 chữ mã, ngày hạn dùng, dòng ghi chú (nếu có).
   Phông tải thẳng bằng FontFace (không phụ thuộc CSS) để iPhone vẽ đúng.
   Dùng: vcNapPhong('vc/').then(() => veVoucherGam(cv, nen, { loai:'pt'|'tien', gt:10|300000, ma:'KMXA', han:'08/01/2027', ghiChu:'' })) */
(function(){
  var PH = [
    ['GamSo', 'f/shrikhand-latin-400-normal.woff2', '400', 'normal', 'U+0000-00FF'],
    ['GamSo', 'f/shrikhand-latin-ext-400-normal.woff2', '400', 'normal', 'U+0100-024F,U+1E00-1EFF'],
    ['GamMa', 'f/roboto-slab-latin-800-normal.woff2', '800', 'normal', 'U+0000-00FF'],
    ['GamHan', 'f/be-vietnam-pro-latin-700-italic.woff2', '700', 'italic', 'U+0000-00FF'],
    ['GamGhi', 'f/be-vietnam-pro-latin-600-normal.woff2', '600', 'normal', 'U+0000-00FF'],
    ['GamGhi', 'f/be-vietnam-pro-latin-ext-600-normal.woff2', '600', 'normal', 'U+0100-024F,U+1E00-1E9F,U+1EF2-1EFF'],
    ['GamGhi', 'f/be-vietnam-pro-vietnamese-600-normal.woff2', '600', 'normal', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB']
  ], napRoi = null;
  window.vcNapPhong = function(goc){
    if (napRoi) return napRoi;
    napRoi = Promise.all(PH.map(function(p){
      var f = new FontFace(p[0], 'url(' + goc + p[1] + ')', { weight: p[2], style: p[3], unicodeRange: p[4] });
      return f.load().then(function(x){ document.fonts.add(x); });
    }));
    napRoi.catch(function(){ napRoi = null; });
    return napRoi;
  };
  function rnd(seed){ var s = seed >>> 0 || 1; return function(){ s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  // lớp chữ riêng rồi phủ hạt giấy cho giống in trên giấy cũ
  function lop(ctx, W, H, ve, seed, dam){
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    ve(x);
    var R = rnd(seed), d = dam || 1, i;
    x.globalCompositeOperation = 'destination-out';
    for (i = 0; i < 1800 * d; i++) { x.globalAlpha = .10 + R() * .22; x.beginPath(); x.arc(R() * W, R() * H, .35 + R() * .7, 0, 6.3); x.fill(); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-atop';
    for (i = 0; i < 4200 * d; i++) { var a = R(); x.fillStyle = a < .5 ? 'rgba(255,240,200,' + (.08 + R() * .14).toFixed(2) + ')' : 'rgba(60,35,5,' + (.05 + R() * .08).toFixed(2) + ')'; var s = .6 + R() * 1.5; x.fillRect(R() * W, R() * H, s, s); }
    ctx.drawImage(c, 0, 0);
  }
  function tien(n){ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  window.veVoucherGam = function(cv, nen, o){
    var W = 1536, H = 1024; cv.width = W; cv.height = H; var ctx = cv.getContext('2d');
    ctx.drawImage(nen, 0, 0, W, H);
    var pt = o.loai === 'pt', ma = String(o.ma || '').toUpperCase().slice(0, 12);
    // 1) mức giảm: chữ vàng mập, khối xanh rêu đổ xuống trái như mẫu
    lop(ctx, W, H, function(x){
      var so = pt ? String(o.gt) : tien(o.gt), duoi = pt ? '%' : 'đ';
      var co = pt ? 200 : 168, maxW = pt ? 420 : 405;
      var doRong = function(c){ x.font = c + 'px GamSo'; var a = x.measureText(so).width; x.font = Math.round(c * (pt ? 1 : .62)) + 'px GamSo'; return a + x.measureText(duoi).width + (pt ? 0 : c * .04); };
      while (doRong(co) > maxW && co > 60) co -= 2;
      var c2 = Math.round(co * (pt ? 1 : .62)), tong = doRong(co);
      x.save(); x.translate(pt ? 398 : 410, pt ? 418 : 424); x.rotate(-3 * Math.PI / 180); x.scale(1, pt ? 1.2 : 1.5); x.textBaseline = 'alphabetic';
      var ve2 = function(dx, dy){
        x.font = co + 'px GamSo'; x.textAlign = 'left'; var bd = -tong / 2;
        x.fillText(so, bd + dx, (pt ? co * .36 : co * .36) + dy);
        var w1 = x.measureText(so).width; x.font = c2 + 'px GamSo';
        x.fillText(duoi, bd + w1 + (pt ? 0 : co * .04) + dx, (pt ? co * .36 : co * .36 - co * .02) + dy);
      };
      var sau = Math.max(8, Math.round(co * .075));
      x.fillStyle = '#2D3B15'; for (var k = sau; k >= 1; k--) ve2(-k * .55, k);
      x.fillStyle = '#FBCA0E'; ve2(0, 0);
      // ánh sáng nhẹ phía trên nét chữ
      x.globalCompositeOperation = 'source-atop'; var gr = x.createLinearGradient(0, -co * .6, 0, co * .4);
      gr.addColorStop(0, 'rgba(255,236,150,.55)'); gr.addColorStop(.45, 'rgba(255,220,60,0)'); gr.addColorStop(1, 'rgba(200,120,0,.18)');
      x.fillStyle = gr; x.fillRect(-tong, -co, tong * 2, co * 2);
      x.restore();
    }, 31, 1.2);
    // 2) mã trong 4 ô
    lop(ctx, W, H, function(x){
      x.fillStyle = '#8E1B12'; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (ma.length <= 4) { x.font = '800 66px GamMa'; [190, 305, 420, 535].forEach(function(cx, i){ if (ma[i]) x.fillText(ma[i], cx, 628); }); }
      else { var s = 60; x.font = '800 ' + s + 'px GamMa'; while (x.measureText(ma).width > 440 && s > 24) { s -= 2; x.font = '800 ' + s + 'px GamMa'; } x.fillText(ma, 362, 628); }
    }, 41, .8);
    // 3) ngày hạn dùng, nối sau chữ "Hạn dùng:" có sẵn
    lop(ctx, W, H, function(x){ x.fillStyle = '#90200F'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.font = 'italic 700 30px GamHan'; x.fillText(o.han, 350, 730); }, 51, .6);
    // 4) dòng ghi chú (không bắt buộc) – phía trên dải "TẶNG VOUCHER GIẢM"
    if (o.ghiChu) lop(ctx, W, H, function(x){
      x.fillStyle = '#F6E3B4'; x.textAlign = 'center'; x.textBaseline = 'middle'; var s = 26; x.font = '600 ' + s + 'px GamGhi';
      while (x.measureText(o.ghiChu).width > 440 && s > 16) { s -= 1; x.font = '600 ' + s + 'px GamGhi'; }
      x.fillText(o.ghiChu, 372, 196);
    }, 61, .5);
  };
})();
