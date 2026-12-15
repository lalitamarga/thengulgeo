/* Komponen bersama: tabel, kotak contoh, dan tab. */
var UI = {
  tabel: function (h, rows) {
    return '<div class="tbl"><table><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  },
  contoh: function (judul, soal, bahas) {
    return '<details class="contoh"><summary><b>' + judul + '</b> ' + soal + '</summary><div class="bahas"><b>Pembahasan:</b> ' + bahas + '</div></details>';
  },
  catatan: function (j, t) { return '<div class="catatan"><b>' + j + '</b> ' + t + '</div>'; },
  rumus: function (j, t) { return '<div class="rumus"><b>' + j + '</b><span>' + t + '</span></div>'; },
  tabs: function (root, list, after) {
    root.innerHTML = '<div class="tabbar" role="tablist">' + list.map(function (t, i) {
      return '<button role="tab" id="t-' + t.id + '" aria-controls="p-' + t.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '">' + t.judul + '</button>'; }).join('') + '</div>' +
      list.map(function (t, i) { return '<section role="tabpanel" class="panel ukir" id="p-' + t.id + '" aria-labelledby="t-' + t.id + '"' + (i ? ' hidden' : '') + '>' + t.html + '</section>'; }).join('');
    var btn = [].slice.call(root.querySelectorAll('[role=tab]'));
    function pilih(b, fokus) {
      btn.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      if (fokus) { b.focus(); if (window.ThengulAudio) ThengulAudio.sfx('klik'); }
    }
    btn.forEach(function (b, i) {
      b.addEventListener('click', function () { pilih(b, true); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') pilih(btn[(i + 1) % btn.length], true);
        if (e.key === 'ArrowLeft') pilih(btn[(i + btn.length - 1) % btn.length], true);
      });
    });
    if (after) after(function (id) { return document.getElementById('p-' + id); });
    return { pilih: function (id) { pilih(document.getElementById('t-' + id), false); } };
  }
};
