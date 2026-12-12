# 18 · Aset & Perawatan

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/18)

**Kategori** Manajemen & Sumber Daya  
**Penanggung jawab usulan** Teknisi

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Aset fisik, jam mesin, interval servis, tiket dan sparepart |
| Hasil kerja | Kalender downtime, biaya perawatan dan dasar penyusutan |
| Pemeriksaan | Teknisi menguji fungsi sebelum mesin tersedia kembali bagi planner. |
| Pengecualian | Slot mesin terdampak perlu dijadwal ulang. Pisahkan pengeluaran servis dari kapitalisasi. |

**Terhubung ke** [Produksi & Finishing](07-produksi-finishing.md) · [Perencanaan & Kapasitas](08-perencanaan-kapasitas.md) · [Pembelian & Pengadaan](10-pembelian-pengadaan.md) · [Akuntansi & Pajak](15-akuntansi-pajak.md)

## Navigasi

- Aset → [Register Aset](#menu-1)
- Aset → [Penempatan & Mutasi](#menu-2)
- Pemeliharaan → [Jadwal Preventif](#menu-3)
- Pemeliharaan → [Tiket Servis & Downtime](#menu-4)
- Pemeliharaan → [Penyusutan & Pelepasan](#menu-5)
- Keandalan mesin → [Meter Mesin & Umur Komponen](#menu-6)
- Keandalan mesin → [Suku Cadang & Pemakaian](#menu-7)

<a id="menu-1"></a>

## 01 · Register Aset

**Aset.** Catat mesin DTF, heat press atau peralatan beserta nilai dan lokasi. [Buka layar](../../web/index.html#/18/1)

**Alur status** Draf → Digunakan → Dinonaktifkan  
**Aturan bisnis yang dirancang** Nomor seri dan lokasi mendukung pelacakan aset fisik.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor aset | Kunci rujukan nomor aset untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | AST-DTF01 |
| Nama aset | Mencatat nama aset yang dipakai register aset saat data ditinjau dan diteruskan. | Teks | Wajib | Printer DTF |
| Nomor seri | Kunci rujukan nomor seri untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SN-DEMO-01 |
| Lokasi | Mencatat lokasi yang dipakai register aset saat data ditinjau dan diteruskan. | Teks | Wajib | Workshop Bungur |
| Perolehan | Tanggal perolehan dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-01-01 |
| Nilai perolehan | Nilai nilai perolehan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 120000000 |

<a id="menu-2"></a>

## 02 · Penempatan & Mutasi

**Aset.** Lacak perubahan lokasi mesin atau pemegang aset. [Buka layar](../../web/index.html#/18/2)

**Alur status** Diajukan → Disetujui → Diterima  
**Aturan bisnis yang dirancang** Serah terima menentukan lokasi aktif aset.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Aset | Mencatat aset yang dipakai penempatan & mutasi saat data ditinjau dan diteruskan. | Teks | Wajib | AST-DTF01 |
| Lokasi awal | Mencatat lokasi awal yang dipakai penempatan & mutasi saat data ditinjau dan diteruskan. | Teks | Wajib | Zona A |
| Lokasi baru | Mencatat lokasi baru yang dipakai penempatan & mutasi saat data ditinjau dan diteruskan. | Teks | Wajib | Zona B |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | Bima |
| Tanggal pindah | Tanggal tanggal pindah dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |

<a id="menu-3"></a>

## 03 · Jadwal Preventif

**Pemeliharaan.** Jadwalkan pembersihan head, kalibrasi dan inspeksi berbasis waktu atau meter. [Buka layar](../../web/index.html#/18/3)

**Alur status** Rencana → Terjadwal → Selesai  
**Aturan bisnis yang dirancang** Slot perawatan mengurangi jam tersedia di kalender mesin.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Aset | Mencatat aset yang dipakai jadwal preventif saat data ditinjau dan diteruskan. | Teks | Wajib | AST-DTF01 |
| Pekerjaan | Mencatat pekerjaan yang dipakai jadwal preventif saat data ditinjau dan diteruskan. | Teks | Wajib | Pembersihan head |
| Interval hari | Besaran interval hari untuk jadwal preventif. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 7 |
| Interval meter | Besaran interval meter untuk jadwal preventif. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1000 |
| Jadwal berikut | Tanggal jadwal berikut dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-15 |
| Teknisi | Mencatat teknisi yang dipakai jadwal preventif saat data ditinjau dan diteruskan. | Teks | Wajib | Raka |

### Penerusan dokumen

- **Buka tiket perawatan.** Setelah status Terjadwal tersimpan, buka draf Tiket Servis & Downtime. Mapping Aset → Aset, Pekerjaan → Gangguan. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Tiket Servis & Downtime

**Pemeliharaan.** Tetapkan prioritas gangguan, komponen, biaya dan waktu pemulihan. [Buka layar](../../web/index.html#/18/4)

**Alur status** Dilaporkan → Diperbaiki → Diuji → Ditutup  
**Aturan bisnis yang dirancang** Catat uji fungsi sebelum mesin kembali tersedia.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Tiket | Kunci rujukan tiket untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | MNT-001 |
| Aset | Mencatat aset yang dipakai tiket servis & downtime saat data ditinjau dan diteruskan. | Teks | Wajib | AST-DTF01 |
| Gangguan | Mencatat gangguan yang dipakai tiket servis & downtime saat data ditinjau dan diteruskan. | Teks | Wajib | Nozzle tersumbat |
| Downtime menit | Besaran downtime menit untuk tiket servis & downtime. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 45 |
| Sparepart | Mencatat sparepart yang dipakai tiket servis & downtime saat data ditinjau dan diteruskan. | Teks | Wajib | Damper |
| Biaya servis | Nilai biaya servis dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 150000 |

### Pekerjaan teknisi

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Komponen · Tindakan · Hasil uji · Teknisi · #Menit

**Contoh** Printhead · Cleaning · Nozzle sesuai · Raka · 30

**Keputusan alternatif** Diuji → Uji gagal · Uji gagal → Diperbaiki. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-5"></a>

## 05 · Penyusutan & Pelepasan

**Pemeliharaan.** Susun dasar penyusutan dan pencatatan penghentian aset. [Buka layar](../../web/index.html#/18/5)

**Alur status** Draf → Ditinjau → Diposting  
**Aturan bisnis yang dirancang** Dasar penyusutan dikurangi residu sebelum dibagi umur manfaat.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Aset | Mencatat aset yang dipakai penyusutan & pelepasan saat data ditinjau dan diteruskan. | Teks | Wajib | AST-DTF01 |
| Biaya perolehan | Nilai biaya perolehan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 120000000 |
| Nilai residu | Nilai nilai residu dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 12000000 |
| Umur bulan | Besaran umur bulan untuk penyusutan & pelepasan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 60 |
| Metode | Mencatat metode yang dipakai penyusutan & pelepasan saat data ditinjau dan diteruskan. | Teks | Wajib | Garis lurus |
| Periode | Mencatat periode yang dipakai penyusutan & pelepasan saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |

**Hasil perhitungan interaktif** Penyusutan bulanan. Nilai diperbarui saat field sumber berubah.

<a id="menu-6"></a>

## 06 · Meter Mesin & Umur Komponen

**Keandalan mesin.** Pantau jam atau meter cetak terhadap batas penggantian head dan roller. [Buka layar](../../web/index.html#/18/6)

**Alur status** Dipantau → Mendekati servis → Ditindaklanjuti  
**Aturan bisnis yang dirancang** Ambang tercapai membuat mesin masuk daftar prioritas perawatan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Aset | Mencatat aset yang dipakai meter mesin & umur komponen saat data ditinjau dan diteruskan. | Teks | Wajib | AST-DTF01 |
| Komponen | Mencatat komponen yang dipakai meter mesin & umur komponen saat data ditinjau dan diteruskan. | Teks | Wajib | Printhead |
| Meter awal | Besaran meter awal untuk meter mesin & umur komponen. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 12000 |
| Meter kini | Besaran meter kini untuk meter mesin & umur komponen. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 14500 |
| Batas servis meter | Besaran batas servis meter untuk meter mesin & umur komponen. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 15000 |
| Teknisi | Mencatat teknisi yang dipakai meter mesin & umur komponen saat data ditinjau dan diteruskan. | Teks | Wajib | Raka |

**Hasil perhitungan interaktif** Sisa sebelum servis. Nilai diperbarui saat field sumber berubah.

<a id="menu-7"></a>

## 07 · Suku Cadang & Pemakaian

**Keandalan mesin.** Kaitkan suku cadang gudang ke tiket servis dan biaya aset. [Buka layar](../../web/index.html#/18/7)

**Alur status** Diminta → Dikeluarkan → Dipasang  
**Aturan bisnis yang dirancang** Pemakaian menautkan mutasi stok dan pekerjaan servis yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Tiket | Kunci rujukan tiket untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | MNT-001 |
| Aset | Mencatat aset yang dipakai suku cadang & pemakaian saat data ditinjau dan diteruskan. | Teks | Wajib | AST-DTF01 |
| SKU sparepart | Mencatat sku sparepart yang dipakai suku cadang & pemakaian saat data ditinjau dan diteruskan. | Teks | Wajib | DAMP-01 |
| Jumlah | Besaran jumlah untuk suku cadang & pemakaian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Biaya satuan | Nilai biaya satuan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 75000 |
| Lokasi gudang | Mencatat lokasi gudang yang dipakai suku cadang & pemakaian saat data ditinjau dan diteruskan. | Teks | Wajib | BG-A01 |
