define(
  2,
  `>Data produk
Produk & Jasa|Kelola identitas produk stok, produk custom, dan jasa desain lintas brand.|Nama produk=Kaos Custom DTF;SKU induk=KCS-DTF;Kategori=Apparel / Kaos;Jenis=Custom~Stok~Jasa;Satuan=pcs~meter~pekerjaan;Pemenuhan=Kombinasi~Internal~Vendor;Deskripsi=Kaos dengan sablon DTF sesuai desain pelanggan.;Stok produk akhir=Tidak~Ya|SKU induk unik. Bahan polos dan hasil custom dapat memakai SKU terpisah.|Aktif>Arsip
Varian & Spesifikasi|Turunkan SKU dari bahan, warna, ukuran pakaian dan area cetak.|SKU induk=KCS-DTF;Bahan=Cotton Combed 24s;Warna=Hitam~Putih~Navy;Ukuran=M~S~L~XL;Teknik=DTF~Sublim~UV DTF;Sisi=Depan~Belakang~Dua sisi;Area=A4~A3;SKU varian=KCS-HTM-M-A4|Satu kombinasi aktif per SKU. Periksa area cetak terhadap ukuran pakaian.|Draf>Aktif>Arsip
Satuan & Konversi|Petakan satuan pembelian, stok dan penjualan per produk.|SKU=KCS-DTF;Satuan beli=lusin;Satuan stok=pcs;Satuan jual=pcs;#Isi per satuan beli=12;Pembulatan=Ke atas~Terdekat~Tanpa pembulatan|Faktor konversi harus positif sebelum mutasi stok.|Draf>Aktif>Arsip
Metode Pemenuhan|Tetapkan rute internal, vendor atau kombinasi per komponen.|Produk=Kaos Custom DTF;Rute=Kombinasi~Internal~Vendor;Komponen vendor=Kaos polos;Proses internal=Cetak DTF dan press;#MOQ=1;#Lead time hari=3;Mitra=Vendor apparel contoh|Pesanan kombinasi memerlukan rute untuk bahan dan proses cetak.|Draf>Aktif>Arsip
>Aturan harga
Daftar Harga|Atur tarif dan uji penawaran menurut brand, cabang, kanal dan periode.|Produk=Print DTF Meteran;Kanal=Langsung~Marketplace~POS;Segmen=Umum~Reseller~Kontrak B2B;@Berlaku mulai=2026-12-01;?@Berlaku sampai=;₨Tarif dasar=25000|Versi disetujui menjadi acuan draf penawaran dalam cakupannya.|Draf>Diajukan>Disetujui
Harga Bertingkat|Terapkan harga grosir sesuai kuantitas produk atau varian.|SKU=DTF-MTR;#Jumlah mulai=50;#Jumlah sampai=99;₨Tarif satuan=23000;Penerapan=Seluruh jumlah~Progresif|Rentang tidak bertumpuk dalam versi, SKU dan satuan yang sama.|Draf>Diajukan>Aktif
Harga Khusus|Prioritaskan harga kontrak B2B atau reseller yang masih berlaku.|Pelanggan=PT Maju Contoh;SKU=DTF-MTR;Referensi kontrak=PKS-DEMO-01;₨Harga kontrak=22000;@Mulai=2026-12-01;@Berakhir=2026-12-31|Kontrak pelanggan dipilih sebelum segmen dan daftar umum.|Draf>Diajukan>Aktif
Biaya Tambahan|Rinci biaya desain, press, kemasan khusus, atau layanan cepat.|Komponen=Kemasan khusus;Dasar tarif=Per pesanan~Per pcs~Per sisi~Persentase;₨Tarif=5000;Penerapan=Opsional~Wajib;SKU=KCS-DTF|Biaya wajib masuk subtotal. Persentase memakai dasar nilai yang disepakati.|Draf>Aktif>Arsip
Kalkulator Cetak|Hitung harga cetak dari ukuran, jumlah, mesin digital atau ofset, kertas, bahan dan finishing.|Jenis formula=Design/Offset~Indoor/Outdoor~Produk jadi;Produk=Brosur A4;#Panjang cm=29.7;#Lebar cm=21;#Jumlah=500;Sisi cetak=1 sisi~2 sisi;Kategori kertas=Art Paper 150 gsm~Art Carton 260 gsm~HVS 80 gsm;Bahan=Flexi China 280 gsm~Flexi Korea 440 gsm~Albatros;Finishing=Tanpa finishing~Laminasi doff~Lipat~Laminasi doff + lipat;#Nilai lipat cm=0;%Margin=20;₨Harga satuan produk jadi=0|Ukuran cetak ditambah 0,6 cm dan lembar cetak 1,4 cm. Mesin digital dan ofset dibandingkan, total termurah dipakai. Margin dihitung sebelum finishing.|Draf>Dihitung>Disimpan
>Pengendalian
Simulasi Penawaran|Bandingkan harga terpilih dengan biaya dan margin sebelum dikirim sales.|Pelanggan=Umum;SKU=DTF-MTR;#Jumlah=10;₨Harga satuan=25000;₨HPP satuan=20000;%Diskon=0;₨Tambahan=0|Laba kotor dihitung dari subtotal setelah diskon dikurangi total HPP.|Draf>Ditinjau>Disetujui
Persetujuan Harga|Tinjau penyimpangan diskon dan margin sebelum publikasi tarif.|Versi harga=DTF-v3;%Margin minimum=15;%Batas diskon=5;Penyetuju=Owner;Alasan=Penyesuaian biaya film PET|Catat keputusan dan alasan per versi. Perubahan tarif memerlukan tinjau ulang.|Draf>Diajukan>Disetujui
Riwayat & Impor|Periksa sumber, pemetaan kolom dan konflik SKU sebelum impor katalog.|Berkas sumber=produk-desember.csv;Kunci pencocokan=SKU induk;Mode=Tambah~Perbarui;#Baris valid=6;#Baris konflik=0;Versi katalog=v3|Selesaikan konflik SKU sebelum menerapkan hasil pratinjau.|Draf>Divalidasi>Diterapkan`,
);

define(
  3,
  `>Pelanggan
Database Pelanggan|Simpan akun perusahaan dan ritel beserta legalitas dan pemilik akun.|Nama pelanggan=PT Maju Contoh;Tipe=B2B~B2C~Reseller;Nomor pelanggan=CUS-001;Kota=Jakarta;Alamat kirim=Workshop contoh;?Identitas pajak=;Sales=Rani|Periksa identitas dan kontak sebelum menggabungkan pelanggan ganda.|Prospek>Aktif>Pasif
Kontak & PIC|Hubungkan beberapa PIC pembelian, keuangan, dan pengambil keputusan dengan satu akun.|Pelanggan=PT Maju Contoh;Nama PIC=Rika;Peran=Pembelian~Keuangan~Pengambil keputusan;Kanal=Email~Telepon~WhatsApp;Kontak=rika@example.com;Izin kontak=Ya~Tidak|Gunakan kanal sesuai izin PIC dan tujuan komunikasi.|Aktif>Nonaktif
Segmentasi & Tag|Bangun segmen pelanggan menurut industri, lokasi, produk dan pembelian.|Nama segmen=Reseller DTF;Industri=Percetakan;Kota=Jakarta;Produk utama=DTF;#Minimum transaksi=3;Tag=Grosir|Simpan kriteria agar segmen dinamis dapat dihitung ulang.|Draf>Aktif>Arsip
>Penjualan
Prospek & Pipeline|Pantau kebutuhan, peluang menang dan alasan kehilangan prospek.|Peluang=Seragam acara;Sumber=Kunjungan~Website~Referral;₨Nilai peluang=7500000;%Peluang menang=60;@Target tutup=2026-12-21;PIC sales=Rani;?Alasan hasil=|Peluang selesai harus memiliki hasil dan penanggung jawab.|Baru>Kualifikasi>Negosiasi>Menang
Aktivitas & Follow-up|Jadwalkan telepon, rapat atau tindak lanjut dan catat hasilnya.|Pelanggan=PT Maju Contoh;Aktivitas=Telepon~Chat~Rapat;@Jadwal=2026-12-14;PIC=Rani;Hasil=Menunggu ukuran final|Tindak lanjut terbuka muncul dalam agenda sales sampai selesai.|Terjadwal>Berjalan>Selesai
Canvasing & Kunjungan|Rencanakan wilayah dan kunjungan untuk penawaran serta sampel.|Wilayah=Jakarta Pusat;Tujuan=PT Maju Contoh;@Tanggal kunjungan=2026-12-15;Agenda=Presentasi sampel;₨Biaya kunjungan=50000;Tindak lanjut=Kirim quotation|Catat hasil per kunjungan agar sales berikutnya mendapat konteks.|Rencana>Dikunjungi>Ditindaklanjuti
Penawaran & Konversi|Lacak versi quotation dari peluang dan penerimaan oleh pelanggan.|Peluang=Seragam acara;Nomor quotation=QUO-001;#Revisi=1;₨Nilai=7500000;@Berlaku sampai=2026-12-21;?Referensi PO=|Konversi memakai revisi diterima dan mengikat PO pelanggan.|Draf>Dikirim>Diterima>Dikonversi
>Layanan
Riwayat Interaksi|Susun riwayat percakapan, lampiran dan komitmen per akun.|Pelanggan=PT Maju Contoh;@Tanggal=2026-12-09;Kanal=Email~Telepon~Chat~Kunjungan;Ringkasan=Persetujuan contoh warna;PIC=Rani;?Referensi berkas=|Simpan asal interaksi dan penulis agar dapat ditelusuri.|Dicatat>Dikonfirmasi
Keluhan & Layanan|Hubungkan tiket pelanggan ke QC, retur atau cetak ulang.|Tiket=TKT-012;Pesanan=SO-012;Masalah=Warna cetak berbeda;Prioritas=Tinggi~Normal~Rendah;#SLA jam=8;Penyelesaian=Cetak ulang|Sertakan bukti dan konfirmasi pelanggan saat menutup tiket.|Terbuka>Investigasi>Diselesaikan>Ditutup
Retensi & Loyalitas|Pantau repeat order, pelanggan pasif, program loyalitas dan referral.|Pelanggan=Toko Nusa;Program=Repeat order;#Hari tanpa order=60;Insentif=Voucher cetak;Izin promosi=Ya~Tidak|Kontak promosi mengikuti persetujuan pelanggan.|Terdaftar>Dihubungi>Evaluasi
>Pengendalian
Target & Kinerja Sales|Ukur target omzet, nilai peluang, konversi dan kecepatan respons.|Sales=Rani;Periode=Desember 2026;₨Target omzet=50000000;₨Realisasi=35000000;#Prospek masuk=20;#Menang=8|Bandingkan target dan realisasi dalam periode dan cakupan yang sama.|Draf>Dipantau>Ditutup
Pengaturan CRM|Atur distribusi prospek, kolom wajib, SLA dan notifikasi.|Pipeline=B2B PCI;Tahap wajib=Kualifikasi;Distribusi=Rotasi~Manual;#SLA respons jam=2;Eskalasi=Sales Lead;Kanal masuk=Website|Perubahan aturan berlaku untuk prospek berikutnya dan dicatat per versi.|Draf>Aktif>Arsip`,
);

define(
  4,
  `>Pesanan
Pesanan Penjualan|Satukan pesanan langsung, B2B, web dan marketplace dalam satu nomor internal.|Nomor order=SO-0128;Pelanggan=PT Maju Contoh;Kanal=B2B langsung~POS~Website~Marketplace;SKU=DTF-MTR;#Jumlah=50;₨Harga satuan=25000;@Tenggat=2026-12-15|Simpan sumber harga dan referensi eksternal untuk rekonsiliasi.|Draf>Dikonfirmasi>Diproses>Selesai
Offering & Quotation|Ubah kebutuhan menjadi offering dan quotation berversi.|Offering=OFF-001;Quotation=QUO-001;Pelanggan=PT Maju Contoh;Rincian=50 meter DTF;₨Nilai=1250000;@Masa berlaku=2026-12-21|Satu quotation menyimpan revisi offering dan item yang ditawarkan.|Draf>Dikirim>Diterima
PO Pelanggan|Cocokkan PO klien dengan quotation sebelum memesan kapasitas.|Nomor PO klien=PO-MAJU-01;Quotation=QUO-001;Alamat tagih=Jakarta;Termin=30 hari;#Jumlah disetujui=50;@Tenggat kirim=2026-12-15|Selisih jumlah dan harga perlu konfirmasi sales.|Diterima>Diverifikasi>Dikonversi
Kasir & POS|Catat pesanan walk-in, metode bayar, pelanggan dan pengambilan.|Struk=POS-001;Kasir=Dina;SKU=SPB-HLS;#Jumlah=10;₨Total=150000;Pembayaran=QRIS~Tunai~Transfer;Serah terima=Ambil di toko~Kirim|Catat transaksi pada shift kasir dan cabang aktif.|Terbuka>Dibayar>Diserahkan
>Kanal & penagihan
Toko & Marketplace|Petakan listing setiap akun toko ke SKU varian induk.|Platform=Marketplace~Web brand;Akun toko=TCA contoh;SKU kanal=SHIRT-M-BLK;SKU ERP=KCS-HTM-M-A4;ID pesanan eksternal=EXT-001;₨Biaya kanal=2500|Kunci impor memakai kanal, toko dan ID eksternal agar order tidak ganda.|Diimpor>Dicocokkan>Tersinkron
Invoice & DP|Tagih uang muka, pelunasan dan invoice termin dari PO atau order.|Invoice=INV-0128;Order=SO-0128;Jenis tagihan=DP~Termin~Pelunasan;₨Nilai tagihan=500000;@Jatuh tempo=2026-12-16;Rekening tujuan=Bank operasional|Alokasikan pembayaran terhadap saldo invoice yang sesuai.|Draf>Terbit>Dibayar
Retur & Pembatalan|Lacak item batal, barang kembali dan pengembalian dana.|Order=SO-0128;SKU=SPB-HLS;#Jumlah retur=2;Alasan=Jumlah salah;Disposisi=Stok kembali~Reject~Cetak ulang;₨Refund=30000|Jumlah retur dibatasi jumlah terkirim dikurangi retur sebelumnya.|Diajukan>Diperiksa>Diselesaikan
Pengaturan Dokumen|Kelola format nomor dan informasi cetak per brand.|Jenis dokumen=Quotation~Invoice~PO;Prefiks=PCI-QUO;Rekening=Bank contoh;Termin standar=30 hari;Catatan cetak=Harga berlaku tujuh hari|Nomor dokumen final unik dalam brand dan periode.|Draf>Aktif>Arsip`,
);

define(
  19,
  `>Brand & konten
Portofolio Brand|Tetapkan proposisi, target pelanggan dan penanggung jawab setiap brand.|Brand dagang=Tinggal Cetak Aja;Segmen=Ritel~B2B~Hybrid;Penanggung jawab=Tim TCA;Produk unggulan=DTF meteran;Kanal utama=Website|Pertahankan identitas brand pada katalog, kampanye dan pelaporan.|Draf>Aktif>Arsip
CMS & Etalase|Kelola SEO, halaman solusi, panduan dan FAQ toko online.|Jenis halaman=Panduan~Solusi~FAQ~SEO;Judul=Panduan file DTF;Slug=panduan-file-dtf;Ringkasan=Format dan area cetak;Produk terkait=DTF-MTR|Slug unik dalam satu toko dan locale.|Draf>Ditinjau>Terbit
>Kampanye
Kampanye & Anggaran|Hubungkan belanja kampanye dengan kanal, sasaran dan periode.|Kampanye=Promo DTF Desember;Kanal=Marketplace~Website~Event;₨Anggaran=3000000;@Mulai=2026-12-01;@Berakhir=2026-12-31;Target=Repeat order|Tanggal akhir mengikuti tanggal mulai dan pemilik anggaran.|Draf>Aktif>Selesai
Audiens & Pesan|Siapkan segmen, template pesan dan perangkat pengirim per brand.|Segmen=Reseller aktif;Template=Promo repeat;Kanal=WhatsApp~Email;Perangkat=TCA-demo;Izin promosi=Ya~Tidak;@Jadwal=2026-12-16|Keluarkan kontak opt-out sebelum menyusun audiens pengiriman.|Draf>Ditinjau>Terjadwal
Voucher & Referral|Batasi promosi menurut SKU, kanal dan anggaran subsidi.|Kode promo=DTFDEMO;SKU=DTF-MTR;%Diskon=5;#Kuota=50;₨Minimum belanja=100000;@Berakhir=2026-12-31|Satu transaksi memakai voucher sesuai kuota dan aturan penumpukan.|Draf>Aktif>Berakhir
Atribusi & Performa|Bandingkan pendapatan teratribusi dengan biaya kampanye.|Kampanye=Promo DTF Desember;Sumber=Kode promo;#Order teratribusi=18;₨Omzet=4500000;₨Belanja iklan=750000;Periode=Desember 2026|Satu model atribusi digunakan dalam perbandingan brand.|Draf>Dihitung>Ditinjau`,
);
