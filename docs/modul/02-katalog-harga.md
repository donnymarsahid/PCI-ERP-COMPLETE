# 02 · Katalog & Harga

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/2)

**Kategori** Komersial & Pelanggan  
**Penanggung jawab usulan** Pengelola katalog

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Spesifikasi, BOM, tarif bahan, tarif vendor dan kesepakatan pelanggan |
| Hasil kerja | SKU siap jual dan versi harga yang dapat ditelusuri pada penawaran |
| Pemeriksaan | Pengelola katalog memeriksa satuan, varian, periode, rentang jumlah dan margin. |
| Pengecualian | Kontrak kedaluwarsa kembali ke tarif segmen atau umum. Perubahan biaya sesudah approval memerlukan versi baru. |

**Terhubung ke** [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Vendor & Subkontrak](09-vendor-subkontrak.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md)

## Navigasi

- Data produk → [Produk & Jasa](#menu-1)
- Data produk → [Varian & Spesifikasi](#menu-2)
- Data produk → [Satuan & Konversi](#menu-3)
- Data produk → [Metode Pemenuhan](#menu-4)
- Aturan harga → [Daftar Harga](#menu-5)
- Aturan harga → [Harga Bertingkat](#menu-6)
- Aturan harga → [Harga Khusus](#menu-7)
- Aturan harga → [Biaya Tambahan](#menu-8)
- Aturan harga → [Kalkulator Cetak](#menu-9)
- Pengendalian → [Simulasi Penawaran](#menu-10)
- Pengendalian → [Persetujuan Harga](#menu-11)
- Pengendalian → [Riwayat & Impor](#menu-12)

<a id="menu-1"></a>

## 01 · Produk & Jasa

**Data produk.** Kelola identitas produk stok, produk custom, dan jasa desain lintas brand. [Buka layar](../../web/index.html#/2/1)

**Alur status** Aktif → Arsip  
**Aturan bisnis yang dirancang** SKU induk unik. Bahan polos dan hasil custom dapat memakai SKU terpisah.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nama produk | Mencatat nama produk yang dipakai produk & jasa saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos Custom DTF |
| SKU induk | Identitas tetap produk sebelum dibedakan menurut kombinasi atribut. | Teks | Wajib | KCS-DTF |
| Kategori | Mencatat kategori yang dipakai produk & jasa saat data ditinjau dan diteruskan. | Teks | Wajib | Apparel / Kaos |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Custom / Stok / Jasa |
| Satuan | Dasar menghitung kuantitas pada dokumen dan konversinya ke stok. | Pilihan | Wajib | pcs / meter / pekerjaan |
| Pemenuhan | Menentukan pemenuhan yang berlaku pada produk & jasa. Pilih satu nilai dari daftar. | Pilihan | Wajib | Kombinasi / Internal / Vendor |
| Deskripsi | Mencatat deskripsi yang dipakai produk & jasa saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos dengan sablon DTF sesuai desain pelanggan. |
| Stok produk akhir | Menentukan stok produk akhir yang berlaku pada produk & jasa. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tidak / Ya |

### Detail khusus produk

| Tab | Field dan aksi |
|---|---|
| Informasi produk | Brand/cabang pemilik dan ketersediaan, satuan beli/stok/jual pada menu satuan, faktor konversi, minimum order, dokumen katalog, lampirkan foto/PDF, arsip |
| Varian | Bahan, teknik, warna, ukuran, sisi dan area cetak. Buat kombinasi dari daftar pilihan lalu simpan SKU turunan |
| Harga | Telusuri daftar harga yang mengacu ke produk atau siapkan draf tarif baru |
| Pemenuhan | Internal/vendor/kombinasi, komponen vendor, tahap internal, waktu standar, kewajiban desain dan approval, harga per varian |
| Riwayat | Urutan perubahan, waktu dan aktor demo |

Daftar produk juga memuat edit cepat, pilih beberapa produk, terapkan kategori/ketersediaan/arsip, ekspor hasil filter dan impor CSV dengan pratinjau serta deteksi SKU ganda.

### Penerusan dokumen

- **Buat daftar harga produk.** Setelah status Aktif tersimpan, buka draf Daftar Harga. Mapping Nama produk → Produk. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**TCA · MASTER DATA › Inventories › Products** · `/products`

- **Tombol / aksi** Tambah Produk · Salin data dari " " ke form · Batal · Simpan · Tulis · Pratinjau · Reset · Refresh · Jadikan gambar utama · Hapus gambar · Mengunggah… / Upload · Hapus video · Mengunggah… / Upload video · Tambah URL · Hapus spesifikasi · Tambah spesifikasi · Duplikat tipe · Posisi sablon · Tambah ukuran · Tambah tipe varian · Pakai warna default · Hapus warna {name} · Tambah warna · Pakai ukuran default · Hapus ukuran {size} · Ambil dari pilihan produk · Hapus bahan {name} · Tambah bahan · Pakai default A6–A3 · Hapus ukuran cetak {name} · Tambah ukuran cetak
- **Field form & filter** ex: Stiker Vinyl A3 · ex: 15.000 · Show di Backoffice · Show di E-commerce · Gambar produk · kosong = harga satuan · pcs / meter / lembar · ex: 200 · ex: cetak dtf, dtf meteran jakarta · Gambar share (Open Graph) · kosong = URL halaman ini · Sembunyikan dari Google (noindex) · atau tempel URL video ([disembunyikan] · ex: Untuk usaha & kreasi · ex: Transfer desain untuk kreasi kaosmu. · Harga grosir (Rp) · Mulai jumlah ({pcs}) · Gratis ongkir mulai jumlah ({pcs}) · Badge "Terlaris" (juga tampil di produk pilihan Home) · Segera hadir (tampil di katalog, belum bisa masuk keranjang) · Rating (0–5) · Jumlah terjual · ex: Bahan kaos · ex: Lebar cetak · ex: 58 cm · Nama tipe / bahan, ex: HLS 65GSM · Hitam, Putih, Navy · Ukuran, ex: 30x40x8 · Harga dasar · Posisi sablon, ex: Satu sisi · + harga · otomatis dari nama · Bisa didesain sendiri (editor kaos) Menampilkan tombol "Desain Sendiri" di halaman produk website. · Nama warna · opsional · Combed 30s · A6 · Cetak Custom (desain bebas, termasuk lengan & label) · Variabel · Ongkos press (Rp)
- **Permission aksi (role access)** `viewOnly`


<a id="menu-2"></a>

## 02 · Varian & Spesifikasi

**Data produk.** Turunkan SKU dari bahan, warna, ukuran pakaian dan area cetak. [Buka layar](../../web/index.html#/2/2)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Satu kombinasi aktif per SKU. Periksa area cetak terhadap ukuran pakaian.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU induk | Identitas tetap produk sebelum dibedakan menurut kombinasi atribut. | Teks | Wajib | KCS-DTF |
| Bahan | Mencatat bahan yang dipakai varian & spesifikasi saat data ditinjau dan diteruskan. | Teks | Wajib | Cotton Combed 24s |
| Warna | Menentukan warna yang berlaku pada varian & spesifikasi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Hitam / Putih / Navy |
| Ukuran | Menentukan ukuran yang berlaku pada varian & spesifikasi. Pilih satu nilai dari daftar. | Pilihan | Wajib | M / S / L / XL |
| Teknik | Menentukan teknik yang berlaku pada varian & spesifikasi. Pilih satu nilai dari daftar. | Pilihan | Wajib | DTF / Sublim / UV DTF |
| Sisi | Menentukan sisi yang berlaku pada varian & spesifikasi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Depan / Belakang / Dua sisi |
| Area | Menentukan area yang berlaku pada varian & spesifikasi. Pilih satu nilai dari daftar. | Pilihan | Wajib | A4 / A3 |
| SKU varian | Identitas kombinasi yang dijual, dipakai untuk mapping toko dan pemenuhan. | Teks | Wajib | KCS-HTM-M-A4 |

<a id="menu-3"></a>

## 03 · Satuan & Konversi

**Data produk.** Petakan satuan pembelian, stok dan penjualan per produk. [Buka layar](../../web/index.html#/2/3)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Faktor konversi harus positif sebelum mutasi stok.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | KCS-DTF |
| Satuan beli | Satuan komersial pada dokumen vendor sebelum konversi ke satuan stok. | Teks | Wajib | lusin |
| Satuan stok | Satuan dasar untuk saldo dan seluruh mutasi gudang. | Teks | Wajib | pcs |
| Satuan jual | Mencatat satuan jual yang dipakai satuan & konversi saat data ditinjau dan diteruskan. | Teks | Wajib | pcs |
| Isi per satuan beli | Besaran isi per satuan beli untuk satuan & konversi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 12 |
| Pembulatan | Menentukan pembulatan yang berlaku pada satuan & konversi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Ke atas / Terdekat / Tanpa pembulatan |

<a id="menu-4"></a>

## 04 · Metode Pemenuhan

**Data produk.** Tetapkan rute internal, vendor atau kombinasi per komponen. [Buka layar](../../web/index.html#/2/4)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Pesanan kombinasi memerlukan rute untuk bahan dan proses cetak.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Produk | Mencatat produk yang dipakai metode pemenuhan saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos Custom DTF |
| Rute | Menentukan rute yang berlaku pada metode pemenuhan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Kombinasi / Internal / Vendor |
| Komponen vendor | Mencatat komponen vendor yang dipakai metode pemenuhan saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos polos |
| Proses internal | Mencatat proses internal yang dipakai metode pemenuhan saat data ditinjau dan diteruskan. | Teks | Wajib | Cetak DTF dan press |
| MOQ | Besaran moq untuk metode pemenuhan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Lead time hari | Besaran lead time hari untuk metode pemenuhan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Mitra | Mencatat mitra yang dipakai metode pemenuhan saat data ditinjau dan diteruskan. | Teks | Wajib | Vendor apparel contoh |

### Tahap rute

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Urutan · Komponen · Proses · Pelaksana · #Durasi menit

**Contoh** 1 · Kaos polos · Siapkan bahan · Vendor · 30

<a id="menu-5"></a>

## 05 · Daftar Harga

**Aturan harga.** Atur tarif dan uji penawaran menurut brand, cabang, kanal dan periode. [Buka layar](../../web/index.html#/2/5)

**Alur status** Draf → Diajukan → Disetujui  
**Aturan bisnis yang dirancang** Versi disetujui menjadi acuan draf penawaran dalam cakupannya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Produk | Mencatat produk yang dipakai daftar harga saat data ditinjau dan diteruskan. | Teks | Wajib | Print DTF Meteran |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | Langsung / Marketplace / POS |
| Segmen | Kelompok pelanggan untuk penerapan harga atau kebijakan layanan. | Pilihan | Wajib | Umum / Reseller / Kontrak B2B |
| Berlaku mulai | Tanggal berlaku mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |
| Berlaku sampai | Tanggal berlaku sampai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Opsional | Boleh kosong |
| Tarif dasar | Nilai tarif dasar dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |

**Keputusan alternatif** Diajukan → Perlu revisi · Perlu revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

### Detail simulasi harga

Batas awal tiap tier bilangan bulat, dimulai dari 1 dan meningkat. Satu tier berlaku pada seluruh kuantitas pesanan. Periksa harga kontrak aktif sesuai SKU, pelanggan, periode, brand dan cabang; bila tidak cocok gunakan tier daftar terpilih. Field tambahan meliputi kuantitas simulasi, pelanggan, tanggal penawaran, diskon, biaya tambahan, HPP per unit, margin minimum dan batas diskon.

Total sebelum pajak = jumlah × harga terpilih × (1 − diskon/100) + biaya tambahan; dibulatkan ke rupiah. Margin = laba kotor / penjualan bersih. Markup = laba kotor / HPP. Versi disetujui dengan simulasi yang memenuhi batas dapat menjadi draf quotation. Perubahan tarif memulai revisi.

<a id="menu-6"></a>

## 06 · Harga Bertingkat

**Aturan harga.** Terapkan harga grosir sesuai kuantitas produk atau varian. [Buka layar](../../web/index.html#/2/6)

**Alur status** Draf → Diajukan → Aktif  
**Aturan bisnis yang dirancang** Rentang tidak bertumpuk dalam versi, SKU dan satuan yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Jumlah mulai | Besaran jumlah mulai untuk harga bertingkat. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Jumlah sampai | Besaran jumlah sampai untuk harga bertingkat. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 99 |
| Tarif satuan | Nilai tarif satuan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 23000 |
| Penerapan | Menentukan penerapan yang berlaku pada harga bertingkat. Pilih satu nilai dari daftar. | Pilihan | Wajib | Seluruh jumlah / Progresif |

<a id="menu-7"></a>

## 07 · Harga Khusus

**Aturan harga.** Prioritaskan harga kontrak B2B atau reseller yang masih berlaku. [Buka layar](../../web/index.html#/2/7)

**Alur status** Draf → Diajukan → Aktif  
**Aturan bisnis yang dirancang** Kontrak pelanggan dipilih sebelum segmen dan daftar umum.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai harga khusus saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Referensi kontrak | Kunci rujukan referensi kontrak untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PKS-DEMO-01 |
| Harga kontrak | Nilai harga kontrak dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 22000 |
| Mulai | Tanggal mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |
| Berakhir | Tanggal berakhir dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-31 |

<a id="menu-8"></a>

## 08 · Biaya Tambahan

**Aturan harga.** Rinci biaya desain, press, kemasan khusus, atau layanan cepat. [Buka layar](../../web/index.html#/2/8)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Biaya wajib masuk subtotal. Persentase memakai dasar nilai yang disepakati.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Komponen | Mencatat komponen yang dipakai biaya tambahan saat data ditinjau dan diteruskan. | Teks | Wajib | Kemasan khusus |
| Dasar tarif | Menentukan dasar tarif yang berlaku pada biaya tambahan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Per pesanan / Per pcs / Per sisi / Persentase |
| Tarif | Nilai tarif dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 5000 |
| Penerapan | Menentukan penerapan yang berlaku pada biaya tambahan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Opsional / Wajib |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | KCS-DTF |

<a id="menu-9"></a>

## 09 · Kalkulator Cetak

**Aturan harga.** Hitung harga cetak dari ukuran, jumlah, mesin digital atau ofset, kertas, bahan dan finishing. [Buka layar](../../web/index.html#/2/9)

**Alur status** Draf → Dihitung → Disimpan  
**Aturan bisnis yang dirancang** Ukuran cetak ditambah 0,6 cm dan lembar cetak 1,4 cm. Mesin digital dan ofset dibandingkan, total termurah dipakai. Margin dihitung sebelum finishing.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Jenis formula | Menentukan jenis formula yang berlaku pada kalkulator cetak. Pilih satu nilai dari daftar. | Pilihan | Wajib | Design/Offset / Indoor/Outdoor / Produk jadi |
| Produk | Mencatat produk yang dipakai kalkulator cetak saat data ditinjau dan diteruskan. | Teks | Wajib | Brosur A4 |
| Panjang cm | Besaran panjang cm untuk kalkulator cetak. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 29.7 |
| Lebar cm | Besaran lebar cm untuk kalkulator cetak. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 21 |
| Jumlah | Besaran jumlah untuk kalkulator cetak. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 500 |
| Sisi cetak | Menentukan sisi cetak yang berlaku pada kalkulator cetak. Pilih satu nilai dari daftar. | Pilihan | Wajib | 1 sisi / 2 sisi |
| Kategori kertas | Menentukan kategori kertas yang berlaku pada kalkulator cetak. Pilih satu nilai dari daftar. | Pilihan | Wajib | Art Paper 150 gsm / Art Carton 260 gsm / HVS 80 gsm |
| Bahan | Menentukan bahan yang berlaku pada kalkulator cetak. Pilih satu nilai dari daftar. | Pilihan | Wajib | Flexi China 280 gsm / Flexi Korea 440 gsm / Albatros |
| Finishing | Menentukan finishing yang berlaku pada kalkulator cetak. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tanpa finishing / Laminasi doff / Lipat / Laminasi doff + lipat |
| Nilai lipat cm | Besaran nilai lipat cm untuk kalkulator cetak. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 0 |
| Margin | Persentase margin pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 20 |
| Harga satuan produk jadi | Nilai harga satuan produk jadi dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |

**Hasil perhitungan interaktif** Harga cetak. Nilai diperbarui saat field sumber berubah.

<a id="menu-10"></a>

## 10 · Simulasi Penawaran

**Pengendalian.** Bandingkan harga terpilih dengan biaya dan margin sebelum dikirim sales. [Buka layar](../../web/index.html#/2/10)

**Alur status** Draf → Ditinjau → Disetujui  
**Aturan bisnis yang dirancang** Laba kotor dihitung dari subtotal setelah diskon dikurangi total HPP.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai simulasi penawaran saat data ditinjau dan diteruskan. | Teks | Wajib | Umum |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Jumlah | Besaran jumlah untuk simulasi penawaran. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 10 |
| Harga satuan | Nilai harga satuan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |
| HPP satuan | Biaya pokok satu unit sebagai pembanding harga jual dan dasar simulasi margin. | Rp | Wajib | 20000 |
| Diskon | Persentase diskon pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 0 |
| Tambahan | Nilai tambahan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |

**Hasil perhitungan interaktif** Total sebelum pajak. Nilai diperbarui saat field sumber berubah.

<a id="menu-11"></a>

## 11 · Persetujuan Harga

**Pengendalian.** Tinjau penyimpangan diskon dan margin sebelum publikasi tarif. [Buka layar](../../web/index.html#/2/11)

**Alur status** Draf → Diajukan → Disetujui  
**Aturan bisnis yang dirancang** Catat keputusan dan alasan per versi. Perubahan tarif memerlukan tinjau ulang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Versi harga | Mencatat versi harga yang dipakai persetujuan harga saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-v3 |
| Margin minimum | Persentase margin minimum pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 15 |
| Batas diskon | Persentase batas diskon pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 5 |
| Penyetuju | Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan. | Teks | Wajib | Owner |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Penyesuaian biaya film PET |

**Keputusan alternatif** Diajukan → Ditolak / Perlu revisi · Perlu revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-12"></a>

## 12 · Riwayat & Impor

**Pengendalian.** Periksa sumber, pemetaan kolom dan konflik SKU sebelum impor katalog. [Buka layar](../../web/index.html#/2/12)

**Alur status** Draf → Divalidasi → Diterapkan  
**Aturan bisnis yang dirancang** Selesaikan konflik SKU sebelum menerapkan hasil pratinjau.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Berkas sumber | Mencatat berkas sumber yang dipakai riwayat & impor saat data ditinjau dan diteruskan. | Teks | Wajib | produk-desember.csv |
| Kunci pencocokan | Mencatat kunci pencocokan yang dipakai riwayat & impor saat data ditinjau dan diteruskan. | Teks | Wajib | SKU induk |
| Mode | Menentukan mode yang berlaku pada riwayat & impor. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tambah / Perbarui |
| Baris valid | Besaran baris valid untuk riwayat & impor. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 6 |
| Baris konflik | Besaran baris konflik untuk riwayat & impor. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 0 |
| Versi katalog | Mencatat versi katalog yang dipakai riwayat & impor saat data ditinjau dan diteruskan. | Teks | Wajib | v3 |
