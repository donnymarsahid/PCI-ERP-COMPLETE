# 11 · Persediaan & Gudang

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/11)

**Kategori** Pengadaan & Logistik  
**Penanggung jawab usulan** Kepala gudang

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Penerimaan, perintah reservasi, pemakaian batch dan perpindahan fisik |
| Hasil kerja | Saldo per SKU, lot, bin dan satuan dasar yang dapat direkonsiliasi |
| Pemeriksaan | Gudang memisahkan stok bebas, reservasi, karantina dan transit. |
| Pengecualian | Roll yang terpotong kembali dengan sisa panjang terukur. Koreksi opname memerlukan alasan. |

**Terhubung ke** [Katalog & Harga](02-katalog-harga.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Pembelian & Pengadaan](10-pembelian-pengadaan.md) · [Pengiriman & Logistik](13-pengiriman-logistik.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md)

## Navigasi

- Master & saldo → [Bahan Baku & SKU](#menu-1)
- Master & saldo → [Gudang & Bin](#menu-2)
- Master & saldo → [Saldo & Reservasi](#menu-3)
- Pergerakan → [Stok Masuk](#menu-4)
- Pergerakan → [Stok Keluar](#menu-5)
- Pergerakan → [Transfer & Mutasi](#menu-6)
- Pergerakan → [Opname & Penyesuaian](#menu-7)
- Kendali material → [Roll & Sisa Potongan](#menu-8)
- Kendali material → [Telusur Lot & Karantina](#menu-9)

<a id="menu-1"></a>

## 01 · Bahan Baku & SKU

**Master & saldo.** Kelola film PET, tinta, powder, kaos polos dan bahan spunbond. [Buka layar](../../web/index.html#/11/1)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** SKU bahan dan SKU produk jadi memiliki saldo sendiri.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU bahan | Mencatat sku bahan yang dipakai bahan baku & sku saat data ditinjau dan diteruskan. | Teks | Wajib | PET-060 |
| Nama bahan | Mencatat nama bahan yang dipakai bahan baku & sku saat data ditinjau dan diteruskan. | Teks | Wajib | Film PET 60 cm |
| Satuan stok | Satuan dasar untuk saldo dan seluruh mutasi gudang. | Teks | Wajib | meter |
| Kategori | Mencatat kategori yang dipakai bahan baku & sku saat data ditinjau dan diteruskan. | Teks | Wajib | Media cetak |
| Stok minimum | Besaran stok minimum untuk bahan baku & sku. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Metode lot | Menentukan metode lot yang berlaku pada bahan baku & sku. Pilih satu nilai dari daftar. | Pilihan | Wajib | Per roll / Per batch |

### Acuan backoffice PCI

**B2B · INVENTORI › Bahan Baku** · `/inventory/materials`

- **Tombol / aksi** Muat ulang · Tambah · Simpan
- **Field form & filter** Nama bahan · Satuan · Ambang min.

**TCA · MASTER DATA › Inventories › Master Data Stock** · `/master-data-stock`

- **Tombol / aksi** Tambah · Edit · Hapus · Batal · Simpan · Reset · Refresh
- **Field form & filter** ex: Vinyl A3 Glossy
- **Kolom tabel** Tanggal · Kode · Nama · Unit · Deskripsi · Harga · Dibuat · Aksi
- **Permission aksi (role access)** `viewOnly`


<a id="menu-2"></a>

## 02 · Gudang & Bin

**Master & saldo.** Definisikan gudang, rak, lokasi karantina dan staging. [Buka layar](../../web/index.html#/11/2)

**Alur status** Draf → Aktif → Ditutup  
**Aturan bisnis yang dirancang** Bin unik dalam satu gudang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Gudang | Mencatat gudang yang dipakai gudang & bin saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Kode bin | Kunci rujukan kode bin untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BG-A01 |
| Zona | Menentukan zona yang berlaku pada gudang & bin. Pilih satu nilai dari daftar. | Pilihan | Wajib | Bahan baku / Karantina / Packing |
| Penanggung jawab | Mencatat penanggung jawab yang dipakai gudang & bin saat data ditinjau dan diteruskan. | Teks | Wajib | Kepala gudang |
| Kapasitas unit | Besaran kapasitas unit untuk gudang & bin. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 500 |

<a id="menu-3"></a>

## 03 · Saldo & Reservasi

**Master & saldo.** Pantau stok fisik, reservasi SPK, karantina dan stok bebas. [Buka layar](../../web/index.html#/11/3)

**Alur status** Tersedia → Direservasi → Dikeluarkan  
**Aturan bisnis yang dirancang** Stok bebas dihitung dari fisik dikurangi reservasi dan karantina.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | PET-060 |
| Lokasi | Mencatat lokasi yang dipakai saldo & reservasi saat data ditinjau dan diteruskan. | Teks | Wajib | BG-A01 |
| Fisik | Besaran fisik untuk saldo & reservasi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 150 |
| Direservasi | Besaran direservasi untuk saldo & reservasi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Karantina | Besaran karantina untuk saldo & reservasi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 5 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |

**Hasil perhitungan interaktif** Stok bebas. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Keluarkan bahan reservasi.** Setelah status Direservasi tersimpan, buka draf Stok Keluar. Mapping SKU → SKU, SPK → SPK, Direservasi → Jumlah keluar. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**B2B · INVENTORI › Dashboard Stok** · `/inventory/dashboard`

- **Tombol / aksi** Muat ulang
- **Field form & filter** Dari · Sampai · Bahan · Periode
- **Kolom tabel** Bahan · Masuk · Keluar · Sisa stok · Ambang · Satuan


<a id="menu-4"></a>

## 04 · Stok Masuk

**Pergerakan.** Tambahkan bahan dari pembelian, hasil produksi atau retur. [Buka layar](../../web/index.html#/11/4)

**Alur status** Draf → Diperiksa → Dibukukan  
**Aturan bisnis yang dirancang** Mutasi menunjuk dokumen asal dan satuan stok.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Dokumen | Kunci rujukan dokumen untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | IN-001 |
| Asal | Mencatat asal yang dipakai stok masuk saat data ditinjau dan diteruskan. | Teks | Wajib | GR-010 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | PET-060 |
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Bin | Mencatat bin yang dipakai stok masuk saat data ditinjau dan diteruskan. | Teks | Wajib | BG-A01 |
| Jumlah masuk | Besaran jumlah masuk untuk stok masuk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 100 |

### Acuan backoffice PCI

**B2B · INVENTORI › Stock In** · `/inventory/stock-in`

- **Tombol / aksi** Muat ulang
- **Field form & filter** Status · Bulan (tanggal input) · Cari
- **Kolom tabel** Bahan · Qty · Total · Status · Diterima · Remark · Foto gudang

**TCA · MASTER DATA › Inventories › Stock In** · `/stock-in`

- **Tombol / aksi** Muat ulang · Catat Stock In · Konfirmasi item · Ubah · Hapus {name} · Konfirmasi Diterima · Hapus · Batal · Simpan · Tambah bahan · ✓ Dipakai (batal) / Pakai data ini · Simpan Perubahan · Hapus file · Hapus foto · Ambil Foto · Pilih dari galeri · Hapus foto {i} · Tambah Foto / Ambil Foto · Lihat {label} · Tutup preview · Ganti bahan · Tambah bahan baru “ ”
- **Modal / dialog** Catat Stock In — Pencatat: {userName} (otomatis dari akun login) · {stockIn_code}{[disembunyikan]}
- **Field form & filter** Cari bahan, supplier, no. nota… · Pilih semua draft ( ) · Nama bahan baru · Satuan · Qty · Harga per satuan (Rp) · Supplier · Tanggal · No. nota · Foto / PDF kwitansi pembelian · Barang sudah sampai di gudang (langsung Diterima) · Foto barang di gudang · Catatan · Bahan baku · Remark (opsional) · Cari bahan baku…
- **Permission aksi (role access)** `stockInReceivedUpdate` · `stockInReceivedDelete`


<a id="menu-5"></a>

## 05 · Stok Keluar

**Pergerakan.** Keluarkan bahan ke SPK atau untuk kebutuhan internal. [Buka layar](../../web/index.html#/11/5)

**Alur status** Draf → Dikonfirmasi → Dibukukan  
**Aturan bisnis yang dirancang** Jumlah keluar dibatasi stok tersedia termasuk reservasi SPK terkait.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Dokumen | Kunci rujukan dokumen untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | OUT-001 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | PET-060 |
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Jumlah keluar | Besaran jumlah keluar untuk stok keluar. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 52 |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | Bima |

### Acuan backoffice PCI

**B2B · INVENTORI › Stock Out** · `/inventory/stock-out`

- **Tombol / aksi** Muat ulang
- **Field form & filter** Bulan (tanggal input) · Cari
- **Kolom tabel** Kode · Bahan · Qty · Nilai · Tanggal · Diinput · Operator · Catatan · Foto

**TCA · MASTER DATA › Inventories › Stock Out** · `/stock-out`

- **Tombol / aksi** Muat ulang · Catat Pemakaian Bahan · Batal · Simpan · Hapus file · Hapus foto · Ambil Foto · Pilih dari galeri · Hapus foto {i} · Tambah Foto / Ambil Foto · Lihat {label} · Tutup preview · Ganti bahan · Tambah bahan baru “ ”
- **Modal / dialog** Catat Pemakaian Bahan — Operator: {userName} (otomatis dari akun login)
- **Field form & filter** Cari bahan / catatan… · Jumlah keluar{unit} · Tanggal · Foto proses · Catatan


<a id="menu-6"></a>

## 06 · Transfer & Mutasi

**Pergerakan.** Lacak perpindahan antargudang, termasuk barang dalam perjalanan. [Buka layar](../../web/index.html#/11/6)

**Alur status** Draf → Dikirim → Diterima  
**Aturan bisnis yang dirancang** Selisih transfer tetap terbuka sampai direkonsiliasi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Transfer | Mencatat transfer yang dipakai transfer & mutasi saat data ditinjau dan diteruskan. | Teks | Wajib | TRF-001 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | SPB-HLS |
| Dari | Mencatat dari yang dipakai transfer & mutasi saat data ditinjau dan diteruskan. | Teks | Wajib | Gudang pusat |
| Ke | Mencatat ke yang dipakai transfer & mutasi saat data ditinjau dan diteruskan. | Teks | Wajib | Gudang toko |
| Dikirim | Besaran dikirim untuk transfer & mutasi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| Diterima | Besaran diterima untuk transfer & mutasi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 18 |

**Keputusan alternatif** Dikirim → Selisih · Selisih → Diterima. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-7"></a>

## 07 · Opname & Penyesuaian

**Pergerakan.** Bandingkan hitung fisik dengan saldo sistem per lokasi dan lot. [Buka layar](../../web/index.html#/11/7)

**Alur status** Draf → Dihitung → Disetujui → Diposting  
**Aturan bisnis yang dirancang** Penyesuaian memerlukan alasan dan persetujuan petugas kedua.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Opname | Mencatat opname yang dipakai opname & penyesuaian saat data ditinjau dan diteruskan. | Teks | Wajib | OPN-001 |
| Bin | Mencatat bin yang dipakai opname & penyesuaian saat data ditinjau dan diteruskan. | Teks | Wajib | BG-A01 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | PET-060 |
| Saldo buku | Besaran saldo buku untuk opname & penyesuaian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 150 |
| Hitung fisik | Besaran hitung fisik untuk opname & penyesuaian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 148 |
| Alasan selisih | Mencatat alasan selisih yang dipakai opname & penyesuaian saat data ditinjau dan diteruskan. | Teks | Wajib | Sisa uji cetak |

### Hitung per bin

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** SKU · Lot · Bin · #Saldo buku · #Hitung fisik

**Contoh** PET-060 · PET-012 · BG-A01 · 150 · 148

<a id="menu-8"></a>

## 08 · Roll & Sisa Potongan

**Kendali material.** Lacak panjang tersisa per roll PET atau kain setelah pekerjaan selesai. [Buka layar](../../web/index.html#/11/8)

**Alur status** Dibuka → Terpakai → Dihitung  
**Aturan bisnis yang dirancang** Sisa yang masih layak pakai kembali ke bin dengan identitas roll yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| ID roll | Kunci rujukan id roll untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | ROLL-012 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | PET-060 |
| Lebar cm | Besaran lebar cm untuk roll & sisa potongan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 60 |
| Panjang awal meter | Besaran panjang awal meter untuk roll & sisa potongan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 100 |
| Terpakai meter | Besaran terpakai meter untuk roll & sisa potongan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 52 |
| Rusak meter | Besaran rusak meter untuk roll & sisa potongan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Bin | Mencatat bin yang dipakai roll & sisa potongan saat data ditinjau dan diteruskan. | Teks | Wajib | BG-A01 |

**Hasil perhitungan interaktif** Sisa roll layak pakai. Nilai diperbarui saat field sumber berubah.

<a id="menu-9"></a>

## 09 · Telusur Lot & Karantina

**Kendali material.** Telusuri lot masuk hingga batch SPK dan kiriman pelanggan terdampak. [Buka layar](../../web/index.html#/11/9)

**Alur status** Dilacak → Ditahan → Diputuskan  
**Aturan bisnis yang dirancang** Lot tertahan dikeluarkan dari saldo yang boleh dialokasikan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Lot | Identitas batch bahan untuk menelusuri asal, pemakaian dan kemungkinan karantina. | Teks | Wajib | PET-012 |
| Penerimaan | Mencatat penerimaan yang dipakai telusur lot & karantina saat data ditinjau dan diteruskan. | Teks | Wajib | GR-010 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Kiriman | Mencatat kiriman yang dipakai telusur lot & karantina saat data ditinjau dan diteruskan. | Teks | Wajib | SJ-128 |
| Alasan tahan | Mencatat alasan tahan yang dipakai telusur lot & karantina saat data ditinjau dan diteruskan. | Teks | Wajib | Uji daya rekat |
| Jumlah ditahan | Besaran jumlah ditahan untuk telusur lot & karantina. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 10 |
