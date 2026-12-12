# 03 · CRM & Pelanggan

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/3)

**Kategori** Komersial & Pelanggan  
**Penanggung jawab usulan** Sales

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Prospek dari sales, formulir B2B, kunjungan, toko dan pelanggan lama |
| Hasil kerja | Akun, PIC, peluang dan quotation dengan pemilik tindak lanjut |
| Pemeriksaan | Sales memeriksa kecocokan identitas serta izin kontak per kanal. |
| Pengecualian | Kontak dari toko yang sama dapat menjadi PIC berbeda. Pertahankan histori saat menggabungkan akun. |

**Terhubung ke** [Katalog & Harga](02-katalog-harga.md) · [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Pengiriman & Logistik](13-pengiriman-logistik.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md)

## Navigasi

- Pelanggan → [Database Pelanggan](#menu-1)
- Pelanggan → [Kontak & PIC](#menu-2)
- Pelanggan → [Segmentasi & Tag](#menu-3)
- Penjualan → [Prospek & Pipeline](#menu-4)
- Penjualan → [Aktivitas & Follow-up](#menu-5)
- Penjualan → [Canvasing & Kunjungan](#menu-6)
- Penjualan → [Penawaran & Konversi](#menu-7)
- Layanan → [Riwayat Interaksi](#menu-8)
- Layanan → [Keluhan & Layanan](#menu-9)
- Layanan → [Retensi & Loyalitas](#menu-10)
- Pengendalian → [Target & Kinerja Sales](#menu-11)
- Pengendalian → [Pengaturan CRM](#menu-12)

<a id="menu-1"></a>

## 01 · Database Pelanggan

**Pelanggan.** Simpan akun perusahaan dan ritel beserta legalitas dan pemilik akun. [Buka layar](../../web/index.html#/3/1)

**Alur status** Prospek → Aktif → Pasif  
**Aturan bisnis yang dirancang** Periksa identitas dan kontak sebelum menggabungkan pelanggan ganda.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nama pelanggan | Mencatat nama pelanggan yang dipakai database pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Tipe | Menentukan tipe yang berlaku pada database pelanggan. Pilih satu nilai dari daftar. | Pilihan | Wajib | B2B / B2C / Reseller |
| Nomor pelanggan | Kunci rujukan nomor pelanggan untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | CUS-001 |
| Kota | Mencatat kota yang dipakai database pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta |
| Alamat kirim | Mencatat alamat kirim yang dipakai database pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | Workshop contoh |
| Identitas pajak | Mencatat identitas pajak yang dipakai database pelanggan saat data ditinjau dan diteruskan. | Teks | Opsional | Boleh kosong |
| Sales | Mencatat sales yang dipakai database pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | Rani |

### Daftar PIC

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Nama PIC · Peran · Kanal · Kontak · Izin

**Contoh** Rika · Pembelian · Email · rika@example.com · Transaksi

### Acuan backoffice PCI

**B2B · B2B SALES › B2B Customers** · `/b2b/customers`

- **Tombol / aksi** Refresh · Customer Baru · Detail · Revoke Portal Access · Edit · Hapus · Prev · Next · Batal · Simpan · Tutup · Generate Link Baru · Copy link · Copy token · Cabut Akses
- **Modal / dialog** B2B Customer Detail · Hapus B2B Customer? · Cabut Akses Portal?
- **Field form & filter** Cari nama / NPWP / PIC... · Nama Perusahaan / PT * · PT Contoh Sejahtera · Brand / Nama Dagang · NPWP · Alamat Penagihan (Billing) · Alamat Pengiriman (Shipping) · Nama · Jabatan · Telepon · Email · PKP (kena PPN default) · PPN Default (%) · Payment Term (hari) · Credit Limit · Catatan · Email PIC Login · pic@[disembunyikan]
- **Kolom tabel** Kode · Nama Perusahaan · NPWP · PIC · PKP / PPN · Term · Aksi
- **Permission aksi (role access)** `b2bCustomerCreate` · `b2bCustomerUpdate` · `b2bCustomerDelete`

**TCA · MASTER DATA › Customers** · `/customers`

- **Tombol / aksi** Tambah Customer · Reset · Refresh · Export Excel · Export PDF · Batal · Simpan · Tutup
- **Field form & filter** Cari kode, nama, telepon, alamat... · Kode Pelanggan · Otomatis kalau kosong · Nama Lengkap * · ex: Budi Santoso · Telepon * · Alamat * · Kode · Nama · Telepon · Alamat
- **Kolom tabel** Action
- **Permission aksi (role access)** `viewOnly`


<a id="menu-2"></a>

## 02 · Kontak & PIC

**Pelanggan.** Hubungkan beberapa PIC pembelian, keuangan, dan pengambil keputusan dengan satu akun. [Buka layar](../../web/index.html#/3/2)

**Alur status** Aktif → Nonaktif  
**Aturan bisnis yang dirancang** Gunakan kanal sesuai izin PIC dan tujuan komunikasi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai kontak & pic saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Nama PIC | Mencatat nama pic yang dipakai kontak & pic saat data ditinjau dan diteruskan. | Teks | Wajib | Rika |
| Peran | Menentukan peran yang berlaku pada kontak & pic. Pilih satu nilai dari daftar. | Pilihan | Wajib | Pembelian / Keuangan / Pengambil keputusan |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | Email / Telepon / WhatsApp |
| Kontak | Mencatat kontak yang dipakai kontak & pic saat data ditinjau dan diteruskan. | Teks | Wajib | rika@example.com |
| Izin kontak | Menentukan izin kontak yang berlaku pada kontak & pic. Pilih satu nilai dari daftar. | Pilihan | Wajib | Ya / Tidak |

<a id="menu-3"></a>

## 03 · Segmentasi & Tag

**Pelanggan.** Bangun segmen pelanggan menurut industri, lokasi, produk dan pembelian. [Buka layar](../../web/index.html#/3/3)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Simpan kriteria agar segmen dinamis dapat dihitung ulang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nama segmen | Mencatat nama segmen yang dipakai segmentasi & tag saat data ditinjau dan diteruskan. | Teks | Wajib | Reseller DTF |
| Industri | Mencatat industri yang dipakai segmentasi & tag saat data ditinjau dan diteruskan. | Teks | Wajib | Percetakan |
| Kota | Mencatat kota yang dipakai segmentasi & tag saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta |
| Produk utama | Mencatat produk utama yang dipakai segmentasi & tag saat data ditinjau dan diteruskan. | Teks | Wajib | DTF |
| Minimum transaksi | Besaran minimum transaksi untuk segmentasi & tag. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Tag | Mencatat tag yang dipakai segmentasi & tag saat data ditinjau dan diteruskan. | Teks | Wajib | Grosir |

<a id="menu-4"></a>

## 04 · Prospek & Pipeline

**Penjualan.** Pantau kebutuhan, peluang menang dan alasan kehilangan prospek. [Buka layar](../../web/index.html#/3/4)

**Alur status** Baru → Kualifikasi → Negosiasi → Menang  
**Aturan bisnis yang dirancang** Peluang selesai harus memiliki hasil dan penanggung jawab.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Peluang | Mencatat peluang yang dipakai prospek & pipeline saat data ditinjau dan diteruskan. | Teks | Wajib | Seragam acara |
| Sumber | Menentukan sumber yang berlaku pada prospek & pipeline. Pilih satu nilai dari daftar. | Pilihan | Wajib | Kunjungan / Website / Referral |
| Nilai peluang | Nilai nilai peluang dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 7500000 |
| Peluang menang | Persentase peluang menang pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 60 |
| Target tutup | Tanggal target tutup dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-21 |
| PIC sales | Mencatat pic sales yang dipakai prospek & pipeline saat data ditinjau dan diteruskan. | Teks | Wajib | Rani |
| Alasan hasil | Mencatat alasan hasil yang dipakai prospek & pipeline saat data ditinjau dan diteruskan. | Teks | Opsional | Boleh kosong |

**Keputusan alternatif** Kualifikasi → Tidak valid / Kalah · Negosiasi → Kalah · Kalah → Kualifikasi. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Siapkan offering.** Setelah status Kualifikasi tersimpan, buka draf Offering & Quotation. Mapping Peluang → Rincian, Nilai peluang → Nilai. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**B2B · CRM & MARKETING › Database Lead** · `/crm/leads`

- **Tombol / aksi** Import · Tambah Lead · Hapus · Sebelumnya · Berikutnya · Batal · Simpan · Import kontak
- **Modal / dialog** Tambah Lead · Import Lead — Tempel daftar kontak (satu per baris: "nama, nomor" atau "nomor") atau pilih file CSV. · Hapus lead terpilih? — {size} lead akan dihapus permanen.
- **Field form & filter** Cari nama / nomor… · Nama · Nomor WhatsApp · Tag · Catatan · Tag untuk semua kontak
- **Kolom tabel** Nama · Nomor WhatsApp · Tag · Sumber · Ditambahkan


<a id="menu-5"></a>

## 05 · Aktivitas & Follow-up

**Penjualan.** Jadwalkan telepon, rapat atau tindak lanjut dan catat hasilnya. [Buka layar](../../web/index.html#/3/5)

**Alur status** Terjadwal → Berjalan → Selesai  
**Aturan bisnis yang dirancang** Tindak lanjut terbuka muncul dalam agenda sales sampai selesai.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai aktivitas & follow-up saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Aktivitas | Menentukan aktivitas yang berlaku pada aktivitas & follow-up. Pilih satu nilai dari daftar. | Pilihan | Wajib | Telepon / Chat / Rapat |
| Jadwal | Tanggal jadwal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| PIC | Mencatat pic yang dipakai aktivitas & follow-up saat data ditinjau dan diteruskan. | Teks | Wajib | Rani |
| Hasil | Mencatat hasil yang dipakai aktivitas & follow-up saat data ditinjau dan diteruskan. | Teks | Wajib | Menunggu ukuran final |

<a id="menu-6"></a>

## 06 · Canvasing & Kunjungan

**Penjualan.** Rencanakan wilayah dan kunjungan untuk penawaran serta sampel. [Buka layar](../../web/index.html#/3/6)

**Alur status** Rencana → Dikunjungi → Ditindaklanjuti  
**Aturan bisnis yang dirancang** Catat hasil per kunjungan agar sales berikutnya mendapat konteks.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Wilayah | Mencatat wilayah yang dipakai canvasing & kunjungan saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta Pusat |
| Tujuan | Mencatat tujuan yang dipakai canvasing & kunjungan saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Tanggal kunjungan | Tanggal tanggal kunjungan dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-15 |
| Agenda | Mencatat agenda yang dipakai canvasing & kunjungan saat data ditinjau dan diteruskan. | Teks | Wajib | Presentasi sampel |
| Biaya kunjungan | Nilai biaya kunjungan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 50000 |
| Tindak lanjut | Mencatat tindak lanjut yang dipakai canvasing & kunjungan saat data ditinjau dan diteruskan. | Teks | Wajib | Kirim quotation |

<a id="menu-7"></a>

## 07 · Penawaran & Konversi

**Penjualan.** Lacak versi quotation dari peluang dan penerimaan oleh pelanggan. [Buka layar](../../web/index.html#/3/7)

**Alur status** Draf → Dikirim → Diterima → Dikonversi  
**Aturan bisnis yang dirancang** Konversi memakai revisi diterima dan mengikat PO pelanggan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Peluang | Mencatat peluang yang dipakai penawaran & konversi saat data ditinjau dan diteruskan. | Teks | Wajib | Seragam acara |
| Nomor quotation | Kunci rujukan nomor quotation untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | QUO-001 |
| Revisi | Besaran revisi untuk penawaran & konversi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |
| Nilai | Nilai nilai dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 7500000 |
| Berlaku sampai | Tanggal berlaku sampai dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-21 |
| Referensi PO | Kunci rujukan referensi po untuk menemukan kembali dokumen atau data asal. | Teks | Opsional | Boleh kosong |

**Keputusan alternatif** Dikirim → Ditolak / Revisi · Revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-8"></a>

## 08 · Riwayat Interaksi

**Layanan.** Susun riwayat percakapan, lampiran dan komitmen per akun. [Buka layar](../../web/index.html#/3/8)

**Alur status** Dicatat → Dikonfirmasi  
**Aturan bisnis yang dirancang** Simpan asal interaksi dan penulis agar dapat ditelusuri.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai riwayat interaksi saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Tanggal | Tanggal tanggal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-09 |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | Email / Telepon / Chat / Kunjungan |
| Ringkasan | Mencatat ringkasan yang dipakai riwayat interaksi saat data ditinjau dan diteruskan. | Teks | Wajib | Persetujuan contoh warna |
| PIC | Mencatat pic yang dipakai riwayat interaksi saat data ditinjau dan diteruskan. | Teks | Wajib | Rani |
| Referensi berkas | Kunci rujukan referensi berkas untuk menemukan kembali dokumen atau data asal. | Teks | Opsional | Boleh kosong |

<a id="menu-9"></a>

## 09 · Keluhan & Layanan

**Layanan.** Hubungkan tiket pelanggan ke QC, retur atau cetak ulang. [Buka layar](../../web/index.html#/3/9)

**Alur status** Terbuka → Investigasi → Diselesaikan → Ditutup  
**Aturan bisnis yang dirancang** Sertakan bukti dan konfirmasi pelanggan saat menutup tiket.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Tiket | Kunci rujukan tiket untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | TKT-012 |
| Pesanan | Mencatat pesanan yang dipakai keluhan & layanan saat data ditinjau dan diteruskan. | Teks | Wajib | SO-012 |
| Masalah | Mencatat masalah yang dipakai keluhan & layanan saat data ditinjau dan diteruskan. | Teks | Wajib | Warna cetak berbeda |
| Prioritas | Menentukan prioritas yang berlaku pada keluhan & layanan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tinggi / Normal / Rendah |
| SLA jam | Besaran sla jam untuk keluhan & layanan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 8 |
| Penyelesaian | Mencatat penyelesaian yang dipakai keluhan & layanan saat data ditinjau dan diteruskan. | Teks | Wajib | Cetak ulang |

<a id="menu-10"></a>

## 10 · Retensi & Loyalitas

**Layanan.** Pantau repeat order, pelanggan pasif, program loyalitas dan referral. [Buka layar](../../web/index.html#/3/10)

**Alur status** Terdaftar → Dihubungi → Evaluasi  
**Aturan bisnis yang dirancang** Kontak promosi mengikuti persetujuan pelanggan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pelanggan | Mencatat pelanggan yang dipakai retensi & loyalitas saat data ditinjau dan diteruskan. | Teks | Wajib | Toko Nusa |
| Program | Mencatat program yang dipakai retensi & loyalitas saat data ditinjau dan diteruskan. | Teks | Wajib | Repeat order |
| Hari tanpa order | Besaran hari tanpa order untuk retensi & loyalitas. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 60 |
| Insentif | Mencatat insentif yang dipakai retensi & loyalitas saat data ditinjau dan diteruskan. | Teks | Wajib | Voucher cetak |
| Izin promosi | Menentukan izin promosi yang berlaku pada retensi & loyalitas. Pilih satu nilai dari daftar. | Pilihan | Wajib | Ya / Tidak |

### Acuan backoffice PCI

**B2B · CRM & MARKETING › Performa Customer** · `/crm/customer-performance`

- **Tombol / aksi** Refresh · Prev · Next
- **Kolom tabel** Customer · Order Terakhir · Tidak Order · Total Belanja · Order · Follow Up


<a id="menu-11"></a>

## 11 · Target & Kinerja Sales

**Pengendalian.** Ukur target omzet, nilai peluang, konversi dan kecepatan respons. [Buka layar](../../web/index.html#/3/11)

**Alur status** Draf → Dipantau → Ditutup  
**Aturan bisnis yang dirancang** Bandingkan target dan realisasi dalam periode dan cakupan yang sama.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Sales | Mencatat sales yang dipakai target & kinerja sales saat data ditinjau dan diteruskan. | Teks | Wajib | Rani |
| Periode | Mencatat periode yang dipakai target & kinerja sales saat data ditinjau dan diteruskan. | Teks | Wajib | Desember 2026 |
| Target omzet | Nilai target omzet dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 50000000 |
| Realisasi | Nilai realisasi dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 35000000 |
| Prospek masuk | Besaran prospek masuk untuk target & kinerja sales. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 20 |
| Menang | Besaran menang untuk target & kinerja sales. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 8 |

**Hasil perhitungan interaktif** Pencapaian target omzet. Nilai diperbarui saat field sumber berubah.

<a id="menu-12"></a>

## 12 · Pengaturan CRM

**Pengendalian.** Atur distribusi prospek, kolom wajib, SLA dan notifikasi. [Buka layar](../../web/index.html#/3/12)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Perubahan aturan berlaku untuk prospek berikutnya dan dicatat per versi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pipeline | Mencatat pipeline yang dipakai pengaturan crm saat data ditinjau dan diteruskan. | Teks | Wajib | B2B PCI |
| Tahap wajib | Mencatat tahap wajib yang dipakai pengaturan crm saat data ditinjau dan diteruskan. | Teks | Wajib | Kualifikasi |
| Distribusi | Menentukan distribusi yang berlaku pada pengaturan crm. Pilih satu nilai dari daftar. | Pilihan | Wajib | Rotasi / Manual |
| SLA respons jam | Besaran sla respons jam untuk pengaturan crm. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Eskalasi | Mencatat eskalasi yang dipakai pengaturan crm saat data ditinjau dan diteruskan. | Teks | Wajib | Sales Lead |
| Kanal masuk | Mencatat kanal masuk yang dipakai pengaturan crm saat data ditinjau dan diteruskan. | Teks | Wajib | Website |
