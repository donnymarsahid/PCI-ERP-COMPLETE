# 08 · Perencanaan & Kapasitas

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/8)

**Kategori** Produksi & Kualitas  
**Penanggung jawab usulan** Planner

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Backlog, alokasi mesin, shift, kebutuhan BOM dan komitmen vendor |
| Hasil kerja | Jadwal layak jalan, kebutuhan beli bersih dan estimasi tanggal siap |
| Pemeriksaan | Planner menguji kapasitas bersih per lini dan ketersediaan material. |
| Pengecualian | Bandingkan lembur, alih mesin dan subkontrak untuk pesanan mendesak. |

**Terhubung ke** [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Pembelian & Pengadaan](10-pembelian-pengadaan.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [Aset & Perawatan](18-aset-perawatan.md)

## Navigasi

- Perencanaan → [Beban Pesanan](#menu-1)
- Perencanaan → [Kalender Mesin & Shift](#menu-2)
- Perencanaan → [Penjadwalan Produksi](#menu-3)
- Kebutuhan & kendala → [MRP & Kekurangan Bahan](#menu-4)
- Kebutuhan & kendala → [Simulasi Kapasitas](#menu-5)
- Kebutuhan & kendala → [Penjadwalan Ulang](#menu-6)
- Janji kirim → [Estimasi Tanggal Siap](#menu-7)
- Janji kirim → [Reservasi Slot Prioritas](#menu-8)

<a id="menu-1"></a>

## 01 · Beban Pesanan

**Perencanaan.** Terjemahkan tenggat order menjadi beban kerja per stasiun. [Buka layar](../../web/index.html#/8/1)

**Alur status** Draf → Dihitung → Terjadwal  
**Aturan bisnis yang dirancang** Hitung kebutuhan durasi setelah memperhitungkan setup.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Stasiun | Mencatat stasiun yang dipakai beban pesanan saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Jumlah meter | Besaran jumlah meter untuk beban pesanan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Durasi standar menit | Besaran durasi standar menit untuk beban pesanan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 75 |
| Tenggat | Tanggal terakhir hasil pekerjaan harus tersedia bagi tahap berikutnya. | Tanggal | Wajib | 2026-12-15 |

<a id="menu-2"></a>

## 02 · Kalender Mesin & Shift

**Perencanaan.** Susun jam kerja, istirahat, libur dan downtime. [Buka layar](../../web/index.html#/8/2)

**Alur status** Draf → Aktif → Ditutup  
**Aturan bisnis yang dirancang** Kapasitas bersih mengurangi istirahat dan blok perawatan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Mesin | Mencatat mesin yang dipakai kalender mesin & shift saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Tanggal | Tanggal tanggal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Shift | Mencatat shift yang dipakai kalender mesin & shift saat data ditinjau dan diteruskan. | Teks | Wajib | Pagi |
| Jam mulai | Mencatat jam mulai yang dipakai kalender mesin & shift saat data ditinjau dan diteruskan. | Teks | Wajib | 08.00 |
| Jam selesai | Mencatat jam selesai yang dipakai kalender mesin & shift saat data ditinjau dan diteruskan. | Teks | Wajib | 16.00 |
| Istirahat menit | Besaran istirahat menit untuk kalender mesin & shift. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 60 |

<a id="menu-3"></a>

## 03 · Penjadwalan Produksi

**Perencanaan.** Tempatkan SPK pada slot mesin dan operator yang tersedia. [Buka layar](../../web/index.html#/8/3)

**Alur status** Usulan → Ditetapkan → Berjalan  
**Aturan bisnis yang dirancang** Satu mesin hanya menerima beban sesuai kapasitas slotnya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Mesin | Mencatat mesin yang dipakai penjadwalan produksi saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Operator | Mencatat operator yang dipakai penjadwalan produksi saat data ditinjau dan diteruskan. | Teks | Wajib | Bima |
| Tanggal mulai | Tanggal tanggal mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Slot | Mencatat slot yang dipakai penjadwalan produksi saat data ditinjau dan diteruskan. | Teks | Wajib | 09.00–10.30 |
| Prioritas | Menentukan prioritas yang berlaku pada penjadwalan produksi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Normal / Tinggi |

### Slot kerja

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Mesin · Operator · Mulai · Selesai · #Menit setup

**Contoh** DTF-01 · Bima · 09.00 · 10.30 · 10

**Keputusan alternatif** Ditetapkan → Dijadwal ulang · Dijadwal ulang → Usulan. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-4"></a>

## 04 · MRP & Kekurangan Bahan

**Kebutuhan & kendala.** Hitung kebutuhan bersih dari BOM, stok tersedia dan PO berjalan. [Buka layar](../../web/index.html#/8/4)

**Alur status** Draf → Dihitung → Diajukan beli  
**Aturan bisnis yang dirancang** Kebutuhan bersih adalah bruto ditambah pengaman dikurangi stok bebas dan pasokan terbuka.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Bahan | Mencatat bahan yang dipakai mrp & kekurangan bahan saat data ditinjau dan diteruskan. | Teks | Wajib | Film PET |
| Kebutuhan bruto | Besaran kebutuhan bruto untuk mrp & kekurangan bahan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 52 |
| Stok bebas | Besaran stok bebas untuk mrp & kekurangan bahan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| PO terbuka | Besaran po terbuka untuk mrp & kekurangan bahan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 10 |
| Stok pengaman | Besaran stok pengaman untuk mrp & kekurangan bahan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 5 |
| Dibutuhkan | Tanggal dibutuhkan dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-13 |

**Hasil perhitungan interaktif** Kebutuhan bersih. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Ajukan kebutuhan bersih.** Setelah status Dihitung tersimpan, buka draf Permintaan Pembelian. Mapping Bahan → Bahan, Dibutuhkan → Dibutuhkan. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-5"></a>

## 05 · Simulasi Kapasitas

**Kebutuhan & kendala.** Periksa dampak lembur atau subkontrak terhadap keterlambatan. [Buka layar](../../web/index.html#/8/5)

**Alur status** Draf → Disimulasikan → Dipilih  
**Aturan bisnis yang dirancang** Bandingkan beban dan kapasitas dalam satuan waktu yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Skenario | Mencatat skenario yang dipakai simulasi kapasitas saat data ditinjau dan diteruskan. | Teks | Wajib | Tambahan shift |
| Stasiun | Mencatat stasiun yang dipakai simulasi kapasitas saat data ditinjau dan diteruskan. | Teks | Wajib | Press-01 |
| Beban jam | Besaran beban jam untuk simulasi kapasitas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| Tersedia jam | Besaran tersedia jam untuk simulasi kapasitas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 16 |
| Lembur jam | Besaran lembur jam untuk simulasi kapasitas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 4 |
| Periode mulai | Tanggal periode mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |

**Hasil perhitungan interaktif** Sisa kapasitas. Nilai diperbarui saat field sumber berubah.

<a id="menu-6"></a>

## 06 · Penjadwalan Ulang

**Kebutuhan & kendala.** Catat revisi slot berikut alasan dan pesanan terdampak. [Buka layar](../../web/index.html#/8/6)

**Alur status** Diajukan → Disetujui → Diterapkan  
**Aturan bisnis yang dirancang** Simpan jadwal lama untuk menelusuri perubahan tenggat.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Slot lama | Mencatat slot lama yang dipakai penjadwalan ulang saat data ditinjau dan diteruskan. | Teks | Wajib | Senin pagi |
| Slot baru | Mencatat slot baru yang dipakai penjadwalan ulang saat data ditinjau dan diteruskan. | Teks | Wajib | Senin siang |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Perawatan mesin |
| Persetujuan | Mencatat persetujuan yang dipakai penjadwalan ulang saat data ditinjau dan diteruskan. | Teks | Wajib | Planner |

<a id="menu-7"></a>

## 07 · Estimasi Tanggal Siap

**Janji kirim.** Tentukan tanggal janji pelanggan berdasarkan antrean, bahan dan lead time vendor. [Buka layar](../../web/index.html#/8/7)

**Alur status** Usulan → Diperiksa → Dikonfirmasi  
**Aturan bisnis yang dirancang** Tanggal siap paling awal mengikuti kendala terakhir dan durasi lanjutan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0127 |
| Bahan siap | Tanggal bahan siap dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-13 |
| Slot mesin | Tanggal slot mesin dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Vendor siap | Tanggal vendor siap dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-15 |
| Durasi finishing hari | Besaran durasi finishing hari untuk estimasi tanggal siap. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Transit hari | Besaran transit hari untuk estimasi tanggal siap. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |

**Hasil perhitungan interaktif** Estimasi tiba. Nilai diperbarui saat field sumber berubah.

<a id="menu-8"></a>

## 08 · Reservasi Slot Prioritas

**Janji kirim.** Pesan kapasitas untuk order korporat atau pekerjaan ulang dengan batas kedaluwarsa. [Buka layar](../../web/index.html#/8/8)

**Alur status** Ditahan → Dikonfirmasi → Dialokasikan  
**Aturan bisnis yang dirancang** Reservasi kedaluwarsa melepaskan kapasitas untuk order lain.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Mesin | Mencatat mesin yang dipakai reservasi slot prioritas saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Tanggal slot | Tanggal tanggal slot dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Menit dipesan | Besaran menit dipesan untuk reservasi slot prioritas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 75 |
| Batas konfirmasi | Tanggal batas konfirmasi dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-13 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | PO korporat |
