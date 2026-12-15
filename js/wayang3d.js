/* Wayang thengul SVG yang bisa diputar 360° (seret, slider, tombol, atau putar otomatis).
   Silinder (badan, mahkota, leher, kain) digambar dengan motif yang bergeser mengikuti sudut putar. */
var Wayang3D = (function () {
  var CX = 120, D = Math.PI / 180;
  function X(R, a) { return CX + R * Math.sin(a); }
  function Z(a) { return Math.cos(a); }
  function f(n) { return Math.round(n * 10) / 10; }
  function cyl(R, y1, y2, fill) {
    var d = 'M' + (CX - R) + ' ' + y1 + 'V' + y2 + 'A' + R + ' ' + R * .2 + ' 0 0 0 ' + (CX + R) + ' ' + y2 + 'V' + y1 + 'Z';
    return '<path d="' + d + '" fill="' + fill + '" stroke="#2B1810" stroke-width="2"/><path d="' + d + '" fill="url(#sh)"/>';
  }
  function garis(R, a, y1, y2, w, col, dash) {
    var z = Z(a); if (z <= .05) return '';
    return '<path d="M' + f(X(R, a)) + ' ' + y1 + 'V' + f(y2 + R * .2 * z) + '" stroke="' + col + '" stroke-width="' + f(w * z) + '" ' + (dash ? 'stroke-dasharray="' + dash + '" ' : '') + 'fill="none" stroke-linecap="round"/>';
  }
  function norm(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; }

  function skirt(t) {
    var s = '<path d="M' + (CX - 46) + ' 318L' + (CX - 60) + ' 456A60 12 0 0 0 ' + (CX + 60) + ' 456L' + (CX + 46) + ' 318Z" fill="#F5E6C8" stroke="#2B1810" stroke-width="2"/>';
    for (var k = 0; k < 12; k++) {
      var a0 = k * 30 * D + t; if (Z(a0) < .1) continue; var p = '';
      for (var y = 324; y <= 450; y += 14) { var R = 46 + 14 * (y - 318) / 138; p += (p ? 'L' : 'M') + f(X(R, a0 + .1 * Math.sin(y / 13 + k))) + ' ' + y; }
      s += '<path d="' + p + '" fill="none" stroke="#4A2616" stroke-width="' + f(5 * Z(a0)) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return s + '<path d="M' + (CX - 46) + ' 318L' + (CX - 60) + ' 456A60 12 0 0 0 ' + (CX + 60) + ' 456L' + (CX + 46) + ' 318Z" fill="url(#sh)"/>';
  }
  function lengan(sg, t) {
    var a = sg * 90 * D + t, xs = X(46, a), xh = xs + 6 * Math.sin(a), s = '';
    if (sg === -1) s += '<rect x="' + f(xh - 2.5) + '" y="300" width="5" height="170" rx="2.5" fill="#B98A4E" stroke="#6B4A22"/>';
    s += '<path d="M' + f(xs - 9) + ' 190L' + f(xh - 8) + ' 298L' + f(xh + 8) + ' 298L' + f(xs + 9) + ' 190Z" fill="#5A1A3A" stroke="#2B1810" stroke-width="2" stroke-linejoin="round"/>';
    s += '<circle cx="' + f(xh) + '" cy="302" r="7" fill="#EBD9BC" stroke="#2B1810" stroke-width="2"/>';
    s += '<circle cx="' + f(xs) + '" cy="187" r="11" fill="#E8394F"/><circle cx="' + f(xs - 3) + '" cy="183" r="4" fill="#FF8A98"/>';
    return { z: Z(a), s: s };
  }
  function badan(t, sel) {
    var s = cyl(40, 182, 300, '#5A1A3A');
    s += garis(40, t - 24 * D, 190, 290, 6, '#E8B4A8', '2 5') + garis(40, t + 24 * D, 190, 290, 6, '#E8B4A8', '2 5') + garis(40, t + Math.PI, 186, 298, 2, '#2B1810');
    var z = Z(t);
    if (z > .05) [238, 258, 278].forEach(function (y) { s += '<ellipse cx="' + f(X(40, t)) + '" cy="' + y + '" rx="' + f(4.5 * z) + '" ry="4.5" fill="#D4A017" stroke="#8A6508"/>'; });
    return '<g class="hs' + (sel === 'tabung' ? ' dipilih' : '') + '" data-part="tabung">' + s + '</g>';
  }
  function kepala(t) {
    var s = '', i, sg, a, z, x;
    for (sg = -1; sg <= 1; sg += 2) { a = sg * 90 * D + t; if (Z(a) < 0) s += '<ellipse cx="' + f(X(31, a)) + '" cy="134" rx="4" ry="8" fill="#EBD9BC" stroke="#2B1810" stroke-width="1.5"/>'; }
    s += '<ellipse cx="' + CX + '" cy="132" rx="30" ry="36" fill="#F7EBD6" stroke="#2B1810" stroke-width="2"/>';
    var ab = norm(t + Math.PI), sh;
    for (i = -1; i <= 1; i++) { sh = i * 2 * Math.PI; var lo = Math.max(ab - 75 * D + sh, -Math.PI / 2), hi = Math.min(ab + 75 * D + sh, Math.PI / 2);
      if (lo < hi) s += '<rect x="' + f(X(30, lo)) + '" y="96" width="' + f(X(30, hi) - X(30, lo)) + '" height="72" fill="#161010" clip-path="url(#kp)"/>'; }
    for (sg = -1; sg <= 1; sg += 2) { a = sg * 90 * D + t; if (Z(a) >= 0) s += '<ellipse cx="' + f(X(31, a)) + '" cy="134" rx="4" ry="8" fill="#EBD9BC" stroke="#2B1810" stroke-width="1.5"/>'; }
    z = Z(t);
    if (z > .02) {
      for (sg = -1; sg <= 1; sg += 2) { a = t + sg * 17 * D; var zz = Z(a); if (zz > .02) { x = X(30, a); var w = 9 * zz;
        s += '<path d="M' + f(x - w) + ' 122q' + f(w) + ' -6 ' + f(2 * w) + ' 0" stroke="#2B1810" stroke-width="2.5" fill="none"/><path d="M' + f(x - w * .8) + ' 128q' + f(w * .8) + ' 4 ' + f(w * 1.6) + ' 0" stroke="#C0394B" stroke-width="2" fill="none"/>'; } }
      var x1 = X(30, t - 14 * D), x2 = X(30, t + 14 * D), xm = X(30, t);
      s += '<path d="M' + f(xm) + ' 128v14" stroke="#2B1810" stroke-width="2" fill="none" opacity="' + f(z) + '"/>' +
        '<path d="M' + f(x1) + ' 150Q' + f(xm) + ' 143 ' + f(x2) + ' 150" stroke="#2B1810" stroke-width="2.5" fill="none"/>' +
        '<path d="M' + f(X(30, t - 10 * D)) + ' 153Q' + f(xm) + ' 159 ' + f(X(30, t + 10 * D)) + ' 153" stroke="#C0394B" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    return s;
  }
  function ikat(t) {
    var s = cyl(31, 107, 121, '#7FB5C9'), a, z;
    for (var i = 0; i < 9; i++) { a = i * 40 * D + t; z = Z(a); if (z > .1) s += '<circle cx="' + f(X(31, a)) + '" cy="114" r="' + f(2.4 * z) + '" fill="#E8B4A8"/>'; }
    return s;
  }
  function mahkota(t, sel) {
    var s = cyl(30, 54, 108, '#161010') + '<ellipse cx="' + CX + '" cy="54" rx="30" ry="6" fill="#2A2020" stroke="#2B1810" stroke-width="2"/>' + cyl(30, 98, 108, '#D4A017');
    for (var k = 0; k < 3; k++) for (var q = 0; q < 2; q++) {
      var p = '', c = t + k * 120 * D;
      for (var j = -4; j <= 4; j++) { var aj = c + j * 7 * D; if (Z(aj) > .05) p += (p ? 'L' : 'M') + f(X(30, aj)) + ' ' + f(74 + q * 12 - 8 * Math.cos(j / 4 * Math.PI / 2)); else p = ''; }
      if (p.length > 12) s += '<path d="' + p + '" fill="none" stroke="#D4A017" stroke-width="' + (3 - q) + '" stroke-linecap="round"/>';
    }
    s += '<path d="M' + CX + ' 16L' + (CX - 16) + ' 54A16 4 0 0 0 ' + (CX + 16) + ' 54Z" fill="#D4A017" stroke="#8A6508" stroke-width="2"/><path d="M' + CX + ' 16L' + (CX - 16) + ' 54A16 4 0 0 0 ' + (CX + 16) + ' 54Z" fill="url(#sh)"/>';
    return '<g class="hs' + (sel === 'kerucut' ? ' dipilih' : '') + '" data-part="kerucut">' + s + '</g>';
  }
  function render(deg, sel, set) {
    var t = deg * D, A = [lengan(-1, t), lengan(1, t)], out = '', has = function (k) { return !set || set[k]; };
    if (!has('lengan')) A = [];
    A.filter(function (l) { return l.z < 0; }).forEach(function (l) { out += l.s; });
    if (has('kain')) out += skirt(t) + cyl(47, 296, 318, '#FFF8E7') + cyl(47, 311, 318, '#C0394B');
    if (has('badan')) out += badan(t, sel);
    A.filter(function (l) { return l.z >= 0; }).forEach(function (l) { out += l.s; });
    if (has('kepala')) out += cyl(10, 158, 186, '#EBD9BC') + kepala(t);
    if (has('ikat')) out += ikat(t);
    if (has('mahkota')) out += mahkota(t, sel);
    return '<svg viewBox="0 0 240 480" role="img" aria-label="Wayang thengul yang dapat diputar. Mahkota dan badan dapat diketuk."><defs>' +
      '<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>' +
      '<clipPath id="kp"><ellipse cx="' + CX + '" cy="132" rx="30" ry="36"/></clipPath></defs>' + out + '</svg>';
  }

  function init(host, onPilih) {
    var th = 20, sel = null, auto = false, last = 0, raf = 0, drag = null;
    host.innerHTML = '<div class="putar"><div class="panggung" tabindex="-1"><div class="sv"></div><div class="petunjuk">Seret untuk memutar · ketuk mahkota atau badan</div></div>' +
      '<div class="kontrol-putar"><button class="tombol garis" data-a="kiri" aria-label="Putar ke kiri">◀</button>' +
      '<input type="range" min="0" max="359" value="20" aria-label="Sudut putar wayang"><button class="tombol garis" data-a="kanan" aria-label="Putar ke kanan">▶</button>' +
      '<button class="tombol garis" data-a="auto" aria-pressed="false">Putar otomatis</button></div>' +
      '<div class="kontrol-putar"><button class="tombol" data-p="kerucut">Mahkota (kerucut)</button><button class="tombol" data-p="tabung">Badan (tabung)</button></div></div>';
    var sv = host.querySelector('.sv'), rg = host.querySelector('input'), stage = host.querySelector('.panggung'), ba = host.querySelector('[data-a=auto]');
    function gambar() { th = ((th % 360) + 360) % 360; sv.innerHTML = render(th, sel); rg.value = th; }
    function pilih(p) { sel = p; gambar(); if (onPilih) onPilih(p); }
    function loop(ts) { if (!auto) return; if (last) { th += (ts - last) * .03; gambar(); } last = ts; raf = requestAnimationFrame(loop); }
    function setAuto(v) { auto = v; last = 0; ba.setAttribute('aria-pressed', v); ba.textContent = v ? 'Berhenti' : 'Putar otomatis'; cancelAnimationFrame(raf); if (v) raf = requestAnimationFrame(loop); }
    stage.addEventListener('pointerdown', function (e) {
      var h = e.target.closest('[data-part]'); drag = { x: e.clientX, th: th, part: h ? h.dataset.part : null, moved: 0 };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag) return; var dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx));
      if (drag.moved > 6) { if (auto) setAuto(false); th = drag.th + dx * .8; gambar(); }
    });
    function lepas() { if (drag && drag.moved <= 6 && drag.part) pilih(drag.part); drag = null; }
    stage.addEventListener('pointerup', lepas); stage.addEventListener('pointercancel', function () { drag = null; });
    rg.addEventListener('input', function () { setAuto(false); th = +rg.value; gambar(); });
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.p) pilih(b.dataset.p);
      if (b.dataset.a === 'kiri') { setAuto(false); th -= 30; gambar(); }
      if (b.dataset.a === 'kanan') { setAuto(false); th += 30; gambar(); }
      if (b.dataset.a === 'auto') setAuto(!auto);
    });
    gambar();
    return { pilih: pilih };
  }
  return { init: init, render: render };
})();
