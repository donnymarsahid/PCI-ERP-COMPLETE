# 01 · Struktur & Master Data

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/1)

**Kategori** Manajemen & Sumber Daya  
**Penanggung jawab usulan** Administrator

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Data legal, unit, brand, toko dan struktur tim |
| Hasil kerja | Master berversi untuk semua dokumen ERP |
| Pemeriksaan | Administrator memeriksa pemilik brand, cabang pelaksana dan lingkup peran. |
| Pengecualian | Saat cabang pindah atau brand berganti, dokumen lama tetap menyimpan identitas saat transaksi. |

**Terhubung ke** [Katalog & Harga](02-katalog-harga.md) · [Persediaan & Gudang](11-persediaan-gudang.md) · [SDM & Penggajian](17-sdm-penggajian.md) · [Dashboard & Pengendalian](20-dashboard-pengendalian.md)

## Navigasi

- Organisasi → [Perusahaan & Brand](#menu-1)
- Organisasi → [Cabang & Unit Kerja](#menu-2)
- Organisasi → [Kanal & Merchant](#menu-3)
- Akses & referensi → [Pengguna & Peran](#menu-4)
- Akses & referensi → [Nomor & Dokumen](#menu-5)
- Akses & referensi → [Referensi & Kategori](#menu-6)
- Tata kelola data → [Matriks Brand, Cabang & Kanal](#menu-7)
- Tata kelola data → [Duplikat & Penyatuan Master](#menu-8)

<a id="menu-1"></a>

## 01 · Perusahaan & Brand

**Organisasi.** Pisahkan entitas hukum dan brand dagang untuk pelaporan gabungan. [Buka layar](../../web/index.html#/1/1)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Satu order mencatat entitas dan brand pemilik penjualan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Entitas | Mencatat entitas yang dipakai perusahaan & brand saat data ditinjau dan diteruskan. | Teks | Wajib | PT Pusat Cetak Indonesia |
| Nama brand | Mencatat nama brand yang dipakai perusahaan & brand saat data ditinjau dan diteruskan. | Teks | Wajib | PCI |
| Kode brand | Kunci rujukan kode brand untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PCI |
| Penanggung jawab | Mencatat penanggung jawab yang dipakai perusahaan & brand saat data ditinjau dan diteruskan. | Teks | Wajib | Owner |
| Model bisnis | Menentukan model bisnis yang berlaku pada perusahaan & brand. Pilih satu nilai dari daftar. | Pilihan | Wajib | Hybrid / B2B / B2C |

<a id="menu-2"></a>

## 02 · Cabang & Unit Kerja

**Organisasi.** Susun cabang, workshop, toko dan unit biaya yang melayani beberapa brand. [Buka layar](../../web/index.html#/1/2)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Brand dan cabang dipilih terpisah pada transaksi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kode cabang | Kunci rujukan kode cabang untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BG |
| Nama cabang | Mencatat nama cabang yang dipakai cabang & unit kerja saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Workshop / Toko / Kantor |
| Kota | Mencatat kota yang dipakai cabang & unit kerja saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta Pusat |
| Pusat biaya | Mencatat pusat biaya yang dipakai cabang & unit kerja saat data ditinjau dan diteruskan. | Teks | Wajib | Produksi |
| Zona waktu | Mencatat zona waktu yang dipakai cabang & unit kerja saat data ditinjau dan diteruskan. | Teks | Wajib | Asia/Jakarta |

<a id="menu-3"></a>

## 03 · Kanal & Merchant

**Organisasi.** Hubungkan akun toko, POS atau portal corporate ke brand pemilik. [Buka layar](../../web/index.html#/1/3)

**Alur status** Draf → Terverifikasi → Aktif  
**Aturan bisnis yang dirancang** Setiap merchant memiliki pemetaan brand dan gudang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Merchant | Mencatat merchant yang dipakai kanal & merchant saat data ditinjau dan diteruskan. | Teks | Wajib | TCA-Demo |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | Website / Marketplace / POS / B2B langsung |
| Pemilik toko | Mencatat pemilik toko yang dipakai kanal & merchant saat data ditinjau dan diteruskan. | Teks | Wajib | Tinggal Cetak Aja |
| Gudang pemenuhan | Mencatat gudang pemenuhan yang dipakai kanal & merchant saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Kode settlement | Kunci rujukan kode settlement untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | STL-TCA |

### Penerusan dokumen

- **Petakan listing toko.** Setelah status Aktif tersimpan, buka draf Pemetaan Listing & Varian. Mapping Merchant → Toko. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**TCA · MASTER DATA › Merchant** · `/merchant`

- **Tombol / aksi** Tambah Merchant · Reset · Refresh · Batal · Simpan · Tutup
- **Field form & filter** Cari nama merchant... · Nama Merchant * · ex: TCA Kelapa Gading · Kode Merchant · ex: KGD · Deskripsi · Alamat * · Jl. ... · Telepon * · Latitude · Longitude · Nama · Kode · Alamat · Telepon
- **Kolom tabel** Action
- **Permission aksi (role access)** `viewOnly`


<a id="menu-4"></a>

## 04 · Pengguna & Peran

**Akses & referensi.** Tetapkan peran, lingkup brand dan cabang serta izin melihat HPP. [Buka layar](../../web/index.html#/1/4)

**Alur status** Diundang → Aktif → Nonaktif  
**Aturan bisnis yang dirancang** Pemeriksaan izin dilakukan lagi pada API produksi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pengguna | Mencatat pengguna yang dipakai pengguna & peran saat data ditinjau dan diteruskan. | Teks | Wajib | Rani Demo |
| Peran | Menentukan peran yang berlaku pada pengguna & peran. Pilih satu nilai dari daftar. | Pilihan | Wajib | Sales / Owner / Gudang / Finance |
| Cakupan brand | Mencatat cakupan brand yang dipakai pengguna & peran saat data ditinjau dan diteruskan. | Teks | Wajib | PCI |
| Cakupan cabang | Mencatat cakupan cabang yang dipakai pengguna & peran saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Akses HPP | Menentukan akses hpp yang berlaku pada pengguna & peran. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tidak / Ya |

### Cakupan akses

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Brand · Cabang · Modul · Aksi · Tampil HPP

**Contoh** PCI · Bungur · Katalog & Harga · Lihat · Tidak

### Acuan backoffice PCI

**B2B · (di luar sidebar)** · `/create-password/[slug]`

- **Tombol / aksi** Ganti Password
- **Field form & filter** Password Baru · Konfirmasi Password
- **Navigasi ke halaman lain** `/login` · `/dashboard`

**B2B · (di luar sidebar)** · `/login`

- **Tombol / aksi** Masuk ke Dashboard
- **Field form & filter** Email · Password · Ingat saya di perangkat ini
- **Navigasi ke halaman lain** `/dashboard`

**B2B · ADMIN MANAGEMENT › Admin Management** · `/admin-management`

- **Tombol / aksi** Tambah Admin · Refresh · Edit · Hapus · Ya, hapus · Batal · Buat Admin / Simpan Perubahan
- **Modal / dialog** Hapus admin ini?
- **Field form & filter** Cari nama, email, atau HP... · Nama Lengkap · Email · No. HP / WhatsApp · Password Baru (opsional) · Role · Status
- **Kolom tabel** Nama · Role · Status · Dibuat · Aksi

**B2B · ADMIN MANAGEMENT › Role Access** · `/role-access`

- **Tombol / aksi** Tambah Role · Muat Ulang · Edit · Ya, hapus · Batal · Simpan
- **Modal / dialog** Hapus role "{label}"? — Tindakan ini tidak dapat dibatalkan. · Atur hak akses route, action, dan alur login untuk role ini.
- **Field form & filter** Cari role atau label... · Role key · Label · Boleh login · Wajib ganti password · Redirect setelah login
- **Kolom tabel** Role · Member · Login · Redirect · Route · Action · Aksi

**TCA · MASTER DATA › Admin Management › Admin** · `/admin`

- **Tombol / aksi** Tambah Admin · Reset · Refresh · Klik untuk ubah status · Batal · Simpan
- **Field form & filter** Cari nama, telepon, email... · ex: Budi Kasir · ex: budi@[disembunyikan]
- **Kolom tabel** Action
- **Permission aksi (role access)** `viewOnly`

**TCA · MASTER DATA › Admin Management › Roles** · `/role`

- **Tombol / aksi** Reset · Refresh
- **Field form & filter** Cari nama role...

**TCA · MASTER DATA › Admin Management › Role Access** · `/role-access`

- **Tombol / aksi** Tambah Role · Cari · Refresh · Edit · Batal · Simpan
- **Field form & filter** Cari role atau label... · ex: supervisor · ex: Supervisor · Boleh login · Wajib ganti password
- **Kolom tabel** Role · Member · Login · Redirect · Route · Action · Aksi

**TCA · (di luar sidebar)** · `/auth/signin`

- **Tombol / aksi** Mengirim… / Lupa password?
- **Field form & filter** nama@[disembunyikan]
- **Navigasi ke halaman lain** `/spk` · `/invoices`

**TCA · (di luar sidebar)** · `/create-password/[slug]`

- **Navigasi ke halaman lain** `/auth/signin`


<a id="menu-5"></a>

## 05 · Nomor & Dokumen

**Akses & referensi.** Atur pola nomor dokumen, periode reset dan penghitung. [Buka layar](../../web/index.html#/1/5)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Nomor final harus unik walau transaksi berjalan bersamaan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Dokumen | Menentukan dokumen yang berlaku pada nomor & dokumen. Pilih satu nilai dari daftar. | Pilihan | Wajib | SPK / PO / Invoice / Quotation |
| Prefiks | Mencatat prefiks yang dipakai nomor & dokumen saat data ditinjau dan diteruskan. | Teks | Wajib | SPK |
| Pola periode | Menentukan pola periode yang berlaku pada nomor & dokumen. Pilih satu nilai dari daftar. | Pilihan | Wajib | Bulanan / Tahunan |
| Nomor berikutnya | Besaran nomor berikutnya untuk nomor & dokumen. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 129 |
| Panjang nomor | Mencatat panjang nomor yang dipakai nomor & dokumen saat data ditinjau dan diteruskan. | Teks | Wajib | 4 digit |

<a id="menu-6"></a>

## 06 · Referensi & Kategori

**Akses & referensi.** Standarkan kategori, subkategori, satuan dan relasi produk. [Buka layar](../../web/index.html#/1/6)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Referensi yang sudah digunakan diarsipkan untuk menjaga histori.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Jenis referensi | Menentukan jenis referensi yang berlaku pada referensi & kategori. Pilih satu nilai dari daftar. | Pilihan | Wajib | Kategori produk / Satuan / Wilayah |
| Kode | Kunci rujukan kode untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | APP |
| Nama | Mencatat nama yang dipakai referensi & kategori saat data ditinjau dan diteruskan. | Teks | Wajib | Apparel |
| Induk | Mencatat induk yang dipakai referensi & kategori saat data ditinjau dan diteruskan. | Teks | Wajib | Produk |
| Subkategori | Mencatat subkategori yang dipakai referensi & kategori saat data ditinjau dan diteruskan. | Teks | Wajib | Kaos |

### Acuan backoffice PCI

**TCA · MASTER DATA › Inventories › Categories** · `/categories`

- **Tombol / aksi** Tambah Kategori · Refresh · Batal · Simpan · Jadikan gambar utama · Hapus gambar · Mengunggah… / Upload
- **Field form & filter** Cari nama kategori... · ex: PRINT DTF · Show di Backoffice · Show di E-commerce · Gambar kategori · ex: cetak dtf, dtf meteran jakarta · Gambar share (Open Graph) · kosong = URL halaman ini · Sembunyikan dari Google (noindex) · otomatis dari nama
- **Permission aksi (role access)** `viewOnly`

**TCA · MASTER DATA › Inventories › Sub Categories** · `/sub-categories`

- **Tombol / aksi** Tambah Sub Kategori · Refresh · Batal · Simpan · Jadikan gambar utama · Hapus gambar · Mengunggah… / Upload
- **Field form & filter** Cari nama sub kategori... · ex: DTF Meteran · Show di Backoffice · Show di E-commerce · Gambar sub kategori · ex: cetak dtf, dtf meteran jakarta · Gambar share (Open Graph) · kosong = URL halaman ini · Sembunyikan dari Google (noindex) · otomatis dari nama
- **Permission aksi (role access)** `viewOnly`


<a id="menu-7"></a>

## 07 · Matriks Brand, Cabang & Kanal

**Tata kelola data.** Atur kombinasi yang diizinkan untuk penjualan dan pemenuhan lintas unit. [Buka layar](../../web/index.html#/1/7)

**Alur status** Draf → Ditinjau → Aktif  
**Aturan bisnis yang dirancang** Dokumen menyimpan unit penjual dan pelaksana secara terpisah untuk konsolidasi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Brand penjual | Mencatat brand penjual yang dipakai matriks brand, cabang & kanal saat data ditinjau dan diteruskan. | Teks | Wajib | Tinggal Cetak Aja |
| Cabang penjual | Mencatat cabang penjual yang dipakai matriks brand, cabang & kanal saat data ditinjau dan diteruskan. | Teks | Wajib | Toko demo |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Teks | Wajib | Marketplace |
| Cabang pemenuh | Mencatat cabang pemenuh yang dipakai matriks brand, cabang & kanal saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Gudang asal | Mencatat gudang asal yang dipakai matriks brand, cabang & kanal saat data ditinjau dan diteruskan. | Teks | Wajib | Gudang pusat |
| Pemilik pendapatan | Mencatat pemilik pendapatan yang dipakai matriks brand, cabang & kanal saat data ditinjau dan diteruskan. | Teks | Wajib | Tinggal Cetak Aja |

<a id="menu-8"></a>

## 08 · Duplikat & Penyatuan Master

**Tata kelola data.** Tinjau pasangan SKU atau kontak yang serupa sebelum menetapkan identitas utama. [Buka layar](../../web/index.html#/1/8)

**Alur status** Terdeteksi → Ditinjau → Diselesaikan  
**Aturan bisnis yang dirancang** Simpan alias ID asal dan referensi transaksi setelah penggabungan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Jenis master | Menentukan jenis master yang berlaku pada duplikat & penyatuan master. Pilih satu nilai dari daftar. | Pilihan | Wajib | Pelanggan / Produk |
| ID utama | Kunci rujukan id utama untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | CUS-001 |
| ID kandidat | Kunci rujukan id kandidat untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | CUS-019 |
| Dasar cocok | Mencatat dasar cocok yang dipakai duplikat & penyatuan master saat data ditinjau dan diteruskan. | Teks | Wajib | Kontak dan nama |
| Keputusan | Menentukan keputusan yang berlaku pada duplikat & penyatuan master. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tahan / Satukan / Pisahkan |
| Pemeriksa | Mencatat pemeriksa yang dipakai duplikat & penyatuan master saat data ditinjau dan diteruskan. | Teks | Wajib | Administrator |
