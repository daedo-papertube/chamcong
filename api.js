(function () {
  var C = window.CONFIG || {}, KEY = 'sx:phien';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save(s) { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) {} }
  function call(fn, args, opt) {
    opt = opt || {};
    if (!C.API_URL) return Promise.reject(new Error('Chưa cài địa chỉ máy chủ trong file config.js.'));
    var s = load();
    return fetch(C.API_URL, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: fn, args: args || [], token: (s && s.token) || '' })
    }).then(function (r) { return r.json(); }, function () {
      throw new Error('Không kết nối được mạng. Thử lại.');
    }).then(function (j) {
      if (!j.ok) {
        var e = new Error(j.error || 'Có lỗi xảy ra.'); e.auth = !!j.auth;
        if (j.auth && !opt.keep) { save(null); location.href = 'index.html'; }
        throw e;
      }
      return j.data;
    });
  }
  window.Api = {
    call: call, load: load, save: save,
    login: function (ma, pin) {
      return call('dangNhap', [ma, pin], { keep: true }).then(function (d) { save({ token: d.token, user: d.user, ca: d.ca, qrGiay: d.qrGiay }); return d; });
    },
    logout: function () { save(null); }
  };
  // Cho các trang phiếu cũ chạy nguyên: google.script.run.withSuccessHandler(...).tenHam(...)
  function runner(ok, fail) {
    return new Proxy({}, { get: function (_, name) {
      if (name === 'withSuccessHandler') return function (f) { return runner(f, fail); };
      if (name === 'withFailureHandler') return function (f) { return runner(ok, f); };
      return function () {
        var a = [].slice.call(arguments);
        call(String(name), a).then(function (d) { if (ok) ok(d); }, function (e) { if (fail) fail(e); });
      };
    } });
  }
  window.google = { script: { run: runner() } };
  window.Ads = { mount: function () {} };
  if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('sw.js'); } catch (e) {} }
})();
