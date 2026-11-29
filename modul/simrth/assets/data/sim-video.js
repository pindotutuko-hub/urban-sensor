/* Galeri video RTH (rekaman penelitian, kanal YouTube Respati Wikantiyoso).
   yt     : ID video YouTube (11 karakter) — kosong = masih dalam proses upload
   taman  : id taman/hutan kota terkait (lihat SIM_GEO.taman) — untuk video di lokasi taman
   start  : [lat, lng] titik mulai rekaman — untuk video koridor Sungai Brantas
   koridor: 'brantas' bila video menyusuri koridor sungai
   tanggal: tanggal rekaman (semua video direkam 15 September 2018) */
(function () {
 var T = '15 September 2018';
 window.SIM_VIDEO = [
  { no: 1, judul: 'Merjosari', yt: 'BYQjXrq6lr8', taman: '8ba7497d' },
  { no: 2, judul: 'Ijen 01', yt: '-tT_GlS53V0', taman: '982ab771' },
  { no: 3, judul: 'Ijen 02', yt: 'IQxK2fXh6xs', taman: '982ab771' },
  { no: 4, judul: 'Ijen 03', yt: 'syWwXeCvBOM', taman: '982ab771' },
  { no: 5, judul: 'Simpang Balapan', yt: '5kxpXClYmlk', taman: '671c85a6' },
  { no: 6, judul: 'Taman Slamet', yt: 'mZArt2RR4Gw', taman: '91f5fed0' },
  { no: 7, judul: 'Dempo', yt: 'b5GYWT8T-DI', taman: 'e6a1373c' },
  { no: 8, judul: 'Tugu', yt: 'l7N2ZX4IeKQ', taman: '3a3e566f' },
  { no: 9, judul: 'Trunojoyo 01', yt: 'df_LzvxTbDg', taman: 'fe21c4e8' },
  { no: 10, judul: 'Trunojoyo 02', yt: 'HA2vr1dyyLk', taman: 'fe21c4e8' },
  { no: 11, judul: 'Alun-alun Merdeka', yt: '-nGyLAmTUbU', taman: '5d547921' },
  { no: 12, judul: 'Dieng Unmer', yt: 'BOA3gcw8Tqc', taman: '8a9b8900' },
  { no: 13, judul: 'Sungai Oro-oro Dowo', yt: 'AfpeRdQyM04', koridor: 'brantas', start: [-7.964129, 112.62815] },
  { no: 14, judul: 'Sungai Sanaputra', yt: 'pDAk8BjVkiA', koridor: 'brantas', start: [-7.976013, 112.630716] },
  { no: 15, judul: 'Sungai Tarekot dan Kampung Biru', yt: 'lfe-E5eNlg0', koridor: 'brantas', start: [-7.978331, 112.631361] },
  { no: 16, judul: 'Sungai Kampung Biru', yt: 'C7pRFRao44U', koridor: 'brantas', start: [-7.981144, 112.635323] },
  { no: 17, judul: 'Sungai Kampung Warna Warni', yt: 'SpJSb5p--3c', koridor: 'brantas', start: [-7.983226, 112.638037] },
  { no: 18, judul: 'DAS Brantas Sisi Kampus Universitas', yt: 'tnrOZl1F3fY', koridor: 'brantas', start: [-7.918803, 112.594062] }
 ];
 window.SIM_VIDEO.forEach(function (v) { v.tanggal = v.tanggal || T; });
})();