/* SIM RTH — mode tanam untuk wikantiyoso.labkota.com (Peta Kajian › Peta SIM RTH).
   Aktif HANYA bila halaman dibuka di dalam iframe dengan ?embed=1.
   Membuka simrth.labkota.com secara langsung tidak terpengaruh. v20261115b */
(function () {
  var R = document.documentElement, q, PARENT = 'https://wikantiyoso.labkota.com';
  try {
    q = new URLSearchParams(location.search);
    if (q.get('embed') !== '1' || window.top === window) return;
  } catch (e) { return; }

  R.classList.add('wk-embed');
  var t0 = q.get('theme'), l0 = q.get('lang');
  if (t0 === 'dark' || t0 === 'light') R.setAttribute('data-theme', t0);
  if (l0 === 'en' || l0 === 'id') R.lang = l0;

  /* Palet wikantiyoso.labkota.com (hanya warna; data peta RTH/BWP tetap) */
  var css =
    'html.wk-embed{--lk-ink:#2f2a26;--lk-green:#9b2c2c;--lk-green-dark:#7a2222;--lk-paper:#fbf8f4;--lk-sheet:#ffffff;' +
    '--lk-stone:#6c635b;--lk-line:#e7ddd3;--lk-ochre:#c4893a;--lk-river:#f4eee7;--lk-btn:#9b2c2c;--lk-btn-hover:#7a2222;' +
    '--lk-on-ink:#fff;--lk-footer-bg:#4e3f36;--lk-notice-bg:#f6e7e4}' +
    'html.wk-embed[data-theme="dark"]{--lk-ink:#ece4dc;--lk-green:#e7aba4;--lk-green-dark:#efb8b1;--lk-paper:#1c1917;' +
    '--lk-sheet:#24201d;--lk-stone:#b1a69b;--lk-line:#3a332e;--lk-ochre:#e2b45a;--lk-river:#2c2622;--lk-btn:#9b3b35;' +
    '--lk-btn-hover:#b0473f;--lk-on-ink:#1c1917;--lk-footer-bg:#161311;--lk-notice-bg:#3a2826}' +
    /* header merek & tombol bahasa/tema disembunyikan: sudah ada di situs induk */
    'html.wk-embed .site-header,html.wk-embed .lk-lang,html.wk-embed .lk-mode{display:none!important}' +
    'html.wk-embed .site-footer{color:#efe6dd}';
  var st = document.createElement('style'); st.id = 'wk-embed-css'; st.textContent = css;
  (document.head || R).appendChild(st);

  function setLang(l) {
    if ((l !== 'en' && l !== 'id') || R.lang === l) return;
    var b = document.querySelector('.lk-lang button[data-lang="' + l + '"]');
    if (b) b.click(); else R.lang = l;
  }
  function setTheme(t) {
    if ((t !== 'dark' && t !== 'light') || R.getAttribute('data-theme') === t) return;
    var b = document.getElementById('modeBtn');
    if (b) b.click(); else R.setAttribute('data-theme', t);
  }
  function init() {
    window.addEventListener('message', function (e) {
      if (e.origin !== PARENT || !e.data) return;
      if (e.data.simrth === 'cfg') { setTheme(e.data.theme); setLang(e.data.lang); }
      else if (e.data.simrth === 'go' && /^[a-z-]+$/.test(e.data.view || '')) location.hash = '#' + e.data.view;
    });
    /* tautan keluar dibuka di tab baru, bukan di dalam bingkai */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
      var h = a.getAttribute('href') || '';
      if (/^https?:/i.test(h) && a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }
    }, true);
    try { parent.postMessage({ simrth: 'ready' }, PARENT); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
