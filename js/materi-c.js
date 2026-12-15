/* Materi 3: Tabung dan Kerucut pada Wayang Thengul (Bagian C modul). Ukuran pada soal adalah ukuran pemodelan. */
(function () {
  var T = UI.tabel, C = UI.contoh, R = function () { return UI.tabel(['Yang dihitung', 'Tabung', 'Kerucut'], [['Volume (isi)', 'V = πr²t', 'V = ⅓πr²t'], ['Luas selimut', 'L = 2πrt', 'L = πrs'], ['Luas permukaan', 'L = 2πr(r + t)', 'L = πr(r + s)']]); };
  var list = [
    { id: 'c1', judul: 'C.1 Bagian-bagian', html:
      '<h2>C.1 Menyebut bagian tabung dan kerucut pada wayang</h2>' +
      T(['Bagian', 'Pada badan wayang (tabung)'], [['Jari-jari (r)', 'Jarak dari titik tengah ke tepi lingkaran alas badan'], ['Tinggi (t)', 'Jarak dari pinggang sampai bahu'], ['Selimut', 'Sisi lengkung tempat kain busana dipasang']]) +
      T(['Bagian', 'Pada mahkota (kerucut)'], [['Jari-jari (r)', 'Jarak dari titik tengah alas mahkota ke tepinya'], ['Tinggi (t)', 'Jarak lurus dari ujung runcing ke titik tengah alas'], ['Garis pelukis (s)', 'Jarak dari ujung runcing ke tepi alas, lewat sisi miring']]) +
      '<h3>Jaring-jaring</h3><div class="dua"><div class="cap">Tabung (badan)<div id="j-tabung"></div></div><div class="cap">Kerucut (mahkota)<div id="j-kerucut"></div></div></div>' +
      C('Contoh soal 1', 'Sebutkan bagian-bagian kerucut pada mahkota wayang.', 'Titik puncak ada di ujung atas mahkota. Alas lingkaran ada di bagian bawah, yang menempel pada kepala. r diukur dari titik tengah alas ke tepinya. t diukur lurus dari puncak ke titik tengah alas. s diukur dari puncak ke tepi alas.') },
    { id: 'c2', judul: 'C.2 Mengelompokkan', html:
      '<h2>C.2 Mengelompokkan benda</h2><p>Tumpeng pada tradisi sedekah bumi berbentuk kerucut. Badan wayang dan drum air berbentuk tabung.</p>' +
      C('Contoh soal 2', 'Kelompokkan: kaleng susu, topi ulang tahun, bola voli, kardus mi, tumpeng nasi, drum air.', '<b>Tabung:</b> kaleng susu dan drum air.<br><b>Kerucut:</b> topi ulang tahun dan tumpeng nasi.<br><b>Bukan keduanya:</b> bola voli (tidak punya alas lingkaran) dan kardus mi (berbentuk balok).') },
    { id: 'c3', judul: 'C.3 Contoh & bukan contoh', html:
      '<h2>C.3 Contoh dan bukan contoh</h2>' +
      C('Contoh soal 3', 'Sari berkata, “Semua benda yang atasnya runcing pasti kerucut.” Benarkah?', 'Tidak benar. Atap limas segi empat juga runcing di atas, tetapi alasnya persegi dan sisi miringnya datar, jadi bukan kerucut. Satu contoh ini sudah cukup untuk membuktikan Sari keliru.') },
    { id: 'c4', judul: 'C.4 Gambar & rumus', html:
      '<h2>C.4 Gambar dan rumus</h2>' +
      C('Contoh soal 4', 'Gambarlah jaring-jaring badan wayang (tabung) dengan r = 7 cm dan t = 20 cm. (π = 22/7)', 'Jaring-jaringnya: dua lingkaran berjari-jari 7 cm dan satu persegi panjang.<br>Panjang persegi panjang = 2πr = 2 × 22/7 × 7 = 44 cm.<br>Lebarnya = t = 20 cm.') +
      C('Contoh soal 5', 'Mahkota punya r = 3 cm dan t = 4 cm. Berapa garis pelukisnya?', 's = √(3² + 4²) = √(9 + 16) = √25 = 5 cm.') },
    { id: 'c5', judul: 'C.5 Cukup atau kurang?', html:
      '<h2>C.5 Cukup atau kurang?</h2>' +
      C('Contoh soal 6', 'Kain 40 cm × 14 cm akan dipakai menutup selimut badan wayang (tabung r = 7 cm, t = 14 cm). Cukupkah? (π = 22/7)', 'Selimut butuh kain sepanjang 2πr = 2 × 22/7 × 7 = 44 cm dan selebar t = 14 cm. Lebar kain 14 cm sudah pas, tetapi panjang 40 cm kurang 4 cm dari 44 cm. Jadi kain tidak cukup.') +
      C('Contoh soal 7', 'Pengrajin hanya tahu garis pelukis mahkota 5 cm. Informasi apa yang perlu ditambah agar volume bisa dihitung?', 'Misalnya jari-jari alas 3 cm. Maka t = √(25 − 9) = 4 cm, dan V = ⅓ × 3,14 × 9 × 4 = 37,68 cm³.') },
    { id: 'c6', judul: 'C.6 Memakai rumus', html:
      '<h2>C.6 Memakai rumus</h2>' + R() +
      C('Contoh soal 8', 'Badan wayang (tabung r = 14 cm, t = 10 cm) dicat seluruh permukaannya. Berapa luas yang dicat? (π = 22/7)', '“Dicat seluruhnya” berarti luas permukaan.<br>L = 2πr(r + t) = 2 × 22/7 × 14 × (14 + 10) = 88 × 24 = 2.112 cm².') +
      C('Contoh soal 9', 'Mahkota berbentuk kerucut dengan r = 3 cm dan t = 9 cm. Berapa volumenya? (π = 3,14)', 'V = ⅓ × 3,14 × 3² × 9 = 3,14 × 27 = 84,78 cm³.') +
      '<h3>Coba sendiri</h3><div class="dua"><div><h3>Tabung</h3><div id="k-tabung"></div></div><div><h3>Kerucut</h3><div id="k-kerucut"></div></div></div>' },
    { id: 'c7', judul: 'C.7 Soal cerita', html:
      '<h2>C.7 Soal cerita wayang thengul</h2>' +
      C('Contoh soal 10: biaya penyepuhan', 'Selimut mahkota (kerucut r = 3 cm, t = 4 cm) disepuh emas dengan biaya Rp2.000 per cm². Berapa biayanya? (π = 3,14)', '<b>Langkah 1, cari s:</b> s = 5 cm (dari 3 dan 4).<br><b>Langkah 2:</b> luas selimut = πrs = 3,14 × 3 × 5 = 47,1 cm².<br><b>Langkah 3:</b> biaya = 47,1 × 2.000 = Rp94.200.') +
      C('Contoh soal 11: membandingkan dua wayang', 'Wayang A: badan tabung r = 7 cm dan t = 15 cm. Wayang B: jari-jarinya dua kali jari-jari A, tingginya sama. Bandingkan luas selimut dan volumenya. (π = 22/7)', 'Selimut A = 2 × 22/7 × 7 × 15 = 660 cm². Selimut B = 2 × 22/7 × 14 × 15 = 1.320 cm², jadi 2 kali.<br>Volume A = 22/7 × 49 × 15 = 2.310 cm³. Volume B = 22/7 × 196 × 15 = 9.240 cm³, jadi 4 kali.<br><b>Kesimpulan:</b> jari-jari dua kali lipat membuat selimut 2 kali dan volume 4 kali.') +
      UI.catatan('Rangkuman', 'Tabung: 2 lingkaran sama besar, selimut berupa persegi panjang 2πr × t. Kerucut: 1 lingkaran, 1 ujung runcing, selimut berupa juring, dengan s² = r² + t². Sebelum menghitung, periksa dulu ciri bangunnya, ukuran yang diketahui, dan rumus yang cocok.') +
      '<div class="center" style="margin-top:1.4rem"><a class="tombol" href="evaluasi.html">Uji pemahamanmu di Evaluasi</a></div>' }
  ];
  var tab = UI.tabs(document.getElementById('materi'), list, function () {
    var $ = function (i) { return document.getElementById(i); };
    JaringJaring.init($('j-tabung'), 'tabung'); JaringJaring.init($('j-kerucut'), 'kerucut');
    Kalkulator.init($('k-tabung'), 'tabung'); Kalkulator.init($('k-kerucut'), 'kerucut');
  });

  var hasil = document.getElementById('hasil');
  var info = {
    kerucut: { n: 'Kerucut', r: 3, t: 4, teks: 'Puncak mahkota wayang berbentuk kerucut: satu lingkaran di bawah, satu ujung runcing di atas, dan satu selimut lengkung. Kalau r = 3 cm dan t = 4 cm, garis pelukisnya s = 5 cm.', bawah: 'Di bawah puncak, mahkota hitamnya sendiri berbentuk tabung.' },
    tabung: { n: 'Tabung', r: 4, t: 6, teks: 'Badan wayang berbentuk tabung: dua lingkaran yang sama besar dan satu selimut lengkung tempat kain busana dipasang.', bawah: 'Kalau selimutnya dibuka, ia menjadi persegi panjang berukuran 2πr × t.' }
  };
  Wayang3D.init(document.getElementById('wayang'), function (p) {
    var d = info[p];
    hasil.className = 'ukir hasil-pilih muncul';
    hasil.innerHTML = '<div class="bentuk">' + Bangun[p](d.r, d.t, { label: true }) + '</div><h2>Ini bangun ruang ' + d.n.toLowerCase() + '</h2><p>' + d.teks + '</p><p>' + d.bawah + '</p>' +
      '<p style="margin-top:1rem"><button class="tombol" id="lihat">Pelajari unsur dan jaring-jaringnya</button></p>';
    if (window.ThengulAudio) ThengulAudio.sfx('benar');
    document.getElementById('lihat').addEventListener('click', function () { tab.pilih('c1'); document.getElementById('materi').scrollIntoView({ behavior: 'smooth' }); });
  });
})();
