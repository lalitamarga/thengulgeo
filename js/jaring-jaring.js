/* Animasi membuka jaring-jaring. p = 0 (bangun utuh) sampai 1 (jaring-jaring terbuka). */
var JaringJaring = (function () {
  var C = { kerucut: '#D4A017', tabung: '#8C2F5C' }, ST = 'stroke="#2B1810" stroke-width="2"';
  function lerp(a, b, p) { return a + (b - a) * p; }

  function gambarTabung(p) { // r = 7, t = 20 (skala 6): selimut berupa persegi panjang 2πr × t
    var k = 6, R = 7 * k, H = 20 * k, W = 2 * Math.PI * R, x0 = 150 - W / 2, e = p * p;
    var rect = '<rect x="' + (150 - W * p / 2) + '" y="100" width="' + W * p + '" height="' + H + '" fill="' + C.tabung + '" ' + ST + '/>';
    var ty = lerp(100 + H / 2, 100 - R, e), by = lerp(100 + H / 2, 100 + H + R, e);
    var s = rect + '<circle cx="150" cy="' + ty + '" r="' + R * Math.min(1, p * 2) + '" fill="#A04A74" ' + ST + '/>' +
      '<circle cx="150" cy="' + by + '" r="' + R * Math.min(1, p * 2) + '" fill="#A04A74" ' + ST + '/>';
    if (p > .95) s += '<text x="150" y="' + (100 + H / 2 + 5) + '" fill="#F5E6C8" font-size="14" font-weight="800" text-anchor="middle">Selimut (2πr × t)</text>' +
      '<text x="150" y="' + (100 - R + 5) + '" fill="#F5E6C8" font-size="13" font-weight="800" text-anchor="middle">Tutup</text>' +
      '<text x="150" y="' + (100 + H + R + 5) + '" fill="#F5E6C8" font-size="13" font-weight="800" text-anchor="middle">Alas</text>';
    return '<svg class="bangun jaring" viewBox="0 0 300 320">' + s + '</svg>';
  }

  function gambarKerucut(p) { // r = 3, s = 5 (skala 30): selimut berupa juring dengan sudut 360° × r/s = 216°
    var k = 30, R = 3 * k, S = 5 * k, a = p * 216 * Math.PI / 180, px = 150, py = 62;
    var a1 = Math.PI / 2 - a / 2, a2 = Math.PI / 2 + a / 2;
    var x1 = px + S * Math.cos(a1), y1 = py + S * Math.sin(a1), x2 = px + S * Math.cos(a2), y2 = py + S * Math.sin(a2);
    var sek = a < .02 ? '' : '<path d="M' + px + ' ' + py + 'L' + x1 + ' ' + y1 + 'A' + S + ' ' + S + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + x2 + ' ' + y2 + 'Z" fill="' + C.kerucut + '" ' + ST + '/>';
    var cy = lerp(py + S * .55, py + S + R, p * p);
    var s = sek + '<circle cx="150" cy="' + cy + '" r="' + R * Math.min(1, p * 2) + '" fill="#F0CB5E" ' + ST + '/>';
    if (p > .95) s += '<text x="150" y="' + (py + S * .6) + '" fill="#2B1810" font-size="13" font-weight="800" text-anchor="middle">Selimut (juring)</text>' +
      '<text x="150" y="' + (cy + 5) + '" fill="#2B1810" font-size="13" font-weight="800" text-anchor="middle">Alas</text>' +
      '<text x="' + (px + S * .35) + '" y="' + (py + S * .35) + '" fill="#2B1810" font-size="14" font-weight="800">s</text>';
    return '<svg class="bangun jaring" viewBox="0 0 300 400">' + s + '</svg>';
  }

  function init(el, jenis) {
    el.innerHTML = '<div class="jaring-kotak"></div><div class="kontrol"><button class="tombol" data-a="buka">Buka jaring-jaring</button>' +
      '<label class="slider">Geser: <input type="range" min="0" max="100" value="0" aria-label="Buka dan tutup jaring-jaring"></label></div>';
    var kotak = el.querySelector('.jaring-kotak'), rg = el.querySelector('input'), tb = el.querySelector('button'), p = 0, anim = null;
    function gambar(v) {
      p = v; rg.value = v * 100;
      kotak.innerHTML = v < .03 ? (jenis === 'kerucut' ? Bangun.gambar('kerucut', 3, 4, { label: true }) : Bangun.gambar('tabung', 7, 20, { label: true })) : (jenis === 'kerucut' ? gambarKerucut(v) : gambarTabung(v));
      tb.textContent = v > .5 ? 'Tutup kembali' : 'Buka jaring-jaring';
    }
    function jalan(ke) {
      cancelAnimationFrame(anim); var dari = p, t0 = performance.now();
      (function f(t) { var q = Math.min(1, (t - t0) / 1400); gambar(lerp(dari, ke, q * q * (3 - 2 * q))); if (q < 1) anim = requestAnimationFrame(f); })(t0);
    }
    rg.addEventListener('input', function () { cancelAnimationFrame(anim); gambar(rg.value / 100); });
    tb.addEventListener('click', function () { if (window.ThengulAudio) ThengulAudio.sfx('klik'); jalan(p > .5 ? 0 : 1); });
    gambar(0);
  }
  return { init: init };
})();
