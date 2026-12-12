# 14 · HPP & Profitabilitas

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/14)

**Kategori** Keuangan & Profitabilitas  
**Penanggung jawab usulan** Analis biaya

| Aspek operasional | Rancangan |
|---|---|
| Masukan | BOM, pemakaian riil, jam kerja, maklon, waste, retur dan settlement |
| Hasil kerja | HPP per unit baik, varians dan kontribusi per order, brand atau kanal |
| Pemeriksaan | Analis biaya merekonsiliasi biaya terpakai dengan hasil baik dan beban vendor. |
| Pengecualian | Reprint dibebankan ke order asal. Potongan marketplace dipisahkan dari biaya produksi. |

**Terhubung ke** [Katalog & Harga](02-katalog-harga.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Vendor & Subkontrak](09-vendor-subkontrak.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [Akuntansi & Pajak](15-akuntansi-pajak.md)

## Navigasi

- Komponen biaya → [Standar Biaya](#menu-1)
- Komponen biaya → [Estimasi HPP](#menu-2)
- Komponen biaya → [HPP Aktual per SPK](#menu-3)
- Analisis → [Alokasi Overhead](#menu-4)
- Analisis → [Margin & Profitabilitas](#menu-5)
- Analisis → [Varians & Rework](#menu-6)
- Analisis keputusan → [Internal atau Maklon](#menu-7)
- Analisis keputusan → [Margin Settlement Kanal](#menu-8)

<a id="menu-1"></a>

## 01 · Standar Biaya

**Komponen biaya.** Tetapkan tarif bahan, mesin, tenaga kerja dan overhead per satuan. [Buka layar](../../web/index.html#/14/1)

**Alur status** Draf → Disetujui → Aktif  
**Aturan bisnis yang dirancang** Versi tarif mengikuti periode dan satuan biaya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kode biaya | Kunci rujukan kode biaya untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | CST-DTF |
| Komponen | Menentukan komponen yang berlaku pada standar biaya. Pilih satu nilai dari daftar. | Pilihan | Wajib | Film PET / Tinta / Tenaga kerja / Mesin / Overhead |
| Satuan | Dasar menghitung kuantitas pada dokumen dan konversinya ke stok. | Teks | Wajib | meter |
| Tarif standar | Nilai tarif standar dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 8000 |
| Berlaku mulai | Tanggal berlaku mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |

<a id="menu-2"></a>

## 02 · Estimasi HPP

**Komponen biaya.** Susun estimasi sebelum quotation dengan BOM dan rute terpilih. [Buka layar](../../web/index.html#/14/2)

**Alur status** Draf → Dihitung → Disetujui  
**Aturan bisnis yang dirancang** Jumlah komponen menghasilkan HPP standar per satuan keluaran.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Bahan | Nilai bahan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 12000 |
| Tenaga kerja | Nilai tenaga kerja dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 3000 |
| Mesin | Nilai mesin dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 3500 |
| Overhead | Nilai overhead dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1500 |
| Vendor | Nilai vendor dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |

**Hasil perhitungan interaktif** HPP per unit. Nilai diperbarui saat field sumber berubah.

<a id="menu-3"></a>

## 03 · HPP Aktual per SPK

**Komponen biaya.** Gabungkan pemakaian riil, upah, maklon dan waste per pekerjaan. [Buka layar](../../web/index.html#/14/3)

**Alur status** Terbuka → Dihitung → Ditutup  
**Aturan bisnis yang dirancang** HPP per unit memakai output baik dan menghindari pembebanan waste ganda.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Bahan riil | Nilai bahan riil dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 600000 |
| Tenaga kerja | Nilai tenaga kerja dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 150000 |
| Mesin dan overhead | Nilai mesin dan overhead dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 250000 |
| Maklon | Nilai maklon dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |
| Output baik | Besaran output baik untuk hpp aktual per spk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |

### Rincian biaya

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Komponen · Referensi · Satuan · #Pemakaian · #Biaya satuan

**Contoh** Film PET · OUT-001 · meter · 50 · 12000

**Keputusan alternatif** Dihitung → Perlu koreksi · Perlu koreksi → Terbuka. Setiap keputusan mencatat alasan ke riwayat.

**Hasil perhitungan interaktif** HPP per unit baik. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Tinjau kontribusi order.** Setelah status Dihitung tersimpan, buka draf Margin & Profitabilitas. Nilai turunan dihitung dari rincian sumber. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Alokasi Overhead

**Analisis.** Bagikan overhead bersama per mesin, jam kerja atau kuantitas. [Buka layar](../../web/index.html#/14/4)

**Alur status** Draf → Dialokasikan → Dikunci  
**Aturan bisnis yang dirancang** Total alokasi lintas SPK direkonsiliasi dengan pool periode.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pusat biaya | Mencatat pusat biaya yang dipakai alokasi overhead saat data ditinjau dan diteruskan. | Teks | Wajib | Workshop |
| Periode | Mencatat periode yang dipakai alokasi overhead saat data ditinjau dan diteruskan. | Teks | Wajib | Desember 2026 |
| Pool biaya | Nilai pool biaya dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 12000000 |
| Dasar | Menentukan dasar yang berlaku pada alokasi overhead. Pilih satu nilai dari daftar. | Pilihan | Wajib | Jam mesin / Jam kerja / Output |
| Total dasar | Besaran total dasar untuk alokasi overhead. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 240 |
| Dasar SPK | Besaran dasar spk untuk alokasi overhead. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 4 |

<a id="menu-5"></a>

## 05 · Margin & Profitabilitas

**Analisis.** Ukur margin kotor dan kontribusi setelah biaya kanal per order. [Buka layar](../../web/index.html#/14/5)

**Alur status** Draf → Dihitung → Ditinjau  
**Aturan bisnis yang dirancang** Margin memakai penjualan sebagai penyebut. Markup memakai HPP.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Penjualan bersih | Nilai penjualan bersih dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1250000 |
| HPP | Nilai hpp dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1000000 |
| Biaya kanal | Nilai biaya kanal dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |
| Subsidi kirim | Nilai subsidi kirim dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 15000 |
| Segmen | Kelompok pelanggan untuk penerapan harga atau kebijakan layanan. | Teks | Wajib | B2B |

**Hasil perhitungan interaktif** Kontribusi pesanan. Nilai diperbarui saat field sumber berubah.

### Acuan backoffice PCI

**B2B · FINANCE ACCOUNTING › Performance › Order Items** · `/finance/order-items-performance`

- **Tombol / aksi** Refresh · Prev · Next
- **Field form & filter** Kategori · Lead source · Cari kode / invoice / deskripsi...
- **Kolom tabel** Kategori · Qty · Revenue · Avg · Paid · Unpaid · %Paid · Order Code · Invoice · Tanggal · Deskripsi · Sub Total · Status


<a id="menu-6"></a>

## 06 · Varians & Rework

**Analisis.** Uraikan selisih biaya standar dan aktual karena waste atau cetak ulang. [Buka layar](../../web/index.html#/14/6)

**Alur status** Terbuka → Dianalisis → Ditutup  
**Aturan bisnis yang dirancang** Klasifikasikan penyebab sebelum menyetujui penutupan biaya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| HPP standar | Nilai hpp standar dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1000000 |
| HPP aktual | Nilai hpp aktual dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1040000 |
| Biaya rework | Nilai biaya rework dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 40000 |
| Penyebab | Mencatat penyebab yang dipakai varians & rework saat data ditinjau dan diteruskan. | Teks | Wajib | Kalibrasi ulang |
| PIC review | Mencatat pic review yang dipakai varians & rework saat data ditinjau dan diteruskan. | Teks | Wajib | Planner |

<a id="menu-7"></a>

## 07 · Internal atau Maklon

**Analisis keputusan.** Bandingkan biaya relevan, kapasitas dan tenggat dua alternatif pemenuhan. [Buka layar](../../web/index.html#/14/7)

**Alur status** Draf → Dibandingkan → Dipilih  
**Aturan bisnis yang dirancang** Biaya lebih rendah tetap dinilai terhadap kapasitas dan komitmen kirim.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | JRS-SUB |
| Jumlah order | Besaran jumlah order untuk internal atau maklon. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Internal per unit | Nilai internal per unit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 45000 |
| Maklon per unit | Nilai maklon per unit dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 48000 |
| Logistik maklon | Nilai logistik maklon dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 50000 |
| Kapasitas internal unit | Besaran kapasitas internal unit untuk internal atau maklon. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 18 |

**Hasil perhitungan interaktif** Biaya internal / biaya maklon. Nilai diperbarui saat field sumber berubah.

<a id="menu-8"></a>

## 08 · Margin Settlement Kanal

**Analisis keputusan.** Rekonsiliasi kontribusi riil setelah komisi, voucher dan ongkir marketplace. [Buka layar](../../web/index.html#/14/8)

**Alur status** Diimpor → Dihitung → Ditinjau  
**Aturan bisnis yang dirancang** Subsidi platform dan subsidi penjual dicatat terpisah pada settlement.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order eksternal | Kunci rujukan order eksternal untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | EXT-001 |
| Penjualan | Nilai penjualan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 190000 |
| HPP | Nilai hpp dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 120000 |
| Komisi | Nilai komisi dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 9500 |
| Voucher penjual | Nilai voucher penjual dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 5000 |
| Subsidi ongkir | Nilai subsidi ongkir dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 3000 |

**Hasil perhitungan interaktif** Kontribusi setelah biaya kanal. Nilai diperbarui saat field sumber berubah.
