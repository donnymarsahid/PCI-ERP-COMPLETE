# PCI ERP Workspace

[Peta 20 modul dan kamus field](docs/MODUL.md) · [Model bisnis PCI](docs/BISNIS.md) · [Rencana full stack Rust](docs/FULL-STACK.md)

## Memulai

Setelah mengunduh atau mengkloning repositori, buka **web/index.html** di Edge, Chrome, atau Firefox. Seluruh aset dan mesin perhitungan Rust/WebAssembly disertakan dalam proyek. Mode ini menyimpan perubahan pada penyimpanan lokal browser. Gunakan data ilustrasi untuk mencoba alurnya.

Untuk membagikan prototipe sebagai satu berkas, jalankan `node tools/standalone.mjs` dari folder proyek. Hasilnya adalah **PCI ERP.html**, yang dapat dibuka langsung di komputer lain.

Untuk mencoba penyimpanan melalui API, jalankan dari folder proyek dengan Rust dan Cargo:

```sh
cargo run --locked
```

Buka [workspace lokal](http://127.0.0.1:4317/). Server menyimpan data di `data/workspace.json`. Variabel `PCI_DATA_DIR` memilih folder lain dan `PCI_BIND` menentukan alamat dengar. Format penyerahan berupa sumber Rust, aset web, WebAssembly tertanam, dokumentasi dan pengujian.

## Alur untuk review bersama tim

1. **Owner** membuka Beranda, mencoba kelima kategori, lalu memfilter brand dan cabang. Periksa ringkasan pesanan dan sumber angkanya.
2. **Pengelola katalog** membuka Katalog & Harga → Produk & Jasa → Kaos Custom DTF → Buka detail lengkap. Ubah identitas, buat kombinasi varian, atur konversi, pemenuhan dan aturan pesanan. Simpan lalu periksa Riwayat.
3. **Sales** membuka Daftar Harga → Print DTF Meteran. Pada contoh 10 meter, tarif Rp25.000 dan HPP Rp20.000 menghasilkan total Rp250.000, laba kotor Rp50.000, margin 20% dan markup 25%. Ajukan dan setujui versi, lalu bentuk draf quotation. Kuantitas 50 memilih tarif Rp23.000 dan memicu batas margin 15%.
4. **Koordinator produksi** membuka SPK & Alur Pesanan → Smart Queue. Majukan satu pekerjaan dan bandingkan dengan urutan FIFO pembayaran.
5. **QC** membuka Mutu & Cetak Ulang → QC Proses & Final → Buka detail lengkap → Alur kerja. Lanjutkan hingga Ditutup. Dari 50 diperiksa, 48 lolos dan 2 reject, buat pelepasan 48 unit atau pengajuan cetak ulang 2 unit. Dokumen tujuan membawa tautan asal. Packing dapat dibentuk setelah pelepasan dirilis.
6. **Planner** membuka Perencanaan & Kapasitas → MRP & Kekurangan Bahan. Periksa 52 meter kebutuhan, 5 pengaman, 20 stok bebas, dan 10 PO terbuka. Kebutuhan beli bersih 27 meter dapat diteruskan ke permintaan pembelian.
7. **Developer** membuka Bedah fungsi pada daftar atau tab Spesifikasi di detail. Periksa field, contoh, tahap, aturan dan unsur backoffice yang terindeks. Kamus per modul tersedia sebagai Markdown untuk review di luar aplikasi.

## Struktur proyek

| Lokasi | Isi |
|---|---|
| `src/main.rs` | Server HTTP lokal, API snapshot, validasi versi dan penyimpanan atomik |
| `src/lib.rs`, `web/engine.js` | Sumber dan hasil kompilasi Rust untuk kalkulasi tarif, margin, media dan MRP |
| `web/catalog.js`, `commercial.js`, `production.js`, `supply.js`, `finance.js`, `management.js`, `extensions.js` | Registri kategori, modul, kelompok, menu, field, contoh, aturan dan status |
| `web/business.js`, `web/reference.js`, `web/flows.js` | Tanggung jawab bisnis, inventaris backoffice, serta pemetaan dokumen asal dan tujuan |
| `web/index.html` dan berkas UI di `web/` | Antarmuka HTML/CSS dan JavaScript tanpa bundler, pencarian, filter, detail, simulasi, lampiran dan CSV |
| `docs/` | Peta fungsi, pengetahuan bisnis, keputusan desain dan rencana implementasi |
| `tools/` | Pemeriksaan cakupan, uji browser, regenerasi spesifikasi dan build WebAssembly |

## Pengujian dan regenerasi

```sh
cargo test --locked
node tools/check.mjs
node tools/specs.mjs
node tools/standalone.mjs
```

Uji browser memakai Playwright dan browser Chromium. Atur `PLAYWRIGHT_PATH` dan `BROWSER_PATH` bila memakai instalasi portabel, lalu jalankan `node tools/browser-check.cjs`. Secara default tes berjalan pada berkas lokal di profil sementara. Untuk API, arahkan `PCI_TEST_URL` ke server uji dengan direktori data tersendiri.

Bila mengubah `src/lib.rs`, tambahkan target dengan `rustup target add wasm32-unknown-unknown`, lalu jalankan `tools/build-engine.ps1` menggunakan PowerShell.

## Menjalankan versi kontainer

```sh
docker compose up --build
```

Buka [prototipe via Docker](http://127.0.0.1:4317/). Volume `pci_demo_data` menyimpan workspace. Gunakan satu proses server per direktori data. Profil ini untuk demonstrasi lokal. Autentikasi, hak akses lintas unit, posting keuangan dan konektor eksternal dijabarkan pada rencana full stack.
