# 19 · Marketing & Multi-Brand

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/19)

**Kategori** Komersial & Pelanggan  
**Penanggung jawab usulan** Marketing

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Target brand, segmen CRM, kalender promo, katalog dan kesiapan produksi |
| Hasil kerja | Rencana kampanye, voucher dan kontribusi teratribusi per kanal |
| Pemeriksaan | Marketing memeriksa persetujuan kontak, batas anggaran, periode dan kapasitas. |
| Pengecualian | Promo lintas toko harus membedakan subsidi brand, platform dan penjual. |

**Terhubung ke** [Struktur & Master Data](01-struktur-master-data.md) · [Katalog & Harga](02-katalog-harga.md) · [CRM & Pelanggan](03-crm-pelanggan.md) · [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md)

## Navigasi

- Brand & konten → [Portofolio Brand](#menu-1)
- Brand & konten → [CMS & Etalase](#menu-2)
- Kampanye → [Kampanye & Anggaran](#menu-3)
- Kampanye → [Audiens & Pesan](#menu-4)
- Kampanye → [Voucher & Referral](#menu-5)
- Kampanye → [Atribusi & Performa](#menu-6)
- Pengembangan brand → [Kalender Komersial](#menu-7)
- Pengembangan brand → [Kinerja Lintas Brand](#menu-8)

<a id="menu-1"></a>

## 01 · Portofolio Brand

**Brand & konten.** Tetapkan proposisi, target pelanggan dan penanggung jawab setiap brand. [Buka layar](../../web/index.html#/19/1)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Pertahankan identitas brand pada katalog, kampanye dan pelaporan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Brand dagang | Mencatat brand dagang yang dipakai portofolio brand saat data ditinjau dan diteruskan. | Teks | Wajib | Tinggal Cetak Aja |
| Segmen | Kelompok pelanggan untuk penerapan harga atau kebijakan layanan. | Pilihan | Wajib | Ritel / B2B / Hybrid |
| Penanggung jawab | Mencatat penanggung jawab yang dipakai portofolio brand saat data ditinjau dan diteruskan. | Teks | Wajib | Tim TCA |
| Produk unggulan | Mencatat produk unggulan yang dipakai portofolio brand saat data ditinjau dan diteruskan. | Teks | Wajib | DTF meteran |
| Kanal utama | Mencatat kanal utama yang dipakai portofolio brand saat data ditinjau dan diteruskan. | Teks | Wajib | Website |

<a id="menu-2"></a>

## 02 · CMS & Etalase

**Brand & konten.** Kelola SEO, halaman solusi, panduan dan FAQ toko online. [Buka layar](../../web/index.html#/19/2)

**Alur status** Draf → Ditinjau → Terbit  
**Aturan bisnis yang dirancang** Slug unik dalam satu toko dan locale.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Jenis halaman | Menentukan jenis halaman yang berlaku pada cms & etalase. Pilih satu nilai dari daftar. | Pilihan | Wajib | Panduan / Solusi / FAQ / SEO |
| Judul | Mencatat judul yang dipakai cms & etalase saat data ditinjau dan diteruskan. | Teks | Wajib | Panduan file DTF |
| Slug | Mencatat slug yang dipakai cms & etalase saat data ditinjau dan diteruskan. | Teks | Wajib | panduan-file-dtf |
| Ringkasan | Mencatat ringkasan yang dipakai cms & etalase saat data ditinjau dan diteruskan. | Teks | Wajib | Format dan area cetak |
| Produk terkait | Mencatat produk terkait yang dipakai cms & etalase saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-MTR |

### Acuan backoffice PCI

**TCA · E-COMMERCE › Website TCA › FAQ** · `/ecommerce/faqs`

- **Tombol / aksi** Edit · Hapus · Batal · Simpan
- **Field form & filter** ex: Baca panduan file · Tampilkan juga di FAQ Home · Tampil di website · otomatis dari nama

**TCA · E-COMMERCE › Website TCA › Panduan** · `/ecommerce/guides`

- **Tombol / aksi** Tambah bagian · Hapus bagian · Tambah · Hapus sumber · Jadikan gambar utama · Hapus gambar · Mengunggah… / Upload · Batal · Simpan · Edit · Hapus
- **Field form & filter** ex: File Desain · Gambar panduan · Panduan unggulan (tampil besar di hub) · Tampil di website · Judul bagian · Checklist persiapan · Judul sumber · otomatis dari nama · ex: Baca panduan file · Tampilkan juga di FAQ Home · ex: cetak dtf, dtf meteran jakarta · Gambar share (Open Graph) · kosong = URL halaman ini · Sembunyikan dari Google (noindex)

**TCA · E-COMMERCE › Website TCA › SEO** · `/ecommerce/seo`

- **Tombol / aksi** Simpan SEO Global · Simpan · Jadikan gambar utama · Hapus gambar · Mengunggah… / Upload · Batal
- **Field form & filter** Nama situs · Template judul · URL utama situs · Nama brand · Nama legal · Telepon · Email · Alamat · Kota · Provinsi · Kode pos · Logo organisasi · Google Search Console · Bing Webmaster · Facebook domain verification · Akun X / Twitter (opsional) · otomatis dari nama · ex: cetak dtf, dtf meteran jakarta · Gambar share (Open Graph) · kosong = URL halaman ini · Sembunyikan dari Google (noindex)

**TCA · E-COMMERCE › Website TCA › Solusi** · `/ecommerce/solutions`

- **Tombol / aksi** Tambah · Hapus rekomendasi · Jadikan gambar utama · Hapus gambar · Mengunggah… / Upload · Batal · Simpan · Edit · Hapus
- **Field form & filter** ex: Kantor & Perusahaan · ex: Untuk HR & panitia gathering · Gambar solusi · Tampil di website · Nama rekomendasi, ex: Kaos Custom · Keterangan singkat · Checklist persiapan · Tampilkan sebagai kartu di section "Untuk setiap cerita" Home (maks. 3) · ex: Bikin identitas tim terasa lebih dekat. · otomatis dari nama · ex: Baca panduan file · Tampilkan juga di FAQ Home · ex: cetak dtf, dtf meteran jakarta · Gambar share (Open Graph) · kosong = URL halaman ini · Sembunyikan dari Google (noindex)


<a id="menu-3"></a>

## 03 · Kampanye & Anggaran

**Kampanye.** Hubungkan belanja kampanye dengan kanal, sasaran dan periode. [Buka layar](../../web/index.html#/19/3)

**Alur status** Draf → Aktif → Selesai  
**Aturan bisnis yang dirancang** Tanggal akhir mengikuti tanggal mulai dan pemilik anggaran.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kampanye | Mencatat kampanye yang dipakai kampanye & anggaran saat data ditinjau dan diteruskan. | Teks | Wajib | Promo DTF Desember |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | Marketplace / Website / Event |
| Anggaran | Nilai anggaran dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 3000000 |
| Mulai | Tanggal mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |
| Berakhir | Tanggal berakhir dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-31 |
| Target | Mencatat target yang dipakai kampanye & anggaran saat data ditinjau dan diteruskan. | Teks | Wajib | Repeat order |

### Rencana kanal

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Kanal · Audiens · Konten · #Anggaran · Indikator

**Contoh** Website · Reseller · Banner DTF · 750000 · Repeat order

**Keputusan alternatif** Aktif → Dijeda · Dijeda → Aktif / Selesai. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Tinjau atribusi kampanye.** Setelah status Aktif tersimpan, buka draf Atribusi & Performa. Mapping Kampanye → Kampanye, Anggaran → Belanja iklan. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-4"></a>

## 04 · Audiens & Pesan

**Kampanye.** Siapkan segmen, template pesan dan perangkat pengirim per brand. [Buka layar](../../web/index.html#/19/4)

**Alur status** Draf → Ditinjau → Terjadwal  
**Aturan bisnis yang dirancang** Keluarkan kontak opt-out sebelum menyusun audiens pengiriman.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Segmen | Kelompok pelanggan untuk penerapan harga atau kebijakan layanan. | Teks | Wajib | Reseller aktif |
| Template | Mencatat template yang dipakai audiens & pesan saat data ditinjau dan diteruskan. | Teks | Wajib | Promo repeat |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | WhatsApp / Email |
| Perangkat | Mencatat perangkat yang dipakai audiens & pesan saat data ditinjau dan diteruskan. | Teks | Wajib | TCA-demo |
| Izin promosi | Menentukan izin promosi yang berlaku pada audiens & pesan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Ya / Tidak |
| Jadwal | Tanggal jadwal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-16 |

### Acuan backoffice PCI

**B2B · CRM & MARKETING › Broadcast WhatsApp** · `/crm/broadcasts`

- **Tombol / aksi** Kirim · Jeda · Lanjutkan · Batalkan · Hapus · Refresh · Buat Broadcast · Batal · Simpan Draft · Kirim ke {length} penerima / Jadwalkan · Tambahkan ke daftar · Kosongkan · Hapus penerima · Ganti · Hapus lampiran · Tambah gambar / PDF · Acak variasi
- **Modal / dialog** Hapus broadcast? — Broadcast "{name}" beserta riwayat pengirimannya akan dihapus. · Buat Broadcast WhatsApp
- **Field form & filter** Nama broadcast · Pakai template · Perangkat WhatsApp · Kirim sekarang · Jadwalkan · Waktu kirim · Jeda min (detik) · Jeda maks (detik) · Top N · Dari · Sampai · Tidak order selama · Tag lead
- **Kolom tabel** Broadcast · Status · Jadwal · Progress · Aksi · Penerima · Waktu

**B2B · CRM & MARKETING › Template Pesan** · `/crm/templates`

- **Tombol / aksi** Template Baru · Ubah · Hapus · Batal · Simpan · + Nama · + Telepon · + Variasi sapaan · Ganti · Hapus lampiran · Tambah gambar / PDF · Acak variasi
- **Modal / dialog** Hapus template? — Template "{name}" akan dihapus permanen.
- **Field form & filter** Cari nama atau kategori… · Nama template · Kategori · Isi pesan *

**B2B · CRM & MARKETING › Perangkat WhatsApp** · `/crm/whatsapp-devices`

- **Tombol / aksi** Refresh · Tambah Perangkat · Putuskan · Logout · Hubungkan · Hapus · Batal · Tampilkan QR
- **Modal / dialog** Tambah Perangkat WhatsApp — Beri nama supaya mudah dikenali, mis. WA Marketing 1.
- **Field form & filter** Nama perangkat


<a id="menu-5"></a>

## 05 · Voucher & Referral

**Kampanye.** Batasi promosi menurut SKU, kanal dan anggaran subsidi. [Buka layar](../../web/index.html#/19/5)

**Alur status** Draf → Aktif → Berakhir  
**Aturan bisnis yang dirancang** Satu transaksi memakai voucher sesuai kuota dan aturan penumpukan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kode promo | Kunci rujukan kode promo untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | DTFDEMO |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Diskon | Persentase diskon pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 5 |
| Kuota | Besaran kuota untuk voucher & referral. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Minimum belanja | Nilai minimum belanja dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 100000 |
| Berakhir | Tanggal berakhir dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-31 |

<a id="menu-6"></a>

## 06 · Atribusi & Performa

**Kampanye.** Bandingkan pendapatan teratribusi dengan biaya kampanye. [Buka layar](../../web/index.html#/19/6)

**Alur status** Draf → Dihitung → Ditinjau  
**Aturan bisnis yang dirancang** Satu model atribusi digunakan dalam perbandingan brand.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kampanye | Mencatat kampanye yang dipakai atribusi & performa saat data ditinjau dan diteruskan. | Teks | Wajib | Promo DTF Desember |
| Sumber | Mencatat sumber yang dipakai atribusi & performa saat data ditinjau dan diteruskan. | Teks | Wajib | Kode promo |
| Order teratribusi | Besaran order teratribusi untuk atribusi & performa. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 18 |
| Omzet | Nilai omzet dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 4500000 |
| Belanja iklan | Nilai belanja iklan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 750000 |
| Periode | Mencatat periode yang dipakai atribusi & performa saat data ditinjau dan diteruskan. | Teks | Wajib | Desember 2026 |

<a id="menu-7"></a>

## 07 · Kalender Komersial

**Pengembangan brand.** Selaraskan promo ritel, agenda B2B dan kesiapan workshop. [Buka layar](../../web/index.html#/19/7)

**Alur status** Draf → Ditinjau → Terjadwal  
**Aturan bisnis yang dirancang** Konfirmasi ketersediaan bahan dan slot sebelum promo dipublikasikan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Aktivasi | Mencatat aktivasi yang dipakai kalender komersial saat data ditinjau dan diteruskan. | Teks | Wajib | Promo jersey komunitas |
| Produk | Mencatat produk yang dipakai kalender komersial saat data ditinjau dan diteruskan. | Teks | Wajib | JRS-SUB |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Teks | Wajib | Website |
| Mulai | Tanggal mulai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-15 |
| Berakhir | Tanggal berakhir dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-22 |
| Estimasi order | Besaran estimasi order untuk kalender komersial. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| PIC kapasitas | Mencatat pic kapasitas yang dipakai kalender komersial saat data ditinjau dan diteruskan. | Teks | Wajib | Planner |

<a id="menu-8"></a>

## 08 · Kinerja Lintas Brand

**Pengembangan brand.** Bandingkan biaya per akuisisi dan kontribusi per kanal untuk keputusan anggaran. [Buka layar](../../web/index.html#/19/8)

**Alur status** Draf → Dihitung → Ditinjau  
**Aturan bisnis yang dirancang** Definisi pelanggan baru dan periode atribusi disamakan antarbrand.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Teks | Wajib | Website TCA |
| Belanja | Nilai belanja dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 750000 |
| Pelanggan baru | Besaran pelanggan baru untuk kinerja lintas brand. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 15 |
| Kontribusi order | Nilai kontribusi order dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1200000 |
| Periode | Mencatat periode yang dipakai kinerja lintas brand saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Model atribusi | Mencatat model atribusi yang dipakai kinerja lintas brand saat data ditinjau dan diteruskan. | Teks | Wajib | Kode promo |

**Hasil perhitungan interaktif** Biaya per pelanggan baru. Nilai diperbarui saat field sumber berubah.
