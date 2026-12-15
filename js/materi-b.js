/* Materi 2: Mengenal Wayang Thengul (Bagian B, modul versi mudah). Sumber: buku "Wayang Thengul dan Denyut Budaya Bojonegoro" (Lita Marga Ningrum, 2026). */
(function () {
  var T = UI.tabel, PDF = '../assets/pdf/wayang-thengul-denyut-budaya-bojonegoro.pdf';
  var galeri = [
    { src: '../assets/img/thengul-4.jpg', ket: 'Mahkota hitam berhias emas dengan puncak kerucut dan ikat kepala biru muda.' },
    { src: '../assets/img/thengul-3.jpg', ket: 'Tampak depan wayang thengul: wajah, jaket beludru marun, dan kain batik.' },
    { src: '../assets/img/thengul-1.jpg', ket: 'Tampak samping wayang thengul koleksi museum.' },
    { src: '../assets/img/thengul-2.jpg', ket: 'Badan kayu polos berbentuk tabung di balik jaket.' }
  ];
  var list = [
    { id: 'b1', judul: 'B.1 Apa itu thengul?', html:
      '<h2>Apa itu wayang thengul?</h2><p>Wayang thengul adalah boneka kayu tiga dimensi. Kepala dan tangannya bisa digerakkan oleh dalang. Penonton melihat bonekanya langsung. Ini berbeda dengan wayang kulit yang pipih dan dilihat sebagai bayangan di kelir (layar). Pemerintah daerah menyebut wayang thengul sebagai ikon seni pertunjukan Bojonegoro.</p>' +
      '<p>Bentuknya terinspirasi wayang golek menak dari Kudus. Beberapa tulisan menyebut ciri tubuh thengul: pendek dan kekar, kaki melebar, serta tangan dan bahu lebih panjang. Ceritanya sering diambil dari kisah Menak, para wali, Majapahit, dan Panji.</p>' +
      T(['', 'Thengul', 'Krucil', 'Golek', 'Kulit'], [['Bentuk', 'Boneka tiga dimensi, kepala dan tangan bergerak', 'Kayu pipih', 'Boneka tiga dimensi', 'Pipih'], ['Bahan', 'Kayu', 'Kayu jati', 'Kayu', 'Kulit'],
        ['Cara main', 'Digerakkan tangan dalang', 'Di balik kelir', 'Digerakkan tongkat', 'Bayangan di kelir'], ['Cerita', 'Menak, wali, Majapahit, Panji', 'Panji hingga Majapahit', 'Menak atau Ramayana', 'Ramayana dan Mahabharata']]) +
      '<h3>Foto wayang thengul</h3><div class="galeri">' + galeri.map(function (g, i) { return '<button data-i="' + i + '" aria-label="Perbesar foto ' + (i + 1) + '"><img src="' + g.src + '" alt="' + g.ket + '" loading="lazy"></button>'; }).join('') + '</div>' },
    { id: 'b2', judul: 'B.2 Asal nama', html:
      '<h2>Dari mana nama “thengul”?</h2><p>Belum ada kesepakatan. Ada tiga penjelasan:</p><ul class="daftar"><li><b>Methentheng dan methungul.</b> Dalang butuh tenaga ekstra supaya boneka kayu yang berat bisa terangkat dan terlihat penonton. Versi ini dipakai pemerintah daerah.</li><li><b>Methentheng niyat ngulandara.</b> Artinya niat kuat untuk mengembara, sesuai kisah pencipta wayang yang berkeliling dari desa ke desa.</li><li><b>Kepala yang bergerak.</b> Kepala wayang bisa digerakkan ke kiri dan ke kanan.</li></ul>' },
    { id: 'b3', judul: 'B.3 Sejarah', html:
      '<h2>Sejarah singkat</h2><p>Hampir semua sumber menyebut pencipta wayang thengul adalah <b>Ki Samijan</b>, pemuda dari Desa Banjarjo, Kecamatan Padangan, sekitar tahun 1930. Padangan berada di tepi Bengawan Solo, dekat perbatasan Jawa Timur dan Jawa Tengah.</p>' +
      '<p>Samijan terinspirasi wayang golek menak dari Kudus, lalu membuat boneka kayu sendiri. Ia mengamen dari desa ke desa karena ekonomi rakyat saat itu sulit. Lama-lama orang mengundangnya tampil di hajatan, pernikahan, dan sunatan. Sekitar 1950, Ki Sarbi memperkenalkan thengul di Desa Sidobandung, Balen. Setelah itu thengul dikenal di seluruh kecamatan di Bojonegoro dan kabupaten sekitarnya.</p>' +
      UI.catatan('Catatan sumber', 'Kebanyakan kajian menyebut tahun 1930. Satu tulisan lain menyebut awal abad ke-20 dan menulis nama pencipta dengan ejaan berbeda. Perbedaan seperti ini wajar pada tradisi yang diwariskan secara lisan.') },
    { id: 'b4', judul: 'B.4 Pembuatan', html:
      '<h2>Dari kayu menjadi tokoh</h2><p>Di balik pertunjukan ada pengrajin yang memahat kayu. Penelitian tahun 2019 mencatat tujuh pengrajin di Kapas, Gondang, Padangan, Bubulan, dan Kasiman. Data dinas tahun 2022 menyebut hanya dua orang yang menguasai teknik pembuatannya. Pada tahun 2000-an, pengrajin menerima sekitar 10 sampai 20 boneka per tahun. Pesanan ramai saat panen dan sepi saat musim tanam.</p>' +
      T(['Masa', 'Ciri boneka'], [['Sekitar 1960', 'Polesan sederhana, ukiran wajah halus dan kaku, hiasan kepala sederhana'], ['Sekitar 1980', 'Wajah lebih halus; hidung, mulut, dan gigi mulai mirip bentuk asli'], ['Sekitar 1990', 'Ekspresi lebih hidup, pakaian dijahit permanen'], ['Sekitar 2000', 'Ukiran realistis dan timbul, mahkota diukir dan diwarnai, pakaian dibordir dan bisa dicopot']]) +
      '<p>Hiasan kepala diukir dan diwarnai. Mahkota yang rumit menunjukkan kebesaran atau jabatan tokoh. Satu kotak wayang bisa berisi sekitar tujuh puluh tokoh. Sejak sekitar 1990, pengrajin juga membuat wayang gecul, yaitu tokoh selingan seperti pelawak, jin, atau penari.</p>' },
    { id: 'b5', judul: 'B.5 Pertunjukan', html:
      '<h2>Di balik kelir</h2><p>Pertunjukan thengul adalah kerja bersama. Dalang menggerakkan boneka, menyuarakan banyak tokoh, mengatur cerita, dan menyelipkan humor. Tangan dalang masuk ke bawah baju boneka dan menggerakkannya dengan telunjuk dan ibu jari, sementara tiga jari lain memegang tangkai wayang. Dalang biasanya belajar dengan nyantrik, yaitu membantu dalang senior sambil belajar. Kebanyakan dalang juga bertani.</p>' +
      '<p>Dalang diiringi gamelan dan waranggana (sinden). Awalnya gamelan memakai nada pelog. Sekitar tahun 2000, ditambahkan laras slendro dan alat seperti bonang, saron, kenong, dan gender. Jumlah waranggana bertambah dari satu menjadi tiga sampai lima orang.</p>' +
      T(['Biaya satu pagelaran (kelompok Mbah Mugito, 2000)', 'Biaya'], [['Dalang', 'Rp400.000'], ['Sinden (3 orang × Rp300.000)', 'Rp900.000'], ['Penabuh (7 orang × Rp300.000)', 'Rp2.100.000'], ['Sewa sound system', 'Rp400.000'], ['Biaya angkut barang', 'Rp200.000'], ['<b>Total</b>', '<b>Rp4.000.000</b>']]) },
    { id: 'b6', judul: 'B.6 Masyarakat', html:
      '<h2>Thengul dan masyarakat</h2><p>Thengul tampil di hajatan, pernikahan, sunatan, dan sedekah bumi (syukuran desa atas hasil panen). Dari wayang ini lahir Tari Thengul, tarian penyambutan tamu dengan gerakan kaku dan patah-patah seperti boneka kayu. Pada Agustus 2019, ratusan pelajar dan mahasiswa Bojonegoro menarikannya di halaman Istana Negara. Thengul juga menginspirasi Batik Thengul, dan hidup berdampingan dengan Wayang Krucil, Sandur, dan Tayub.</p>' +
      '<p>Melestarikan thengul tidak mudah: pengrajinnya sedikit dan pesanan menurun. Sebagian pengrajin kini melayani pesanan pajangan atau koleksi. Menjaga thengul berarti menjaga dalang, pengrajin, penabuh gamelan, dan warga yang menontonnya.</p>' +
      '<div class="baca-buku"><div class="sampul" aria-hidden="true">📖</div><div><h3>Ingin tahu lebih banyak?</h3><p>Semua materi di Bagian B dirangkum dari buku <b>“Wayang Thengul dan Denyut Budaya Bojonegoro”</b> (Lita Marga Ningrum, 2026, 79 halaman). Di dalamnya ada sejarah yang lebih lengkap, tokoh pengrajin dan dalang, serta kutipan sumber.</p>' +
      '<p style="margin-top:.8rem"><a class="tombol" href="' + PDF + '" target="_blank" rel="noopener">Baca selengkapnya (buku PDF)</a> <a class="tombol garis" href="' + PDF + '" download>Unduh</a></p></div></div>' +
      '<div class="center" style="margin-top:1.4rem"><a class="tombol" href="materi-etno.html">Lanjut ke Materi 3: Matematika di wayang thengul</a></div>' }
  ];
  UI.tabs(document.getElementById('materi'), list);
  var dlg = document.getElementById('lightbox'), im = dlg.querySelector('img'), kt = dlg.querySelector('p');
  document.querySelector('.galeri').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var g = galeri[+b.dataset.i];
    im.src = g.src; im.alt = g.ket; kt.textContent = g.ket; dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.tagName === 'BUTTON') dlg.close(); });
})();
