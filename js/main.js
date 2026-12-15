/* THENGUL-GEO: navigasi, transisi kelir, audio gamelan (Web Audio API) */
(function () {
  'use strict';
  var root = document.body.dataset.root || '';
  var aktif = document.body.dataset.halaman || '';
  var menu = [
    ['beranda', 'Beranda', 'index.html'], ['profil', 'Tentang Penulis', 'pages/profil.html'],
    ['panduan', 'Panduan', 'pages/panduan.html'],
    ['materi', 'Materi', 'pages/materi.html'], ['evaluasi', 'Evaluasi', 'pages/evaluasi.html']
  ];

  /* ---- Navbar ---- */
  var li = menu.map(function (m) {
    return '<li><a href="' + root + m[2] + '"' + (m[0] === aktif ? ' aria-current="page"' : '') + '>' + m[1] + '</a></li>';
  }).join('');
  var bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML = '<div class="wrap"><a class="brand" href="' + root + 'index.html">THENGUL-GEO</a>' +
    '<nav aria-label="Menu utama"><ul class="nav" id="nav">' + li + '</ul></nav>' +
    '<div class="aksi"><button class="btn-suara" id="suara" aria-pressed="false" aria-label="Nyalakan gamelan">♪</button>' +
    '<button class="btn-menu" id="btnMenu" aria-expanded="false" aria-controls="nav" aria-label="Buka menu">☰</button></div></div>';
  document.body.prepend(bar);
  var nav = document.getElementById('nav'), btnMenu = document.getElementById('btnMenu');
  btnMenu.addEventListener('click', function () {
    var b = nav.classList.toggle('terbuka'); btnMenu.setAttribute('aria-expanded', b);
  });

  /* ---- Transisi kelir ---- */
  var kelir = document.createElement('div');
  kelir.className = 'kelir awal'; kelir.innerHTML = '<i></i><i></i>';
  document.body.appendChild(kelir);
  requestAnimationFrame(function () { requestAnimationFrame(function () { kelir.classList.add('buka'); }); });
  setTimeout(function () { kelir.className = 'kelir'; }, 1000);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
    var h = a.getAttribute('href');
    if (!h || h.charAt(0) === '#' || /^(https?:|mailto:)/.test(h)) return;
    e.preventDefault(); sfx('klik');
    kelir.className = 'kelir tutup';
    setTimeout(function () { location.href = a.href; }, 700);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) kelir.className = 'kelir'; });

  /* ---- Audio: slendro dibuat dari kode, tanpa file ---- */
  var ctx = null, timer = null, nyala = false, langkah = 0;
  var slendro = [293.66, 329.63, 370.0, 440.0, 493.88, 587.33]; // nada pentatonik ala slendro
  var pola = [0, 2, 3, 2, 1, 3, 4, 3, 2, 3, 5, 4, 3, 1, 2, 0];
  function init() {
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; ctx = new AC(); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function nada(f, dur, vol, tipe) {
    var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = tipe || 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function sfx(jenis) {
    if (!nyala || !ctx) return;
    if (jenis === 'klik') nada(880, 0.35, 0.12, 'sine');
    if (jenis === 'benar') { nada(587.33, 0.3, 0.12, 'sine'); setTimeout(function () { nada(880, 0.5, 0.12, 'sine'); }, 130); }
    if (jenis === 'salah') nada(147, 0.5, 0.15, 'triangle');
  }
  function ketuk() {
    nada(slendro[pola[langkah % 16]], 1.1, 0.07);
    if (langkah % 4 === 0) nada(slendro[pola[langkah % 16]] / 2, 1.6, 0.05);
    if (langkah % 16 === 15) { nada(73.4, 4, 0.12, 'sine'); nada(110, 3, 0.05, 'sine'); } // gong
    langkah++;
  }
  function setSuara(on) {
    var tb = document.getElementById('suara');
    if (on && !init()) return;
    nyala = on; clearInterval(timer);
    if (on) timer = setInterval(ketuk, 520);
    tb.setAttribute('aria-pressed', on);
    tb.setAttribute('aria-label', on ? 'Matikan gamelan' : 'Nyalakan gamelan');
    try { localStorage.setItem('thengul-suara', on ? '1' : '0'); } catch (e) {}
  }
  document.getElementById('suara').addEventListener('click', function () { setSuara(!nyala); });
  // Browser menolak suara otomatis: lanjutkan pilihan terakhir pada sentuhan pertama
  var pref = null; try { pref = localStorage.getItem('thengul-suara'); } catch (e) {}
  if (pref === '1') {
    var mulai = function () { setSuara(true); document.removeEventListener('pointerdown', mulai); };
    document.addEventListener('pointerdown', mulai);
  }
  window.ThengulAudio = { sfx: sfx };
})();
