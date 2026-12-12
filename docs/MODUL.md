# Peta modul dan spesifikasi PCI ERP

Lima kategori memuat 20 modul, 174 submenu dan 1046 definisi field inti. Jumlah field dihitung per submenu sehingga field seperti SKU dan nomor dokumen dihitung kembali saat dipakai dalam konteks lain. Field tambahan produk, tarif bertingkat, metadata dan kendali sistem dijelaskan tersendiri.

[Model bisnis dan keputusan PCI](BISNIS.md) · [Arsitektur full stack](FULL-STACK.md) · [Buka prototipe](../web/index.html)

## Komersial & Pelanggan

| Modul | Kelompok menu | Submenu | Field inti |
|---|---|---:|---:|
| [02 · Katalog & Harga](modul/02-katalog-harga.md) | Data produk, Aturan harga, Pengendalian | 12 | 75 |
| [03 · CRM & Pelanggan](modul/03-crm-pelanggan.md) | Pelanggan, Penjualan, Layanan, Pengendalian | 12 | 72 |
| [04 · Penjualan & Omnichannel](modul/04-penjualan-omnichannel.md) | Pesanan, Kanal & penagihan, Operasi omnichannel | 11 | 67 |
| [19 · Marketing & Multi-Brand](modul/19-marketing-multi-brand.md) | Brand & konten, Kampanye, Pengembangan brand | 8 | 47 |

## Produksi & Kualitas

| Modul | Kelompok menu | Submenu | Field inti |
|---|---|---:|---:|
| [05 · Desain & Pracetak](modul/05-desain-pracetak.md) | Brief & file, Persetujuan & rilis, Standar pracetak | 8 | 48 |
| [06 · SPK & Alur Pesanan](modul/06-spk-alur-pesanan.md) | Instruksi kerja, Pelaksanaan, Kontrol pesanan | 8 | 49 |
| [07 · Produksi & Finishing](modul/07-produksi-finishing.md) | Standar produksi, Pelaksanaan, Teknik & bahan | 9 | 57 |
| [08 · Perencanaan & Kapasitas](modul/08-perencanaan-kapasitas.md) | Perencanaan, Kebutuhan & kendala, Janji kirim | 8 | 46 |
| [12 · Mutu & Cetak Ulang](modul/12-mutu-cetak-ulang.md) | Inspeksi, Tindakan korektif, Biaya mutu | 8 | 48 |

## Pengadaan & Logistik

| Modul | Kelompok menu | Submenu | Field inti |
|---|---|---:|---:|
| [09 · Vendor & Subkontrak](modul/09-vendor-subkontrak.md) | Mitra & tarif, Subkontrak, Pengawasan mitra | 7 | 42 |
| [10 · Pembelian & Pengadaan](modul/10-pembelian-pengadaan.md) | Pengajuan, Pemesanan & penerimaan, Pengendalian belanja | 8 | 50 |
| [11 · Persediaan & Gudang](modul/11-persediaan-gudang.md) | Master & saldo, Pergerakan, Kendali material | 9 | 54 |
| [13 · Pengiriman & Logistik](modul/13-pengiriman-logistik.md) | Persiapan, Pengiriman, Layanan pelanggan | 7 | 44 |

## Keuangan & Profitabilitas

| Modul | Kelompok menu | Submenu | Field inti |
|---|---|---:|---:|
| [14 · HPP & Profitabilitas](modul/14-hpp-profitabilitas.md) | Komponen biaya, Analisis, Analisis keputusan | 8 | 47 |
| [15 · Akuntansi & Pajak](modul/15-akuntansi-pajak.md) | Pembukuan, Pajak & pelaporan, Kontrol transaksi | 9 | 53 |
| [16 · Kas, Utang & Piutang](modul/16-kas-utang-piutang.md) | Kas & bank, Utang & piutang, Risiko & proyeksi | 9 | 53 |

## Manajemen & Sumber Daya

| Modul | Kelompok menu | Submenu | Field inti |
|---|---|---:|---:|
| [01 · Struktur & Master Data](modul/01-struktur-master-data.md) | Organisasi, Akses & referensi, Tata kelola data | 8 | 43 |
| [17 · SDM & Penggajian](modul/17-sdm-penggajian.md) | SDM, Penggajian, Kapasitas tenaga kerja | 10 | 61 |
| [18 · Aset & Perawatan](modul/18-aset-perawatan.md) | Aset, Pemeliharaan, Keandalan mesin | 7 | 41 |
| [20 · Dashboard & Pengendalian](modul/20-dashboard-pengendalian.md) | Kinerja, Pusat kontrol, Pengendalian lintas unit | 8 | 49 |

## Cara membaca satu menu

Setiap berkas modul memuat masukan dan keluaran, pemilik proses, pengecualian, hubungan lintas modul, kelompok menu, fungsi, data masukan, contoh pengisian, alur status, aturan bisnis, hasil perhitungan dan alih dokumen yang tersedia. Bagian acuan backoffice menautkan kemampuan yang terindeks dengan rancangan ERP. Fungsi yang dirancang dapat melampaui kemampuan kedua backoffice.

## Pola interaksi bersama

Daftar mendukung pencarian isi, filter brand, cabang dan status, ekspor CSV dan panel ringkasan. Detail memuat field yang dapat diubah, riwayat, workflow dan spesifikasi. Perubahan disimpan saat pengguna menekan Simpan perubahan atau melakukan aksi status. Tindakan penerusan membuka draf tujuan yang perlu diperiksa dan dilengkapi.

Brand dan cabang pada semua record wajib berasal dari ruang demo. ID internal membedakan dua record bernama sama. Riwayat mencatat aktor ilustrasi, waktu dan peristiwa. Waktu ditampilkan sebagai WIB.

## Cakupan acuan backoffice

99 entri dari MCP MODUL PCI dipetakan ke menu rancangan. Entri dapat berupa halaman utama, detail, pengaturan maupun autentikasi. Beberapa halaman hanya menyediakan nama atau aksi ringkas.

| Aplikasi | Halaman sumber | Modul / menu tujuan |
|---|---|---|
| B2B | (di luar sidebar) · `/` | [Dashboard & Pengendalian / Ringkasan Owner](modul/20-dashboard-pengendalian.md#menu-1) |
| B2B | (di luar sidebar) · `/create-password/[slug]` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| B2B | (di luar sidebar) · `/login` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| B2B | (di luar sidebar) · `/loker-management/questions` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | (di luar sidebar) · `/payroll/runs/[id]` | [SDM & Penggajian / Payroll & Slip](modul/17-sdm-penggajian.md#menu-7) |
| B2B | ADMIN MANAGEMENT › Admin Management · `/admin-management` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| B2B | ADMIN MANAGEMENT › Role Access · `/role-access` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| B2B | PRESENSI KARYAWAN › Assignment Shift · `/attendance/assignments` | [SDM & Penggajian / Shift & Penugasan](modul/17-sdm-penggajian.md#menu-3) |
| B2B | PRESENSI KARYAWAN › Perangkat Absensi · `/attendance/devices` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | PRESENSI KARYAWAN › Karyawan · `/attendance/employees` | [SDM & Penggajian / Karyawan & Penempatan](modul/17-sdm-penggajian.md#menu-1) |
| B2B | PRESENSI KARYAWAN › Log Presensi · `/attendance/logs` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | PRESENSI KARYAWAN › Log Invalid · `/attendance/pending-logs` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | PRESENSI KARYAWAN › Performa Presensi · `/attendance/performance` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | PRESENSI KARYAWAN › Shift Kerja · `/attendance/shifts` | [SDM & Penggajian / Shift & Penugasan](modul/17-sdm-penggajian.md#menu-3) |
| B2B | PRESENSI KARYAWAN › Rekap Harian · `/attendance/summary` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | B2B SALES › B2B Customers · `/b2b/customers` | [CRM & Pelanggan / Database Pelanggan](modul/03-crm-pelanggan.md#menu-1) |
| B2B | B2B SALES › Pengaturan Dokumen · `/b2b/document-settings` | [Penjualan & Omnichannel / Pengaturan Dokumen](modul/04-penjualan-omnichannel.md#menu-8) |
| B2B | B2B SALES › Invoices B2B · `/b2b/invoices` | [Penjualan & Omnichannel / Invoice & DP](modul/04-penjualan-omnichannel.md#menu-6) |
| B2B | B2B SALES › Offerings · `/b2b/offerings` | [Penjualan & Omnichannel / Offering & Quotation](modul/04-penjualan-omnichannel.md#menu-2) |
| B2B | B2B SALES › Purchase Orders · `/b2b/purchase-orders` | [Penjualan & Omnichannel / PO Pelanggan](modul/04-penjualan-omnichannel.md#menu-3) |
| B2B | B2B SALES › Quotations · `/b2b/quotations` | [Penjualan & Omnichannel / Offering & Quotation](modul/04-penjualan-omnichannel.md#menu-2) |
| B2B | CRM & MARKETING › Broadcast WhatsApp · `/crm/broadcasts` | [Marketing & Multi-Brand / Audiens & Pesan](modul/19-marketing-multi-brand.md#menu-4) |
| B2B | CRM & MARKETING › Performa Customer · `/crm/customer-performance` | [CRM & Pelanggan / Retensi & Loyalitas](modul/03-crm-pelanggan.md#menu-10) |
| B2B | CRM & MARKETING › Database Lead · `/crm/leads` | [CRM & Pelanggan / Prospek & Pipeline](modul/03-crm-pelanggan.md#menu-4) |
| B2B | CRM & MARKETING › Template Pesan · `/crm/templates` | [Marketing & Multi-Brand / Audiens & Pesan](modul/19-marketing-multi-brand.md#menu-4) |
| B2B | CRM & MARKETING › Perangkat WhatsApp · `/crm/whatsapp-devices` | [Marketing & Multi-Brand / Audiens & Pesan](modul/19-marketing-multi-brand.md#menu-4) |
| B2B | Dashboard · `/dashboard` | [Dashboard & Pengendalian / Ringkasan Owner](modul/20-dashboard-pengendalian.md#menu-1) |
| B2B | FINANCE ACCOUNTING › Journals › Account Payable · `/finance/account-payables` | [Kas, Utang & Piutang / Utang & Jadwal Bayar](modul/16-kas-utang-piutang.md#menu-6) |
| B2B | FINANCE ACCOUNTING › Journals › Account Receive · `/finance/account-receives` | [Kas, Utang & Piutang / Piutang & Penagihan](modul/16-kas-utang-piutang.md#menu-5) |
| B2B | FINANCE ACCOUNTING › Journals › Adjusting Entry · `/finance/adjusting-entries` | [Akuntansi & Pajak / Jurnal Penyesuaian & Penutup](modul/15-akuntansi-pajak.md#menu-4) |
| B2B | FINANCE ACCOUNTING › Report Finance › Balance Sheet · `/finance/balance-sheet` | [Akuntansi & Pajak / Laporan Keuangan](modul/15-akuntansi-pajak.md#menu-6) |
| B2B | FINANCE ACCOUNTING › Journals › Bill · `/finance/bills` | [Kas, Utang & Piutang / Utang & Jadwal Bayar](modul/16-kas-utang-piutang.md#menu-6) |
| B2B | FINANCE ACCOUNTING › Report Finance › Cash Flow (Arus Kas) · `/finance/cash-flow` | [Akuntansi & Pajak / Laporan Keuangan](modul/15-akuntansi-pajak.md#menu-6) |
| B2B | FINANCE ACCOUNTING › Chart of Accounts · `/finance/chart-of-accounts` | [Akuntansi & Pajak / Bagan Akun & Periode](modul/15-akuntansi-pajak.md#menu-1) |
| B2B | FINANCE ACCOUNTING › Journals › Closing Entries · `/finance/closing-entries` | [Akuntansi & Pajak / Jurnal Penyesuaian & Penutup](modul/15-akuntansi-pajak.md#menu-4) |
| B2B | FINANCE ACCOUNTING › COA · `/finance/coa` | [Akuntansi & Pajak / Bagan Akun & Periode](modul/15-akuntansi-pajak.md#menu-1) |
| B2B | FINANCE ACCOUNTING › Journals › Debit Note · `/finance/debit-notes` | [Kas, Utang & Piutang / Nota Debit & Kredit](modul/16-kas-utang-piutang.md#menu-7) |
| B2B | FINANCE ACCOUNTING › Journals › Jurnal Umum · `/finance/general-journal` | [Akuntansi & Pajak / Jurnal Umum](modul/15-akuntansi-pajak.md#menu-2) |
| B2B | FINANCE ACCOUNTING › General Ledger · `/finance/general-ledger` | [Akuntansi & Pajak / Buku Besar](modul/15-akuntansi-pajak.md#menu-3) |
| B2B | FINANCE ACCOUNTING › Kas Keluar · `/finance/kas-keluar` | [Kas, Utang & Piutang / Kas Keluar & Pembayaran](modul/16-kas-utang-piutang.md#menu-3) |
| B2B | FINANCE ACCOUNTING › Manual Invoice · `/finance/manual-invoices` | [Penjualan & Omnichannel / Invoice & DP](modul/04-penjualan-omnichannel.md#menu-6) |
| B2B | FINANCE ACCOUNTING › Performance › Order Items · `/finance/order-items-performance` | [HPP & Profitabilitas / Margin & Profitabilitas](modul/14-hpp-profitabilitas.md#menu-5) |
| B2B | FINANCE ACCOUNTING › Petty Cash · `/finance/petty-cash` | [Kas, Utang & Piutang / Rekening & Kas Kecil](modul/16-kas-utang-piutang.md#menu-1) |
| B2B | FINANCE ACCOUNTING › Report Finance › Profit & Loss · `/finance/profit-loss` | [Akuntansi & Pajak / Laporan Keuangan](modul/15-akuntansi-pajak.md#menu-6) |
| B2B | FINANCE ACCOUNTING › Report Finance › Trial Balance · `/finance/trial-balance` | [Akuntansi & Pajak / Laporan Keuangan](modul/15-akuntansi-pajak.md#menu-6) |
| B2B | APPROVAL KARYAWAN › Ringkasan HRIS · `/hris/dashboard` | [SDM & Penggajian / Karyawan & Penempatan](modul/17-sdm-penggajian.md#menu-1) |
| B2B | APPROVAL KARYAWAN › Izin Libur · `/hris/izin` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | APPROVAL KARYAWAN › Kasbon · `/hris/kasbon` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | APPROVAL KARYAWAN › Koreksi Absensi · `/hris/koreksi` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | APPROVAL KARYAWAN › Lembur · `/hris/lembur` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | APPROVAL KARYAWAN › Mangkir Karyawan · `/hris/mangkir` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | APPROVAL KARYAWAN › Presensi Karyawan · `/hris/presensi` | [SDM & Penggajian / Presensi & Koreksi](modul/17-sdm-penggajian.md#menu-4) |
| B2B | APPROVAL KARYAWAN › Izin Sakit · `/hris/sakit` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | APPROVAL KARYAWAN › Monitor Shift · `/hris/shift-monitor` | [SDM & Penggajian / Shift & Penugasan](modul/17-sdm-penggajian.md#menu-3) |
| B2B | APPROVAL KARYAWAN › Tukar Hari Kerja · `/hris/tukar-hari` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | APPROVAL KARYAWAN › Tukar Shift · `/hris/tukar-shift` | [SDM & Penggajian / Izin, Lembur & Kasbon](modul/17-sdm-penggajian.md#menu-5) |
| B2B | PENGGAJIAN & INSENTIF › Pencapaian Insentif · `/incentive/achievements` | [SDM & Penggajian / Insentif & Pencapaian](modul/17-sdm-penggajian.md#menu-8) |
| B2B | PENGGAJIAN & INSENTIF › Program Insentif · `/incentive/programs` | [SDM & Penggajian / Insentif & Pencapaian](modul/17-sdm-penggajian.md#menu-8) |
| B2B | PENGGAJIAN & INSENTIF › Aturan Telat · `/payroll/rules` | [SDM & Penggajian / Komponen & Aturan Gaji](modul/17-sdm-penggajian.md#menu-6) |
| B2B | PENGGAJIAN & INSENTIF › Penggajian (Runs) · `/payroll/runs` | [SDM & Penggajian / Payroll & Slip](modul/17-sdm-penggajian.md#menu-7) |
| B2B | INVENTORI › Dashboard Stok · `/inventory/dashboard` | [Persediaan & Gudang / Saldo & Reservasi](modul/11-persediaan-gudang.md#menu-3) |
| B2B | INVENTORI › Bahan Baku · `/inventory/materials` | [Persediaan & Gudang / Bahan Baku & SKU](modul/11-persediaan-gudang.md#menu-1) |
| B2B | INVENTORI › Harga Vendor Cetak · `/inventory/printing-price` | [Vendor & Subkontrak / Tarif & SLA Vendor](modul/09-vendor-subkontrak.md#menu-2) |
| B2B | INVENTORI › Stock In · `/inventory/stock-in` | [Persediaan & Gudang / Stok Masuk](modul/11-persediaan-gudang.md#menu-4) |
| B2B | INVENTORI › Stock Out · `/inventory/stock-out` | [Persediaan & Gudang / Stok Keluar](modul/11-persediaan-gudang.md#menu-5) |
| B2B | REKRUTMEN › Link Loker · `/loker-management` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › Big Five › Kategori · `/[disembunyikan]` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › Big Five › Komposisi · `/[disembunyikan]` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › DISC › Kategori · `/[disembunyikan]` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › DISC › Komposisi · `/[disembunyikan]` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › Posisi Lamaran · `/loker-management/positions` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › Big Five › Bank Soal · `/loker-management/questions/[category]` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| B2B | REKRUTMEN › Pelamar Loker · `/loker-management/submissions` | [SDM & Penggajian / Rekrutmen & Seleksi](modul/17-sdm-penggajian.md#menu-2) |
| TCA | Dashboard · `/` | [Dashboard & Pengendalian / Ringkasan Owner](modul/20-dashboard-pengendalian.md#menu-1) |
| TCA | MASTER DATA › Admin Management › Admin · `/admin` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| TCA | MASTER DATA › Inventories › Categories · `/categories` | [Struktur & Master Data / Referensi & Kategori](modul/01-struktur-master-data.md#menu-6) |
| TCA | MASTER DATA › Customers · `/customers` | [CRM & Pelanggan / Database Pelanggan](modul/03-crm-pelanggan.md#menu-1) |
| TCA | MASTER DATA › Inventories › Master Data Stock · `/master-data-stock` | [Persediaan & Gudang / Bahan Baku & SKU](modul/11-persediaan-gudang.md#menu-1) |
| TCA | MASTER DATA › Merchant · `/merchant` | [Struktur & Master Data / Kanal & Merchant](modul/01-struktur-master-data.md#menu-3) |
| TCA | MASTER DATA › Inventories › Products · `/products` | [Katalog & Harga / Produk & Jasa](modul/02-katalog-harga.md#menu-1) |
| TCA | MASTER DATA › Admin Management › Roles · `/role` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| TCA | MASTER DATA › Admin Management › Role Access · `/role-access` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| TCA | MASTER DATA › Inventories › Stock In · `/stock-in` | [Persediaan & Gudang / Stok Masuk](modul/11-persediaan-gudang.md#menu-4) |
| TCA | MASTER DATA › Inventories › Stock Out · `/stock-out` | [Persediaan & Gudang / Stok Keluar](modul/11-persediaan-gudang.md#menu-5) |
| TCA | MASTER DATA › Inventories › Sub Categories · `/sub-categories` | [Struktur & Master Data / Referensi & Kategori](modul/01-struktur-master-data.md#menu-6) |
| TCA | (di luar sidebar) · `/auth/signin` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| TCA | (di luar sidebar) · `/create-password/[slug]` | [Struktur & Master Data / Pengguna & Peran](modul/01-struktur-master-data.md#menu-4) |
| TCA | E-COMMERCE › Website TCA › FAQ · `/ecommerce/faqs` | [Marketing & Multi-Brand / CMS & Etalase](modul/19-marketing-multi-brand.md#menu-2) |
| TCA | E-COMMERCE › Website TCA › Panduan · `/ecommerce/guides` | [Marketing & Multi-Brand / CMS & Etalase](modul/19-marketing-multi-brand.md#menu-2) |
| TCA | E-COMMERCE › Website TCA › SEO · `/ecommerce/seo` | [Marketing & Multi-Brand / CMS & Etalase](modul/19-marketing-multi-brand.md#menu-2) |
| TCA | E-COMMERCE › Website TCA › Solusi · `/ecommerce/solutions` | [Marketing & Multi-Brand / CMS & Etalase](modul/19-marketing-multi-brand.md#menu-2) |
| TCA | OPERATIONAL › Invoices · `/invoices` | [Penjualan & Omnichannel / Invoice & DP](modul/04-penjualan-omnichannel.md#menu-6) |
| TCA | OPERATIONAL › Smart Queue · `/smart-queue` | [SPK & Alur Pesanan / Smart Queue](modul/06-spk-alur-pesanan.md#menu-3) |
| TCA | OPERATIONAL › Surat Perintah Kerja · `/spk` | [SPK & Alur Pesanan / Penerbitan SPK](modul/06-spk-alur-pesanan.md#menu-1) |
| TCA | OTHERS › Trash › Invoices · `/invoices-trash` | [Penjualan & Omnichannel / Retur & Pembatalan](modul/04-penjualan-omnichannel.md#menu-7) |
| TCA | KARYAWAN › Performa Saya · `/performance` | [SDM & Penggajian / Insentif & Pencapaian](modul/17-sdm-penggajian.md#menu-8) |
| TCA | INTERNAL › Remark · `/remarks` | [Dashboard & Pengendalian / Peringatan & Tindak Lanjut](modul/20-dashboard-pengendalian.md#menu-4) |
| TCA | INTERNAL › Kotak Masuk Remark · `/remarks-inbox` | [Dashboard & Pengendalian / Peringatan & Tindak Lanjut](modul/20-dashboard-pengendalian.md#menu-4) |
| TCA | INTERNAL › Waste Log · `/waste-log` | [Produksi & Finishing / Pemakaian & Waste](modul/07-produksi-finishing.md#menu-6) |
