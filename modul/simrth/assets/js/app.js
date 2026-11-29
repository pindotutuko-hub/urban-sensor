/* SIM RTH Kota Malang — Laboratorium Kota dan Permukiman, Universitas Merdeka Malang (2026). */
(function () {
'use strict';
var G = window.SIM_GEO || { bwp: [], rdtr: {}, rthCitra: [], taman: [], tamanPoly: { features: [] } };
var D = document, R = D.documentElement;
var $ = function (s, c) { return (c || D).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); };
var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var lang = function () { return R.lang === 'en' ? 'en' : 'id'; };
var L2 = function (id, en) { return lang() === 'en' ? en : id; };
var nf = function (n, d) { return Number(n).toLocaleString(lang() === 'en' ? 'en-US' : 'id-ID', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };

/* ---------------- Teks EN untuk elemen data-i18n (teks ID ada di HTML) ---------------- */
var EN = {
 skip: 'Skip to content', brandSub: 'Laboratory of Urban and Settlement · Universitas Merdeka Malang',
 nVideo: 'Green Space Video', exVideo: 'Field recordings from the research in city parks and along the Brantas River corridor, linked to their points on the map.', vidTitle: 'Green space video gallery', vidLead: 'Field recordings from the research in city parks and along the Brantas River corridor. "Show on map" opens the card of the recorded site, where the video can also be played.', vidAll: 'All', vidPark: 'Parks & urban forests', vidRiver: 'Brantas River corridor', vidSrc: 'Source: field recordings by the research team of the Laboratory of Urban and Settlement, Universitas Merdeka Malang; played from the Respati Wikantiyoso YouTube channel.', vidOnMap: 'Show on map',
 nHome: 'Home', nMap: 'Green Space Map', nGreen: 'Green City', nData: 'Data & Progress', nCalc: 'Calculator', nStrat: 'Strategy', nAbout: 'About',
 heroAff: 'Green City Management Information System · Laboratory of Urban and Settlement, Architecture Study Program, Universitas Merdeka Malang',
 ctaMap: 'Open the interactive map', ctaAttr: 'Eight Green City attributes',
 st30: 'Minimum green open space as a share of city area (Law 26/2007)', st20: 'Public green open space', st10: 'Private green open space', st6: 'Urban Planning Units (BWP) in Malang\'s detailed spatial plan',
 explore: 'Explore SIM RTH', exMap: 'Interactive map by BWP: Master Plan maps, 81 city parks and urban forests, imagery, spatial-pattern plans and Street View.',
 exGreen: 'The eight Green City attributes that frame the information system.', exData: 'Green space needs per BWP and district, park inventory and data import.',
 exCalc: 'Check public and private green space against the 20% and 10% targets.', exStrat: 'Seven steps toward 30% green open space through the Green City attributes.',
 exAbout: 'Research background, site history, map method notes and sources.', aboutSim: 'About the Green City information system',
 mapTitle: 'Interactive green open space map of Malang', mapLead: 'Select a BWP to see its Master Plan map, green space from imagery and its spatial-pattern plan. Overlay the plans on the base map, open a park\'s sheet, or see the place through Google Street View.',
 sBase: 'Base map', bSat: 'Imagery', bNone: 'Plain', sLayers: 'Layers', lBwp: 'BWP boundaries', lPlaces: 'City parks & urban forests (81)', lRth: 'Green space from imagery (team)', indik: 'indicative',
 lBatas: 'RBI/BIG boundaries', lRthBig: 'Green space from BIG/team', notLoaded: 'not loaded', sMp: 'Green Open Space Master Plan by BWP', mpAll: 'All BWPs',
 sRdtr: 'Spatial pattern plan (RDTR)', rdtrNone: '— not shown —', rdtrAll: 'Malang RDTR 2024–2044 (whole city)', opacity: 'Opacity', sBwp: 'Urban Planning Units',
 wholeCity: 'Whole city', sImport: 'Load boundary & green-space data', dropTxt: 'Drop a file here: shapefile (.zip) or GeoJSON. Files are processed in this browser only, not uploaded.',
 impBatas: 'RBI/BIG boundaries', impRth: 'Green space (BIG/team)', lensMp: 'Green Space Master Plan', lensCitra: 'Green space on imagery', lensRdtr: 'RDTR spatial pattern plan',
 bpZoom: 'Enlarge image', bpOverlay: 'Overlay on map', bpSV: 'Street View at BWP centre ↗',
 cmpTitle: 'Imagery and green space: slide to compare', cmpLead: 'Satellite imagery of Malang (left) and the same imagery with the team\'s green-space patches (right). Drag the ochre line to see where green space lies.',
 cmpSrc: 'Source: SIM RTH team analysis, Laboratory of Urban and Settlement (PTUPT research 2018–2020), on satellite imagery.', cmpL: 'Imagery', cmpR: 'Imagery + green space',
 placesTitle: 'City parks and urban forests', placesLead: 'The 81 sites in the map annexes of the 2016 Malang Mayoral Decree on City Parks, Urban Forests and Green Belts. Areas are computed from the polygons on each sheet. The Street View button opens Google Street View at the park to show what the space is like. Wikimedia Commons photos are credited with photographer and licence.',
 plSearch: 'Search parks…', more: 'Show more', galTitle: 'Map gallery', galLead: 'Original maps from planning documents are shown as map frames only. Title blocks were removed and sources are given in the captions. Click an image to zoom and pan.',
 attrTitle: 'The eight Green City attributes', attrSrc: 'Eight-attribute framework: Green City Development Programme (P2KH), Ministry of Public Works (2011). Icons redrawn for this site.',
 dataTitle: 'Green open space needs and progress', needTitle: 'Green space needs by BWP',
 needLead: 'Needs are computed from BWP area: at least 30% green open space, made up of 20% public and 10% private (Law 26/2007). The parks & urban forests column sums the 81 sites in the 2016 decree. It excludes road green belts, river and rail setbacks, public cemeteries, sports fields and private green space, so it is not total public green space.',
 needSrc: 'BWP area: computed from the BWP boundaries in the Malang Green Open Space Master Plan maps (RBI base), about 111.4 km² in total (Master Plan Table 3.1: 110.97 km²; BPS: 110.06 km²).',
 mpTitle: 'Existing green space by BWP in the Green Space Master Plan (2012)', mpLead: 'Summary of existing green open space in the Malang Green Open Space Master Plan 2012–2032 (Chapter II), including river, rail and power-line setbacks. Most river setbacks were then open land or scrub rather than landscaped green space.', mpSrc: 'Source: Malang Green Open Space Master Plan 2012–2032, Tables 2.1–2.8 (2012 sub-district questionnaires, 2012 QuickBird imagery and the 2011 RDTRK of each BWK) and Table 3.1 (BWK area).',
 kecTitle: 'Green space needs by district', kecSrc: 'District area: BPS Kota Malang (110.06 km² in total). Recorded public green space by district: processed from the Malang Green Open Space Master Plan in the PTUPT Year 1 Final Report (2018), Table 2. Excludes river, rail and power-line setbacks.',
 invTitle: 'Inventory of city parks and urban forests', invSearch: 'Search by name…', tpl: 'Download CSV template', impCsv: 'Import CSV / JSON', exp: 'Export JSON', reset: 'Restore default data',
 invNote: 'Template columns: id, nama (name), kategori (taman / hutan / jalur / perumahan / lainnya), bwp (utara / timurlaut / barat / tengah / timur / tenggara), kelurahan, kepemilikan (publik / privat), luas_m2, lat, lng, sumber, tahun. Comma or semicolon separated; decimals may use a comma. Imported rows are added to the default data and counted in the tables and calculator.',
 calcTitle: 'Green open space calculator', calcLead: 'Enter the area and green space to see progress against the public 20%, private 10% and total 30% targets.',
 cScope: 'Area', cArea: 'Area (ha)', cPub: 'Public green space (ha)', cPubH: 'City parks, urban forests, road green belts, river/rail setbacks, cemeteries, sports fields.',
 cPrv: 'Private green space (ha)', cPrvH: 'House yards, office/shop grounds, roof gardens.', cFill: 'Fill from loaded data',
 stratTitle: 'Strategy toward 30% green open space', aboutTitle: 'About the Green City site', histTitle: 'SIM RTH history', later: 'to follow',
 arsipCap: 'Archive: the "BWP Map" page on simgreencity.com (2018 version).', methTitle: 'Map method notes', refTitle: 'Works cited', refNote: 'Full reference list to follow.',
 creditTitle: 'Image and base-map sources',
 ecoTitle: 'Green City and Eco² City: comparing concept with concept', ecoSrc: 'Source: summarised from Wikantiyoso (in preparation), Table 5.1, based on Berg et al. (1989), Gordon (1990), Beatley (2000), Lehmann (2010) and Suzuki et al. (2010).',
 pilTitle: 'A climate-resilient Green–Eco² City synthesis framework', pilLead: 'Green and blue spaces are treated as ecological infrastructure: protected for their ecological value and valued for their measurable economic and climate performance. Four pillars work in a cycle: data shows the problem, simulation tests alternatives, governance ensures decisions are taken and funded, and design criteria deliver them on the ground.',
 roadTitle: 'Roadmap for institutionalising the green city in national policy, 2007–2045', roadSrc: 'Source: Wikantiyoso (in preparation), Chapter 6 and Figure 6.3.',
 hbTitle: 'From green-space substitution to blue-green infrastructure: the Brantas buffer zone', hb1: 'Mean surface temperature: Kayutangan corridor versus Brantas buffer zone (100 points, 300 readings)', hb2: 'Mean surface-temperature drop in the CFD blue-space scenario (range 0.7–5.2 °C, 8 points)', hb3: 'Public space, riparian vegetation, corridor tree rows and blue space combined (40 points; up to −8.1 °C)', hb4: 'Largest contribution: continuous corridor tree rows; blue space adds about 1.5 °C',
 hierTitle: 'Hierarchy of UHI-mitigation effectiveness for tropical cities', hbSrc: 'Sources: Wikantiyoso et al. (2026); Aini et al. (2025); summarised from Wikantiyoso (in preparation), Sections 8.6 and 11.5. Blue space and small weirs require hydro-ecological study and an environmental impact assessment first.',
 resEyebrow: 'The research behind SIM RTH', resFollowT: 'Follow-up publications (2019–2026)', resFollowL: 'The research continued in papers on the Green City MIS for the Brantas riverbanks, green-space control in housing development, detection of potential green space from Landsat 8 imagery, green-space patterns in Indonesian cities, and urban microclimate and heat islands.', refTitle2: 'References', refClassic: 'Earlier works cited in the original site text', resStages: 'Research stages', resFeat: 'SIM Green City feature groups',
 resFeatLead: 'Features derive from the 8 Green City attributes, grouped into physical (spatial) and non-physical (non-spatial) attributes. Each group includes a Q&A feature. Status shows what this 2026 version already offers.',
 resPub: 'First-year publication outputs (2018)', resSrc: 'Source: Year 1 Final Report and Executive Summary, PTUPT 2018, Web-based SIM Green City Engineering (Universitas Merdeka Malang, November 2018).',
 evTitle: 'Evaluation of strategies toward 30% green space in Malang (2018 policy review)',
 evLead: 'The Green City Development Programme (P2KH) sets eight strategies toward 30% green space. The team\'s 2018 policy review assessed the city government\'s commitment, action plans and implementation. Malang was judged to be on the right track, with some notes on implementation.',
 evSrc: 'Source: review of Malang green-space policy, PTUPT Year 1 Final Report (2018), Table 9. Click a row to read the notes.',
 yardTitle: 'Private green space rules: house yards and building grounds', yardLead: 'Private green space (10%) is the responsibility of businesses, institutions and individuals, and is controlled through spatial-use permits. The Malang Green Open Space Master Plan sets the minimums below. Enter a plot size to see the rule.',
 yType: 'Land type', yArea: 'Plot area (m²)', yardSrc: 'Source: yard green-space provisions in the Malang Green Open Space Master Plan 2012–2032, as summarised in the PTUPT Year 1 Final Report (2018); Home Affairs Ministerial Regulation No. 1/2007, Article 9.', footAff: 'Architecture Study Program, Faculty of Engineering, Universitas Merdeka Malang',
 vChart: 'Chart', vTable: 'Table',
 contact: 'Contact', city: 'Malang, East Java, Indonesia', links: 'Links', prodi: 'UNMER Architecture Study Program', footNote: 'Output of PTUPT research 2018–2020'
};
var ID = {};
$$('[data-i18n]').forEach(function (el) { ID[el.getAttribute('data-i18n')] = el.innerHTML; });
$$('[data-i18n-ph]').forEach(function (el) { ID['ph:' + el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder'); });
var T = function (k) { return lang() === 'en' ? (EN[k] || ID[k] || k) : (ID[k] || EN[k] || k); };

function applyLang() {
 $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); el.innerHTML = lang() === 'en' ? (EN[k] || ID[k]) : ID[k]; });
 $$('[data-i18n-ph]').forEach(function (el) { var k = el.getAttribute('data-i18n-ph'); el.setAttribute('placeholder', lang() === 'en' ? (EN[k] || ID['ph:' + k]) : ID['ph:' + k]); });
 $$('.lk-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang() ? 'true' : 'false'); });
 $('#modeBtn').setAttribute('aria-label', R.getAttribute('data-theme') === 'dark' ? L2('Mode terang', 'Light mode') : L2('Mode gelap', 'Dark mode'));
 D.title = L2('SIM RTH Kota Malang · Laboratorium Kota dan Permukiman', 'SIM RTH Malang · Laboratory of Urban and Settlement');
 renderAll();
}
$$('.lk-lang button').forEach(function (b) {
 b.addEventListener('click', function () { R.lang = b.getAttribute('data-lang'); store.set('simrth-lang', R.lang); applyLang(); });
});
$('#modeBtn').addEventListener('click', function () {
 var t = R.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
 R.setAttribute('data-theme', t); store.set('lk-theme', t); applyLang();
});

/* ---------------- Data dasar ---------------- */
var BWP_COL = { utara: '#5b8e7d', timurlaut: '#8a6fa8', barat: '#4d7ea8', tengah: '#9a9f34', timur: '#c0843d', tenggara: '#b56b84' };
var BWP = {}; G.bwp.forEach(function (b) { BWP[b.id] = b; });
var BWP_IDS = G.bwp.map(function (b) { return b.id; });
var BWP_DESC = {
 utara: ['Kecamatan Lowokwaru dan sebagian Blimbing; kawasan pendidikan tinggi dan permukiman.', 'Lowokwaru and part of Blimbing; higher-education and residential areas.'],
 timurlaut: ['Sebagian besar Kecamatan Blimbing; Terminal Arjosari dan koridor Jl. Raden Intan.', 'Mostly Blimbing district; Arjosari terminal and the Jl. Raden Intan corridor.'],
 barat: ['Sebagian Kecamatan Sukun dan Lowokwaru; kawasan Dieng, Langsep, dan Merjosari.', 'Parts of Sukun and Lowokwaru; the Dieng, Langsep and Merjosari areas.'],
 tengah: ['Kecamatan Klojen; pusat kota, kawasan heritage Ijen, Kayutangan, dan dua alun-alun.', 'Klojen district; the city centre, the Ijen and Kayutangan heritage areas and both alun-alun.'],
 timur: ['Kecamatan Kedungkandang bagian utara; Madyopuro, Sawojajar, dan Velodrome.', 'Northern Kedungkandang; Madyopuro, Sawojajar and the Velodrome.'],
 tenggara: ['Kecamatan Kedungkandang bagian selatan dan sebagian Sukun; kawasan Gadang, Buring, dan Wonokoyo.', 'Southern Kedungkandang and part of Sukun; the Gadang, Buring and Wonokoyo areas.']
};
var KEC = [['Kedungkandang', 39.89], ['Sukun', 20.97], ['Klojen', 8.83], ['Blimbing', 17.77], ['Lowokwaru', 22.60]];
/* RTH publik tercatat per kecamatan (m²): jalur hijau, taman kota, taman lingkungan, lain-lain. Laporan Akhir PTUPT 2018, Tabel 2 (dari Master Plan RTH). */
var KEC_RTH = { Klojen: [20635, 259715, 63180, 98455], Blimbing: [10588, 4075, 16306, 165463], Sukun: [12467, 77858, 14272, 276940], Lowokwaru: [26479, 7718, 9942, 107871], Kedungkandang: [8900, 16670, 27733, 77925] };
var CAT = {
 taman: ['Taman kota', 'City park', '#2f8f46'], hutan: ['Hutan kota', 'Urban forest', '#1d6b3a'], jalur: ['Taman median / jalur hijau', 'Median park / green belt', '#7fae3e'],
 perumahan: ['Taman perumahan', 'Housing-estate park', '#4fa37a'], lainnya: ['Lainnya', 'Other', '#8a9a8d']
};
var catName = function (c) { var x = CAT[c] || CAT.lainnya; return lang() === 'en' ? x[1] : x[0]; };
var bwpName = function (id) { return BWP[id] ? BWP[id].nama : (id || '—'); };

var PHOTOS = {
 '7df42c70': { file: 'Malang_Malabar_City_Forest.jpg', by: 'BurningHill', lic: 'CC BY-SA 4.0', year: 2022 },
 '3a3e566f': { file: 'Tugu_Malang.jpg', by: 'Annisa Alwita (Flickr)', lic: 'CC BY-SA 2.0', year: 2008 },
 '5d547921': { file: 'Alun-Alun_Kota_Malang_-_panoramio.jpg', by: 'Rudi M (Panoramio)', lic: 'CC BY-SA 3.0', year: 2015 }
};
var SURVEY = {
 '3a3e566f': ['survei-alun-tugu', 'Lokasi Taman Alun-Alun Tugu, Kertanegara, Trunojoyo, dan Ronggowarsito.', 'Location of Alun-Alun Tugu, Kertanegara, Trunojoyo and Ronggowarsito parks.'],
 'f4cb9afd': ['survei-alun-tugu', 'Lokasi Taman Alun-Alun Tugu, Kertanegara, Trunojoyo, dan Ronggowarsito.', 'Location of Alun-Alun Tugu, Kertanegara, Trunojoyo and Ronggowarsito parks.'],
 'fe21c4e8': ['survei-alun-tugu', 'Lokasi Taman Alun-Alun Tugu, Kertanegara, Trunojoyo, dan Ronggowarsito.', 'Location of Alun-Alun Tugu, Kertanegara, Trunojoyo and Ronggowarsito parks.'],
 '6e22ea41': ['survei-alun-tugu', 'Lokasi Taman Alun-Alun Tugu, Kertanegara, Trunojoyo, dan Ronggowarsito.', 'Location of Alun-Alun Tugu, Kertanegara, Trunojoyo and Ronggowarsito parks.'],
 '91f5fed0': ['survei-slamet', 'Kondisi eksisting Taman Slamet pasca penataan.', 'Taman Slamet after redevelopment.'],
 '0aee7184': ['survei-kendedes', 'Taman ikon pintu masuk kota; lebih berfungsi estetis dan ekologis dengan akses publik minimal. Perubahan ruang lunak menjadi ruang aktivitas relatif kecil, kurang dari 10%, dengan perkerasan paving stone dan rabat beton hanya untuk jalur akses.', 'City-gateway icon park, mainly aesthetic and ecological with minimal public access. Less than 10% of soft space was converted to hard activity space, with paving stone and concrete used only for access paths.'],
 '6b5941f0': ['survei-wilis', 'Taman lingkungan; kondisi tidak terawat.', 'Neighbourhood park; poorly maintained.'],
 '31ab3d68': ['survei-riau', 'Taman lingkungan; kondisi tidak terawat.', 'Neighbourhood park; poorly maintained.'],
 '535dac84': ['survei-cidurian', 'Pasca penataan: ruang publik (RTNH) memakai paving berpori sehingga tetap meresapkan air hujan.', 'After redevelopment: the public hard space uses porous paving, so rainwater still infiltrates.'],
 'e6a1373c': ['survei-dempo', 'Penataan melalui CSR SMA Dempo; ruang publik (RTNH) memakai material tidak berpori.', 'Redeveloped through CSR by SMA Dempo; the public hard space uses non-porous material.']
};
var photoUrl = function (p, w) { return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(p.file) + '?width=' + (w || 640); };
var photoPage = function (p) { return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file); };
var svUrl = function (lat, lng) { return 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' + lat + ',' + lng; };
var gmUrl = function (lat, lng) { return 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng; };

/* Inventaris: bawaan dari 81 lembar SK + baris impor (disimpan di peramban) */
var BASE_INV = G.taman.map(function (t) {
 return { id: t.id, nama: t.nama, kategori: t.kategori, bwp: t.bwp, kelurahan: '', kepemilikan: 'publik', luas_m2: t.luas_m2, lat: t.lat, lng: t.lng, sumber: 'SK Wali Kota Malang 2016' + (t.lampiran ? ', Lamp. ' + t.lampiran : ''), tahun: 2016, _base: true, ditandai: t.ditandai };
});
var EXTRA = [];
try { EXTRA = JSON.parse(store.get('simrth-extra') || '[]') || []; } catch (e) { EXTRA = []; }
/* Impor inventaris di peramban tidak lagi disediakan; data impor lama tidak dihitung. */
try { if (EXTRA.length) store.set('simrth-extra', '[]'); } catch (e) { }
EXTRA = [];
var inv = function () { return BASE_INV.concat(EXTRA); };
var sumBy = function (rows, f) { return rows.reduce(function (s, r) { return s + (f(r) || 0); }, 0); };

/* ---------------- Router ---------------- */
var VIEWS = ['beranda', 'peta', 'kota-hijau', 'data', 'video', 'kalkulator', 'strategi', 'tentang'];
var map = null, mapReady = false;
function route() {
 var h = (location.hash || '').replace('#', '');
 var v = VIEWS.indexOf(h) >= 0 ? h : 'beranda';
 $$('.view').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-view') === v); });
 $$('.nav-list a').forEach(function (a) { if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
 if (h && VIEWS.indexOf(h) >= 0) window.scrollTo(0, 0);
 if (v === 'peta') { initMap(); rdtrFsCtl(); setTimeout(function () { map && map.invalidateSize(); }, 60); }
}
window.addEventListener('hashchange', route);

/* ---------------- Hero: siluet kota dari batas BWP ---------------- */
function proj(lng, lat, bb, W, H) {
 var kx = Math.cos(lat * Math.PI / 180);
 var sx = W / ((bb[2] - bb[0]) * kx), sy = H / (bb[3] - bb[1]); var s = Math.min(sx, sy);
 var ox = (W - (bb[2] - bb[0]) * kx * s) / 2, oy = (H - (bb[3] - bb[1]) * s) / 2;
 return [ox + (lng - bb[0]) * kx * s, oy + (bb[3] - lat) * s];
}
function renderHero() {
 var el = $('#heroArt'); if (!el || !G.bwp.length) return;
 var bb = [999, 999, -999, -999];
 G.bwp.forEach(function (b) { b.ring.forEach(function (p) { bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.min(bb[1], p[1]); bb[2] = Math.max(bb[2], p[0]); bb[3] = Math.max(bb[3], p[1]); }); });
 var W = 520, H = 600, out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Kota Malang">';
 G.bwp.forEach(function (b) {
  var d = b.ring.map(function (p, i) { var q = proj(p[0], p[1], bb, W, H); return (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join('') + 'Z';
  out += '<path class="bwp" d="' + d + '"><title>BWP ' + esc(b.nama) + '</title></path>';
 });
 (G.tamanPoly.features || []).forEach(function (f) {
  f.geometry.coordinates.forEach(function (poly) {
   var d = poly[0].map(function (p, i) { var q = proj(p[0], p[1], bb, W, H); return (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join('') + 'Z';
   out += '<path class="rthp" d="' + d + '"/>';
  });
 });
 G.taman.forEach(function (t) {
  var q = proj(t.lng, t.lat, bb, W, H);
  var r = Math.max(2.2, Math.min(9, Math.sqrt(t.luas_m2) / 22));
  out += '<circle class="pin" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + r.toFixed(1) + '" opacity=".85"><title>' + esc(t.nama) + '</title></circle>';
 });
 G.bwp.forEach(function (b) {
  var c = ringCentroid(b.ring), q = proj(c[0], c[1], bb, W, H);
  out += '<text class="lbl" x="' + q[0].toFixed(0) + '" y="' + q[1].toFixed(0) + '" text-anchor="middle">' + esc(b.nama.replace('Malang ', '')) + '</text>';
 });
 out += '</svg><span class="hero-cap">' + L2('81 taman kota &amp; hutan kota di 6 BWP', '81 city parks &amp; urban forests in 6 BWPs') + '</span>';
 el.innerHTML = out;
 $$('#heroArt .bwp').forEach(function (p, i) { p.style.cursor = 'pointer'; p.addEventListener('click', function () { location.hash = '#peta'; setTimeout(function () { selectBwp(G.bwp[i].id, true); }, 300); }); });
}
function ringCentroid(r) {
 var a = 0, x = 0, y = 0;
 for (var i = 0; i < r.length - 1; i++) { var c = r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; a += c; x += (r[i][0] + r[i + 1][0]) * c; y += (r[i][1] + r[i + 1][1]) * c; }
 return [x / (3 * a), y / (3 * a)];
}

/* ---------------- 8 atribut ---------------- */
var ICON = {
 plan: '<rect x="8" y="8" width="32" height="32" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M8 20h32M20 8v32M28 28h6v6h-6z" fill="none" stroke="currentColor" stroke-width="2.4"/>',
 open: '<circle cx="18" cy="20" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="31" cy="24" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 29v11M31 31v9M8 40h32" stroke="currentColor" stroke-width="2.4" fill="none"/>',
 comm: '<circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="32" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M7 38c0-7 4-12 9-12s9 5 9 12M23 38c0-7 4-12 9-12s9 5 9 12" fill="none" stroke="currentColor" stroke-width="2.4"/>',
 bldg: '<path d="M10 40V18l14-9 14 9v22z" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 40V28h12v12M14 18c6-4 14-4 20 0" fill="none" stroke="currentColor" stroke-width="2.4"/>',
 energy: '<path d="M26 6 12 27h11l-3 15 16-23H25z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>',
 water: '<path d="M24 7c7 10 12 16 12 22a12 12 0 0 1-24 0c0-6 5-12 12-22z" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 30a6 6 0 0 0 6 6" fill="none" stroke="currentColor" stroke-width="2.4"/>',
 waste: '<path d="M24 8l6 10h-5M24 8l-6 10M37 30l-5 9-5-9h4M11 30l5 9h6M24 8 18 18M30 18l7 12M18 39h-7l5-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>',
 trans: '<rect x="9" y="12" width="30" height="20" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M9 24h30M16 32v5M32 32v5" stroke="currentColor" stroke-width="2.4"/><circle cx="16" cy="28" r="1.8" fill="currentColor"/><circle cx="32" cy="28" r="1.8" fill="currentColor"/>'
};
var ATTR = [
 { ic: 'plan', n: 'Green Planning and Design', id: 'Perencanaan dan perancangan kota yang ramah lingkungan', en: 'Environmentally sound urban planning and design',
  tid: '<p>Dalam rangka mewujudkan kota hijau, salah satu upaya yang dilaksanakan Kementerian Pekerjaan Umum bersama pemerintah daerah adalah mengadopsi pendekatan kota hijau sebagai metafora pembangunan berkelanjutan yang lebih berorientasi pada peningkatan kualitas lingkungan permukiman/hunian di kawasan perkotaan. Dengan demikian, kerangka program pengembangan kota hijau dapat digunakan sebagai kerangka dasar dalam menyusun kebijakan perencanaan, perancangan, serta pemanfaatan ruang kota.</p><p>Penataan ruang sebagai matra spasial pembangunan merupakan alat untuk mengoordinasikan pembangunan perkotaan secara berkelanjutan. Sesuai amanat Pasal 3 Undang-Undang Nomor 26 Tahun 2007 tentang Penataan Ruang, perlu diwujudkan pengembangan kawasan perkotaan dengan memperhatikan keharmonisan antara lingkungan alam dan lingkungan buatan. Kota Hijau adalah kota ramah lingkungan yang memanfaatkan sumber daya air dan energi secara efektif dan efisien, mengurangi limbah, menerapkan sistem transportasi terpadu, menjamin kesehatan lingkungan, serta menyinergikan lingkungan alamiah dan buatan, berdasarkan perencanaan dan perancangan kota yang berpihak pada prinsip-prinsip pembangunan berkelanjutan (Lundqvist, 2007).</p>',
  ten: '<p>To realise the green city, one effort by the Ministry of Public Works together with local governments has been to adopt the green city as a metaphor for sustainable development oriented toward better residential environments in urban areas. The green city programme can thus serve as a basic framework for urban planning, design and land-use policy.</p><p>Spatial planning, as the spatial dimension of development, is a tool for coordinating sustainable urban development. Under Article 3 of Law No. 26 of 2007 on Spatial Planning, urban development must keep the natural and built environments in harmony. A Green City is an environmentally friendly city that uses water and energy effectively and efficiently, reduces waste, applies integrated transport, safeguards environmental health and brings natural and built environments together, based on planning and design that follow the principles of sustainable development (Lundqvist, 2007).</p>' },
 { ic: 'open', n: 'Green Open Space', id: 'Ketersediaan ruang terbuka hijau', en: 'Provision of green open space', link: true,
  tid: '<p>Kebijakan penyediaan dan pemanfaatan ruang untuk pengembangan RTH di Kota Malang bertujuan menjaga kelestarian dan keseimbangan ekosistem perkotaan yang meliputi unsur lingkungan sosial dan budaya. Penyediaan dan pemanfaatan fungsi RTH merupakan upaya memperbaiki dan menjaga iklim mikro, nilai estetika, resapan air tanah, serta keseimbangan dan harmoni lingkungan fisik kota. Perencanaan RTH Kota Malang memperhatikan pola pergerakan kota yang membentuk pola ruang kota.</p><p>RTH berperan penting meningkatkan kualitas lingkungan kota: pengendalian polusi (udara, tanah, suara), konservasi air, pencegahan longsor, pemurnian atmosfer, pengendalian iklim mikro, serta peningkatan kualitas hidup melalui efek psikologis dan sanogenik (Badiu et al., 2016). Menurut Manea (2014), RTH berdasarkan lingkup dan jenis aktivitasnya dibedakan menjadi <i>public green areas</i> (taman, koridor jalan utama, taman nasional, hutan kota), <i>green areas with limited access</i> (lapangan olahraga, kebun milik swasta/publik), dan <i>specialized green areas</i> (taman botani, taman zoologi, pemakaman).</p>',
  ten: '<p>Malang\'s policy on providing and using space for green open space aims to sustain the balance of the urban ecosystem, including its social and cultural elements. Green space improves and maintains the microclimate, aesthetic value and groundwater recharge, and the balance and harmony of the city\'s physical environment. Green-space planning in Malang takes account of the movement patterns that shape the city\'s spatial structure.</p><p>Green space improves urban environmental quality: it controls air, soil and noise pollution, conserves water, prevents landslides, purifies the air, moderates the microclimate and improves quality of life through psychological and sanogenic effects (Badiu et al., 2016). Manea (2014) distinguishes public green areas (parks, main road corridors, national parks, urban forests), green areas with limited access (sports fields, private or public gardens) and specialised green areas (botanical and zoological gardens, cemeteries).</p>' },
 { ic: 'comm', n: 'Green Community', id: 'Peningkatan peran masyarakat sebagai komunitas kota hijau', en: 'A stronger role for citizens as a green-city community',
  tid: '<p>Partisipasi masyarakat adalah pendekatan pembangunan perkotaan yang menempatkan masyarakat urban sebagai subjek pembangunan (Rasoolimanesh &amp; Jaafar, 2011). Masyarakat perkotaan merupakan sumber daya potensial yang memiliki sumber daya keuangan dan kompetensi dalam pembangunan perkotaan (Wikantiyoso &amp; Suhartono, 2018). Isu krusialnya adalah bagaimana meningkatkan partisipasi pemangku kepentingan dalam seluruh proses pembangunan kota: perencanaan, perancangan kebijakan, implementasi, dan evaluasi.</p><p>Peran pemangku kepentingan dalam pembangunan kota partisipatif dapat berjalan baik dengan: (1) melembagakan proses partisipasi masyarakat; (2) menyosialisasikan partisipasi masyarakat; (3) menetapkan jalur dan simpul partisipasi; (4) menggali dan mempertimbangkan nilai serta kearifan lokal; dan (5) mengadopsi praktik baik dari keberhasilan pembangunan di tempat lain. Partisipasi melalui pemberdayaan sumber daya manusia di perkotaan menjadi signifikan dalam pembangunan berkelanjutan (Hidenori, 2006).</p>',
  ten: '<p>Community participation places urban residents as the subjects of development (Rasoolimanesh &amp; Jaafar, 2011). Urban communities are a potential resource with financial means and competence in urban development (Wikantiyoso &amp; Suhartono, 2018). The crucial issue is how to increase stakeholder participation across the whole process: planning, policy design, implementation and evaluation.</p><p>Stakeholders can take part effectively by (1) institutionalising participation; (2) promoting participation; (3) establishing channels and nodes of participation; (4) exploring and considering local values and wisdom; and (5) adopting good practice from successful development elsewhere. Participation through human-resource empowerment is significant for sustainable development (Hidenori, 2006).</p>' },
 { ic: 'bldg', n: 'Green Building', id: 'Bangunan hemat energi dan energi terbarukan', en: 'Energy-efficient buildings and renewable energy', shared: 4,
  tid: '<p>Pembangunan berkelanjutan didefinisikan sebagai pembangunan yang memenuhi kebutuhan masa kini tanpa mengurangi kemampuan generasi mendatang untuk memenuhi kebutuhan mereka sendiri (Blowers, 1997). Pengertian tersebut mengisyaratkan tiga konsep kunci: pengembangan, kebutuhan, dan generasi masa depan. Blowers (1997) lebih jauh menguraikan bahwa pembangunan berkelanjutan bertujuan melindungi sumber daya alam, mengembangkan lingkungan binaan, menjaga kualitas lingkungan, mewujudkan kesetaraan sosial, dan meningkatkan partisipasi.</p><p>Pada tingkat operasional, konsep pembangunan berkelanjutan masih menuntut prasyarat penyelarasan dalam perencanaan, perancangan, implementasi, dan pengendalian. Untuk bangunan, hal ini berarti rancangan yang hemat energi dan air, memakai energi terbarukan, serta menghijaukan bangunan dengan atap hijau dan dinding hijau.</p>',
  ten: '<p>Sustainable development meets present needs without compromising the ability of future generations to meet their own (Blowers, 1997). The definition implies three key concepts: development, needs and future generations. Blowers (1997) adds that sustainable development aims to protect natural resources, develop the built environment, maintain environmental quality, achieve social equity and increase participation.</p><p>At the operational level, sustainability still requires alignment across planning, design, implementation and control. For buildings this means designs that save energy and water, use renewable energy, and green the building with green roofs and green walls.</p>' },
 { ic: 'energy', n: 'Green Energy', id: 'Pengelolaan konsumsi energi yang efisien dan berkelanjutan', en: 'Efficient and sustainable energy use',
  tid: '<p>Pembangunan berkelanjutan merupakan isu sentral dalam pembangunan perkotaan di era global. Kesinambungan pembangunan memiliki dimensi yang sangat luas, meliputi tiga aspek utama, yaitu lingkungan, ekonomi, dan sosial budaya (Newman &amp; Jennings, 2008). Munculnya inisiatif bersama di kota-kota berkelanjutan merupakan respons terhadap dampak urbanisasi yang bermasalah, perbaikan pembangunan ekonomi, dan degradasi lingkungan perkotaan yang memicu perubahan iklim (Trip, 2007).</p><p>Atribut ini mencakup efisiensi konsumsi energi di bangunan, penerangan jalan, dan transportasi, serta pemanfaatan sumber energi terbarukan.</p>',
  ten: '<p>Sustainable development is a central issue for cities in the global era. It spans three main dimensions: environmental, economic and socio-cultural (Newman &amp; Jennings, 2008). Joint initiatives in sustainable cities respond to problematic urbanisation, economic restructuring and urban environmental degradation that drives climate change (Trip, 2007).</p><p>This attribute covers efficient energy use in buildings, street lighting and transport, and the use of renewable energy sources.</p>' },
 { ic: 'water', n: 'Green Water', id: 'Pengelolaan air yang efektif dan berkelanjutan', en: 'Effective and sustainable water management',
  tid: '<p>Atribut ini mencakup efisiensi pemanfaatan air, peningkatan resapan air hujan, pengelolaan drainase berwawasan lingkungan, serta perlindungan sempadan sungai. Bagi Kota Malang, koridor sungai seperti Brantas dan Amprong berperan ganda sebagai RTH dan sistem tata air kota.</p><p><a href="#strategi">Lihat zona penyangga hijau-biru DAS Brantas ›</a></p><p>Telaah kebijakan memperlihatkan bahwa atribut ini adalah atribut sistem yang menuntut koordinasi lintas sektor, standar teknis, dan investasi infrastruktur, sehingga tertinggal dibanding atribut ruang. Prinsip "satu sistem" dalam Eco² City relevan untuk memperkuatnya.</p>',
  ten: '<p>This attribute covers efficient water use, better rainwater infiltration, environmentally sound drainage and the protection of river setbacks. In Malang, river corridors such as the Brantas and Amprong serve both as green open space and as part of the city\'s water system.</p><p><a href="#strategi">See the Brantas blue-green buffer zone ›</a></p><p>The policy review shows this is a system attribute that needs cross-sector coordination, technical standards and infrastructure investment, so it lags behind the spatial attributes. The Eco² City "one-system" principle is relevant for strengthening it.</p>' },
 { ic: 'waste', n: 'Green Waste', id: 'Pengelolaan limbah dengan prinsip 3R', en: 'Waste management under the 3R principle',
  tid: '<p>Atribut ini menekankan pengurangan (<i>reduce</i>), penggunaan kembali (<i>reuse</i>), dan daur ulang (<i>recycle</i>) sampah dan limbah, mulai dari rumah tangga melalui bank sampah dan pengomposan hingga pengelolaan di tingkat kota.</p><p>Telaah kebijakan memperlihatkan bahwa atribut ini adalah atribut sistem yang menuntut koordinasi lintas sektor, standar teknis, dan investasi infrastruktur, sehingga tertinggal dibanding atribut ruang. Prinsip "satu sistem" dalam Eco² City relevan untuk memperkuatnya.</p>',
  ten: '<p>This attribute stresses reducing, reusing and recycling solid waste, from households through waste banks and composting up to city-level management.</p><p>The policy review shows this is a system attribute that needs cross-sector coordination, technical standards and infrastructure investment, so it lags behind the spatial attributes. The Eco² City "one-system" principle is relevant for strengthening it.</p>' },
 { ic: 'trans', n: 'Green Transportation', id: 'Sistem transportasi yang ramah lingkungan dan berkelanjutan', en: 'Environmentally friendly and sustainable transport',
  tid: '<p>Atribut ini mencakup angkutan umum massal, jalur pejalan kaki dan sepeda yang nyaman dan teduh, serta pengurangan ketergantungan pada kendaraan pribadi. Jalur hijau dan median jalan sekaligus menjadi bagian dari RTH kota.</p><p>Telaah kebijakan memperlihatkan bahwa atribut ini adalah atribut sistem yang menuntut koordinasi lintas sektor, standar teknis, dan investasi infrastruktur, sehingga tertinggal dibanding atribut ruang. Prinsip "satu sistem" dalam Eco² City relevan untuk memperkuatnya.</p>',
  ten: '<p>This attribute covers public mass transit, comfortable and shaded walking and cycling routes, and reduced reliance on private vehicles. Road green belts and medians also count as part of the city\'s green open space.</p><p>The policy review shows this is a system attribute that needs cross-sector coordination, technical standards and infrastructure investment, so it lags behind the spatial attributes. The Eco² City "one-system" principle is relevant for strengthening it.</p>' }
];
var ATTR_REF0 = [['tut2019a', 'wik2020a', 'tut2022', 'tut2025', 'pp21'],['atr14', 'who16', 'tut2019b', 'sul2020b', 'sul2021', 'wik2020c', 'tut2025'],['wik2018', 'wik2020b', 'wik2023', 'who17'],['sul2020a', 'atr14'],['aini2025', 'wik2026'],['wik2020a', 'wik2026', 'aini2025'],null,['aini2019', 'aini2020a', 'aini2020b', 'aini2023']];
var ATTR_REF = ATTR_REF0.map(function (x) { return (x || []).concat(['wikbook']); });
var ATTR_ST = [
 ['ok', 'Ada; tertuang dalam RTRW dan RDTRK', 'In place; set out in the RTRW and RDTRK'],
 ['ok', 'Ada; tertuang dalam Master Plan RTH', 'In place; set out in the Green Space Master Plan'],
 ['ok', 'Ada; komunitas hijau dilibatkan', 'In place; green communities involved'],
 ['no', 'Sebatas konsep; standar bangunan hijau belum ada', 'Concept only; no green-building standard yet'],
 ['no', 'Belum optimal; sangat terbatas', 'Not yet optimal; very limited'],
 ['part', 'Pembatasan air tanah ada tetapi belum efektif; lainnya belum ada', 'Groundwater limits exist but are not effective; nothing else yet'],
 ['part', 'Sebagian ada; bank sampah belum optimal; pemilahan belum ada', 'Partly in place; waste banks not yet optimal; no sorting'],
 ['no', 'Belum ada kebijakan transportasi hijau', 'No green-transport policy yet']
];
var attrSel = 1;
function renderAttr() {
 var g = $('#attrGrid'); if (!g) return;
 g.innerHTML = ATTR.map(function (a, i) {
  return '<button type="button" class="attr" data-i="' + i + '" aria-pressed="' + (i === attrSel) + '"><span class="ring"><svg viewBox="0 0 48 48" aria-hidden="true">' + ICON[a.ic] + '</svg></span><b>' + (i + 1) + '. ' + a.n + '</b><small>' + esc(lang() === 'en' ? a.en : a.id) + '</small>' + (i < 3 ? '<span class="prio">' + L2('Prioritas SIM', 'SIM priority') + '</span>' : '') + '</button>';
 }).join('');
 $$('.attr', g).forEach(function (b) { b.addEventListener('click', function () { attrSel = +b.getAttribute('data-i'); renderAttr(); $('#attrDetail').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }); });
 var a = ATTR[attrSel];
 var body = lang() === 'en' ? a.ten : a.tid;
 if (a.shared) body += '<p class="small muted">' + L2('Uraian atribut 4 dan 5 dalam dokumen asli disatukan.', 'Attributes 4 and 5 share one text in the original document.') + '</p>';
 var st = ATTR_ST[attrSel]; body = '<p class="small" style="margin:-.4em 0 1em"><span class="st st-' + st[0] + '" style="margin:0 6px 0 0">' + L2('Status di Kota Malang', 'Status in Malang') + '</span>' + L2(st[1], st[2]) + ' <span class="muted">(' + L2('telaah kebijakan 2018', '2018 policy review') + ')</span></p>' + body;
 if (ATTR_REF[attrSel]) body += cites(ATTR_REF[attrSel]);
 if (a.link) body += '<p><a class="btn btn-sm" href="#peta">' + L2('Lihat peta RTH', 'See the green space map') + '</a></p>';
 $('#attrDetail').innerHTML = '<p class="eyebrow">' + L2('Atribut', 'Attribute') + ' ' + (attrSel + 1) + ' / 8</p><h3>' + a.n + '</h3><p class="def">' + esc(lang() === 'en' ? a.en : a.id) + '</p><div class="prose">' + body + '</div>' +
  '<div class="attr-nav"><button type="button" class="btn btn-ghost btn-sm" id="aPrev">‹ ' + ATTR[(attrSel + 7) % 8].n + '</button><button type="button" class="btn btn-ghost btn-sm" id="aNext">' + ATTR[(attrSel + 1) % 8].n + ' ›</button></div>';
 $('#aPrev').onclick = function () { attrSel = (attrSel + 7) % 8; renderAttr(); };
 $('#aNext').onclick = function () { attrSel = (attrSel + 1) % 8; renderAttr(); };
}

/* ---------------- Strategi ---------------- */
var STEPS = [
 ['Menyusun rencana induk (<i>master plan</i>) RTH dan melegalisasi RTH dalam peraturan daerah', 'Prepare a green open space master plan and enact it in a regional regulation', 'Master Plan RTH Kota Malang 2012–2032 menjadi dasar peta BWP di laman ini.', 'The Malang Green Open Space Master Plan 2012–2032 underlies the BWP maps on this site.'],
 ['Menentukan daerah yang tidak boleh dibangun atau dipreservasi untuk konservasi lingkungan', 'Designate areas that may not be built on or are preserved for environmental conservation', 'Zona lindung pada rencana pola ruang RDTR dapat dilihat di lapisan RDTR.', 'Protected zones in the RDTR spatial pattern plans can be seen in the RDTR layer.'],
 ['Meningkatkan peran serta masyarakat dalam menyediakan, meningkatkan kualitas, dan menjaga keberadaan RTH', 'Increase public participation in providing, improving and safeguarding green open space', '', ''],
 ['Mengembangkan koridor hijau di sepanjang jalan, sempadan rel, SUTET, dan sungai', 'Develop green corridors along roads, rail setbacks, high-voltage lines and rivers', 'Taman median dan jalur hijau tercatat sebagai kategori tersendiri di inventaris.', 'Median parks and green belts are recorded as their own category in the inventory.'],
 ['Mengakuisisi RTH privat dan menambah lahan baru untuk memperluas RTH', 'Acquire private green space and add new land to expand green open space', '', ''],
 ['Menghijaukan bangunan dengan konsep <i>green roof</i> dan <i>vertical garden/green wall</i>', 'Green buildings with green roofs and vertical gardens or green walls', '', ''],
 ['Meningkatkan kualitas RTH kota', 'Improve the quality of the city\'s green open space', 'Lihat suasana tiap taman lewat foto dan Google Street View di halaman Peta.', 'See what each park is like through photos and Google Street View on the Map page.']
];
function renderSteps() {
 var el = $('#steps'); if (!el) return;
 el.innerHTML = STEPS.map(function (s) { var n = lang() === 'en' ? s[3] : s[2]; return '<li><div><h3>' + (lang() === 'en' ? s[1] : s[0]) + '</h3>' + (n ? '<p>' + n + '</p>' : '') + '</div></li>'; }).join('');
}

/* ---------------- Galeri & lightbox ---------------- */
var SRC = {
 mp: ['Sumber: Master Plan RTH Kota Malang 2012–2032, peta RTH per BWP (peta dasar RBI). Kop gambar dihilangkan.', 'Source: Malang Green Open Space Master Plan 2012–2032, green-space map by BWP (RBI base map). Title block removed.'],
 rdtr: ['Sumber: RDTR Kota Malang 2024–2044 (Peraturan Wali Kota Malang Nomor 18 Tahun 2024), data pola ruang dari RDTR Interaktif GISTARU Kementerian ATR/BPN (terintegrasi OSS 4 November 2025; diunduh 19 November 2026), digambar ulang dan dipotong mengikuti batas BWP ', 'Source: Malang RDTR 2024–2044 (Malang Mayoral Regulation 18 of 2024), spatial-pattern data from the GISTARU RDTR Interaktif of the Ministry of ATR/BPN (integrated with OSS on 4 November 2025; downloaded 19 November 2026), redrawn and clipped to the boundary of BWP '],
 rdtr2: ['.', '.'],
 rdtrk: ['Sumber: RDTR Kota Malang 2024–2044 (Peraturan Wali Kota Malang Nomor 18 Tahun 2024), data pola ruang dari RDTR Interaktif GISTARU Kementerian ATR/BPN (terintegrasi OSS 4 November 2025; diunduh 19 November 2026), digambar ulang untuk seluruh kota (1 WP, 5 SWP).', 'Source: Malang RDTR 2024–2044 (Malang Mayoral Regulation 18 of 2024), spatial-pattern data from the GISTARU RDTR Interaktif of the Ministry of ATR/BPN (integrated with OSS on 4 November 2025; downloaded 19 November 2026), redrawn for the whole city (1 WP, 5 SWPs).'],
 rtrw: ['Sumber: Lampiran 2 Perda Kota Malang tentang RTRW Kota Malang 2010–2030, Peta Pola Ruang Kota Malang Tahun 2030 (peta dasar RBI 1:25.000). Kop gambar dan legenda dihilangkan.', 'Source: Annex 2 of the Malang Regional Regulation on the Malang City Spatial Plan (RTRW) 2010–2030, Malang City Spatial Pattern Map 2030 (RBI 1:25,000 base map). Title block and legend removed.'],
 plk: ['Sumber: Masterplan RTH Kota Malang, Program Pengembangan Kota Hijau (P2KH), Peta No. 1.7 Penggunaan Lahan Kota Malang (peta dasar RBI 1:25.000; citra GeoEye 2 Agustus 2010; RTRW Kota Malang 2010–2030). Kop gambar dan legenda dihilangkan.', 'Source: Malang Green Open Space Master Plan, Green City Development Programme (P2KH), Map No. 1.7 Land Use of Malang City (RBI 1:25,000 base map; GeoEye imagery of 2 August 2010; Malang RTRW 2010–2030). Title block and legend removed.'],
 tim: ['Sumber: olahan tim SIM RTH, Laboratorium Kota dan Permukiman (penelitian PTUPT 2018–2020).', 'Source: SIM RTH team analysis, Laboratory of Urban and Settlement (PTUPT research 2018–2020).'],
 sk: ['Sumber: Lampiran Keputusan Wali Kota Malang (2016) tentang Taman Kota, Hutan Kota, dan Jalur Hijau; peta dasar Peta Rupabumi Indonesia (Bakosurtanal), RTRW Kota Malang 2010–2030, dan Master Plan RTH Kota Malang 2012–2032. Kop gambar dihilangkan.', 'Source: Annex to the 2016 Malang Mayoral Decree on City Parks, Urban Forests and Green Belts; base map from Rupabumi Indonesia (Bakosurtanal), Malang RTRW 2010–2030 and Malang Green Open Space Master Plan 2012–2032. Title block removed.']
};
function galItems() {
 var it = [];
 BWP_IDS.forEach(function (k) { it.push({ g: 'mp', src: 'https://simrth.labkota.com/assets/peta/mp-' + k + '-tq.webp', t: 'https://simrth.labkota.com/assets/peta/mp-' + k + '-tq-t.webp', title: L2('Master Plan RTH · BWP ', 'Green Space Master Plan · BWP ') + bwpName(k), cap: L2(SRC.mp[0], SRC.mp[1]) }); });
 it.push({ g: 'mp', src: 'assets/peta/penggunaan-lahan-kota.webp', t: 'assets/peta/penggunaan-lahan-kota-t.webp', title: L2('Penggunaan Lahan Kota Malang', 'Land Use of Malang City'), cap: L2(SRC.plk[0], SRC.plk[1]) });
 it.push({ g: 'rdtr', src: 'assets/peta/rtrw-pola-ruang-kota.webp', t: 'assets/peta/rtrw-pola-ruang-kota-t.webp', title: L2('Pola Ruang Kota Malang 2030 (RTRW)', 'Malang City Spatial Pattern 2030 (RTRW)'), cap: L2(SRC.rtrw[0], SRC.rtrw[1]) });
 it.push({ g: 'rdtr', src: 'assets/peta/rdtr-kota.webp?v=3', t: 'assets/peta/rdtr-kota-t.webp?v=3', title: L2('RDTR Kota Malang 2024–2044 · Pola Ruang', 'Malang RDTR 2024–2044 · Spatial Pattern'), cap: L2(SRC.rdtrk[0], SRC.rdtrk[1]), rd: 1 });
 [['rth-komposit-bwp', 'RTH dan pembagian BWP', 'Green space and BWP division'], ['rth-kota-malang-tq', 'RTH Kota Malang di atas citra', 'Malang green space on imagery'], ['citra-kota-malang-tq', 'Citra satelit Kota Malang', 'Satellite imagery of Malang'], ['rth-tengah-citra', 'RTH BWP Malang Tengah di atas citra', 'BWP Malang Tengah green space on imagery']].concat(BWP_IDS.map(function (k) { return ['rth-bwp-' + k, 'RTH di atas citra · BWP ' + bwpName(k), 'Green space on imagery · BWP ' + bwpName(k)]; })).forEach(function (a) {
  it.push({ g: 'tim', src: 'assets/peta/' + a[0] + '.webp', t: 'assets/peta/' + a[0] + '-t.webp', title: L2(a[1], a[2]), cap: L2(SRC.tim[0], SRC.tim[1]) });
 });
 it.push({ g: 'tim', src: 'assets/peta/arsip-simgreencity-2018.webp', t: 'assets/peta/arsip-simgreencity-2018-t.webp', title: L2('Arsip simgreencity.com (2018)', 'simgreencity.com archive (2018)'), cap: L2('Tangkapan layar halaman Peta BWP pada simgreencity.com, versi 2018.', 'Screenshot of the BWP Map page on simgreencity.com, 2018 version.'), id: 'arsip' });
 G.taman.forEach(function (t) { it.push({ g: 'sk', src: t.lembar, t: t.lembar, title: t.nama, cap: L2(SRC.sk[0], SRC.sk[1]) + (t.lampiran ? ' (Lampiran ' + t.lampiran + ')' : '') }); });
 return it;
}
var galFilter = 'mp';
function galSrc(c) { var s = String(c || '').split('. ')[0].split(' (')[0].split(', ')[0]; return s.length > 64 ? s.slice(0, 62).replace(/\s+\S*$/, '') + '…' : s; }
function renderGallery() {
 var f = $('#gFilter'), g = $('#gallery'); if (!g) return;
 var GR = [['mp', 'Master Plan RTH', 'Green Space Master Plan'], ['rdtr', 'Rencana pola ruang', 'Spatial pattern plans'], ['tim', 'Peta olahan tim', 'Team maps'], ['sk', 'Lembar taman (SK 2016)', 'Park sheets (2016 decree)']];
 var all = galItems();
 f.innerHTML = GR.map(function (x) { var n = all.filter(function (i) { return i.g === x[0]; }).length; return '<button type="button" data-g="' + x[0] + '" aria-pressed="' + (galFilter === x[0]) + '">' + L2(x[1], x[2]) + ' · ' + n + '</button>'; }).join('');
 $$('button', f).forEach(function (b) { b.onclick = function () { galFilter = b.getAttribute('data-g'); galAll = false; renderGallery(); }; });
 var items = all.filter(function (i) { return i.g === galFilter; });
 g.innerHTML = items.map(function (i, k) { return '<button type="button" class="g-item" data-k="' + k + '"><img loading="lazy" src="' + i.t + '" alt="' + esc(i.title) + '"><div><b>' + esc(i.title) + '</b><span>' + esc(galSrc(i.cap)) + '</span></div></button>'; }).join('');
 $$('.g-item', g).forEach(function (b) { b.onclick = function () { var i = items[+b.getAttribute('data-k')]; if (i.rd) { openRdtrMap(); return; } openLb(i.src, i.title, i.g === 'mp' ? i.cap + mpLegend('mp-leg lb-leg') : i.rd ? i.cap + rdtrLegend('mp-leg lb-leg') : i.cap); }; });
 var rv = $('#gRev'); if (!rv) { rv = document.createElement('div'); rv.id = 'gRev'; rv.className = 'g-rev'; g.parentNode.insertBefore(rv, g); } rv.hidden = galFilter !== 'rdtr'; rv.innerHTML = galFilter === 'rdtr' ? GREV() + '<p><button type="button" class="btn btn-sm" data-rdmap>' + L2('Buka peta RDTR interaktif (layar penuh) ↗', 'Open the interactive RDTR map (full screen) ↗') + '</button></p>' : ''; $$('[data-rdmap]', rv).forEach(function (x) { x.onclick = openRdtrMap; });
 galRows();
}
/* lembar taman: tampil 1 baris, sisanya lewat tombol Selengkapnya */
var galAll = false;
function galRows() {
 var g = $('#gallery'), b = $('#gMore'); if (!g) return; var it = $$('.g-item', g);
 var cols = (getComputedStyle(g).gridTemplateColumns || '').split(' ').filter(function (v) { return /px$/.test(v); }).length || 4;
 var lim = galFilter === 'sk' && !galAll ? cols : 1e4;
 it.forEach(function (e, k) { e.classList.toggle('gx', k >= lim); });
 if (b) { b.hidden = galFilter !== 'sk' || it.length <= cols; b.textContent = galAll ? L2('Ringkas', 'Show fewer') : L2('Selengkapnya (' + it.length + ' lembar)', 'Show all (' + it.length + ' sheets)'); }
}
if ($('#gMore')) $('#gMore').onclick = function () { galAll = !galAll; galRows(); if (!galAll) $('#gallery').scrollIntoView({ block: 'nearest' }); };
window.addEventListener('resize', function () { galRows(); });
window.addEventListener('hashchange', function () { setTimeout(galRows, 60); });
var lbS = { s: 1, x: 0, y: 0 };
function lbApply() { $('#lbImg').style.transform = 'translate(' + lbS.x + 'px,' + lbS.y + 'px) scale(' + lbS.s + ')'; }
function lbFit() {
 var st = $('#lbStage'), im = $('#lbImg'); if (!im.naturalWidth) return;
 var s = Math.min(st.clientWidth / im.naturalWidth, st.clientHeight / im.naturalHeight);
 lbS = { s: s, x: (st.clientWidth - im.naturalWidth * s) / 2, y: (st.clientHeight - im.naturalHeight * s) / 2 }; lbApply();
}
function lbZoom(f, cx, cy) {
 var st = $('#lbStage'); cx = cx == null ? st.clientWidth / 2 : cx; cy = cy == null ? st.clientHeight / 2 : cy;
 var ns = Math.max(0.05, Math.min(8, lbS.s * f)); lbS.x = cx - (cx - lbS.x) * ns / lbS.s; lbS.y = cy - (cy - lbS.y) * ns / lbS.s; lbS.s = ns; lbApply();
}
var lastFocus = null;
function openLb(src, title, cap) {
 lastFocus = D.activeElement;
 var im = $('#lbImg'); im.onload = lbFit; im.src = src; im.alt = title;
 $('#lbTitle').textContent = title; $('#lbCap').innerHTML = cap;
 $('#lb').classList.add('on'); D.body.style.overflow = 'hidden'; $('#lbClose').focus();
 if (im.complete) lbFit();
}
function closeLb() { $('#lb').classList.remove('on'); D.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
(function () {
 var st = $('#lbStage'), drag = null, pts = {};
 $('#lbClose').onclick = closeLb; $('#lbFit').onclick = lbFit; $('#lbIn').onclick = function () { lbZoom(1.4); }; $('#lbOut').onclick = function () { lbZoom(1 / 1.4); };
 D.addEventListener('keydown', function (e) { if (!$('#lb').classList.contains('on')) return; if (e.key === 'Escape') closeLb(); if (e.key === '+' || e.key === '=') lbZoom(1.3); if (e.key === '-') lbZoom(1 / 1.3); });
 st.addEventListener('wheel', function (e) { e.preventDefault(); var r = st.getBoundingClientRect(); lbZoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
 st.addEventListener('pointerdown', function (e) { st.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; drag = { x: e.clientX, y: e.clientY }; st.classList.add('drag'); });
 st.addEventListener('pointermove', function (e) {
  if (!pts[e.pointerId]) return;
  var ids = Object.keys(pts);
  if (ids.length === 2) {
   var o = pts[ids[0]], p = pts[ids[1]], d0 = Math.hypot(o[0] - p[0], o[1] - p[1]);
   pts[e.pointerId] = [e.clientX, e.clientY]; o = pts[ids[0]]; p = pts[ids[1]];
   var d1 = Math.hypot(o[0] - p[0], o[1] - p[1]), r = st.getBoundingClientRect();
   if (d0 > 0) lbZoom(d1 / d0, (o[0] + p[0]) / 2 - r.left, (o[1] + p[1]) / 2 - r.top); return;
  }
  pts[e.pointerId] = [e.clientX, e.clientY];
  if (drag) { lbS.x += e.clientX - drag.x; lbS.y += e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; lbApply(); }
 });
 var up = function (e) { delete pts[e.pointerId]; drag = null; st.classList.remove('drag'); };
 st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
 st.addEventListener('dblclick', function (e) { var r = st.getBoundingClientRect(); lbZoom(2, e.clientX - r.left, e.clientY - r.top); });
 window.addEventListener('resize', function () { if ($('#lb').classList.contains('on')) lbFit(); });
})();

/* ---------------- Pembanding citra ---------------- */
(function () {
 var c = $('#cmp'); if (!c) return; var inp = $('input', c);
 var set = function (v) { $('.top', c).style.clipPath = 'inset(0 0 0 ' + v + '%)'; $('.cbar', c).style.left = v + '%'; $('.knob', c).style.left = v + '%'; };
 inp.addEventListener('input', function () { set(inp.value); }); set(50);
})();

/* ---------------- Peta ---------------- */
var LY = {}, curBwp = null, lens = 'mp', selTaman = null;
function msg(t, ms) { var m = $('#mapMsg'); if (!m) return; if (!t) { m.hidden = true; return; } m.hidden = false; m.innerHTML = t; clearTimeout(msg._t); if (ms) msg._t = setTimeout(function () { m.hidden = true; }, ms); }
function initMap() {
 if (mapReady) return;
 if (!window.L) { $('#map').innerHTML = '<div class="map-fallback">' + L2('Pustaka peta (Leaflet) tidak termuat. Periksa koneksi internet, lalu muat ulang halaman.', 'The map library (Leaflet) did not load. Check your connection and reload.') + '</div>'; return; }
 mapReady = true;
 map = L.map('map', { zoomControl: true, preferCanvas: false, minZoom: 11, maxZoom: 19 }).setView([-7.97, 112.632], 12);
 L.control.scale({ imperial: false }).addTo(map);
 map.createPane('ov'); map.getPane('ov').style.zIndex = 350;
 LY.osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, className: 'tiles-osm', attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' });
 LY.sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Citra © Esri, Maxar, Earthstar Geographics' });
 LY.sat.addTo(map);
 var tileErr = 0; LY.sat.on('tileerror', function () { if (++tileErr === 4) msg(L2('Peta dasar daring tidak termuat. Lapisan SIM RTH tetap tampil.', 'Online base map did not load. SIM RTH layers are still shown.'), 6000); });
 // overlay Master Plan & RDTR
 LY.mp = {}; BWP_IDS.forEach(function (k) { LY.mp[k] = L.imageOverlay('https://simrth.labkota.com/assets/peta/mp-' + k + '-ov3.webp', BWP[k].ov, { pane: 'ov', opacity: .8 }); });
 LY.rdtr = {}; Object.keys(G.rdtr).forEach(function (k) { LY.rdtr[k] = L.imageOverlay('https://simrth.labkota.com/assets/peta/rdtr-' + k + '.webp?v=3', G.rdtr[k], { pane: 'ov', opacity: .8 }); });
 // RTH dari citra
 LY.rth = L.polygon(G.rthCitra.map(function (r) { return [r.map(function (p) { return [p[1], p[0]]; })]; }), { color: '#2e8b3d', weight: .6, fillColor: '#3c9d4f', fillOpacity: .55, interactive: false });
 // BWP
 LY.bwp = L.layerGroup(); LY.bwpPoly = {};
 G.bwp.forEach(function (b) {
  var pg = L.polygon(b.ring.map(function (p) { return [p[1], p[0]]; }), { color: BWP_COL[b.id], weight: 1.2, fillColor: BWP_COL[b.id], fillOpacity: .07 });
  pg.bindTooltip(b.nama, { sticky: true });
  pg.on('click', function () { selectBwp(b.id, false); });
  pg.on('mouseover', function () { if (curBwp !== b.id) pg.setStyle({ fillOpacity: .32, weight: 2.2 }); });
  pg.on('mouseout', function () { if (curBwp !== b.id) pg.setStyle({ fillOpacity: .07, weight: 1.2 }); });
  LY.bwpPoly[b.id] = pg; LY.bwp.addLayer(pg);
  var c = ringCentroid(b.ring);
  LY.bwp.addLayer(L.tooltip({ permanent: true, direction: 'center', className: 'bwp-lbl', interactive: false }).setLatLng([c[1], c[0]]).setContent(b.nama.replace('Malang ', '')));
 });
 LY.bwp.addTo(map);
 // Taman
 LY.taman = L.layerGroup(); LY.tamanM = {};
 var polyById = {}; (G.tamanPoly.features || []).forEach(function (f) { polyById[f.properties.id] = f; });
 G.taman.forEach(function (t) {
  var col = CAT[t.kategori][2];
  var f = polyById[t.id];
  if (f) {
   var pg = L.polygon(f.geometry.coordinates.map(function (pl) { return pl[0].map(function (p) { return [p[1], p[0]]; }); }), { color: '#14532d', weight: 1, fillColor: col, fillOpacity: .85 });
   pg.on('click', function (e) { L.DomEvent.stop(e); openTaman(t.id, false); });
   LY.taman.addLayer(pg);
  }
  var m = L.circleMarker([t.lat, t.lng], { radius: Math.max(4, Math.min(10, Math.sqrt(t.luas_m2) / 18)), color: '#fff', weight: 1.5, fillColor: col, fillOpacity: .95 });
  m.bindTooltip(t.nama, { direction: 'top', offset: [0, -4] });
  m.on('click', function (e) { L.DomEvent.stop(e); openTaman(t.id, false); });
  LY.tamanM[t.id] = m; LY.taman.addLayer(m);
 });
 LY.taman.addTo(map);
 map.on('zoomend', function () { var z = map.getZoom(); Object.keys(LY.tamanM).forEach(function (k) { var m = LY.tamanM[k]; m.setStyle({ fillOpacity: z >= 16 ? .35 : .95, opacity: z >= 16 ? .5 : 1 }); }); });
 // kontrol
 $$('#baseSeg button').forEach(function (b) {
  b.onclick = function () {
   $$('#baseSeg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
   [LY.osm, LY.sat].forEach(function (l) { map.removeLayer(l); });
   var v = b.getAttribute('data-base'); if (v === 'osm') LY.osm.addTo(map); if (v === 'sat') LY.sat.addTo(map);
   renderLegend();
  };
 });
 var tog = function (id, l) { $(id).onchange = function () { if (this.checked) l.addTo(map); else map.removeLayer(l); renderLegend(); }; };
 tog('#lyBwp', LY.bwp); tog('#lyRth', LY.rth); tog('#lyPlaces', LY.taman);
 $('#mpSel').onchange = function () { setOv('mp', this.value); };
 $('#rdtrSel').onchange = function () { setOv('rdtr', this.value); };
 $('#rdtrOp').oninput = function () { var v = this.value / 100; $('#rdtrOpV').textContent = this.value + '%'; ['mp', 'rdtr'].forEach(function (g) { Object.keys(LY[g]).forEach(function (k) { LY[g][k].setOpacity(v); }); }); };
 $('#btnCity').onclick = function () { selectBwp(null, true); };
 renderBwpList(); renderLegend();
 map.fitBounds(LY.bwp.getLayers().filter(function (l) { return l.getBounds; }).reduce(function (b, l) { return b ? b.extend(l.getBounds()) : L.latLngBounds(l.getBounds().getSouthWest(), l.getBounds().getNorthEast()); }, null), { padding: [10, 10] });
 if (pendingBwp !== undefined) { selectBwp(pendingBwp, true); pendingBwp = undefined; }
}
function setOv(g, v) {
 if (g === 'rdtr' && /^[A-E]$/.test(v || '') && !LY.rdtr[v]) { rdtrSwpLayer(v, function () { setOv(g, v); }); return; }
 if (g === 'rdtr') RD.swp = /^[A-E]$/.test(v || '') ? v : null;
 Object.keys(LY[g]).forEach(function (k) { map.removeLayer(LY[g][k]); });
 if (v === 'all') Object.keys(LY[g]).forEach(function (k) { LY[g][k].addTo(map); });
 else if (v && LY[g][v]) { LY[g][v].addTo(map); }
 var op = $('#rdtrOp').value / 100; Object.keys(LY[g]).forEach(function (k) { LY[g][k].setOpacity(op); });
 $(g === 'mp' ? '#mpSel' : '#rdtrSel').value = v || '';
 renderLegend(); rdtrSync();
 if (g === 'rdtr' && map) { if (RD.swp && RD.swpB && RD.swpB[RD.swp]) map.fitBounds(RD.swpB[RD.swp], { padding: [20, 20] }); else if (v === 'kota' && G.rdtr.kota) map.fitBounds(G.rdtr.kota, { padding: [10, 10] }); }
}
function renderBwpList() {
 var el = $('#bwpList'); if (!el) return;
 el.innerHTML = G.bwp.map(function (b) { return '<button type="button" class="bwp-btn" data-b="' + b.id + '" aria-pressed="' + (curBwp === b.id) + '"><i style="background:' + BWP_COL[b.id] + '"></i>' + esc(b.nama.replace('Malang ', '')) + '</button>'; }).join('');
 $$('.bwp-btn', el).forEach(function (x) { x.onclick = function () { selectBwp(x.getAttribute('data-b'), true); }; });
}
/* Legenda warna peta Master Plan RTH (dua notasi hijau yang diseragamkan) */
var MP_RIVER = '#6fd04a', MP_RTH = '#1d6b3a';
function mpLegend(cls) { return '<div class="' + (cls || 'mp-leg') + '"><span><i style="background:' + MP_RTH + '"></i>' + L2('RTH', 'Green open space (RTH)') + '</span><span><i style="background:' + MP_RIVER + '"></i>' + L2('Potensi RTH sempadan sungai', 'Potential green space along river corridors') + '</span></div>'; }
function renderLegend() {
 var el = $('#legend'); if (!el) return; var h = '';
 if (!map || map.hasLayer(LY.taman)) h += Object.keys(CAT).slice(0, 4).map(function (c) { return '<div><i style="background:' + CAT[c][2] + '"></i>' + catName(c) + '</div>'; }).join('');
 if (map && map.hasLayer(LY.rth)) h += '<div><i style="background:#3c9d4f;opacity:.55"></i>' + L2('RTH dari citra (indikatif)', 'Green space from imagery (indicative)') + '</div>';
 if (map && LY.batas && map.hasLayer(LY.batas)) h += '<div><i style="border:2px solid #12343b;background:transparent"></i>' + L2('Batas wilayah dimuat', 'Loaded boundaries') + '</div>';
 var ovOn = function (g) { return map && Object.keys(LY[g]).some(function (k) { return map.hasLayer(LY[g][k]); }); };
 if (ovOn('mp')) h += '<div class="src" style="margin-top:4px">' + L2('Tumpang: Master Plan RTH 2012–2032', 'Overlay: Green Space Master Plan 2012–2032') + '</div><div><i style="background:' + MP_RTH + '"></i>RTH</div><div><i style="background:' + MP_RIVER + '"></i>' + L2('Potensi RTH sempadan sungai', 'Potential river-corridor green') + '</div>';
 if (ovOn('rdtr')) h += '<div class="src" style="margin-top:4px">' + L2('Tumpang: RDTR 2024–2044 · arahkan kursor untuk ketentuan zona', 'Overlay: RDTR 2024–2044 · hover for zoning rules') + '</div>' + rdtrLegend('mp-leg lb-leg');
 el.innerHTML = h; el.hidden = !h;
}
var pendingBwp;
function selectBwp(id, fly) {
 if (!mapReady) { pendingBwp = id; curBwp = id; renderBwpList(); renderBwpPanel(id); return; }
 curBwp = id;
 Object.keys(LY.bwpPoly).forEach(function (k) { LY.bwpPoly[k].setStyle({ weight: k === id ? 2.2 : 1.2, fillOpacity: k === id ? .24 : .07 }); });
 if (fly) {
  if (id) map.flyToBounds(LY.bwpPoly[id].getBounds(), { padding: [20, 20], duration: .6 });
  else map.flyToBounds(LY.bwp.getLayers().filter(function (l) { return l.getBounds; }).reduce(function (b, l) { return b.extend(l.getBounds()); }, L.latLngBounds(LY.bwpPoly.tengah.getBounds().getSouthWest(), LY.bwpPoly.tengah.getBounds().getNorthEast())), { padding: [10, 10], duration: .6 });
 }
 renderBwpList(); renderBwpPanel(id);
 if (id && fly) $('#bwpPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function renderBwpPanel(id) {
 var b = id ? BWP[id] : null;
 var rows = inv().filter(function (r) { return !id || r.bwp === id; });
 var luas = b ? b.luas_km2 * 100 : sumBy(G.bwp, function (x) { return x.luas_km2; }) * 100;
 var rth = sumBy(rows, function (r) { return r.kepemilikan === 'privat' ? 0 : r.luas_m2; }) / 1e4;
 $('#bpName').textContent = b ? 'BWP ' + b.nama : 'Kota Malang';
 var m12 = id && G.mp2012 ? G.mp2012[id] : null, s12 = m12 ? Object.keys(m12.rth).reduce(function (s, k) { return s + m12.rth[k]; }, 0) : 0;
 $('#bpArea').innerHTML = nf(luas) + ' ha · ' + rows.length + ' ' + L2('taman/hutan kota', 'parks/forests') + ' (' + nf(rth, 2) + ' ha)' + (m12 ? ' · ' + L2('RTH eksisting 2012: ', 'Existing green 2012: ') + nf(s12, 1) + ' ha (' + nf(s12 / m12.luas_ha * 100, 1) + '%)' : '');
 var hasR = b && G.rdtr[id];
 $('#bpRdtrChip').textContent = b ? (hasR ? L2('Peta RDTR tersedia', 'RDTR map available') : L2('Peta RDTR belum tersedia', 'RDTR map not yet available')) : L2('Pilih BWP di peta atau daftar', 'Select a BWP on the map or list');
 $('#bpDesc').textContent = b ? BWP_DESC[id][lang() === 'en' ? 1 : 0] : L2('Kota Malang dibagi menjadi enam Bagian Wilayah Perkotaan (BWP). Klik salah satu BWP untuk melihat petanya.', 'Malang is divided into six Urban Planning Units (BWP). Click a BWP to see its maps.');
 /* seluruh kota: peta pola ruang RTRW Kota Malang; per BWP: peta RDTR bila tersedia */
 $('#tabRdtr').disabled = !!b && !hasR;
 $('#tabRdtr').textContent = b ? L2('Rencana pola ruang RDTR', 'RDTR spatial pattern plan') : L2('Rencana pola ruang RTRW', 'RTRW spatial pattern plan');
 if (b && !hasR && lens === 'rdtr') lens = 'mp';
 $$('.lens-tabs button').forEach(function (x) { x.setAttribute('aria-selected', x.id === 'tab' + lens.charAt(0).toUpperCase() + lens.slice(1) ? 'true' : 'false'); });
 var img, src, ttl;
 if (lens === 'mp') { img = b ? 'https://simrth.labkota.com/assets/peta/mp-' + id + '-tq.webp' : 'assets/peta/rth-komposit-bwp.webp'; src = b ? L2(SRC.mp[0], SRC.mp[1]) : L2(SRC.tim[0], SRC.tim[1]); ttl = b ? L2('Master Plan RTH · BWP ', 'Green Space Master Plan · BWP ') + b.nama : L2('RTH dan pembagian BWP', 'Green space and BWP division'); }
 if (lens === 'citra') { img = b ? 'https://simrth.labkota.com/assets/peta/rth-bwp-' + id + '.webp' : 'assets/peta/rth-kota-malang-tq.webp'; src = L2(SRC.tim[0], SRC.tim[1]); ttl = L2('RTH di atas citra', 'Green space on imagery') + (b ? ' · BWP ' + b.nama : ''); }
 if (lens === 'rdtr') { img = b ? 'assets/peta/rdtr-kota.webp?v=3' : 'assets/peta/rtrw-pola-ruang-kota.webp'; src = b ? L2(SRC.rdtrk[0], SRC.rdtrk[1]) : L2(SRC.rtrw[0], SRC.rtrw[1]); ttl = b ? L2('RDTR Kota Malang 2024–2044 · Pola Ruang (seluruh kota)', 'Malang RDTR 2024–2044 · Spatial Pattern (whole city)') : L2('Pola Ruang Kota Malang 2030 (RTRW)', 'Malang City Spatial Pattern 2030 (RTRW)'); }
 var isMp = lens === 'mp' && b;
 $('#lens').innerHTML = '<img src="' + img + '" alt="' + esc(ttl) + '" loading="lazy">' + (isMp ? mpLegend() : '') + (lens === 'rdtr' && b ? rdtrLegend() : '');
 $('#lens').onclick = $('#bpZoom').onclick = function () { openLb(img.replace('-t.webp', '.webp'), ttl, isMp ? esc(src) + mpLegend('mp-leg lb-leg') : lens === 'rdtr' && b ? esc(src) + rdtrLegend('mp-leg lb-leg') : src); };
 /* seluruh kota: penggunaan lahan (eksisting) dan rencana pola ruang disandingkan */
 if (lens === 'rdtr' && !b) {
  var PR = [['assets/peta/penggunaan-lahan-kota.webp', L2('Penggunaan lahan (eksisting, 2010)', 'Land use (existing, 2010)'), L2(SRC.plk[0], SRC.plk[1])], ['assets/peta/rtrw-pola-ruang-kota.webp', L2('Rencana pola ruang 2030 (RTRW)', 'Spatial pattern plan 2030 (RTRW)'), L2(SRC.rtrw[0], SRC.rtrw[1])]];
  $('#lens').innerHTML = '<div class="lens-pair">' + PR.map(function (p, k) { return '<figure data-z="' + k + '"><img src="' + p[0] + '" alt="' + esc(p[1]) + '" loading="lazy"><figcaption>' + esc(p[1]) + '</figcaption></figure>'; }).join('') + '</div>';
  $('#lens').onclick = function (e) { var f = e.target.closest && e.target.closest('figure'); var p = PR[f ? +f.getAttribute('data-z') : 1]; openLb(p[0], p[1], p[2]); };
  $('#bpZoom').onclick = function () { openLb(PR[1][0], PR[1][1], PR[1][2]); };
  src = L2('Kiri: ', 'Left: ') + PR[0][2] + ' ' + L2('Kanan: ', 'Right: ') + PR[1][2];
 }
 $('#lensSrc').textContent = src;
 var ov = $('#bpOverlay');
 ov.hidden = lens === 'citra' || !b;
 ov.onclick = function () { setOv(lens === 'rdtr' ? 'rdtr' : 'mp', id); if (map) map.flyToBounds(LY.bwpPoly[id].getBounds(), { duration: .5 }); $('#map').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
 var c = b ? ringCentroid(b.ring) : [112.632, -7.98];
 $('#bpSV').href = svUrl(c[1].toFixed(6), c[0].toFixed(6));
}
['Mp', 'Citra', 'Rdtr'].forEach(function (n) { var b = $('#tab' + n); if (b) b.onclick = function () { lens = n.toLowerCase(); renderBwpPanel(curBwp); }; });

function tamanHtml(t, inPopup) {
 var ph = PHOTOS[t.id], sv = SURVEY[t.id];
 if (!ph && sv) {
  return { img: '<img src="https://simrth.labkota.com/assets/riset/' + sv[0] + '.webp" alt="' + L2('Lembar survei lapangan ', 'Field survey sheet ') + esc(t.nama) + '" loading="lazy">',
   cap: L2('Survei lapangan tim PTUPT, 2018. ', 'PTUPT team field survey, 2018. ') + esc(L2(sv[1], sv[2])),
   meta: catName(t.kategori) + ' · BWP ' + esc(bwpName(t.bwp).replace('Malang ', '')) + (t.luas_m2 ? ' · ' + nf(t.luas_m2) + ' m²' : '') };
 }
 var img = ph ? '<img src="' + photoUrl(ph, 640) + '" alt="' + esc(t.nama) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + t.lembar + '\'">' : '<img src="' + t.lembar + '" alt="' + L2('Lembar peta ', 'Map sheet ') + esc(t.nama) + '" loading="lazy">';
 var cap = ph ? L2('Foto: ', 'Photo: ') + esc(ph.by) + ', ' + ph.year + ', <a href="' + photoPage(ph) + '" target="_blank" rel="noopener">Wikimedia Commons</a>, ' + ph.lic : L2('Lembar peta SK Wali Kota Malang 2016', 'Map sheet, 2016 Mayoral Decree');
 var meta = catName(t.kategori) + ' · BWP ' + esc(bwpName(t.bwp).replace('Malang ', '')) + (t.luas_m2 ? ' · ' + nf(t.luas_m2) + ' m²' : '');
 return { img: img, cap: cap, meta: meta };
}
function openTaman(id, fly) {
 var t = G.taman.filter(function (x) { return x.id === id; })[0]; if (!t) return;
 if (!mapReady) { location.hash = '#peta'; setTimeout(function () { openTaman(id, true); }, 350); return; }
 if (fly) map.flyTo([t.lat, t.lng], 17, { duration: .7 });
 var h = tamanHtml(t, true);
 var html = '<div class="pop"><h4>' + esc(t.nama) + '</h4><div class="small muted">' + h.meta + '</div>' + h.img + '<div class="src">' + h.cap + '</div>' +
  (t.ditandai ? '' : '<div class="small muted">' + L2('Lokasi tidak ditandai pada lembar; titik menunjuk pusat lembar.', 'Location not marked on its sheet; the point shows the sheet centre.') + '</div>') +
  (vidsOf(t.id).filter(function (v) { return v.yt; }).length ? '<div class="acts">' + vidsOf(t.id).filter(function (v) { return v.yt; }).map(function (v) { return '<a href="#" data-vid="' + v.no + '">▶ ' + L2('Video', 'Video') + (vidsOf(t.id).length > 1 ? ' ' + esc(v.judul.replace(/^.*?(\d+)$/, '$1')) : '') + '</a>'; }).join('') + '</div>' : '') + '<div class="acts"><a href="' + svUrl(t.lat, t.lng) + '" target="_blank" rel="noopener">Street View ↗</a><a href="' + gmUrl(t.lat, t.lng) + '" target="_blank" rel="noopener">Google Maps ↗</a><a href="#" data-sheet="' + t.id + '">' + L2('Lembar peta', 'Map sheet') + '</a></div></div>';
 L.popup({ maxWidth: 290, autoPanPadding: [20, 20] }).setLatLng([t.lat, t.lng]).setContent(html).openOn(map);
 setTimeout(function () { var a = $('.leaflet-popup [data-sheet]'); if (a) a.onclick = function (e) { e.preventDefault(); openLb(t.lembar, t.nama, L2(SRC.sk[0], SRC.sk[1])); }; $$('.leaflet-popup [data-vid]').forEach(function (v) { v.onclick = function (e) { e.preventDefault(); playVid(+v.getAttribute('data-vid')); }; }); }, 30);
}

/* Daftar taman */
var PL_N = 4, plShown = PL_N;
function renderPlaces() {
 var el = $('#places'); if (!el) return;
 var cs = $('#plCat'), bs = $('#plBwp');
 var cv = cs.value, bv = bs.value;
 cs.innerHTML = '<option value="">' + L2('Semua kategori', 'All categories') + '</option>' + ['taman', 'hutan', 'jalur', 'perumahan'].map(function (c) { return '<option value="' + c + '">' + catName(c) + '</option>'; }).join(''); cs.value = cv;
 bs.innerHTML = '<option value="">' + L2('Semua BWP', 'All BWPs') + '</option>' + G.bwp.map(function (b) { return '<option value="' + b.id + '">' + esc(b.nama) + '</option>'; }).join(''); bs.value = bv;
 var q = ($('#plQ').value || '').toLowerCase();
 var rows = G.taman.filter(function (t) { return (!cv || t.kategori === cv) && (!bv || t.bwp === bv) && (!q || t.nama.toLowerCase().indexOf(q) >= 0); })
  .sort(function (a, b) { var sc = function (x) { return (PHOTOS[x.id] ? 2 : 0) + (SURVEY[x.id] ? 1 : 0); }; return sc(b) - sc(a) || b.luas_m2 - a.luas_m2; });
 $('#plCount').textContent = rows.length + ' ' + L2('lokasi', 'sites');
 el.innerHTML = rows.slice(0, plShown).map(function (t) {
  var h = tamanHtml(t);
  var hasPh = PHOTOS[t.id] || SURVEY[t.id];
  return '<article class="card place' + (hasPh ? '' : ' no-ph') + '">' + (hasPh ? '<div class="ph">' + h.img + '</div>' : '') + '<div class="bd"><h4>' + esc(t.nama) + '</h4><div class="small muted sans">' + h.meta + '</div><div class="src">' + h.cap + '</div>' +
   '<div class="acts"><button type="button" class="btn btn-sm" data-go="' + t.id + '">' + L2('Lihat di peta', 'Show on map') + '</button><a class="btn btn-ghost btn-sm" href="' + svUrl(t.lat, t.lng) + '" target="_blank" rel="noopener">Street View ↗</a><button type="button" class="btn btn-ghost btn-sm" data-sh="' + t.id + '">' + L2('Lembar', 'Sheet') + '</button></div></div></article>';
 }).join('') || '<p class="empty-state">' + L2('Tidak ada taman yang cocok.', 'No matching parks.') + '</p>';
 $('#plMore').hidden = rows.length <= PL_N; $('#plMore').textContent = plShown < rows.length ? L2('Selengkapnya (' + rows.length + ' lokasi)', 'Show all (' + rows.length + ' sites)') : L2('Ringkas', 'Show fewer');
 $$('[data-go]', el).forEach(function (b) { b.onclick = function () { $('#map').scrollIntoView({ behavior: 'smooth', block: 'center' }); openTaman(b.getAttribute('data-go'), true); }; });
 $$('[data-sh]', el).forEach(function (b) { b.onclick = function () { var t = G.taman.filter(function (x) { return x.id === b.getAttribute('data-sh'); })[0]; openLb(t.lembar, t.nama, L2(SRC.sk[0], SRC.sk[1])); }; });
 $$('.place .ph img', el).forEach(function (im) { im.style.cursor = 'zoom-in'; im.onclick = function () { openLb(im.getAttribute('src').replace(/\?width=\d+/, '?width=1600'), im.alt, im.closest('.place').querySelector('.src').innerHTML); }; });
}
['#plQ', '#plCat', '#plBwp'].forEach(function (s) { var e = $(s); if (e) e.addEventListener('input', function () { plShown = PL_N; renderPlaces(); }); });
if ($('#plMore')) $('#plMore').onclick = function () { var all = plShown <= PL_N; plShown = all ? 1e4 : PL_N; renderPlaces(); if (!all) $('#places').scrollIntoView({ block: 'nearest' }); };

/* Impor batas & RTH (shapefile .zip / GeoJSON) */
function loadShp(cb) {
 if (window.shp) return cb();
 var s = D.createElement('script'); s.src = 'https://unpkg.com/shpjs@4.0.4/dist/shp.js'; s.onload = cb; s.onerror = function () { msg(L2('Pustaka pembaca shapefile tidak termuat. Gunakan GeoJSON.', 'Shapefile reader did not load. Use GeoJSON instead.'), 6000); }; D.head.appendChild(s);
}
function readGeo(file, cb) {
 var n = file.name.toLowerCase(), fr = new FileReader();
 if (n.endsWith('.zip')) { fr.onload = function () { loadShp(function () { window.shp(fr.result).then(function (g) { cb(Array.isArray(g) ? { type: 'FeatureCollection', features: [].concat.apply([], g.map(function (x) { return x.features; })) } : g); }, function () { msg(L2('Shapefile tidak dapat dibaca.', 'Could not read the shapefile.'), 5000); }); }); }; fr.readAsArrayBuffer(file); }
 else { fr.onload = function () { try { cb(JSON.parse(fr.result)); } catch (e) { msg(L2('Berkas bukan GeoJSON yang sah.', 'Not a valid GeoJSON file.'), 5000); } }; fr.readAsText(file); }
}
function geoArea(geom) {
 var tot = 0, polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
 polys.forEach(function (pl) { pl.forEach(function (ring, ri) { var a = 0, lat0 = ring[0][1] * Math.PI / 180, kx = 111320 * Math.cos(lat0), ky = 110574; for (var i = 0; i < ring.length - 1; i++) a += ring[i][0] * kx * ring[i + 1][1] * ky - ring[i + 1][0] * kx * ring[i][1] * ky; tot += (ri ? -1 : 1) * Math.abs(a / 2); }); });
 return tot;
}
function pipGeom(pt, geom) {
 var polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
 return polys.some(function (pl) { var ins = false, r = pl[0]; for (var i = 0, j = r.length - 1; i < r.length; j = i++) { if ((r[i][1] > pt[1]) !== (r[j][1] > pt[1]) && pt[0] < (r[j][0] - r[i][0]) * (pt[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) ins = !ins; } return ins; });
}
var nameOf = function (p) { var ks = ['NAMOBJ', 'WADMKD', 'WADMKC', 'KELURAHAN', 'DESA', 'KECAMATAN', 'NAMA', 'nama', 'name', 'Name']; for (var i = 0; i < ks.length; i++) if (p && p[ks[i]]) return p[ks[i]]; return ''; };
var LOADED = { batas: null, rth: null };
function initImport() {
 var handle = function (kind) {
  return function (file) {
   readGeo(file, function (g) {
    if (!g || !g.features) return;
    if (LY[kind]) map.removeLayer(LY[kind]);
    var isB = kind === 'batas';
    LY[kind] = L.geoJSON(g, {
     style: isB ? { color: '#12343b', weight: 1.4, dashArray: '5 4', fill: true, fillOpacity: 0 } : { color: '#14532d', weight: .6, fillColor: '#1f8a3b', fillOpacity: .6 },
     onEachFeature: function (f, l) {
      if (!isB) return;
      var a = geoArea(f.geometry) / 1e4, nm = nameOf(f.properties);
      var parks = G.taman.filter(function (t) { return pipGeom([t.lng, t.lat], f.geometry); });
      var pr = sumBy(parks, function (t) { return t.luas_m2; }) / 1e4;
      var rb = 0; if (LOADED.rth) LOADED.rth.features.forEach(function (rf) { var c = rf.geometry && (rf.geometry.coordinates[0][0] || [])[0]; if (rf.geometry.type === 'Polygon') c = rf.geometry.coordinates[0][0]; if (c && pipGeom(c, f.geometry)) rb += geoArea(rf.geometry); });
      l.bindPopup('<div class="pop"><h4>' + esc(nm || L2('Wilayah', 'Area')) + '</h4>' + L2('Luas', 'Area') + ': ' + nf(a, 1) + ' ha<br>' + L2('Taman & hutan kota SK 2016', 'Parks & urban forests (2016)') + ': ' + parks.length + ' · ' + nf(pr, 2) + ' ha (' + nf(pr / a * 100, 2) + '%)' + (LOADED.rth ? '<br>' + L2('RTH data dimuat', 'Loaded green space') + ': ' + nf(rb / 1e4, 2) + ' ha (' + nf(rb / 1e4 / a * 100, 1) + '%)' : '') + '</div>');
     }
    }).addTo(map);
    LOADED[kind] = g;
    var cb = $(isB ? '#lyBatas' : '#lyRthBig'); cb.disabled = false; cb.checked = true; cb.onchange = function () { if (this.checked) LY[kind].addTo(map); else map.removeLayer(LY[kind]); renderLegend(); };
    $(isB ? '#batasNote' : '#rthBigNote').textContent = g.features.length + ' ' + L2('fitur', 'features');
    try { map.fitBounds(LY[kind].getBounds(), { padding: [10, 10] }); } catch (e) {}
    msg(esc(file.name) + ': ' + g.features.length + ' ' + L2('fitur dimuat. Klik wilayah untuk melihat luas dan capaian RTH.', 'features loaded. Click an area to see its size and green space.'), 6000);
    renderLegend();
   });
  };
 };
 $('#fBatas').onchange = function () { if (this.files[0]) handle('batas')(this.files[0]); this.value = ''; };
 $('#fRth').onchange = function () { if (this.files[0]) handle('rth')(this.files[0]); this.value = ''; };
 var dz = $('#drop');
 ['dragenter', 'dragover'].forEach(function (e) { dz.addEventListener(e, function (ev) { ev.preventDefault(); dz.classList.add('over'); }); });
 ['dragleave', 'drop'].forEach(function (e) { dz.addEventListener(e, function (ev) { ev.preventDefault(); dz.classList.remove('over'); }); });
 dz.addEventListener('drop', function (ev) { var f = ev.dataTransfer.files[0]; if (!f) return; handle(/rth|hijau|green/i.test(f.name) ? 'rth' : 'batas')(f); });
}

/* ---------------- Data & capaian ---------------- */
function renderData() {
 var rows = inv(), totA = sumBy(G.bwp, function (b) { return b.luas_km2; }) * 100, pub = sumBy(rows, function (r) { return r.kepemilikan === 'privat' ? 0 : r.luas_m2; }) / 1e4;
 $('#kpis').innerHTML = [
  [nf(totA) + ' ha', L2('Luas kota (batas BWP)', 'City area (BWP boundaries)')],
  [nf(totA * .2) + ' ha', L2('Kebutuhan RTH publik 20%', 'Public green space needed (20%)')],
  [rows.length, L2('Taman & hutan kota tercatat', 'Parks & urban forests recorded')],
  [nf(pub, 1) + ' ha', L2('Luas tercatat', 'Recorded area') + ' (' + nf(pub / totA * 100, 2) + '%)']
 ].map(function (k) { return '<div class="card kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
 renderCmp();
 var bar = function (p) { return '<div class="bar" title="' + nf(p, 2) + '%"><i style="width:' + Math.min(100, p / 30 * 100) + '%"></i><span class="t20" style="left:66.66%"></span></div>'; };
 var h = '<thead><tr><th>BWP</th><th class="num">' + L2('Luas (ha)', 'Area (ha)') + '</th><th class="num">' + L2('RTH 30% (ha)', '30% green (ha)') + '</th><th class="num">' + L2('Publik 20% (ha)', 'Public 20% (ha)') + '</th><th class="num">' + L2('Privat 10% (ha)', 'Private 10% (ha)') + '</th><th class="num">' + L2('Taman & hutan kota', 'Parks & forests') + '</th><th class="num">' + L2('ha', 'ha') + '</th><th class="num">%</th><th>' + L2('terhadap 30%', 'vs 30%') + '</th></tr></thead><tbody>';
 var T0 = { a: 0, n: 0, r: 0 };
 G.bwp.forEach(function (b) {
  var a = b.luas_km2 * 100, rr = rows.filter(function (r) { return r.bwp === b.id; }), ra = sumBy(rr, function (r) { return r.luas_m2; }) / 1e4, p = ra / a * 100;
  T0.a += a; T0.n += rr.length; T0.r += ra;
  h += '<tr><td><button type="button" class="link-arrow" style="all:unset;cursor:pointer;color:var(--lk-green);font-weight:600" data-bw="' + b.id + '">' + esc(b.nama) + '</button></td><td class="num">' + nf(a) + '</td><td class="num">' + nf(a * .3) + '</td><td class="num">' + nf(a * .2) + '</td><td class="num">' + nf(a * .1) + '</td><td class="num">' + rr.length + '</td><td class="num">' + nf(ra, 2) + '</td><td class="num">' + nf(p, 2) + '</td><td>' + bar(p) + '</td></tr>';
 });
 h += '</tbody><tfoot><tr><td>' + L2('Kota Malang', 'Malang City') + '</td><td class="num">' + nf(T0.a) + '</td><td class="num">' + nf(T0.a * .3) + '</td><td class="num">' + nf(T0.a * .2) + '</td><td class="num">' + nf(T0.a * .1) + '</td><td class="num">' + T0.n + '</td><td class="num">' + nf(T0.r, 2) + '</td><td class="num">' + nf(T0.r / T0.a * 100, 2) + '</td><td>' + bar(T0.r / T0.a * 100) + '</td></tr></tfoot>';
 $('#needTbl').innerHTML = h;
 $$('[data-bw]', $('#needTbl')).forEach(function (b) { b.onclick = function () { location.hash = '#peta'; setTimeout(function () { selectBwp(b.getAttribute('data-bw'), true); }, 300); }; });
 var kt = KEC.reduce(function (s, k) { return s + k[1]; }, 0);
 var T1 = [0, 0, 0, 0];
 $('#kecTbl').innerHTML = '<thead><tr><th>' + L2('Kecamatan', 'District') + '</th><th class="num">' + L2('Luas (ha)', 'Area (ha)') + '</th><th class="num">' + L2('RTH 30% (ha)', '30% green (ha)') + '</th><th class="num">' + L2('Publik 20% (ha)', 'Public 20% (ha)') + '</th><th class="num">' + L2('Privat 10% (ha)', 'Private 10% (ha)') + '</th><th class="num">' + L2('Jalur hijau', 'Green belts') + '</th><th class="num">' + L2('Taman kota', 'City parks') + '</th><th class="num">' + L2('Taman lingk.', 'Nbhd parks') + '</th><th class="num">' + L2('Lain-lain', 'Other') + '</th><th class="num">' + L2('RTH tercatat (ha)', 'Recorded (ha)') + '</th><th class="num">%</th></tr></thead><tbody>' +
  KEC.map(function (k) { var a = k[1] * 100, r = KEC_RTH[k[0]], rs = r.reduce(function (s, v) { return s + v; }, 0) / 1e4; T1.forEach(function (_, i) { T1[i] += r[i]; }); return '<tr><td>' + k[0] + '</td><td class="num">' + nf(a) + '</td><td class="num">' + nf(a * .3) + '</td><td class="num">' + nf(a * .2) + '</td><td class="num">' + nf(a * .1) + '</td>' + r.map(function (v) { return '<td class="num">' + nf(v / 1e4, 2) + '</td>'; }).join('') + '<td class="num"><b>' + nf(rs, 2) + '</b></td><td class="num">' + nf(rs / a * 100, 2) + '%</td></tr>'; }).join('') +
  '</tbody><tfoot><tr><td>' + L2('Kota Malang', 'Malang City') + '</td><td class="num">' + nf(kt * 100) + '</td><td class="num">' + nf(kt * 30) + '</td><td class="num">' + nf(kt * 20) + '</td><td class="num">' + nf(kt * 10) + '</td>' + T1.map(function (v) { return '<td class="num">' + nf(v / 1e4, 2) + '</td>'; }).join('') + '<td class="num">' + nf(T1.reduce(function (s, v) { return s + v; }, 0) / 1e4, 2) + '</td><td class="num">' + nf(T1.reduce(function (s, v) { return s + v; }, 0) / 1e4 / (kt * 100) * 100, 2) + '%</td></tr></tfoot>';
 renderMp2012();
 renderDataViz();
 renderInv();
}
var MPT = { hutan: ['Hutan kota', 'Urban forest'], taman: ['Taman', 'Parks'], lapangan: ['Lapangan', 'Sports fields'], makam: ['Makam', 'Cemeteries'], jalan: ['Jalur hijau jalan', 'Road green belts'], sungai: ['Sempadan sungai', 'River setbacks'], rel: ['Sempadan rel KA', 'Rail setbacks'], sutt: ['Sempadan SUTT', 'Power-line setbacks'] };
function renderMp2012() {
 var el = $('#mpTbl'); if (!el || !G.mp2012) return;
 var ks = Object.keys(MPT), tot = {}, ta = 0;
 var h = '<thead><tr><th>BWP</th>' + ks.map(function (k) { return '<th class="num">' + L2(MPT[k][0], MPT[k][1]) + '</th>'; }).join('') + '<th class="num">' + L2('Jumlah (ha)', 'Total (ha)') + '</th><th class="num">' + L2('% luas', '% of area') + '</th><th class="num">' + L2('tanpa sempadan', 'excl. setbacks') + '</th></tr></thead><tbody>';
 BWP_IDS.forEach(function (b) {
  var m = G.mp2012[b]; if (!m) return; var sum = 0, core = 0; ta += m.luas_ha;
  h += '<tr><td>' + esc(bwpName(b)) + '</td>' + ks.map(function (k) { var v = m.rth[k] || 0; sum += v; if (['sungai', 'rel', 'sutt'].indexOf(k) < 0) core += v; tot[k] = (tot[k] || 0) + v; return '<td class="num">' + (v ? nf(v, 2) : '–') + '</td>'; }).join('') +
   '<td class="num"><b>' + nf(sum, 2) + '</b></td><td class="num">' + nf(sum / m.luas_ha * 100, 1) + '%</td><td class="num">' + nf(core / m.luas_ha * 100, 1) + '%</td></tr>';
 });
 var S = ks.reduce(function (s, k) { return s + (tot[k] || 0); }, 0), C = ['hutan', 'taman', 'lapangan', 'makam', 'jalan'].reduce(function (s, k) { return s + (tot[k] || 0); }, 0);
 h += '</tbody><tfoot><tr><td>' + L2('Kota Malang', 'Malang City') + '</td>' + ks.map(function (k) { return '<td class="num">' + nf(tot[k] || 0, 2) + '</td>'; }).join('') + '<td class="num">' + nf(S, 2) + '</td><td class="num">' + nf(S / ta * 100, 1) + '%</td><td class="num">' + nf(C / ta * 100, 1) + '%</td></tr></tfoot>';
 el.innerHTML = h;
}
/* ---------------- Diagram data (pengganti tampilan tabel) ---------------- */
var VSLOT = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
var nf1 = function (v) { return nf(v, v >= 100 ? 0 : (v >= 10 ? 1 : 2)); };
var vleg = function (items) { return '<ul class="vleg">' + items.map(function (it) { return '<li><i style="background:' + it.c + '"></i>' + esc(it.n) + (it.v != null ? ' <b>' + it.v + '</b>' : '') + '</li>'; }).join('') + '</ul>'; };
/* Pai 3D (elips miring + dinding samping). Label persen ditulis langsung pada irisan >= 4%. */
function pie3d(parts, unit) {
 parts = parts.filter(function (p) { return p.v > 0; });
 var tot = sumBy(parts, function (p) { return p.v; }); if (!tot) return '';
 var W = 360, H = 250, cx = 180, cy = 108, rx = 118, ry = 64, d = 22, a = -Math.PI / 2;
 var P = function (t, dy) { return (cx + rx * Math.cos(t)).toFixed(2) + ' ' + (cy + (dy || 0) + ry * Math.sin(t)).toFixed(2); };
 var sl = parts.map(function (p) { var a1 = a, a2 = a + p.v / tot * 2 * Math.PI; a = a2; return { p: p, a1: a1, a2: a2, f: p.v / tot }; });
 var tip = function (s) { return esc(s.p.n) + ': ' + nf1(s.p.v) + ' ' + unit + ' (' + nf(s.f * 100, 1) + '%)'; };
 var side = '', top = '', lab = [];
 sl.forEach(function (s) {
  /* dinding depan: bagian busur pada 0..π (sisi bawah elips) */
  [[0, Math.PI]].forEach(function (w) {
   var b = Math.max(s.a1, w[0]), e = Math.min(s.a2, w[1]); if (e - b <= 0.0005) return;
   side += '<path data-tip="' + tip(s) + '" fill="' + s.p.c + '" d="M' + P(b) + ' A' + rx + ' ' + ry + ' 0 0 1 ' + P(e) + ' L' + P(e, d) + ' A' + rx + ' ' + ry + ' 0 0 0 ' + P(b, d) + ' Z"/>';
  });
  var big = s.a2 - s.a1 > Math.PI ? 1 : 0;
  top += s.f >= 0.9999 ? '<ellipse data-tip="' + tip(s) + '" fill="' + s.p.c + '" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/>' :
   '<path data-tip="' + tip(s) + '" fill="' + s.p.c + '" d="M' + cx + ' ' + cy + ' L' + P(s.a1) + ' A' + rx + ' ' + ry + ' 0 ' + big + ' 1 ' + P(s.a2) + ' Z"/>';
  if (s.f >= 0.04) {
   var m = (s.a1 + s.a2) / 2, cs = Math.cos(m), sn = Math.sin(m), ex = sn > 0 ? d : 0;
   lab.push({ x0: cx + rx * .98 * cs, y0: cy + ry * .98 * sn + ex * .5, x: cx + (rx + 16) * cs, y: cy + (ry + 14) * sn + ex, r: cs >= 0, t: nf(s.f * 100, s.f < .1 ? 1 : 0) + '%' });
  }
 });
 /* hindari label bertumpuk: dorong per sisi dengan jarak minimum 14 px */
 [true, false].forEach(function (r) {
  var L = lab.filter(function (l) { return l.r === r; }).sort(function (x, y) { return x.y - y.y; });
  for (var i = 1; i < L.length; i++) if (L[i].y - L[i - 1].y < 14) L[i].y = L[i - 1].y + 14;
 });
 var lt = lab.map(function (l) { var tx = l.x + (l.r ? 4 : -4); return '<line x1="' + l.x0.toFixed(1) + '" y1="' + l.y0.toFixed(1) + '" x2="' + l.x.toFixed(1) + '" y2="' + l.y.toFixed(1) + '"/><text class="pc" x="' + tx.toFixed(1) + '" y="' + (l.y + 4).toFixed(1) + '" text-anchor="' + (l.r ? 'start' : 'end') + '">' + l.t + '</text>'; }).join('');
 return '<svg class="pie3d" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(parts.map(function (p) { return p.n + ' ' + nf1(p.v) + ' ' + unit; }).join('; ')) + '">' +
  '<g class="side">' + side + '</g><g class="side" style="pointer-events:none"><path fill="#000" opacity=".22" d="M' + P(0) + ' A' + rx + ' ' + ry + ' 0 0 1 ' + P(Math.PI) + ' L' + P(Math.PI, d) + ' A' + rx + ' ' + ry + ' 0 0 0 ' + P(0, d) + ' Z" style="stroke:none"/></g>' +
  '<g class="top">' + top + '</g>' + lt + '</svg>';
}
/* Batang horizontal: rows = [{lab, segs:[{v,c,n}], val, note, bw}] */
function hbars(rows, max, unit) {
 return '<div class="hb' + (rows[0] && rows[0].pairs ? ' pairs' : '') + '">' + rows.map(function (r) {
  var lab = r.bw ? '<button type="button" data-bw="' + r.bw + '">' + esc(r.lab) + '</button>' : esc(r.lab);
  var trk;
  if (r.pairs) trk = '<div class="trk two">' + r.pairs.map(function (q) { return '<div><span class="seg-i" data-tip="' + esc(q.n) + ': ' + nf1(q.v) + ' ' + unit + '" style="width:' + (q.v / max * 100) + '%;background:' + q.c + ';border-radius:0 4px 4px 0"></span></div>'; }).join('') + '</div>';
  else trk = '<div class="trk">' + r.segs.filter(function (q) { return q.v > 0; }).map(function (q) { return '<span class="seg-i" data-tip="' + esc(r.lab) + ' · ' + esc(q.n) + ': ' + nf1(q.v) + ' ' + unit + '" style="width:' + (q.v / max * 100) + '%;background:' + q.c + '"></span>'; }).join('') + '</div>';
  return '<div class="lab">' + lab + '</div>' + trk + '<div class="val">' + r.val + '</div>' + (r.note ? '<div class="note">' + r.note + '</div>' : '');
 }).join('') + '</div>';
}
function vcard(title, sub, body) { return '<div class="card"><h3>' + title + '</h3>' + (sub ? '<p class="sub">' + sub + '</p>' : '') + body + '</div>'; }
function renderDataViz() {
 var rows = inv();
 /* 1. Kebutuhan per BWP */
 var b1 = G.bwp.map(function (b) {
  var a = b.luas_km2 * 100, rr = rows.filter(function (r) { return r.bwp === b.id; }), ra = sumBy(rr, function (r) { return r.luas_m2; }) / 1e4;
  return { id: b.id, n: b.nama, a: a, ra: ra, cnt: rr.length };
 });
 var m1 = Math.max.apply(null, b1.map(function (x) { return x.a * .3; }));
 var pub = L2('RTH publik 20%', 'Public green 20%'), prv = L2('RTH privat 10%', 'Private green 10%');
 var h1 = vcard(L2('Kebutuhan RTH 30% per BWP', '30% green-space need by BWP'), L2('Hektare; catatan di bawah batang = taman & hutan kota SK 2016 dan persentasenya terhadap luas BWP.', 'Hectares; the note under each bar = 2016-decree parks & urban forests and their share of the BWP area.'),
  hbars(b1.map(function (x) { return { lab: x.n.replace('Malang ', ''), bw: x.id, segs: [{ v: x.a * .2, c: 'var(--rth)', n: pub }, { v: x.a * .1, c: 'var(--rth-pale)', n: prv }], val: nf(x.a * .3) + ' <small>ha</small>', note: L2('Taman & hutan kota: ', 'Parks & forests: ') + x.cnt + ' ' + L2('lokasi', 'sites') + ' · ' + nf(x.ra, 2) + ' ha (' + nf(x.ra / x.a * 100, 2) + '%)' }; }), m1, 'ha') +
  vleg([{ c: 'var(--rth)', n: pub }, { c: 'var(--rth-pale)', n: prv }]));
 var p1 = b1.map(function (x, i) { return { n: x.n.replace('Malang ', ''), v: x.ra, c: VSLOT[i % 6] }; });
 var t1 = sumBy(b1, function (x) { return x.ra; });
 var h2 = vcard(L2('Sebaran taman & hutan kota per BWP', 'Parks & urban forests by BWP'), L2('Total ', 'Total ') + nf(t1, 2) + ' ha · ' + rows.length + ' ' + L2('lokasi', 'sites'),
  pie3d(p1, 'ha') + vleg(p1.map(function (p) { return { c: p.c, n: p.n, v: nf(p.v, 2) + ' ha' }; })));
 $('#needViz').innerHTML = h1 + h2;
 $$('[data-bw]', $('#needViz')).forEach(function (b) { b.onclick = function () { location.hash = '#peta'; setTimeout(function () { selectBwp(b.getAttribute('data-bw'), true); }, 300); }; });

 /* 2. RTH eksisting Master Plan 2012 — 8 jenis diringkas jadi 5 kelompok (rincian di tabel) */
 if (G.mp2012) {
  var GR = [[['sungai'], L2('Sempadan sungai', 'River setbacks')], [['jalan'], L2('Jalur hijau jalan', 'Road green belts')], [['hutan', 'taman'], L2('Hutan kota & taman', 'Urban forests & parks')], [['lapangan', 'makam'], L2('Lapangan & makam', 'Sports fields & cemeteries')], [['rel', 'sutt'], L2('Sempadan rel & SUTT', 'Rail & power-line setbacks')]];
  var b2 = BWP_IDS.filter(function (b) { return G.mp2012[b]; }).map(function (b) {
   var m = G.mp2012[b], g = GR.map(function (x) { return x[0].reduce(function (s, k) { return s + (m.rth[k] || 0); }, 0); });
   return { id: b, n: bwpName(b).replace('Malang ', ''), g: g, t: g.reduce(function (s, v) { return s + v; }, 0), a: m.luas_ha };
  });
  var m2 = Math.max.apply(null, b2.map(function (x) { return x.t; }));
  var h3 = vcard(L2('Komposisi RTH eksisting per BWP', 'Existing green space by BWP'), L2('Hektare; angka kanan = jumlah dan persentasenya terhadap luas BWP.', 'Hectares; right-hand figure = total and its share of the BWP area.'),
   hbars(b2.map(function (x) { return { lab: x.n, segs: x.g.map(function (v, i) { return { v: v, c: VSLOT[i], n: GR[i][1] }; }), val: nf(x.t, 0) + ' <small>ha · ' + nf(x.t / x.a * 100, 1) + '%</small>' }; }), m2, 'ha') +
   vleg(GR.map(function (x, i) { return { c: VSLOT[i], n: x[1] }; })));
  var p2 = GR.map(function (x, i) { return { n: x[1], v: sumBy(b2, function (y) { return y.g[i]; }), c: VSLOT[i] }; });
  var t2 = sumBy(p2, function (p) { return p.v; });
  var h4 = vcard(L2('Komposisi RTH eksisting Kota Malang', 'Existing green space, Malang City'), L2('Total ', 'Total ') + nf(t2, 0) + ' ha',
   pie3d(p2, 'ha') + vleg(p2.map(function (p) { return { c: p.c, n: p.n, v: nf(p.v, 0) + ' ha' }; })));
  $('#mpViz').innerHTML = h3 + h4;
 }

 /* 3. Kebutuhan per kecamatan */
 var KT = [L2('Jalur hijau', 'Green belts'), L2('Taman kota', 'City parks'), L2('Taman lingkungan', 'Neighbourhood parks'), L2('Lain-lain', 'Other')];
 var KC = ['var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];
 var b3 = KEC.map(function (k) { var a = k[1] * 100, r = KEC_RTH[k[0]]; return { n: k[0], a: a, r: r.map(function (v) { return v / 1e4; }), rs: r.reduce(function (s, v) { return s + v; }, 0) / 1e4 }; });
 var m3 = Math.max.apply(null, b3.map(function (x) { return x.a * .2; }));
 var need = L2('Kebutuhan RTH publik 20%', 'Public green need (20%)'), rec = L2('RTH publik tercatat', 'Recorded public green');
 var h5 = vcard(L2('Kebutuhan dan capaian RTH publik per kecamatan', 'Public green-space need and record by district'), L2('Hektare; angka kanan = RTH tercatat dan persentasenya terhadap luas kecamatan.', 'Hectares; right-hand figure = recorded green space and its share of the district area.'),
  hbars(b3.map(function (x) { return { lab: x.n, pairs: [{ v: x.a * .2, c: 'var(--need)', n: need }, { v: x.rs, c: 'var(--rth)', n: rec }], val: nf(x.rs, 1) + ' <small>/ ' + nf(x.a * .2) + ' ha · ' + nf(x.rs / x.a * 100, 2) + '%</small>' }; }), m3, 'ha') +
  vleg([{ c: 'var(--need)', n: need }, { c: 'var(--rth)', n: rec }]));
 var p3 = KT.map(function (n, i) { return { n: n, v: sumBy(b3, function (x) { return x.r[i]; }), c: KC[i] }; });
 var h6 = vcard(L2('Komposisi RTH publik tercatat', 'Recorded public green space by type'), L2('Lima kecamatan, total ', 'Five districts, total ') + nf(sumBy(p3, function (p) { return p.v; }), 1) + ' ha',
  pie3d(p3, 'ha') + vleg(p3.map(function (p) { return { c: p.c, n: p.n, v: nf(p.v, 1) + ' ha' }; })));
 $('#kecViz').innerHTML = h5 + h6;
}
/* Tombol Diagram | Tabel */
$$('[data-vt]').forEach(function (g) {
 var key = g.getAttribute('data-vt');
 $$('button', g).forEach(function (b) {
  b.addEventListener('click', function () {
   var v = b.getAttribute('data-v');
   $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
   $$('[data-vp="' + key + '"]').forEach(function (p) { p.hidden = (p.classList.contains('viz') ? 'chart' : 'table') !== v; });
  });
 });
});
/* Tooltip ringan untuk elemen ber-data-tip */
(function () {
 var tip = document.createElement('div'); tip.className = 'vtip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
 var place = function (e) { var x = e.clientX + 14, y = e.clientY + 14, w = tip.offsetWidth, h = tip.offsetHeight; if (x + w > innerWidth - 8) x = e.clientX - w - 14; if (y + h > innerHeight - 8) y = e.clientY - h - 14; tip.style.left = x + 'px'; tip.style.top = y + 'px'; };
 document.addEventListener('pointerover', function (e) { var t = e.target.closest && e.target.closest('.viz [data-tip]'); if (!t) return; tip.textContent = t.getAttribute('data-tip'); tip.classList.add('on'); place(e); });
 document.addEventListener('pointermove', function (e) { if (tip.classList.contains('on')) place(e); });
 document.addEventListener('pointerout', function (e) { var t = e.target.closest && e.target.closest('.viz [data-tip]'); if (t) tip.classList.remove('on'); });
})();
var INV_N = 16, invAll = false;
function goInv(id) {
 var r = inv().filter(function (x) { return String(x.id) === String(id); })[0]; if (!r) return;
 location.hash = '#peta';
 setTimeout(function () {
  if (r._base) openTaman(r.id, true);
  else if (r.lat && mapReady) { map.flyTo([r.lat, r.lng], 17, { duration: .7 }); L.popup().setLatLng([r.lat, r.lng]).setContent('<div class="pop"><h4>' + esc(r.nama) + '</h4><div class="acts"><a href="' + svUrl(r.lat, r.lng) + '" target="_blank" rel="noopener">Street View ↗</a></div></div>').openOn(map); }
 }, 350);
}
/* ---------------- Video RTH ---------------- */
var VID = (window.SIM_VIDEO || []).slice().sort(function (a, b) { return a.no - b.no; });
var tamanById = function (id) { return G.taman.filter(function (t) { return t.id === id; })[0]; };
var vidsOf = function (tid) { return VID.filter(function (v) { return v.taman === tid; }); };
var vidDate = function (v) { return !v.tanggal ? '' : lang() === 'en' ? v.tanggal.replace(/^(\d+) (\w+) (\d{4})$/, function (m, d, mo, y) { var M = { Januari: 'January', Februari: 'February', Maret: 'March', April: 'April', Mei: 'May', Juni: 'June', Juli: 'July', Agustus: 'August', September: 'September', Oktober: 'October', November: 'November', Desember: 'December' }; return d + ' ' + (M[mo] || mo) + ' ' + y; }) : v.tanggal; };
var ytThumb = function (id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; };
function vidRth(v) {
 /* nama RTH dan luasnya untuk video */
 var t = v.taman ? tamanById(v.taman) : null;
 if (t) return { nama: t.nama, info: catName(t.kategori) + ' · BWP ' + bwpName(t.bwp).replace('Malang ', '') + (t.luas_m2 ? ' · ' + nf(t.luas_m2) + ' m²' : '') };
 if (v.koridor === 'brantas') return { nama: v.rth || L2('Koridor Sungai Brantas', 'Brantas River corridor'), info: (v.luas_m2 ? nf(v.luas_m2) + ' m² · ' : '') + L2('Potensi RTH sempadan sungai', 'Potential river-corridor green space') };
 return { nama: v.rth || v.judul, info: v.luas_m2 ? nf(v.luas_m2) + ' m²' : '' };
}
function vidKey(v) { return v.taman && tamanById(v.taman) ? v.taman : (v.start ? 'pt' : ''); }
/* titik mulai rekaman video koridor sungai: popup sementara, tanpa penanda tetap di peta */
function openVidPoint(v) {
 if (!mapReady) { location.hash = '#peta'; setTimeout(function () { openVidPoint(v); }, 350); return; }
 if (location.hash !== '#peta') location.hash = '#peta';
 var ll = [v.start[0], v.start[1]], r = vidRth(v);
 map.flyTo(ll, 17, { duration: .7 });
 var html = '<div class="pop"><h4>' + esc(v.no + '. ' + v.judul) + '</h4><div class="small muted">' + esc(r.nama) + (r.info ? ' · ' + esc(r.info) : '') + '</div>' +
  '<div class="small muted">' + L2('Titik awal rekaman video', 'Recording start point') + (v.tanggal ? ' · ' + esc(vidDate(v)) : '') + '</div>' +
  '<div class="acts">' + (v.yt ? '<a href="#" data-vid="' + v.no + '">▶ ' + L2('Video', 'Video') + '</a>' : '') + '<a href="' + svUrl(ll[0], ll[1]) + '" target="_blank" rel="noopener">Street View ↗</a><a href="' + gmUrl(ll[0], ll[1]) + '" target="_blank" rel="noopener">Google Maps ↗</a></div></div>';
 setTimeout(function () {
  L.popup({ maxWidth: 290, autoPanPadding: [20, 20] }).setLatLng(ll).setContent(html).openOn(map);
  $$('.leaflet-popup [data-vid]').forEach(function (x) { x.onclick = function (e) { e.preventDefault(); playVid(+x.getAttribute('data-vid')); }; });
  var me = $('#map'); if (me && me.scrollIntoView) me.scrollIntoView({ behavior: 'smooth', block: 'center' });
 }, 120);
}
function showVidOnMap(no) {
 /* buka titik RTH terkait di peta (tanpa tautan video di peta) */
 var v = VID.filter(function (x) { return x.no === no; })[0]; if (!v) return; var tid = vidKey(v); if (!tid) return;
 closeVid(); if (tid === 'pt') openVidPoint(v); else openTaman(tid, true);
}
var vidLast = null;
function playVid(no) {
 var v = VID.filter(function (x) { return x.no === no; })[0]; if (!v || !v.yt) return;
 vidLast = D.activeElement; var r = vidRth(v);
 $('#vpTitle').textContent = v.no + '. ' + v.judul + ' · ' + r.nama;
 $('#vpFrame').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.yt) + '?autoplay=1&rel=0&modestbranding=1" title="' + esc(v.judul) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
 $('#vpCap').innerHTML = esc(r.nama) + (r.info ? ' · ' + esc(r.info) : '') + (v.tanggal ? ' · ' + L2('direkam ', 'recorded ') + esc(vidDate(v)) : '') + (v.ket ? '<br>' + esc(v.ket) : '') + ' · <a href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.yt) + '" target="_blank" rel="noopener">YouTube ↗</a>';
 $('#vpMap').hidden = !vidKey(v); $('#vpMap').onclick = function () { showVidOnMap(v.no); };
 $('#vp').classList.add('on'); D.body.style.overflow = 'hidden'; $('#vpClose').focus();
}
function closeVid() { $('#vpFrame').innerHTML = ''; $('#vp').classList.remove('on'); D.body.style.overflow = ''; if (vidLast && vidLast.focus) vidLast.focus(); }
$('#vpClose').onclick = closeVid;
D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#vp').classList.contains('on')) closeVid(); });
var vidF = '';
function renderVideo() {
 var rows = VID.filter(function (v) { return !vidF || (vidF === 'brantas' ? v.koridor === 'brantas' : !!v.taman); });
 var ready = VID.filter(function (v) { return v.yt; }).length;
 $('#vidCount').textContent = rows.length + ' video' + (ready < VID.length ? ' · ' + ready + ' ' + L2('siap diputar', 'ready to play') : '');
 var note = $('#vidNote'); if (note) note.textContent = VID.length ? VID.length + '' : '';
 $('#vidGrid').innerHTML = rows.map(function (v) {
  var r = vidRth(v);
  return '<div class="vid-card"><button type="button" class="vid-th" data-play="' + v.no + '"' + (v.yt ? ' style="background-image:url(' + ytThumb(v.yt) + ')" aria-label="' + L2('Putar ', 'Play ') + esc(v.judul) + '"' : ' disabled') + '><span class="no">' + v.no + '</span>' + (v.koridor === 'brantas' ? '<span class="tag">Brantas</span>' : '') + (v.yt ? '<span class="pl"></span>' : '<span class="wait">' + L2('Dalam proses upload', 'Upload in progress') + '</span>') + '</button>' +
   '<div class="vid-bd"><b>' + esc(v.judul) + '</b><small>' + esc(r.nama) + (r.info ? ' · ' + esc(r.info) : '') + '</small>' + (v.tanggal ? '<small>' + L2('Direkam ', 'Recorded ') + esc(vidDate(v)) + '</small>' : '') +
   '<div class="acts">' + (v.yt ? '<button type="button" data-play="' + v.no + '">▶ ' + L2('Putar', 'Play') + '</button>' : '') + (vidKey(v) ? '<button type="button" data-onmap="' + v.no + '">' + L2('Lihat di peta', 'Show on map') + '</button>' : '') + '</div></div></div>';
 }).join('') || '<div class="empty-state">' + L2('Belum ada video.', 'No videos yet.') + '</div>';
 $$('[data-play]', $('#vidGrid')).forEach(function (b) { b.onclick = function () { playVid(+b.getAttribute('data-play')); }; });
 $$('[data-onmap]', $('#vidGrid')).forEach(function (b) { b.onclick = function () { showVidOnMap(+b.getAttribute('data-onmap')); }; });
 vidRows();
}
/* galeri video: tampil 2 baris, sisanya lewat tombol Selengkapnya */
var vidAll = false;
function vidRows() {
 var g = $('#vidGrid'), b = $('#vidMore'); if (!g) return; var it = $$('.vid-card', g);
 var cols = (getComputedStyle(g).gridTemplateColumns || '').split(' ').filter(function (v) { return /px$/.test(v); }).length || 4;
 var lim = vidAll ? 1e4 : cols * 2;
 it.forEach(function (e, k) { e.classList.toggle('vx', k >= lim); });
 if (b) { b.hidden = it.length <= cols * 2; b.textContent = vidAll ? L2('Ringkas', 'Show fewer') : L2('Selengkapnya (' + it.length + ' video)', 'Show all (' + it.length + ' videos)'); }
}
if ($('#vidMore')) $('#vidMore').onclick = function () { vidAll = !vidAll; vidRows(); if (!vidAll) $('#vidGrid').scrollIntoView({ block: 'nearest' }); };
window.addEventListener('resize', function () { vidRows(); });
window.addEventListener('hashchange', function () { setTimeout(vidRows, 60); });
$$('#vidSeg button').forEach(function (b) { b.onclick = function () { vidF = b.getAttribute('data-f'); vidAll = false; $$('#vidSeg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); renderVideo(); }; });
function renderInv() {
 var ks = $('#invKec'), js = $('#invJenis'), ss = $('#invSort'), kv = ks.value, jv = js.value, sv = ss.value || 'luas';
 ks.innerHTML = '<option value="">' + L2('Semua BWP', 'All BWPs') + '</option>' + G.bwp.map(function (b) { return '<option value="' + b.id + '">' + esc(b.nama) + '</option>'; }).join(''); ks.value = kv;
 js.innerHTML = '<option value="">' + L2('Semua kategori', 'All categories') + '</option>' + Object.keys(CAT).map(function (c) { return '<option value="' + c + '">' + catName(c) + '</option>'; }).join(''); js.value = jv;
 ss.innerHTML = '<option value="luas">' + L2('Urut: terluas', 'Sort: largest') + '</option><option value="nama">' + L2('Urut: nama A–Z', 'Sort: name A–Z') + '</option><option value="bwp">' + L2('Urut: BWP', 'Sort: BWP') + '</option>'; ss.value = sv;
 var q = ($('#invQ').value || '').toLowerCase();
 var rows = inv().filter(function (r) { return (!kv || r.bwp === kv) && (!jv || r.kategori === jv) && (!q || (r.nama + ' ' + (r.kelurahan || '')).toLowerCase().indexOf(q) >= 0); });
 rows.sort(sv === 'nama' ? function (a, b) { return a.nama.localeCompare(b.nama); } : sv === 'bwp' ? function (a, b) { return BWP_IDS.indexOf(a.bwp) - BWP_IDS.indexOf(b.bwp) || (b.luas_m2 || 0) - (a.luas_m2 || 0); } : function (a, b) { return (b.luas_m2 || 0) - (a.luas_m2 || 0); });
 var shown = rows.slice(0, invAll || q || kv || jv ? rows.length : INV_N);
 $('#invGrid').innerHTML = shown.map(function (r) {
  var go = r._base || r.lat, c = (CAT[r.kategori] || CAT.lainnya)[2];
  var meta = esc(bwpName(r.bwp).replace('Malang ', '')) + (r.luas_m2 ? ' · ' + nf(r.luas_m2) + ' m²' : '') + ' · ' + catName(r.kategori);
  return go ? '<button type="button" class="inv-b" data-go="' + esc(r.id) + '" title="' + esc(r.nama) + ' — ' + L2('buka di peta', 'open on the map') + '"><i style="background:' + c + '"></i><span><b>' + esc(r.nama) + '</b><small>' + meta + '</small></span><em aria-hidden="true">→</em></button>'
   : '<div class="inv-b off"><i style="background:' + c + '"></i><span><b>' + esc(r.nama) + '</b><small>' + meta + ' · ' + L2('tanpa koordinat', 'no coordinates') + '</small></span></div>';
 }).join('') || '<div class="empty-state">' + L2('Tidak ada data yang cocok.', 'No matching rows.') + '</div>';
 $('#invFoot').innerHTML = '<span>' + rows.length + ' ' + L2('lokasi', 'sites') + ' · ' + nf(sumBy(rows, function (r) { return r.luas_m2; })) + ' m²</span>' +
  (shown.length < rows.length || invAll && rows.length > INV_N ? '<button type="button" class="btn btn-ghost btn-sm" id="invMore">' + (invAll ? L2('Ringkas', 'Show fewer') : L2('Tampilkan semua ' + rows.length + ' lokasi', 'Show all ' + rows.length + ' sites')) + '</button>' : '');
 $$('[data-go]', $('#invGrid')).forEach(function (b) { b.onclick = function () { goInv(b.getAttribute('data-go')); }; });
 var im = $('#invMore'); if (im) im.onclick = function () { invAll = !invAll; renderInv(); if (!invAll) $('#invGrid').scrollIntoView({ block: 'nearest' }); };
 if ($('#invStatus')) $('#invStatus').textContent = EXTRA.length ? EXTRA.length + ' ' + L2('baris impor', 'imported rows') : '';
}
['#invQ', '#invKec', '#invJenis', '#invSort'].forEach(function (s) { $(s).addEventListener('input', renderInv); });
function download(name, text, type) {
 try { var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; D.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); } catch (e) {}
}
var COLS = ['id', 'nama', 'kategori', 'bwp', 'kelurahan', 'kepemilikan', 'luas_m2', 'lat', 'lng', 'sumber', 'tahun'];
if ($('#btnTpl')) $('#btnTpl').onclick = function () { download('templat-sim-rth.csv', COLS.join(';') + '\nRTH-001;Taman Contoh;taman;tengah;Kauman;publik;1250;-7.9822;112.6305;Survei tim 2026;2026\n', 'text/csv'); };
if ($('#btnExp')) $('#btnExp').onclick = function () { download('sim-rth-inventaris.json', JSON.stringify(inv().map(function (r) { var o = {}; COLS.forEach(function (c) { o[c] = r[c]; }); return o; }), null, 1), 'application/json'); };
if ($('#btnReset')) $('#btnReset').onclick = function () { EXTRA = []; store.set('simrth-extra', '[]'); renderAll(); };
function parseCSV(txt) {
 var lines = txt.replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); }); if (!lines.length) return [];
 var sep = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ';' : ',';
 var split = function (l) { var out = [], cur = '', q = false; for (var i = 0; i < l.length; i++) { var ch = l[i]; if (ch === '"') { if (q && l[i + 1] === '"') { cur += '"'; i++; } else q = !q; } else if (ch === sep && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map(function (s) { return s.trim(); }); };
 var head = split(lines[0]).map(function (h) { return h.toLowerCase(); });
 return lines.slice(1).map(function (l) { var v = split(l), o = {}; head.forEach(function (h, i) { o[h] = v[i]; }); return o; });
}
if ($('#fCsv')) $('#fCsv').onchange = function () {
 var f = this.files[0]; if (!f) return; var fr = new FileReader();
 fr.onload = function () {
  var rows; try { rows = /\.json$/i.test(f.name) ? JSON.parse(fr.result) : parseCSV(fr.result); } catch (e) { $('#invStatus').textContent = L2('Berkas tidak dapat dibaca.', 'Could not read the file.'); return; }
  var num = function (v) { if (v == null || v === '') return null; var n = parseFloat(String(v).replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return isNaN(n) ? null : n; };
  var ok = (rows || []).map(function (r, i) {
   var b = String(r.bwp || '').toLowerCase().replace(/malang|\s|bwp/g, ''); if (b === 'timur laut') b = 'timurlaut';
   return { id: r.id || 'imp-' + Date.now() + '-' + i, nama: r.nama || r.name || '', kategori: CAT[String(r.kategori || '').toLowerCase()] ? String(r.kategori).toLowerCase() : 'lainnya', bwp: BWP[b] ? b : '', kelurahan: r.kelurahan || '', kepemilikan: String(r.kepemilikan || 'publik').toLowerCase() === 'privat' ? 'privat' : 'publik', luas_m2: num(r.luas_m2) || 0, lat: num(r.lat), lng: num(r.lng), sumber: r.sumber || f.name, tahun: r.tahun || '' };
  }).filter(function (r) { return r.nama; });
  EXTRA = EXTRA.concat(ok); store.set('simrth-extra', JSON.stringify(EXTRA));
  renderAll(); $('#invStatus').textContent = ok.length + ' ' + L2('baris ditambahkan', 'rows added');
 };
 fr.readAsText(f); this.value = '';
};

/* ---------------- Kalkulator ---------------- */
function renderCalcScope() {
 var s = $('#cScope'), v = s.value;
 s.innerHTML = '<option value="kota">' + L2('Kota Malang (batas BWP)', 'Malang City (BWP boundaries)') + '</option><option value="bps">' + L2('Kota Malang (BPS, 110,06 km²)', 'Malang City (BPS, 110.06 km²)') + '</option>' +
  G.bwp.map(function (b) { return '<option value="' + b.id + '">BWP ' + esc(b.nama) + '</option>'; }).join('') + KEC.map(function (k) { return '<option value="kec:' + k[0] + '">' + L2('Kec. ', 'District ') + k[0] + '</option>'; }).join('') + '<option value="lain">' + L2('Isian sendiri', 'Custom') + '</option>';
 s.value = v || 'kota'; if (!$('#cArea').value) scopeArea();
}
function scopeArea() {
 var v = $('#cScope').value, a = null;
 if (v === 'kota') a = sumBy(G.bwp, function (b) { return b.luas_km2; }) * 100;
 else if (v === 'bps') a = 11006; else if (BWP[v]) a = BWP[v].luas_km2 * 100;
 else if (v.indexOf('kec:') === 0) a = KEC.filter(function (k) { return 'kec:' + k[0] === v; })[0][1] * 100;
 if (a != null) $('#cArea').value = a.toFixed(1);
 calc();
}
$('#cScope').addEventListener('change', scopeArea);
['#cArea', '#cPub', '#cPrv'].forEach(function (s) { $(s).addEventListener('input', calc); });
$('#cFill').onclick = function () {
 var v = $('#cScope').value;
 if (G.mp2012 && (BWP[v] || v === 'kota' || v === 'bps')) {
  var ids = BWP[v] ? [v] : BWP_IDS, pub = 0;
  ids.forEach(function (b) { var m = G.mp2012[b]; Object.keys(m.rth).forEach(function (k) { pub += m.rth[k]; }); });
  $('#cPub').value = pub.toFixed(2); $('#cPrv').value = '0'; calc();
  $('#calcOut').insertAdjacentHTML('beforeend', '<p class="src">' + L2('Diisi dari RTH eksisting Master Plan RTH 2012 (termasuk sempadan). RTH privat belum terdata.', 'Filled from existing green space in the 2012 Master Plan (including setbacks). Private green space is not yet recorded.') + '</p>');
  return;
 }
 var rows = inv().filter(function (r) { return BWP[v] ? r.bwp === v : true; });
 $('#cPub').value = (sumBy(rows, function (r) { return r.kepemilikan === 'privat' ? 0 : r.luas_m2; }) / 1e4).toFixed(2);
 $('#cPrv').value = (sumBy(rows, function (r) { return r.kepemilikan === 'privat' ? r.luas_m2 : 0; }) / 1e4).toFixed(2);
 calc();
};
function calc() {
 var a = parseFloat($('#cArea').value) || 0, pu = parseFloat($('#cPub').value) || 0, pr = parseFloat($('#cPrv').value) || 0, o = $('#calcOut');
 if (!a) { o.innerHTML = '<p class="muted">' + L2('Isi luas wilayah.', 'Enter the area.') + '</p>'; return; }
 var pp = pu / a * 100, rp = pr / a * 100, tp = pp + rp, sc = function (p) { return Math.min(100, p / 40 * 100); };
 var row = function (l, have, need) { var gap = need - have; return '<div class="res-row"><span>' + l + '</span><b>' + nf(have, 2) + ' / ' + nf(need, 1) + ' ha</b><span class="' + (gap <= 0 ? 'ok' : 'warn') + '">' + (gap <= 0 ? L2('terpenuhi', 'met') : L2('kurang ', 'short ') + nf(gap, 1) + ' ha') + '</span></div>'; };
 o.innerHTML = '<p class="eyebrow">' + L2('Hasil', 'Result') + '</p><p style="font-family:var(--lk-sans);font-stretch:74%;font-size:2.6rem;line-height:1;margin:0">' + nf(tp, 2) + '%</p><p class="muted small">' + L2('RTH total terhadap luas wilayah', 'Total green space as a share of area') + '</p>' +
  '<div class="gauge"><div class="pub" style="width:' + sc(pp) + '%"></div><div class="prv" style="left:' + sc(pp) + '%;width:' + sc(rp) + '%"></div><span class="mk" style="left:50%"><span>20%</span></span><span class="mk" style="left:75%"><span>30%</span></span></div>' +
  '<p class="small muted" style="margin:0 0 10px">■ ' + L2('publik', 'public') + ' ' + nf(pp, 2) + '% · <span style="opacity:.6">■</span> ' + L2('privat', 'private') + ' ' + nf(rp, 2) + '%</p>' +
  row(L2('RTH publik (20%)', 'Public green space (20%)'), pu, a * .2) + row(L2('RTH privat (10%)', 'Private green space (10%)'), pr, a * .1) + row(L2('RTH total (30%)', 'Total green space (30%)'), pu + pr, a * .3) +
  '<p class="src" style="margin-top:12px">' + L2('Acuan: UU No. 26 Tahun 2007 Pasal 29; Permen ATR/BPN No. 14 Tahun 2022 tentang Penyediaan dan Pemanfaatan RTH.', 'Basis: Law No. 26/2007 Article 29; ATR/BPN Ministerial Regulation No. 14/2022 on the Provision and Use of Green Open Space.') + '</p>';
}


/* ---------------- Daftar pustaka (publikasi terkait 2016–2026) ---------------- */
var REFS = {
 uu26: ['Undang-Undang Republik Indonesia', 2007, 'Undang-Undang Nomor 26 Tahun 2007 tentang Penataan Ruang.', '', 'reg', 'UU 26/2007'],
 pp21: ['Peraturan Pemerintah Republik Indonesia', 2021, 'Peraturan Pemerintah Nomor 21 Tahun 2021 tentang Penyelenggaraan Penataan Ruang.', '', 'reg', 'PP 21/2021'],
 atr14: ['Kementerian ATR/BPN', 2022, 'Peraturan Menteri Agraria dan Tata Ruang/Kepala Badan Pertanahan Nasional Nomor 14 Tahun 2022 tentang Penyediaan dan Pemanfaatan Ruang Terbuka Hijau. Berita Negara RI Tahun 2022 Nomor 679.', 'https://peraturan.bpk.go.id/Details/255207', 'reg', 'Permen ATR/BPN 14/2022'],
 who16: ['WHO Regional Office for Europe', 2016, '<i>Urban green spaces and health: A review of evidence</i>. Copenhagen: WHO Regional Office for Europe.', 'https://iris.who.int/handle/10665/345751', 'int', 'WHO, 2016'],
 who17: ['WHO Regional Office for Europe', 2017, '<i>Urban green space interventions and health: A review of impacts and effectiveness</i>. Copenhagen: WHO Regional Office for Europe.', 'https://www.who.int/europe/publications/urban-green-space-interventions-and-health--a-review-of-impacts-and-effectiveness.-full-report', 'int', 'WHO, 2017'],
 wik2018: ['Wikantiyoso, R., & Suhartono, T.', 2018, 'The role of CSR in the revitalization of urban open space for better sustainable urban development. <i>International Review for Spatial Planning and Sustainable Development, 6</i>(4), 5–20.', 'https://doi.org/10.14246/irspsd.6.4_5', 'lab', 'Wikantiyoso & Suhartono, 2018'],
 tut2018: ['Tutuko, P., Subadyo, A. T., & Cahyani, S. D.', 2018, 'Assessment of inclusive historical public spaces in achieving preservation of such areas in Malang, Indonesia. <i>International Review for Spatial Planning and Sustainable Development, 6</i>(4), 76–92.', 'https://eprints.unmer.ac.id/id/eprint/66/', 'lab', 'Tutuko et al., 2018'],
 tut2019a: ['Tutuko, P., Subadyo, A. T., & Jati, R. M. B.', 2019, 'Implementation analysis of green city concept in Malang, Indonesia. <i>International Review for Spatial Planning and Sustainable Development, 7</i>(2), 36–52.', 'https://eprints.unmer.ac.id/id/eprint/112/', 'lab', 'Tutuko, Subadyo, & Jati, 2019'],
 tut2019b: ['Tutuko, P., Wikantiyoso, R., & Juwito', 2019, 'Kajian persentase ruang terbuka hijau pada implementasi revitalisasi taman Kota Malang. <i>Local Wisdom: Jurnal Ilmiah Kajian Kearifan Lokal, 11</i>(1), 16–41.', 'https://eprints.unmer.ac.id/id/eprint/128/', 'lab', 'Tutuko, Wikantiyoso, & Juwito, 2019'],
 aini2019: ['Aini, N., & Shen, Z.', 2019, 'The effect of tree planting within roadside green space on dispersion of CO2 from transportation. <i>International Review for Spatial Planning and Sustainable Development, 7</i>(4), 97–112.', 'https://eprints.unmer.ac.id/id/eprint/1086/', 'lab', 'Aini & Shen, 2019'],
 wik2020a: ['Wikantiyoso, R., Tutuko, P., Suhartono, T., Sulaksono, A. G., & Safrilia, A.', 2020, 'Green City MIS as a sustainable urban GOS provision control implementation model. Case study: The GOS provision in the Brantas riverbanks revitalization, Malang City, Indonesia. <i>International Review for Spatial Planning and Sustainable Development, 8</i>(1), 160–172.', 'https://www.jstage.jst.go.jp/article/irspsd/8/1/8_160/_article/-char/en', 'lab', 'Wikantiyoso et al., 2020a'],
 wik2020b: ['Wikantiyoso, R., Suhartono, T., Sulaksono, A. G., & Wikananda, T. P.', 2020, 'Corporate Social Responsibility (CSR) model in improving the quality of green open space (GOS) to create a livable city. In <i>Corporate Social Responsibility</i>. IntechOpen. ISBN 978-1-83880-939-3.', '', 'lab', 'Wikantiyoso et al., 2020b'],
 wik2020c: ['Wikantiyoso, R.', 2020, '<i>Problematika ruang terbuka hijau: Dilema upaya penyediaan ruang terbuka kota</i>. Malang: Selaras Media Kreasindo. ISBN 978-602-6228-99-4.', '', 'lab', 'Wikantiyoso, 2020'],
 sul2020a: ['Sulaksono, A. G., Wikantiyoso, R., & Suhartono, T.', 2020, 'Controlling efforts of green open space provision in East Malang residential areas development, Indonesia. <i>IOP Conference Series: Earth and Environmental Science</i>.', 'https://eprints.unmer.ac.id/id/eprint/3732/', 'lab', 'Sulaksono et al., 2020a'],
 sul2020b: ['Sulaksono, A. G., Wikantiyoso, R., Suhartono, T., & Triyosoputri, E.', 2020, 'Sustainable urban spatial resilience in improving the quality of livable green open space (GOS). Case study: An implementation of Green City Development Program (GCDP) in Malang City Center development area, Indonesia. <i>3rd International Seminar on Livable Space, IOP Conference Series: Earth and Environmental Science</i>.', 'https://eprints.unmer.ac.id/id/eprint/3779/', 'lab', 'Sulaksono et al., 2020b'],
 aini2020a: ['Aini, N., & Shen, Z.', 2020, 'Design of tree planting pattern: Impacting on the road-air quality for pedestrians from CO2 dispersion emitted from transportation. <i>International Journal of Sustainable Society, 12</i>(3), 185–201.', 'https://eprints.unmer.ac.id/id/eprint/1084/', 'lab', 'Aini & Shen, 2020a'],
 aini2020b: ['Aini, N., & Shen, Z.', 2020, 'How the position of trees planting can improve the near-road air quality exposed to CO2 emission from transportation. <i>International Journal of Sustainable Society, 12</i>(4), 291–308.', 'https://eprints.unmer.ac.id/id/eprint/1085/', 'lab', 'Aini & Shen, 2020b'],
 sul2021: ['Sulaksono, A. G., Wikantiyoso, R., & Suhartono, T.', 2021, 'Detection of potential green open space area using Landsat 8 satellite imagery. <i>Arteks: Jurnal Teknik Arsitektur, 6</i>(1), 149–154.', 'https://eprints.unmer.ac.id/id/eprint/3733/', 'lab', 'Sulaksono et al., 2021'],
 tut2022: ['Tutuko, P., Aini, N., Sulaksono, A. G., Bonifacius, N., Yuniawan, D., Shen, Z., Mohamad, E. B., & Yamato, Y.', 2022, 'The pattern of land use integration in historic areas in the CBD zone. <i>International Review for Spatial Planning and Sustainable Development, 10</i>(3), 148–169.', 'https://eprints.unmer.ac.id/id/eprint/3056/', 'lab', 'Tutuko et al., 2022'],
 aini2023: ['Aini, N., Shen, Z., Wikantiyoso, R., Tutuko, P., & Gai, A. M.', 2023, 'Evaluation of the shape of tree crowns to protect air quality on the roadside from the CO2 dispersion produced by transportation. <i>International Review for Spatial Planning and Sustainable Development, 11</i>(2), 26–41.', 'https://doi.org/10.14246/irspsd.11.2_26', 'lab', 'Aini et al., 2023'],
 wik2023: ['Wikantiyoso, R.', 2023, 'Strategic collaborative planning for urban liveability. <i>International Journal of Sustainable Construction Engineering and Technology</i>.', '', 'lab', 'Wikantiyoso, 2023'],
 nai2024: ['Aini, N., Mawaddahni, S., & Sulaksono, A. G.', 2024, '<i>Pemanfaatan GIS untuk pemetaan dan analisis data RTH (ruang terbuka hijau)</i>. Hak cipta No. 000833154.', 'https://eprints.unmer.ac.id/id/eprint/5430/', 'lab', 'Aini et al., 2024'],
 tut2025: ['Tutuko, P., Aini, N., Safrilia, A., Sulaksono, A. G., & Wikantiyoso, R.', 2025, 'The calculation of green open space patterns in the cities in Indonesia. <i>International Review for Spatial Planning and Sustainable Development, 13</i>(2), 179–197.', 'https://doi.org/10.14246/irspsd.13.2_179', 'lab', 'Tutuko et al., 2025'],
 aini2025: ['Aini, N., Wikantiyoso, R., Cahyani, S. D., Tutuko, P., & Wulandari, C. D.', 2025, 'Monitoring urban microclimates using Computational Fluid Dynamics (CFD) simulations. <i>International Review for Spatial Planning and Sustainable Development, 13</i>(2), 219–234.', 'https://doi.org/10.14246/irspsd.13.2_219', 'lab', 'Aini et al., 2025'],
 wikbook: ['Wikantiyoso, R.', 2026, '<i>Green City vs Eco-Eco (Eco²) City: Problematika antisipasi global warming</i>. Naskah buku dalam penyusunan.', '', 'lab', 'Wikantiyoso, dalam penyusunan'],
 uu16: ['Undang-Undang Republik Indonesia', 2016, 'Undang-Undang Nomor 16 Tahun 2016 tentang Pengesahan Paris Agreement to the United Nations Framework Convention on Climate Change.', '', 'reg', 'UU 16/2016'],
 pp59: ['Peraturan Presiden Republik Indonesia', 2017, 'Peraturan Presiden Nomor 59 Tahun 2017 tentang Pelaksanaan Pencapaian Tujuan Pembangunan Berkelanjutan.', '', 'reg', 'Perpres 59/2017'],
 wik2026: ['Wikantiyoso, R., Nugroho, A. M., Aini, N., Mawaddahni, S., & Sulaksono, A. G.', 2026, 'The UHI phenomenon and the potential for buffer zone development in Kayutangan heritage corridor. <i>ARTEKS: Jurnal Teknik Arsitektur, 11</i>(2), 513–530.', 'https://doi.org/10.30822/arteks.v11i2.4830', 'lab', 'Wikantiyoso et al., 2026']
};
function refShort(k) { return lang() === 'en' ? REFS[k][5].replace('dalam penyusunan', 'in preparation') : REFS[k][5]; }
function cites(keys) { return '<p class="cites">' + L2('Rujukan terkait: ', 'Related references: ') + keys.map(function (k) { return '<a href="#tentang" data-ref="' + k + '">' + esc(refShort(k)) + '</a>'; }).join('; ') + '</p>'; }
function renderBib() {
 var el = $('#bib'); if (!el) return;
 var grp = [['lab', L2('Publikasi Laboratorium Kota dan Permukiman terkait RTH dan kota hijau (2018–2026)', 'Laboratory publications on green space and green cities (2018–2026)')], ['int', L2('Rujukan internasional', 'International references')], ['reg', L2('Regulasi', 'Regulations')]];
 el.innerHTML = grp.map(function (g) {
  var ks = Object.keys(REFS).filter(function (k) { return REFS[k][4] === g[0]; }).sort(function (a, b) { return REFS[b][1] - REFS[a][1] || REFS[a][5].localeCompare(REFS[b][5]); });
  return '<h3 class="sans" style="font-size:.95rem;margin:16px 0 6px">' + g[1] + '</h3><ul class="refs bib">' + ks.map(function (k) { var r = REFS[k]; var yr = (/penyusunan/.test(r[5]) ? L2('dalam penyusunan', 'in preparation') : (r[5].match(/\d{4}[ab]?$/) || [r[1]])[0]); return '<li id="ref-' + k + '">' + (r[4] === 'reg' ? '' : esc(r[0]) + ' (' + yr + '). ') + r[2] + (r[3] ? ' <a href="' + r[3] + '" target="_blank" rel="noopener">' + esc(r[3].replace(/^https?:\/\//, '').split('/')[0]) + ' ↗</a>' : '') + '</li>'; }).join('') + '</ul>';
 }).join('');
 bibMark();
}
/* daftar pustaka: tampil 3 butir, sisanya lewat tombol Selengkapnya */
var BIB_N = 3;
function bibMark() {
 var w = $('#bibWrap'); if (!w) return; var n = 0, tot = 0;
 $$('#bibWrap h3, #bibWrap li').forEach(function (e) { if (e.tagName === 'LI') { tot++; n++; e.classList.toggle('bx', n > BIB_N); } else e.classList.toggle('bx', n >= BIB_N); });
 $$('#bibWrap ul').forEach(function (u) { u.classList.toggle('bx', !$$('li', u).some(function (l) { return !l.classList.contains('bx'); })); });
 var b = $('#bibMore'); if (b) { b.hidden = tot <= BIB_N; b.textContent = w.classList.contains('is-short') ? L2('Selengkapnya (' + tot + ' pustaka)', 'Show all (' + tot + ' references)') : L2('Ringkas', 'Show fewer'); }
}
function bibOpen(on) { var w = $('#bibWrap'); if (!w) return; w.classList.toggle('is-short', !on); bibMark(); }
if ($('#bibMore')) $('#bibMore').onclick = function () { var w = $('#bibWrap'); var open = w.classList.contains('is-short'); bibOpen(open); if (!open) w.scrollIntoView({ block: 'nearest' }); };
D.addEventListener('click', function (e) {
 var a = e.target.closest && e.target.closest('[data-ref]'); if (!a) return;
 e.preventDefault(); var k = a.getAttribute('data-ref'); bibOpen(true);
 if (location.hash !== '#tentang') location.hash = '#tentang';
 setTimeout(function () { var t = D.getElementById('ref-' + k); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('hl'); setTimeout(function () { t.classList.remove('hl'); }, 2200); } }, 120);
});

/* ---------------- Fitur SIM, evaluasi strategi, RTH pekarangan, galeri riset ---------------- */
var FEAT = [
 ['Spatial Planning', [['Master Plan RTH', 'ok', '#peta'], ['Satuan Wilayah Pengembangan (BWP)', 'ok', '#peta'], ['Kondisi eksisting RTH', 'ok', '#data'], ['Potensi substitusi RTH kota', 'part'], ['Fungsi lindung dan budi daya', 'part', '#peta']]],
 ['Detail Plan', [['Atribut SWP/BWP', 'ok', '#peta'], ['Perencanaan RTH tiap BWP', 'ok', '#peta'], ['Indikasi program pengembangan RTH', 'no'], ['Zonasi rencana detail (RDTR)', 'part', '#peta'], ['High Control Zone RTH', 'no']]],
 ['RTBL', [['Zonasi RTBL tiap BWP', 'no'], ['Produk RTBL untuk penyediaan RTH', 'no'], ['Program kualitas & kuantitas RTH', 'no'], ['HCZ kawasan tepian sungai', 'no']]],
 [L2('Regulasi terkait RTH', 'Green-space regulations'), [[L2('Daftar regulasi', 'List of regulations'), 'part', '#tentang'], [L2('Regulasi teknis penataan RTH', 'Technical regulations'), 'part', '#kalkulator'], [L2('Peraturan teknis HCZ tepian sungai', 'Riverbank HCZ rules'), 'no']]],
 [L2('Partisipasi masyarakat', 'Community participation'), [[L2('Komunitas peduli RTH', 'Green-space communities'), 'no'], [L2('Pelibatan dan komunikasi publik', 'Public engagement'), 'no'], [L2('Media percakapan publik', 'Public chat'), 'no']]],
 ['CSR', [[L2('Informasi CSR berjalan', 'Ongoing CSR projects'), 'part', '#peta'], [L2('Mekanisme pelibatan melalui CSR', 'CSR engagement mechanism'), 'no'], [L2('Uji publik usulan penataan RTH', 'Public review of proposals'), 'no']]]
];
function renderFeat() {
 var el = $('#featGrid'); if (!el) return;
 var lab = { ok: L2('tersedia', 'available'), part: L2('sebagian', 'partial'), no: L2('belum', 'not yet') };
 el.innerHTML = FEAT.map(function (f, i) { return '<div class="card feat"><h4>' + (i + 1) + '. ' + esc(f[0]) + '</h4><ul>' + f[1].map(function (x) { var t = esc(x[0]); if (x[2]) t = '<a href="' + x[2] + '">' + t + '</a>'; return '<li>' + t + ' <span class="st st-' + x[1] + '">' + lab[x[1]] + '</span></li>'; }).join('') + '</ul></div>'; }).join('');
}
var EV = [
 ['Penyusunan dan legalitas Master Plan RTH', 'Master plan preparation and legal status', 1, 1, 'ok', 'Terlaksana', 'Done', 'Pemerintah kota sudah menyusun P2KH dan menetapkan Master Plan RTH sebagai tindak lanjut RTRW dan RDTRK. Masih perlu sinkronisasi program dalam rencana aksi yang lebih operasional.', 'The city has prepared its P2KH and adopted the Master Plan as a follow-up to the RTRW and RDTRK. Programmes still need to be synchronised into more operational action plans.'],
 ['Penetapan daerah yang tidak boleh dibangun', 'Designating areas that may not be built on', 1, 1, 'part', 'Perlu penegakan aturan', 'Needs enforcement', 'Secara normatif sudah tertuang dalam RTRW, RDTRK, dan Master Plan RTH, tetapi dalam praktik perlu penegakan aturan bagi pelanggar. Mekanisme pengawasan dan pengendalian pemanfaatan ruang harus ditingkatkan.', 'Already set out in the RTRW, RDTRK and Master Plan, but violations need enforcement in practice. Monitoring and control of spatial use must be strengthened.'],
 ['Penerapan bangunan hijau', 'Green buildings', 1, 1, 'part', 'Perlu pendekatan insentif', 'Needs incentives', 'Masih berupa pernyataan normatif. Diperlukan pedoman rancang kota tentang green building yang diintegrasikan dengan penerbitan IMB untuk bangunan sedang dan besar, dengan insentif bagi desain yang menerapkannya.', 'Still a normative statement. Urban design guidelines on green building are needed, integrated with building permits for medium and large buildings, with incentives for compliant designs.'],
 ['Penambahan luasan RTH', 'Adding green-space area', 1, 1, 'part', 'Perlu ditingkatkan', 'Needs more effort', 'Terkendala anggaran pengadaan lahan. Penambahan terjadi lewat proyek jalan bermedian (Jl. Ki Ageng Gribig) dan pembangunan Taman Merjosari. Menyelamatkan sempadan jalan, sungai, SUTT, dan SUTET dari pemanfaatan ilegal jauh lebih murah daripada membeli lahan dan perlu diintensifkan.', 'Limited by land-acquisition budgets. Gains came through road projects with medians (Jl. Ki Ageng Gribig) and Taman Merjosari. Recovering road, river and power-line setbacks from illegal use is far cheaper than buying land and should be intensified.'],
 ['Peningkatan kualitas RTH', 'Improving green-space quality', 1, 1, 'ok', 'Terlaksana', 'Done', 'Kinerja lima tahun terakhir sangat baik; lebih dari 17 proyek dalam tiga tahun didanai CSR. Namun pengubahan taman pasif menjadi taman aktif menambah ruang terbuka non-hijau (RTNH) dan mengurangi luas RTH, sehingga perlu negosiasi desain revitalisasi.', 'Very good performance over five years; more than 17 projects in three years were CSR-funded. But turning passive parks into active ones adds non-green hard space and reduces green area, so redevelopment designs need negotiation.'],
 ['Pengalihan kepemilikan dari RTH privat', 'Transferring private green space to public', 1, 1, 'part', 'Perlu pendekatan insentif', 'Needs incentives', 'Potensinya besar karena pesatnya pembangunan perumahan. Klaster-klaster kecil oleh pengembang kecil justru menambah beban penyediaan RTH publik, sehingga perlu pembenahan perizinan dan insentif dalam izin serta IMB permukiman.', 'High potential given rapid housing growth. Small clusters by small developers actually add to the public burden, so permitting needs reform and incentives in housing permits.'],
 ['Peningkatan koridor jalur hijau', 'Green corridors', 1, 1, 'ok', 'Terlaksana', 'Done', 'Masih didominasi peningkatan kualitas median dan sempadan jalan. Penambahan kuantitas mengikuti peningkatan kelas jalan, misalnya boulevard Jl. Ki Ageng Gribig. Pedestrian beton di Jl. Raya Dieng (CSR) mengurangi luas RTH.', 'Mostly quality upgrades to medians and verges. Quantity grows with road upgrades, such as the Jl. Ki Ageng Gribig boulevard. Concrete pedestrian paving on Jl. Raya Dieng (CSR) reduced green area.'],
 ['Peningkatan partisipasi masyarakat', 'Community participation', 1, 1, 'part', 'Perlu ditingkatkan dan diefektifkan', 'Needs strengthening', 'Komunitas hijau berkontribusi lewat gagasan, edukasi, dan komunikasi dengan pemangku kepentingan; dana CSR mengubah wajah RTH kota, dengan catatan pada desain dan pengurangan luas.', 'Green communities contribute ideas, education and communication with stakeholders; CSR funds have transformed parks, with caveats on design and reduced area.']
];
var EV_REF = [['wik2020a'], null, null, ['sul2021', 'wik2020a'], ['tut2019b', 'wik2018', 'wik2020b'], ['sul2020a'], ['aini2019', 'aini2023'], ['wik2018', 'wik2023', 'who17']];
EV_REF = EV_REF.map(function (x) { return (x || []).concat(['wikbook']); });
var evSel = 0;
function renderEv() {
 var el = $('#evTbl'); if (!el) return;
 var ck = '<span class="ok" aria-label="ya">✓</span>';
 el.innerHTML = '<thead><tr><th>No</th><th>' + L2('Strategi', 'Strategy') + '</th><th>' + L2('Komitmen pemkot', 'City commitment') + '</th><th>' + L2('Rencana aksi', 'Action plan') + '</th><th>' + L2('Implementasi', 'Implementation') + '</th></tr></thead><tbody>' +
  EV.map(function (e, i) { return '<tr data-ev="' + i + '" aria-selected="' + (i === evSel) + '"><td>' + (i + 1) + '</td><td>' + L2(e[0], e[1]) + '</td><td>' + ck + '</td><td>' + ck + '</td><td class="' + (e[4] === 'ok' ? 'ok' : 'warn') + '">' + (e[4] === 'ok' ? '✓ ' : '') + L2(e[5], e[6]) + '</td></tr>'; }).join('') + '</tbody>';
 $$('[data-ev]', el).forEach(function (r) { r.onclick = function () { evSel = +r.getAttribute('data-ev'); renderEv(); }; });
 var e = EV[evSel];
 $('#evNote').innerHTML = '<p class="eyebrow">' + L2('Strategi', 'Strategy') + ' ' + (evSel + 1) + ' / 8</p><h3>' + L2(e[0], e[1]) + '</h3><p>' + L2(e[7], e[8]) + '</p>' + (EV_REF[evSel] ? cites(EV_REF[evSel]) : '');
}
var YARD = [
 ['rumah', 'Rumah tinggal', 'House'], ['toko', 'Perdagangan dan jasa (pertokoan, ruko)', 'Commercial (shops, shophouses)'], ['kantor', 'Perkantoran', 'Offices'], ['umum', 'Sarana pelayanan umum', 'Public facilities']
];
function renderYard() {
 var s = $('#yType'); if (!s) return; var v = s.value || 'rumah';
 s.innerHTML = YARD.map(function (y) { return '<option value="' + y[0] + '">' + L2(y[1], y[2]) + '</option>'; }).join(''); s.value = v; yard();
}
function yard() {
 var t = $('#yType').value, a = parseFloat($('#yArea').value) || 0, o = $('#yardOut'), h = '';
 if (t === 'rumah') {
  var c = a > 500 ? [L2('Rumah besar (> 500 m²)', 'Large house (> 500 m²)'), 50, 3] : a >= 200 ? [L2('Rumah sedang (200–500 m²)', 'Medium house (200–500 m²)'), Math.max(20, Math.min(50, 20 + (a - 200) / 10)), 2] : [L2('Rumah kecil (< 200 m²)', 'Small house (< 200 m²)'), 20, 1];
  h = '<p class="eyebrow">' + c[0] + '</p><p style="font-family:var(--lk-sans);font-stretch:74%;font-size:2.4rem;line-height:1;margin:0">≥ ' + nf(c[1]) + ' m² · ' + c[2] + ' ' + L2('pohon', (c[2] > 1 ? 'trees' : 'tree')) + '</p>' +
   '<p class="muted small">' + L2('RTH minimum dengan pohon pelindung, ditambah semak dan perdu serta penutup tanah atau rumput', 'Minimum green space with shade trees, plus shrubs and ground cover or grass') + (a ? ' (' + nf(c[1] / a * 100, 1) + '% ' + L2('dari lahan', 'of the plot') + ')' : '') + '.</p>' +
   (a >= 200 && a <= 500 ? '<p class="small muted">' + L2('Ketentuan rumah sedang: 20–50 m²; angka di atas diinterpolasi menurut luas lahan.', 'Medium-house rule: 20–50 m²; the figure above is interpolated by plot size.') + '</p>' : '') +
   '<p class="small">' + L2('Pekarangan luas dapat memuat sumur resapan serta tanaman hias dan produktif; pekarangan sempit dapat diisi tanaman obat keluarga dan tanaman pot.', 'Larger yards can include soakaways and ornamental or productive plants; small yards can hold medicinal plants and potted plants.') + '</p>';
 } else if (t === 'toko') {
  h = '<p class="eyebrow">' + L2('Perdagangan dan jasa', 'Commercial') + '</p><p style="font-family:var(--lk-sans);font-stretch:74%;font-size:2.4rem;line-height:1;margin:0">≥ ' + nf(a * .1) + ' m² (10%)</p><p class="small">' + L2('Minimum 10% lahan di kawasan komersial pada halaman depan, sekaligus sebagai taman dan peneduh parkir kendaraan.', 'At least 10% of the plot in commercial areas, in the front yard, doubling as a garden and shade for parking.') + '</p>';
 } else if (t === 'kantor') {
  h = '<p class="eyebrow">' + L2('Perkantoran', 'Offices') + '</p><p class="small">' + L2('RTH pekarangan perkantoran berfungsi terutama sebagai unsur lanskap bangunan; fungsi estetika menjadi pertimbangan utama. Master Plan tidak menetapkan angka minimum tersendiri.', 'Office-yard green space serves mainly as landscape for the building, with aesthetics the main consideration. The Master Plan sets no separate minimum figure.') + '</p>';
 } else {
  h = '<p class="eyebrow">' + L2('Sarana pelayanan umum', 'Public facilities') + '</p><p class="small">' + L2('Pada lahan dengan KDB di atas 90% dan lahan sangat terbatas, RTH dapat disediakan di atap bangunan; struktur atap harus memungkinkan secara teknis.', 'Where building coverage exceeds 90% and land is very limited, green space may be provided on the roof, provided the roof structure allows it.') + '</p>';
 }
 o.innerHTML = h + '<p class="src" style="margin-top:12px">' + L2('RTH privat dikendalikan pemerintah kota melalui izin pemanfaatan ruang (Permendagri 1/2007 Pasal 9 ayat 4).', 'Private green space is controlled by the city through spatial-use permits (Home Affairs Regulation 1/2007, Art. 9(4)).') + '</p>';
}
if ($('#yType')) { $('#yType').addEventListener('change', yard); $('#yArea').addEventListener('input', yard); }
var ECO = [
 ['Asal-usul dan penggagas', 'Origin and initiators', 'Gerakan lingkungan dan komunitas aktivis (bioregionalisme, ekologi kota), 1970–1990-an', 'Environmental movement and activist communities (bioregionalism, urban ecology), 1970s–1990s', 'Bank Dunia, berdasarkan pelajaran kota-kota praktik terbaik, 2010', 'World Bank, drawing on best-practice cities, 2010'],
 ['Nilai dasar', 'Core value', 'Konservasi dan restorasi ekologis; alam bernilai pada dirinya sendiri', 'Ecological conservation and restoration; nature has intrinsic value', 'Sinergi ekologi dan ekonomi; ekologi sebagai sumber nilai dan daya saing', 'Synergy of ecology and economy; ecology as a source of value and competitiveness'],
 ['Cara pandang terhadap kota', 'View of the city', 'Bagian dari ekosistem dan bioregion', 'Part of an ecosystem and bioregion', 'Satu sistem aliran sumber daya dan bentuk ruang', 'One system of resource flows and spatial form'],
 ['Cara pandang terhadap pertumbuhan', 'View of growth', 'Kritis; dibatasi daya dukung', 'Critical; limited by carrying capacity', 'Dimanfaatkan dan diarahkan agar efisien sumber daya', 'Harnessed and steered toward resource efficiency'],
 ['Kedudukan ruang hijau', 'Role of green space', 'Habitat, sistem pendukung kehidupan, ruang perjumpaan warga dengan alam', 'Habitat, life-support system, where residents meet nature', 'Modal alam yang menghasilkan jasa ekosistem bernilai ekonomi', 'Natural capital yielding economically valuable ecosystem services'],
 ['Strategi kunci', 'Key strategies', 'Perlindungan kawasan alami, naturalisasi, penghijauan, siklus sumber daya tertutup, pemberdayaan komunitas', 'Protecting natural areas, renaturalisation, greening, closed resource loops, community empowerment', 'Kepemimpinan kota, kolaborasi tiga tingkat, integrasi aliran dan bentuk, investasi berbasis biaya siklus hidup', 'City leadership, three-tier collaboration, integrating flows and form, life-cycle-cost investment'],
 ['Aktor penggerak', 'Drivers', 'Komunitas dan organisasi lingkungan; kemudian pemerintah kota', 'Communities and environmental groups; later city government', 'Pemerintah kota bersama penyedia layanan, swasta, dan lembaga keuangan', 'City government with utilities, private sector and financiers'],
 ['Ukuran keberhasilan', 'Measures of success', 'Kualitas ekosistem, keanekaragaman hayati, jejak ekologis, kualitas ruang hijau', 'Ecosystem quality, biodiversity, ecological footprint, green-space quality', 'Efisiensi aliran sumber daya, nilai empat modal, ketahanan, kinerja fiskal', 'Resource-flow efficiency, value of four capitals, resilience, fiscal performance'],
 ['Kekuatan', 'Strengths', 'Basis nilai ekologis yang tegas; dekat dengan warga', 'Clear ecological values; close to residents', 'Perspektif sistem; bahasa ekonomi; perangkat pengambilan keputusan', 'Systems view; economic language; decision-support tools'],
 ['Keterbatasan', 'Limitations', 'Dipersepsikan sebagai beban biaya; mudah tereduksi menjadi jargon', 'Seen as a cost burden; easily reduced to jargon', 'Kompleks; menuntut kapasitas kelembagaan dan data tinggi', 'Complex; demands strong institutions and data']
];
var PILLARS = [
 ['Data dan sistem informasi terintegrasi', 'Integrated data and information systems', 'Kebijakan satu peta yang menyatukan data spasial dan nonspasial lintas sektor; diwujudkan sebagai SIM Green City.', 'One-map policy uniting spatial and non-spatial data across sectors; realised as the SIM Green City.', '#peta'],
 ['Simulasi iklim mikro', 'Microclimate simulation', 'CFD dan ENVI-met untuk menilai kinerja pendinginan skenario rancangan sebelum diterapkan.', 'CFD and ENVI-met to test the cooling performance of design scenarios before they are built.', '#strategi'],
 ['Tata kelola kolaboratif', 'Collaborative governance', 'Partisipasi komunitas sebagai warisan Green City dan pembiayaan CSR yang transparan dan akuntabel.', 'Community participation from the Green City tradition and transparent, accountable CSR financing.', '#strategi'],
 ['Kriteria desain dan pengendalian ruang', 'Design criteria and spatial control', 'Ketentuan rancang kawasan: sempadan sungai, kanopi pohon, material perkerasan, koridor ventilasi.', 'Area design rules: river setbacks, tree canopy, paving materials, ventilation corridors.', '#kalkulator']
];
var ROAD = [
 ['2007', 'UU 26/2007 tentang Penataan Ruang: RTH minimal 30% wilayah kota, RTH publik minimal 20%.', 'Law 26/2007 on Spatial Planning: at least 30% green space, at least 20% public.'],
 ['2011', 'Program Pengembangan Kota Hijau (P2KH) oleh Kementerian Pekerjaan Umum bersama kabupaten/kota, dengan delapan atribut.', 'Green City Development Programme (P2KH) by the Ministry of Public Works with regencies and cities, with eight attributes.'],
 ['2015', 'KSPPN 2015–2045 (Bappenas): kota layak huni, kota hijau yang berketahanan iklim dan bencana, dan kota cerdas. RPJMN 2015–2019 memuat pengembangan kota hijau.', 'National Urban Development Policy and Strategy 2015–2045 (Bappenas): liveable, green and climate-resilient, and smart cities. The 2015–2019 medium-term plan includes green-city development.'],
 ['2016–2017', 'UU 16/2016 mengesahkan Persetujuan Paris; Perpres 59/2017 tentang pelaksanaan TPB/SDGs, termasuk Tujuan 11.', 'Law 16/2016 ratifies the Paris Agreement; Presidential Regulation 59/2017 on implementing the SDGs, including Goal 11.'],
 ['2021–2022', 'PP 21/2021 tentang Penyelenggaraan Penataan Ruang; Permen ATR/BPN 14/2022 tentang Penyediaan dan Pemanfaatan RTH menggantikan Permen PU 05/PRT/M/2008.', 'Government Regulation 21/2021 on spatial planning; ATR/BPN Regulation 14/2022 on green space replaces Public Works Regulation 05/2008.'],
 ['2024–2025', 'UU 59/2024 tentang RPJPN 2025–2045; Kebijakan Perkotaan Nasional (KPN) 2045: perkotaan yang seimbang, inklusif, maju, hijau, dan tangguh.', 'Law 59/2024 on the 2025–2045 long-term plan; National Urban Policy 2045: balanced, inclusive, advanced, green and resilient cities.']
];
var HIER = [
 ['Pertahankan dan pulihkan infrastruktur hijau-biru skala kawasan', 'Keep and restore area-scale blue-green infrastructure', 'Terutama koridor sungai sebagai sumber pendinginan.', 'Above all river corridors as the source of cooling.'],
 ['Hubungkan dengan deret pohon peneduh yang menerus', 'Connect with continuous shade-tree rows', 'Kanopi memadai di koridor pejalan kaki dan ruang publik menuju kawasan inti.', 'Adequate canopy along pedestrian corridors and public spaces into the core.'],
 ['Tambahkan ruang biru sebagai penguat', 'Add blue space as a booster', 'Di lokasi yang terhubung langsung dengan sungai, setelah syarat hidrologi dan ekologi terpenuhi.', 'Where directly linked to the river, once hydrological and ecological conditions are met.'],
 ['Lengkapi dengan peneduhan struktural', 'Add structural shading', 'Di titik kritis yang tidak memungkinkan penanaman pohon.', 'At critical points where trees cannot be planted.'],
 ['Terapkan material sejuk secara selektif', 'Use cool materials selectively', 'Pada atap dan permukaan yang tidak diakses pejalan kaki; material berlabedo tinggi di jalan dapat menambah beban panas pejalan kaki.', 'On roofs and surfaces pedestrians do not use; high-albedo paving can add heat load on pedestrians.']
];
function renderEco() {
 var t = $('#ecoTbl'); if (t) t.innerHTML = '<thead><tr><th>' + L2('Dimensi', 'Dimension') + '</th><th>Green City</th><th>Eco² City</th></tr></thead><tbody>' + ECO.map(function (r) { return '<tr><td><b class="sans">' + L2(r[0], r[1]) + '</b></td><td>' + L2(r[2], r[3]) + '</td><td>' + L2(r[4], r[5]) + '</td></tr>'; }).join('') + '</tbody>';
 var p = $('#pilGrid'); if (p) p.innerHTML = PILLARS.map(function (x, i) { return '<div class="card feat"><h4>' + (i + 1) + '. ' + L2(x[0], x[1]) + '</h4><p class="small" style="margin:0 0 6px">' + L2(x[2], x[3]) + '</p><a class="small sans" href="' + x[4] + '">' + L2('Lihat di SIM', 'See in SIM') + ' ›</a></div>'; }).join('');
 var r = $('#roadmap'); if (r) r.innerHTML = ROAD.map(function (x, i) { return '<li' + (i === ROAD.length - 1 ? ' class="now"' : '') + '><b>' + x[0] + '</b><br>' + L2(x[1], x[2]) + '</li>'; }).join('');
 var h = $('#hier'); if (h) h.innerHTML = HIER.map(function (x) { return '<li><div><h3>' + L2(x[0], x[1]) + '</h3><p>' + L2(x[2], x[3]) + '</p></div></li>'; }).join('') ;
}
function renderFollow() {
 var el = $('#resFollow'); if (!el) return;
 var ks = ['wik2020a', 'sul2020a', 'sul2020b', 'wik2020b', 'wik2020c', 'tut2019a', 'tut2019b', 'sul2021', 'nai2024', 'tut2025', 'aini2025', 'wik2026'];
 el.innerHTML = ks.map(function (k) { var r = REFS[k], yr = (/penyusunan/.test(r[5]) ? L2('dalam penyusunan', 'in preparation') : (r[5].match(/\d{4}[ab]?$/) || [r[1]])[0]); return '<li>' + esc(r[0]) + ' (' + yr + '). ' + r[2] + (r[3] ? ' <a href="' + r[3] + '" target="_blank" rel="noopener">↗</a>' : '') + '</li>'; }).join('');
}
function renderResGal() {
 var el = $('#resGal'); if (!el) return;
 var R = [['konsep-sim', 'Konsep aplikasi SIM dan pengembangan basis data', 'SIM application concept and database development'], ['fishbone', 'Diagram fishbone alur penelitian 2018–2020', 'Fishbone diagram of the 2018–2020 research'], ['kerangka-p2kh', 'Kerangka aksi Program Pengembangan Kota Hijau (Kementerian PU, 2011)', 'Green City Development Programme action framework (Ministry of Public Works, 2011)'], ['ui2018-peta-kota', 'Rancangan antarmuka 2018: peta Kota Malang', '2018 interface design: Malang city map'], ['ui2018-peta-bwp-tengah', 'Rancangan antarmuka 2018: peta BWP Malang Tengah', '2018 interface design: BWP Malang Tengah map'], ['ui2018-rth-alun-alun', 'Rancangan antarmuka 2018: peta RTH Alun-alun Malang', '2018 interface design: Alun-alun green-space map'], ['flowmap', 'Flowmap proses bisnis SIG Green City', 'Business-process flowmap of the Green City GIS']];
 var cap = L2('Sumber: Laporan Akhir PTUPT Tahun I (2018).', 'Source: PTUPT Year 1 Final Report (2018).');
 el.innerHTML = R.map(function (r, i) { return '<button type="button" class="g-item" data-r="' + i + '"><img loading="lazy" src="https://simrth.labkota.com/assets/riset/' + r[0] + '-t.webp" alt="' + esc(L2(r[1], r[2])) + '"><div><b>' + esc(L2(r[1], r[2])) + '</b><span>' + cap + '</span></div></button>'; }).join('');
 $$('[data-r]', el).forEach(function (b) { b.onclick = function () { var r = R[+b.getAttribute('data-r')]; openLb('https://simrth.labkota.com/assets/riset/' + r[0] + '.webp', L2(r[1], r[2]), cap); }; });
}

/* ---------------- Kredit ---------------- */
function renderCredits() {
 var el = $('#credits'); if (!el) return;
 var li = Object.keys(PHOTOS).map(function (k) { var p = PHOTOS[k], t = G.taman.filter(function (x) { return x.id === k; })[0]; return '<li>' + esc(t ? t.nama : '') + ': ' + L2('foto ', 'photo by ') + esc(p.by) + ' (' + p.year + '), <a href="' + photoPage(p) + '" target="_blank" rel="noopener">Wikimedia Commons</a>, ' + p.lic + '.</li>'; });
 li.push('<li>' + L2('Lembar survei lapangan taman (Alun-Alun Tugu, Kertanegara, Trunojoyo, Ronggowarsito, Slamet, Ken Dedes, Wilis, Riau, Cidurian, Dempo): tim PTUPT 2018, Laboratorium Kota dan Permukiman.', 'Park field-survey sheets (Alun-Alun Tugu, Kertanegara, Trunojoyo, Ronggowarsito, Slamet, Ken Dedes, Wilis, Riau, Cidurian, Dempo): PTUPT team 2018, Laboratory of Urban and Settlement.') + '</li>');
 li.push('<li>' + L2('Peta dasar: © kontributor OpenStreetMap (ODbL); citra satelit © Esri, Maxar, Earthstar Geographics.', 'Base maps: © OpenStreetMap contributors (ODbL); satellite imagery © Esri, Maxar, Earthstar Geographics.') + '</li>');
 li.push('<li>' + L2('Suasana ruang: tautan ke Google Street View (dibuka di situs Google).', 'Street-level views: links to Google Street View (opened on Google\'s site).') + '</li>');
 li.push('<li>' + L2('Peta tata ruang: Pemerintah Kota Malang (RTRW 2010–2030; RDTR 2024–2044, RDTR Interaktif GISTARU ATR/BPN; SK Wali Kota 2016; Master Plan RTH 2012–2032). Kop gambar dihilangkan, sumber dicantumkan pada setiap gambar.', 'Planning maps: Malang City Government (RTRW 2010–2030; RDTR 2024–2044, GISTARU ATR/BPN RDTR Interaktif; 2016 Mayoral Decree; Green Space Master Plan 2012–2032). Title blocks removed; sources given with every image.') + '</li>');
 el.innerHTML = li.join('');
}

/* ---------------- Semua ---------------- */
function renderAll() {
 renderHero(); renderAttr(); renderSteps(); renderFeat(); renderEv(); renderYard(); renderResGal(); renderFollow(); renderBib(); renderEco(); renderGallery(); renderPlaces(); renderData(); renderVideo(); renderCalcScope(); calc(); renderCredits(); renderBwpPanel(curBwp);
 renderBwpList(); if (mapReady) renderLegend();
}
var ab=$('[data-lb="arsip"]'); if (ab) ab.onclick=function(){ openLb('assets/peta/arsip-simgreencity-2018.webp','simgreencity.com (2018)',L2('Tangkapan layar halaman Peta BWP pada simgreencity.com, versi 2018.','Screenshot of the BWP Map page on simgreencity.com, 2018 version.')); };
/* RDTR Kota Malang 2024–2044 (RDTR Interaktif GISTARU ATR/BPN): zona dan ketentuan saat kursor diarahkan */
var RD = { on: false, rows: null, meta: null, z: null, loading: false, ctl: null, raf: 0, last: null };
var RD_ZONE_LEG = [['Perumahan', [255, 220, 0]], ['Perdagangan dan jasa', [255, 100, 100]], ['Campuran', [240, 85, 0]], ['Sarana pelayanan umum', [125, 25, 125]], ['Perkantoran', [155, 155, 155]], ['Industri', [105, 0, 0]], ['Pertahanan dan keamanan', [155, 0, 255]], ['RTH: taman kota', [65, 105, 0]], ['RTH: taman RW/RT', [80, 195, 0]], ['RTH: pemakaman', [90, 255, 0]], ['Perlindungan setempat', [5, 215, 215]], ['Pertanian', [200, 245, 70]], ['Badan air', [151, 219, 242]], ['Badan jalan', [235, 30, 30]]];
var RD_ZONE_EN = { 'Perumahan': 'Housing', 'Perdagangan dan jasa': 'Trade and services', 'Campuran': 'Mixed use', 'Sarana pelayanan umum': 'Public facilities', 'Perkantoran': 'Offices', 'Industri': 'Industry', 'Pertahanan dan keamanan': 'Defence and security', 'RTH: taman kota': 'Green space: city park', 'RTH: taman RW/RT': 'Green space: neighbourhood parks', 'RTH: pemakaman': 'Green space: cemetery', 'Perlindungan setempat': 'Local protection (riverbanks)', 'Pertanian': 'Agriculture', 'Badan air': 'Water body', 'Badan jalan': 'Road' };
function rdtrLegend(cls) { return '<div class="' + (cls || 'mp-leg') + ' rd-leg">' + RD_ZONE_LEG.map(function (z) { return '<span><i style="background:rgb(' + z[1].join(',') + ')"></i>' + esc(lang() === 'en' ? RD_ZONE_EN[z[0]] : z[0]) + '</span>'; }).join('') + '</div>'; }
function rdtrLoad(cb) {
 if (RD.rows) return cb();
 if (RD.loading) return; RD.loading = true;
 Promise.all([fetch('assets/data/rdtr/grid.json?v=20261119').then(function (r) { return r.json(); }), fetch('assets/data/rdtr/ringkas.json?v=20261119b').then(function (r) { return r.json(); }), fetch('assets/data/rdtr/lokasi.json?v=20261119').then(function (r) { return r.json(); })]).then(function (a) {
  RD.meta = a[0].meta; RD.rows = a[0].rows; RD.z = a[1].z; RD.loc = a[2]; RD.loading = false; cb();
 }).catch(function () { RD.loading = false; });
}
function rdtrAt(lat, lng) {
 if (!RD.rows) return null; var m = RD.meta;
 var X = Math.floor((lng - m.west) / m.dx), Y = Math.floor((m.north - lat) / m.dy);
 if (Y < 0 || Y >= m.h || X < 0 || X >= m.w) return null;
 var r = RD.rows[Y], s = 0;
 for (var i = 0; i < r.length; i += 2) { s += r[i + 1]; if (X < s) return r[i] ? RD.z[r[i] - 1] : null; }
 return null;
}
function rdtrHtml(z, lat, lng, full) {
 var row = function (k, v) { return '<tr><th>' + k + '</th><td>' + esc(v) + '</td></tr>'; };
 return '<div class="rd-h"><b>' + esc(z[1]) + '</b> <span>' + esc(z[2]) + '</span></div><div class="rd-z">' + esc(z[3]) + '</div><table class="rd-t">' +
  row(L2('KDB (BC)', 'BC (KDB)'), z[5]) + row(L2('KLB (FAR)', 'FAR (KLB)'), z[6]) + row('KDH', z[7]) + row('GSB', z[8]) + row('KTB', z[9]) + (z[10] && z[10] !== '-' ? row(L2('Ketinggian', 'Height'), z[10]) : '') +
  rdtrLocRows(lat, lng, row) +
  (full ? row(L2('Kode unik', 'Unique code'), z[0]) + row(L2('Kegiatan (ITBX)', 'Activities (ITBX)'), 'I ' + z[15] + ' · T ' + z[16] + ' · B ' + z[17] + ' · T+B ' + z[18]) : '') +
  row(L2('Koordinat', 'Coordinates'), lat.toFixed(6) + ', ' + lng.toFixed(6)) + '</table>';
}
function rdtrBwp(lat, lng) {
 for (var j = 0; j < G.bwp.length; j++) { var r = G.bwp[j].ring, ins = false; for (var i = 0, k = r.length - 1; i < r.length; k = i++) { if ((r[i][1] > lat) !== (r[k][1] > lat) && lng < (r[k][0] - r[i][0]) * (lat - r[i][1]) / (r[k][1] - r[i][1]) + r[i][0]) ins = !ins; } if (ins) return G.bwp[j].nama; }
 return '-';
}
function rdtrSrcLine() { return L2('Sumber: RDTR Kota Malang 2024–2044 (Perwal Malang No. 18/2024), RDTR Interaktif GISTARU ATR/BPN. I = diizinkan, T = terbatas, B = bersyarat, X = tidak diizinkan.', 'Source: Malang RDTR 2024–2044 (Mayoral Regulation 18/2024), GISTARU ATR/BPN RDTR Interaktif. I = permitted, T = limited, B = conditional, X = not permitted.'); }
function rdtrSync() {
 if (!map || !LY.rdtr) return;
 var on = Object.keys(LY.rdtr).some(function (k) { return map.hasLayer(LY.rdtr[k]); });
 RD.on = on;
 if (!RD.ctl) {
  var C = L.Control.extend({ options: { position: 'topleft' }, onAdd: function () { var d = L.DomUtil.create('div', 'rdtr-hov'); d.hidden = true; L.DomEvent.disableClickPropagation(d); return d; } });
  RD.ctl = new C(); RD.ctl.addTo(map);
  map.on('mousemove', function (e) { if (!RD.on) return; RD.last = e.latlng; if (RD.raf) return; RD.raf = requestAnimationFrame(function () { RD.raf = 0; rdtrHover(RD.last); }); });
  map.on('mouseout', function () { if (RD.on) rdtrTip(); });
  map.on('click', function (e) {
   if (!RD.on || !RD.rows) return; var z = rdtrAt(e.latlng.lat, e.latlng.lng); if (!z || (RD.swp && rdtrSwpAt(e.latlng.lat, e.latlng.lng) !== RD.swp)) return;
   L.popup({ maxWidth: 320, autoPanPadding: [20, 20] }).setLatLng(e.latlng).setContent('<div class="pop rd-pop">' + rdtrHtml(z, e.latlng.lat, e.latlng.lng, true) +
    '<div class="acts"><a href="https://gistaru.atrbpn.go.id/rdtrinteraktif/" target="_blank" rel="noopener">RDTR Interaktif ↗</a> · <a href="' + svUrl(e.latlng.lat.toFixed(6), e.latlng.lng.toFixed(6)) + '" target="_blank" rel="noopener">Street View ↗</a></div><div class="src">' + rdtrSrcLine() + '</div></div>').openOn(map);
  });
 }
 if (on && map.hasLayer(LY.bwp)) { map.removeLayer(LY.bwp); RD.hidBwp = true; } else if (!on && RD.hidBwp) { LY.bwp.addTo(map); RD.hidBwp = false; }
 var d = RD.ctl.getContainer();
 if (!on) { d.hidden = true; return; }
 rdtrTip(); rdtrLoad(function () { });
}
function rdtrTip() { var d = RD.ctl && RD.ctl.getContainer(); if (!d) return; d.hidden = false; d.innerHTML = '<div class="rd-tip">' + L2('Arahkan kursor ke peta untuk melihat zona dan ketentuan RDTR; klik untuk detail.', 'Hover over the map to see the RDTR zone and rules; click for details.') + '</div>'; }
function rdtrHover(ll) {
 var d = RD.ctl && RD.ctl.getContainer(); if (!d) return;
 if (!RD.rows) { rdtrLoad(function () { rdtrHover(ll); }); return; }
 var z = rdtrAt(ll.lat, ll.lng);
 if (z && RD.swp && rdtrSwpAt(ll.lat, ll.lng) !== RD.swp) z = null;
 d.hidden = false;
 d.innerHTML = z ? rdtrHtml(z, ll.lat, ll.lng, false) + '<div class="rd-tip">' + L2('Klik untuk detail', 'Click for details') + '</div>' : '<div class="rd-tip">' + (RD.swp ? L2('Di luar SWP ', 'Outside SWP ') + RD.swp : L2('Di luar zona RDTR', 'Outside the RDTR zones')) + ' · ' + ll.lat.toFixed(5) + ', ' + ll.lng.toFixed(5) + '</div>';
}
function rdtrLocRows(lat, lng, row) {
 var L0 = RD.loc; if (!L0) return '';
 var m = L0.meta, X = Math.floor((lng - m.west) / m.dx), Y = Math.floor((m.north - lat) / m.dy);
 if (Y < 0 || Y >= m.h || X < 0 || X >= m.w) return '';
 var r = L0.rows[Y], s = 0, id = 0;
 for (var i = 0; i < r.length; i += 2) { s += r[i + 1]; if (X < s) { id = r[i]; break; } }
 if (!id) return '';
 var c = L0.loc[id - 1];
 return row('SWP', c[0] + ' · Kec. ' + c[1]) + row(L2('Kelurahan', 'Village'), c[2]) + row(L2('Blok', 'Block'), c[3]);
}
function GREV() {
 return L2('<p><b>RDTR Kota Malang 2024–2044.</b> Rencana Detail Tata Ruang Kota Malang ditetapkan dengan Peraturan Wali Kota Malang Nomor 18 Tahun 2024. RDTR ini mencakup seluruh kota sebagai satu Wilayah Perencanaan (WP) yang dibagi menjadi lima Subwilayah Perencanaan (SWP A–E) yang berimpit dengan lima kecamatan: A Blimbing, B Kedungkandang, C Klojen, D Lowokwaru, dan E Sukun. Datanya dapat diakses melalui RDTR Interaktif GISTARU Kementerian ATR/BPN (terintegrasi dengan OSS sejak 4 November 2025). Peta di bawah digambar ulang dari 8.415 poligon resmi tersebut. Luas wilayahnya ±11.180 ha, dengan zona perumahan masih dominan (58%).</p><p>Zona Ruang Terbuka Hijau mencakup ±955 ha atau 8,5%: taman RW 262 ha, taman kota 244 ha, taman RT 194 ha, pemakaman 158 ha, jalur hijau 52 ha, taman kelurahan 29 ha, rimba kota 12 ha, dan taman kecamatan 4 ha. Angka ini sejalan dengan target sekitar 920 ha yang diberitakan untuk Perwal 18/2024. Zona perlindungan setempat (sempadan sungai) menambah ±357 ha (3,2%) dan zona pertanian ±492 ha (4,4%); menurut Permen ATR/BPN 14/2022 keduanya termasuk RTH Tipologi B. RDTR tidak memetakan RTH privat sebagai zona; RTH privat diatur melalui Koefisien Dasar Hijau (KDH). Bila KDH minimum dipenuhi di semua zona budidaya, luasnya ±1.091 ha (9,8%).</p><p>Porsi Zona RTH antar-SWP timpang: Kedungkandang 14,3%, sedangkan Klojen 5,9%, Sukun 5,9%, Blimbing 5,5%, dan Lowokwaru hanya 4,5%. Bahkan jika seluruh Zona RTH terwujud, RTH publik baru 8,5%, atau 11,7% bila sempadan sungai dihitung. Angka itu masih di bawah target 20%. Pada Peta RTH, pilih RDTR lalu arahkan kursor untuk melihat subzona, KDB, KLB, KDH, GSB, SWP, kelurahan, dan koordinat lokasi.</p>',
  '<p><b>Malang RDTR 2024–2044.</b> The Malang Detailed Spatial Plan is set by Malang Mayoral Regulation 18 of 2024. It covers the whole city as one planning area (WP), divided into five sub-areas (SWP A–E) that coincide with the five districts: A Blimbing, B Kedungkandang, C Klojen, D Lowokwaru and E Sukun. The data are available through the GISTARU RDTR Interaktif of the Ministry of ATR/BPN (integrated with OSS since 4 November 2025). The map below was redrawn from those 8,415 official polygons. The area is ±11,180 ha, and housing zones still dominate (58%).</p><p>The green open space zone covers ±955 ha or 8.5%: RW parks 262 ha, city parks 244 ha, RT parks 194 ha, cemeteries 158 ha, green belts 52 ha, kelurahan parks 29 ha, urban forest 12 ha and kecamatan parks 4 ha. This matches the target of about 920 ha reported for Mayoral Regulation 18/2024. Local protection zones (riverbanks) add ±357 ha (3.2%) and agricultural zones ±492 ha (4.4%); under ATR/BPN Regulation 14/2022 both count as Type B green space. The RDTR does not map private green space as a zone; it is set through the green floor-area coefficient (KDH). If the minimum KDH is met in every built-up zone, it amounts to ±1,091 ha (9.8%).</p><p>The green-zone share is uneven across SWPs: Kedungkandang 14.3%, against Klojen 5.9%, Sukun 5.9%, Blimbing 5.5% and Lowokwaru only 4.5%. Even if every green zone is realised, public green space reaches only 8.5%, or 11.7% with riverbanks. That is still below the 20% target. On the Green Space Map, choose RDTR and hover to see the subzone, BC (KDB), FAR (KLB), KDH, setbacks, SWP, village and coordinates.</p>');
}
/* Data & Capaian: dua versi data (penelitian 2018–2021 per 6 BWP; terkini RDTR 2024–2044 dan capaian 2024–2026) */
function renderCmp() {
 var el = $('#cmpBox'); if (!el) return;
 var C_RES = '#8a9a94', C_NOW = '#c47a2c', C_PLAN = 'var(--rth)';
 var rows = [
  ['g', L2('Rencana: RDTR 2024–2044 (Perwal 18/2024)', 'Plan: RDTR 2024–2044 (Mayoral Reg. 18/2024)')],
  [L2('Zona RTH (Tipologi A, publik)', 'Green zone (Type A, public)'), 8.5, '955 ha', C_PLAN],
  [L2('Zona RTH + sempadan sungai (A + B)', 'Green zone + riverbanks (A + B)'), 11.7, '1.312 ha', C_PLAN],
  [L2('KDH minimum di zona budidaya (≈ privat)', 'Minimum KDH in built-up zones (≈ private)'), 9.8, '1.091 ha', C_PLAN],
  ['g', L2('Capaian yang dilaporkan (2024–2026)', 'Reported achievement (2024–2026)')],
  [L2('RTH publik · DLH, Okt 2024', 'Public · DLH, Oct 2024'), 17.37, '17,37%', C_NOW],
  [L2('RTH total, citra satelit · Pemkot, Apr 2026', 'Total, satellite imagery · City, Apr 2026'), 17, '17%', C_NOW],
  [L2('RTH publik, IHBI · DPRD, Mei–Jun 2026', 'Public, IHBI · Council, May–Jun 2026'), 3.44, '3,44%', C_NOW],
  [L2('RTH publik Tipologi A, IHBI · DPRD, Jun 2026', 'Public Type A, IHBI · Council, Jun 2026'), 1, '±1%', C_NOW],
  ['g', L2('Data penelitian (2012–2018)', 'Research data (2012–2018)')],
  [L2('RTH eksisting · Master Plan RTH 2012', 'Existing green space · Master Plan 2012'), 15.7, '1.752 ha', C_RES],
  [L2('RTH publik tercatat · PTUPT 2018', 'Recorded public green · PTUPT 2018'), 1.17, '130 ha', C_RES],
  [L2('81 taman & hutan kota · SK 2016', '81 parks & urban forests · 2016 decree'), 0.34, '38 ha', C_RES]
 ];
 var bars = rows.map(function (r) {
  if (r[0] === 'g') return '<div class="g">' + r[1] + '</div>';
  return '<div class="cl">' + r[0] + '</div><div class="tr" title="' + r[1] + '%"><i style="width:' + Math.min(100, r[1] / 30 * 100) + '%;background:' + r[3] + '"></i><span class="m" style="left:33.33%"></span><span class="m" style="left:66.66%"></span></div><div class="vl">' + (lang() === 'en' ? r[2].replace(/\./g, ',').replace(/,(\d{1,2})%/, '.$1%') : r[2]) + (/%$/.test(r[2]) ? '' : ' <small>' + String(r[1]).replace('.', lang() === 'en' ? '.' : ',') + '%</small>') + '</div>';
 }).join('');
 var srcs = [['https://jatim.tribunnews.com/malang/548933/rth-publik-baru-344-persen-dprd-kota-malang-godok-raperda-untuk-kejar-target-30-persen', 'Tribun Jatim, 16 Jun 2026'], ['https://jatimtimes.com/baca/3331344164/20260523/162400/privacy', 'JatimTIMES, 23 Mei 2026'], ['https://jatim.antaranews.com/berita/1066733/dprd-minta-pemkot-malang-sertakan-data-aktual-rth-untuk-raperda', 'ANTARA Jatim, 18 Mei 2026'], ['https://timesindonesia.co.id/peristiwa-daerah/586690/rth-kota-malang-minim-pemkot-malang-perketat-aturan-untuk-pengembang', 'TIMES Indonesia, 22 Apr 2026'], ['https://timesindonesia.co.id/peristiwa-daerah/585799/ranperda-rth-kota-malang-fokus-amankan-lahan-tak-ada-penambahan-masif-pkl-kena-sorot', 'TIMES Indonesia, 16 Apr 2026'], ['https://jatimtimes.com/baca/322769/20241013/180600/privacy', 'JatimTIMES, 13 Okt 2024']];
 el.innerHTML = '<p class="eyebrow cmp-ver">' + L2('Versi terkini · RDTR Kota Malang 2024–2044', 'Current version · Malang RDTR 2024–2044') + '</p>' +
  '<h2 class="section-title" style="font-size:1.35rem">' + L2('Rencana dan capaian RTH: data penelitian dibandingkan data terkini', 'Green space plan and achievement: research data versus current data') + '</h2>' +
  '<p class="muted prose small cmp-lead">' + L2('Angka RTH yang beredar tidak memakai definisi yang sama. UU 26/2007 membagi RTH menurut penguasaan lahan: publik 20% dan privat 10%. Permen ATR/BPN 14/2022 membaginya menurut fungsi: Tipologi A (zona RTH), B (zona lain yang berfungsi RTH, misalnya sempadan sungai dan pertanian), dan C (objek ruang berfungsi RTH), dan menilai kualitasnya dengan Indeks Hijau Biru Indonesia (IHBI). RDTR adalah rencana zona, bukan capaian. Karena itu, angka 17% (tutupan hijau dari citra) dan 3,44% (RTH publik menurut IHBI) bisa sama-sama benar menurut ukurannya masing-masing.', 'Green-space figures in circulation do not share one definition. Law 26/2007 splits green space by land control: 20% public and 10% private. ATR/BPN Regulation 14/2022 splits it by function: Type A (green zones), B (other zones that work as green space, such as riverbanks and farmland) and C (individual green objects), and rates quality with the Indonesian Green-Blue Index (IHBI). The RDTR is a zoning plan, not an achievement. So 17% (green cover from imagery) and 3.44% (public green space under IHBI) can both be right on their own terms.') + '</p>' +
  '<div class="card cmp-card"><h3>' + L2('Persentase terhadap luas kota (±11.180 ha)', 'Share of city area (±11,180 ha)') + '</h3><p class="sub">' + L2('Garis tegak: 10% (RTH privat) dan 20% (RTH publik); skala 0–30%.', 'Vertical lines: 10% (private) and 20% (public); scale 0–30%.') + '</p><div class="cb">' + bars + '</div>' +
  '<ul class="cmp-notes small">' +
  '<li>' + L2('Angka 17% sejalan dengan cara hitung Master Plan RTH 2012 (15,7%), yang 63%-nya berupa sempadan sungai: yang diukur adalah tutupan hijau, bukan RTH publik yang dikuasai pemerintah.', 'The 17% figure follows the method of the 2012 Master Plan (15.7%), 63% of which was riverbank land: it measures green cover, not public green space held by the government.') + '</li>' +
  '<li>' + L2('Angka IHBI 3,44% dan Tipologi A ±1% sejalan dengan temuan penelitian: RTH publik tercatat 1,2% (PTUPT 2018) dan 81 taman SK 2016 hanya 0,34%.', 'The IHBI 3.44% and Type A ±1% agree with the research findings: recorded public green space of 1.2% (PTUPT 2018) and only 0.34% for the 81 parks of the 2016 decree.') + '</li>' +
  '<li>' + L2('Belum ada angka resmi RTH privat yang terukur. RDTR mengaturnya lewat KDH (±9,8% bila dipatuhi), sedangkan klaim DLH bahwa publik + privat sudah di atas 30% (Mei 2026) belum disertai data.', 'No measured official figure for private green space exists yet. The RDTR sets it through the KDH (±9.8% if complied with); the DLH claim that public plus private already exceeds 30% (May 2026) came without data.') + '</li></ul>' +
  '<p class="src">' + L2('Sumber: RDTR Interaktif GISTARU ATR/BPN (diunduh 19 Nov 2026; luas dihitung dari poligon); Master Plan RTH Kota Malang 2012–2032; Laporan PTUPT 2018; SK Wali Kota 2016; berita: ', 'Sources: GISTARU ATR/BPN RDTR Interaktif (downloaded 19 Nov 2026; areas computed from polygons); Malang Green Space Master Plan 2012–2032; PTUPT 2018 report; 2016 Mayoral Decree; news: ') + srcs.map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join(' · ') + '.</p></div>' +
  '<p class="eyebrow cmp-ver" style="margin-top:34px">' + L2('Versi data penelitian · PTUPT 2018–2021 (enam BWP)', 'Research version · PTUPT 2018–2021 (six BWPs)') + '</p>';
}
/* Peta RDTR interaktif layar penuh */
function rdtrFull(on) {
 var w = $('.map-wrap'); if (!w || !map) return;
 w.classList.toggle('map-full', !!on); D.body.classList.toggle('rd-full', !!on); RD.full = !!on;
 var bar = $('#rdBar'); if (!bar) { bar = D.createElement('div'); bar.id = 'rdBar'; bar.className = 'rd-bar'; w.appendChild(bar); }
 bar.innerHTML = '<b>' + L2('Peta RDTR Kota Malang 2024–2044 · interaktif', 'Malang RDTR 2024–2044 · interactive map') + '</b><span>' + L2('Arahkan kursor untuk ketentuan zona; klik untuk detail; Esc untuk keluar.', 'Hover for zoning rules; click for details; Esc to exit.') + '</span><button type="button" class="btn btn-sm" id="rdBarX">' + L2('Tutup ✕', 'Close ✕') + '</button>';
 $('#rdBarX').onclick = function () { rdtrFull(false); };
 if (RD.fsBtn) { RD.fsBtn.innerHTML = on ? '✕' : '⤢'; RD.fsBtn.title = on ? L2('Keluar dari layar penuh', 'Exit full screen') : L2('Perbesar peta (layar penuh)', 'Enlarge map (full screen)'); }
 setTimeout(function () { map.invalidateSize(); if (on && RD.on) { var fb = RD.swp && RD.swpB && RD.swpB[RD.swp] ? RD.swpB[RD.swp] : G.rdtr.kota; if (fb) map.fitBounds(fb, { padding: [16, 16] }); } }, 90);
}
function rdtrFsCtl() {
 if (!map || RD.fsCtl) return;
 var C = L.Control.extend({ options: { position: 'topleft' }, onAdd: function () {
  var d = L.DomUtil.create('div', 'leaflet-bar rd-fs'), b = L.DomUtil.create('a', '', d);
  b.href = '#'; b.setAttribute('role', 'button'); b.innerHTML = '⤢'; b.title = L2('Perbesar peta (layar penuh)', 'Enlarge map (full screen)');
  L.DomEvent.on(b, 'click', function (e) { L.DomEvent.preventDefault(e); L.DomEvent.stopPropagation(e); rdtrFull(!RD.full); });
  RD.fsBtn = b; return d; } });
 RD.fsCtl = new C(); RD.fsCtl.addTo(map);
}
function openRdtrMap() {
 if (location.hash !== '#peta') location.hash = '#peta';
 setTimeout(function () { initMap(); rdtrFsCtl(); if (!map) return; setOv('rdtr', 'kota'); rdtrFull(true); }, 160);
}
D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && RD.full) rdtrFull(false); });
(function () { var rb = $('#btnRdtrFull'); if (rb) rb.onclick = openRdtrMap; })();
/* RDTR per SWP (A–E): peta kota dipotong mengikuti SWP di peramban, memakai lokasi.json */
function rdtrSwpAt(lat, lng) {
 var L0 = RD.loc; if (!L0) return null;
 var m = L0.meta, X = Math.floor((lng - m.west) / m.dx), Y = Math.floor((m.north - lat) / m.dy);
 if (Y < 0 || Y >= m.h || X < 0 || X >= m.w) return null;
 var r = L0.rows[Y], s = 0;
 for (var i = 0; i < r.length; i += 2) { s += r[i + 1]; if (X < s) return r[i] ? L0.loc[r[i] - 1][0] : null; }
 return null;
}
function rdtrWait(cb) { if (RD.rows && RD.loc) return cb(); if (!RD.loading) rdtrLoad(function () { }); setTimeout(function () { rdtrWait(cb); }, 200); }
function rdtrSwpLayer(v, cb) {
 rdtrWait(function () {
  var im = new Image();
  im.onload = function () {
   var W = im.naturalWidth, H = im.naturalHeight, b = G.rdtr.kota, s = b[0][0], w = b[0][1], n = b[1][0], e = b[1][1];
   var cv = D.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d'); c.drawImage(im, 0, 0);
   var img = c.getImageData(0, 0, W, H), d = img.data, L0 = RD.loc, m = L0.meta;
   var sw = L0.loc.map(function (x) { return x[0]; });
   var my = function (l) { return Math.log(Math.tan(Math.PI / 4 + l * Math.PI / 360)); }, yn = my(n), ys = my(s);
   var row = new Uint8Array(m.w), lastY = -2, x0 = W, x1 = 0, y0 = H, y1 = 0, x, y, i;
   var X = new Int32Array(W); for (x = 0; x < W; x++) X[x] = Math.floor((w + (x + 0.5) / W * (e - w) - m.west) / m.dx);
   for (y = 0; y < H; y++) {
    var lat = Math.atan(Math.sinh(yn - (y + 0.5) / H * (yn - ys))) * 180 / Math.PI, Y = Math.floor((m.north - lat) / m.dy);
    if (Y !== lastY) { row.fill(0); if (Y >= 0 && Y < m.h) { var r = L0.rows[Y], p = 0; for (i = 0; i < r.length; i += 2) { if (r[i] && sw[r[i] - 1] === v) row.fill(1, p, Math.min(m.w, p + r[i + 1])); p += r[i + 1]; } } lastY = Y; }
    for (x = 0; x < W; x++) { var gx = X[x]; if (gx >= 0 && gx < m.w && row[gx]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } else d[(y * W + x) * 4 + 3] = 0; }
   }
   c.putImageData(img, 0, 0);
   var ll = function (px, py) { return [Math.atan(Math.sinh(yn - py / H * (yn - ys))) * 180 / Math.PI, w + px / W * (e - w)]; };
   RD.swpB = RD.swpB || {}; RD.swpB[v] = [ll(x0, y1 + 1), ll(x1 + 1, y0)];
   cv.toBlob(function (bl) { LY.rdtr[v] = L.imageOverlay(URL.createObjectURL(bl), G.rdtr.kota, { pane: 'ov', opacity: $('#rdtrOp').value / 100 }); cb(); }, 'image/png');
  };
  im.src = 'assets/peta/rdtr-kota.webp?v=3';
 });
}
applyLang();
route();
})();