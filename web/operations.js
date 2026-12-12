// Setiap kartu memakai jumlah data yang sesuai dengan cakupan aktif.
const overviewMetrics = [
  [
    [1, 'Brand terdaftar'],
    [2, 'Cabang & unit'],
    [4, 'Akun pengguna'],
    [7, 'Pemetaan kanal'],
  ],
  [
    [1, 'Produk & jasa'],
    [2, 'Spesifikasi varian'],
    [5, 'Daftar harga'],
    [11, 'Pengajuan harga'],
  ],
  [
    [1, 'Akun pelanggan'],
    [4, 'Peluang'],
    [5, 'Follow-up'],
    [9, 'Tiket layanan'],
  ],
  [
    [1, 'Pesanan'],
    [3, 'PO pelanggan'],
    [6, 'Invoice & DP'],
    [10, 'Event kanal'],
  ],
  [
    [1, 'Brief masuk'],
    [3, 'Preflight'],
    [4, 'Proof pelanggan'],
    [6, 'File produksi'],
  ],
  [
    [1, 'SPK'],
    [3, 'Antrean lini'],
    [5, 'Kendala'],
    [8, 'Revisi order'],
  ],
  [
    [1, 'BOM & rute'],
    [3, 'Batch cetak'],
    [6, 'Catatan waste'],
    [7, 'Output aktual'],
  ],
  [
    [1, 'Beban pesanan'],
    [3, 'Slot produksi'],
    [4, 'Kebutuhan bahan'],
    [6, 'Revisi jadwal'],
  ],
  [
    [1, 'Mitra vendor'],
    [3, 'Order maklon'],
    [4, 'Titipan bahan'],
    [5, 'Evaluasi mitra'],
  ],
  [
    [1, 'Permintaan beli'],
    [3, 'PO pemasok'],
    [4, 'Penerimaan'],
    [8, 'Backorder'],
  ],
  [
    [1, 'SKU bahan'],
    [3, 'Saldo & reservasi'],
    [6, 'Transfer'],
    [8, 'Roll terlacak'],
  ],
  [
    [2, 'Inspeksi masuk'],
    [3, 'Inspeksi proses'],
    [5, 'Pekerjaan ulang'],
    [6, 'Pelepasan batch'],
  ],
  [
    [1, 'Packing'],
    [3, 'Manifest'],
    [4, 'Bukti terima'],
    [5, 'Kasus pengiriman'],
  ],
  [
    [2, 'Estimasi HPP'],
    [3, 'SPK berbiaya'],
    [5, 'Analisis margin'],
    [6, 'Varians biaya'],
  ],
  [
    [1, 'Akun & periode'],
    [2, 'Jurnal umum'],
    [5, 'Dokumen pajak'],
    [7, 'Periode tutup'],
  ],
  [
    [2, 'Penerimaan'],
    [3, 'Pembayaran'],
    [5, 'Piutang'],
    [6, 'Tagihan pemasok'],
  ],
  [
    [1, 'Karyawan'],
    [4, 'Log presensi'],
    [7, 'Run payroll'],
    [8, 'Pencapaian insentif'],
  ],
  [
    [1, 'Aset tercatat'],
    [3, 'Jadwal servis'],
    [4, 'Tiket servis'],
    [7, 'Pemakaian sparepart'],
  ],
  [
    [1, 'Portofolio brand'],
    [3, 'Kampanye'],
    [5, 'Voucher'],
    [6, 'Evaluasi atribusi'],
  ],
  [
    [1, 'Ringkasan KPI'],
    [3, 'Pengajuan'],
    [4, 'Peringatan'],
    [7, 'Pengecualian'],
  ],
];
function moduleMetrics(m) {
  return `<div class="stats module-stats">${overviewMetrics[m.id - 1].map(([id, title], i) => link(`${m.id}/${id}`, `${svgBox(['layers', 'clipboard', 'clock', 'chart'][i], 'tone' + i)}<div><small>${title}</small><strong>${db[`${m.id}/${id}`].filter(scoped).length}</strong></div>`, 'stat')).join('')}</div>`;
}
Object.assign(calcKeys, {
  '3/11': [
    'Pencapaian target omzet',
    (f) =>
      +f['Target omzet'] ? num((100 * f.Realisasi) / f['Target omzet']) + '%' : 'Isi target omzet',
  ],
  '4/4': ['Nilai per unit pada struk', (f) => (+f.Jumlah ? rp(f.Total / f.Jumlah) : 'Isi jumlah')],
  '5/7': [
    'Panjang gang sheet',
    (f) => {
      const w = +f['Lebar artwork cm'],
        gap = +f['Celah cm'],
        n = Math.floor((+f['Lebar efektif cm'] + gap) / (w + gap));
      return n > 0 && w > 0
        ? num((Math.ceil(+f.Salinan / n) * (+f['Tinggi artwork cm'] + gap) - gap) / 100) + ' m'
        : 'Artwork melebihi lebar media';
    },
  ],
  '6/6': ['Selisih hasil SPK', (f) => num(+f.Target - +f['Output baik'] - +f.Reject)],
  '7/9': [
    'Kebutuhan plano sebelum waste',
    (f) =>
      +f['Isi per plano']
        ? num(Math.ceil(+f.Eksemplar / +f['Isi per plano'])) + ' lembar'
        : 'Isi kapasitas plano',
  ],
  '8/5': [
    'Sisa kapasitas',
    (f) => num(+f['Tersedia jam'] + +f['Lembur jam'] - +f['Beban jam']) + ' jam',
  ],
  '8/7': [
    'Estimasi tiba',
    (f) => {
      const dates = ['Bahan siap', 'Slot mesin', 'Vendor siap'].map((k) => Date.parse(f[k]));
      const v = Math.max(...dates) + 86400000 * (+f['Durasi finishing hari'] + +f['Transit hari']);
      return Number.isFinite(v) ? fmtDate(v) : 'Lengkapi tanggal';
    },
  ],
  '9/5': ['Proporsi reject', (f) => num(100 - f['Lolos QC']) + '%'],
  '9/6': ['Sisa pekerjaan vendor', (f) => num(+f.Target - +f.Selesai) + ' unit'],
  '10/7': ['Sisa anggaran', (f) => rp(+f['Anggaran tersedia'] - +f['Komitmen baru'])],
  '10/8': ['Sisa PO terbuka', (f) => num(+f.Dipesan - +f.Diterima - +f.Dibatalkan)],
  '11/8': [
    'Sisa roll layak pakai',
    (f) => num(+f['Panjang awal meter'] - +f['Terpakai meter'] - +f['Rusak meter']) + ' meter',
  ],
  '12/8': [
    'Biaya kegagalan bersih',
    (f) => rp(+f['Bahan pengganti'] + +f['Proses ulang'] + +f['Ongkir ulang'] - +f['Klaim vendor']),
  ],
  '13/1': [
    'Berat rata-rata per koli',
    (f) => (+f.Koli ? num(f['Berat kg'] / f.Koli) + ' kg' : 'Isi jumlah koli'),
  ],
  '14/7': [
    'Biaya internal / biaya maklon',
    (f) =>
      rp(f['Jumlah order'] * f['Internal per unit']) +
      ' / ' +
      rp(f['Jumlah order'] * f['Maklon per unit'] + +f['Logistik maklon']),
  ],
  '14/8': [
    'Kontribusi setelah biaya kanal',
    (f) => rp(+f.Penjualan - +f.HPP - +f.Komisi - +f['Voucher penjual'] - +f['Subsidi ongkir']),
  ],
  '15/9': ['Selisih antarunit', (f) => rp(+f['Tagihan internal'] - +f['Biaya tercatat'])],
  '16/8': [
    'Sisa limit setelah order',
    (f) => rp(+f.Limit - +f['Saldo piutang'] - +f['Order belum ditagih'] - +f['Order baru']),
  ],
  '16/9': [
    'Proyeksi kas akhir',
    (f) =>
      rp(+f['Saldo awal'] + +f.Penerimaan - +f['Bayar vendor'] - +f.Payroll - +f['Biaya lain']),
  ],
  '17/10': ['Biaya tenaga kerja langsung', (f) => rp(f['Jam langsung'] * f['Tarif per jam'])],
  '18/6': [
    'Sisa sebelum servis',
    (f) => num(+f['Batas servis meter'] - +f['Meter kini']) + ' meter',
  ],
  '19/8': [
    'Biaya per pelanggan baru',
    (f) => (+f['Pelanggan baru'] ? rp(f.Belanja / f['Pelanggan baru']) : 'Belum ada akuisisi'),
  ],
});
function appSpecific(key, tab, r) {
  if (key === '2/1' && tab === 'Informasi')
    return `<section class="panel"><div class="section-head"><h2>Dokumen produk</h2>${r.status === 'Aktif' ? btn('productStatus', 'Arsipkan produk', 'btn quiet') : ''}</div><label class="field"><span>Lampirkan foto atau panduan PDF (maks. 350 KB per berkas)</span><input id="productFile" type="file" accept="image/png,image/jpeg,application/pdf"></label><div class="attachments">${(r.files || []).map((v, i) => `<div>${v.type.startsWith('image/') ? `<img alt="${esc(v.name)}" src="${esc(v.url)}">` : icon('file')}<a download="${esc(v.name)}" href="${esc(v.url)}">${esc(v.name)}</a>${btn('removeFile', '×', 'close', `data-i="${i}" aria-label="Lepas berkas"`)}</div>`).join('')}</div></section>`;
  if (key === '2/9' && tab === 'Informasi')
    return `<section class="panel"><h2>Rincian kalkulasi</h2><div id="printBreakdown">${printBreakdown(r.fields)}</div></section>${printMasterPane()}`;
  if (key === '2/12' && tab === 'Informasi')
    return `<section class="panel"><h2>Katalog produk</h2>${btn('import', 'Impor CSV ke Produk & Jasa', 'btn accent')}</section>`;
  if (key === '20/8' && tab === 'Informasi') {
    const term = r.fields.Order,
      ids = new Set(Object.values(r.fields).filter(Boolean)),
      stack = [],
      seen = new Set();
    for (const [k, entries] of Object.entries(db))
      for (const row of entries)
        if (k !== '20/8' && scoped(row) && Object.values(row.fields).some((v) => ids.has(v)))
          stack.push([k, row]);
    for (let i = 0; i < stack.length; i++) {
      const [k, v] = stack[i],
        finger = k + '/' + v.id;
      if (seen.has(finger)) continue;
      seen.add(finger);
      for (const [dest, rows] of Object.entries(db))
        for (const x of rows)
          if (x.origin?.key === k && x.origin.id === v.id && scoped(x)) stack.push([dest, x]);
    }
    return `<section class="panel"><h2>Dokumen terkait ${esc(term)}</h2><div class="results">${
      [...seen]
        .map((path) => {
          const [mi, si, id] = path.split('/'),
            s = modules[mi - 1].menus[si - 1],
            x = db[mi + '/' + si].find((v) => v.id === id);
          return link(
            path,
            icon('link', 14) + esc(recordLabel(s, x)) + '<small>' + esc(s.name) + '</small>',
          );
        })
        .join('') || '<p>Belum ada referensi yang cocok.</p>'
    }</div></section>`;
  }
  return '';
}
