/* Kuis pilihan ganda: umpan balik langsung benar/salah, skor dan pembahasan di akhir. */
(function () {
  function mulai(jumlah) {
    var pool = Eval.acak(SOAL);
    var daftar = (jumlah ? pool.slice(0, jumlah) : SOAL.slice()).map(function (s) {
      var op = Eval.acak(s.opsi.map(function (t, i) { return { t: t, ok: i === 0 }; })); return { s: s, op: op, pil: null };
    });
    var i = 0;
    function tanya() {
      var q = daftar[i], s = q.s;
      Eval.tampil('<div class="ukir kuis"><div class="bar"><div style="width:' + (i / daftar.length * 100) + '%"></div></div><p class="meta">Soal ' + (i + 1) + ' dari ' + daftar.length + ' · Tujuan ' + s.ind + '</p><h2>' + s.tanya + '</h2><div class="opsi">' +
        q.op.map(function (o, k) { return '<button class="pilihan" data-k="' + k + '"><span>' + 'ABCD'[k] + '</span>' + o.t + '</button>'; }).join('') + '</div><div class="umpan" aria-live="polite"></div></div>');
      Eval.area.querySelector('.opsi').addEventListener('click', function (e) {
        var b = e.target.closest('.pilihan'); if (!b || q.pil !== null) return;
        q.pil = +b.dataset.k; var ok = q.op[q.pil].ok;
        [].forEach.call(Eval.area.querySelectorAll('.pilihan'), function (x, k) { x.disabled = true; if (q.op[k].ok) x.classList.add('benar'); else if (k === q.pil) x.classList.add('salah'); });
        Eval.sfx(ok ? 'benar' : 'salah');
        Eval.area.querySelector('.umpan').innerHTML = '<p class="' + (ok ? 'u-ok' : 'u-salah') + '">' + (ok ? 'Benar!' : 'Belum tepat.') + ' Pembahasan lengkap ada di akhir.</p><button class="tombol" id="lanjut">' + (i + 1 < daftar.length ? 'Lanjut' : 'Lihat hasil') + '</button>';
        document.getElementById('lanjut').focus();
        document.getElementById('lanjut').addEventListener('click', function () { i++; if (i < daftar.length) tanya(); else selesai(); });
      });
    }
    function selesai() {
      var benar = daftar.filter(function (q) { return q.op[q.pil].ok; }).length;
      Eval.hasil({ judul: 'Hasil Kuis', skor: benar / daftar.length * 100, ringkas: 'Kamu menjawab benar ' + benar + ' dari ' + daftar.length + ' soal.', ulang: function () { mulai(jumlah); },
        review: daftar.map(function (q, n) { return { no: n + 1, tanya: q.s.tanya, jawab: q.op[q.pil].t, benar: q.op.filter(function (o) { return o.ok; })[0].t, ok: q.op[q.pil].ok, bahas: q.s.bahas, sumber: q.s.sumber + ' · Tujuan ' + q.s.ind }; }) });
    }
    tanya();
  }
  Eval.daftar('kuis-lengkap', function () { mulai(0); });
  Eval.daftar('kuis-cepat', function () { mulai(10); });
})();
