# 10 · Pembelian & Pengadaan

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/10)

**Kategori** Pengadaan & Logistik  
**Penanggung jawab usulan** Purchasing

| Aspek operasional | Rancangan |
|---|---|
| Masukan | PR dari MRP atau unit, alternatif pemasok dan anggaran |
| Hasil kerja | PO pemasok, penerimaan parsial dan referensi tagihan |
| Pemeriksaan | Purchasing dan gudang mencocokkan jumlah, toleransi dan hasil inspeksi. |
| Pengecualian | Sisa PO tetap terbuka. Selisih tagihan ditahan sampai ada penerimaan atau koreksi. |

**Terhubung ke** [Perencanaan & Kapasitas](08-perencanaan-kapasitas.md) · [Vendor & Subkontrak](09-vendor-subkontrak.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md)

## Navigasi

- Pengajuan → [Permintaan Pembelian](#menu-1)
- Pengajuan → [RFQ & Perbandingan](#menu-2)
- Pemesanan & penerimaan → [PO Pemasok](#menu-3)
- Pemesanan & penerimaan → [Penerimaan Barang](#menu-4)
- Pemesanan & penerimaan → [Pencocokan Tagihan](#menu-5)
- Pemesanan & penerimaan → [Retur Pemasok](#menu-6)
- Pengendalian belanja → [Anggaran & Otorisasi PO](#menu-7)
- Pengendalian belanja → [Backorder Pemasok](#menu-8)

<a id="menu-1"></a>

## 01 · Permintaan Pembelian

**Pengajuan.** Ajukan kebutuhan bahan, jasa dan sparepart ke purchasing. [Buka layar](../../web/index.html#/10/1)

**Alur status** Draf → Diajukan → Disetujui  
**Aturan bisnis yang dirancang** PR memiliki pusat biaya dan referensi kebutuhan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor PR | Kunci rujukan nomor pr untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PR-010 |
| Pemohon | Mencatat pemohon yang dipakai permintaan pembelian saat data ditinjau dan diteruskan. | Teks | Wajib | Planner |
| Bahan | Mencatat bahan yang dipakai permintaan pembelian saat data ditinjau dan diteruskan. | Teks | Wajib | Film PET 60 cm |
| Jumlah | Besaran jumlah untuk permintaan pembelian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 5 |
| Satuan | Dasar menghitung kuantitas pada dokumen dan konversinya ke stok. | Teks | Wajib | roll |
| Dibutuhkan | Tanggal dibutuhkan dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-13 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Kebutuhan MRP |

**Keputusan alternatif** Diajukan → Ditolak / Revisi · Revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-2"></a>

## 02 · RFQ & Perbandingan

**Pengajuan.** Bandingkan penawaran vendor dengan spesifikasi yang sama. [Buka layar](../../web/index.html#/10/2)

**Alur status** Diminta → Diterima → Dipilih  
**Aturan bisnis yang dirancang** Evaluasi total biaya dan tanggal siap kirim per alternatif.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| RFQ | Mencatat rfq yang dipakai rfq & perbandingan saat data ditinjau dan diteruskan. | Teks | Wajib | RFQ-010 |
| PR | Mencatat pr yang dipakai rfq & perbandingan saat data ditinjau dan diteruskan. | Teks | Wajib | PR-010 |
| Vendor | Mencatat vendor yang dipakai rfq & perbandingan saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Harga satuan | Nilai harga satuan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 850000 |
| Ongkir | Nilai ongkir dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 50000 |
| Lead time hari | Besaran lead time hari untuk rfq & perbandingan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |

<a id="menu-3"></a>

## 03 · PO Pemasok

**Pemesanan & penerimaan.** Terbitkan komitmen pembelian ke pemasok terpilih. [Buka layar](../../web/index.html#/10/3)

**Alur status** Draf → Disetujui → Dikirim → Ditutup  
**Aturan bisnis yang dirancang** PO mengacu pada permintaan dan harga disetujui.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| PO pemasok | Kunci rujukan po pemasok untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PO-V010 |
| PR | Mencatat pr yang dipakai po pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | PR-010 |
| Vendor | Mencatat vendor yang dipakai po pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | VND-01 |
| Jumlah | Besaran jumlah untuk po pemasok. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 5 |
| Harga satuan | Nilai harga satuan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 850000 |
| Termin | Mencatat termin yang dipakai po pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | 14 hari |

### Baris PO

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** SKU bahan · Satuan · #Jumlah · #Harga satuan · Gudang tujuan

**Contoh** PET-060 · roll · 5 · 850000 · Bungur

**Keputusan alternatif** Disetujui → Dibatalkan. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Siapkan penerimaan PO.** Setelah status Dikirim tersimpan, buka draf Penerimaan Barang. Mapping PO pemasok → PO. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Penerimaan Barang

**Pemesanan & penerimaan.** Catat penerimaan parsial per PO, lot dan gudang. [Buka layar](../../web/index.html#/10/4)

**Alur status** Diterima → Diperiksa → Dibukukan  
**Aturan bisnis yang dirancang** Hanya jumlah diterima dan lolos QC menambah stok tersedia.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor terima | Kunci rujukan nomor terima untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | GR-010 |
| PO | Mencatat po yang dipakai penerimaan barang saat data ditinjau dan diteruskan. | Teks | Wajib | PO-V010 |
| Gudang | Mencatat gudang yang dipakai penerimaan barang saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Jumlah diterima | Besaran jumlah diterima untuk penerimaan barang. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Ditolak | Besaran ditolak untuk penerimaan barang. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 0 |
| Tanggal terima | Tanggal tanggal terima dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |

### Lot penerimaan

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Lot · Bin · Satuan · #Diterima · #Ditolak

**Contoh** PET-012 · BG-A01 · roll · 3 · 0

### Penerusan dokumen

- **Catat stok lolos penerimaan.** Setelah status Diperiksa tersimpan, buka draf Stok Masuk. Mapping Nomor terima → Asal, Lot → Lot. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-5"></a>

## 05 · Pencocokan Tagihan

**Pemesanan & penerimaan.** Cocokkan PO, penerimaan dan invoice pemasok sebelum utang diakui. [Buka layar](../../web/index.html#/10/5)

**Alur status** Menunggu → Dicocokkan → Disetujui  
**Aturan bisnis yang dirancang** Selisih kuantitas dan nilai memerlukan disposisi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Invoice vendor | Kunci rujukan invoice vendor untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | VIN-010 |
| PO | Mencatat po yang dipakai pencocokan tagihan saat data ditinjau dan diteruskan. | Teks | Wajib | PO-V010 |
| Penerimaan | Mencatat penerimaan yang dipakai pencocokan tagihan saat data ditinjau dan diteruskan. | Teks | Wajib | GR-010 |
| Nilai tagih | Nilai nilai tagih dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 2550000 |
| Selisih | Nilai selisih dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |
| Alasan selisih | Mencatat alasan selisih yang dipakai pencocokan tagihan saat data ditinjau dan diteruskan. | Teks | Wajib | Sesuai |

<a id="menu-6"></a>

## 06 · Retur Pemasok

**Pemesanan & penerimaan.** Kembalikan bahan cacat dan lacak nota kredit vendor. [Buka layar](../../web/index.html#/10/6)

**Alur status** Draf → Dikirim → Diselesaikan  
**Aturan bisnis yang dirancang** Jumlah retur dibatasi saldo lot dan penerimaan asal.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Retur | Mencatat retur yang dipakai retur pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | RTV-010 |
| Penerimaan | Mencatat penerimaan yang dipakai retur pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | GR-010 |
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Jumlah retur | Besaran jumlah retur untuk retur pemasok. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Film rusak |
| Nota kredit | Mencatat nota kredit yang dipakai retur pemasok saat data ditinjau dan diteruskan. | Teks | Opsional | Boleh kosong |

**Keputusan alternatif** Dikirim → Disengketakan · Disengketakan → Diselesaikan. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-7"></a>

## 07 · Anggaran & Otorisasi PO

**Pengendalian belanja.** Bandingkan permintaan dengan anggaran pusat biaya dan jenjang persetujuan. [Buka layar](../../web/index.html#/10/7)

**Alur status** Diajukan → Ditinjau → Diputuskan  
**Aturan bisnis yang dirancang** Selisih terhadap anggaran menentukan eskalasi sebelum PO dikirim.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| PR | Mencatat pr yang dipakai anggaran & otorisasi po saat data ditinjau dan diteruskan. | Teks | Wajib | PR-010 |
| Pusat biaya | Mencatat pusat biaya yang dipakai anggaran & otorisasi po saat data ditinjau dan diteruskan. | Teks | Wajib | Workshop |
| Anggaran tersedia | Nilai anggaran tersedia dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 5000000 |
| Komitmen baru | Nilai komitmen baru dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 4250000 |
| Penyetuju | Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan. | Teks | Wajib | Owner |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Pengadaan media |

**Hasil perhitungan interaktif** Sisa anggaran. Nilai diperbarui saat field sumber berubah.

<a id="menu-8"></a>

## 08 · Backorder Pemasok

**Pengendalian belanja.** Pantau sisa PO setelah penerimaan sebagian dan penggantian jadwal. [Buka layar](../../web/index.html#/10/8)

**Alur status** Terbuka → Dikonfirmasi → Ditutup  
**Aturan bisnis yang dirancang** Sisa terbuka memperhitungkan jumlah diterima dan dibatalkan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| PO | Mencatat po yang dipakai backorder pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | PO-V010 |
| Bahan | Mencatat bahan yang dipakai backorder pemasok saat data ditinjau dan diteruskan. | Teks | Wajib | Film PET |
| Dipesan | Besaran dipesan untuk backorder pemasok. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 5 |
| Diterima | Besaran diterima untuk backorder pemasok. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Dibatalkan | Besaran dibatalkan untuk backorder pemasok. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 0 |
| Janji sisa | Tanggal janji sisa dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-17 |

**Hasil perhitungan interaktif** Sisa PO terbuka. Nilai diperbarui saat field sumber berubah.
