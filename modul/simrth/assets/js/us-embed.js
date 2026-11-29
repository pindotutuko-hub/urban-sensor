/* Mode tanam SIM RTH di dalam aplikasi Urban Sensor (menu "RTH Kota").
   Aktif hanya bila dibuka di iframe dengan ?us=1. Palet disamakan dengan Urban Sensor; header merek,
   tombol bahasa/tema disembunyikan karena sudah ada di aplikasi induk. Navigasi antar-bagian lewat
   postMessage { simrth:'go', view } dan bahasa lewat { simrth:'cfg', lang }. */
(function () {
  var R = document.documentElement, q;
  try { q = new URLSearchParams(location.search); if (q.get('us') !== '1' || window.top === window) return; } catch (e) { return; }
  R.classList.add('us-embed'); R.setAttribute('data-theme', 'light');
  var l0 = q.get('lang'); if (l0 === 'en' || l0 === 'id') { R.lang = l0; try { localStorage.setItem('simrth-lang', l0); } catch (e) { } }
  var css =
    'html.us-embed{--lk-ink:#0f172a;--lk-green:#0f766e;--lk-green-dark:#115e59;--lk-paper:#f5f7fa;--lk-sheet:#ffffff;' +
    '--lk-stone:#64748b;--lk-line:#e2e8f0;--lk-ochre:#f59e0b;--lk-river:#eef6f5;--lk-btn:#0f766e;--lk-btn-hover:#115e59;' +
    '--lk-on-ink:#fff;--lk-footer-bg:#0f172a;--lk-notice-bg:#ecfdf5}' +
    'html.us-embed .site-header,html.us-embed .lk-lang,html.us-embed .lk-mode,html.us-embed .nav-list,html.us-embed .skip{display:none!important}' +
    'html.us-embed body{background:var(--lk-paper)}html.us-embed .site-footer{color:#e2e8f0}';
  var st = document.createElement('style'); st.id = 'us-embed-css'; st.textContent = css; (document.head || R).appendChild(st);
  function setLang(l) { if ((l !== 'en' && l !== 'id') || R.lang === l) return; var b = document.querySelector('.lk-lang button[data-lang="' + l + '"]'); if (b) b.click(); else R.lang = l; }
  function init() {
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data) return;
      if (e.data.simrth === 'cfg') setLang(e.data.lang);
      else if (e.data.simrth === 'go' && /^[a-z-]+$/.test(e.data.view || '')) location.hash = '#' + e.data.view;
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a) return; var h = a.getAttribute('href') || '';
      if (/^https?:/i.test(h) && a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }
    }, true);
    window.addEventListener('hashchange', function () { try { parent.postMessage({ simrth: 'view', view: (location.hash || '#beranda').slice(1) }, location.origin); } catch (e) { } });
    try { parent.postMessage({ simrth: 'ready', view: (location.hash || '#beranda').slice(1) }, location.origin); } catch (e) { }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
