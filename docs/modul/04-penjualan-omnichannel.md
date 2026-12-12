# 04 · Penjualan & Omnichannel

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/4)

**Kategori** Komersial & Pelanggan  
**Penanggung jawab usulan** Admin penjualan

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Quotation diterima, PO klien, struk POS atau event dari toko online |
| Hasil kerja | Order berkunci sumber dengan item, pembayaran dan alokasi pemenuhan |
| Pemeriksaan | Sales mengunci revisi harga dan spesifikasi. Finance menilai DP atau termin. |
| Pengecualian | Pembatalan sebagian sesudah SPK memerlukan rekonsiliasi bahan, tagihan dan pengembalian dana. |

**Terhubung ke** [CRM & Pelanggan](03-crm-pelanggan.md) · [Katalog & Harga](02-katalog-harga.md) · [SPK & Alur Pesanan](06-spk-alur-pesanan.md) · [Pengiriman & Logistik](13-pengiriman-logistik.md) · [Kas, Utang & Piutang](16-kas-utang-piutang.md)

## Navigasi

- Pesanan → [Pesanan Penjualan](#menu-1)
- Pesanan → [Offering & Quotation](#menu-2)
- Pesanan → [PO Pelanggan](#menu-3)
- Pesanan → [Kasir & POS](#menu-4)
- Kanal & penagihan → [Toko & Marketplace](#menu-5)
- Kanal & penagihan → [Invoice & DP](#menu-6)
- Kanal & penagihan → [Retur & Pembatalan](#menu-7)
- Kanal & penagihan → [Pengaturan Dokumen](#menu-8)
- Operasi omnichannel → [Pemetaan Listing & Varian](#menu-9)
- Operasi omnichannel → [Antrean Sinkronisasi Order](#menu-10)
- Operasi omnichannel → [Pemenuhan Terpisah](#menu-11)

<a id="menu-1"></a>

## 01 · Pesanan Penjualan

**Pesanan.** Satukan pesanan langsung, B2B, web dan marketplace dalam satu nomor internal. [Buka layar](../../web/index.html#/4/1)

**Alur status** Draf → Dikonfirmasi → Diproses → Selesai  
**Aturan bisnis yang dirancang** Simpan sumber harga dan referensi eksternal untuk rekonsiliasi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor order | Kunci rujukan nomor order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Pelanggan | Mencatat pelanggan yang dipakai pesanan penjualan saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Kanal | Sumber transaksi yang menentukan konteks harga, biaya platform dan pelaporan. | Pilihan | Wajib | B2B langsung / POS / Website / Marketplace |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Jumlah | Besaran jumlah untuk pesanan penjualan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Harga satuan | Nilai harga satuan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 25000 |
| Tenggat | Tanggal terakhir hasil pekerjaan harus tersedia bagi tahap berikutnya. | Tanggal | Wajib | 2026-12-15 |

### Alokasi pemenuhan

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** SKU varian · Cabang pelaksana · Gudang · Metode · #Jumlah

**Contoh** DTF-MTR · Bungur · Gudang pusat · Internal · 1

**Keputusan alternatif** Draf → Dibatalkan · Dikonfirmasi → Ditahan · Ditahan → Dikonfirmasi / Dibatalkan. Setiap keputusan mencatat alasan ke riwayat.

**Hasil perhitungan interaktif** Nilai pesanan. Nilai diperbarui saat field sumber berubah.

### Penerusan dokumen

- **Kirim brief ke desain.** Setelah status Dikonfirmasi tersimpan, buka draf Brief Desain. Mapping Nomor order → Pesanan, SKU → Produk. Brand, cabang dan referensi sumber dibawa ke tujuan.
- **Terbitkan draf SPK.** Setelah status Dikonfirmasi tersimpan, buka draf Penerbitan SPK. Mapping Nomor order → Order, SKU → SKU, Jumlah → Jumlah, Tenggat → Tenggat. Brand, cabang dan referensi sumber dibawa ke tujuan.
- **Siapkan tagihan.** Setelah status Dikonfirmasi tersimpan, buka draf Invoice & DP. Mapping Nomor order → Order. Brand, cabang dan referensi sumber dibawa ke tujuan.

<a id="menu-2"></a>

## 02 · Offering & Quotation

**Pesanan.** Ubah kebutuhan menjadi offering dan quotation berversi. [Buka layar](../../web/index.html#/4/2)

**Alur status** Draf → Dikirim → Diterima  
**Aturan bisnis yang dirancang** Satu quotation menyimpan revisi offering dan item yang ditawarkan.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Offering | Mencatat offering yang dipakai offering & quotation saat data ditinjau dan diteruskan. | Teks | Wajib | OFF-001 |
| Quotation | Mencatat quotation yang dipakai offering & quotation saat data ditinjau dan diteruskan. | Teks | Wajib | QUO-001 |
| Pelanggan | Mencatat pelanggan yang dipakai offering & quotation saat data ditinjau dan diteruskan. | Teks | Wajib | PT Maju Contoh |
| Rincian | Mencatat rincian yang dipakai offering & quotation saat data ditinjau dan diteruskan. | Teks | Wajib | 50 meter DTF |
| Nilai | Nilai nilai dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 1250000 |
| Masa berlaku | Tanggal masa berlaku dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-21 |

### Item quotation

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** SKU · Spesifikasi · Satuan · #Jumlah · #Harga satuan

**Contoh** DTF-MTR · Cetak 60 cm · meter · 10 · 25000

**Keputusan alternatif** Dikirim → Ditolak / Revisi · Revisi → Draf. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Rekam PO pelanggan.** Setelah status Diterima tersimpan, buka draf PO Pelanggan. Mapping Quotation → Quotation. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**B2B · B2B SALES › Offerings** · `/b2b/offerings`

- **Tombol / aksi** Refresh · Offering Baru · Detail · Download PDF · Edit · Hapus · Prev · Next · Batal · Simpan / Perbarui · Add Item
- **Modal / dialog** Offering Detail · Hapus Offering?
- **Field form & filter** Cari nomor / customer... · Customer B2B * · Tanggal Offering · Berlaku Sampai · Status · Category * · Description · Qty · Unit Price · Total · Catatan Dokumen · Diskon · PPN (%)
- **Kolom tabel** Nomor · Customer · Tanggal · Berlaku sampai · Total · Status · Aksi · Deskripsi · Qty · Harga · Total Tagihan
- **Permission aksi (role access)** `offeringCreate` · `offeringUpdate` · `offeringDelete`

**B2B · B2B SALES › Quotations** · `/b2b/quotations`

- **Tombol / aksi** Refresh · Quotation Baru · Detail · Download PDF · Edit · Hapus · Prev · Next · Batal · Simpan / Perbarui · Hapus pilihan · Add Item
- **Modal / dialog** Quotation Detail · Hapus Quotation?
- **Field form & filter** Cari nomor / customer... · Offering (opsional) · Customer B2B * · Tanggal Quotation · Berlaku Sampai · Payment Term (hari) · Status · Alasan Reject * · Mis. harga belum sesuai budget · Category * · Description · Qty · Unit Price · Total · Catatan Dokumen · Diskon · PPN (%)
- **Kolom tabel** Nomor · Customer · Tanggal · Term · Total · Status · PO Buyer · Aksi · Deskripsi · Qty · Harga · Total Tagihan
- **Permission aksi (role access)** `quotationCreate` · `quotationUpdate` · `quotationDelete`


<a id="menu-3"></a>

## 03 · PO Pelanggan

**Pesanan.** Cocokkan PO klien dengan quotation sebelum memesan kapasitas. [Buka layar](../../web/index.html#/4/3)

**Alur status** Diterima → Diverifikasi → Dikonversi  
**Aturan bisnis yang dirancang** Selisih jumlah dan harga perlu konfirmasi sales.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Nomor PO klien | Kunci rujukan nomor po klien untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | PO-MAJU-01 |
| Quotation | Mencatat quotation yang dipakai po pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | QUO-001 |
| Alamat tagih | Mencatat alamat tagih yang dipakai po pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | Jakarta |
| Termin | Mencatat termin yang dipakai po pelanggan saat data ditinjau dan diteruskan. | Teks | Wajib | 30 hari |
| Jumlah disetujui | Besaran jumlah disetujui untuk po pelanggan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Tenggat kirim | Tanggal tenggat kirim dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-15 |

### Penerusan dokumen

- **Bentuk pesanan dari PO.** Setelah status Diverifikasi tersimpan, buka draf Pesanan Penjualan. Mapping Jumlah disetujui → Jumlah, Tenggat kirim → Tenggat. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**B2B · B2B SALES › Purchase Orders** · `/b2b/purchase-orders`

- **Tombol / aksi** Refresh · PO Baru · Detail · Download PDF · Edit · Hapus · Prev · Next · Batal · Simpan / Perbarui · Hapus pilihan · Add Item
- **Modal / dialog** Purchase Order Detail · Hapus Purchase Order?
- **Field form & filter** Cari nomor / buyer PO / customer... · Quotation (opsional) · Customer B2B * · Merchant Tujuan (Invoice B2C) * · PO Buyer (dari upload Portal B2B) · Nomor PO Buyer · PO/2026/001 · Tanggal PO Buyer · Tanggal PO (internal) · Delivery Date · Delivery Address · Status · File PO Buyer (PDF/JPG/PNG/WEBP max 5MB) · Category * · Description · Qty · Unit Price · Total · Catatan Dokumen · Diskon · PPN (%)
- **Kolom tabel** Nomor PO · Buyer PO · Customer · Delivery · Total · Status · Aksi · Deskripsi · Qty · Harga · Total Tagihan
- **Permission aksi (role access)** `purchaseOrderCreate` · `purchaseOrderUpdate` · `purchaseOrderDelete`


<a id="menu-4"></a>

## 04 · Kasir & POS

**Pesanan.** Catat pesanan walk-in, metode bayar, pelanggan dan pengambilan. [Buka layar](../../web/index.html#/4/4)

**Alur status** Terbuka → Dibayar → Diserahkan  
**Aturan bisnis yang dirancang** Catat transaksi pada shift kasir dan cabang aktif.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Struk | Mencatat struk yang dipakai kasir & pos saat data ditinjau dan diteruskan. | Teks | Wajib | POS-001 |
| Kasir | Mencatat kasir yang dipakai kasir & pos saat data ditinjau dan diteruskan. | Teks | Wajib | Dina |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | SPB-HLS |
| Jumlah | Besaran jumlah untuk kasir & pos. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 10 |
| Total | Nilai total dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 150000 |
| Pembayaran | Menentukan pembayaran yang berlaku pada kasir & pos. Pilih satu nilai dari daftar. | Pilihan | Wajib | QRIS / Tunai / Transfer |
| Serah terima | Menentukan serah terima yang berlaku pada kasir & pos. Pilih satu nilai dari daftar. | Pilihan | Wajib | Ambil di toko / Kirim |

**Hasil perhitungan interaktif** Nilai per unit pada struk. Nilai diperbarui saat field sumber berubah.

<a id="menu-5"></a>

## 05 · Toko & Marketplace

**Kanal & penagihan.** Petakan listing setiap akun toko ke SKU varian induk. [Buka layar](../../web/index.html#/4/5)

**Alur status** Diimpor → Dicocokkan → Tersinkron  
**Aturan bisnis yang dirancang** Kunci impor memakai kanal, toko dan ID eksternal agar order tidak ganda.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Platform | Menentukan platform yang berlaku pada toko & marketplace. Pilih satu nilai dari daftar. | Pilihan | Wajib | Marketplace / Web brand |
| Akun toko | Mencatat akun toko yang dipakai toko & marketplace saat data ditinjau dan diteruskan. | Teks | Wajib | TCA contoh |
| SKU kanal | Mencatat sku kanal yang dipakai toko & marketplace saat data ditinjau dan diteruskan. | Teks | Wajib | SHIRT-M-BLK |
| SKU ERP | Mencatat sku erp yang dipakai toko & marketplace saat data ditinjau dan diteruskan. | Teks | Wajib | KCS-HTM-M-A4 |
| ID pesanan eksternal | Kunci rujukan id pesanan eksternal untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | EXT-001 |
| Biaya kanal | Nilai biaya kanal dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 2500 |

<a id="menu-6"></a>

## 06 · Invoice & DP

**Kanal & penagihan.** Tagih uang muka, pelunasan dan invoice termin dari PO atau order. [Buka layar](../../web/index.html#/4/6)

**Alur status** Draf → Terbit → Dibayar  
**Aturan bisnis yang dirancang** Alokasikan pembayaran terhadap saldo invoice yang sesuai.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Invoice | Kunci rujukan invoice untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Jenis tagihan | Menentukan jenis tagihan yang berlaku pada invoice & dp. Pilih satu nilai dari daftar. | Pilihan | Wajib | DP / Termin / Pelunasan |
| Nilai tagihan | Nilai nilai tagihan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 500000 |
| Jatuh tempo | Tanggal jatuh tempo dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-16 |
| Rekening tujuan | Mencatat rekening tujuan yang dipakai invoice & dp saat data ditinjau dan diteruskan. | Teks | Wajib | Bank operasional |

### Acuan backoffice PCI

**B2B · B2B SALES › Invoices B2B** · `/b2b/invoices`

- **Tombol / aksi** Refresh · Invoice Baru · Detail · Download PDF · Bayar · Edit · Hapus · Prev · Next · Batal · Simpan / Perbarui · Simpan Pembayaran · Ya, simpan · Hapus pilihan · Add Item · Konfirmasi / Tolak · Konfirmasi · Tolak
- **Modal / dialog** Update Invoice — Payment · Simpan pembayaran? · Invoice B2B Detail · Hapus Invoice B2B?
- **Field form & filter** Cari nomor / PO / customer... · Purchase Order * · Customer B2B * · Tanggal Invoice · Jatuh Tempo (opsional) · Tipe Pembayaran * · Total Payment * · Payment Date * · Payment Method * · Catatan (opsional) · Category * · Description · Qty · Unit Price · Total · Catatan Dokumen · Diskon · PPN (%) · Masuk ke rekening · Alasan penolakan · Mis. nominal tidak masuk ke rekening
- **Kolom tabel** Nomor · Customer · Tanggal · Jatuh Tempo · Total · Paid · Sisa · Status · Aksi · Payment Date · Created At · Keterangan · Method · Total Payment · Deskripsi · Qty · Harga · Total Tagihan
- **Permission aksi (role access)** `invoiceB2BCreate` · `invoiceB2BUpdate` · `invoiceB2BDelete` · `invoiceB2BPay`

**B2B · FINANCE ACCOUNTING › Manual Invoice** · `/finance/manual-invoices`

- **Tombol / aksi** Refresh · Manual Invoice Baru · Batal pilih · Posting Draft · Detail · Bayar · Edit · Hapus · Prev · Next · Batal · Simpan Draft · Simpan & Posting / Perbarui · Tambah Item · Hapus item · Posting · Tutup
- **Modal / dialog** Manual Invoice Detail · Hasil Posting · Hapus Manual Invoice?
- **Field form & filter** Cari nomor / vendor... · Nama Vendor * · Nama toko / PT · Telepon · Alamat · Tanggal Invoice * · Jatuh Tempo (opsional) · Items * · Deskripsi · Barang / jasa · Qty · Harga Satuan · COA v2 * (akun beban / aset) · Catatan (opsional) · Diskon Total · Catatan · Foto / PDF Struk (opsional) · Sudah langsung dibayar (skip Bill, langsung Account Payable) · Metode Pembayaran · Jumlah Bayar · Tanggal Bayar
- **Kolom tabel** Nomor · Vendor · Tanggal · Jatuh Tempo · Total · Paid · Sisa · Status · Aksi · Deskripsi · COA · Qty · Harga · Sub Total · Nomor AP · Metode · Tipe · Jumlah
- **Permission aksi (role access)** `manualInvoiceCreate` · `manualInvoiceUpdate` · `manualInvoiceDelete` · `manualInvoicePay` · `manualInvoicePost`

**TCA · OPERATIONAL › Invoices** · `/invoices`

- **Tombol / aksi** Buat Invoice · Memuat… · Invoice Reguler · Sticky Notes · Draft (E-Commerce) · Menyusun… / Export Excel · Chat AI · Refresh · Reset Filter · Buat Sticky Note · Omzet
- **Field form & filter** Cari no. invoice, customer, telepon… · Cari sticky note...
- **Permission aksi (role access)** `viewOnly`


<a id="menu-7"></a>

## 07 · Retur & Pembatalan

**Kanal & penagihan.** Lacak item batal, barang kembali dan pengembalian dana. [Buka layar](../../web/index.html#/4/7)

**Alur status** Diajukan → Diperiksa → Diselesaikan  
**Aturan bisnis yang dirancang** Jumlah retur dibatasi jumlah terkirim dikurangi retur sebelumnya.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | SPB-HLS |
| Jumlah retur | Besaran jumlah retur untuk retur & pembatalan. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Alasan | Dasar keputusan atau penyimpangan yang perlu tersedia untuk tinjauan ulang. | Teks | Wajib | Jumlah salah |
| Disposisi | Menentukan disposisi yang berlaku pada retur & pembatalan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Stok kembali / Reject / Cetak ulang |
| Refund | Nilai refund dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 30000 |

### Acuan backoffice PCI

**TCA · OTHERS › Trash › Invoices** · `/invoices-trash`

- **Tombol / aksi** Pulihkan · Hapus permanen · Reset · Refresh
- **Kolom tabel** No. Invoice · Tgl. Invoice · Customer · Total · Status · Aksi


<a id="menu-8"></a>

## 08 · Pengaturan Dokumen

**Kanal & penagihan.** Kelola format nomor dan informasi cetak per brand. [Buka layar](../../web/index.html#/4/8)

**Alur status** Draf → Aktif → Arsip  
**Aturan bisnis yang dirancang** Nomor dokumen final unik dalam brand dan periode.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Jenis dokumen | Menentukan jenis dokumen yang berlaku pada pengaturan dokumen. Pilih satu nilai dari daftar. | Pilihan | Wajib | Quotation / Invoice / PO |
| Prefiks | Mencatat prefiks yang dipakai pengaturan dokumen saat data ditinjau dan diteruskan. | Teks | Wajib | PCI-QUO |
| Rekening | Mencatat rekening yang dipakai pengaturan dokumen saat data ditinjau dan diteruskan. | Teks | Wajib | Bank contoh |
| Termin standar | Mencatat termin standar yang dipakai pengaturan dokumen saat data ditinjau dan diteruskan. | Teks | Wajib | 30 hari |
| Catatan cetak | Mencatat catatan cetak yang dipakai pengaturan dokumen saat data ditinjau dan diteruskan. | Teks | Wajib | Harga berlaku tujuh hari |

### Acuan backoffice PCI

**B2B · B2B SALES › Pengaturan Dokumen** · `/b2b/document-settings`

- **Tombol / aksi** Simpan · Tambah rekening · Hapus rekening
- **Field form & filter** Bank · No. rekening · Atas nama · Catatan pembayaran (opsional)
- **Permission aksi (role access)** `b2bDocumentSettingsManage`


<a id="menu-9"></a>

## 09 · Pemetaan Listing & Varian

**Operasi omnichannel.** Petakan beberapa listing serta paket promosi ke SKU internal per toko. [Buka layar](../../web/index.html#/4/9)

**Alur status** Draf → Diperiksa → Aktif  
**Aturan bisnis yang dirancang** Kunci toko, listing dan varian kanal harus unik.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Toko | Mencatat toko yang dipakai pemetaan listing & varian saat data ditinjau dan diteruskan. | Teks | Wajib | TCA contoh |
| ID listing | Kunci rujukan id listing untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | LIST-100 |
| ID varian kanal | Kunci rujukan id varian kanal untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BLK-M |
| SKU induk | Identitas tetap produk sebelum dibedakan menurut kombinasi atribut. | Teks | Wajib | KCS-DTF |
| SKU pemenuhan | Mencatat sku pemenuhan yang dipakai pemetaan listing & varian saat data ditinjau dan diteruskan. | Teks | Wajib | KCS-HTM-M-A4 |
| Isi per paket | Besaran isi per paket untuk pemetaan listing & varian. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |

<a id="menu-10"></a>

## 10 · Antrean Sinkronisasi Order

**Operasi omnichannel.** Tinjau impor duplikat, perubahan status kanal, dan order yang gagal dicocokkan. [Buka layar](../../web/index.html#/4/10)

**Alur status** Diterima → Ditinjau → Diproses  
**Aturan bisnis yang dirancang** Satu event berhasil diterapkan satu kali per akun toko.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Toko | Mencatat toko yang dipakai antrean sinkronisasi order saat data ditinjau dan diteruskan. | Teks | Wajib | TCA contoh |
| Order eksternal | Kunci rujukan order eksternal untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | EXT-001 |
| ID event | Kunci rujukan id event untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | EVT-202612-01 |
| Jenis | Memilih perlakuan operasional yang berlaku untuk catatan ini. | Pilihan | Wajib | Order masuk / Pembatalan / Perubahan alamat |
| Hasil pemetaan | Menentukan hasil pemetaan yang berlaku pada antrean sinkronisasi order. Pilih satu nilai dari daftar. | Pilihan | Wajib | Perlu tinjau / Cocok |
| Percobaan | Besaran percobaan untuk antrean sinkronisasi order. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 1 |

<a id="menu-11"></a>

## 11 · Pemenuhan Terpisah

**Operasi omnichannel.** Pecah satu order menjadi kiriman toko, workshop internal dan vendor langsung. [Buka layar](../../web/index.html#/4/11)

**Alur status** Draf → Dialokasikan → Dilepas  
**Aturan bisnis yang dirancang** Total alokasi seluruh grup dibatasi sisa kuantitas order.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| Baris | Mencatat baris yang dipakai pemenuhan terpisah saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-MTR |
| Lokasi pemenuh | Mencatat lokasi pemenuh yang dipakai pemenuhan terpisah saat data ditinjau dan diteruskan. | Teks | Wajib | Bungur |
| Mode | Menentukan mode yang berlaku pada pemenuhan terpisah. Pilih satu nilai dari daftar. | Pilihan | Wajib | Internal / Dropship vendor / Ambil di toko |
| Jumlah alokasi | Besaran jumlah alokasi untuk pemenuhan terpisah. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 25 |
| Grup kiriman | Mencatat grup kiriman yang dipakai pemenuhan terpisah saat data ditinjau dan diteruskan. | Teks | Wajib | SPLIT-A |
