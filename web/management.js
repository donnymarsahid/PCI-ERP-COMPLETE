define(
  1,
  `>Organisasi
Perusahaan & Brand|Pisahkan entitas hukum dan brand dagang untuk pelaporan gabungan.|Entitas=PT Pusat Cetak Indonesia;Nama brand=PCI;Kode brand=PCI;Penanggung jawab=Owner;Model bisnis=Hybrid~B2B~B2C|Satu order mencatat entitas dan brand pemilik penjualan.|Draf>Aktif>Arsip
Cabang & Unit Kerja|Susun cabang, workshop, toko dan unit biaya yang melayani beberapa brand.|Kode cabang=BG;Nama cabang=Bungur;Jenis=Workshop~Toko~Kantor;Kota=Jakarta Pusat;Pusat biaya=Produksi;Zona waktu=Asia/Jakarta|Brand dan cabang dipilih terpisah pada transaksi.|Draf>Aktif>Arsip
Kanal & Merchant|Hubungkan akun toko, POS atau portal corporate ke brand pemilik.|Merchant=TCA-Demo;Kanal=Website~Marketplace~POS~B2B langsung;Pemilik toko=Tinggal Cetak Aja;Gudang pemenuhan=Bungur;Kode settlement=STL-TCA|Setiap merchant memiliki pemetaan brand dan gudang.|Draf>Terverifikasi>Aktif
>Akses & referensi
Pengguna & Peran|Tetapkan peran, lingkup brand dan cabang serta izin melihat HPP.|Pengguna=Rani Demo;Peran=Sales~Owner~Gudang~Finance;Cakupan brand=PCI;Cakupan cabang=Bungur;Akses HPP=Tidak~Ya|Pemeriksaan izin dilakukan lagi pada API produksi.|Diundang>Aktif>Nonaktif
Nomor & Dokumen|Atur pola nomor dokumen, periode reset dan penghitung.|Dokumen=SPK~PO~Invoice~Quotation;Prefiks=SPK;Pola periode=Bulanan~Tahunan;#Nomor berikutnya=129;Panjang nomor=4 digit|Nomor final harus unik walau transaksi berjalan bersamaan.|Draf>Aktif>Arsip
Referensi & Kategori|Standarkan kategori, subkategori, satuan dan relasi produk.|Jenis referensi=Kategori produk~Satuan~Wilayah;Kode=APP;Nama=Apparel;Induk=Produk;Subkategori=Kaos|Referensi yang sudah digunakan diarsipkan untuk menjaga histori.|Draf>Aktif>Arsip`,
);

define(
  17,
  `>SDM
Karyawan & Penempatan|Kelola identitas kerja, unit, supervisor dan status kontrak.|NIK=EMP-012;Nama karyawan=Bima Demo;Jabatan=Operator DTF;Unit=Produksi;Atasan=Supervisor cetak;@Mulai kerja=2026-12-01|Riwayat penempatan dipertahankan saat pindah unit.|Draf>Aktif>Nonaktif
Rekrutmen & Seleksi|Susun lowongan, tautan lamaran, tes dan keputusan seleksi.|Posisi=Operator press;Pelamar=Pelamar contoh;Tahap seleksi=Administrasi~Tes~Wawancara;Paket tes=DISC~Big Five~SJT~Matematika;#Skor=80;Keputusan=Lanjut~Tahan~Tolak|Hasil tes hanya terlihat oleh petugas seleksi berwenang.|Terdaftar>Dise leksi>Ditetapkan
Shift & Penugasan|Tetapkan pola shift, istirahat, hari kerja dan pengganti.|Karyawan=EMP-012;Shift=Pagi;Jam masuk=08.00;Jam pulang=16.00;#Istirahat menit=60;@Efektif=2026-12-01|Satu karyawan tidak memiliki jadwal kerja tumpang tindih.|Draf>Ditetapkan>Aktif
Presensi & Koreksi|Periksa tap perangkat, log manual, log invalid dan rekap harian.|Karyawan=EMP-012;@Tanggal=2026-12-12;Perangkat=DT-21MK demo;Masuk=08.03;Pulang=16.05;Alasan koreksi=Tap manual|Koreksi menyimpan waktu asal dan penyetuju sebelum payroll.|Tercatat>Diperiksa>Disahkan
Izin, Lembur & Kasbon|Alirkan pengajuan karyawan kepada atasan dan finance.|Karyawan=EMP-012;Jenis=Izin~Sakit~Lembur~Tukar shift~Kasbon;@Tanggal=2026-12-14;#Durasi jam=2;₨Kasbon=0;Alasan=Tambahan shift;Penyetuju=Supervisor|Kasbon disetujui dicairkan dan dipotong sesuai jadwal.|Draf>Diajukan>Disetujui
>Penggajian
Komponen & Aturan Gaji|Versikan gaji pokok, tunjangan, potongan telat dan lembur.|Komponen=Tunjangan makan;Jenis=Penambah~Pengurang;Dasar=Hari hadir~Jam kerja~Nilai tetap;₨Tarif=25000;@Berlaku=2026-12-01|Perubahan aturan sesudah payroll dikunci masuk periode baru.|Draf>Disetujui>Aktif
Payroll & Slip|Pratinjau payroll bulanan, THR atau ad hoc dari presensi dan aturan.|Run=PAY-202612;Jenis=Bulanan~THR~Ad hoc;Periode=2026-12;Karyawan=EMP-012;₨Bruto=5000000;₨Potongan=150000;Rekening=Rekening demo|Run disetujui dikunci sebelum pembayaran dan penjurnalan.|Draf>Ditinjau>Dikunci>Dibayar
Insentif & Pencapaian|Hitung pencapaian unit produksi atau penjualan terhadap tier program.|Program=Target cetak DTF;Karyawan=EMP-012;Kategori=DTF;#Target meter=500;#Aktual meter=540;₨Tarif insentif=250|Kuantitas berasal dari invoice atau hasil produksi yang memenuhi syarat.|Draf>Dihitung>Disetujui`,
);

define(
  18,
  `>Aset
Register Aset|Catat mesin DTF, heat press atau peralatan beserta nilai dan lokasi.|Nomor aset=AST-DTF01;Nama aset=Printer DTF;Nomor seri=SN-DEMO-01;Lokasi=Workshop Bungur;@Perolehan=2026-01-01;₨Nilai perolehan=120000000|Nomor seri dan lokasi mendukung pelacakan aset fisik.|Draf>Digunakan>Dinonaktifkan
Penempatan & Mutasi|Lacak perubahan lokasi mesin atau pemegang aset.|Aset=AST-DTF01;Lokasi awal=Zona A;Lokasi baru=Zona B;Penerima=Bima;@Tanggal pindah=2026-12-14|Serah terima menentukan lokasi aktif aset.|Diajukan>Disetujui>Diterima
>Pemeliharaan
Jadwal Preventif|Jadwalkan pembersihan head, kalibrasi dan inspeksi berbasis waktu atau meter.|Aset=AST-DTF01;Pekerjaan=Pembersihan head;#Interval hari=7;#Interval meter=1000;@Jadwal berikut=2026-12-15;Teknisi=Raka|Slot perawatan mengurangi jam tersedia di kalender mesin.|Rencana>Terjadwal>Selesai
Tiket Servis & Downtime|Tetapkan prioritas gangguan, komponen, biaya dan waktu pemulihan.|Tiket=MNT-001;Aset=AST-DTF01;Gangguan=Nozzle tersumbat;#Downtime menit=45;Sparepart=Damper;₨Biaya servis=150000|Catat uji fungsi sebelum mesin kembali tersedia.|Dilaporkan>Diperbaiki>Diuji>Ditutup
Penyusutan & Pelepasan|Susun dasar penyusutan dan pencatatan penghentian aset.|Aset=AST-DTF01;₨Biaya perolehan=120000000;₨Nilai residu=12000000;#Umur bulan=60;Metode=Garis lurus;Periode=2026-12|Dasar penyusutan dikurangi residu sebelum dibagi umur manfaat.|Draf>Ditinjau>Diposting`,
);

define(
  20,
  `>Kinerja
Ringkasan Owner|Tinjau omzet, backlog, piutang dan margin lintas brand dan cabang.|Periode=Desember 2026;Indikator=Omzet~Margin~Backlog~Piutang;Dimensi=Brand~Cabang~Kanal;Pembanding=Bulan lalu;Sumber=Invoice terbit|Agregasi mengikuti cakupan dan definisi indikator yang dipilih.|Draf>Dihitung>Ditinjau
Target & Indikator|Tetapkan definisi KPI dan ambang eskalasi per pemilik.|KPI=Ketepatan kirim;%Target=95;%Ambang perhatian=90;Pemilik=Logistik;Periode=Bulanan;Sumber=POD|Satuan dan pembilang KPI dicatat agar konsisten antarperiode.|Draf>Disetujui>Aktif
>Pusat kontrol
Kotak Persetujuan|Prioritaskan keputusan harga, pembelian, refund dan biaya.|Pengajuan=APR-001;Jenis=Harga~Pembelian~Refund~Biaya;Dokumen=DTF-v3;Pemohon=Pengelola katalog;₨Nilai=25000;Penyetuju=Owner;Alasan=Versi harga baru|Keputusan menyimpan versi dokumen, aktor dan waktunya.|Menunggu>Ditinjau>Disetujui
Peringatan & Tindak Lanjut|Distribusikan kasus order terlambat, stok rendah dan invoice jatuh tempo.|Kasus=ALT-001;Sumber=SPK-0128;Jenis=Tenggat~Stok minimum~Piutang;Prioritas=Tinggi~Normal;PIC=Planner;@Batas tindak lanjut=2026-12-14|Tutup peringatan setelah hasil penanganan dicatat.|Terbuka>Ditangani>Ditutup
Audit & Riwayat|Telusuri perubahan nilai, aktor, dokumen dan alasan revisi.|Peristiwa=Perubahan harga;Dokumen=DTF-v3;Aktor=Caesar demo;Nilai awal=24000;Nilai baru=25000;Alasan=Biaya bahan|Log produksi dibuat sistem dan bersifat append-only.|Tercatat>Ditinjau
Laporan & Ekspor|Susun parameter laporan berkala untuk pemilik unit.|Laporan=Margin per brand;Periode=2026-12;Dimensi=Brand dan kanal;Format=CSV~PDF;Penerima internal=Owner;Frekuensi=Bulanan~Mingguan|Cakupan laporan mengikuti akses penerima.|Draf>Disiapkan>Ditinjau`,
);
