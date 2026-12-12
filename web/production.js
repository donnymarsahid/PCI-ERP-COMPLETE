define(
  5,
  `>Brief & file
Brief Desain|Rinci brief per baris pesanan agar desainer memahami hasil cetak yang dijanjikan.|Pesanan=SO-0128;Produk=Kaos DTF;Area cetak=Depan A4;Referensi warna=PANTONE contoh;Instruksi=Logo rata tengah;@Tenggat proof=2026-12-12|Satu brief menunjuk item dan revisi spesifikasi yang berlaku.|Draf>Diterima>Dikerjakan
Pustaka Artwork|Simpan metadata file original, sumber dan hak penggunaan.|ID artwork=ART-128;Pesanan=SO-0128;Nama berkas=logo-v2.pdf;Format=PDF~PNG~AI~TIFF;#Revisi=2;Pemilik file=Pelanggan|Setiap revisi mempertahankan referensi file sebelumnya.|Diterima>Diperiksa>Tersimpan
Preflight & Layout|Periksa ukuran, resolusi, transparansi dan penempatan sebelum proof.|Artwork=ART-128;#Lebar cm=21;#Tinggi cm=29.7;#Resolusi DPI=300;Mode warna=CMYK~RGB;Hasil preflight=Lolos~Revisi|Setujui ukuran final dan profil warna sesuai metode cetak.|Antrean>Diperiksa>Siap proof
>Persetujuan & rilis
Proof & Approval|Catat versi proof, PIC pelanggan, komentar dan waktu persetujuan.|Nomor proof=PRF-128;Artwork=ART-128;#Versi=2;PIC pelanggan=Rika;Keputusan=Menunggu~Revisi~Setuju;Komentar=Periksa posisi logo|Rilis hanya untuk versi yang memperoleh persetujuan pelanggan.|Draf>Dikirim>Disetujui
Revisi Desain|Tugaskan perubahan proof beserta alasan dan lingkup revisi.|Proof=PRF-128;#Revisi baru=3;Permintaan=Geser logo 2 cm;Desainer=Ayu;@Tenggat=2026-12-13|Perubahan setelah approval memerlukan proof baru.|Diminta>Dikerjakan>Siap proof
File Siap Produksi|Bekukan file cetak dan parameter setting pada SPK.|SPK=SPK-0128;Proof disetujui=PRF-128;File final=dtf-v2.tiff;Profil media=PET 60 cm;Operator penerima=Bima|Nomor revisi file rilis harus sama dengan proof yang disetujui.|Disiapkan>Dirilis>Diterima produksi`,
);

define(
  6,
  `>Instruksi kerja
Penerbitan SPK|Terjemahkan item order ke instruksi kerja produksi dan vendor.|SPK=SPK-0128;Order=SO-0128;SKU=DTF-MTR;#Jumlah=50;Satuan=meter~pcs;Berkas final=dtf-v2.tiff;@Tenggat=2026-12-15|SPK merujuk item, file disetujui dan kuantitas terkonfirmasi.|Draf>Dirilis>Berjalan>Selesai
Tahapan & Checklist|Tentukan urutan kerja, operator dan syarat serah terima.|SPK=SPK-0128;#Urutan=2;Tahap=Cetak DTF;Stasiun=DTF-01;PIC=Bima;Syarat masuk=Proof disetujui;Syarat keluar=Hasil siap QC|Tahap berikut terbuka setelah checklist sebelumnya lengkap.|Menunggu>Berjalan>Lolos
Smart Queue|Bandingkan FIFO pembayaran dan urutan rekomendasi per lini cetak.|Invoice=INV-0128;Lini=DTF~Press~Sublim;#Urutan FIFO=3;#Urutan usulan=2;#Estimasi menit=45;Alasan prioritas=Jadwal ekspedisi|Perubahan prioritas mencatat alasan dan dampak pada tenggat sekitar.|Antrean>Dijadwalkan>Dipanggil
>Pelaksanaan
Serah Terima WIP|Catat perpindahan barang setengah jadi antarstasiun.|SPK=SPK-0128;Dari=Cetak;Ke=Press;#Jumlah diserahkan=48;Penerima=Operator press;?Catatan selisih=|Jumlah serah terima dibatasi output yang telah tercatat.|Disiapkan>Diserahkan>Diterima
Kendala & Eskalasi|Catat hambatan file, mesin, bahan atau persetujuan.|SPK=SPK-0128;Jenis kendala=Bahan~Mesin~File~Approval;Dampak=Menunda press;PIC solusi=Planner;@Target pulih=2026-12-13|Kendala terbuka menahan tahap terkait.|Terbuka>Ditangani>Selesai
Penutupan SPK|Rekonsiliasi output, reject, sisa bahan dan jam kerja.|SPK=SPK-0128;#Target=50;#Output baik=48;#Reject=2;Jam kerja=3 jam;QC final=QC-0128|Jumlah baik dan reject harus dapat direkonsiliasi dengan batch.|Berjalan>Direkonsiliasi>Ditutup`,
);

define(
  7,
  `>Standar produksi
BOM & Rute Produksi|Definisikan kebutuhan komponen dan proses untuk satu unit keluaran.|SKU hasil=KCS-DTF;Versi BOM=BOM-v1;SKU komponen=KAOS-PLS-M;#Kebutuhan per unit=1;Satuan=pcs;Rute=Siapkan kaos → cetak DTF → press → QC|BOM berversi mengikuti produk dan metode pemenuhan.|Draf>Disetujui>Aktif
Work Center|Tetapkan kemampuan stasiun, mesin, shift dan operator.|Stasiun=DTF-01;Proses=Cetak DTF;#Kapasitas per jam=40;Satuan=meter;Shift=Pagi;Operator=Bima|Kapasitas efektif mengikuti shift aktif dan downtime.|Tersedia>Terjadwal>Digunakan
>Pelaksanaan
Cetak DTF & UV|Rekam batch film, setelan mesin dan panjang cetak aktual.|Batch=BT-128;SPK=SPK-0128;Mesin=DTF-01;Lot film=PET-012;Teknik=DTF~UV DTF;#Panjang meter=50;#Sisa meter=2|Hubungkan bahan terpakai dan output dengan batch yang sama.|Antrean>Mencetak>Siap finishing
Apparel & Sublimasi|Lacak komponen potong, ukuran, proses sublim dan jahit.|SPK=SPK-0127;Varian=Jersey M;Panel=Depan;#Jumlah potong=24;Stasiun=Sublim-01;Mitra jahit=Mitra contoh|Pisahkan output per varian agar ukuran pesanan sesuai.|Potong>Sublim>Jahit>Siap QC
Press & Finishing|Catat press, potong, laminasi atau kemas sesuai spesifikasi.|SPK=SPK-0128;Tahap=Heat press~Potong~Laminasi;#Suhu °C=155;#Durasi detik=12;#Jumlah selesai=48;Operator=Dina|Parameter mengikuti bahan dan instruksi proses pada SPK.|Antrean>Diproses>Siap QC
Pemakaian & Waste|Hubungkan konsumsi riil dan waste dengan SPK dan alasan.|SPK=SPK-0128;Bahan=PET 60 cm;Lot=PET-012;#Pemakaian meter=52;#Waste meter=2;Penyebab=Uji warna|Waste dicatat terpisah agar selisih biaya dapat ditelusuri.|Dicatat>Diverifikasi>Ditutup
Hasil & Waktu Aktual|Catat jam kerja, output baik dan berhenti mesin per batch.|Batch=BT-128;#Menit jalan=75;#Menit berhenti=10;#Output baik=48;#Output reject=2;Operator=Bima|Total output menjadi dasar QC dan HPP aktual.|Dicatat>Diverifikasi>Ditutup`,
);

define(
  8,
  `>Perencanaan
Beban Pesanan|Terjemahkan tenggat order menjadi beban kerja per stasiun.|Order=SO-0128;Stasiun=DTF-01;#Jumlah meter=50;#Durasi standar menit=75;@Tenggat=2026-12-15|Hitung kebutuhan durasi setelah memperhitungkan setup.|Draf>Dihitung>Terjadwal
Kalender Mesin & Shift|Susun jam kerja, istirahat, libur dan downtime.|Mesin=DTF-01;@Tanggal=2026-12-14;Shift=Pagi;Jam mulai=08.00;Jam selesai=16.00;#Istirahat menit=60|Kapasitas bersih mengurangi istirahat dan blok perawatan.|Draf>Aktif>Ditutup
Penjadwalan Produksi|Tempatkan SPK pada slot mesin dan operator yang tersedia.|SPK=SPK-0128;Mesin=DTF-01;Operator=Bima;@Tanggal mulai=2026-12-14;Slot=09.00–10.30;Prioritas=Normal~Tinggi|Satu mesin hanya menerima beban sesuai kapasitas slotnya.|Usulan>Ditetapkan>Berjalan
>Kebutuhan & kendala
MRP & Kekurangan Bahan|Hitung kebutuhan bersih dari BOM, stok tersedia dan PO berjalan.|Bahan=Film PET;#Kebutuhan bruto=52;#Stok bebas=20;#PO terbuka=10;#Stok pengaman=5;@Dibutuhkan=2026-12-13|Kebutuhan bersih adalah bruto ditambah pengaman dikurangi stok bebas dan pasokan terbuka.|Draf>Dihitung>Diajukan beli
Simulasi Kapasitas|Periksa dampak lembur atau subkontrak terhadap keterlambatan.|Skenario=Tambahan shift;Stasiun=Press-01;#Beban jam=20;#Tersedia jam=16;#Lembur jam=4;@Periode mulai=2026-12-14|Bandingkan beban dan kapasitas dalam satuan waktu yang sama.|Draf>Disimulasikan>Dipilih
Penjadwalan Ulang|Catat revisi slot berikut alasan dan pesanan terdampak.|SPK=SPK-0128;Slot lama=Senin pagi;Slot baru=Senin siang;Alasan=Perawatan mesin;Persetujuan=Planner|Simpan jadwal lama untuk menelusuri perubahan tenggat.|Diajukan>Disetujui>Diterapkan`,
);

define(
  12,
  `>Inspeksi
Standar & Sampling|Tetapkan pemeriksaan per produk, teknik cetak dan ukuran batch.|Standar=QC-DTF;Karakteristik=Adhesi dan warna;Metode=Uji press;#Sampel per batch=3;Toleransi=Referensi proof;Versi=v1|Standar disetujui menjadi acuan inspeksi batch.|Draf>Disetujui>Aktif
Inspeksi Bahan Masuk|Periksa bahan dari vendor sebelum dilepas ke gudang.|Penerimaan=GR-010;Lot=PET-012;#Jumlah diperiksa=20;#Jumlah reject=1;Cacat=Film terlipat;Disposisi=Karantina~Terima~Retur|Pisahkan lot karantina dari stok siap dipakai.|Menunggu>Diperiksa>Diputuskan
QC Proses & Final|Bandingkan hasil cetak dengan proof, jumlah dan ukuran pesanan.|Inspeksi=QC-0128;SPK=SPK-0128;Proof=PRF-128;#Diperiksa=50;#Lolos=48;#Reject=2;Pemeriksa=Raka|Jumlah lolos dan reject direkonsiliasi sebelum pelepasan batch.|Menunggu>Diperiksa>Ditutup
>Tindakan korektif
Ketidaksesuaian & Akar Masalah|Klasifikasikan cacat dan penanggung jawab tindakan perbaikan.|Nomor NCR=NCR-002;Batch=BT-128;Cacat=Warna meleset;Akar masalah=Profil warna;Tindakan=Kalibrasi;PIC=Kepala produksi|Catat bukti hasil setelah tindakan korektif.|Terbuka>Investigasi>Diverifikasi
Cetak Ulang & Rework|Buat pekerjaan pengganti dari reject atau keluhan.|SPK asal=SPK-0128;Tiket=TKT-012;#Jumlah pengganti=2;Alasan=Cacat cetak;Beban biaya=Internal~Vendor~Pelanggan;SPK pengganti=SPK-R128|Kuantitas pengganti merujuk unit reject dan keputusan QC.|Diajukan>Disetujui>Diproduksi>Selesai
Pelepasan Batch|Izinkan packing untuk kuantitas yang lolos pemeriksaan akhir.|Batch=BT-128;QC final=QC-0128;#Jumlah dilepas=48;Penerima=Tim packing;@Tanggal rilis=2026-12-14|Kuantitas dilepas dibatasi hasil QC yang lolos.|Menunggu>Dirilis>Diterima packing`,
);
