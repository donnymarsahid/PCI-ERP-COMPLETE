# Model bisnis PT Pusat Cetak Indonesia

## Dasar rancangan

**Dari brief dan chat PCI.** Perusahaan beroperasi multi-brand, multi-e-commerce, B2B, B2C dan hybrid. Brand, cabang dan gudang merupakan dimensi berbeda. Diskusi “Modul ERP Pusat Cetak” menetapkan 20 modul dalam lima kategori utama. Keenam mockup menjadi spesifikasi visual untuk beranda, ringkasan Katalog & Harga, harga bertingkat, ringkasan CRM, daftar produk dan detail produk.

**Dari situs perusahaan.** Workshop berada di Bungur, Senen, Jakarta Pusat. Layanan publik meliputi DTF meteran, kaos dan seragam, tas spunbond, UV DTF, sublimasi serta desain. PCI melayani perusahaan, instansi, komunitas, reseller dan mitra maklon. Proses B2B yang dipublikasikan mencakup konsultasi, penawaran, PO, proof, produksi, QC, kirim dan invoice. [Profil dan layanan PCI](https://pusatcetakindonesia.com/)

**Dari backoffice internal.** Indeks MCP MODUL PCI mencatat 73 halaman B2B pada commit `e3f5fab` dan 26 halaman TCA pada `632d91a`, diindeks 11 Desember 2026. B2B memuat Offering → Quotation → PO → Invoice, CRM, keuangan, inventori, HRIS, rekrutmen dan payroll. TCA memuat invoice toko, SPK, Smart Queue berbasis invoice, merchant, stok, CMS e-commerce dan waste log. Detail yang tersedia ditampilkan di Spesifikasi menu terkait. Sebagian rute rekrutmen disamarkan oleh sumber. [Dashboard PCI](https://dashboard.pusatcetakindonesia.com/) · [Backoffice TCA](https://backoffice.tinggalcetakaja.com/)

**Acuan visual.** Logo, foto workshop dan font keluarga Jakarta berasal dari aset publik situs perusahaan. Dashboard publik menggunakan latar abu muda serta warna primer biru tua. Enam mockup menambahkan sidebar teal gelap, seleksi cyan dan aksi utama oranye. Prototipe menggabungkan identitas tersebut dalam navigasi, hierarki judul, tabel dan panel detail. [Situs perusahaan](https://pusatcetakindonesia.com/) · [Dashboard ERP](https://dashboard.pusatcetakindonesia.com/)

## Dimensi yang mengikuti dokumen

| Dimensi | Fungsi dalam ERP | Contoh penggunaan |
|---|---|---|
| Entitas hukum | Pemilik invoice, akun dan kewajiban | PT Pusat Cetak Indonesia |
| Brand penjual | Identitas komersial dan atribusi omzet | PCI atau Tinggal Cetak Aja |
| Cabang penjual | Lokasi penerima pesanan dan target unit | Workshop atau toko ilustrasi |
| Cabang pemenuh | Lokasi yang mengerjakan atau mengirim | Order web TCA dikerjakan workshop Bungur |
| Kanal dan merchant | Asal order serta kunci mapping dan settlement | POS, B2B langsung, website, akun marketplace |
| Pelanggan dan PIC | Pihak yang memesan, menyetujui proof, ditagih atau menerima | Satu perusahaan dapat mempunyai beberapa PIC |
| Gudang, bin dan lot | Lokasi dan kepemilikan fisik bahan | Film PET per roll, kaos polos per ukuran, barang titipan vendor |
| SKU induk dan varian | Identitas katalog dan kombinasi yang dijual | Kaos DTF, ukuran M, hitam, cetak depan A4 |
| Satuan | Dasar konversi transaksi ke stok dan biaya | Beli lusin, simpan pcs, jual pcs. Film dibeli per roll dan dipakai per meter |
| Rute pemenuhan | Penanggung jawab bahan dan tiap tahap pekerjaan | Vendor memasok kaos, PCI mencetak dan press, QC internal |

## Empat perjalanan pesanan untuk review PCI

| Perjalanan | Keputusan utama | Dokumen dan rekonsiliasi |
|---|---|---|
| DTF meteran untuk reseller | Lebar efektif, kapasitas, harga tier atau kontrak, ukuran file, kebutuhan meter | SKU meteran → simulasi → order → batch film → QC → kirim. Telusuri selisih panjang terpakai, waste dan panjang ditagih |
| Seragam korporat | PIC terpisah, batas anggaran, PO, sampel warna, desain per ukuran, termin, multi-alamat | Offering → quotation berversi → PO pelanggan → SPK per rute → proof → produksi → kirim parsial → invoice → alokasi penerimaan |
| Order ritel via toko online | Listing dan varian per akun, pembayaran kanal, biaya platform, pickup atau ekspedisi | ID event toko → order ERP → reservasi atau produksi → resi → settlement bruto, komisi, voucher dan netto |
| Produk hybrid internal/vendor | Vendor bahan polos atau maklon jahit, file rilis, stok titipan, hasil baik, rework | SPK induk → order maklon → titip bahan → hasil kembali atau dropship → QC → HPP gabungan internal dan vendor |

## Batas pengetahuan dan keputusan desain

Kategori dan nama 20 modul mengikuti chat terdahulu. Dua ringkasan modul mengikuti 12 menu pada gambar. Pengelompokan rinci 18 modul lainnya, 174 submenu keseluruhan, status, tanggung jawab, transfer dokumen dan rumus yang diusulkan merupakan rancangan untuk review pemilik proses PCI.

Angka keuangan, volume, nama karyawan atau mitra contoh, cabang “Toko demo”, tanggal operasional, kuota, margin 15%, batas diskon 5% dan tarif DTF bersifat ilustratif. Status legal brand, daftar cabang dan merchant sebenarnya, tarif kontrak, struktur COA, kebijakan pajak dan payroll perlu dikonfirmasi oleh pemilik data PCI. Bukti presensi perangkat serta integrasi marketplace dalam prototipe diwakili catatan contoh.

## Keputusan untuk sesi validasi developer

| Pemilik proses | Keputusan | Dampak implementasi |
|---|---|---|
| Owner & finance | Brand yang berbagi entitas, rekening serta persetujuan lintas cabang | Scope data, eliminasi antarunit, invoice dan laporan konsolidasi |
| Sales & toko | Urutan kontrak, segmen, tier, promosi dan kanal; pembulatan ukuran pecahan | Mesin harga dan salinan harga saat order disetujui |
| Desain & produksi | SKU yang membutuhkan proof, sampel fisik, BOM, rute vendor atau kombinasi | Prasyarat rilis SPK dan rebill revisi |
| Gudang & QC | Satuan roll, sisa layak pakai, toleransi cacat dan aturan karantina | Saldo tersedia, traceability dan biaya cetak ulang |
| Finance & HR | Level persetujuan, biaya dapat dikapitalisasi, komponen payroll, aturan tutup periode | Otorisasi, jurnal, slip dan audit |
| Tim kanal | Platform, akun, identitas event, komponen settlement dan mode fulfillment yang benar-benar digunakan | Kontrak adapter dan rekonsiliasi per merchant |
