/* Menggambar kerucut & tabung sebagai SVG (parameter r, t). Dipakai hub, materi, kalkulator. */
var Bangun = (function () {
  var n = 0;
  function defs(id, warna) {
    var c = warna === 'emas' ? ['#8A6508', '#F0CB5E', '#D4A017'] : ['#3A0F26', '#8C2F5C', '#5A1A3A'];
    return '<linearGradient id="g' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".45" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[0] + '"/></linearGradient>';
  }
  function label(x, y, t, anchor) {
    return '<text x="' + x + '" y="' + y + '" fill="#F5E6C8" font-size="12" font-weight="800" text-anchor="' + (anchor || 'middle') + '" font-family="Nunito,sans-serif">' + t + '</text>';
  }
  function bungkus(isi) { return '<svg class="bangun" viewBox="0 0 200 200" role="img" aria-label="Gambar bangun ruang">' + isi + '</svg>'; }

  function kerucut(r, t, o) {
    o = o || {}; var id = ++n, k = Math.min(78 / r, 130 / t), rx = r * k, h = t * k, ry = rx * .28, cx = 100, ay = 22, by = ay + h;
    var sil = 'M' + cx + ' ' + ay + 'L' + (cx - rx) + ' ' + by + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + by + 'Z';
    var s = '<defs>' + defs(id, 'emas') + '<clipPath id="k' + id + '"><path d="' + sil + '"/></clipPath></defs>';
    s += '<path d="' + sil + '" fill="url(#g' + id + ')" stroke="#2B1810" stroke-width="2"/>';
    if (o.air > 0) {
      var sy = by - o.air * h, sr = rx * (1 - o.air);
      s += '<g clip-path="url(#k' + id + ')"><rect x="0" y="' + sy + '" width="200" height="' + (by + ry - sy + 2) + '" fill="#4FA8D8" opacity=".8"/></g>';
      s += '<ellipse cx="' + cx + '" cy="' + sy + '" rx="' + sr + '" ry="' + sr * .28 + '" fill="#8FD0F0"/>';
    }
    s += '<path d="M' + (cx - rx) + ' ' + by + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + by + '" fill="none" stroke="#2B1810" stroke-dasharray="4 3"/>';
    if (o.label) {
      s += '<path d="M' + cx + ' ' + ay + 'V' + by + 'M' + cx + ' ' + by + 'H' + (cx + rx) + '" stroke="#fff" stroke-dasharray="4 3" stroke-width="1.5"/>';
      s += label(cx - 5, (ay + by) / 2, 't', 'end') + label(cx + rx / 2, by + 13, 'r') + label(cx + rx / 2 + 12, (ay + by) / 2 - 4, 's', 'start');
    }
    return bungkus(s);
  }
  function tabung(r, t, o) {
    o = o || {}; var id = ++n, k = Math.min(78 / r, 125 / t), rx = r * k, h = t * k, ry = rx * .28, cx = 100, ty = ry + 12, by = ty + h;
    var sil = 'M' + (cx - rx) + ' ' + ty + 'V' + by + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + by + 'V' + ty + 'Z';
    var s = '<defs>' + defs(id, 'marun') + '<clipPath id="k' + id + '"><path d="' + sil + '"/></clipPath></defs>';
    s += '<path d="' + sil + '" fill="url(#g' + id + ')" stroke="#2B1810" stroke-width="2"/>';
    if (o.air > 0) {
      var sy = by - o.air * h;
      s += '<g clip-path="url(#k' + id + ')"><rect x="0" y="' + sy + '" width="200" height="' + (by + ry - sy + 2) + '" fill="#4FA8D8" opacity=".8"/></g>';
      s += '<ellipse cx="' + cx + '" cy="' + sy + '" rx="' + rx + '" ry="' + ry + '" fill="#8FD0F0"/>';
    }
    s += '<path d="M' + (cx - rx) + ' ' + by + 'A' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + by + '" fill="none" stroke="#2B1810" stroke-dasharray="4 3"/>';
    s += '<ellipse cx="' + cx + '" cy="' + ty + '" rx="' + rx + '" ry="' + ry + '" fill="' + (o.air > 0 ? 'none' : '#A04A74') + '" stroke="#2B1810" stroke-width="2"/>';
    if (o.label) {
      s += '<path d="M' + cx + ' ' + ty + 'H' + (cx + rx) + 'M' + (cx - rx - 8) + ' ' + ty + 'V' + by + '" stroke="#fff" stroke-dasharray="4 3" stroke-width="1.5"/>';
      s += label(cx + rx / 2, ty - 4, 'r') + label(cx - rx - 14, (ty + by) / 2, 't');
    }
    return bungkus(s);
  }
  function gambar(jenis, r, t, o) { return jenis === 'kerucut' ? kerucut(r, t, o) : tabung(r, t, o); }
  return { kerucut: kerucut, tabung: tabung, gambar: gambar };
})();
