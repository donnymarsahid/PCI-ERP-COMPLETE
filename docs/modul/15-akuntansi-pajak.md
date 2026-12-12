# 15 · Akuntansi & Pajak

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/15)

**Kategori** Keuangan & Profitabilitas  
**Penanggung jawab usulan** Akuntan

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Dokumen penjualan, kas, utang, stok, payroll dan aset |
| Hasil kerja | Jurnal seimbang, buku besar, register pajak dan laporan periode |
| Pemeriksaan | Finance menyetujui pemetaan akun, periode dan status posting. |
| Pengecualian | Koreksi transaksi terposting memakai pembalikan bertaut. Periode tutup memerlukan otorisasi. |

**Terhubung ke** [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [Pembelian & Pengadaan](10-pembelian-pengadaan.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md) · [SDM & Penggajian](17-sdm-penggajian.md)

## Navigasi

- Pembukuan → [Bagan Akun & Periode](#menu-1)
- Pembukuan → [Jurnal Umum](#menu-2)
- Pembukuan → [Buku Besar](#menu-3)
- Pembukuan → [Jurnal Penyesuaian & Penutup](#menu-4)
- Pajak & pelaporan → [Register Pajak](#menu-5)
- Pajak & pelaporan → [Laporan Keuangan](#menu-6)
- Pajak & pelaporan → [Tutup Buku](#menu-7)
- Kontrol transaksi → [Aturan Jurnal Otomatis](#menu-8)
- Kontrol transaksi → [Rekonsiliasi Antarunit](#menu-9)

<a id="menu-1"></a>

## 01 · Bagan Akun & Periode

**Pembukuan.** Atur klasifikasi akun, saldo normal dan periode pembukuan. [Buka layar](../../web/index.html#/15/1)

**Alur status** Draf → Aktif → Ditutup  
**Aturan bisnis yang dirancang** Kode akun unik dan periode terkunci menolak posting baru.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kode akun | Kunci rujukan kode akun untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | 1101 |
| Nama akun | Mencatat nama akun yang dipakai bagan akun & periode saat data ditinjau dan diteruskan. | Teks | Wajib | Bank operasional |
| Kelompok | Menentukan kelompok yang berlaku pada bagan akun & periode. Pilih satu nilai dari daftar. | Pilihan | Wajib | Aset / Liabilitas / Ekuitas / Pendapatan / Beban |
| Saldo normal | Menentukan saldo normal yang berlaku pada bagan akun & periode. Pilih satu nilai dari daftar. | Pilihan | Wajib | Debit / Kredit |
| Periode | Mencatat periode yang dipakai bagan akun & periode saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Chart of Accounts** · `/finance/chart-of-accounts`

- **Tombol / aksi** Refresh · Jalankan Seeder Default · Jalankan
- **Field form & filter** Cari kode / nama / subtipe...
- **Kolom tabel** Kode · Nama Akun · Kelompok · Tipe · Lv. · Normal · Flags · Status
- **Permission aksi (role access)** `chartOfAccountsSeed`

**B2B · FINANCE ACCOUNTING › COA** · `/finance/coa`

- **Tombol / aksi** Export Excel · Tambah COA · Refresh · Edit · Hapus · Batal · Simpan · Ya, hapus
- **Modal / dialog** Hapus COA?
- **Field form & filter** Cari code, nama, tipe... · Code * · Nama * · Tipe · Normal Balance · COA aktif
- **Kolom tabel** Code · Name · Type · Normal Balance · Dibuat · Aksi


<a id="menu-2"></a>

## 02 · Jurnal Umum

**Pembukuan.** Rinci pasangan debit dan kredit dengan sumber transaksi. [Buka layar](../../web/index.html#/15/2)

**Alur status** Draf → Diperiksa → Diposting  
**Aturan bisnis yang dirancang** Total debit sama dengan kredit sebelum posting.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Jurnal | Mencatat jurnal yang dipakai jurnal umum saat data ditinjau dan diteruskan. | Teks | Wajib | JU-001 |
| Tanggal buku | Tanggal tanggal buku dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-12 |
| Akun debit | Mencatat akun debit yang dipakai jurnal umum saat data ditinjau dan diteruskan. | Teks | Wajib | 1101 |
| Debit | Nilai debit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |
| Akun kredit | Mencatat akun kredit yang dipakai jurnal umum saat data ditinjau dan diteruskan. | Teks | Wajib | 1201 |
| Kredit | Nilai kredit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |
| Sumber | Mencatat sumber yang dipakai jurnal umum saat data ditinjau dan diteruskan. | Teks | Wajib | INV-0128 |

### Distribusi akun

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Kode akun · Pusat biaya · Uraian · #Debit · #Kredit

**Contoh** 1101 · Workshop · Penerimaan · 500000 · 0

**Keputusan alternatif** Diperiksa → Revisi · Revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Telusuri akun debit.** Setelah status Diposting tersimpan, buka draf Buku Besar. Mapping Akun debit → Akun, Debit → Mutasi debit, Jurnal → Jurnal sumber. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Journals › Jurnal Umum** · `/finance/general-journal`

- **Tombol / aksi** Entri jurnal umum · Hapus filter akun · Refresh · PDF · Excel · Reset filter · Sebelumnya · Berikutnya · Ubah {[disembunyikan]} · Posting · Hapus {[disembunyikan]} · Balik · Batal · Balik jurnal · Simpan draft · Simpan & posting · Hapus baris · Tambah baris · · · Normal · Kembali ke jurnal · Lihat Invoice · Tutup
- **Modal / dialog** Balik jurnal {[disembunyikan]} — Jurnal dikeluarkan dari buku besar & laporan; catatannya tetap tersimpan untuk jejak audit. · Untuk transaksi yang tidak punya modul sendiri. Setiap entri wajib seimbang (total debit = total kredit).
- **Field form & filter** Kata kunci · No. bukti, keterangan, akun, referensi... · Akun · Cari nomor, keterangan, referensi... · Alasan · Tanggal · Keterangan · No. bukti / referensi · Filter · Bulan · Tahun · Dari · Sampai · No. Bukti · Sumber · Status · Jenis · No. Invoice · Tgl Invoice · Jatuh Tempo · Total · Terbayar · Pembayaran · Customer · Telepon · Alamat
- **Kolom tabel** Tanggal · No. Bukti · Akun & Keterangan · Ref · Debit · Kredit · No. Jurnal · Keterangan · Akun · Jumlah · Status · Aksi · Keterangan baris · Kode · Nama Akun · Keterangan Baris · Item · Qty · Harga · Subtotal
- **Permission aksi (role access)** `generalJournalManage` · `generalJournalPost`


<a id="menu-3"></a>

## 03 · Buku Besar

**Pembukuan.** Telusuri mutasi dan saldo akun hingga jurnal sumber. [Buka layar](../../web/index.html#/15/3)

**Alur status** Dihimpun → Direkonsiliasi  
**Aturan bisnis yang dirancang** Saldo akhir mengikuti sifat normal akun dan mutasi terposting.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Akun | Mencatat akun yang dipakai buku besar saat data ditinjau dan diteruskan. | Teks | Wajib | 1101 |
| Periode | Mencatat periode yang dipakai buku besar saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Saldo awal | Nilai saldo awal dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1000000 |
| Mutasi debit | Nilai mutasi debit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |
| Mutasi kredit | Nilai mutasi kredit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 150000 |
| Jurnal sumber | Mencatat jurnal sumber yang dipakai buku besar saat data ditinjau dan diteruskan. | Teks | Wajib | JU-001 |

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › General Ledger** · `/finance/general-ledger`

- **Tombol / aksi** Refresh · PDF · Excel · Reset filter ( ) · No. Akun · · Saldo normal Kredit / Debit mutasi · D · K Saldo akhir · Lihat detail jurnal · Pilih hasil / semua · Bersihkan · Kembali ke jurnal · Lihat Invoice · Tutup
- **Field form & filter** Kata kunci · No. bukti, keterangan, akun lawan... · Akun · Semua akun · Sumber jurnal · Semua sumber · Tampilkan akun tanpa mutasi · Filter · Bulan · Tahun · Dari · Sampai · No. Bukti · Tanggal · Sumber · Status · Keterangan · Jenis · No. Invoice · Tgl Invoice · Jatuh Tempo · Total · Terbayar · Pembayaran · Customer · Telepon · Alamat
- **Kolom tabel** Tanggal · No. Bukti · Sumber · Keterangan · Akun Lawan · Debit · Kredit · Saldo Debit · Saldo Kredit · Aksi · Kode · Nama Akun · Keterangan Baris · Item · Qty · Harga · Subtotal


<a id="menu-4"></a>

## 04 · Jurnal Penyesuaian & Penutup

**Pembukuan.** Rekam akrual, pembalikan dan penutupan periode. [Buka layar](../../web/index.html#/15/4)

**Alur status** Draf → Diperiksa → Diposting  
**Aturan bisnis yang dirancang** Pembalikan menunjuk jurnal asal agar jejak mutasi dapat diikuti.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor jurnal | Kunci rujukan nomor jurnal untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | ADJ-001 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Penyesuaian / Penutup / Pembalikan |
| Periode | Mencatat periode yang dipakai jurnal penyesuaian & penutup saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Akun debit | Mencatat akun debit yang dipakai jurnal penyesuaian & penutup saat data ditinjau dan diteruskan. | Teks | Wajib | 6101 |
| Akun kredit | Mencatat akun kredit yang dipakai jurnal penyesuaian & penutup saat data ditinjau dan diteruskan. | Teks | Wajib | 2101 |
| Nilai | Nilai nilai dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 250000 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Akrual biaya listrik |

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Journals › Adjusting Entry** · `/finance/adjusting-entries`

- **Tombol / aksi** Refresh · Buat Jurnal · View · Edit · Posting · Hapus · Reverse · Hapus permanen · Prev · Next · Tutup · Batal · Simpan Draft · Simpan / Simpan & Posting · Hapus baris · Tambah Baris · · · Normal
- **Modal / dialog** Posting Jurnal? — Jurnal {[disembunyikan]} akan dikunci (tidak bisa di-edit lagi) dan masuk ke General Ledger. Lanjutkan? · Reverse Jurnal? — Jurnal {[disembunyikan]} akan dibalikkan (status REVERSED) dan efeknya ditarik dari General Ledger. · Hapus Jurnal? — Jurnal {[disembunyikan]} akan dihapus permanen.
- **Field form & filter** Cari nomor / deskripsi... · Tanggal Jurnal * · Deskripsi * · Contoh: Penyesuaian beban sewa prepaid Oktober 2026
- **Kolom tabel** Nomor · Tanggal · Deskripsi · Jumlah · Status · Aksi · Akun (COA v2) · Debit · Credit · Memo

**B2B · FINANCE ACCOUNTING › Journals › Closing Entries** · `/finance/closing-entries`

- **Tombol / aksi** Refresh · PDF · Excel · Buat Jurnal Penutup · View · Posting · Hapus · Reverse · Hapus permanen · Tutup · Batal · Simpan Draft · Simpan & Posting · Generate
- **Modal / dialog** Posting Jurnal Penutup? — Jurnal {[disembunyikan]} akan dikunci dan masuk ke General Ledger. · Reverse Jurnal Penutup? — Jurnal {[disembunyikan]} akan dibalikkan. · Hapus Jurnal Penutup? — Jurnal {[disembunyikan]} akan dihapus permanen.
- **Field form & filter** Cari nomor / deskripsi / periode... · Tipe Periode · Bulan · Tahun · Dari · Sampai · Tgl Jurnal · Deskripsi · Jurnal Penutup...
- **Kolom tabel** Nomor · Tanggal · Periode · Pendapatan · Beban · Laba/Rugi · Status · Aksi · Akun · Debit · Credit · Memo


<a id="menu-5"></a>

## 05 · Register Pajak

**Pajak & pelaporan.** Rekonsiliasi dokumen pajak masukan dan keluaran dengan invoice. [Buka layar](../../web/index.html#/15/5)

**Alur status** Dicatat → Dicocokkan → Direkonsiliasi  
**Aturan bisnis yang dirancang** Tarif dan dokumen resmi diverifikasi finance sesuai transaksi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Dokumen | Kunci rujukan dokumen untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | TAX-DEMO |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Keluaran / Masukan |
| Invoice | Kunci rujukan invoice untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Dasar pengenaan | Nilai dasar pengenaan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1000000 |
| Pajak dokumen | Nilai pajak dokumen dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |
| Periode | Mencatat periode yang dipakai register pajak saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |

<a id="menu-6"></a>

## 06 · Laporan Keuangan

**Pajak & pelaporan.** Tinjau neraca saldo, laba rugi, neraca dan arus kas. [Buka layar](../../web/index.html#/15/6)

**Alur status** Draf → Ditinjau → Disahkan  
**Aturan bisnis yang dirancang** Laporan memakai jurnal terposting dan parameter periode yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Laporan | Menentukan laporan yang berlaku pada laporan keuangan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Laba rugi / Neraca saldo / Neraca / Arus kas |
| Periode | Mencatat periode yang dipakai laporan keuangan saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Cakupan | Menentukan cakupan yang berlaku pada laporan keuangan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Konsolidasi / Per brand / Per cabang |
| Pembanding | Mencatat pembanding yang dipakai laporan keuangan saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-11 |
| Pemeriksa | Mencatat pemeriksa yang dipakai laporan keuangan saat data ditinjau dan diteruskan. | Teks | Wajib | Finance lead |

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Report Finance › Balance Sheet** · `/finance/balance-sheet`

- **Tombol / aksi** Refresh · PDF · Excel
- **Field form & filter** Filter · Bulan · Tahun · Dari · Sampai

**B2B · FINANCE ACCOUNTING › Report Finance › Cash Flow (Arus Kas)** · `/finance/cash-flow`

- **Tombol / aksi** Refresh · PDF · Excel
- **Field form & filter** Filter · Bulan · Tahun · Dari · Sampai
- **Kolom tabel** Tanggal · Sumber · Nomor · Deskripsi · Lawan Akun · Jumlah

**B2B · FINANCE ACCOUNTING › Report Finance › Profit & Loss** · `/finance/profit-loss`

- **Tombol / aksi** Refresh · PDF · Excel
- **Field form & filter** Filter · Bulan · Tahun · Dari · Sampai

**B2B · FINANCE ACCOUNTING › Report Finance › Trial Balance** · `/finance/trial-balance`

- **Tombol / aksi** Refresh · PDF · Excel
- **Field form & filter** Filter · Bulan · Tahun · Dari · Sampai
- **Kolom tabel** Kode · Nama Akun · Opening D · Opening K · Debit Period · Credit Period · Ending D · Ending K


<a id="menu-7"></a>

## 07 · Tutup Buku

**Pajak & pelaporan.** Pastikan subledger, stok, bank dan jurnal penutup telah cocok. [Buka layar](../../web/index.html#/15/7)

**Alur status** Terbuka → Ditinjau → Dikunci  
**Aturan bisnis yang dirancang** Periode terkunci dibuka kembali melalui persetujuan dan jejak audit.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Periode | Mencatat periode yang dipakai tutup buku saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Bank | Mencatat bank yang dipakai tutup buku saat data ditinjau dan diteruskan. | Teks | Wajib | Rekonsiliasi selesai |
| Stok | Mencatat stok yang dipakai tutup buku saat data ditinjau dan diteruskan. | Teks | Wajib | Opname selesai |
| Subledger | Mencatat subledger yang dipakai tutup buku saat data ditinjau dan diteruskan. | Teks | Wajib | AR/AP sesuai |
| Penyetuju | Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan. | Teks | Wajib | Finance lead |

<a id="menu-8"></a>

## 08 · Aturan Jurnal Otomatis

**Kontrol transaksi.** Petakan peristiwa operasional ke pasangan akun dan dimensi laporan. [Buka layar](../../web/index.html#/15/8)

**Alur status** Draf → Diuji → Aktif  
**Aturan bisnis yang dirancang** Satu peristiwa diposting sekali menggunakan referensi sumber.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Peristiwa | Mencatat peristiwa yang dipakai aturan jurnal otomatis saat data ditinjau dan diteruskan. | Teks | Wajib | Pengiriman order |
| Akun debit | Mencatat akun debit yang dipakai aturan jurnal otomatis saat data ditinjau dan diteruskan. | Teks | Wajib | 5101 HPP |
| Akun kredit | Mencatat akun kredit yang dipakai aturan jurnal otomatis saat data ditinjau dan diteruskan. | Teks | Wajib | 1301 Persediaan |
| Dimensi | Mencatat dimensi yang dipakai aturan jurnal otomatis saat data ditinjau dan diteruskan. | Teks | Wajib | Brand penjual |
| Referensi | Kunci rujukan referensi untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SPK dan surat jalan |
| Versi | Mencatat versi yang dipakai aturan jurnal otomatis saat data ditinjau dan diteruskan. | Teks | Wajib | v1 |

<a id="menu-9"></a>

## 09 · Rekonsiliasi Antarunit

**Kontrol transaksi.** Cocokkan tagihan dan biaya antara unit penjual dan pelaksana. [Buka layar](../../web/index.html#/15/9)

**Alur status** Terbuka → Dicocokkan → Direkonsiliasi  
**Aturan bisnis yang dirancang** Eliminasi dilakukan sesuai struktur entitas yang disahkan finance.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Unit penjual | Mencatat unit penjual yang dipakai rekonsiliasi antarunit saat data ditinjau dan diteruskan. | Teks | Wajib | TCA |
| Unit pelaksana | Mencatat unit pelaksana yang dipakai rekonsiliasi antarunit saat data ditinjau dan diteruskan. | Teks | Wajib | PCI |
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0127 |
| Tagihan internal | Nilai tagihan internal dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 300000 |
| Biaya tercatat | Nilai biaya tercatat dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 300000 |
| Periode | Mencatat periode yang dipakai rekonsiliasi antarunit saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |

**Hasil perhitungan interaktif** Selisih antarunit. Nilai diperbarui saat field sumber berubah.
