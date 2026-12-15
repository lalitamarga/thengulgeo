/* Merender halaman Jelajah dari data/budaya.js, plus lightbox galeri. */
(function () {
  var B = BUDAYA, el = document.getElementById('konten');
  function par(a) { return a.map(function (t) { return '<p>' + t + '</p>'; }).join(''); }
  function bag(id, j, isi) { return '<section class="section" id="' + id + '"><div class="wrap narrow"><div class="ukir"><h2>' + j + '</h2>' + isi + '</div></div></section>'; }
  el.innerHTML =
    bag('apa', B.apa.judul, par(B.apa.teks)) +
    bag('sejarah', B.sejarah.judul, '<ol class="timeline">' + B.sejarah.butir.map(function (b) { return '<li><h3>' + b.tahun + '</h3><p>' + b.teks + '</p></li>'; }).join('') + '</ol>') +
    '<section class="section" id="bagian"><div class="wrap narrow"><div class="ukir"><h2>' + B.bagian.judul + '</h2><div class="bagian-isi"><img src="../assets/svg/wayang.svg" alt="Ilustrasi wayang thengul"><dl>' +
      B.bagian.butir.map(function (b) { return '<dt>' + b.nama + '</dt><dd>' + b.teks + '</dd>'; }).join('') + '</dl></div></div></div></section>' +
    bag('bahan', B.bahan.judul, par(B.bahan.teks)) + bag('pentas', B.pentas.judul, par(B.pentas.teks)) + bag('nilai', B.nilai.judul, par(B.nilai.teks)) +
    '<section class="section" id="galeri"><div class="wrap"><h2 class="center">Galeri</h2><div class="galeri">' +
      B.galeri.map(function (g, i) { return '<button data-i="' + i + '" aria-label="Perbesar foto ' + (i + 1) + '"><img src="' + g.src + '" alt="' + g.ket + '" loading="lazy"></button>'; }).join('') + '</div></div></section>' +
    '<section class="section"><div class="wrap narrow"><div class="ukir center"><h2>Tahukah kamu?</h2><p>Bentuk wayang ini menyimpan bangun ruang. Mahkotanya berpuncak kerucut dan badannya berbentuk tabung.</p><p style="margin-top:1rem"><a class="tombol" href="materi.html">Lihat di menu Materi</a></p></div></div></section>';

  var dlg = document.getElementById('lightbox'), im = dlg.querySelector('img'), kt = dlg.querySelector('p');
  el.querySelector('.galeri').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var g = B.galeri[+b.dataset.i];
    im.src = g.src; im.alt = g.ket; kt.textContent = g.ket; dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.tagName === 'BUTTON') dlg.close(); });
})();
