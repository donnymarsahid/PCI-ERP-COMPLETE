define(
  14,
  `>Komponen biaya
Standar Biaya|Tetapkan tarif bahan, mesin, tenaga kerja dan overhead per satuan.|Kode biaya=CST-DTF;Komponen=Film PET~Tinta~Tenaga kerja~Mesin~Overhead;Satuan=meter;₨Tarif standar=8000;@Berlaku mulai=2026-12-01|Versi tarif mengikuti periode dan satuan biaya.|Draf>Disetujui>Aktif
Estimasi HPP|Susun estimasi sebelum quotation dengan BOM dan rute terpilih.|SKU=DTF-MTR;₨Bahan=12000;₨Tenaga kerja=3000;₨Mesin=3500;₨Overhead=1500;₨Vendor=0|Jumlah komponen menghasilkan HPP standar per satuan keluaran.|Draf>Dihitung>Disetujui
HPP Aktual per SPK|Gabungkan pemakaian riil, upah, maklon dan waste per pekerjaan.|SPK=SPK-0128;₨Bahan riil=600000;₨Tenaga kerja=150000;₨Mesin dan overhead=250000;₨Maklon=0;#Output baik=50|HPP per unit memakai output baik dan menghindari pembebanan waste ganda.|Terbuka>Dihitung>Ditutup
>Analisis
Alokasi Overhead|Bagikan overhead bersama per mesin, jam kerja atau kuantitas.|Pusat biaya=Workshop;Periode=Desember 2026;₨Pool biaya=12000000;Dasar=Jam mesin~Jam kerja~Output;#Total dasar=240;#Dasar SPK=4|Total alokasi lintas SPK direkonsiliasi dengan pool periode.|Draf>Dialokasikan>Dikunci
Margin & Profitabilitas|Ukur margin kotor dan kontribusi setelah biaya kanal per order.|Order=SO-0128;₨Penjualan bersih=1250000;₨HPP=1000000;₨Biaya kanal=25000;₨Subsidi kirim=15000;Segmen=B2B|Margin memakai penjualan sebagai penyebut. Markup memakai HPP.|Draf>Dihitung>Ditinjau
Varians & Rework|Uraikan selisih biaya standar dan aktual karena waste atau cetak ulang.|SPK=SPK-0128;₨HPP standar=1000000;₨HPP aktual=1040000;₨Biaya rework=40000;Penyebab=Kalibrasi ulang;PIC review=Planner|Klasifikasikan penyebab sebelum menyetujui penutupan biaya.|Terbuka>Dianalisis>Ditutup`,
);

define(
  15,
  `>Pembukuan
Bagan Akun & Periode|Atur klasifikasi akun, saldo normal dan periode pembukuan.|Kode akun=1101;Nama akun=Bank operasional;Kelompok=Aset~Liabilitas~Ekuitas~Pendapatan~Beban;Saldo normal=Debit~Kredit;Periode=2026-12|Kode akun unik dan periode terkunci menolak posting baru.|Draf>Aktif>Ditutup
Jurnal Umum|Rinci pasangan debit dan kredit dengan sumber transaksi.|Jurnal=JU-001;@Tanggal buku=2026-12-12;Akun debit=1101;₨Debit=500000;Akun kredit=1201;₨Kredit=500000;Sumber=INV-0128|Total debit sama dengan kredit sebelum posting.|Draf>Diperiksa>Diposting
Buku Besar|Telusuri mutasi dan saldo akun hingga jurnal sumber.|Akun=1101;Periode=2026-12;₨Saldo awal=1000000;₨Mutasi debit=500000;₨Mutasi kredit=150000;Jurnal sumber=JU-001|Saldo akhir mengikuti sifat normal akun dan mutasi terposting.|Dihimpun>Direkonsiliasi
Jurnal Penyesuaian & Penutup|Rekam akrual, pembalikan dan penutupan periode.|Nomor jurnal=ADJ-001;Jenis=Penyesuaian~Penutup~Pembalikan;Periode=2026-12;Akun debit=6101;Akun kredit=2101;₨Nilai=250000;Alasan=Akrual biaya listrik|Pembalikan menunjuk jurnal asal agar jejak mutasi dapat diikuti.|Draf>Diperiksa>Diposting
>Pajak & pelaporan
Register Pajak|Rekonsiliasi dokumen pajak masukan dan keluaran dengan invoice.|Dokumen=TAX-DEMO;Jenis=Keluaran~Masukan;Invoice=INV-0128;₨Dasar pengenaan=1000000;₨Pajak dokumen=0;Periode=2026-12|Tarif dan dokumen resmi diverifikasi finance sesuai transaksi.|Dicatat>Dicocokkan>Direkonsiliasi
Laporan Keuangan|Tinjau neraca saldo, laba rugi, neraca dan arus kas.|Laporan=Laba rugi~Neraca saldo~Neraca~Arus kas;Periode=2026-12;Cakupan=Konsolidasi~Per brand~Per cabang;Pembanding=2026-11;Pemeriksa=Finance lead|Laporan memakai jurnal terposting dan parameter periode yang sama.|Draf>Ditinjau>Disahkan
Tutup Buku|Pastikan subledger, stok, bank dan jurnal penutup telah cocok.|Periode=2026-12;Bank=Rekonsiliasi selesai;Stok=Opname selesai;Subledger=AR/AP sesuai;Penyetuju=Finance lead|Periode terkunci dibuka kembali melalui persetujuan dan jejak audit.|Terbuka>Ditinjau>Dikunci`,
);

define(
  16,
  `>Kas & bank
Rekening & Kas Kecil|Pantau rekening, kas cabang, pengisian dan pertanggungjawaban kas kecil.|Kode kas=PC-BG;Pemegang=Dina;₨Plafon=1500000;₨Saldo awal=1000000;₨Pengisian=250000;Bukti=PCV-001|Pengisian dan pengeluaran mengacu pada kas dan bukti yang sama.|Draf>Aktif>Direkonsiliasi
Penerimaan & Alokasi|Alokasikan DP, pelunasan atau penerimaan kolektif ke invoice.|Nomor terima=RCV-128;Pelanggan=PT Maju Contoh;Invoice=INV-0128;Rekening=Bank operasional;₨Diterima=500000;₨Dialokasikan=500000|Alokasi dibatasi nilai diterima dan saldo invoice.|Dicatat>Diverifikasi>Dialokasikan
Kas Keluar & Pembayaran|Bayar tagihan pemasok, reimbursement dan biaya operasional.|Voucher=PAY-010;Penerima=Mitra Apparel Contoh;Tagihan=VIN-010;Rekening=Bank operasional;₨Dibayar=850000;@Tanggal bayar=2026-12-16|Pembayaran memerlukan referensi tagihan atau bukti pengeluaran.|Draf>Disetujui>Dibayar
Rekonsiliasi Bank & Settlement|Cocokkan mutasi bank dan settlement toko dengan pembayaran ERP.|Mutasi bank=BNK-010;Sumber=Settlement marketplace~Transfer~QRIS;₨Bruto=150000;₨Potongan=3000;₨Netto bank=147000;Referensi ERP=RCV-128|Selisih bruto dikurangi potongan terhadap netto perlu ditelusuri.|Diimpor>Dicocokkan>Direkonsiliasi
>Utang & piutang
Piutang & Penagihan|Urutkan saldo terbuka, umur piutang dan janji bayar pelanggan.|Invoice=INV-0128;Pelanggan=PT Maju Contoh;₨Tagihan=1250000;₨Dibayar=500000;@Jatuh tempo=2026-12-20;PIC penagih=Rani|Saldo berjalan dihitung setelah pembayaran dan kredit teralokasi.|Terbuka>Ditagih>Lunas
Utang & Jadwal Bayar|Prioritaskan tagihan vendor menurut tenggat, saldo dan kas tersedia.|Tagihan=VIN-010;Vendor=VND-01;₨Nilai tagih=2550000;₨Sudah bayar=850000;@Jatuh tempo=2026-12-24;@Rencana bayar=2026-12-22|Pembayaran parsial menyisakan saldo terutang.|Terbuka>Dijadwalkan>Lunas
Nota Debit & Kredit|Koreksi nilai invoice karena retur, potongan atau klaim.|Nota=CN-010;Jenis=Kredit~Debit;Dokumen asal=INV-0128;₨Nilai koreksi=30000;Alasan=Retur dua pcs|Koreksi mengikat dokumen asal dan alasan disetujui.|Draf>Disetujui>Diposting`,
);
