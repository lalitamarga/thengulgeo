/* Kalkulator interaktif: geser r dan t, bangun ruang berubah, hasil dihitung otomatis. */
var Kalkulator = (function () {
  function f(x) { return x.toLocaleString('id-ID', { maximumFractionDigits: 2 }); }
  function init(el, jenis) {
    var K = jenis === 'kerucut';
    el.innerHTML = '<div class="kalk"><div class="kalk-gambar"></div><div class="kalk-panel">' +
      '<label>Jari-jari (r): <b class="vr">5</b> cm<input type="range" id="kr" min="1" max="20" value="5"></label>' +
      '<label>Tinggi (t): <b class="vt">12</b> cm<input type="range" id="kt" min="1" max="30" value="12"></label>' +
      '<div class="hasil" aria-live="polite"></div></div></div>';
    var g = el.querySelector('.kalk-gambar'), h = el.querySelector('.hasil'), kr = el.querySelector('#kr'), kt = el.querySelector('#kt');
    function hitung() {
      var r = +kr.value, t = +kt.value, pi = Math.PI, s = Math.sqrt(r * r + t * t);
      el.querySelector('.vr').textContent = r; el.querySelector('.vt').textContent = t;
      g.innerHTML = Bangun.gambar(jenis, r, t, { label: true });
      h.innerHTML = K
        ? '<p>s = √(r² + t²) = √(' + r * r + ' + ' + t * t + ') = <b>' + f(s) + ' cm</b></p>' +
          '<p>Luas selimut = π × r × s = <b>' + f(pi * r * s) + ' cm²</b></p>' +
          '<p>Luas permukaan = π × r × (r + s) = <b>' + f(pi * r * (r + s)) + ' cm²</b></p>' +
          '<p>Volume = ⅓ × π × r² × t = <b>' + f(pi * r * r * t / 3) + ' cm³</b></p>'
        : '<p>Luas selimut = 2 × π × r × t = <b>' + f(2 * pi * r * t) + ' cm²</b></p>' +
          '<p>Luas alas + tutup = 2 × π × r² = <b>' + f(2 * pi * r * r) + ' cm²</b></p>' +
          '<p>Luas permukaan = 2 × π × r × (r + t) = <b>' + f(2 * pi * r * (r + t)) + ' cm²</b></p>' +
          '<p>Volume = π × r² × t = <b>' + f(pi * r * r * t) + ' cm³</b></p>';
      h.innerHTML += '<small>Dihitung dengan π = 3,14159… (kalkulator)</small>';
    }
    kr.addEventListener('input', hitung); kt.addEventListener('input', hitung); hitung();
  }
  return { init: init };
})();
