# 13 · Pengiriman & Logistik

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/13)

**Kategori** Pengadaan & Logistik  
**Penanggung jawab usulan** Admin logistik

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Alokasi order, barang lolos QC, alamat, kurir dan tenggat per lokasi |
| Hasil kerja | Packing list, surat jalan, resi, bukti terima per koli |
| Pemeriksaan | Logistik memeriksa kuantitas siap kirim dan identitas penerima. |
| Pengecualian | Order parsial, multi-alamat, pickup dan gagal kirim mempunyai bukti serah terima terpisah. |

**Terhubung ke** [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [Mutu & Cetak Ulang](12-mutu-cetak-ulang.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md)

## Navigasi

- Persiapan → [Picking & Packing](#menu-1)
- Persiapan → [Kurir & Tarif](#menu-2)
- Pengiriman → [Manifest & Resi](#menu-3)
- Pengiriman → [Bukti Terima](#menu-4)
- Pengiriman → [Gagal Kirim & Retur](#menu-5)
- Layanan pelanggan → [Pengambilan di Toko](#menu-6)
- Layanan pelanggan → [Pengiriman Multi-Alamat](#menu-7)

<a id="menu-1"></a>

## 01 · Picking & Packing

**Persiapan.** Ambil item lolos QC, periksa jumlah dan buat daftar kemasan. [Buka layar](../../web/index.html#/13/1)

**Alur status** Menunggu → Dipicking → Dikemas  
**Aturan bisnis yang dirancang** Jumlah dikemas dibatasi kuantitas yang dilepas QC.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Packing | Mencatat packing yang dipakai picking & packing saat data ditinjau dan diteruskan. | Teks | Wajib | PK-128 |
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Batch | Kunci rujukan batch untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-128 |
| Jumlah item | Besaran jumlah item untuk picking & packing. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 48 |
| Koli | Besaran koli untuk picking & packing. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Berat kg | Besaran berat kg untuk picking & packing. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 6 |
| Jenis kemasan | Mencatat jenis kemasan yang dipakai picking & packing saat data ditinjau dan diteruskan. | Teks | Wajib | Karton |

### Isi per koli

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Koli · SKU varian · Tujuan · #Jumlah · #Berat kg

**Contoh** K-01 · KCS-HTM-M-A4 · Jakarta · 12 · 3

**Hasil perhitungan interaktif** Berat rata-rata per koli. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Buat manifest.** Setelah status Dikemas tersimpan, buka draf Manifest & Resi. Mapping Packing → Packing, Koli → Jumlah koli. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-2"></a>

## 02 · Kurir & Tarif

**Persiapan.** Bandingkan layanan, estimasi dan berat yang ditagihkan. [Buka layar](../../web/index.html#/13/2)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Gunakan satuan berat dan tujuan yang sama untuk perbandingan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kurir | Mencatat kurir yang dipakai kurir & tarif saat data ditinjau dan diteruskan. | Teks | Wajib | Ekspedisi contoh |
| Layanan | Menentukan layanan yang berlaku pada kurir & tarif. Pilih satu nilai dari daftar. | Pilihan | Wajib | Reguler / Instan / Kargo |
| Zona | Mencatat zona yang dipakai kurir & tarif saat data ditinjau dan diteruskan. | Teks | Wajib | Jabodetabek |
| Berat tagih kg | Besaran berat tagih kg untuk kurir & tarif. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 6 |
| Ongkir | Nilai ongkir dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 45000 |
| Estimasi hari | Besaran estimasi hari untuk kurir & tarif. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |

<a id="menu-3"></a>

## 03 · Manifest & Resi

**Pengiriman.** Buat pengiriman sebagian atau penuh dan nomor pelacakan. [Buka layar](../../web/index.html#/13/3)

**Alur status** Disiapkan → Diserahkan → Dalam perjalanan  
**Aturan bisnis yang dirancang** Satu manifest menyimpan daftar koli dan rincian item terkirim.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Surat jalan | Mencatat surat jalan yang dipakai manifest & resi saat data ditinjau dan diteruskan. | Teks | Wajib | SJ-128 |
| Packing | Mencatat packing yang dipakai manifest & resi saat data ditinjau dan diteruskan. | Teks | Wajib | PK-128 |
| Kurir | Mencatat kurir yang dipakai manifest & resi saat data ditinjau dan diteruskan. | Teks | Wajib | Ekspedisi contoh |
| Resi | Mencatat resi yang dipakai manifest & resi saat data ditinjau dan diteruskan. | Teks | Wajib | DEMO-128 |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | PT Maju Contoh |
| Alamat tujuan | Mencatat alamat tujuan yang dipakai manifest & resi saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta Pusat |
| Jumlah koli | Besaran jumlah koli untuk manifest & resi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |

**Keputusan alternatif** Dalam perjalanan → Gagal kirim · Gagal kirim → Disiapkan. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Rekam bukti terima.** Setelah status Dalam perjalanan tersimpan, buka draf Bukti Terima. Mapping Surat jalan → Surat jalan, Jumlah koli → Koli diterima. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Bukti Terima

**Pengiriman.** Rekam waktu, penerima dan bukti serah terima. [Buka layar](../../web/index.html#/13/4)

**Alur status** Menunggu → Diterima → Dikonfirmasi  
**Aturan bisnis yang dirancang** Selisih atau kerusakan membuka penanganan pengiriman.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Surat jalan | Mencatat surat jalan yang dipakai bukti terima saat data ditinjau dan diteruskan. | Teks | Wajib | SJ-128 |
| Tanggal terima | Tanggal tanggal terima dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-16 |
| Nama penerima | Mencatat nama penerima yang dipakai bukti terima saat data ditinjau dan diteruskan. | Teks | Wajib | Rika |
| Bukti | Mencatat bukti yang dipakai bukti terima saat data ditinjau dan diteruskan. | Teks | Wajib | POD-128.jpg |
| Kondisi | Menentukan kondisi yang berlaku pada bukti terima. Pilih satu nilai dari daftar. | Pilihan | Wajib | Utuh / Rusak |
| Koli diterima | Besaran koli diterima untuk bukti terima. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |

<a id="menu-5"></a>

## 05 · Gagal Kirim & Retur

**Pengiriman.** Lacak gagal kirim, pengiriman ulang dan barang kembali. [Buka layar](../../web/index.html#/13/5)

**Alur status** Terbuka → Ditindaklanjuti → Selesai  
**Aturan bisnis yang dirancang** Stok kembali setelah barang retur diterima gudang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Resi | Mencatat resi yang dipakai gagal kirim & retur saat data ditinjau dan diteruskan. | Teks | Wajib | DEMO-128 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Alamat perlu konfirmasi |
| Disposisi | Menentukan disposisi yang berlaku pada gagal kirim & retur. Pilih satu nilai dari daftar. | Pilihan | Wajib | Kirim ulang / Retur gudang |
| PIC tindak lanjut | Mencatat pic tindak lanjut yang dipakai gagal kirim & retur saat data ditinjau dan diteruskan. | Teks | Wajib | Admin logistik |
| Biaya ulang | Nilai biaya ulang dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 15000 |

<a id="menu-6"></a>

## 06 · Pengambilan di Toko

**Layanan pelanggan.** Siapkan pesanan untuk pickup dan verifikasi penerima saat serah terima. [Buka layar](../../web/index.html#/13/6)

**Alur status** Siap diambil → Diverifikasi → Diserahkan  
**Aturan bisnis yang dirancang** Pickup dicatat per koli dan kuantitas yang diserahkan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0126 |
| Lokasi ambil | Mencatat lokasi ambil yang dipakai pengambilan di toko saat data ditinjau dan diteruskan. | Teks | Wajib | Toko demo |
| Kode pickup | Kunci rujukan kode pickup untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | AMB-126 |
| Jadwal | Tanggal jadwal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | Toko Nusa |
| Koli | Besaran koli untuk pengambilan di toko. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |

<a id="menu-7"></a>

## 07 · Pengiriman Multi-Alamat

**Layanan pelanggan.** Bagi pesanan B2B ke cabang atau lokasi event penerima. [Buka layar](../../web/index.html#/13/7)

**Alur status** Draf → Dialokasikan → Dikirim  
**Aturan bisnis yang dirancang** Alokasi antaralamat mengikuti kuantitas yang siap kirim.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Grup kiriman | Mencatat grup kiriman yang dipakai pengiriman multi-alamat saat data ditinjau dan diteruskan. | Teks | Wajib | JKT-A |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | PIC Event |
| Kota | Mencatat kota yang dipakai pengiriman multi-alamat saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta |
| Alamat | Mencatat alamat yang dipakai pengiriman multi-alamat saat data ditinjau dan diteruskan. | Teks | Wajib | Lokasi event demo |
| Alokasi pcs | Besaran alokasi pcs untuk pengiriman multi-alamat. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| Tenggat lokasi | Tanggal tenggat lokasi dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-16 |

### Alokasi alamat

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Penerima · Alamat · Kota · #Jumlah · Kontak

**Contoh** PIC Event · Lokasi acara contoh · Jakarta · 20 · PIC lokasi
