define(
  1,
  `>Tata kelola data
Matriks Brand, Cabang & Kanal|Atur kombinasi yang diizinkan untuk penjualan dan pemenuhan lintas unit.|Brand penjual=Tinggal Cetak Aja;Cabang penjual=Toko demo;Kanal=Marketplace;Cabang pemenuh=Bungur;Gudang asal=Gudang pusat;Pemilik pendapatan=Tinggal Cetak Aja|Dokumen menyimpan unit penjual dan pelaksana secara terpisah untuk konsolidasi.|Draf>Ditinjau>Aktif
Duplikat & Penyatuan Master|Tinjau pasangan SKU atau kontak yang serupa sebelum menetapkan identitas utama.|Jenis master=Pelanggan~Produk;ID utama=CUS-001;ID kandidat=CUS-019;Dasar cocok=Kontak dan nama;Keputusan=Tahan~Satukan~Pisahkan;Pemeriksa=Administrator|Simpan alias ID asal dan referensi transaksi setelah penggabungan.|Terdeteksi>Ditinjau>Diselesaikan`,
);

define(
  4,
  `>Operasi omnichannel
Pemetaan Listing & Varian|Petakan beberapa listing serta paket promosi ke SKU internal per toko.|Toko=TCA contoh;ID listing=LIST-100;ID varian kanal=BLK-M;SKU induk=KCS-DTF;SKU pemenuhan=KCS-HTM-M-A4;#Isi per paket=1|Kunci toko, listing dan varian kanal harus unik.|Draf>Diperiksa>Aktif
Antrean Sinkronisasi Order|Tinjau impor duplikat, perubahan status kanal, dan order yang gagal dicocokkan.|Toko=TCA contoh;Order eksternal=EXT-001;ID event=EVT-202612-01;Jenis=Order masuk~Pembatalan~Perubahan alamat;Hasil pemetaan=Perlu tinjau~Cocok;#Percobaan=1|Satu event berhasil diterapkan satu kali per akun toko.|Diterima>Ditinjau>Diproses
Pemenuhan Terpisah|Pecah satu order menjadi kiriman toko, workshop internal dan vendor langsung.|Order=SO-0128;Baris=DTF-MTR;Lokasi pemenuh=Bungur;Mode=Internal~Dropship vendor~Ambil di toko;#Jumlah alokasi=25;Grup kiriman=SPLIT-A|Total alokasi seluruh grup dibatasi sisa kuantitas order.|Draf>Dialokasikan>Dilepas`,
);

define(
  5,
  `>Standar pracetak
Gang Sheet & Nesting|Susun beberapa artwork pada satu roll dengan identitas tiap order tetap terlacak.|Sheet=GS-001;Artwork=ART-128;SPK=SPK-0128;#Lebar efektif cm=58;#Lebar artwork cm=18;#Tinggi artwork cm=25;#Salinan=12;#Celah cm=0.5|Lebar desain dan celah harus muat pada media efektif.|Draf>Disusun>Diverifikasi
Sampel Warna & Toleransi|Rekam sampel fisik, profil mesin dan keputusan pelanggan untuk produksi ulang.|Sampel=SW-128;Proof=PRF-128;Media=Cotton Combed 24s;Profil mesin=DTF-01-PET;Acuan warna=Sampel pelanggan;Keputusan=Menunggu~Terima~Revisi|Perubahan bahan atau profil cetak memicu pemeriksaan ulang sampel.|Disiapkan>Dikirim>Diputuskan`,
);

define(
  6,
  `>Kontrol pesanan
Pecah & Gabung Batch|Pisahkan satu SPK menurut ukuran, lini, atau jadwal pengiriman parsial.|SPK induk=SPK-0127;Batch anak=BT-127A;Varian=Jersey M;#Target induk=24;#Alokasi batch=12;Lini=Sublimasi|Jumlah batch anak kumulatif harus sesuai target induk.|Draf>Dialokasikan>Dirilis
Perubahan Order Berjalan|Tinjau dampak perubahan kuantitas, desain atau tanggal sesudah SPK terbit.|SPK=SPK-0128;Pemohon=Sales;Perubahan=Tambahan 5 meter;Dampak bahan=Film PET 5 meter;₨Biaya tambahan=100000;Keputusan=Menunggu~Terima~Tolak|Catat persetujuan pelanggan dan rilis revisi instruksi operator.|Diajukan>Dianalisis>Diputuskan`,
);

define(
  7,
  `>Teknik & bahan
Spunbond & Produk Tas|Kendalikan ukuran pola, potong bahan, cetak sisi dan pemeriksaan jahitan.|SPK=SPK-0126;Bahan=Spunbond HLS;#Gramasi gsm=75;Ukuran tas=30 × 40 cm;Pegangan=Jahit silang;Sisi logo=Depan;#Jumlah pcs=100|Sampel bentuk dan posisi cetak disetujui sebelum produksi massal.|Pola>Potong>Cetak>Jahit>Siap QC
Produksi Kemasan & Kertas|Atur ukuran plano, layout, lipat, potong dan finishing cetak kertas.|SPK=SPK-K001;Produk=Kalender meja;Bahan=Art carton;#Gramasi gsm=260;#Isi per plano=4;#Eksemplar=100;Finishing=Laminasi doff|Hitung kebutuhan plano dan waste setting per batch.|Layout>Cetak>Finishing>Siap QC`,
);

define(
  8,
  `>Janji kirim
Estimasi Tanggal Siap|Tentukan tanggal janji pelanggan berdasarkan antrean, bahan dan lead time vendor.|Order=SO-0127;@Bahan siap=2026-12-13;@Slot mesin=2026-12-14;@Vendor siap=2026-12-15;#Durasi finishing hari=1;#Transit hari=2|Tanggal siap paling awal mengikuti kendala terakhir dan durasi lanjutan.|Usulan>Diperiksa>Dikonfirmasi
Reservasi Slot Prioritas|Pesan kapasitas untuk order korporat atau pekerjaan ulang dengan batas kedaluwarsa.|Order=SO-0128;Mesin=DTF-01;@Tanggal slot=2026-12-14;#Menit dipesan=75;@Batas konfirmasi=2026-12-13;Alasan=PO korporat|Reservasi kedaluwarsa melepaskan kapasitas untuk order lain.|Ditahan>Dikonfirmasi>Dialokasikan`,
);

define(
  9,
  `>Pengawasan mitra
Bukti Kerja & Progres Vendor|Periksa bukti tahap maklon dan kuantitas selesai sebelum barang kembali.|Maklon=SUB-001;Milestone=Jahit selesai;#Target=24;#Selesai=20;Bukti=jahit-batch-01.jpg;@Estimasi kembali=2026-12-15|Progres parsial tidak menambah stok fisik workshop.|Dilaporkan>Ditinjau>Dikonfirmasi
Dropship ke Pelanggan|Lacak kirim langsung vendor tanpa membuat penerimaan gudang fiktif.|Vendor=VND-01;Order=SO-0127;Alamat tujuan=Alamat pelanggan demo;Surat jalan vendor=SJ-V001;Resi=RES-V001;Bukti terima=POD-V001|Bukti terima menjadi dasar penyelesaian order dropship.|Diperintahkan>Dikirim>Diterima`,
);

define(
  10,
  `>Pengendalian belanja
Anggaran & Otorisasi PO|Bandingkan permintaan dengan anggaran pusat biaya dan jenjang persetujuan.|PR=PR-010;Pusat biaya=Workshop;₨Anggaran tersedia=5000000;₨Komitmen baru=4250000;Penyetuju=Owner;Alasan=Pengadaan media|Selisih terhadap anggaran menentukan eskalasi sebelum PO dikirim.|Diajukan>Ditinjau>Diputuskan
Backorder Pemasok|Pantau sisa PO setelah penerimaan sebagian dan penggantian jadwal.|PO=PO-V010;Bahan=Film PET;#Dipesan=5;#Diterima=3;#Dibatalkan=0;@Janji sisa=2026-12-17|Sisa terbuka memperhitungkan jumlah diterima dan dibatalkan.|Terbuka>Dikonfirmasi>Ditutup`,
);

define(
  11,
  `>Kendali material
Roll & Sisa Potongan|Lacak panjang tersisa per roll PET atau kain setelah pekerjaan selesai.|ID roll=ROLL-012;SKU=PET-060;#Lebar cm=60;#Panjang awal meter=100;#Terpakai meter=52;#Rusak meter=1;Bin=BG-A01|Sisa yang masih layak pakai kembali ke bin dengan identitas roll yang sama.|Dibuka>Terpakai>Dihitung
Telusur Lot & Karantina|Telusuri lot masuk hingga batch SPK dan kiriman pelanggan terdampak.|Lot=PET-012;Penerimaan=GR-010;SPK=SPK-0128;Kiriman=SJ-128;Alasan tahan=Uji daya rekat;#Jumlah ditahan=10|Lot tertahan dikeluarkan dari saldo yang boleh dialokasikan.|Dilacak>Ditahan>Diputuskan`,
);

define(
  12,
  `>Biaya mutu
Klaim Pelanggan & Bukti|Tentukan garansi cetak ulang berdasarkan foto, proof dan batch.|Tiket=TKT-012;Proof=PRF-128;Batch=BT-128;Bukti=klaim-demo.jpg;#Unit diklaim=2;Keputusan=Rework~Cetak ulang~Refund~Tolak|Keputusan klaim mencatat kriteria penerimaan dan pihak penanggung biaya.|Diterima>Diperiksa>Diputuskan
Biaya Kegagalan Mutu|Nilai biaya bahan, mesin, ulang kirim dan pemulihan dari vendor.|NCR=NCR-002;SPK asal=SPK-0128;₨Bahan pengganti=20000;₨Proses ulang=15000;₨Ongkir ulang=10000;₨Klaim vendor=5000|Biaya bersih ditautkan ke SPK asal untuk evaluasi margin.|Draf>Dihitung>Dikonfirmasi`,
);

define(
  13,
  `>Layanan pelanggan
Pengambilan di Toko|Siapkan pesanan untuk pickup dan verifikasi penerima saat serah terima.|Order=SO-0126;Lokasi ambil=Toko demo;Kode pickup=AMB-126;@Jadwal=2026-12-14;Penerima=Toko Nusa;#Koli=1|Pickup dicatat per koli dan kuantitas yang diserahkan.|Siap diambil>Diverifikasi>Diserahkan
Pengiriman Multi-Alamat|Bagi pesanan B2B ke cabang atau lokasi event penerima.|Order=SO-0128;Grup kiriman=JKT-A;Penerima=PIC Event;Kota=Jakarta;Alamat=Lokasi event demo;#Alokasi pcs=20;@Tenggat lokasi=2026-12-16|Alokasi antaralamat mengikuti kuantitas yang siap kirim.|Draf>Dialokasikan>Dikirim`,
);

define(
  14,
  `>Analisis keputusan
Internal atau Maklon|Bandingkan biaya relevan, kapasitas dan tenggat dua alternatif pemenuhan.|SKU=JRS-SUB;#Jumlah order=24;₨Internal per unit=45000;₨Maklon per unit=48000;₨Logistik maklon=50000;#Kapasitas internal unit=18|Biaya lebih rendah tetap dinilai terhadap kapasitas dan komitmen kirim.|Draf>Dibandingkan>Dipilih
Margin Settlement Kanal|Rekonsiliasi kontribusi riil setelah komisi, voucher dan ongkir marketplace.|Order eksternal=EXT-001;₨Penjualan=190000;₨HPP=120000;₨Komisi=9500;₨Voucher penjual=5000;₨Subsidi ongkir=3000|Subsidi platform dan subsidi penjual dicatat terpisah pada settlement.|Diimpor>Dihitung>Ditinjau`,
);

define(
  15,
  `>Kontrol transaksi
Aturan Jurnal Otomatis|Petakan peristiwa operasional ke pasangan akun dan dimensi laporan.|Peristiwa=Pengiriman order;Akun debit=5101 HPP;Akun kredit=1301 Persediaan;Dimensi=Brand penjual;Referensi=SPK dan surat jalan;Versi=v1|Satu peristiwa diposting sekali menggunakan referensi sumber.|Draf>Diuji>Aktif
Rekonsiliasi Antarunit|Cocokkan tagihan dan biaya antara unit penjual dan pelaksana.|Unit penjual=TCA;Unit pelaksana=PCI;Order=SO-0127;₨Tagihan internal=300000;₨Biaya tercatat=300000;Periode=2026-12|Eliminasi dilakukan sesuai struktur entitas yang disahkan finance.|Terbuka>Dicocokkan>Direkonsiliasi`,
);

define(
  16,
  `>Risiko & proyeksi
Limit Kredit Pelanggan|Tinjau eksposur pelanggan B2B sebelum order termin diproses.|Pelanggan=PT Maju Contoh;₨Limit=10000000;₨Saldo piutang=6500000;₨Order belum ditagih=1500000;₨Order baru=1250000;Penyetuju=Finance lead|Order di atas sisa limit memerlukan keputusan finance.|Draf>Ditinjau>Diputuskan
Proyeksi Kas|Susun posisi kas berdasarkan rencana penerimaan, bayar pemasok dan payroll.|Periode=Minggu 3 Desember;₨Saldo awal=20000000;₨Penerimaan=5000000;₨Bayar vendor=4250000;₨Payroll=3000000;₨Biaya lain=1000000|Pisahkan rencana kas dari mutasi bank yang telah terjadi.|Draf>Dihitung>Ditinjau`,
);

define(
  17,
  `>Kapasitas tenaga kerja
Matriks Keterampilan|Petakan operator yang memenuhi syarat per mesin dan proses cetak.|Karyawan=EMP-012;Stasiun=DTF-01;Kompetensi=Setting film PET;Level=Mandiri~Pendampingan~Pelatih;Penilai=Supervisor;@Tinjau ulang=2027-03-01|Penempatan operator mempertimbangkan kompetensi yang masih berlaku.|Diajukan>Dinilai>Disahkan
Distribusi Upah ke SPK|Alokasikan jam operator ke pekerjaan untuk biaya tenaga kerja aktual.|Karyawan=EMP-012;SPK=SPK-0128;#Jam langsung=3;₨Tarif per jam=25000;Periode=2026-12;Pusat biaya=Workshop|Jam yang dialokasikan tidak melampaui jam produktif periode.|Dicatat>Diperiksa>Dialokasikan`,
);

define(
  18,
  `>Keandalan mesin
Meter Mesin & Umur Komponen|Pantau jam atau meter cetak terhadap batas penggantian head dan roller.|Aset=AST-DTF01;Komponen=Printhead;#Meter awal=12000;#Meter kini=14500;#Batas servis meter=15000;Teknisi=Raka|Ambang tercapai membuat mesin masuk daftar prioritas perawatan.|Dipantau>Mendekati servis>Ditindaklanjuti
Suku Cadang & Pemakaian|Kaitkan suku cadang gudang ke tiket servis dan biaya aset.|Tiket=MNT-001;Aset=AST-DTF01;SKU sparepart=DAMP-01;#Jumlah=2;₨Biaya satuan=75000;Lokasi gudang=BG-A01|Pemakaian menautkan mutasi stok dan pekerjaan servis yang sama.|Diminta>Dikeluarkan>Dipasang`,
);

define(
  19,
  `>Pengembangan brand
Kalender Komersial|Selaraskan promo ritel, agenda B2B dan kesiapan workshop.|Aktivasi=Promo jersey komunitas;Produk=JRS-SUB;Kanal=Website;@Mulai=2026-12-15;@Berakhir=2026-12-22;#Estimasi order=20;PIC kapasitas=Planner|Konfirmasi ketersediaan bahan dan slot sebelum promo dipublikasikan.|Draf>Ditinjau>Terjadwal
Kinerja Lintas Brand|Bandingkan biaya per akuisisi dan kontribusi per kanal untuk keputusan anggaran.|Kanal=Website TCA;₨Belanja=750000;#Pelanggan baru=15;₨Kontribusi order=1200000;Periode=2026-12;Model atribusi=Kode promo|Definisi pelanggan baru dan periode atribusi disamakan antarbrand.|Draf>Dihitung>Ditinjau`,
);

define(
  20,
  `>Pengendalian lintas unit
Pusat Pengecualian|Kelompokkan transaksi tersangkut karena stok, file, pembayaran atau data kanal.|Kasus=EXC-001;Sumber=EXT-001;Penyebab=SKU kanal belum cocok;Pemilik=Admin omnichannel;@Batas tindak lanjut=2026-12-14;Resolusi=Petakan listing|Kasus ditutup setelah dokumen sumber dapat diproses kembali.|Terbuka>Ditugaskan>Ditutup
Telusur Pesanan End-to-End|Tinjau dokumen komersial, produksi, kirim dan keuangan untuk satu order.|Order=SO-0128;PO pelanggan=PO-MAJU-01;SPK=SPK-0128;QC=QC-0128;Surat jalan=SJ-128;Invoice=INV-0128;Penerimaan=RCV-128|Dokumen mengikuti hubungan ID sumber dan cabang pelaksana.|Dihimpun>Diperiksa>Direkonsiliasi`,
);
