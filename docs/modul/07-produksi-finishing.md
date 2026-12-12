# 07 · Produksi & Finishing

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/7)

**Kategori** Produksi & Kualitas  
**Penanggung jawab usulan** Kepala produksi

| Aspek operasional | Rancangan |
|---|---|
| Masukan | SPK rilis, BOM, bahan reservasi dan alokasi operator |
| Hasil kerja | Output batch, waste, jam aktual dan serahan ke QC |
| Pemeriksaan | Operator merekam lot, mesin, revisi file dan hasil dengan satuan SPK. |
| Pengecualian | Bila mesin berhenti, pisahkan downtime, bahan rusak dan barang setengah jadi sebelum penjadwalan ulang. |

**Terhubung ke** [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Perencanaan & Kapasitas](08-perencanaan-kapasitas.md) · [Vendor & Subkontrak](09-vendor-subkontrak.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [Mutu & Cetak Ulang](12-mutu-cetak-ulang.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md)

## Navigasi

- Standar produksi → [BOM & Rute Produksi](#menu-1)
- Standar produksi → [Work Center](#menu-2)
- Pelaksanaan → [Cetak DTF & UV](#menu-3)
- Pelaksanaan → [Apparel & Sublimasi](#menu-4)
- Pelaksanaan → [Press & Finishing](#menu-5)
- Pelaksanaan → [Pemakaian & Waste](#menu-6)
- Pelaksanaan → [Hasil & Waktu Aktual](#menu-7)
- Teknik & bahan → [Spunbond & Produk Tas](#menu-8)
- Teknik & bahan → [Produksi Kemasan & Kertas](#menu-9)

<a id="menu-1"></a>

## 01 · BOM & Rute Produksi

**Standar produksi.** Definisikan kebutuhan komponen dan proses untuk satu unit keluaran. [Buka layar](../../web/index.html#/7/1)

**Alur status** Draf → Disetujui → Aktif  
**Aturan bisnis yang dirancang** BOM berversi mengikuti produk dan metode pemenuhan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU hasil | Mencatat sku hasil yang dipakai bom & rute produksi saat data ditinjau dan diteruskan. | Teks | Wajib | KCS-DTF |
| Versi BOM | Mencatat versi bom yang dipakai bom & rute produksi saat data ditinjau dan diteruskan. | Teks | Wajib | BOM-v1 |
| SKU komponen | Mencatat sku komponen yang dipakai bom & rute produksi saat data ditinjau dan diteruskan. | Teks | Wajib | KAOS-PLS-M |
| Kebutuhan per unit | Besaran kebutuhan per unit untuk bom & rute produksi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Satuan | Dasar menghitung kuantitas pada dokumen dan konversinya ke stok. | Teks | Wajib | pcs |
| Rute | Mencatat rute yang dipakai bom & rute produksi saat data ditinjau dan diteruskan. | Teks | Wajib | Siapkan kaos → cetak DTF → press → QC |

### Komponen BOM

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** SKU komponen · Satuan · #Jumlah per unit · #Waste persen · Pelaksana

**Contoh** KAOS-PLS-M · pcs · 1 · 0 · Vendor

<a id="menu-2"></a>

## 02 · Work Center

**Standar produksi.** Tetapkan kemampuan stasiun, mesin, shift dan operator. [Buka layar](../../web/index.html#/7/2)

**Alur status** Tersedia → Terjadwal → Digunakan  
**Aturan bisnis yang dirancang** Kapasitas efektif mengikuti shift aktif dan downtime.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Stasiun | Mencatat stasiun yang dipakai work center saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Proses | Mencatat proses yang dipakai work center saat data ditinjau dan diteruskan. | Teks | Wajib | Cetak DTF |
| Kapasitas per jam | Besaran kapasitas per jam untuk work center. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 40 |
| Satuan | Dasar menghitung kuantitas pada dokumen dan konversinya ke stok. | Teks | Wajib | meter |
| Shift | Mencatat shift yang dipakai work center saat data ditinjau dan diteruskan. | Teks | Wajib | Pagi |
| Operator | Mencatat operator yang dipakai work center saat data ditinjau dan diteruskan. | Teks | Wajib | Bima |

<a id="menu-3"></a>

## 03 · Cetak DTF & UV

**Pelaksanaan.** Rekam batch film, setelan mesin dan panjang cetak aktual. [Buka layar](../../web/index.html#/7/3)

**Alur status** Antrean → Mencetak → Siap finishing  
**Aturan bisnis yang dirancang** Hubungkan bahan terpakai dan output dengan batch yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Batch | Kunci rujukan batch untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-128 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Mesin | Mencatat mesin yang dipakai cetak dtf & uv saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Lot film | Mencatat lot film yang dipakai cetak dtf & uv saat data ditinjau dan diteruskan. | Teks | Wajib | PET-012 |
| Teknik | Menentukan teknik yang berlaku pada cetak dtf & uv. Pilih satu nilai dari daftar. | Pilihan | Wajib | DTF / UV DTF |
| Panjang meter | Besaran panjang meter untuk cetak dtf & uv. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Sisa meter | Besaran sisa meter untuk cetak dtf & uv. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |

**Keputusan alternatif** Mencetak → Terhenti · Terhenti → Mencetak. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Buka inspeksi batch.** Setelah status Siap finishing tersimpan, buka draf QC Proses & Final. Mapping SPK → SPK, Panjang meter → Diperiksa. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Apparel & Sublimasi

**Pelaksanaan.** Lacak komponen potong, ukuran, proses sublim dan jahit. [Buka layar](../../web/index.html#/7/4)

**Alur status** Potong → Sublim → Jahit → Siap QC  
**Aturan bisnis yang dirancang** Pisahkan output per varian agar ukuran pesanan sesuai.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0127 |
| Varian | Mencatat varian yang dipakai apparel & sublimasi saat data ditinjau dan diteruskan. | Teks | Wajib | Jersey M |
| Panel | Mencatat panel yang dipakai apparel & sublimasi saat data ditinjau dan diteruskan. | Teks | Wajib | Depan |
| Jumlah potong | Besaran jumlah potong untuk apparel & sublimasi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Stasiun | Mencatat stasiun yang dipakai apparel & sublimasi saat data ditinjau dan diteruskan. | Teks | Wajib | Sublim-01 |
| Mitra jahit | Mencatat mitra jahit yang dipakai apparel & sublimasi saat data ditinjau dan diteruskan. | Teks | Wajib | Mitra contoh |

<a id="menu-5"></a>

## 05 · Press & Finishing

**Pelaksanaan.** Catat press, potong, laminasi atau kemas sesuai spesifikasi. [Buka layar](../../web/index.html#/7/5)

**Alur status** Antrean → Diproses → Siap QC  
**Aturan bisnis yang dirancang** Parameter mengikuti bahan dan instruksi proses pada SPK.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Tahap | Menentukan tahap yang berlaku pada press & finishing. Pilih satu nilai dari daftar. | Pilihan | Wajib | Heat press / Potong / Laminasi |
| Suhu °C | Besaran suhu °c untuk press & finishing. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 155 |
| Durasi detik | Besaran durasi detik untuk press & finishing. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 12 |
| Jumlah selesai | Besaran jumlah selesai untuk press & finishing. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 48 |
| Operator | Mencatat operator yang dipakai press & finishing saat data ditinjau dan diteruskan. | Teks | Wajib | Dina |

<a id="menu-6"></a>

## 06 · Pemakaian & Waste

**Pelaksanaan.** Hubungkan konsumsi riil dan waste dengan SPK dan alasan. [Buka layar](../../web/index.html#/7/6)

**Alur status** Dicatat → Diverifikasi → Ditutup  
**Aturan bisnis yang dirancang** Waste dicatat terpisah agar selisih biaya dapat ditelusuri.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Bahan | Mencatat bahan yang dipakai pemakaian & waste saat data ditinjau dan diteruskan. | Teks | Wajib | PET 60 cm |
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Pemakaian meter | Besaran pemakaian meter untuk pemakaian & waste. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 52 |
| Waste meter | Besaran waste meter untuk pemakaian & waste. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Penyebab | Mencatat penyebab yang dipakai pemakaian & waste saat data ditinjau dan diteruskan. | Teks | Wajib | Uji warna |

### Acuan backoffice PCI

**TCA · INTERNAL › Waste Log** · `/waste-log`

- **Tombol / aksi** Buat Catatan · Reset · Hapus · Batal · Simpan
- **Field form & filter** Cari judul atau isi catatan... · cth. Kertas A3 rusak batch 240915


<a id="menu-7"></a>

## 07 · Hasil & Waktu Aktual

**Pelaksanaan.** Catat jam kerja, output baik dan berhenti mesin per batch. [Buka layar](../../web/index.html#/7/7)

**Alur status** Dicatat → Diverifikasi → Ditutup  
**Aturan bisnis yang dirancang** Total output menjadi dasar QC dan HPP aktual.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Batch | Kunci rujukan batch untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-128 |
| Menit jalan | Besaran menit jalan untuk hasil & waktu aktual. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 75 |
| Menit berhenti | Besaran menit berhenti untuk hasil & waktu aktual. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 10 |
| Output baik | Besaran output baik untuk hasil & waktu aktual. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 48 |
| Output reject | Besaran output reject untuk hasil & waktu aktual. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Operator | Mencatat operator yang dipakai hasil & waktu aktual saat data ditinjau dan diteruskan. | Teks | Wajib | Bima |

### Log operator

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Operator · Stasiun · #Menit kerja · #Hasil baik · #Reject

**Contoh** Bima · DTF-01 · 60 · 48 · 2

### Penerusan dokumen

- **Hitung HPP hasil baik.** Setelah status Diverifikasi tersimpan, buka draf HPP Aktual per SPK. Mapping Output baik → Output baik. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-8"></a>

## 08 · Spunbond & Produk Tas

**Teknik & bahan.** Kendalikan ukuran pola, potong bahan, cetak sisi dan pemeriksaan jahitan. [Buka layar](../../web/index.html#/7/8)

**Alur status** Pola → Potong → Cetak → Jahit → Siap QC  
**Aturan bisnis yang dirancang** Sampel bentuk dan posisi cetak disetujui sebelum produksi massal.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0126 |
| Bahan | Mencatat bahan yang dipakai spunbond & produk tas saat data ditinjau dan diteruskan. | Teks | Wajib | Spunbond HLS |
| Gramasi gsm | Besaran gramasi gsm untuk spunbond & produk tas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 75 |
| Ukuran tas | Mencatat ukuran tas yang dipakai spunbond & produk tas saat data ditinjau dan diteruskan. | Teks | Wajib | 30 × 40 cm |
| Pegangan | Mencatat pegangan yang dipakai spunbond & produk tas saat data ditinjau dan diteruskan. | Teks | Wajib | Jahit silang |
| Sisi logo | Mencatat sisi logo yang dipakai spunbond & produk tas saat data ditinjau dan diteruskan. | Teks | Wajib | Depan |
| Jumlah pcs | Besaran jumlah pcs untuk spunbond & produk tas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 100 |

<a id="menu-9"></a>

## 09 · Produksi Kemasan & Kertas

**Teknik & bahan.** Atur ukuran plano, layout, lipat, potong dan finishing cetak kertas. [Buka layar](../../web/index.html#/7/9)

**Alur status** Layout → Cetak → Finishing → Siap QC  
**Aturan bisnis yang dirancang** Hitung kebutuhan plano dan waste setting per batch.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-K001 |
| Produk | Mencatat produk yang dipakai produksi kemasan & kertas saat data ditinjau dan diteruskan. | Teks | Wajib | Kalender meja |
| Bahan | Mencatat bahan yang dipakai produksi kemasan & kertas saat data ditinjau dan diteruskan. | Teks | Wajib | Art carton |
| Gramasi gsm | Besaran gramasi gsm untuk produksi kemasan & kertas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 260 |
| Isi per plano | Besaran isi per plano untuk produksi kemasan & kertas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 4 |
| Eksemplar | Besaran eksemplar untuk produksi kemasan & kertas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 100 |
| Finishing | Mencatat finishing yang dipakai produksi kemasan & kertas saat data ditinjau dan diteruskan. | Teks | Wajib | Laminasi doff |

**Hasil perhitungan interaktif** Kebutuhan plano sebelum waste. Nilai diperbarui saat field sumber berubah.
