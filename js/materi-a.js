/* Materi 1: Tabung dan Kerucut (Bagian A, modul versi mudah) */
(function () {
  var T = UI.tabel, C = UI.contoh;
  var list = [
    { id: 'a1', judul: 'A.1 Kenalan', html:
      '<h2>Kenalan dengan tabung dan kerucut</h2><div class="dua"><div><p><b>Tabung</b> bentuknya seperti kaleng susu. Ia punya dua lingkaran yang sama besar, satu di atas dan satu di bawah, dan satu sisi lengkung yang membungkus di sekelilingnya. Sisi lengkung itu disebut <b>selimut</b>.</p>' +
      T(['Bagian tabung', 'Artinya'], [['Jari-jari (r)', 'Jarak dari titik tengah lingkaran ke tepinya'], ['Diameter (d)', 'Jarak dari tepi ke tepi lewat titik tengah. Panjangnya dua kali jari-jari: d = 2r'], ['Tinggi (t)', 'Jarak dari lingkaran bawah ke lingkaran atas']]) +
      '</div><div><div id="g-tabung"></div><p class="cap">Tabung</p></div></div>' +
      '<div class="dua" style="margin-top:1.4rem"><div><p><b>Kerucut</b> bentuknya seperti topi ulang tahun. Ia punya satu lingkaran di bawah, satu ujung runcing di atas (disebut <b>titik puncak</b>), dan satu selimut lengkung.</p>' +
      T(['Bagian kerucut', 'Artinya'], [['Jari-jari (r)', 'Jarak dari titik tengah alas ke tepi alas'], ['Tinggi (t)', 'Jarak lurus dari titik puncak ke titik tengah alas'], ['Garis pelukis (s)', 'Jarak dari titik puncak ke tepi alas, lewat sisi miring']]) +
      '</div><div><div id="g-kerucut"></div><p class="cap">Kerucut</p></div></div>' +
      UI.catatan('Ingat!', 'Tinggi (t) ditarik lurus ke bawah. Garis pelukis (s) menyusuri sisi miring. Jadi s selalu lebih panjang dari t.') +
      '<h3>Jaring-jaring</h3><p>Jaring-jaring adalah bangun yang dibuka lalu digelar rata, seperti saat kamu membuka kardus kemasan.</p><ul class="daftar"><li><b>Tabung:</b> 2 lingkaran dan 1 persegi panjang (selimut).</li><li><b>Kerucut:</b> 1 lingkaran dan 1 juring (selimut). Juring itu seperti satu potong irisan pizza.</li></ul>' },
    { id: 'a2', judul: 'A.2 Mengelompokkan', html:
      '<h2>Mengelompokkan benda</h2><p>Untuk menebak sebuah benda, tanyakan tiga hal: berapa lingkarannya, ada ujung runcing atau tidak, dan apakah sisinya lengkung.</p>' +
      T(['Ciri', 'Tabung', 'Kerucut'], [['Jumlah lingkaran', '2, sama besar', '1'], ['Ujung runcing', 'Tidak ada', 'Ada'], ['Selimut jika dibuka', 'Persegi panjang', 'Juring'], ['Volume', 'luas alas × tinggi', '⅓ × luas alas × tinggi'], ['Contoh benda', 'Kaleng susu, drum air, pipa paralon', 'Topi ulang tahun, cone es krim, tumpeng']]) +
      '<p><b>Kesamaan keduanya:</b> alasnya lingkaran dan sisinya lengkung. Bola, kubus, dan balok bukan tabung ataupun kerucut.</p>' },
    { id: 'a3', judul: 'A.3 Contoh & bukan contoh', html:
      '<h2>Contoh dan bukan contoh</h2><p>Sebuah benda baru disebut tabung atau kerucut kalau <b>semua</b> cirinya cocok. Mirip saja belum cukup.</p>' +
      T(['Bangun', 'Contoh', 'Bukan contoh, karena …'], [['Tabung', 'Pipa paralon, lilin batang', 'Gelas yang mulutnya lebih lebar dari dasarnya: lingkaran atas dan bawah tidak sama besar. Balok panjang: alasnya persegi panjang.'], ['Kerucut', 'Cone es krim, topi ulang tahun', 'Atap limas: alasnya segi empat dan sisinya datar.']]) +
      UI.catatan('Contoh penyangkal', 'Misalnya ada yang berkata, “Semua benda yang atas dan bawahnya lingkaran pasti tabung.” Untuk membuktikan pernyataan itu salah, cukup satu contoh: gelas yang mulutnya lebih lebar dari dasarnya. Satu contoh yang membantah sudah cukup.') },
    { id: 'a4', judul: 'A.4 Gambar & rumus', html:
      '<h2>Gambar dan rumus pada tabung dan kerucut</h2><p><b>Tabung.</b> Saat selimut dibuka, ia menjadi persegi panjang. Panjangnya sama dengan keliling lingkaran alas, yaitu 2πr, karena selimut membungkus alas satu putaran penuh. Lebarnya sama dengan tinggi tabung (t).</p>' +
      '<p><b>Kerucut.</b> Saat selimut dibuka, ia menjadi juring. Jari-jari juring itu adalah s. Panjang lengkungnya sama dengan keliling alas, yaitu 2πr.</p>' +
      '<p>Pada kerucut, r, t, dan s membentuk segitiga siku-siku. Sisi miringnya adalah s. Jadi kita bisa memakai teorema Pythagoras:</p>' + UI.rumus('Rumus', 's² = r² + t²') +
      '<h3>Coba buka jaring-jaringnya</h3><p>Tekan tombol atau geser slider.</p><div class="dua"><div><p class="cap">Tabung (r = 7, t = 20)</p><div id="j-tabung"></div></div><div><p class="cap">Kerucut (r : t : s = 3 : 4 : 5)</p><div id="j-kerucut"></div></div></div>' +
      C('Contoh A.4', 'Kerucut punya r = 6 cm dan t = 8 cm. Tentukan s dan gambarkan jaring-jaringnya. (π = 3,14)', 'Diketahui: r = 6 cm, t = 8 cm.<br>s² = 6² + 8² = 36 + 64 = 100, jadi s = 10 cm.<br>Jaring-jaringnya: satu lingkaran berjari-jari 6 cm dan satu juring berjari-jari 10 cm. Panjang lengkung juring = 2πr = 2 × 3,14 × 6 = 37,68 cm.') },
    { id: 'a5', judul: 'A.5 Cukup atau kurang?', html:
      '<h2>Cukup atau kurang? Syarat menghitung</h2><p>Seperti resep masakan, kita perlu bahan yang cukup sebelum mulai memasak. Begitu juga saat menghitung.</p><ul class="daftar"><li><b>Menutup selimut tabung dengan kain.</b> Kain harus sepanjang 2πr dan selebar t. Kalau panjang kain kurang dari 2πr, ada bagian yang tidak tertutup.</li><li><b>Volume kerucut.</b> Kita butuh r dan t. Kalau yang diketahui r dan s, cari dulu t dengan t = √(s² − r²). Kalau hanya s yang diketahui, belum cukup.</li><li><b>Luas permukaan tabung.</b> Kita butuh r dan t. Diameter saja belum cukup.</li></ul>' +
      C('Contoh A.5', 'Kerucut punya r = 5 cm dan s = 13 cm. Berapa volumenya? (π = 3,14)', 'Diketahui: r = 5 cm, s = 13 cm. Ditanya: volume.<br><b>Langkah 1, cari t:</b> t² = 13² − 5² = 169 − 25 = 144, jadi t = 12 cm.<br><b>Langkah 2, hitung volume:</b> V = ⅓ × 3,14 × 25 × 12 = 314 cm³.') },
    { id: 'a6', judul: 'A.6 Memakai rumus', html:
      '<h2>Memakai rumus</h2>' + T(['Yang dihitung', 'Tabung', 'Kerucut'], [['Volume (isi)', 'V = πr²t', 'V = ⅓πr²t'], ['Luas selimut', 'L = 2πrt', 'L = πrs'], ['Luas permukaan', 'L = 2πr(r + t)', 'L = πr(r + s)']]) +
      UI.catatan('Memilih rumus lewat kata kunci', '“Berapa isinya” atau “muat berapa” berarti <b>volume</b> (satuan cm³). “Dibungkus” atau “label” berarti <b>luas selimut</b> (satuan cm²). “Dicat seluruhnya” berarti <b>luas permukaan</b> (satuan cm²). Pakai π = 22/7 jika r kelipatan 7. Pakai π = 3,14 untuk ukuran lainnya.') +
      '<h3>Bandingkan isinya</h3><p>Tabung dan kerucut di bawah punya r dan t yang sama. Geser slider untuk mengisi air.</p><div class="dua"><div><div id="v-tabung"></div><p class="cap">Tabung</p></div><div><div id="v-kerucut"></div><p class="cap">Kerucut</p></div></div><label class="slider">Isi air: <b id="vp">0</b>%<input id="vs" type="range" min="0" max="100" value="0"></label><p class="cap" style="margin-top:.6rem">Isi kerucut = ⅓ isi tabung</p>' +
      C('Contoh A.6', 'Tabung r = 7 cm dan t = 10 cm. Hitung volume dan luas permukaan. (π = 22/7). Kerucut r = 5 cm dan s = 13 cm: hitung luas selimut dan luas permukaan. (π = 3,14)',
        'Volume tabung: V = 22/7 × 7 × 7 × 10 = 1.540 cm³.<br>Luas permukaan tabung: L = 2 × 22/7 × 7 × (7 + 10) = 44 × 17 = 748 cm².<br>Kerucut: luas selimut = 3,14 × 5 × 13 = 204,1 cm². Luas permukaan = 3,14 × 5 × (5 + 13) = 282,6 cm².') },
    { id: 'a7', judul: 'A.7 Soal cerita', html:
      '<h2>Soal cerita dan perubahan ukuran</h2><h3>Langkah mengerjakan soal cerita</h3><ol class="daftar"><li>Tentukan bangunnya: tabung atau kerucut.</li><li>Tulis yang diketahui dan yang ditanyakan.</li><li>Cari ukuran yang belum ada (misalnya s).</li><li>Pilih rumus yang cocok.</li><li>Hitung, lalu tulis jawaban sesuai pertanyaan.</li></ol>' +
      '<p style="margin-top:.8rem">Kalau ukuran bangun diperbesar, luas dan volumenya ikut membesar, tetapi tidak sama banyak:</p>' +
      T(['Perubahan ukuran', 'Luas selimut', 'Volume'], [['Tabung: jari-jari jadi k kali, tinggi tetap', 'jadi k kali', 'jadi k² kali'], ['Kerucut: jari-jari dan tinggi jadi k kali', 'jadi k² kali', 'jadi k³ kali']]) +
      C('Contoh A.7', 'Label kaleng (tabung r = 14 cm, t = 30 cm) menutupi seluruh selimut. Berapa luas label? (π = 22/7). Kerucut r = 3 cm, t = 4 cm dibuat dua kali lebih besar (r = 6 cm, t = 8 cm). Bandingkan luas selimut dan volumenya.',
        'Luas label: L = 2πrt = 2 × 22/7 × 14 × 30 = 2.640 cm².<br>Kerucut: luas selimut naik dari 47,1 cm² menjadi 188,4 cm², yaitu 4 kali. Volume naik dari 37,68 cm³ menjadi 301,44 cm³, yaitu 8 kali.') },
    { id: 'a8', judul: 'Coba sendiri', html:
      '<h2>Kalkulator bangun ruang</h2><p>Geser r dan t, lalu amati bentuk dan hasilnya.</p><div class="dua"><div><h3>Tabung</h3><div id="k-tabung"></div></div><div><h3>Kerucut</h3><div id="k-kerucut"></div></div></div>' }
  ];
  UI.tabs(document.getElementById('materi'), list, function () {
    function $(id) { return document.getElementById(id); }
    $('g-tabung').innerHTML = Bangun.tabung(4, 6, { label: true }); $('g-kerucut').innerHTML = Bangun.kerucut(3, 4, { label: true });
    JaringJaring.init($('j-tabung'), 'tabung'); JaringJaring.init($('j-kerucut'), 'kerucut');
    var vs = $('vs');
    function isi() { var a = vs.value / 100; $('v-tabung').innerHTML = Bangun.tabung(4, 6, { air: a }); $('v-kerucut').innerHTML = Bangun.kerucut(4, 6, { air: a }); $('vp').textContent = vs.value; }
    vs.addEventListener('input', isi); isi();
    Kalkulator.init($('k-tabung'), 'tabung'); Kalkulator.init($('k-kerucut'), 'kerucut');
  });
})();
