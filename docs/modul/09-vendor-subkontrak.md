# 09 · Vendor & Subkontrak

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/9)

**Kategori** Pengadaan & Logistik  
**Penanggung jawab usulan** Koordinator vendor

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Spesifikasi proses luar, daftar mitra, tarif dan standar QC |
| Hasil kerja | Order maklon, rekonsiliasi bahan titipan, evaluasi serta klaim vendor |
| Pemeriksaan | PIC vendor memeriksa SLA, kuantitas keluar, hasil baik, sisa dan waste. |
| Pengecualian | Untuk dropship, bukti terima pelanggan menggantikan serah terima fisik ke workshop. |

**Terhubung ke** [Katalog & Harga](02-katalog-harga.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Pembelian & Pengadaan](10-pembelian-pengadaan.md) · [Mutu & Cetak Ulang](12-mutu-cetak-ulang.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md)

## Navigasi

- Mitra & tarif → [Database Vendor](#menu-1)
- Mitra & tarif → [Tarif & SLA Vendor](#menu-2)
- Subkontrak → [Order Maklon](#menu-3)
- Subkontrak → [Titip Bahan & Hasil](#menu-4)
- Subkontrak → [Evaluasi & Klaim](#menu-5)
- Pengawasan mitra → [Bukti Kerja & Progres Vendor](#menu-6)
- Pengawasan mitra → [Dropship ke Pelanggan](#menu-7)

<a id="menu-1"></a>

## 01 · Database Vendor

**Mitra & tarif.** Simpan kompetensi, kontak, cakupan layanan dan termin mitra. [Buka layar](../../web/index.html#/9/1)

**Alur status** Prospek → Terverifikasi → Aktif  
**Aturan bisnis yang dirancang** Kode mitra unik dan kapabilitas dicocokkan dengan kebutuhan produk.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kode vendor | Kunci rujukan kode vendor untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | VND-01 |
| Nama vendor | Mencatat nama vendor yang dipakai database vendor saat data ditinjau dan diteruskan. | Teks | Wajib | Mitra Apparel Contoh |
| Layanan | Mencatat layanan yang dipakai database vendor saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos polos |
| PIC | Mencatat pic yang dipakai database vendor saat data ditinjau dan diteruskan. | Teks | Wajib | Sari |
| Kota | Mencatat kota yang dipakai database vendor saat data ditinjau dan diteruskan. | Teks | Wajib | Bandung |
| Termin | Mencatat termin yang dipakai database vendor saat data ditinjau dan diteruskan. | Teks | Wajib | 14 hari |

<a id="menu-2"></a>

## 02 · Tarif & SLA Vendor

**Mitra & tarif.** Bandingkan harga penawaran mitra, MOQ dan tenggat. [Buka layar](../../web/index.html#/9/2)

**Alur status** Draf → Ditinjau → Aktif  
**Aturan bisnis yang dirancang** Gunakan tarif dalam periode dan kuantitas yang berlaku.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Vendor | Mencatat vendor yang dipakai tarif & sla vendor saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Layanan | Mencatat layanan yang dipakai tarif & sla vendor saat data ditinjau dan diteruskan. | Teks | Wajib | Jahit jersey |
| Tarif per pcs | Nilai tarif per pcs dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 15000 |
| MOQ | Besaran moq untuk tarif & sla vendor. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Lead time hari | Besaran lead time hari untuk tarif & sla vendor. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Berlaku sampai | Tanggal berlaku sampai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-31 |

### Acuan backoffice PCI

**B2B · INVENTORI › Harga Vendor Cetak** · `/inventory/printing-price`

- **Tombol / aksi** Muat ulang · Coba lagi
- **Field form & filter** Cari layanan atau vendor


<a id="menu-3"></a>

## 03 · Order Maklon

**Subkontrak.** Kirim instruksi proses tertentu kepada vendor untuk satu SPK. [Buka layar](../../web/index.html#/9/3)

**Alur status** Draf → Dikirim → Dikerjakan → Selesai  
**Aturan bisnis yang dirancang** Order maklon mewarisi spesifikasi dan revisi file dari SPK.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor maklon | Kunci rujukan nomor maklon untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SUB-001 |
| SPK induk | Mencatat spk induk yang dipakai order maklon saat data ditinjau dan diteruskan. | Teks | Wajib | SPK-0127 |
| Vendor | Mencatat vendor yang dipakai order maklon saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Proses | Mencatat proses yang dipakai order maklon saat data ditinjau dan diteruskan. | Teks | Wajib | Jahit |
| Jumlah | Besaran jumlah untuk order maklon. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Tenggat | Tanggal terakhir hasil pekerjaan harus tersedia bagi tahap berikutnya. | Tanggal | Wajib | 2026-12-15 |

### Tahap maklon

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Komponen · Proses · Bukti · #Jumlah · #Tarif satuan

**Contoh** Jersey M · Jahit · Foto progres · 24 · 15000

**Keputusan alternatif** Dikerjakan → Tertunda · Tertunda → Dikerjakan. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Rekam bahan titipan.** Setelah status Dikirim tersimpan, buka draf Titip Bahan & Hasil. Mapping Nomor maklon → Maklon, Jumlah → Bahan dikirim. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Titip Bahan & Hasil

**Subkontrak.** Rekonsiliasi bahan milik PCI yang dikirim ke mitra dan hasil kembali. [Buka layar](../../web/index.html#/9/4)

**Alur status** Dikirim → Diterima → Diperiksa  
**Aturan bisnis yang dirancang** Rekonsiliasi memperhitungkan satuan BOM, sisa dan waste.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Maklon | Mencatat maklon yang dipakai titip bahan & hasil saat data ditinjau dan diteruskan. | Teks | Wajib | SUB-001 |
| Lot bahan | Mencatat lot bahan yang dipakai titip bahan & hasil saat data ditinjau dan diteruskan. | Teks | Wajib | KAIN-12 |
| Bahan dikirim | Besaran bahan dikirim untuk titip bahan & hasil. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 26 |
| Hasil diterima | Besaran hasil diterima untuk titip bahan & hasil. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Sisa kembali | Besaran sisa kembali untuk titip bahan & hasil. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Waste | Besaran waste untuk titip bahan & hasil. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |

<a id="menu-5"></a>

## 05 · Evaluasi & Klaim

**Subkontrak.** Nilai mutu, ketepatan waktu dan penyelesaian klaim vendor. [Buka layar](../../web/index.html#/9/5)

**Alur status** Draf → Diajukan → Disepakati  
**Aturan bisnis yang dirancang** Klaim menunjuk hasil inspeksi dan dokumen penerimaan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Vendor | Mencatat vendor yang dipakai evaluasi & klaim saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Maklon | Mencatat maklon yang dipakai evaluasi & klaim saat data ditinjau dan diteruskan. | Teks | Wajib | SUB-001 |
| Hari terlambat | Besaran hari terlambat untuk evaluasi & klaim. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Lolos QC | Persentase lolos qc pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 96 |
| Nilai klaim | Nilai nilai klaim dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 15000 |
| Tindakan | Mencatat tindakan yang dipakai evaluasi & klaim saat data ditinjau dan diteruskan. | Teks | Wajib | Potong tagihan |

**Hasil perhitungan interaktif** Proporsi reject. Nilai diperbarui saat field sumber berubah.

<a id="menu-6"></a>

## 06 · Bukti Kerja & Progres Vendor

**Pengawasan mitra.** Periksa bukti tahap maklon dan kuantitas selesai sebelum barang kembali. [Buka layar](../../web/index.html#/9/6)

**Alur status** Dilaporkan → Ditinjau → Dikonfirmasi  
**Aturan bisnis yang dirancang** Progres parsial tidak menambah stok fisik workshop.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Maklon | Mencatat maklon yang dipakai bukti kerja & progres vendor saat data ditinjau dan diteruskan. | Teks | Wajib | SUB-001 |
| Milestone | Mencatat milestone yang dipakai bukti kerja & progres vendor saat data ditinjau dan diteruskan. | Teks | Wajib | Jahit selesai |
| Target | Besaran target untuk bukti kerja & progres vendor. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Selesai | Besaran selesai untuk bukti kerja & progres vendor. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| Bukti | Mencatat bukti yang dipakai bukti kerja & progres vendor saat data ditinjau dan diteruskan. | Teks | Wajib | jahit-batch-01.jpg |
| Estimasi kembali | Tanggal estimasi kembali dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-15 |

**Hasil perhitungan interaktif** Sisa pekerjaan vendor. Nilai diperbarui saat field sumber berubah.

<a id="menu-7"></a>

## 07 · Dropship ke Pelanggan

**Pengawasan mitra.** Lacak kirim langsung vendor tanpa membuat penerimaan gudang fiktif. [Buka layar](../../web/index.html#/9/7)

**Alur status** Diperintahkan → Dikirim → Diterima  
**Aturan bisnis yang dirancang** Bukti terima menjadi dasar penyelesaian order dropship.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Vendor | Mencatat vendor yang dipakai dropship ke pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0127 |
| Alamat tujuan | Mencatat alamat tujuan yang dipakai dropship ke pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | Alamat pelanggan demo |
| Surat jalan vendor | Mencatat surat jalan vendor yang dipakai dropship ke pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | SJ-V001 |
| Resi | Mencatat resi yang dipakai dropship ke pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | RES-V001 |
| Bukti terima | Mencatat bukti terima yang dipakai dropship ke pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | POD-V001 |
