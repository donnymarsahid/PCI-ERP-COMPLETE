# Rencana full stack Rust untuk ERP PCI

## Prototipe yang dapat dijalankan

| Lapisan | Implementasi dan perilaku |
|---|---|
| Browser | HTML/CSS responsif, JavaScript untuk navigasi, registri field, formulir dan penyimpanan. Hash URL membuka modul, submenu dan ID dokumen. Semua aset berada di folder web |
| Mesin perhitungan | Rust dikompilasi menjadi WebAssembly. Modul tertanam mendukung file lokal dan HTTP. Kalkulasi tarif setelah diskon, margin, markup, kebutuhan media dan MRP menggunakan sumber Rust yang sama |
| API demo | Rust dengan tiny_http dan serde. GET /api/workspace membaca snapshot dan versi. PUT /api/workspace menyimpan snapshot berikutnya dengan pemeriksaan versi |
| Penyimpanan | Mode file memakai localStorage per browser. Mode API memakai snapshot JSON melalui tulis sementara, sync dan rename. Satu proses mengurutkan penulisan pada satu direktori |
| Ruang lingkup | Satu workspace ilustrasi yang dapat disunting sebagai Caesar/Owner. Status persetujuan dapat dicoba dari peran demo yang sama |
| Operasi | Linux container atau source lokal. Port default 4317 hanya di loopback host. Aset, font dan Wasm dibundel untuk penggunaan offline |

Respons API mengembalikan 200 untuk baca atau tulis berhasil, 409 untuk snapshot kedaluwarsa, 413 untuk lebih dari 8 MiB, 415 untuk tipe media lain, dan 422 untuk format koleksi yang salah. Jika simpan gagal, browser mempertahankan perubahan di editor selama pengguna masih di halaman itu. Kesalahan baca snapshot menghentikan startup agar file rusak bisa diperiksa. Prototipe menyimpan metadata/isi file kecil dalam snapshot. File mode dan mode API mempunyai ruang data masing-masing.

## Arsitektur pengembangan

Pertahankan satu aplikasi Rust modular untuk iterasi awal. Frontend developer dapat memindahkan komponen UI ke Leptos/Wasm bila tim menginginkan frontend Rust penuh. Pecah server menjadi domain komersial, produksi, pengadaan/logistik, keuangan dan manajemen. Gunakan API Rust/Axum, SQLx dan PostgreSQL untuk transaksi multi-user. Simpan aset besar seperti artwork, proof dan bukti QC di penyimpanan objek privat. Sediakan worker Rust untuk sinkronisasi kanal, pemrosesan file, notifikasi dan laporan.

```mermaid
flowchart LR
    U[Web ERP per peran] --> A[API Rust]
    A --> D[(PostgreSQL)]
    A --> F[Penyimpanan artwork dan proof]
    D --> K[Outbox transaksi]
    K --> W[Worker Rust]
    W --> M[Adapter merchant dan marketplace]
    W --> L[Logistik dan settlement]
    M --> I[Inbox event per toko]
    I --> A
```

### Model data inti

| Agregat | Relasi dan kunci penting | Jaminan |
|---|---|---|
| organization, brand, branch, warehouse, merchant | Keanggotaan brand/cabang many-to-many; merchant milik brand; beberapa gudang per cabang | Semua dokumen menyimpan entity_id, selling_brand_id, sales_branch_id dan fulfillment_branch_id sesuai fungsi |
| user, role, permission, scope_grant | Izin aksi per peran, brand/cabang, pembatasan field biaya dan payroll | Pemeriksaan di API, pencatatan aktor dan akses dokumen lampiran |
| customer, contact, consent, opportunity | Satu akun dengan banyak PIC, alamat, peran, histori izin dan peluang | Deduplikasi berbasis identitas terverifikasi. Gabungan akun mempertahankan alias |
| product, variant, uom_conversion, listing_map | Satu induk ke banyak varian, unit dasar, pemetaan unik merchant + listing + external_variant | SKU unik dan konversi positif; stok unit dasar; harga, pajak dan deskripsi transaksi disalin saat konfirmasi |
| price_book, price_version, tier, contract_price, fee | Scope brand/cabang/kanal/segmen, masa berlaku, batas rentang dan prioritas | Versi disetujui immutable, rentang tanpa overlap. Rupiah integer, kuantitas fixed decimal dan aturan pembulatan terdokumentasi |
| offering, quotation, customer_po, sales_order, order_item | Relasi item agar order parsial dan revisi dapat ditelusuri | Unik reference eksternal per merchant; sumber, diskon, fee, HPP estimasi dan revisi proof tersimpan |
| artwork, proof_version, approval | Bukti file, hash konten, hak unduh, PIC, hasil dan waktu keputusan | Rilis mengikat versi proof yang disetujui; perubahan menghasilkan versi baru |
| bom, route_step, work_order, batch, work_event | Item order ke beberapa SPK dan batch; kapasitas mesin/shift; vendor per tahap | Jaga target induk, urutan proses, material aktual, jam kerja dan rekonsiliasi hasil baik/reject |
| supplier_po, receipt, vendor_job, custody | Pisahkan PO dari pelanggan dan PO ke pemasok; bahan titipan dan hasil maklon | Tiga dokumen untuk matching PO, penerimaan dan tagihan; dropship ditutup dengan POD |
| stock_move, reservation, lot, bin, transfer | Mutasi immutable dan reservasi per SKU/lot/unit dasar | Reservasi dan pengeluaran memeriksa stok secara transaksional; transfer memiliki saldo transit |
| inspection, ncr, rework, release, shipment, package, pod | Relasi ke batch/item, kuantitas parsial dan dasar biaya | Jumlah dilepas ≤ lolos QC dikurangi pelepasan sebelumnya; jumlah dikirim ≤ alokasi siap kirim |
| cost_entry, allocation, invoice, payment, settlement | Line biaya ke SPK asal; alokasi banyak-ke-banyak pembayaran dan invoice | Refund, komisi kanal, voucher dan subsidi terpisah; pembayaran parsial mempertahankan saldo terbuka |
| account, journal, journal_line, period | Sumber dokumen + jenis posting unik, debit/kredit dan dimensi unit | Total debit = kredit, periode terbuka, reverse dengan referensi asal |
| employee, shift, attendance, payroll_run, asset, maintenance | Jam kerja ke SPK; aset ke work center dan kalender downtime | Run dikunci setelah persetujuan. Perawatan memblokir kapasitas dan membebankan sparepart |
| approval_case, audit_event, idempotency, inbox, outbox | ID dokumen + versi, aktor, alasan, request ID, hasil dan waktu | Retry aman; semua efek domain dan outbox ditulis dalam satu transaksi |

### Kontrak API target

| Operasi | Contoh endpoint | Efek dan pemeriksaan server |
|---|---|---|
| Daftar dan detail | GET /v1/products?brand_id=…&branch_id=… ; GET /v1/products/{id} | Filter izin dahulu, pencarian, sort, pagination, versi/ETag dan field sensitif per peran |
| Persetujuan harga | POST /v1/price-versions/{id}/submit dan /approve | Cek pemilik, kelengkapan rentang, periode, konflik dan pemisahan pengaju/penyetuju |
| Simulasi | POST /v1/quotes/preview | Kembalikan sumber harga terpilih, rincian tier/biaya/diskon, total dan biaya sesuai izin |
| Order multikanal | POST /v1/merchants/{id}/events | Verifikasi event, idempotensi per toko, mapping varian, catat gagal untuk diproses ulang |
| Rilis dan reservasi | POST /v1/work-orders/{id}/release | Kunci baris stok relevan, cek proof/rute/syarat bayar, buat reservasi dan event SPK dalam satu transaksi |
| Hasil QC | POST /v1/inspections/{id}/complete | Periksa hasil baik/reject, cegah duplikasi rilis dan ikat pengganti ke pekerjaan asal |
| Kirim parsial | POST /v1/shipments | Hitung kembali kuantitas siap kirim setelah locking, alokasikan rincian item ke koli dan alamat |
| Alokasi pembayaran | POST /v1/payments/{id}/allocations | Cek nilai terbuka dan saldo pembayaran, posting atomik ke subledger |
| Posting jurnal | POST /v1/journals/{id}/post | Idempotent source event, saldo debit/kredit seimbang, periode terbuka |
| Perubahan konkuren | PATCH dengan If-Match; POST aksi dengan Idempotency-Key | Konflik revisi mengembalikan 409/412; retry aksi mengembalikan hasil permintaan awal |

### Pengamanan dan operasi yang perlu diimplementasikan

Identitas produksi memakai sesi terautentikasi, scope per brand/cabang serta pembatasan tampilan HPP, margin, payroll dan legalitas pelanggan. Pengajuan kritis mengikat versi dan memerlukan pemeriksa yang diizinkan. Audit berasal dari server. Lisensi kanal, persetujuan komunikasi serta penanganan data pribadi perlu mengikuti kebijakan PCI.

Worker memvalidasi webhook, menyimpan event mentah dengan retensi terbatas, menunda retry dengan backoff, dan memindahkan kegagalan berulang ke antrean yang dapat ditinjau operator. Gunakan kunci idempotensi untuk sinkronisasi pesanan, resi, refund dan settlement. Kunci akses kanal disimpan di pengelola secret.

Simpan lampiran dengan pemeriksaan tipe/ukuran, pemindaian dan URL berjangka. Tetapkan backup basis data dan objek, uji pemulihan bersama, audit perubahan, log terstruktur per request_id dan metrik antrean. Berikan lingkungan sandbox terpisah dari akun PCI aktif.

## Tahapan implementasi dan kriteria penerimaan

| Tahap | Deliverable | Uji penerimaan lintas fungsi |
|---|---|---|
| 1 · Fondasi | Master organisasi, scope, autentikasi, katalog, konversi, versi harga, migrasi SKU | Sales brand A hanya mendapat data dalam scope. SKU ganda tertolak. Harga 49/50/99/100 meter dan kontrak kedaluwarsa teruji |
| 2 · Komersial | CRM, offering, quotation, PO, POS, order per merchant, tagihan DP | Impor ulang ID order menghasilkan satu order. Potongan kanal dan termin terbawa sampai invoice |
| 3 · Produksi | Proof, SPK, BOM, kapasitas, stok, vendor, QC dan packing | File revisi lama tertahan; dua SPK tidak menghabiskan stok yang sama. Batch parsial dan reprint dapat ditelusuri |
| 4 · Keuangan | HPP standar/aktual, kas, utang/piutang, settlement, jurnal dan rekonsiliasi | Pendapatan, biaya dan penerimaan cocok dengan dokumen sumber. Pembalikan terposting punya jejak. Periode terkunci terjaga |
| 5 · SDM, aset dan kontrol | Presensi/payroll, maintenance, marketing, laporan owner, audit dan notifikasi | Downtime mengubah kapasitas. Payroll dikunci dan dibayar satu kali. KPI dapat ditelusuri sampai transaksi |
| 6 · Pilot | Migrasi uji, parallel run dan rekonsiliasi per brand/cabang, pelatihan, cutover bertahap | Pemilik proses menyetujui saldo awal, order berjalan, stok lot, piutang, utang dan hasil uji pemulihan |

## Perbedaan demo dan target produksi

Seluruh menu dapat ditelusuri, memiliki field dan contoh serta mendukung eksplorasi daftar/detail. UI demo menjalankan kalkulasi terpilih, validasi field, sejumlah pemeriksaan bisnis, status, 31 alih dokumen, riwayat lokal, impor/ekspor CSV, serta lampiran produk. Menu pelaporan, audit, posting, pajak, payroll, publishing CMS, pengiriman pesan, pengambilan resi, dan sinkronisasi toko berfungsi sebagai model layar dengan data ilustrasi. Mengubah status pada layar tersebut menyimpan keputusan demo.

Filter scope di UI, riwayat lokal dan API snapshot dirancang untuk review satu pemilik workspace. Backend target memerlukan validasi per record, autentikasi, otorisasi, alokasi parsial berulang dan audit immutable. Alih dokumen demo membatasi satu tujuan untuk setiap pasangan jenis dokumen dan sumber. Versi produksi perlu mendukung banyak pengiriman, pembayaran, penerimaan dan pelepasan berdasarkan sisa kuantitas atau nilai.
