/* Evaluasi: menu mode, alat bersama (acak, gelar, tampilan hasil dan pembahasan). */
var Eval = (function () {
  var area = document.getElementById('area'), menu = document.getElementById('menu');
  function acak(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gelar(n) {
    if (n >= 85) return { nama: 'Dalang Agung', bintang: 3, pesan: 'Luar biasa! Pemahamanmu tentang tabung dan kerucut sangat kuat.' };
    if (n >= 60) return { nama: 'Dalang Mahir', bintang: 2, pesan: 'Bagus! Tinggal sedikit lagi. Baca pembahasan untuk soal yang masih keliru.' };
    return { nama: 'Dalang Muda', bintang: 1, pesan: 'Tetap semangat! Pelajari lagi Materi 1 dan 3, lalu coba lagi.' };
  }
  function sfx(j) { if (window.ThengulAudio) ThengulAudio.sfx(j); }
  function tampil(html) { menu.hidden = true; area.hidden = false; area.innerHTML = html; area.scrollIntoView({ block: 'start' }); }
  function kembali() { area.hidden = true; area.innerHTML = ''; menu.hidden = false; menu.scrollIntoView({ block: 'start' }); }
  /* o: { judul, skor (0-100), ringkas, review: [{no, tanya, jawab, benar, ok, bahas, sumber, ind}], ulang } */
  function hasil(o) {
    var g = gelar(o.skor), bin = '';
    for (var i = 0; i < 3; i++) bin += '<span class="bintang' + (i < g.bintang ? ' nyala' : '') + '" aria-hidden="true">★</span>';
    var rv = (o.review || []).map(function (r) {
      return '<details class="ulas ' + (r.ok ? 'ok' : 'salah') + '"><summary><b>' + (r.ok ? '✔' : '✘') + ' ' + r.no + '.</b> ' + r.tanya + '</summary><div class="isi-ulas">' +
        (r.jawab !== undefined ? '<p><b>Jawabanmu:</b> ' + (r.jawab || '(belum dijawab)') + '</p>' : '') + '<p><b>Jawaban benar:</b> ' + r.benar + '</p><p><b>Pembahasan:</b> ' + r.bahas + '</p>' +
        (r.sumber ? '<p class="sumber">' + r.sumber + '</p>' : '') + '</div></details>'; }).join('');
    tampil('<div class="ukir hasil-akhir"><h2>' + o.judul + '</h2><div class="bintang-baris">' + bin + '</div><p class="skor">' + Math.round(o.skor) + '</p><p class="gelar">' + g.nama + '</p><p>' + o.ringkas + '</p><p>' + g.pesan + '</p>' +
      '<div class="kontrol"><button class="tombol" id="ulang">Ulangi</button><button class="tombol garis" id="menuLagi">Pilih mode lain</button><a class="tombol garis" href="materi.html">Kembali ke materi</a></div></div>' +
      (rv ? '<h2 style="margin:1.6rem 0 .6rem">Pembahasan</h2><div class="ulas-daftar">' + rv + '</div>' : ''));
    document.getElementById('ulang').addEventListener('click', o.ulang); document.getElementById('menuLagi').addEventListener('click', kembali);
    sfx(o.skor >= 60 ? 'benar' : 'salah');
  }
  var mode = {};
  menu.addEventListener('click', function (e) { var b = e.target.closest('[data-mode]'); if (b && mode[b.dataset.mode]) { sfx('klik'); mode[b.dataset.mode](); } });
  return { acak: acak, hasil: hasil, tampil: tampil, kembali: kembali, sfx: sfx, daftar: function (n, f) { mode[n] = f; }, area: area };
})();
