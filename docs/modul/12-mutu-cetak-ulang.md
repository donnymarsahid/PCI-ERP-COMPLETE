# 12 · Mutu & Cetak Ulang

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/12)

**Kategori** Produksi & Kualitas  
**Penanggung jawab usulan** Petugas QC

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Standar mutu, proof, lot bahan, batch hasil dan bukti keluhan |
| Hasil kerja | Jumlah lolos untuk packing, reject untuk disposisi dan biaya cetak ulang |
| Pemeriksaan | QC merekonsiliasi diperiksa = lolos + reject sebelum rilis. |
| Pengecualian | Pisahkan rework yang memperbaiki unit lama dari reprint yang mengonsumsi bahan baru. |

**Terhubung ke** [CRM & Pelanggan](03-crm-pelanggan.md) · [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Pengiriman & Logistik](13-pengiriman-logistik.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md)

## Navigasi

- Inspeksi → [Standar & Sampling](#menu-1)
- Inspeksi → [Inspeksi Bahan Masuk](#menu-2)
- Inspeksi → [QC Proses & Final](#menu-3)
- Tindakan korektif → [Ketidaksesuaian & Akar Masalah](#menu-4)
- Tindakan korektif → [Cetak Ulang & Rework](#menu-5)
- Tindakan korektif → [Pelepasan Batch](#menu-6)
- Biaya mutu → [Klaim Pelanggan & Bukti](#menu-7)
- Biaya mutu → [Biaya Kegagalan Mutu](#menu-8)

<a id="menu-1"></a>

## 01 · Standar & Sampling

**Inspeksi.** Tetapkan pemeriksaan per produk, teknik cetak dan ukuran batch. [Buka layar](../../web/index.html#/12/1)

**Alur status** Draf → Disetujui → Aktif  
**Aturan bisnis yang dirancang** Standar disetujui menjadi acuan inspeksi batch.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Standar | Mencatat standar yang dipakai standar & sampling saat data ditinjau dan diteruskan. | Teks | Wajib | QC-DTF |
| Karakteristik | Mencatat karakteristik yang dipakai standar & sampling saat data ditinjau dan diteruskan. | Teks | Wajib | Adhesi dan warna |
| Metode | Mencatat metode yang dipakai standar & sampling saat data ditinjau dan diteruskan. | Teks | Wajib | Uji press |
| Sampel per batch | Besaran sampel per batch untuk standar & sampling. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Toleransi | Mencatat toleransi yang dipakai standar & sampling saat data ditinjau dan diteruskan. | Teks | Wajib | Referensi proof |
| Versi | Mencatat versi yang dipakai standar & sampling saat data ditinjau dan diteruskan. | Teks | Wajib | v1 |

<a id="menu-2"></a>

## 02 · Inspeksi Bahan Masuk

**Inspeksi.** Periksa bahan dari vendor sebelum dilepas ke gudang. [Buka layar](../../web/index.html#/12/2)

**Alur status** Menunggu → Diperiksa → Diputuskan  
**Aturan bisnis yang dirancang** Pisahkan lot karantina dari stok siap dipakai.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Penerimaan | Mencatat penerimaan yang dipakai inspeksi bahan masuk saat data ditinjau dan diteruskan. | Teks | Wajib | GR-010 |
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Jumlah diperiksa | Besaran jumlah diperiksa untuk inspeksi bahan masuk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| Jumlah reject | Besaran jumlah reject untuk inspeksi bahan masuk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Cacat | Mencatat cacat yang dipakai inspeksi bahan masuk saat data ditinjau dan diteruskan. | Teks | Wajib | Film terlipat |
| Disposisi | Menentukan disposisi yang berlaku pada inspeksi bahan masuk. Pilih satu nilai dari daftar. | Pilihan | Wajib | Karantina / Terima / Retur |

**Keputusan alternatif** Diperiksa → Karantina · Karantina → Diperiksa. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-3"></a>

## 03 · QC Proses & Final

**Inspeksi.** Bandingkan hasil cetak dengan proof, jumlah dan ukuran pesanan. [Buka layar](../../web/index.html#/12/3)

**Alur status** Menunggu → Diperiksa → Ditutup  
**Aturan bisnis yang dirancang** Jumlah lolos dan reject direkonsiliasi sebelum pelepasan batch.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Inspeksi | Mencatat inspeksi yang dipakai qc proses & final saat data ditinjau dan diteruskan. | Teks | Wajib | QC-0128 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Proof | Referensi versi contoh visual yang diperiksa atau disetujui pelanggan. | Teks | Wajib | PRF-128 |
| Diperiksa | Besaran diperiksa untuk qc proses & final. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Lolos | Besaran lolos untuk qc proses & final. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 48 |
| Reject | Besaran reject untuk qc proses & final. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Pemeriksa | Mencatat pemeriksa yang dipakai qc proses & final saat data ditinjau dan diteruskan. | Teks | Wajib | Raka |

### Sampel inspeksi

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Nomor sampel · Karakteristik · Standar · Hasil · Keputusan

**Contoh** S-01 · Warna · Proof v2 · Sesuai · Lolos

### Penerusan dokumen

- **Lepaskan hasil lolos.** Setelah status Ditutup tersimpan, buka draf Pelepasan Batch. Mapping Inspeksi → QC final, Lolos → Jumlah dilepas. Brand, cabang dan referensi sumber dibawa ke tujuan.
- **Ajukan cetak ulang reject.** Setelah status Ditutup tersimpan, buka draf Cetak Ulang & Rework. Mapping SPK → SPK asal, Reject → Jumlah pengganti. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Ketidaksesuaian & Akar Masalah

**Tindakan korektif.** Klasifikasikan cacat dan penanggung jawab tindakan perbaikan. [Buka layar](../../web/index.html#/12/4)

**Alur status** Terbuka → Investigasi → Diverifikasi  
**Aturan bisnis yang dirancang** Catat bukti hasil setelah tindakan korektif.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor NCR | Kunci rujukan nomor ncr untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | NCR-002 |
| Batch | Kunci rujukan batch untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-128 |
| Cacat | Mencatat cacat yang dipakai ketidaksesuaian & akar masalah saat data ditinjau dan diteruskan. | Teks | Wajib | Warna meleset |
| Akar masalah | Mencatat akar masalah yang dipakai ketidaksesuaian & akar masalah saat data ditinjau dan diteruskan. | Teks | Wajib | Profil warna |
| Tindakan | Mencatat tindakan yang dipakai ketidaksesuaian & akar masalah saat data ditinjau dan diteruskan. | Teks | Wajib | Kalibrasi |
| PIC | Mencatat pic yang dipakai ketidaksesuaian & akar masalah saat data ditinjau dan diteruskan. | Teks | Wajib | Kepala produksi |

<a id="menu-5"></a>

## 05 · Cetak Ulang & Rework

**Tindakan korektif.** Buat pekerjaan pengganti dari reject atau keluhan. [Buka layar](../../web/index.html#/12/5)

**Alur status** Diajukan → Disetujui → Diproduksi → Selesai  
**Aturan bisnis yang dirancang** Kuantitas pengganti merujuk unit reject dan keputusan QC.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK asal | Mencatat spk asal yang dipakai cetak ulang & rework saat data ditinjau dan diteruskan. | Teks | Wajib | SPK-0128 |
| Tiket | Kunci rujukan tiket untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | TKT-012 |
| Jumlah pengganti | Jumlah unit yang akan diproduksi kembali dari reject yang telah dicatat. | Angka ≥ 0 | Wajib | 2 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Cacat cetak |
| Beban biaya | Menentukan beban biaya yang berlaku pada cetak ulang & rework. Pilih satu nilai dari daftar. | Pilihan | Wajib | Internal / Vendor / Pelanggan |
| SPK pengganti | Mencatat spk pengganti yang dipakai cetak ulang & rework saat data ditinjau dan diteruskan. | Teks | Wajib | SPK-R128 |

**Keputusan alternatif** Diajukan → Ditolak. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-6"></a>

## 06 · Pelepasan Batch

**Tindakan korektif.** Izinkan packing untuk kuantitas yang lolos pemeriksaan akhir. [Buka layar](../../web/index.html#/12/6)

**Alur status** Menunggu → Dirilis → Diterima packing  
**Aturan bisnis yang dirancang** Kuantitas dilepas dibatasi hasil QC yang lolos.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Batch | Kunci rujukan batch untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-128 |
| QC final | Mencatat qc final yang dipakai pelepasan batch saat data ditinjau dan diteruskan. | Teks | Wajib | QC-0128 |
| Jumlah dilepas | Jumlah unit lolos QC yang dialokasikan ke packing. | Angka ≥ 0 | Wajib | 48 |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | Tim packing |
| Tanggal rilis | Tanggal tanggal rilis dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |

### Penerusan dokumen

- **Siapkan packing.** Setelah status Dirilis tersimpan, buka draf Picking & Packing. Mapping Batch → Batch, Jumlah dilepas → Jumlah item. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-7"></a>

## 07 · Klaim Pelanggan & Bukti

**Biaya mutu.** Tentukan garansi cetak ulang berdasarkan foto, proof dan batch. [Buka layar](../../web/index.html#/12/7)

**Alur status** Diterima → Diperiksa → Diputuskan  
**Aturan bisnis yang dirancang** Keputusan klaim mencatat kriteria penerimaan dan pihak penanggung biaya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Tiket | Kunci rujukan tiket untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | TKT-012 |
| Proof | Referensi versi contoh visual yang diperiksa atau disetujui pelanggan. | Teks | Wajib | PRF-128 |
| Batch | Kunci rujukan batch untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-128 |
| Bukti | Mencatat bukti yang dipakai klaim pelanggan & bukti saat data ditinjau dan diteruskan. | Teks | Wajib | klaim-demo.jpg |
| Unit diklaim | Besaran unit diklaim untuk klaim pelanggan & bukti. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Keputusan | Menentukan keputusan yang berlaku pada klaim pelanggan & bukti. Pilih satu nilai dari daftar. | Pilihan | Wajib | Rework / Cetak ulang / Refund / Tolak |

<a id="menu-8"></a>

## 08 · Biaya Kegagalan Mutu

**Biaya mutu.** Nilai biaya bahan, mesin, ulang kirim dan pemulihan dari vendor. [Buka layar](../../web/index.html#/12/8)

**Alur status** Draf → Dihitung → Dikonfirmasi  
**Aturan bisnis yang dirancang** Biaya bersih ditautkan ke SPK asal untuk evaluasi margin.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| NCR | Mencatat ncr yang dipakai biaya kegagalan mutu saat data ditinjau dan diteruskan. | Teks | Wajib | NCR-002 |
| SPK asal | Mencatat spk asal yang dipakai biaya kegagalan mutu saat data ditinjau dan diteruskan. | Teks | Wajib | SPK-0128 |
| Bahan pengganti | Nilai bahan pengganti dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 20000 |
| Proses ulang | Nilai proses ulang dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 15000 |
| Ongkir ulang | Nilai ongkir ulang dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 10000 |
| Klaim vendor | Nilai klaim vendor dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 5000 |

**Hasil perhitungan interaktif** Biaya kegagalan bersih. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Bebankan biaya cetak ulang.** Setelah status Dihitung tersimpan, buka draf Varians & Rework. Mapping SPK asal → SPK. Brand, cabang dan referensi sumber dibawa ke tujuan.
