// Hasil kerja, syarat serah terima dan penanganan pengecualian untuk validasi PCI.
const processes = [
  [
    'Data legal, unit, brand, toko dan struktur tim',
    'Master berversi untuk semua dokumen ERP',
    'Administrator memeriksa pemilik brand, cabang pelaksana dan lingkup peran.',
    'Saat cabang pindah atau brand berganti, dokumen lama tetap menyimpan identitas saat transaksi.',
  ],
  [
    'Spesifikasi, BOM, tarif bahan, tarif vendor dan kesepakatan pelanggan',
    'SKU siap jual dan versi harga yang dapat ditelusuri pada penawaran',
    'Pengelola katalog memeriksa satuan, varian, periode, rentang jumlah dan margin.',
    'Kontrak kedaluwarsa kembali ke tarif segmen atau umum. Perubahan biaya sesudah approval memerlukan versi baru.',
  ],
  [
    'Prospek dari sales, formulir B2B, kunjungan, toko dan pelanggan lama',
    'Akun, PIC, peluang dan quotation dengan pemilik tindak lanjut',
    'Sales memeriksa kecocokan identitas serta izin kontak per kanal.',
    'Kontak dari toko yang sama dapat menjadi PIC berbeda. Pertahankan histori saat menggabungkan akun.',
  ],
  [
    'Quotation diterima, PO klien, struk POS atau event dari toko online',
    'Order berkunci sumber dengan item, pembayaran dan alokasi pemenuhan',
    'Sales mengunci revisi harga dan spesifikasi. Finance menilai DP atau termin.',
    'Pembatalan sebagian sesudah SPK memerlukan rekonsiliasi bahan, tagihan dan pengembalian dana.',
  ],
  [
    'Brief penjualan, artwork pelanggan, jenis bahan dan area cetak',
    'Proof disetujui dan file siap cetak per versi serta item',
    'Desainer mencocokkan ukuran, warna, resolusi dan versi yang disetujui PIC.',
    'Artwork berubah setelah rilis menahan pekerjaan terkait sampai proof baru disetujui.',
  ],
  [
    'Order terkonfirmasi, file rilis, jumlah item, rute dan tenggat',
    'SPK bernomor, urutan lini dan serah terima kuantitas antarstasiun',
    'Koordinator memeriksa syarat file, pembayaran dan bahan sesuai jenis order.',
    'Order campuran dipisah menurut lini atau vendor. Setiap anak menunjuk SPK induk.',
  ],
  [
    'SPK rilis, BOM, bahan reservasi dan alokasi operator',
    'Output batch, waste, jam aktual dan serahan ke QC',
    'Operator merekam lot, mesin, revisi file dan hasil dengan satuan SPK.',
    'Bila mesin berhenti, pisahkan downtime, bahan rusak dan barang setengah jadi sebelum penjadwalan ulang.',
  ],
  [
    'Backlog, alokasi mesin, shift, kebutuhan BOM dan komitmen vendor',
    'Jadwal layak jalan, kebutuhan beli bersih dan estimasi tanggal siap',
    'Planner menguji kapasitas bersih per lini dan ketersediaan material.',
    'Bandingkan lembur, alih mesin dan subkontrak untuk pesanan mendesak.',
  ],
  [
    'Spesifikasi proses luar, daftar mitra, tarif dan standar QC',
    'Order maklon, rekonsiliasi bahan titipan, evaluasi serta klaim vendor',
    'PIC vendor memeriksa SLA, kuantitas keluar, hasil baik, sisa dan waste.',
    'Untuk dropship, bukti terima pelanggan menggantikan serah terima fisik ke workshop.',
  ],
  [
    'PR dari MRP atau unit, alternatif pemasok dan anggaran',
    'PO pemasok, penerimaan parsial dan referensi tagihan',
    'Purchasing dan gudang mencocokkan jumlah, toleransi dan hasil inspeksi.',
    'Sisa PO tetap terbuka. Selisih tagihan ditahan sampai ada penerimaan atau koreksi.',
  ],
  [
    'Penerimaan, perintah reservasi, pemakaian batch dan perpindahan fisik',
    'Saldo per SKU, lot, bin dan satuan dasar yang dapat direkonsiliasi',
    'Gudang memisahkan stok bebas, reservasi, karantina dan transit.',
    'Roll yang terpotong kembali dengan sisa panjang terukur. Koreksi opname memerlukan alasan.',
  ],
  [
    'Standar mutu, proof, lot bahan, batch hasil dan bukti keluhan',
    'Jumlah lolos untuk packing, reject untuk disposisi dan biaya cetak ulang',
    'QC merekonsiliasi diperiksa = lolos + reject sebelum rilis.',
    'Pisahkan rework yang memperbaiki unit lama dari reprint yang mengonsumsi bahan baru.',
  ],
  [
    'Alokasi order, barang lolos QC, alamat, kurir dan tenggat per lokasi',
    'Packing list, surat jalan, resi, bukti terima per koli',
    'Logistik memeriksa kuantitas siap kirim dan identitas penerima.',
    'Order parsial, multi-alamat, pickup dan gagal kirim mempunyai bukti serah terima terpisah.',
  ],
  [
    'BOM, pemakaian riil, jam kerja, maklon, waste, retur dan settlement',
    'HPP per unit baik, varians dan kontribusi per order, brand atau kanal',
    'Analis biaya merekonsiliasi biaya terpakai dengan hasil baik dan beban vendor.',
    'Reprint dibebankan ke order asal. Potongan marketplace dipisahkan dari biaya produksi.',
  ],
  [
    'Dokumen penjualan, kas, utang, stok, payroll dan aset',
    'Jurnal seimbang, buku besar, register pajak dan laporan periode',
    'Finance menyetujui pemetaan akun, periode dan status posting.',
    'Koreksi transaksi terposting memakai pembalikan bertaut. Periode tutup memerlukan otorisasi.',
  ],
  [
    'Invoice, termin, DP, tagihan vendor, mutasi bank dan settlement',
    'Alokasi pembayaran, saldo AR/AP, aging dan proyeksi kas',
    'Finance mencocokkan nilai bersih bank dengan bruto, biaya dan subsidi.',
    'Penerimaan gabungan dapat dialokasikan ke sejumlah invoice. Sisa diperlakukan sebagai uang muka.',
  ],
  [
    'Data pegawai, penugasan shift, presensi, izin, aturan dan capaian',
    'Payroll periode, slip, permintaan bayar dan biaya operator per SPK',
    'HR memeriksa koreksi presensi dan pencapaian sebelum mengunci run.',
    'Tap invalid, kasbon dan pergantian shift diperiksa sebelum mengubah gaji.',
  ],
  [
    'Aset fisik, jam mesin, interval servis, tiket dan sparepart',
    'Kalender downtime, biaya perawatan dan dasar penyusutan',
    'Teknisi menguji fungsi sebelum mesin tersedia kembali bagi planner.',
    'Slot mesin terdampak perlu dijadwal ulang. Pisahkan pengeluaran servis dari kapitalisasi.',
  ],
  [
    'Target brand, segmen CRM, kalender promo, katalog dan kesiapan produksi',
    'Rencana kampanye, voucher dan kontribusi teratribusi per kanal',
    'Marketing memeriksa persetujuan kontak, batas anggaran, periode dan kapasitas.',
    'Promo lintas toko harus membedakan subsidi brand, platform dan penjual.',
  ],
  [
    'Dokumen lintas unit, KPI terdefinisi, penugasan dan log perubahan',
    'Keputusan owner, pengecualian ber-PIC dan penelusuran dari order ke pelunasan',
    'Owner menelusuri angka ringkasan hingga dokumen dan versi sumber.',
    'KPI yang belum direkonsiliasi ditandai sementara sampai selisih diselesaikan.',
  ],
];
function fieldMeaning(f, s) {
  const n = f.label;
  const meanings = {
    'SKU induk': 'Identitas tetap produk sebelum dibedakan menurut kombinasi atribut.',
    'SKU varian': 'Identitas kombinasi yang dijual, dipakai untuk mapping toko dan pemenuhan.',
    Jenis: 'Memilih perlakuan operasional yang berlaku untuk catatan ini.',
    Kanal: 'Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan.',
    Segmen: 'Kelompok pelanggan untuk penerapan harga atau kebijakan layanan.',
    Satuan: 'Dasar menghitung kuantitas pada dokumen dan konversinya ke stok.',
    Lot: 'Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina.',
    SPK: 'Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi.',
    SKU: 'Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi.',
    Proof: 'Referensi versi contoh visual yang diperiksa atau disetujui pelanggan.',
    Penerima: 'Pihak yang menerima barang, uang atau tanggung jawab saat serah terima.',
    Penyetuju: 'Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan.',
    Tenggat: 'Tanggal terakhir hasil pekerjaan harus tersedia bagi tahap berikutnya.',
    'HPP satuan': 'Biaya pokok satu unit sebagai pembanding harga jual dan dasar simulasi margin.',
    'Jumlah dilepas': 'Jumlah unit lolos QC yang dialokasikan ke packing.',
    'Jumlah pengganti': 'Jumlah unit yang akan diproduksi kembali dari reject yang telah dicatat.',
    'Satuan beli': 'Satuan komersial pada dokumen vendor sebelum konversi ke satuan stok.',
    'Satuan stok': 'Satuan dasar untuk saldo dan seluruh mutasi gudang.',
    Alasan: 'Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang.',
  };
  if (meanings[n]) return meanings[n];
  if (f.options)
    return (
      'Menentukan ' +
      n.toLowerCase() +
      ' yang berlaku pada ' +
      s.name.toLowerCase() +
      '. Pilih satu nilai dari daftar.'
    );
  if (f.unit === 'Rp')
    return (
      'Nilai ' +
      n.toLowerCase() +
      ' dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen.'
    );
  if (f.unit === '%')
    return (
      'Persentase ' +
      n.toLowerCase() +
      ' pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini.'
    );
  if (f.type === 'date')
    return (
      'Tanggal ' +
      n.toLowerCase() +
      ' dalam kalender operasional, ditampilkan menurut waktu Jakarta.'
    );
  if (f.type === 'number')
    return (
      'Besaran ' +
      n.toLowerCase() +
      ' untuk ' +
      s.name.toLowerCase() +
      '. Satuan mengikuti nama field atau satuan dokumen.'
    );
  if (/^(Nomor|Kode|ID |Referensi|Dokumen|Invoice|Order|PO |Tiket|Batch)/.test(n))
    return 'Kunci rujukan ' + n.toLowerCase() + ' untuk menemukan kembali dokumen atau data asal.';
  return (
    'Mencatat ' +
    n.toLowerCase() +
    ' yang dipakai ' +
    s.name.toLowerCase() +
    ' saat data ditinjau dan diteruskan.'
  );
}
