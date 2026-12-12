const queueKey = '6/3';
function queueRows() {
  return db[queueKey]
    .filter(scoped)
    .sort((a, b) => Number(a.fields['Urutan usulan']) - Number(b.fields['Urutan usulan']));
}
function operationBoard(key) {
  if (key === queueKey) {
    const rows = queueRows(),
      fifo = [...rows].sort((a, b) => a.fields['Urutan FIFO'] - b.fields['Urutan FIFO']);
    return `<section class="panel"><div class="section-head"><h2>Smart Queue per lini</h2><span class="count">Antrean produksi</span></div><div class="queue-grid"><div><h3>FIFO pembayaran</h3>${fifo.map((r) => `<div class="queue-row"><b>${esc(r.fields['Urutan FIFO'])}</b>${esc(r.fields.Invoice)}<small>${esc(r.fields.Lini)}</small></div>`).join('')}</div><div><h3>Urutan kerja usulan</h3>${rows.map((r, i) => `<div class="queue-row"><b>${i + 1}</b>${esc(r.fields.Invoice)}<small>${esc(r.fields['Estimasi menit'])} menit</small>${btn('queueUp', '↑', 'btn quiet', `aria-label="Majukan ${esc(r.fields.Invoice)}" data-id="${esc(r.id)}" ${i ? '' : 'disabled'}`)}</div>`).join('')}</div></div></section>`;
  }
  const config = {
    '4/1': ['Pesanan per kanal', 'Kanal', 'Jumlah', 'Harga satuan'],
    '7/7': ['Hasil batch', 'Batch', 'Output baik', 'Output reject'],
    '8/3': ['Jadwal stasiun', 'Mesin', 'Tanggal mulai', 'Slot'],
    '9/3': ['Pekerjaan vendor', 'Vendor', 'Proses', 'Tenggat'],
    '10/8': ['Sisa penerimaan', 'PO', 'Dipesan', 'Diterima'],
    '11/3': ['Ketersediaan bahan', 'SKU', 'Fisik', 'Direservasi'],
    '12/3': ['Hasil pemeriksaan', 'SPK', 'Lolos', 'Reject'],
    '13/3': ['Manifest pengiriman', 'Surat jalan', 'Kurir', 'Jumlah koli'],
    '14/5': ['Margin per order', 'Order', 'Penjualan bersih', 'HPP'],
    '15/2': ['Pemeriksaan jurnal', 'Jurnal', 'Debit', 'Kredit'],
    '16/5': ['Agenda penagihan', 'Invoice', 'Jatuh tempo', 'Tagihan'],
    '17/7': ['Pratinjau payroll', 'Karyawan', 'Bruto', 'Potongan'],
    '18/3': ['Agenda perawatan', 'Aset', 'Jadwal berikut', 'Pekerjaan'],
    '19/3': ['Kalender kampanye', 'Kampanye', 'Mulai', 'Berakhir'],
    '20/3': ['Keputusan owner', 'Pengajuan', 'Jenis', 'Penyetuju'],
    '1/7': ['Unit pemilik dan pelaksana', 'Brand penjual', 'Cabang penjual', 'Cabang pemenuh'],
    '5/4': ['Persetujuan proof', 'Nomor proof', 'PIC pelanggan', 'Keputusan'],
  }[key];
  if (!config) return '';
  const [title, name, a, b] = config,
    rows = db[key].filter(scoped);
  return `<section class="panel"><h2>${esc(title)}</h2><div class="board-grid">${rows.map((r) => link(key + '/' + r.id, `<strong>${esc(r.fields[name])}</strong><span>${esc(a)} · ${esc(r.fields[a])}</span><span>${esc(b)} · ${esc(r.fields[b])}</span>${pill(r.status)}`, 'board-item')).join('') || '<p>Belum ada data.</p>'}</div></section>`;
}
async function promoteQueue(id) {
  const rows = queueRows(),
    i = rows.findIndex((r) => r.id === id);
  if (i < 1) return;
  const a = rows[i],
    b = rows[i - 1];
  const next = structuredClone(db);
  for (const [r, order] of [
    [a, b.fields['Urutan usulan']],
    [b, a.fields['Urutan usulan']],
  ]) {
    const x = next[queueKey].find((v) => v.id === r.id);
    x.fields['Urutan usulan'] = order;
    changeLog(x, 'Prioritas antrean menjadi ' + order);
  }
  await persist(next);
  render();
  notify('Urutan kerja disimpan. FIFO pembayaran tetap tercatat.');
}
