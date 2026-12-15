/* Dua game: Rakit Wayang (jawab soal untuk memasang bagian wayang) dan Pilah Bentuk (drag & drop benda ke bangun ruangnya). */
(function () {
  /* ---------- Rakit Wayang ---------- */
  var BAGIAN = [['kain', 'Kain batik'], ['badan', 'Badan (tabung)'], ['lengan', 'Jaket dan lengan'], ['kepala', 'Kepala'], ['ikat', 'Ikat kepala'], ['mahkota', 'Mahkota (kerucut)']];
  function rakit() {
    var soal = Eval.acak(SOAL).slice(0, 6).map(function (s) { return { s: s, op: Eval.acak(s.opsi.map(function (t, i) { return { t: t, ok: i === 0 }; })), pil: null }; });
    var pasang = {}, i = 0, putar = 20;
    function gambar() { return Wayang3D.render(putar, null, pasang); }
    function tanya() {
      var q = soal[i], n = Object.keys(pasang).length;
      Eval.tampil('<div class="ukir rakit"><div class="rakit-wayang"><div class="rakit-kotak">' + gambar() + '</div><p class="meta">Bagian terpasang: <b>' + n + ' / 6</b></p></div>' +
        '<div class="kuis"><p class="meta">Soal ' + (i + 1) + ' dari 6 · Jawab benar untuk memasang <b>' + BAGIAN[i][1] + '</b></p><h2>' + q.s.tanya + '</h2><div class="opsi">' +
        q.op.map(function (o, k) { return '<button class="pilihan" data-k="' + k + '"><span>' + 'ABCD'[k] + '</span>' + o.t + '</button>'; }).join('') + '</div><div class="umpan" aria-live="polite"></div></div></div>');
      Eval.area.querySelector('.opsi').addEventListener('click', function (e) {
        var b = e.target.closest('.pilihan'); if (!b || q.pil !== null) return; q.pil = +b.dataset.k; var ok = q.op[q.pil].ok;
        [].forEach.call(Eval.area.querySelectorAll('.pilihan'), function (x, k) { x.disabled = true; if (q.op[k].ok) x.classList.add('benar'); else if (k === q.pil) x.classList.add('salah'); });
        Eval.sfx(ok ? 'benar' : 'salah');
        if (ok) { pasang[BAGIAN[i][0]] = true; Eval.area.querySelector('.rakit-kotak').innerHTML = gambar(); Eval.area.querySelector('.rakit-kotak').classList.add('baru'); Eval.area.querySelector('.rakit-wayang .meta b').textContent = Object.keys(pasang).length + ' / 6'; }
        Eval.area.querySelector('.umpan').innerHTML = '<p class="' + (ok ? 'u-ok' : 'u-salah') + '">' + (ok ? 'Benar! ' + BAGIAN[i][1] + ' terpasang.' : 'Belum tepat. ' + BAGIAN[i][1] + ' belum terpasang.') + '</p><button class="tombol" id="lanjut">' + (i + 1 < 6 ? 'Lanjut' : 'Lihat hasil') + '</button>';
        document.getElementById('lanjut').focus();
        document.getElementById('lanjut').addEventListener('click', function () { i++; if (i < 6) tanya(); else selesai(); });
      });
    }
    function selesai() {
      var benar = soal.filter(function (q) { return q.op[q.pil].ok; }).length;
      Eval.hasil({ judul: 'Hasil Rakit Wayang', skor: benar / 6 * 100, ringkas: benar === 6 ? 'Wayangmu terpasang utuh! 6 dari 6 bagian.' : 'Kamu memasang ' + benar + ' dari 6 bagian wayang.', ulang: rakit,
        review: soal.map(function (q, n) { return { no: n + 1, tanya: q.s.tanya, jawab: q.op[q.pil].t, benar: q.op.filter(function (o) { return o.ok; })[0].t, ok: q.op[q.pil].ok, bahas: q.s.bahas, sumber: q.s.sumber + ' · Tujuan ' + q.s.ind }; }) });
      Eval.area.insertAdjacentHTML('afterbegin', '<div class="rakit-hasil"><div class="rakit-kotak">' + gambar() + '</div></div>');
    }
    tanya();
  }

  /* ---------- Pilah Bentuk (drag & drop) ---------- */
  var BIN = { tabung: 'Tabung', kerucut: 'Kerucut', bukan: 'Bukan keduanya' };
  var ITEM = [
    ['Badan wayang', '🎭', 'tabung', 'Badan kayu wayang punya dua lingkaran sejajar yang kongruen dan satu selimut lengkung.'],
    ['Kaleng susu', '🥫', 'tabung', 'Alas dan tutupnya dua lingkaran kongruen.'],
    ['Drum air', '🛢️', 'tabung', 'Alas dan tutupnya dua lingkaran kongruen.'],
    ['Pipa paralon', '🔧', 'tabung', 'Alas dan tutupnya dua lingkaran kongruen.'],
    ['Lilin batang', '🕯️', 'tabung', 'Alas dan tutupnya dua lingkaran kongruen.'],
    ['Mahkota wayang', '👑', 'kerucut', 'Puncaknya berupa titik dengan satu alas lingkaran dan selimut lengkung.'],
    ['Topi ulang tahun', '🥳', 'kerucut', 'Satu alas lingkaran, satu titik puncak.'],
    ['Cone es krim', '🍦', 'kerucut', 'Satu alas lingkaran, satu titik puncak.'],
    ['Tumpeng nasi', '🍚', 'kerucut', 'Tumpeng sedekah bumi berbentuk kerucut.'],
    ['Bola voli', '🏐', 'bukan', 'Bola tidak punya alas lingkaran.'],
    ['Kardus mi', '📦', 'bukan', 'Bersisi datar berbentuk balok.'],
    ['Atap limas', '🏠', 'bukan', 'Alasnya segi empat dan sisi tegaknya datar berbentuk segitiga.'],
    ['Gelas bermulut lebar', '🥛', 'bukan', 'Lingkaran atas dan bawah tidak kongruen, jadi bukan tabung; selimutnya juga tidak berpuncak, jadi bukan kerucut.']
  ].map(function (a, i) { return { id: i, n: a[0], e: a[1], k: a[2], a: a[3], salah: 0, ok: false }; });

  function pilah() {
    var items = Eval.acak(ITEM).map(function (x) { return { id: x.id, n: x.n, e: x.e, k: x.k, a: x.a, salah: 0, ok: false }; }), sisa = items.length, pilihan = null, drag = null;
    Eval.tampil('<div class="ukir pilah"><h2>Pilah Bentuk</h2><p>Seret tiap benda ke bangun ruang yang tepat. Di layar sentuh, ketuk benda lalu ketuk kotaknya.</p>' +
      '<div class="pool" id="pool">' + items.map(function (x) { return '<button class="kartu-item" data-id="' + x.id + '"><span class="em">' + x.e + '</span>' + x.n + '</button>'; }).join('') + '</div>' +
      '<div class="bins">' + Object.keys(BIN).map(function (k) { return '<div class="bin" data-k="' + k + '" role="button" tabindex="0" aria-label="Kotak ' + BIN[k] + '"><h3>' + BIN[k] + '</h3><div class="isi"></div></div>'; }).join('') + '</div><p class="umpan" id="pesan" aria-live="polite"></p></div>');
    var pool = document.getElementById('pool'), pesan = document.getElementById('pesan');
    function cari(id) { return items.filter(function (x) { return x.id == id; })[0]; }
    function taruh(card, bin) {
      var it = cari(card.dataset.id), k = bin.dataset.k;
      if (it.k === k) {
        it.ok = it.salah === 0; card.classList.remove('dipilih', 'seret'); card.style.cssText = ''; card.disabled = true; card.classList.add('masuk');
        bin.querySelector('.isi').appendChild(card); pesan.className = 'umpan u-ok'; pesan.textContent = 'Tepat! ' + it.n + ' adalah ' + BIN[k].toLowerCase() + '.'; Eval.sfx('benar'); pilihan = null; sisa--;
        if (!sisa) setTimeout(selesai, 700);
      } else {
        it.salah++; card.classList.remove('dipilih', 'seret'); card.style.cssText = ''; card.classList.add('goyang'); setTimeout(function () { card.classList.remove('goyang'); }, 500);
        pesan.className = 'umpan u-salah'; pesan.textContent = 'Belum tepat. Coba kotak lain untuk ' + it.n + '.'; Eval.sfx('salah'); pilihan = null;
      }
    }
    pool.addEventListener('pointerdown', function (e) {
      var c = e.target.closest('.kartu-item'); if (!c || c.disabled) return;
      drag = { c: c, x: e.clientX, y: e.clientY, mv: false, w: c.offsetWidth }; c.setPointerCapture(e.pointerId);
    });
    pool.addEventListener('pointermove', function (e) {
      if (!drag) return; if (!drag.mv && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.mv = true; drag.c.classList.add('seret'); drag.c.style.width = drag.w + 'px'; }
      if (drag.mv) { drag.c.style.left = (e.clientX - drag.w / 2) + 'px'; drag.c.style.top = (e.clientY - 24) + 'px'; }
    });
    pool.addEventListener('pointerup', function (e) {
      if (!drag) return; var d = drag; drag = null;
      if (d.mv) { var bin = document.elementsFromPoint(e.clientX, e.clientY).filter(function (el) { return el.classList && el.classList.contains('bin'); })[0];
        if (bin) taruh(d.c, bin); else { d.c.classList.remove('seret'); d.c.style.cssText = ''; } }
      else { [].forEach.call(pool.children, function (x) { x.classList.remove('dipilih'); }); if (pilihan === d.c) pilihan = null; else { pilihan = d.c; d.c.classList.add('dipilih'); } }
    });
    pool.addEventListener('pointercancel', function () { if (drag) { drag.c.classList.remove('seret'); drag.c.style.cssText = ''; drag = null; } });
    function klikBin(e) { var b = e.target.closest('.bin'); if (b && pilihan && (e.type === 'click' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); taruh(pilihan, b); } }
    Eval.area.querySelector('.bins').addEventListener('click', klikBin); Eval.area.querySelector('.bins').addEventListener('keydown', klikBin);
    function selesai() {
      var benar = items.filter(function (x) { return x.ok; }).length;
      Eval.hasil({ judul: 'Hasil Pilah Bentuk', skor: benar / items.length * 100, ringkas: benar + ' dari ' + items.length + ' benda langsung kamu letakkan dengan tepat pada percobaan pertama.', ulang: pilah,
        review: items.map(function (x, n) { return { no: n + 1, tanya: x.e + ' ' + x.n, benar: BIN[x.k], ok: x.ok, bahas: x.a + (x.salah ? ' (Kamu salah menaruh ' + x.salah + ' kali.)' : '') }; }) });
    }
  }
  Eval.daftar('rakit', rakit); Eval.daftar('pilah', pilah);
})();
