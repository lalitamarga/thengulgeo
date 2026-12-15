/* Hub Materi: ketuk mahkota -> kerucut, ketuk badan -> tabung. */
(function () {
  var info = {
    mahkota: { j: 'kerucut', n: 'Kerucut', teks: 'Puncak mahkota berbentuk kerucut. Di bawahnya, mahkota hitam itu sendiri berbentuk tabung.', url: 'materi-kerucut.html' },
    badan: { j: 'tabung', n: 'Tabung', teks: 'Batang kayu di balik jaket beludru berbentuk tabung: dua lingkaran sejajar dan satu selimut lengkung.', url: 'materi-tabung.html' }
  };
  var panel = document.getElementById('hasil'), pil = null;
  function pilih(id) {
    var d = info[id]; pil = id;
    document.querySelectorAll('.hs').forEach(function (h) { h.classList.toggle('dipilih', h.id === id); });
    panel.className = 'ukir hasil muncul';
    panel.innerHTML = '<div class="bentuk">' + Bangun.gambar(d.j, d.j === 'kerucut' ? 3 : 4, d.j === 'kerucut' ? 4 : 6, { label: true }) + '</div>' +
      '<h2>Ini bangun ruang ' + d.n.toLowerCase() + '</h2><p>' + d.teks + '</p><p style="margin-top:1rem"><a class="tombol" href="' + d.url + '">Pelajari ' + d.n + '</a></p>';
    if (window.ThengulAudio) ThengulAudio.sfx('benar');
    if (matchMedia('(max-width:800px)').matches) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.querySelectorAll('.hs').forEach(function (h) {
    h.setAttribute('tabindex', '0'); h.setAttribute('role', 'button');
    h.setAttribute('aria-label', h.id === 'mahkota' ? 'Mahkota wayang: ketuk untuk melihat bangun ruang' : 'Badan wayang: ketuk untuk melihat bangun ruang');
    h.addEventListener('click', function () { pilih(h.id); });
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(h.id); } });
  });
})();
