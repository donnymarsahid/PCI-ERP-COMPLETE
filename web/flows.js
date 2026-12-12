// Satu dokumen tujuan per sumber dan jenis alih kerja dalam demo.
const handoffs = {
  '1/3': [['4/9', 'Petakan listing toko', 'Aktif', { Toko: 'Merchant' }]],
  '2/1': [['2/5', 'Buat daftar harga produk', 'Aktif', { Produk: 'Nama produk' }]],
  '3/4': [
    ['4/2', 'Siapkan offering', 'Kualifikasi', { Rincian: 'Peluang', Nilai: 'Nilai peluang' }],
  ],
  '4/2': [['4/3', 'Rekam PO pelanggan', 'Diterima', { Quotation: 'Quotation' }]],
  '4/3': [
    [
      '4/1',
      'Bentuk pesanan dari PO',
      'Diverifikasi',
      { Jumlah: 'Jumlah disetujui', Tenggat: 'Tenggat kirim' },
    ],
  ],
  '4/1': [
    ['5/1', 'Kirim brief ke desain', 'Dikonfirmasi', { Pesanan: 'Nomor order', Produk: 'SKU' }],
    [
      '6/1',
      'Terbitkan draf SPK',
      'Dikonfirmasi',
      { Order: 'Nomor order', SKU: 'SKU', Jumlah: 'Jumlah', Tenggat: 'Tenggat' },
    ],
    ['4/6', 'Siapkan tagihan', 'Dikonfirmasi', { Order: 'Nomor order' }],
  ],
  '5/4': [['5/6', 'Rilis file sesuai proof', 'Disetujui', { 'Proof disetujui': 'Nomor proof' }]],
  '6/1': [
    ['8/3', 'Jadwalkan mesin', 'Dirilis', { SPK: 'SPK' }],
    ['7/3', 'Siapkan batch cetak', 'Dirilis', { SPK: 'SPK', 'Panjang meter': 'Jumlah' }],
  ],
  '7/3': [
    ['12/3', 'Buka inspeksi batch', 'Siap finishing', { SPK: 'SPK', Diperiksa: 'Panjang meter' }],
  ],
  '7/7': [['14/3', 'Hitung HPP hasil baik', 'Diverifikasi', { 'Output baik': 'Output baik' }]],
  '8/4': [
    ['10/1', 'Ajukan kebutuhan bersih', 'Dihitung', { Bahan: 'Bahan', Dibutuhkan: 'Dibutuhkan' }],
  ],
  '9/3': [
    [
      '9/4',
      'Rekam bahan titipan',
      'Dikirim',
      { Maklon: 'Nomor maklon', 'Bahan dikirim': 'Jumlah' },
    ],
  ],
  '10/3': [['10/4', 'Siapkan penerimaan PO', 'Dikirim', { PO: 'PO pemasok' }]],
  '10/4': [
    ['11/4', 'Catat stok lolos penerimaan', 'Diperiksa', { Asal: 'Nomor terima', Lot: 'Lot' }],
  ],
  '11/3': [
    [
      '11/5',
      'Keluarkan bahan reservasi',
      'Direservasi',
      { SKU: 'SKU', SPK: 'SPK', 'Jumlah keluar': 'Direservasi' },
    ],
  ],
  '12/3': [
    [
      '12/6',
      'Lepaskan hasil lolos',
      'Ditutup',
      { 'QC final': 'Inspeksi', 'Jumlah dilepas': 'Lolos' },
    ],
    [
      '12/5',
      'Ajukan cetak ulang reject',
      'Ditutup',
      { 'SPK asal': 'SPK', 'Jumlah pengganti': 'Reject' },
    ],
  ],
  '12/6': [
    ['13/1', 'Siapkan packing', 'Dirilis', { Batch: 'Batch', 'Jumlah item': 'Jumlah dilepas' }],
  ],
  '12/8': [['14/6', 'Bebankan biaya cetak ulang', 'Dihitung', { SPK: 'SPK asal' }]],
  '13/1': [['13/3', 'Buat manifest', 'Dikemas', { Packing: 'Packing', 'Jumlah koli': 'Koli' }]],
  '13/3': [
    [
      '13/4',
      'Rekam bukti terima',
      'Dalam perjalanan',
      { 'Surat jalan': 'Surat jalan', 'Koli diterima': 'Jumlah koli' },
    ],
  ],
  '14/3': [['14/5', 'Tinjau kontribusi order', 'Dihitung', {}]],
  '15/2': [
    [
      '15/3',
      'Telusuri akun debit',
      'Diposting',
      { Akun: 'Akun debit', 'Mutasi debit': 'Debit', 'Jurnal sumber': 'Jurnal' },
    ],
  ],
  '16/2': [
    [
      '15/2',
      'Siapkan jurnal penerimaan',
      'Dialokasikan',
      { Sumber: 'Nomor terima', Debit: 'Dialokasikan', Kredit: 'Dialokasikan' },
    ],
  ],
  '17/7': [['16/3', 'Ajukan pembayaran gaji', 'Dikunci', { Penerima: 'Karyawan', Tagihan: 'Run' }]],
  '18/3': [['18/4', 'Buka tiket perawatan', 'Terjadwal', { Aset: 'Aset', Gangguan: 'Pekerjaan' }]],
  '19/3': [
    [
      '19/6',
      'Tinjau atribusi kampanye',
      'Aktif',
      { Kampanye: 'Kampanye', 'Belanja iklan': 'Anggaran' },
    ],
  ],
  '20/4': [
    [
      '20/7',
      'Eskalasi pengecualian',
      'Ditangani',
      { Sumber: 'Sumber', Pemilik: 'PIC', 'Batas tindak lanjut': 'Batas tindak lanjut' },
    ],
  ],
};
let pendingDraft = null;
function flowTools(r) {
  const { key, s } = ctx,
    flows = handoffs[key] || [],
    stored = db[key].find((v) => v.id === r.id);
  if (!flows.length) return '';
  return `<section class="panel"><h2>Teruskan pekerjaan</h2><div class="handoffs">${flows
    .map(([dest, title, min], i) => {
      const existing = db[dest].find((v) => v.origin?.key === key && v.origin?.id === r.id);
      if (existing)
        return link(dest + '/' + existing.id, esc(title) + ' · Buka dokumen →', 'btn accent');
      const ready = stored && s.flow.indexOf(stored.status) >= s.flow.indexOf(min);
      return btn(
        'handoff',
        esc(title) + (ready ? ' →' : ` · ${esc(min)}`),
        'btn',
        `data-i="${i}" ${ready ? '' : 'disabled'}`,
      );
    })
    .join('')}</div></section>`;
}
function prepareHandoff(i) {
  const { key, s } = ctx,
    [dest, title, min, map] = handoffs[key][i],
    r = db[key].find((v) => v.id === edit.id);
  if (!r || s.flow.indexOf(r.status) < s.flow.indexOf(min))
    throw Error('Simpan status prasyarat terlebih dahulu.');
  const same = db[dest].find((v) => v.origin?.key === key && v.origin?.id === r.id);
  if (same) {
    location.hash = '/' + dest + '/' + same.id;
    return;
  }
  const fields = Object.fromEntries(Object.entries(map).map(([to, from]) => [to, r.fields[from]]));
  if (key === '8/4')
    fields.Jumlah = calcKeys[key][1](r.fields).replace(/\./g, '').replace(',', '.');
  if (key === '10/4')
    fields['Jumlah masuk'] = String(+r.fields['Jumlah diterima'] - +r.fields.Ditolak);
  if (key === '12/8')
    fields['Biaya rework'] = String(
      +r.fields['Bahan pengganti'] +
        +r.fields['Proses ulang'] +
        +r.fields['Ongkir ulang'] -
        +r.fields['Klaim vendor'],
    );
  if (key === '17/7') fields.Dibayar = String(+r.fields.Bruto - +r.fields.Potongan);
  if (key === '14/3')
    fields.HPP = String(
      ['Bahan riil', 'Tenaga kerja', 'Mesin dan overhead', 'Maklon'].reduce(
        (a, k) => a + Number(r.fields[k]),
        0,
      ),
    );
  if (key === '12/3' && Number(Object.values(fields).at(-1)) <= 0)
    throw Error('Jumlah hasil untuk tindak lanjut ini harus positif.');
  pendingDraft = {
    dest,
    fields,
    origin: { key, id: r.id, label: recordLabel(s, r) },
    brand: r.brand,
    branch: r.branch,
  };
  location.hash = '/' + dest + '/baru';
  notify('Lengkapi draf tujuan sebelum menyimpan.');
}
