define(
  9,
  `>Mitra & tarif
Database Vendor|Simpan kompetensi, kontak, cakupan layanan dan termin mitra.|Kode vendor=VND-01;Nama vendor=Mitra Apparel Contoh;Layanan=Kaos polos;PIC=Sari;Kota=Bandung;Termin=14 hari|Kode mitra unik dan kapabilitas dicocokkan dengan kebutuhan produk.|Prospek>Terverifikasi>Aktif
Tarif & SLA Vendor|Bandingkan harga penawaran mitra, MOQ dan tenggat.|Vendor=VND-01;Layanan=Jahit jersey;₨Tarif per pcs=15000;#MOQ=24;#Lead time hari=3;@Berlaku sampai=2026-12-31|Gunakan tarif dalam periode dan kuantitas yang berlaku.|Draf>Ditinjau>Aktif
>Subkontrak
Order Maklon|Kirim instruksi proses tertentu kepada vendor untuk satu SPK.|Nomor maklon=SUB-001;SPK induk=SPK-0127;Vendor=VND-01;Proses=Jahit;#Jumlah=24;@Tenggat=2026-12-15|Order maklon mewarisi spesifikasi dan revisi file dari SPK.|Draf>Dikirim>Dikerjakan>Selesai
Titip Bahan & Hasil|Rekonsiliasi bahan milik PCI yang dikirim ke mitra dan hasil kembali.|Maklon=SUB-001;Lot bahan=KAIN-12;#Bahan dikirim=26;#Hasil diterima=24;#Sisa kembali=1;#Waste=1|Rekonsiliasi memperhitungkan satuan BOM, sisa dan waste.|Dikirim>Diterima>Diperiksa
Evaluasi & Klaim|Nilai mutu, ketepatan waktu dan penyelesaian klaim vendor.|Vendor=VND-01;Maklon=SUB-001;#Hari terlambat=1;%Lolos QC=96;₨Nilai klaim=15000;Tindakan=Potong tagihan|Klaim menunjuk hasil inspeksi dan dokumen penerimaan.|Draf>Diajukan>Disepakati`,
);

define(
  10,
  `>Pengajuan
Permintaan Pembelian|Ajukan kebutuhan bahan, jasa dan sparepart ke purchasing.|Nomor PR=PR-010;Pemohon=Planner;Bahan=Film PET 60 cm;#Jumlah=5;Satuan=roll;@Dibutuhkan=2026-12-13;Alasan=Kebutuhan MRP|PR memiliki pusat biaya dan referensi kebutuhan.|Draf>Diajukan>Disetujui
RFQ & Perbandingan|Bandingkan penawaran vendor dengan spesifikasi yang sama.|RFQ=RFQ-010;PR=PR-010;Vendor=VND-01;₨Harga satuan=850000;₨Ongkir=50000;#Lead time hari=2|Evaluasi total biaya dan tanggal siap kirim per alternatif.|Diminta>Diterima>Dipilih
>Pemesanan & penerimaan
PO Pemasok|Terbitkan komitmen pembelian ke pemasok terpilih.|PO pemasok=PO-V010;PR=PR-010;Vendor=VND-01;#Jumlah=5;₨Harga satuan=850000;Termin=14 hari|PO mengacu pada permintaan dan harga disetujui.|Draf>Disetujui>Dikirim>Ditutup
Penerimaan Barang|Catat penerimaan parsial per PO, lot dan gudang.|Nomor terima=GR-010;PO=PO-V010;Gudang=Bungur;Lot=PET-012;#Jumlah diterima=3;#Ditolak=0;@Tanggal terima=2026-12-14|Hanya jumlah diterima dan lolos QC menambah stok tersedia.|Diterima>Diperiksa>Dibukukan
Pencocokan Tagihan|Cocokkan PO, penerimaan dan invoice pemasok sebelum utang diakui.|Invoice vendor=VIN-010;PO=PO-V010;Penerimaan=GR-010;₨Nilai tagih=2550000;₨Selisih=0;Alasan selisih=Sesuai|Selisih kuantitas dan nilai memerlukan disposisi.|Menunggu>Dicocokkan>Disetujui
Retur Pemasok|Kembalikan bahan cacat dan lacak nota kredit vendor.|Retur=RTV-010;Penerimaan=GR-010;Lot=PET-012;#Jumlah retur=1;Alasan=Film rusak;?Nota kredit=|Jumlah retur dibatasi saldo lot dan penerimaan asal.|Draf>Dikirim>Diselesaikan`,
);

define(
  11,
  `>Master & saldo
Bahan Baku & SKU|Kelola film PET, tinta, powder, kaos polos dan bahan spunbond.|SKU bahan=PET-060;Nama bahan=Film PET 60 cm;Satuan stok=meter;Kategori=Media cetak;#Stok minimum=50;Metode lot=Per roll~Per batch|SKU bahan dan SKU produk jadi memiliki saldo sendiri.|Draf>Aktif>Arsip
Gudang & Bin|Definisikan gudang, rak, lokasi karantina dan staging.|Gudang=Bungur;Kode bin=BG-A01;Zona=Bahan baku~Karantina~Packing;Penanggung jawab=Kepala gudang;#Kapasitas unit=500|Bin unik dalam satu gudang.|Draf>Aktif>Ditutup
Saldo & Reservasi|Pantau stok fisik, reservasi SPK, karantina dan stok bebas.|SKU=PET-060;Lokasi=BG-A01;#Fisik=150;#Direservasi=50;#Karantina=5;SPK=SPK-0128|Stok bebas dihitung dari fisik dikurangi reservasi dan karantina.|Tersedia>Direservasi>Dikeluarkan
>Pergerakan
Stok Masuk|Tambahkan bahan dari pembelian, hasil produksi atau retur.|Dokumen=IN-001;Asal=GR-010;SKU=PET-060;Lot=PET-012;Bin=BG-A01;#Jumlah masuk=100|Mutasi menunjuk dokumen asal dan satuan stok.|Draf>Diperiksa>Dibukukan
Stok Keluar|Keluarkan bahan ke SPK atau untuk kebutuhan internal.|Dokumen=OUT-001;SPK=SPK-0128;SKU=PET-060;Lot=PET-012;#Jumlah keluar=52;Penerima=Bima|Jumlah keluar dibatasi stok tersedia termasuk reservasi SPK terkait.|Draf>Dikonfirmasi>Dibukukan
Transfer & Mutasi|Lacak perpindahan antargudang, termasuk barang dalam perjalanan.|Transfer=TRF-001;SKU=SPB-HLS;Dari=Gudang pusat;Ke=Gudang toko;#Dikirim=20;#Diterima=18|Selisih transfer tetap terbuka sampai direkonsiliasi.|Draf>Dikirim>Diterima
Opname & Penyesuaian|Bandingkan hitung fisik dengan saldo sistem per lokasi dan lot.|Opname=OPN-001;Bin=BG-A01;SKU=PET-060;#Saldo buku=150;#Hitung fisik=148;Alasan selisih=Sisa uji cetak|Penyesuaian memerlukan alasan dan persetujuan petugas kedua.|Draf>Dihitung>Disetujui>Diposting`,
);

define(
  13,
  `>Persiapan
Picking & Packing|Ambil item lolos QC, periksa jumlah dan buat daftar kemasan.|Packing=PK-128;Order=SO-0128;Batch=BT-128;#Jumlah item=48;#Koli=2;#Berat kg=6;Jenis kemasan=Karton|Jumlah dikemas dibatasi kuantitas yang dilepas QC.|Menunggu>Dipicking>Dikemas
Kurir & Tarif|Bandingkan layanan, estimasi dan berat yang ditagihkan.|Kurir=Ekspedisi contoh;Layanan=Reguler~Instan~Kargo;Zona=Jabodetabek;#Berat tagih kg=6;₨Ongkir=45000;#Estimasi hari=2|Gunakan satuan berat dan tujuan yang sama untuk perbandingan.|Draf>Aktif>Arsip
>Pengiriman
Manifest & Resi|Buat pengiriman sebagian atau penuh dan nomor pelacakan.|Surat jalan=SJ-128;Packing=PK-128;Kurir=Ekspedisi contoh;Resi=DEMO-128;Penerima=PT Maju Contoh;Alamat tujuan=Jakarta Pusat;#Jumlah koli=2|Satu manifest menyimpan daftar koli dan rincian item terkirim.|Disiapkan>Diserahkan>Dalam perjalanan
Bukti Terima|Rekam waktu, penerima dan bukti serah terima.|Surat jalan=SJ-128;@Tanggal terima=2026-12-16;Nama penerima=Rika;Bukti=POD-128.jpg;Kondisi=Utuh~Rusak;#Koli diterima=2|Selisih atau kerusakan membuka penanganan pengiriman.|Menunggu>Diterima>Dikonfirmasi
Gagal Kirim & Retur|Lacak gagal kirim, pengiriman ulang dan barang kembali.|Resi=DEMO-128;Alasan=Alamat perlu konfirmasi;Disposisi=Kirim ulang~Retur gudang;PIC tindak lanjut=Admin logistik;₨Biaya ulang=15000|Stok kembali setelah barang retur diterima gudang.|Terbuka>Ditindaklanjuti>Selesai`,
);
