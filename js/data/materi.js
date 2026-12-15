/* Konten materi kerucut dan tabung. Rumus memakai π = 22/7 atau 3,14 pada contoh. */
var BOX = function (j, t) { return '<div class="rumus"><b>' + j + '</b><span>' + t + '</span></div>'; };
window.MATERI = {
  kerucut: {
    nama: 'Kerucut', bagian: 'mahkota', warna: 'emas',
    mengenal: '<p>Kerucut adalah bangun ruang yang beralas lingkaran dan mempunyai satu titik puncak. Puncak mahkota wayang thengul berbentuk kerucut.</p>' +
      '<ul class="daftar"><li><b>Alas</b>: lingkaran berjari-jari <i>r</i>.</li><li><b>Tinggi (t)</b>: jarak titik puncak ke pusat alas.</li><li><b>Garis pelukis (s)</b>: jarak titik puncak ke tepi alas.</li><li><b>Selimut</b>: sisi lengkung kerucut.</li></ul>' +
      BOX('Hubungan r, t, dan s', 's = √(r² + t²)') + '<p>Hubungan ini berasal dari teorema Pythagoras pada segitiga siku-siku yang dibentuk r, t, dan s.</p>',
    jaring: '<p>Jaring-jaring kerucut terdiri atas <b>1 lingkaran</b> (alas) dan <b>1 juring lingkaran</b> (selimut). Jari-jari juring sama dengan garis pelukis <i>s</i>, dan panjang busurnya sama dengan keliling alas (2πr).</p>',
    luas: '<p>Luas permukaan kerucut = luas alas + luas selimut (juring).</p>' + BOX('Luas alas', 'π × r²') + BOX('Luas selimut', 'π × r × s') +
      BOX('Luas permukaan', 'L = π × r × (r + s)') +
      '<h3>Asal rumus selimut</h3><p>Luas juring adalah bagian dari lingkaran berjari-jari <i>s</i>. Perbandingannya: luas selimut = (2πr ÷ 2πs) × πs² = πrs.</p>' +
      '<h3>Contoh</h3><p>Kerucut berjari-jari 7 cm dan tinggi 24 cm. Hitung luas permukaannya (π = 22/7).</p><ol class="daftar"><li>s = √(7² + 24²) = √625 = 25 cm</li><li>L = π × r × (r + s) = 22/7 × 7 × (7 + 25)</li><li>L = 22 × 32 = <b>704 cm²</b></li></ol>',
    volume: '<p>Volume kerucut adalah sepertiga volume tabung yang alas dan tingginya sama.</p>' + BOX('Volume', 'V = ⅓ × π × r² × t') +
      '<p>Artinya, tiga kerucut penuh air bisa mengisi satu tabung yang alas dan tingginya sama.</p>' +
      '<h3>Contoh</h3><p>Kerucut berjari-jari 7 cm dan tinggi 24 cm (π = 22/7).</p><ol class="daftar"><li>V = ⅓ × 22/7 × 7² × 24</li><li>V = ⅓ × 22 × 7 × 24 = <b>1.232 cm³</b></li></ol>',
    budaya: [
      { q: 'Puncak mahkota wayang berbentuk kerucut emas dengan diameter alas 6 cm dan tinggi 4 cm. Berapa panjang garis pelukisnya?', a: 'r = 3 cm, t = 4 cm. s = √(3² + 4²) = √25 = <b>5 cm</b>.' },
      { q: 'Dari soal di atas, berapa luas selimut yang dilapisi cat emas? (π = 3,14)', a: 'Luas selimut = π × r × s = 3,14 × 3 × 5 = <b>47,1 cm²</b>.' },
      { q: 'Berapa volume puncak kerucut itu? (π = 3,14)', a: 'V = ⅓ × 3,14 × 3² × 4 = ⅓ × 113,04 = <b>37,68 cm³</b>.' }
    ]
  },
  tabung: {
    nama: 'Tabung', bagian: 'badan', warna: 'marun',
    mengenal: '<p>Tabung adalah bangun ruang yang dibatasi dua lingkaran sejajar yang sama besar (alas dan tutup) dan satu selimut lengkung. Badan kayu wayang thengul berbentuk tabung.</p>' +
      '<ul class="daftar"><li><b>Alas dan tutup</b>: dua lingkaran kongruen berjari-jari <i>r</i>.</li><li><b>Tinggi (t)</b>: jarak antara alas dan tutup.</li><li><b>Selimut</b>: sisi lengkung yang menghubungkan alas dan tutup.</li></ul>' +
      BOX('Keliling alas', 'K = 2 × π × r'),
    jaring: '<p>Jaring-jaring tabung terdiri atas <b>2 lingkaran</b> (alas dan tutup) dan <b>1 persegi panjang</b> (selimut). Panjang persegi panjang sama dengan keliling lingkaran (2πr) dan lebarnya sama dengan tinggi tabung.</p>',
    luas: '<p>Luas permukaan tabung = luas alas + luas tutup + luas selimut.</p>' + BOX('Luas alas + tutup', '2 × π × r²') + BOX('Luas selimut', '2 × π × r × t') +
      BOX('Luas permukaan', 'L = 2 × π × r × (r + t)') +
      '<h3>Asal rumus selimut</h3><p>Selimut dibuka menjadi persegi panjang berukuran 2πr × t, jadi luasnya 2πrt.</p>' +
      '<h3>Contoh</h3><p>Tabung berjari-jari 7 cm dan tinggi 10 cm (π = 22/7).</p><ol class="daftar"><li>L = 2 × π × r × (r + t)</li><li>L = 2 × 22/7 × 7 × (7 + 10) = 44 × 17 = <b>748 cm²</b></li></ol>',
    volume: '<p>Volume tabung adalah luas alas dikali tinggi.</p>' + BOX('Volume', 'V = π × r² × t') +
      '<h3>Contoh</h3><p>Tabung berjari-jari 7 cm dan tinggi 10 cm (π = 22/7).</p><ol class="daftar"><li>V = 22/7 × 7² × 10</li><li>V = 22 × 7 × 10 = <b>1.540 cm³</b></li></ol>',
    budaya: [
      { q: 'Badan kayu sebuah wayang berbentuk tabung berdiameter 14 cm dan tinggi 20 cm. Berapa volume kayunya? (π = 22/7)', a: 'r = 7 cm. V = π × r² × t = 22/7 × 49 × 20 = <b>3.080 cm³</b>.' },
      { q: 'Badan itu dibungkus kain beludru pada selimutnya saja (tanpa alas dan tutup). Berapa luas kain minimal? (π = 22/7)', a: 'Luas selimut = 2 × π × r × t = 2 × 22/7 × 7 × 20 = <b>880 cm²</b>.' },
      { q: 'Berapa luas permukaan badan kayu itu seluruhnya? (π = 22/7)', a: 'L = 2πr(r + t) = 2 × 22/7 × 7 × (7 + 20) = 44 × 27 = <b>1.188 cm²</b>.' }
    ]
  }
};
