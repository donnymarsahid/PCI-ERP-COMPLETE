# 05 · Desain & Pracetak

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/5)

**Kategori** Produksi & Kualitas  
**Penanggung jawab usulan** Desainer

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Brief penjualan, artwork pelanggan, jenis bahan dan area cetak |
| Hasil kerja | Proof disetujui dan file siap cetak per versi serta item |
| Pemeriksaan | Desainer mencocokkan ukuran, warna, resolusi dan versi yang disetujui PIC. |
| Pengecualian | Artwork berubah setelah rilis menahan pekerjaan terkait sampai proof baru disetujui. |

**Terhubung ke** [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Mutu & Cetak Ulang](12-mutu-cetak-ulang.md)

## Navigasi

- Brief & file → [Brief Desain](#menu-1)
- Brief & file → [Pustaka Artwork](#menu-2)
- Brief & file → [Preflight & Layout](#menu-3)
- Persetujuan & rilis → [Proof & Approval](#menu-4)
- Persetujuan & rilis → [Revisi Desain](#menu-5)
- Persetujuan & rilis → [File Siap Produksi](#menu-6)
- Standar pracetak → [Gang Sheet & Nesting](#menu-7)
- Standar pracetak → [Sampel Warna & Toleransi](#menu-8)

<a id="menu-1"></a>

## 01 · Brief Desain

**Brief & file.** Rinci brief per baris pesanan agar desainer memahami hasil cetak yang dijanjikan. [Buka layar](../../web/index.html#/5/1)

**Alur status** Draf → Diterima → Dikerjakan  
**Aturan bisnis yang dirancang** Satu brief menunjuk item dan revisi spesifikasi yang berlaku.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pesanan | Mencatat pesanan yang dipakai brief desain saat data ditinjau dan diteruskan. | Teks | Wajib | SO-0128 |
| Produk | Mencatat produk yang dipakai brief desain saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos DTF |
| Area cetak | Mencatat area cetak yang dipakai brief desain saat data ditinjau dan diteruskan. | Teks | Wajib | Depan A4 |
| Referensi warna | Kunci rujukan referensi warna untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PANTONE contoh |
| Instruksi | Mencatat instruksi yang dipakai brief desain saat data ditinjau dan diteruskan. | Teks | Wajib | Logo rata tengah |
| Tenggat proof | Tanggal tenggat proof dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-12 |

<a id="menu-2"></a>

## 02 · Pustaka Artwork

**Brief & file.** Simpan metadata file original, sumber dan hak penggunaan. [Buka layar](../../web/index.html#/5/2)

**Alur status** Diterima → Diperiksa → Tersimpan  
**Aturan bisnis yang dirancang** Setiap revisi mempertahankan referensi file sebelumnya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| ID artwork | Kunci rujukan id artwork untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | ART-128 |
| Pesanan | Mencatat pesanan yang dipakai pustaka artwork saat data ditinjau dan diteruskan. | Teks | Wajib | SO-0128 |
| Nama berkas | Mencatat nama berkas yang dipakai pustaka artwork saat data ditinjau dan diteruskan. | Teks | Wajib | logo-v2.pdf |
| Format | Menentukan format yang berlaku pada pustaka artwork. Pilih satu nilai dari daftar. | Pilihan | Wajib | PDF / PNG / AI / TIFF |
| Revisi | Besaran revisi untuk pustaka artwork. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Pemilik file | Mencatat pemilik file yang dipakai pustaka artwork saat data ditinjau dan diteruskan. | Teks | Wajib | Pelanggan |

<a id="menu-3"></a>

## 03 · Preflight & Layout

**Brief & file.** Periksa ukuran, resolusi, transparansi dan penempatan sebelum proof. [Buka layar](../../web/index.html#/5/3)

**Alur status** Antrean → Diperiksa → Siap proof  
**Aturan bisnis yang dirancang** Setujui ukuran final dan profil warna sesuai metode cetak.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Artwork | Mencatat artwork yang dipakai preflight & layout saat data ditinjau dan diteruskan. | Teks | Wajib | ART-128 |
| Lebar cm | Besaran lebar cm untuk preflight & layout. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 21 |
| Tinggi cm | Besaran tinggi cm untuk preflight & layout. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 29.7 |
| Resolusi DPI | Besaran resolusi dpi untuk preflight & layout. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 300 |
| Mode warna | Menentukan mode warna yang berlaku pada preflight & layout. Pilih satu nilai dari daftar. | Pilihan | Wajib | CMYK / RGB |
| Hasil preflight | Menentukan hasil preflight yang berlaku pada preflight & layout. Pilih satu nilai dari daftar. | Pilihan | Wajib | Lolos / Revisi |

### Checklist preflight

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Aspek · Standar · Temuan · Keputusan · Pemeriksa

**Contoh** Resolusi · 300 DPI · 300 DPI · Lolos · Desainer

<a id="menu-4"></a>

## 04 · Proof & Approval

**Persetujuan & rilis.** Catat versi proof, PIC pelanggan, komentar dan waktu persetujuan. [Buka layar](../../web/index.html#/5/4)

**Alur status** Draf → Dikirim → Disetujui  
**Aturan bisnis yang dirancang** Rilis hanya untuk versi yang memperoleh persetujuan pelanggan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor proof | Kunci rujukan nomor proof untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PRF-128 |
| Artwork | Mencatat artwork yang dipakai proof & approval saat data ditinjau dan diteruskan. | Teks | Wajib | ART-128 |
| Versi | Besaran versi untuk proof & approval. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| PIC pelanggan | Mencatat pic pelanggan yang dipakai proof & approval saat data ditinjau dan diteruskan. | Teks | Wajib | Rika |
| Keputusan | Menentukan keputusan yang berlaku pada proof & approval. Pilih satu nilai dari daftar. | Pilihan | Wajib | Menunggu / Revisi / Setuju |
| Komentar | Mencatat komentar yang dipakai proof & approval saat data ditinjau dan diteruskan. | Teks | Wajib | Periksa posisi logo |

### Catatan proof

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Versi · Area · Permintaan pelanggan · Tanggapan · PIC

**Contoh** v2 · Logo depan · Cek ukuran A4 · Sesuai brief · Rika

**Keputusan alternatif** Dikirim → Revisi · Revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Rilis file sesuai proof.** Setelah status Disetujui tersimpan, buka draf File Siap Produksi. Mapping Nomor proof → Proof disetujui. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-5"></a>

## 05 · Revisi Desain

**Persetujuan & rilis.** Tugaskan perubahan proof beserta alasan dan lingkup revisi. [Buka layar](../../web/index.html#/5/5)

**Alur status** Diminta → Dikerjakan → Siap proof  
**Aturan bisnis yang dirancang** Perubahan setelah approval memerlukan proof baru.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Proof | Referensi versi contoh visual yang diperiksa atau disetujui pelanggan. | Teks | Wajib | PRF-128 |
| Revisi baru | Besaran revisi baru untuk revisi desain. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Permintaan | Mencatat permintaan yang dipakai revisi desain saat data ditinjau dan diteruskan. | Teks | Wajib | Geser logo 2 cm |
| Desainer | Mencatat desainer yang dipakai revisi desain saat data ditinjau dan diteruskan. | Teks | Wajib | Ayu |
| Tenggat | Tanggal terakhir hasil pekerjaan harus tersedia bagi tahap berikutnya. | Tanggal | Wajib | 2026-12-13 |

<a id="menu-6"></a>

## 06 · File Siap Produksi

**Persetujuan & rilis.** Bekukan file cetak dan parameter setting pada SPK. [Buka layar](../../web/index.html#/5/6)

**Alur status** Disiapkan → Dirilis → Diterima produksi  
**Aturan bisnis yang dirancang** Nomor revisi file rilis harus sama dengan proof yang disetujui.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Proof disetujui | Mencatat proof disetujui yang dipakai file siap produksi saat data ditinjau dan diteruskan. | Teks | Wajib | PRF-128 |
| File final | Mencatat file final yang dipakai file siap produksi saat data ditinjau dan diteruskan. | Teks | Wajib | dtf-v2.tiff |
| Profil media | Mencatat profil media yang dipakai file siap produksi saat data ditinjau dan diteruskan. | Teks | Wajib | PET 60 cm |
| Operator penerima | Mencatat operator penerima yang dipakai file siap produksi saat data ditinjau dan diteruskan. | Teks | Wajib | Bima |

**Keputusan alternatif** Dirilis → Ditarik · Ditarik → Disiapkan. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-7"></a>

## 07 · Gang Sheet & Nesting

**Standar pracetak.** Susun beberapa artwork pada satu roll dengan identitas tiap order tetap terlacak. [Buka layar](../../web/index.html#/5/7)

**Alur status** Draf → Disusun → Diverifikasi  
**Aturan bisnis yang dirancang** Lebar desain dan celah harus muat pada media efektif.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Sheet | Mencatat sheet yang dipakai gang sheet & nesting saat data ditinjau dan diteruskan. | Teks | Wajib | GS-001 |
| Artwork | Mencatat artwork yang dipakai gang sheet & nesting saat data ditinjau dan diteruskan. | Teks | Wajib | ART-128 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Lebar efektif cm | Besaran lebar efektif cm untuk gang sheet & nesting. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 58 |
| Lebar artwork cm | Besaran lebar artwork cm untuk gang sheet & nesting. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 18 |
| Tinggi artwork cm | Besaran tinggi artwork cm untuk gang sheet & nesting. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 25 |
| Salinan | Besaran salinan untuk gang sheet & nesting. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 12 |
| Celah cm | Besaran celah cm untuk gang sheet & nesting. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 0.5 |

**Hasil perhitungan interaktif** Panjang gang sheet. Nilai diperbarui saat field sumber berubah.

<a id="menu-8"></a>

## 08 · Sampel Warna & Toleransi

**Standar pracetak.** Rekam sampel fisik, profil mesin dan keputusan pelanggan untuk produksi ulang. [Buka layar](../../web/index.html#/5/8)

**Alur status** Disiapkan → Dikirim → Diputuskan  
**Aturan bisnis yang dirancang** Perubahan bahan atau profil cetak memicu pemeriksaan ulang sampel.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Sampel | Mencatat sampel yang dipakai sampel warna & toleransi saat data ditinjau dan diteruskan. | Teks | Wajib | SW-128 |
| Proof | Referensi versi contoh visual yang diperiksa atau disetujui pelanggan. | Teks | Wajib | PRF-128 |
| Media | Mencatat media yang dipakai sampel warna & toleransi saat data ditinjau dan diteruskan. | Teks | Wajib | Cotton Combed 24s |
| Profil mesin | Mencatat profil mesin yang dipakai sampel warna & toleransi saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01-PET |
| Acuan warna | Mencatat acuan warna yang dipakai sampel warna & toleransi saat data ditinjau dan diteruskan. | Teks | Wajib | Sampel pelanggan |
| Keputusan | Menentukan keputusan yang berlaku pada sampel warna & toleransi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Menunggu / Terima / Revisi |
