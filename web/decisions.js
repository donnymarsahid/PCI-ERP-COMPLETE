// Status pengecualian beserta titik masuk kembali setelah koreksi.
const alternatives = {
  '2/5': { Diajukan: ['Perlu revisi'], 'Perlu revisi': ['Draf'] },
  '2/11': { Diajukan: ['Ditolak', 'Perlu revisi'], 'Perlu revisi': ['Draf'] },
  '3/4': { Kualifikasi: ['Tidak valid', 'Kalah'], Negosiasi: ['Kalah'], Kalah: ['Kualifikasi'] },
  '3/7': { Dikirim: ['Ditolak', 'Revisi'], Revisi: ['Draf'] },
  '4/1': {
    Draf: ['Dibatalkan'],
    Dikonfirmasi: ['Ditahan'],
    Ditahan: ['Dikonfirmasi', 'Dibatalkan'],
  },
  '4/2': { Dikirim: ['Ditolak', 'Revisi'], Revisi: ['Draf'] },
  '5/4': { Dikirim: ['Revisi'], Revisi: ['Draf'] },
  '5/6': { Dirilis: ['Ditarik'], Ditarik: ['Disiapkan'] },
  '6/1': { Berjalan: ['Ditahan'], Ditahan: ['Berjalan'] },
  '6/3': { Antrean: ['Ditunda'], Ditunda: ['Antrean'] },
  '7/3': { Mencetak: ['Terhenti'], Terhenti: ['Mencetak'] },
  '8/3': { Ditetapkan: ['Dijadwal ulang'], 'Dijadwal ulang': ['Usulan'] },
  '9/3': { Dikerjakan: ['Tertunda'], Tertunda: ['Dikerjakan'] },
  '10/1': { Diajukan: ['Ditolak', 'Revisi'], Revisi: ['Draf'] },
  '10/3': { Disetujui: ['Dibatalkan'] },
  '10/6': { Dikirim: ['Disengketakan'], Disengketakan: ['Diselesaikan'] },
  '11/6': { Dikirim: ['Selisih'], Selisih: ['Diterima'] },
  '12/2': { Diperiksa: ['Karantina'], Karantina: ['Diperiksa'] },
  '12/5': { Diajukan: ['Ditolak'] },
  '13/3': { 'Dalam perjalanan': ['Gagal kirim'], 'Gagal kirim': ['Disiapkan'] },
  '14/3': { Dihitung: ['Perlu koreksi'], 'Perlu koreksi': ['Terbuka'] },
  '15/2': { Diperiksa: ['Revisi'], Revisi: ['Draf'] },
  '16/3': { Disetujui: ['Ditahan'], Ditahan: ['Disetujui'] },
  '17/5': { Diajukan: ['Ditolak'] },
  '17/7': { Ditinjau: ['Revisi'], Revisi: ['Draf'] },
  '18/4': { Diuji: ['Uji gagal'], 'Uji gagal': ['Diperbaiki'] },
  '19/3': { Aktif: ['Dijeda'], Dijeda: ['Aktif', 'Selesai'] },
  '20/3': { Ditinjau: ['Ditolak', 'Minta revisi'], 'Minta revisi': ['Menunggu'] },
};
function decisionActions(r) {
  const choices = alternatives[ctx.key]?.[r.status] || [];
  return choices.length
    ? `<div class="handoffs">${choices.map((v) => btn('decision', esc(v), 'btn quiet', `data-state="${esc(v)}"`)).join('')}</div>`
    : '';
}
async function recordDecision(state) {
  if (!alternatives[ctx.key]?.[edit.status]?.includes(state))
    throw Error('Transisi sudah berubah.');
  const reason = $('#decisionReason').value.trim();
  if (!reason) throw Error('Tuliskan alasan keputusan.');
  const before = edit.status;
  edit.status = state;
  try {
    await saveEdit(before + ' → ' + state + ' · ' + reason);
    $('#dialog').close();
  } catch (e) {
    edit.status = before;
    throw e;
  }
}
