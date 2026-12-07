window.Ui = {
  $: function (s, r) { return (r || document).querySelector(s); },
  esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
  toast: function (msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(Ui._t); Ui._t = setTimeout(function () { t.hidden = true; }, 4500);
  },
  guard: function (roles) {
    var s = Api.load();
    if (!s || !s.user || (roles && roles.indexOf(s.user.vaiTro) < 0)) { location.replace('index.html'); return null; }
    return s;
  },
  pad: function (n) { return String(n).padStart(2, '0'); },
  iso: function (d) { return d.getFullYear() + '-' + Ui.pad(d.getMonth() + 1) + '-' + Ui.pad(d.getDate()); },
  today: function () { return Ui.iso(new Date()); },
  addDay: function (iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return Ui.iso(d); },
  monday: function (iso) { var d = new Date(iso + 'T12:00:00'), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return Ui.iso(d); },
  dm: function (iso) { return iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) : ''; },
  hm: function (s) { return s ? String(s).slice(11, 16) : ''; },
  wd: function (iso) { return ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date(iso + 'T12:00:00').getDay()]; },
  err: function (e) { return (e && e.message) || 'Có lỗi xảy ra.'; }
};
