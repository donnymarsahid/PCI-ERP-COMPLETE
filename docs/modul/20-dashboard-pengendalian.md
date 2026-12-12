# 20 · Dashboard & Pengendalian

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/20)

**Kategori** Manajemen & Sumber Daya  
**Penanggung jawab usulan** Owner

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Dokumen lintas unit, KPI terdefinisi, penugasan dan log perubahan |
| Hasil kerja | Keputusan owner, pengecualian ber-PIC dan penelusuran dari order ke pelunasan |
| Pemeriksaan | Owner menelusuri angka ringkasan hingga dokumen dan versi sumber. |
| Pengecualian | KPI yang belum direkonsiliasi ditandai sementara sampai selisih diselesaikan. |

**Terhubung ke** [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Mutu & Cetak Ulang](12-mutu-cetak-ulang.md) · [HPP & Profitabilitas](14-hpp-profitabilitas.md) · [Akuntansi & Pajak](15-akuntansi-pajak.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md)

## Navigasi

- Kinerja → [Ringkasan Owner](#menu-1)
- Kinerja → [Target & Indikator](#menu-2)
- Pusat kontrol → [Kotak Persetujuan](#menu-3)
- Pusat kontrol → [Peringatan & Tindak Lanjut](#menu-4)
- Pusat kontrol → [Audit & Riwayat](#menu-5)
- Pusat kontrol → [Laporan & Ekspor](#menu-6)
- Pengendalian lintas unit → [Pusat Pengecualian](#menu-7)
- Pengendalian lintas unit → [Telusur Pesanan End-to-End](#menu-8)

<a id="menu-1"></a>

## 01 · Ringkasan Owner

**Kinerja.** Tinjau omzet, backlog, piutang dan margin lintas brand dan cabang. [Buka layar](../../web/index.html#/20/1)

**Alur status** Draf → Dihitung → Ditinjau  
**Aturan bisnis yang dirancang** Agregasi mengikuti cakupan dan definisi indikator yang dipilih.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Periode | Mencatat periode yang dipakai ringkasan owner saat data ditinjau dan diteruskan. | Teks | Wajib | Desember 2026 |
| Indikator | Menentukan indikator yang berlaku pada ringkasan owner. Pilih satu nilai dari daftar. | Pilihan | Wajib | Omzet / Margin / Backlog / Piutang |
| Dimensi | Menentukan dimensi yang berlaku pada ringkasan owner. Pilih satu nilai dari daftar. | Pilihan | Wajib | Brand / Cabang / Kanal |
| Pembanding | Mencatat pembanding yang dipakai ringkasan owner saat data ditinjau dan diteruskan. | Teks | Wajib | Bulan lalu |
| Sumber | Mencatat sumber yang dipakai ringkasan owner saat data ditinjau dan diteruskan. | Teks | Wajib | Invoice terbit |

### Acuan backoffice PCI

**B2B · (di luar sidebar)** · `/`

Indeks sumber menyediakan identitas halaman.

**B2B · Dashboard** · `/dashboard`

- **Tombol / aksi** Monthly · Yearly · Harian / Mingguan
- **Kolom tabel** Product Details · Period In · Period Out · Sisa Stock (All) · Status · Customer · Invoice · Total Tagihan · Dibayar · Sisa Tagihan · Invoice Tertua

**TCA · Dashboard** · `/`

- **Tombol / aksi** Refresh
- **Field form & filter** Dari · Sampai


<a id="menu-2"></a>

## 02 · Target & Indikator

**Kinerja.** Tetapkan definisi KPI dan ambang eskalasi per pemilik. [Buka layar](../../web/index.html#/20/2)

**Alur status** Draf → Disetujui → Aktif  
**Aturan bisnis yang dirancang** Satuan dan pembilang KPI dicatat agar konsisten antarperiode.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| KPI | Mencatat kpi yang dipakai target & indikator saat data ditinjau dan diteruskan. | Teks | Wajib | Ketepatan kirim |
| Target | Persentase target pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 95 |
| Ambang perhatian | Persentase ambang perhatian pada skala 0–100 untuk pemeriksaan atau perhitungan menu ini. | % | Wajib | 90 |
| Pemilik | Mencatat pemilik yang dipakai target & indikator saat data ditinjau dan diteruskan. | Teks | Wajib | Logistik |
| Periode | Mencatat periode yang dipakai target & indikator saat data ditinjau dan diteruskan. | Teks | Wajib | Bulanan |
| Sumber | Mencatat sumber yang dipakai target & indikator saat data ditinjau dan diteruskan. | Teks | Wajib | POD |

<a id="menu-3"></a>

## 03 · Kotak Persetujuan

**Pusat kontrol.** Prioritaskan keputusan harga, pembelian, refund dan biaya. [Buka layar](../../web/index.html#/20/3)

**Alur status** Menunggu → Ditinjau → Disetujui  
**Aturan bisnis yang dirancang** Keputusan menyimpan versi dokumen, aktor dan waktunya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Pengajuan | Mencatat pengajuan yang dipakai kotak persetujuan saat data ditinjau dan diteruskan. | Teks | Wajib | APR-001 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Harga / Pembelian / Refund / Biaya |
| Dokumen | Kunci rujukan dokumen untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | DTF-v3 |
| Pemohon | Mencatat pemohon yang dipakai kotak persetujuan saat data ditinjau dan diteruskan. | Teks | Wajib | Pengelola katalog |
| Nilai | Nilai nilai dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |
| Penyetuju | Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan. | Teks | Wajib | Owner |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Versi harga baru |

### Bukti pemeriksaan

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Aspek · Dokumen · Hasil · Pemeriksa · Catatan

**Contoh** Margin · DTF-v3 · Sesuai · Owner · Lihat simulasi

**Keputusan alternatif** Ditinjau → Ditolak / Minta revisi · Minta revisi → Menunggu. Setiap keputusan mencatat alasan ke riwayat.

<a id="menu-4"></a>

## 04 · Peringatan & Tindak Lanjut

**Pusat kontrol.** Distribusikan kasus order terlambat, stok rendah dan invoice jatuh tempo. [Buka layar](../../web/index.html#/20/4)

**Alur status** Terbuka → Ditangani → Ditutup  
**Aturan bisnis yang dirancang** Tutup peringatan setelah hasil penanganan dicatat.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kasus | Mencatat kasus yang dipakai peringatan & tindak lanjut saat data ditinjau dan diteruskan. | Teks | Wajib | ALT-001 |
| Sumber | Mencatat sumber yang dipakai peringatan & tindak lanjut saat data ditinjau dan diteruskan. | Teks | Wajib | SPK-0128 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Tenggat / Stok minimum / Piutang |
| Prioritas | Menentukan prioritas yang berlaku pada peringatan & tindak lanjut. Pilih satu nilai dari daftar. | Pilihan | Wajib | Tinggi / Normal |
| PIC | Mencatat pic yang dipakai peringatan & tindak lanjut saat data ditinjau dan diteruskan. | Teks | Wajib | Planner |
| Batas tindak lanjut | Tanggal batas tindak lanjut dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |

### Penerusan dokumen

- **Eskalasi pengecualian.** Setelah status Ditangani tersimpan, buka draf Pusat Pengecualian. Mapping Sumber → Sumber, PIC → Pemilik, Batas tindak lanjut → Batas tindak lanjut. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**TCA · INTERNAL › Remark** · `/remarks`

- **Tombol / aksi** Buat Laporan · Edit · Hapus · Batal · Tutup
- **Field form & filter** Password login Anda · Cari judul / isi... · cth. Konflik dengan supervisor · cth. hr, produksi

**TCA · INTERNAL › Kotak Masuk Remark** · `/remarks-inbox`

- **Tombol / aksi** Tutup
- **Field form & filter** Cari judul / isi / tag...


<a id="menu-5"></a>

## 05 · Audit & Riwayat

**Pusat kontrol.** Telusuri perubahan nilai, aktor, dokumen dan alasan revisi. [Buka layar](../../web/index.html#/20/5)

**Alur status** Tercatat → Ditinjau  
**Aturan bisnis yang dirancang** Log produksi dibuat sistem dan bersifat append-only.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Peristiwa | Mencatat peristiwa yang dipakai audit & riwayat saat data ditinjau dan diteruskan. | Teks | Wajib | Perubahan harga |
| Dokumen | Kunci rujukan dokumen untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | DTF-v3 |
| Aktor | Mencatat aktor yang dipakai audit & riwayat saat data ditinjau dan diteruskan. | Teks | Wajib | Caesar demo |
| Nilai awal | Mencatat nilai awal yang dipakai audit & riwayat saat data ditinjau dan diteruskan. | Teks | Wajib | 24000 |
| Nilai baru | Mencatat nilai baru yang dipakai audit & riwayat saat data ditinjau dan diteruskan. | Teks | Wajib | 25000 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Biaya bahan |

<a id="menu-6"></a>

## 06 · Laporan & Ekspor

**Pusat kontrol.** Susun parameter laporan berkala untuk pemilik unit. [Buka layar](../../web/index.html#/20/6)

**Alur status** Draf → Disiapkan → Ditinjau  
**Aturan bisnis yang dirancang** Cakupan laporan mengikuti akses penerima.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Laporan | Mencatat laporan yang dipakai laporan & ekspor saat data ditinjau dan diteruskan. | Teks | Wajib | Margin per brand |
| Periode | Mencatat periode yang dipakai laporan & ekspor saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Dimensi | Mencatat dimensi yang dipakai laporan & ekspor saat data ditinjau dan diteruskan. | Teks | Wajib | Brand dan kanal |
| Format | Menentukan format yang berlaku pada laporan & ekspor. Pilih satu nilai dari daftar. | Pilihan | Wajib | CSV / PDF |
| Penerima internal | Mencatat penerima internal yang dipakai laporan & ekspor saat data ditinjau dan diteruskan. | Teks | Wajib | Owner |
| Frekuensi | Menentukan frekuensi yang berlaku pada laporan & ekspor. Pilih satu nilai dari daftar. | Pilihan | Wajib | Bulanan / Mingguan |

<a id="menu-7"></a>

## 07 · Pusat Pengecualian

**Pengendalian lintas unit.** Kelompokkan transaksi tersangkut karena stok, file, pembayaran atau data kanal. [Buka layar](../../web/index.html#/20/7)

**Alur status** Terbuka → Ditugaskan → Ditutup  
**Aturan bisnis yang dirancang** Kasus ditutup setelah dokumen sumber dapat diproses kembali.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Kasus | Mencatat kasus yang dipakai pusat pengecualian saat data ditinjau dan diteruskan. | Teks | Wajib | EXC-001 |
| Sumber | Mencatat sumber yang dipakai pusat pengecualian saat data ditinjau dan diteruskan. | Teks | Wajib | EXT-001 |
| Penyebab | Mencatat penyebab yang dipakai pusat pengecualian saat data ditinjau dan diteruskan. | Teks | Wajib | SKU kanal belum cocok |
| Pemilik | Mencatat pemilik yang dipakai pusat pengecualian saat data ditinjau dan diteruskan. | Teks | Wajib | Admin omnichannel |
| Batas tindak lanjut | Tanggal batas tindak lanjut dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Resolusi | Mencatat resolusi yang dipakai pusat pengecualian saat data ditinjau dan diteruskan. | Teks | Wajib | Petakan listing |

<a id="menu-8"></a>

## 08 · Telusur Pesanan End-to-End

**Pengendalian lintas unit.** Tinjau dokumen komersial, produksi, kirim dan keuangan untuk satu order. [Buka layar](../../web/index.html#/20/8)

**Alur status** Dihimpun → Diperiksa → Direkonsiliasi  
**Aturan bisnis yang dirancang** Dokumen mengikuti hubungan ID sumber dan cabang pelaksana.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| PO pelanggan | Kunci rujukan po pelanggan untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PO-MAJU-01 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| QC | Mencatat qc yang dipakai telusur pesanan end-to-end saat data ditinjau dan diteruskan. | Teks | Wajib | QC-0128 |
| Surat jalan | Mencatat surat jalan yang dipakai telusur pesanan end-to-end saat data ditinjau dan diteruskan. | Teks | Wajib | SJ-128 |
| Invoice | Kunci rujukan invoice untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Penerimaan | Mencatat penerimaan yang dipakai telusur pesanan end-to-end saat data ditinjau dan diteruskan. | Teks | Wajib | RCV-128 |
