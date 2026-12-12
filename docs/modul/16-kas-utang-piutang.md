# 16 · Kas, Utang & Piutang

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/16)

**Kategori** Keuangan & Profitabilitas  
**Penanggung jawab usulan** Finance

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Invoice, termin, DP, tagihan vendor, mutasi bank dan settlement |
| Hasil kerja | Alokasi pembayaran, saldo AR/AP, aging dan proyeksi kas |
| Pemeriksaan | Finance mencocokkan nilai bersih bank dengan bruto, biaya dan subsidi. |
| Pengecualian | Penerimaan gabungan dapat dialokasikan ke sejumlah invoice. Sisa diperlakukan sebagai uang muka. |

**Terhubung ke** [CRM & Pelanggan](03-crm-pelanggan.md) · [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [Pembelian & Pengadaan](10-pembelian-pengadaan.md) · [Akuntansi & Pajak](15-akuntansi-pajak.md)

## Navigasi

- Kas & bank → [Rekening & Kas Kecil](#menu-1)
- Kas & bank → [Penerimaan & Alokasi](#menu-2)
- Kas & bank → [Kas Keluar & Pembayaran](#menu-3)
- Kas & bank → [Rekonsiliasi Bank & Settlement](#menu-4)
- Utang & piutang → [Piutang & Penagihan](#menu-5)
- Utang & piutang → [Utang & Jadwal Bayar](#menu-6)
- Utang & piutang → [Nota Debit & Kredit](#menu-7)
- Risiko & proyeksi → [Limit Kredit Pelanggan](#menu-8)
- Risiko & proyeksi → [Proyeksi Kas](#menu-9)

<a id="menu-1"></a>

## 01 · Rekening & Kas Kecil

**Kas & bank.** Pantau rekening, kas cabang, pengisian dan pertanggungjawaban kas kecil. [Buka layar](../../web/index.html#/16/1)

**Alur status** Draf → Aktif → Direkonsiliasi  
**Aturan bisnis yang dirancang** Pengisian dan pengeluaran mengacu pada kas dan bukti yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kode kas | Kunci rujukan kode kas untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PC-BG |
| Pemegang | Mencatat pemegang yang dipakai rekening & kas kecil saat data ditinjau dan diteruskan. | Teks | Wajib | Dina |
| Plafon | Nilai plafon dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1500000 |
| Saldo awal | Nilai saldo awal dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1000000 |
| Pengisian | Nilai pengisian dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 250000 |
| Bukti | Mencatat bukti yang dipakai rekening & kas kecil saat data ditinjau dan diteruskan. | Teks | Wajib | PCV-001 |

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Petty Cash** · `/finance/petty-cash`

- **Tombol / aksi** Catat pengisian · PDF · Excel · Sebelumnya · Berikutnya · Batal · Simpan · Batalkan pengisian · Kembali ke jurnal · Lihat Invoice · Tutup
- **Modal / dialog** Dana yang ditransfer ke kas kecil dicatat langsung sebagai beban. · Batalkan {number} — Jurnal {[disembunyikan]} dibalik (REVERSED) dan nominal {amount} tidak lagi dihitung sebagai beban.
- **Field form & filter** Status · Sumber dana · Kata kunci · No., keterangan, sumber... · Tanggal · Nominal (Rp) · Keterangan · Dana sudah ditransfer Langsung dijurnal D Beban Kas Kecil / K . Bila tidak dicentang, disimpan sebagai draft. · Alasan pembatalan · Filter · Bulan · Tahun · Dari · Sampai · No. Bukti · Sumber · Jenis · No. Invoice · Tgl Invoice · Jatuh Tempo · Total · Terbayar · Pembayaran · Customer · Telepon · Alamat
- **Kolom tabel** Tanggal · No. · Sumber dana · Keterangan · Nominal · Status · Aksi · Kode · Nama Akun · Keterangan Baris · Debit · Kredit · Item · Qty · Harga · Subtotal
- **Permission aksi (role access)** `pettyCashManage` · `pettyCashApprove`


<a id="menu-2"></a>

## 02 · Penerimaan & Alokasi

**Kas & bank.** Alokasikan DP, pelunasan atau penerimaan kolektif ke invoice. [Buka layar](../../web/index.html#/16/2)

**Alur status** Dicatat → Diverifikasi → Dialokasikan  
**Aturan bisnis yang dirancang** Alokasi dibatasi nilai diterima dan saldo invoice.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor terima | Kunci rujukan nomor terima untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | RCV-128 |
| Pelanggan | Mencatat pelanggan yang dipakai penerimaan & alokasi saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Invoice | Kunci rujukan invoice untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Rekening | Mencatat rekening yang dipakai penerimaan & alokasi saat data ditinjau dan diteruskan. | Teks | Wajib | Bank operasional |
| Diterima | Nilai diterima dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |
| Dialokasikan | Nilai dialokasikan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |

### Alokasi invoice

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Invoice · Pelanggan · #Saldo terbuka · #Dialokasikan

**Contoh** INV-0128 · PT Maju Contoh · 1250000 · 500000

### Penerusan dokumen

- **Siapkan jurnal penerimaan.** Setelah status Dialokasikan tersimpan, buka draf Jurnal Umum. Mapping Nomor terima → Sumber, Dialokasikan → Debit, Dialokasikan → Kredit. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-3"></a>

## 03 · Kas Keluar & Pembayaran

**Kas & bank.** Bayar tagihan pemasok, reimbursement dan biaya operasional. [Buka layar](../../web/index.html#/16/3)

**Alur status** Draf → Disetujui → Dibayar  
**Aturan bisnis yang dirancang** Pembayaran memerlukan referensi tagihan atau bukti pengeluaran.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Voucher | Mencatat voucher yang dipakai kas keluar & pembayaran saat data ditinjau dan diteruskan. | Teks | Wajib | PAY-010 |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | Mitra Apparel Contoh |
| Tagihan | Mencatat tagihan yang dipakai kas keluar & pembayaran saat data ditinjau dan diteruskan. | Teks | Wajib | VIN-010 |
| Rekening | Mencatat rekening yang dipakai kas keluar & pembayaran saat data ditinjau dan diteruskan. | Teks | Wajib | Bank operasional |
| Dibayar | Nilai dibayar dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 850000 |
| Tanggal bayar | Tanggal tanggal bayar dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-16 |

**Keputusan alternatif** Disetujui → Ditahan · Ditahan → Disetujui. Setiap keputusan mencatat alasan ke riwayat.

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Kas Keluar** · `/finance/kas-keluar`

- **Tombol / aksi** Export Excel · Tambah Kas Keluar · Refresh · Edit · Hapus · Batal · Simpan · Ya, hapus
- **Modal / dialog** Hapus Kas Keluar?
- **Field form & filter** Cari kode, judul... · Kode · Tanggal * · Judul * · Deskripsi · Metode Pembayaran · Total (Rp) *
- **Kolom tabel** Kode · Tanggal · Judul · Metode · Total (Rp) · Aksi


<a id="menu-4"></a>

## 04 · Rekonsiliasi Bank & Settlement

**Kas & bank.** Cocokkan mutasi bank dan settlement toko dengan pembayaran ERP. [Buka layar](../../web/index.html#/16/4)

**Alur status** Diimpor → Dicocokkan → Direkonsiliasi  
**Aturan bisnis yang dirancang** Selisih bruto dikurangi potongan terhadap netto perlu ditelusuri.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Mutasi bank | Mencatat mutasi bank yang dipakai rekonsiliasi bank & settlement saat data ditinjau dan diteruskan. | Teks | Wajib | BNK-010 |
| Sumber | Menentukan sumber yang berlaku pada rekonsiliasi bank & settlement. Pilih satu nilai dari daftar. | Pilihan | Wajib | Settlement marketplace / Transfer / QRIS |
| Bruto | Nilai bruto dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 150000 |
| Potongan | Nilai potongan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 3000 |
| Netto bank | Nilai netto bank dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 147000 |
| Referensi ERP | Kunci rujukan referensi erp untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | RCV-128 |

### Detail settlement

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Order eksternal · #Bruto · #Komisi · #Voucher penjual · #Netto bank

**Contoh** EXT-001 · 150000 · 2000 · 1000 · 147000

<a id="menu-5"></a>

## 05 · Piutang & Penagihan

**Utang & piutang.** Urutkan saldo terbuka, umur piutang dan janji bayar pelanggan. [Buka layar](../../web/index.html#/16/5)

**Alur status** Terbuka → Ditagih → Lunas  
**Aturan bisnis yang dirancang** Saldo berjalan dihitung setelah pembayaran dan kredit teralokasi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Invoice | Kunci rujukan invoice untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Pelanggan | Mencatat pelanggan yang dipakai piutang & penagihan saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Tagihan | Nilai tagihan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1250000 |
| Dibayar | Nilai dibayar dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |
| Jatuh tempo | Tanggal jatuh tempo dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-20 |
| PIC penagih | Mencatat pic penagih yang dipakai piutang & penagihan saat data ditinjau dan diteruskan. | Teks | Wajib | Rani |

**Hasil perhitungan interaktif** Sisa piutang. Nilai diperbarui saat field sumber berubah.

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Journals › Account Receive** · `/finance/account-receives`

- **Tombol / aksi** Refresh · Detail · Prev · Next
- **Modal / dialog** Account Receive Detail
- **Field form & filter** Cari nomor AR / invoice / customer...
- **Kolom tabel** Nomor AR · Invoice · Tanggal · Customer · Method · Tipe · Jumlah · Status · Aksi · Kode · Nama Akun · Debit · Credit


<a id="menu-6"></a>

## 06 · Utang & Jadwal Bayar

**Utang & piutang.** Prioritaskan tagihan vendor menurut tenggat, saldo dan kas tersedia. [Buka layar](../../web/index.html#/16/6)

**Alur status** Terbuka → Dijadwalkan → Lunas  
**Aturan bisnis yang dirancang** Pembayaran parsial menyisakan saldo terutang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Tagihan | Mencatat tagihan yang dipakai utang & jadwal bayar saat data ditinjau dan diteruskan. | Teks | Wajib | VIN-010 |
| Vendor | Mencatat vendor yang dipakai utang & jadwal bayar saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Nilai tagih | Nilai nilai tagih dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 2550000 |
| Sudah bayar | Nilai sudah bayar dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 850000 |
| Jatuh tempo | Tanggal jatuh tempo dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-24 |
| Rencana bayar | Tanggal rencana bayar dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-22 |

**Hasil perhitungan interaktif** Sisa utang. Nilai diperbarui saat field sumber berubah.

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Journals › Account Payable** · `/finance/account-payables`

- **Tombol / aksi** Refresh · Detail · Prev · Next
- **Modal / dialog** Account Payable Detail
- **Field form & filter** Cari nomor AP / Manual Invoice / vendor...
- **Kolom tabel** Nomor AP · Manual Invoice · Tanggal · Vendor · Metode · Tipe · Jumlah · Status · Aksi · Kode · Nama Akun · Debit · Credit

**B2B · FINANCE ACCOUNTING › Journals › Bill** · `/finance/bills`

- **Tombol / aksi** Refresh · Detail · Prev · Next
- **Modal / dialog** Bill Detail
- **Field form & filter** Cari nomor Bill / Manual Invoice / vendor...
- **Kolom tabel** Nomor Bill · Manual Invoice · Tanggal · Vendor · Jumlah · Akun D/K · Status · Aksi · Kode · Nama Akun · Debit · Credit


<a id="menu-7"></a>

## 07 · Nota Debit & Kredit

**Utang & piutang.** Koreksi nilai invoice karena retur, potongan atau klaim. [Buka layar](../../web/index.html#/16/7)

**Alur status** Draf → Disetujui → Diposting  
**Aturan bisnis yang dirancang** Koreksi mengikat dokumen asal dan alasan disetujui.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nota | Mencatat nota yang dipakai nota debit & kredit saat data ditinjau dan diteruskan. | Teks | Wajib | CN-010 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Kredit / Debit |
| Dokumen asal | Kunci rujukan dokumen asal untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Nilai koreksi | Nilai nilai koreksi dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 30000 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Retur dua pcs |

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Journals › Debit Note** · `/finance/debit-notes`

- **Tombol / aksi** Refresh · Detail · Prev · Next
- **Modal / dialog** Debit Note Detail
- **Field form & filter** Cari nomor DN / invoice / customer...
- **Kolom tabel** Nomor DN · Invoice · Tanggal · Customer · Lead · Jumlah · Akun D/K · Status · Aksi · Kode · Nama Akun · Debit · Credit


<a id="menu-8"></a>

## 08 · Limit Kredit Pelanggan

**Risiko & proyeksi.** Tinjau eksposur pelanggan B2B sebelum order termin diproses. [Buka layar](../../web/index.html#/16/8)

**Alur status** Draf → Ditinjau → Diputuskan  
**Aturan bisnis yang dirancang** Order di atas sisa limit memerlukan keputusan finance.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai limit kredit pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Limit | Nilai limit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 10000000 |
| Saldo piutang | Nilai saldo piutang dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 6500000 |
| Order belum ditagih | Nilai order belum ditagih dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1500000 |
| Order baru | Nilai order baru dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1250000 |
| Penyetuju | Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan. | Teks | Wajib | Finance lead |

**Hasil perhitungan interaktif** Sisa limit setelah order. Nilai diperbarui saat field sumber berubah.

<a id="menu-9"></a>

## 09 · Proyeksi Kas

**Risiko & proyeksi.** Susun posisi kas berdasarkan rencana penerimaan, bayar pemasok dan payroll. [Buka layar](../../web/index.html#/16/9)

**Alur status** Draf → Dihitung → Ditinjau  
**Aturan bisnis yang dirancang** Pisahkan rencana kas dari mutasi bank yang telah terjadi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Periode | Mencatat periode yang dipakai proyeksi kas saat data ditinjau dan diteruskan. | Teks | Wajib | Minggu 3 Desember |
| Saldo awal | Nilai saldo awal dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 20000000 |
| Penerimaan | Nilai penerimaan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 5000000 |
| Bayar vendor | Nilai bayar vendor dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 4250000 |
| Payroll | Nilai payroll dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 3000000 |
| Biaya lain | Nilai biaya lain dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1000000 |

**Hasil perhitungan interaktif** Proyeksi kas akhir. Nilai diperbarui saat field sumber berubah.
