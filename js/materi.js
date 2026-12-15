/* Merakit halaman materi (tab) dari data/materi.js. Body: data-bangun="kerucut|tabung" */
(function () {
  var jenis = document.body.dataset.bangun, M = MATERI[jenis], K = jenis === 'kerucut';
  var tabs = [['mengenal', '1. Mengenal'], ['jaring', '2. Jaring-jaring'], ['luas', '3. Luas permukaan'], ['volume', '4. Volume'], ['coba', '5. Coba sendiri'], ['budaya', '6. Konteks budaya']];
  var root = document.getElementById('materi');
  root.innerHTML = '<div class="tabbar" role="tablist" aria-label="Bagian materi ' + M.nama + '">' + tabs.map(function (t, i) {
    return '<button role="tab" id="t-' + t[0] + '" aria-controls="p-' + t[0] + '" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    tabs.map(function (t, i) { return '<section role="tabpanel" class="panel ukir" id="p-' + t[0] + '" aria-labelledby="t-' + t[0] + '"' + (i ? ' hidden' : '') + '></section>'; }).join('');
  function p(id) { return document.getElementById('p-' + id); }

  p('mengenal').innerHTML = '<div class="dua"><div>' + M.mengenal + '</div><div>' + Bangun.gambar(jenis, K ? 3 : 4, K ? 4 : 6, { label: true }) + '</div></div>';
  p('jaring').innerHTML = M.jaring + '<div id="jj"></div>'; JaringJaring.init(p('jaring').querySelector('#jj'), jenis);
  p('luas').innerHTML = M.luas;
  p('volume').innerHTML = '<div class="dua"><div>' + M.volume + '</div><div><div id="vg"></div><label class="slider">Isi air: <b id="vp">0</b>%<input id="vs" type="range" min="0" max="100" value="0"></label></div></div>';
  var vs = document.getElementById('vs');
  function isi() { document.getElementById('vg').innerHTML = Bangun.gambar(jenis, 4, 6, { air: vs.value / 100 }); document.getElementById('vp').textContent = vs.value; }
  vs.addEventListener('input', isi); isi();
  p('coba').innerHTML = '<p>Geser jari-jari dan tinggi. Perhatikan bagaimana bentuk dan hasilnya berubah.</p><div id="kk"></div>'; Kalkulator.init(document.getElementById('kk'), jenis);
  p('budaya').innerHTML = '<p>Ukuran pada soal berikut adalah ilustrasi untuk latihan.</p>' + M.budaya.map(function (s, i) {
    return '<details class="soal"><summary>Soal ' + (i + 1) + ': ' + s.q + '</summary><p class="jawab">' + s.a + '</p></details>'; }).join('') +
    '<div class="center" style="margin-top:1.4rem"><a class="tombol" href="evaluasi.html">Uji pemahamanmu</a></div>';

  var btn = [].slice.call(root.querySelectorAll('[role=tab]'));
  function pilih(b) {
    btn.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    b.focus(); if (window.ThengulAudio) ThengulAudio.sfx('klik');
  }
  btn.forEach(function (b, i) {
    b.addEventListener('click', function () { pilih(b); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') pilih(btn[(i + 1) % btn.length]);
      if (e.key === 'ArrowLeft') pilih(btn[(i + btn.length - 1) % btn.length]);
    });
  });
})();
