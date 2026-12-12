# 17 · SDM & Penggajian

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/17)

**Kategori** Manajemen & Sumber Daya  
**Penanggung jawab usulan** HR & payroll

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Data pegawai, penugasan shift, presensi, izin, aturan dan capaian |
| Hasil kerja | Payroll periode, slip, permintaan bayar dan biaya operator per SPK |
| Pemeriksaan | HR memeriksa koreksi presensi dan pencapaian sebelum mengunci run. |
| Pengecualian | Tap invalid, kasbon dan pergantian shift diperiksa sebelum mengubah gaji. |

**Terhubung ke** [Struktur & Master Data](01-struktur-master-data.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Akuntansi & Pajak](15-akuntansi-pajak.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md)

## Navigasi

- SDM → [Karyawan & Penempatan](#menu-1)
- SDM → [Rekrutmen & Seleksi](#menu-2)
- SDM → [Shift & Penugasan](#menu-3)
- SDM → [Presensi & Koreksi](#menu-4)
- SDM → [Izin, Lembur & Kasbon](#menu-5)
- Penggajian → [Komponen & Aturan Gaji](#menu-6)
- Penggajian → [Payroll & Slip](#menu-7)
- Penggajian → [Insentif & Pencapaian](#menu-8)
- Kapasitas tenaga kerja → [Matriks Keterampilan](#menu-9)
- Kapasitas tenaga kerja → [Distribusi Upah ke SPK](#menu-10)

<a id="menu-1"></a>

## 01 · Karyawan & Penempatan

**SDM.** Kelola identitas kerja, unit, supervisor dan status kontrak. [Buka layar](../../web/index.html#/17/1)

**Alur status** Draf → Aktif → Nonaktif  
**Aturan bisnis yang dirancang** Riwayat penempatan dipertahankan saat pindah unit.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| NIK | Mencatat nik yang dipakai karyawan & penempatan saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Nama karyawan | Mencatat nama karyawan yang dipakai karyawan & penempatan saat data ditinjau dan diteruskan. | Teks | Wajib | Bima Demo |
| Jabatan | Mencatat jabatan yang dipakai karyawan & penempatan saat data ditinjau dan diteruskan. | Teks | Wajib | Operator DTF |
| Unit | Mencatat unit yang dipakai karyawan & penempatan saat data ditinjau dan diteruskan. | Teks | Wajib | Produksi |
| Atasan | Mencatat atasan yang dipakai karyawan & penempatan saat data ditinjau dan diteruskan. | Teks | Wajib | Supervisor cetak |
| Mulai kerja | Tanggal mulai kerja dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |

### Acuan backoffice PCI

**B2B · PRESENSI KARYAWAN › Karyawan** · `/attendance/employees`

- **Tombol / aksi** Tambah Karyawan · Refresh · Edit · Hapus · Batal · Simpan · Ya, hapus
- **Modal / dialog** Hapus karyawan?
- **Field form & filter** Cari NIK, nama, PIN, atau departemen... · NIK / Kode Karyawan · PIN Mesin Absensi · Nama Lengkap · Akun Login (User) · Departemen · Jabatan · Email · No. HP · Tanggal Bergabung · Gaji Pokok (Rp) · Tunjangan Makan (Rp) · Plafon Kasbon (Rp) · Nama Bank · Nomor Rekening · Nama Pemilik Rekening · Karyawan aktif
- **Kolom tabel** NIK · Nama · PIN · Departemen · Akun Login · Gaji Pokok · T. Makan · Status · Aksi

**B2B · APPROVAL KARYAWAN › Ringkasan HRIS** · `/hris/dashboard`

Indeks sumber menyediakan identitas halaman.


<a id="menu-2"></a>

## 02 · Rekrutmen & Seleksi

**SDM.** Susun lowongan, tautan lamaran, tes dan keputusan seleksi. [Buka layar](../../web/index.html#/17/2)

**Alur status** Terdaftar → Dise leksi → Ditetapkan  
**Aturan bisnis yang dirancang** Hasil tes hanya terlihat oleh petugas seleksi berwenang.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Posisi | Mencatat posisi yang dipakai rekrutmen & seleksi saat data ditinjau dan diteruskan. | Teks | Wajib | Operator press |
| Pelamar | Mencatat pelamar yang dipakai rekrutmen & seleksi saat data ditinjau dan diteruskan. | Teks | Wajib | Pelamar contoh |
| Tahap seleksi | Menentukan tahap seleksi yang berlaku pada rekrutmen & seleksi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Administrasi / Tes / Wawancara |
| Paket tes | Menentukan paket tes yang berlaku pada rekrutmen & seleksi. Pilih satu nilai dari daftar. | Pilihan | Wajib | DISC / Big Five / SJT / Matematika |
| Skor | Besaran skor untuk rekrutmen & seleksi. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 80 |
| Keputusan | Menentukan keputusan yang berlaku pada rekrutmen & seleksi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Lanjut / Tahan / Tolak |

### Acuan backoffice PCI

**B2B · (di luar sidebar)** · `/loker-management/questions`

Indeks sumber menyediakan identitas halaman.

**B2B · REKRUTMEN › Link Loker** · `/loker-management`

- **Tombol / aksi** Buat Link · Refresh · Salin URL · Expire link · Hapus · Ya, hapus · Batal · Generate {count} Link / Link
- **Modal / dialog** Hapus link ini? · Buat Link Loker — Setiap link hanya bisa dipakai satu kali oleh kandidat.
- **Field form & filter** Cari ID loker atau catatan... · Posisi · Jumlah Link · Catatan (opsional) · Kedaluwarsa (opsional)
- **Kolom tabel** ID Loker · Posisi · Status · Pelamar · Dibuat · Aksi

**B2B · REKRUTMEN › Big Five › Kategori** · `/[disembunyikan]`

- **Aksi terindeks** Refresh · Tambah Kategori · Edit · Ya · hapus · Batal · Simpan

**B2B · REKRUTMEN › Big Five › Komposisi** · `/[disembunyikan]`

- **Aksi terindeks** Refresh · Hapus baris · Tambah baris · Simpan

**B2B · REKRUTMEN › DISC › Kategori** · `/[disembunyikan]`

- **Aksi terindeks** Refresh · Edit · Batal · Simpan

**B2B · REKRUTMEN › DISC › Komposisi** · `/[disembunyikan]`

- **Aksi terindeks** Refresh · Hapus baris · Tambah baris · Simpan

**B2B · REKRUTMEN › Posisi Lamaran** · `/loker-management/positions`

- **Tombol / aksi** Refresh · Tambah Posisi · Edit · Ya, hapus · Batal · Simpan · Rules Penilaian (custom) · Kustomisasi (Load Default) · + Dimensi · Reload dari Default · Reset ke Default Sistem (hapus override) · Hapus {dimKey}
- **Modal / dialog** Hapus posisi lamaran?
- **Field form & filter** Key · Label · Deskripsi · Urutan · Durasi Asesmen (jam) · Aktif — muncul di list posisi & dropdown link · Minimal raw score: · Min (≥ pass) · Max (safe zone) · Red Flag Over (>) · Red Flag Under (<)
- **Kolom tabel** Key · Label · Bagian Asesmen Aktif · Durasi Asesmen · Urutan · Status · Aksi

**B2B · REKRUTMEN › Big Five › Bank Soal** · `/loker-management/questions/[category]`

- **Tombol / aksi** Template · Import · Tambah Soal · Refresh · Edit · Hapus · batalkan · Hapus terpilih · Ya, hapus · Ya, hapus semua · Batal · Simpan · Tambah Opsi · Tutup · Download Template .xlsx
- **Modal / dialog** Hapus soal ini? · Hapus {size} soal terpilih? — Aksi ini menghapus semua soal yang dicentang di halaman ini. Tindakan tidak bisa dibatalkan dari UI. · Bank soal ditampilkan ke kandidat sebagai Bagian 1-4 (nama kategori disembunyikan).
- **Field form & filter** Cari teks soal... · pilih grup · Posisi · Kategori · Teks Pertanyaan * · Sub-kategori Big Five · Reverse-scored · Sub-kategori DISC · Teks opsi... · Skor · Placeholder / Hint jawaban · Urutan (order) · Aktif — ikut ditampilkan ke kandidat · File .xlsx *
- **Navigasi ke halaman lain** `/loker-management/questions`

**B2B · REKRUTMEN › Pelamar Loker** · `/loker-management/submissions`

- **Tombol / aksi** Refresh · Lihat detail · Hapus · Ya, hapus · Tutup · Update Remark / Re-send Email · Update Manual jadi LOLOS · Batal · Konfirmasi Update jadi LOLOS
- **Modal / dialog** Hapus data pelamar? · Update Manual: Kandidat LOLOS — Override verdict untuk {[disembunyikan]}. Remark WAJIB — ditampilkan di email "Selamat" yang dikirim ke kandidat.
- **Field form & filter** Cari nama, email, atau WhatsApp... · Remark HR * (dikirim ke kandidat) / · min
- **Kolom tabel** Pelamar · Posisi · Kontak · Gaji Diharapkan · ID Loker · Status · Hasil · Big Five · SJT · Submit · Aksi · Key · Dimensi · Soal · Max · Fokus


<a id="menu-3"></a>

## 03 · Shift & Penugasan

**SDM.** Tetapkan pola shift, istirahat, hari kerja dan pengganti. [Buka layar](../../web/index.html#/17/3)

**Alur status** Draf → Ditetapkan → Aktif  
**Aturan bisnis yang dirancang** Satu karyawan tidak memiliki jadwal kerja tumpang tindih.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Karyawan | Mencatat karyawan yang dipakai shift & penugasan saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Shift | Mencatat shift yang dipakai shift & penugasan saat data ditinjau dan diteruskan. | Teks | Wajib | Pagi |
| Jam masuk | Mencatat jam masuk yang dipakai shift & penugasan saat data ditinjau dan diteruskan. | Teks | Wajib | 08.00 |
| Jam pulang | Mencatat jam pulang yang dipakai shift & penugasan saat data ditinjau dan diteruskan. | Teks | Wajib | 16.00 |
| Istirahat menit | Besaran istirahat menit untuk shift & penugasan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 60 |
| Efektif | Tanggal efektif dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |

### Acuan backoffice PCI

**B2B · PRESENSI KARYAWAN › Assignment Shift** · `/attendance/assignments`

- **Tombol / aksi** Refresh · Assignment Baru · Preview jadwal 30 hari · Edit · Hapus · Batal · Simpan · Tambah Hari · Hapus hari · + Tambah istirahat · Tambah Override · Ya, hapus
- **Modal / dialog** Hapus assignment?
- **Field form & filter** Karyawan * · Nama Assignment · Berlaku Dari · Berlaku Sampai · Priority · Aktif · Mode Pola Rotasi · Tanggal Patokan (Senin minggu-0) · Hari · Shift · Istirahat Siang · Tanggal · Catatan
- **Kolom tabel** Karyawan · Nama Assignment · Berlaku · Priority · Pola Mingguan · Override · Status · Aksi · Tanggal · Hari · Shift · Istirahat · Sumber

**B2B · PRESENSI KARYAWAN › Shift Kerja** · `/attendance/shifts`

- **Tombol / aksi** Tambah Shift · Refresh · Edit · Hapus · Batal · Simpan · Tambah Break · Hapus break · Ya, hapus
- **Modal / dialog** Hapus shift?
- **Field form & filter** Nama Shift * · Jam Masuk * · Jam Pulang * · Toleransi Terlambat (menit) · Toleransi Pulang Cepat (menit) · Absen Lebih Awal (menit sebelum jam masuk) · Batas Absen Telat (menit setelah jam masuk) · Warna · Shift aktif · Nama · Mulai · Selesai · Grace Mulai (menit) · Grace Selesai (menit)

**B2B · APPROVAL KARYAWAN › Monitor Shift** · `/hris/shift-monitor`

- **Tombol / aksi** Bulan sebelumnya · Bulan selanjutnya · Kembali
- **Kolom tabel** Karyawan
- **Navigasi ke halaman lain** `/hris/dashboard`


<a id="menu-4"></a>

## 04 · Presensi & Koreksi

**SDM.** Periksa tap perangkat, log manual, log invalid dan rekap harian. [Buka layar](../../web/index.html#/17/4)

**Alur status** Tercatat → Diperiksa → Disahkan  
**Aturan bisnis yang dirancang** Koreksi menyimpan waktu asal dan penyetuju sebelum payroll.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Karyawan | Mencatat karyawan yang dipakai presensi & koreksi saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Tanggal | Tanggal tanggal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-12 |
| Perangkat | Mencatat perangkat yang dipakai presensi & koreksi saat data ditinjau dan diteruskan. | Teks | Wajib | DT-21MK demo |
| Masuk | Mencatat masuk yang dipakai presensi & koreksi saat data ditinjau dan diteruskan. | Teks | Wajib | 08.03 |
| Pulang | Mencatat pulang yang dipakai presensi & koreksi saat data ditinjau dan diteruskan. | Teks | Wajib | 16.05 |
| Alasan koreksi | Mencatat alasan koreksi yang dipakai presensi & koreksi saat data ditinjau dan diteruskan. | Teks | Wajib | Tap manual |

### Acuan backoffice PCI

**B2B · PRESENSI KARYAWAN › Perangkat Absensi** · `/attendance/devices`

- **Tombol / aksi** Tambah Device · Refresh · Salin URL · Test koneksi · Simulasi tap · Edit · Hapus · Batal · Simpan · Buat Log · Ya, hapus
- **Modal / dialog** Simulasi Tap — {name} — Buat 1 log tap fake untuk uji UI (device fisik belum ada / QA). · Hapus device?
- **Field form & filter** Nama Device * · Serial * · Brand · Model · Lokasi · Connector * · Host / IP (opsional) · Port (opsional) · API Key (shared secret webhook) · Cloud Token (kalau pakai Fingerspot Cloud) · Cloud Device ID · Firmware · Device aktif · PIN Karyawan * · Jenis Event
- **Kolom tabel** Nama / Model · Serial · Connector · Webhook · Terakhir Sync · Status · Aksi

**B2B · PRESENSI KARYAWAN › Log Presensi** · `/attendance/logs`

- **Tombol / aksi** Log Manual · Refresh · Hapus log · Batal · Simpan · Ya, hapus
- **Modal / dialog** Log Manual — Tambah log absensi manual (koreksi, backfill, mesin offline). · Hapus log? — Log akan dihapus dari histori. Data mentah masih ada di device — bisa di-import ulang.
- **Field form & filter** Dari · Sampai · Karyawan · Device · Event · Karyawan * · Waktu Tap * · Metode Verifikasi · Catatan
- **Kolom tabel** Foto · Waktu · Karyawan · Event · Verifikasi · Device · Sumber · Aksi

**B2B · PRESENSI KARYAWAN › Log Invalid** · `/attendance/pending-logs`

- **Tombol / aksi** Refresh · Hapus Log Permanen · Batal pilih · Ya, Hapus Permanen · Ya, Hapus {size} Log · Link Karyawan · Convert · Abaikan · Hapus permanen · Batal · Link
- **Modal / dialog** Hapus 1 log PERMANEN? · Hapus {size} log PERMANEN? — Semua {size} log yang dipilih akan dihapus dari database. Tindakan ini TIDAK BISA dibatalkan. Yakin? · Convert ke Log Valid · Abaikan Log Ini? · Link PIN "{[disembunyikan]}" ke Karyawan
- **Field form & filter** Status · Karyawan · Dari · Sampai · Semua {length} terpilih · Event Type · Jam Absen · Catatan (opsional) · Alasan (opsional)

**B2B · PRESENSI KARYAWAN › Performa Presensi** · `/attendance/performance`

- **Tombol / aksi** Refresh
- **Field form & filter** Dari · Sampai · Departemen · Urutkan
- **Kolom tabel** Karyawan · Hadir / Jadwal · Lebih Awal · Tepat Waktu · Terlambat · Total Telat · Tanpa Kabar · Kehadiran · Ketepatan

**B2B · PRESENSI KARYAWAN › Rekap Harian** · `/attendance/summary`

- **Tombol / aksi** Export CSV · Refresh
- **Field form & filter** Dari · Sampai · Departemen · Karyawan
- **Kolom tabel** Tanggal · Karyawan · Shift · Masuk · Pulang · Terlambat · Pulang Cepat · Kerja · Istirahat · Lebih / Missing · Status

**B2B · APPROVAL KARYAWAN › Koreksi Absensi** · `/hris/koreksi`

- **Tombol / aksi** Tolak · Setujui · Batal · Setujui / Tolak · Kembali · Tutup
- **Modal / dialog** Setujui koreksi absensi? · Tolak koreksi absensi?
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Presensi Karyawan** · `/hris/presensi`

- **Tombol / aksi** Reset · Kembali
- **Navigasi ke halaman lain** `/hris/dashboard`


<a id="menu-5"></a>

## 05 · Izin, Lembur & Kasbon

**SDM.** Alirkan pengajuan karyawan kepada atasan dan finance. [Buka layar](../../web/index.html#/17/5)

**Alur status** Draf → Diajukan → Disetujui  
**Aturan bisnis yang dirancang** Kasbon disetujui dicairkan dan dipotong sesuai jadwal.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Karyawan | Mencatat karyawan yang dipakai izin, lembur & kasbon saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Izin / Sakit / Lembur / Tukar shift / Kasbon |
| Tanggal | Tanggal tanggal dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-14 |
| Durasi jam | Besaran durasi jam untuk izin, lembur & kasbon. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Kasbon | Nilai kasbon dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 0 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Tambahan shift |
| Penyetuju | Peran atau petugas yang berhak mengambil keputusan pada tahap tinjauan. | Teks | Wajib | Supervisor |

**Keputusan alternatif** Diajukan → Ditolak. Setiap keputusan mencatat alasan ke riwayat.

### Acuan backoffice PCI

**B2B · APPROVAL KARYAWAN › Izin Libur** · `/hris/izin`

- **Tombol / aksi** Tolak · Setujui · Batal · Setujui / Tolak · Kembali · Tutup
- **Modal / dialog** Setujui pengajuan izin? · Tolak pengajuan izin?
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Kasbon** · `/hris/kasbon`

- **Tombol / aksi** Tolak · Setujui · Cairkan · Batal · Tandai Dicairkan · Setujui / Tolak · Tutup · Kembali
- **Modal / dialog** Setujui kasbon {employee}? · Tolak kasbon {employee}? · Cairkan kasbon {employee}?
- **Field form & filter** Contoh: Transfer BCA a/n xxx, cash via kasir, dll.
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Lembur** · `/hris/lembur`

- **Tombol / aksi** Tolak · Setujui · Batal · Setujui / Tolak · Kembali · Tutup
- **Modal / dialog** Tolak pengajuan lembur?
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Mangkir Karyawan** · `/hris/mangkir`

- **Tombol / aksi** Batalkan pemaafan · Maafkan · Batal · Tutup · Kembali
- **Modal / dialog** Maafkan mangkir {name}
- **Field form & filter** Contoh: Sakit mendadak, lupa tap, motor mogok, dll.
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Izin Sakit** · `/hris/sakit`

- **Tombol / aksi** Setting Kuota · Tolak · Setuju · Batal · Simpan · Setujui / Tolak · Tutup · Kembali
- **Modal / dialog** Setting Kuota Izin Sakit
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Tukar Hari Kerja** · `/hris/tukar-hari`

- **Tombol / aksi** Tandai ACC · Kembali
- **Navigasi ke halaman lain** `/hris/dashboard`

**B2B · APPROVAL KARYAWAN › Tukar Shift** · `/hris/tukar-shift`

- **Tombol / aksi** Kembali
- **Navigasi ke halaman lain** `/hris/dashboard`


<a id="menu-6"></a>

## 06 · Komponen & Aturan Gaji

**Penggajian.** Versikan gaji pokok, tunjangan, potongan telat dan lembur. [Buka layar](../../web/index.html#/17/6)

**Alur status** Draf → Disetujui → Aktif  
**Aturan bisnis yang dirancang** Perubahan aturan sesudah payroll dikunci masuk periode baru.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Komponen | Mencatat komponen yang dipakai komponen & aturan gaji saat data ditinjau dan diteruskan. | Teks | Wajib | Tunjangan makan |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Penambah / Pengurang |
| Dasar | Menentukan dasar yang berlaku pada komponen & aturan gaji. Pilih satu nilai dari daftar. | Pilihan | Wajib | Hari hadir / Jam kerja / Nilai tetap |
| Tarif | Nilai tarif dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |
| Berlaku | Tanggal berlaku dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-01 |

### Acuan backoffice PCI

**B2B · PENGGAJIAN & INSENTIF › Aturan Telat** · `/payroll/rules`

- **Tombol / aksi** Refresh · Tambah Aturan · Edit · Hapus · Batal · Simpan · Potong dari (tunjangan makan / hari kerja). / Potong dari (gaji pokok / hari kerja). Berat — biasanya untuk telat parah. · Ya, hapus
- **Modal / dialog** Hapus aturan?
- **Field form & filter** Nama Aturan · Menit Telat Minimal · Potongan (%) · Sumber Potongan * · Catatan · Aturan aktif
- **Kolom tabel** Nama Aturan · Min. Telat (menit) · Potongan (%) · Sumber Potongan · Catatan · Status · Aksi


<a id="menu-7"></a>

## 07 · Payroll & Slip

**Penggajian.** Pratinjau payroll bulanan, THR atau ad hoc dari presensi dan aturan. [Buka layar](../../web/index.html#/17/7)

**Alur status** Draf → Ditinjau → Dikunci → Dibayar  
**Aturan bisnis yang dirancang** Run disetujui dikunci sebelum pembayaran dan penjurnalan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Run | Mencatat run yang dipakai payroll & slip saat data ditinjau dan diteruskan. | Teks | Wajib | PAY-202612 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Bulanan / THR / Ad hoc |
| Periode | Mencatat periode yang dipakai payroll & slip saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Karyawan | Mencatat karyawan yang dipakai payroll & slip saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Bruto | Nilai bruto dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 5000000 |
| Potongan | Nilai potongan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 150000 |
| Rekening | Mencatat rekening yang dipakai payroll & slip saat data ditinjau dan diteruskan. | Teks | Wajib | Rekening demo |

### Komponen slip

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Komponen · Dasar · #Kuantitas · #Penambah · #Pengurang

**Contoh** Gaji pokok · Periode bulanan · 1 · 5000000 · 0

**Keputusan alternatif** Ditinjau → Revisi · Revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

**Hasil perhitungan interaktif** Gaji bersih. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Ajukan pembayaran gaji.** Setelah status Dikunci tersimpan, buka draf Kas Keluar & Pembayaran. Mapping Karyawan → Penerima, Run → Tagihan. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**B2B · (di luar sidebar)** · `/payroll/runs/[id]`

- **Tombol / aksi** Refresh · Export · Approve & Kunci · Tandai Sudah Dibayar · Lihat rincian per hari · Adjust bonus/potongan lain · Tutup · Ya, approve sekarang · Batal · Ya, sudah dibayar · Simpan
- **Modal / dialog** Rincian Telat — {name} — Total telat {[disembunyikan]} · Total potongan {[disembunyikan]} · Tandai sudah dibayar? · Adjust — {name}
- **Field form & filter** Metode Pembayaran · Jumlah THR (Rp) · Jumlah Bonus Adhoc (Rp) · Bonus Lain (Rp) · Potongan Lain (Rp) · Catatan Adjust
- **Kolom tabel** Karyawan · Bank · Pokok · Makan · THR · Adhoc · Telat · Insentif · +[disembunyikan] Lain · Net · Transfer · Aksi · Tanggal · Aturan · Sumber · Potong (Rp)
- **Navigasi ke halaman lain** `/payroll/runs`

**B2B · PENGGAJIAN & INSENTIF › Penggajian (Runs)** · `/payroll/runs`

- **Tombol / aksi** Refresh · Buat Penggajian · Hapus draft · Batal · Preview · Simpan sebagai Draft · Ya, simpan draft · Ya, hapus
- **Modal / dialog** Buat Penggajian Baru — Isi periode + tipe, klik Preview untuk cek angka, lalu Simpan sebagai draft. · Simpan penggajian sebagai draft? — Item per karyawan akan digenerate berdasarkan preview. Kamu masih bisa adjust dan cek ulang sebelum Approve. · Hapus draft run?
- **Field form & filter** Tipe Penggajian · Periode Mulai · Periode Selesai · Hari Kerja / Bulan · Judul (opsional) · Catatan (opsional)
- **Kolom tabel** No. Run · Tipe · Periode · Total Bersih · Potongan · Status · Aksi · Karyawan · Pokok · Makan · Potongan Telat · Insentif · + Bonus Tambahan · - Potongan Tambahan · Catatan · Net


<a id="menu-8"></a>

## 08 · Insentif & Pencapaian

**Penggajian.** Hitung pencapaian unit produksi atau penjualan terhadap tier program. [Buka layar](../../web/index.html#/17/8)

**Alur status** Draf → Dihitung → Disetujui  
**Aturan bisnis yang dirancang** Kuantitas berasal dari invoice atau hasil produksi yang memenuhi syarat.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Program | Mencatat program yang dipakai insentif & pencapaian saat data ditinjau dan diteruskan. | Teks | Wajib | Target cetak DTF |
| Karyawan | Mencatat karyawan yang dipakai insentif & pencapaian saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Kategori | Mencatat kategori yang dipakai insentif & pencapaian saat data ditinjau dan diteruskan. | Teks | Wajib | DTF |
| Target meter | Besaran target meter untuk insentif & pencapaian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 500 |
| Aktual meter | Besaran aktual meter untuk insentif & pencapaian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 540 |
| Tarif insentif | Nilai tarif insentif dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 250 |

### Acuan backoffice PCI

**B2B · PENGGAJIAN & INSENTIF › Pencapaian Insentif** · `/incentive/achievements`

- **Tombol / aksi** Refresh · Export
- **Field form & filter** Periode · Program
- **Kolom tabel** Karyawan · Program · Capaian · Tier · Bonus

**B2B · PENGGAJIAN & INSENTIF › Program Insentif** · `/incentive/programs`

- **Tombol / aksi** Refresh · Buat Program · Batal · Simpan · Tier · Hapus tier · Ya, hapus
- **Modal / dialog** Hapus program?
- **Field form & filter** Nama Program · Kategori Invoice · Deskripsi · Field Quantity · Unit · Periode · Stacking bonus · Bronze / Silver / Gold · · {department} · Program aktif

**TCA · KARYAWAN › Performa Saya** · `/performance`

- **Tombol / aksi** Refresh
- **Kolom tabel** Program · Periode · Capaian · Tier · Bonus


<a id="menu-9"></a>

## 09 · Matriks Keterampilan

**Kapasitas tenaga kerja.** Petakan operator yang memenuhi syarat per mesin dan proses cetak. [Buka layar](../../web/index.html#/17/9)

**Alur status** Diajukan → Dinilai → Disahkan  
**Aturan bisnis yang dirancang** Penempatan operator mempertimbangkan kompetensi yang masih berlaku.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Karyawan | Mencatat karyawan yang dipakai matriks keterampilan saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| Stasiun | Mencatat stasiun yang dipakai matriks keterampilan saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| Kompetensi | Mencatat kompetensi yang dipakai matriks keterampilan saat data ditinjau dan diteruskan. | Teks | Wajib | Setting film PET |
| Level | Menentukan level yang berlaku pada matriks keterampilan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Mandiri / Pendampingan / Pelatih |
| Penilai | Mencatat penilai yang dipakai matriks keterampilan saat data ditinjau dan diteruskan. | Teks | Wajib | Supervisor |
| Tinjau ulang | Tanggal tinjau ulang dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2027-03-01 |

<a id="menu-10"></a>

## 10 · Distribusi Upah ke SPK

**Kapasitas tenaga kerja.** Alokasikan jam operator ke pekerjaan untuk biaya tenaga kerja aktual. [Buka layar](../../web/index.html#/17/10)

**Alur status** Dicatat → Diperiksa → Dialokasikan  
**Aturan bisnis yang dirancang** Jam yang dialokasikan tidak melampaui jam produktif periode.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Karyawan | Mencatat karyawan yang dipakai distribusi upah ke spk saat data ditinjau dan diteruskan. | Teks | Wajib | EMP-012 |
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Jam langsung | Besaran jam langsung untuk distribusi upah ke spk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Tarif per jam | Nilai tarif per jam dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |
| Periode | Mencatat periode yang dipakai distribusi upah ke spk saat data ditinjau dan diteruskan. | Teks | Wajib | 2026-12 |
| Pusat biaya | Mencatat pusat biaya yang dipakai distribusi upah ke spk saat data ditinjau dan diteruskan. | Teks | Wajib | Workshop |

**Hasil perhitungan interaktif** Biaya tenaga kerja langsung. Nilai diperbarui saat field sumber berubah.
