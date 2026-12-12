# 06 · SPK & Alur Pesanan

[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/6)

**Kategori** Produksi & Kualitas  
**Penanggung jawab usulan** Koordinator SPK

| Aspek operasional | Rancangan |
|---|---|
| Masukan | Order terkonfirmasi, file rilis, jumlah item, rute dan tenggat |
| Hasil kerja | SPK bernomor, urutan lini dan serah terima kuantitas antarstasiun |
| Pemeriksaan | Koordinator memeriksa syarat file, pembayaran dan bahan sesuai jenis order. |
| Pengecualian | Order campuran dipisah menurut lini atau vendor. Setiap anak menunjuk SPK induk. |

**Terhubung ke** [Penjualan & Omnichannel](04-penjualan-omnichannel.md) · [Desain & Pracetak](05-desain-pracetak.md) · [Produksi & Finishing](07-produksi-finishing.md) · [Perencanaan & Kapasitas](08-perencanaan-kapasitas.md) · [Pengiriman & Logistik](13-pengiriman-logistik.md)

## Navigasi

- Instruksi kerja → [Penerbitan SPK](#menu-1)
- Instruksi kerja → [Tahapan & Checklist](#menu-2)
- Instruksi kerja → [Smart Queue](#menu-3)
- Pelaksanaan → [Serah Terima WIP](#menu-4)
- Pelaksanaan → [Kendala & Eskalasi](#menu-5)
- Pelaksanaan → [Penutupan SPK](#menu-6)
- Kontrol pesanan → [Pecah & Gabung Batch](#menu-7)
- Kontrol pesanan → [Perubahan Order Berjalan](#menu-8)

<a id="menu-1"></a>

## 01 · Penerbitan SPK

**Instruksi kerja.** Terjemahkan item order ke instruksi kerja produksi dan vendor. [Buka layar](../../web/index.html#/6/1)

**Alur status** Draf → Dirilis → Berjalan → Selesai  
**Aturan bisnis yang dirancang** SPK merujuk item, file disetujui dan kuantitas terkonfirmasi.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Order | Kunci rujukan order untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | SO-0128 |
| SKU | Kode barang atau jasa untuk pencocokan lintas katalog, stok, kanal dan transaksi. | Teks | Wajib | DTF-MTR |
| Jumlah | Besaran jumlah untuk penerbitan spk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Satuan | Dasar menghitung kuantitas pada dokumen dan konversinya ke stok. | Pilihan | Wajib | meter / pcs |
| Berkas final | Mencatat berkas final yang dipakai penerbitan spk saat data ditinjau dan diteruskan. | Teks | Wajib | dtf-v2.tiff |
| Tenggat | Tanggal terakhir hasil pekerjaan harus tersedia bagi tahap berikutnya. | Tanggal | Wajib | 2026-12-15 |

### Instruksi tahap

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Urutan · Stasiun · Instruksi · PIC · Bukti keluar

**Contoh** 1 · DTF-01 · Cetak file rilis · Bima · Foto batch

**Keputusan alternatif** Berjalan → Ditahan · Ditahan → Berjalan. Setiap keputusan mencatat alasan ke riwayat.

### Penerusan dokumen

- **Jadwalkan mesin.** Setelah status Dirilis tersimpan, buka draf Penjadwalan Produksi. Mapping SPK → SPK. Brand, cabang dan referensi sumber dibawa ke tujuan.
- **Siapkan batch cetak.** Setelah status Dirilis tersimpan, buka draf Cetak DTF & UV. Mapping SPK → SPK, Jumlah → Panjang meter. Brand, cabang dan referensi sumber dibawa ke tujuan.

### Acuan backoffice PCI

**TCA · OPERATIONAL › Surat Perintah Kerja** · `/spk`

- **Tombol / aksi** Export Excel · Reset · Siap Kirim ( ) · Selesai ( ) · Lihat Bukti Foto · Ambil Foto Bukti ( Item)
- **Field form & filter** Cari Customer Name / Reference No... · Filter
- **Navigasi ke halaman lain** `/auth/signin`


<a id="menu-2"></a>

## 02 · Tahapan & Checklist

**Instruksi kerja.** Tentukan urutan kerja, operator dan syarat serah terima. [Buka layar](../../web/index.html#/6/2)

**Alur status** Menunggu → Berjalan → Lolos  
**Aturan bisnis yang dirancang** Tahap berikut terbuka setelah checklist sebelumnya lengkap.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Urutan | Besaran urutan untuk tahapan & checklist. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Tahap | Mencatat tahap yang dipakai tahapan & checklist saat data ditinjau dan diteruskan. | Teks | Wajib | Cetak DTF |
| Stasiun | Mencatat stasiun yang dipakai tahapan & checklist saat data ditinjau dan diteruskan. | Teks | Wajib | DTF-01 |
| PIC | Mencatat pic yang dipakai tahapan & checklist saat data ditinjau dan diteruskan. | Teks | Wajib | Bima |
| Syarat masuk | Mencatat syarat masuk yang dipakai tahapan & checklist saat data ditinjau dan diteruskan. | Teks | Wajib | Proof disetujui |
| Syarat keluar | Mencatat syarat keluar yang dipakai tahapan & checklist saat data ditinjau dan diteruskan. | Teks | Wajib | Hasil siap QC |

<a id="menu-3"></a>

## 03 · Smart Queue

**Instruksi kerja.** Bandingkan FIFO pembayaran dan urutan rekomendasi per lini cetak. [Buka layar](../../web/index.html#/6/3)

**Alur status** Antrean → Dijadwalkan → Dipanggil  
**Aturan bisnis yang dirancang** Perubahan prioritas mencatat alasan dan dampak pada tenggat sekitar.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| Invoice | Kunci rujukan invoice untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | INV-0128 |
| Lini | Menentukan lini yang berlaku pada smart queue. Pilih satu nilai dari daftar. | Pilihan | Wajib | DTF / Press / Sublim |
| Urutan FIFO | Besaran urutan fifo untuk smart queue. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 3 |
| Urutan usulan | Besaran urutan usulan untuk smart queue. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Estimasi menit | Besaran estimasi menit untuk smart queue. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 45 |
| Alasan prioritas | Mencatat alasan prioritas yang dipakai smart queue saat data ditinjau dan diteruskan. | Teks | Wajib | Jadwal ekspedisi |

**Keputusan alternatif** Antrean → Ditunda · Ditunda → Antrean. Setiap keputusan mencatat alasan ke riwayat.

### Acuan backoffice PCI

**TCA · OPERATIONAL › Smart Queue** · `/smart-queue`

- **Tombol / aksi** ‹ Sebelumnya · Berikutnya › · Estimasi / Set Estimasi · Pindah ke nomor antrian tertentu · Tarik untuk mengubah urutan · Tunda · Jenis antrian: {line} — klik untuk ubah · Batal · Majukan · ( order) / j · Reset ke FIFO · Menerapkan... / Terapkan Urutan Ini · Menyimpan... / Simpan Estimasi · Jam Istirahat · Panic Aktif · Panic Button · Refresh Data · Dua Panel · Timeline · Pindahkan · Tutup · Tutup Popup · Tambah Slot · Hapus
- **Modal / dialog** Pindah ke Antrian Nomor
- **Field form & filter** Cari invoice / customer di antrian... · Jam · Menit · Cari invoice / customer di FIFO... · Jenis Panic · Remark (opsional) · Mulai Hari Kerja (24 jam siklus) · Slot Istirahat ( )


<a id="menu-4"></a>

## 04 · Serah Terima WIP

**Pelaksanaan.** Catat perpindahan barang setengah jadi antarstasiun. [Buka layar](../../web/index.html#/6/4)

**Alur status** Disiapkan → Diserahkan → Diterima  
**Aturan bisnis yang dirancang** Jumlah serah terima dibatasi output yang telah tercatat.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Dari | Mencatat dari yang dipakai serah terima wip saat data ditinjau dan diteruskan. | Teks | Wajib | Cetak |
| Ke | Mencatat ke yang dipakai serah terima wip saat data ditinjau dan diteruskan. | Teks | Wajib | Press |
| Jumlah diserahkan | Besaran jumlah diserahkan untuk serah terima wip. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 48 |
| Penerima | Pihak yang menerima barang, uang atau tanggung jawab saat serah terima. | Teks | Wajib | Operator press |
| Catatan selisih | Mencatat catatan selisih yang dipakai serah terima wip saat data ditinjau dan diteruskan. | Teks | Opsional | Boleh kosong |

<a id="menu-5"></a>

## 05 · Kendala & Eskalasi

**Pelaksanaan.** Catat hambatan file, mesin, bahan atau persetujuan. [Buka layar](../../web/index.html#/6/5)

**Alur status** Terbuka → Ditangani → Selesai  
**Aturan bisnis yang dirancang** Kendala terbuka menahan tahap terkait.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Jenis kendala | Menentukan jenis kendala yang berlaku pada kendala & eskalasi. Pilih satu nilai dari daftar. | Pilihan | Wajib | Bahan / Mesin / File / Approval |
| Dampak | Mencatat dampak yang dipakai kendala & eskalasi saat data ditinjau dan diteruskan. | Teks | Wajib | Menunda press |
| PIC solusi | Mencatat pic solusi yang dipakai kendala & eskalasi saat data ditinjau dan diteruskan. | Teks | Wajib | Planner |
| Target pulih | Tanggal target pulih dalam kalender operasional, ditampilkan menurut waktu Jakarta. | Tanggal | Wajib | 2026-12-13 |

<a id="menu-6"></a>

## 06 · Penutupan SPK

**Pelaksanaan.** Rekonsiliasi output, reject, sisa bahan dan jam kerja. [Buka layar](../../web/index.html#/6/6)

**Alur status** Berjalan → Direkonsiliasi → Ditutup  
**Aturan bisnis yang dirancang** Jumlah baik dan reject harus dapat direkonsiliasi dengan batch.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Target | Besaran target untuk penutupan spk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 50 |
| Output baik | Besaran output baik untuk penutupan spk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 48 |
| Reject | Besaran reject untuk penutupan spk. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 2 |
| Jam kerja | Mencatat jam kerja yang dipakai penutupan spk saat data ditinjau dan diteruskan. | Teks | Wajib | 3 jam |
| QC final | Mencatat qc final yang dipakai penutupan spk saat data ditinjau dan diteruskan. | Teks | Wajib | QC-0128 |

**Hasil perhitungan interaktif** Selisih hasil SPK. Nilai diperbarui saat field sumber berubah.

<a id="menu-7"></a>

## 07 · Pecah & Gabung Batch

**Kontrol pesanan.** Pisahkan satu SPK menurut ukuran, lini, atau jadwal pengiriman parsial. [Buka layar](../../web/index.html#/6/7)

**Alur status** Draf → Dialokasikan → Dirilis  
**Aturan bisnis yang dirancang** Jumlah batch anak kumulatif harus sesuai target induk.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK induk | Mencatat spk induk yang dipakai pecah & gabung batch saat data ditinjau dan diteruskan. | Teks | Wajib | SPK-0127 |
| Batch anak | Kunci rujukan batch anak untuk menemukan kembali dokumen atau data asal. | Teks | Wajib | BT-127A |
| Varian | Mencatat varian yang dipakai pecah & gabung batch saat data ditinjau dan diteruskan. | Teks | Wajib | Jersey M |
| Target induk | Besaran target induk untuk pecah & gabung batch. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 24 |
| Alokasi batch | Besaran alokasi batch untuk pecah & gabung batch. Satuan mengikuti nama field atau satuan dokumen. | Angka ≥ 0 | Wajib | 12 |
| Lini | Mencatat lini yang dipakai pecah & gabung batch saat data ditinjau dan diteruskan. | Teks | Wajib | Sublimasi |

### Batch anak

Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.

**Kolom per baris** Kode batch · Varian · Lini · #Jumlah · Tujuan

**Contoh** BT-A · Jersey M · Sublimasi · 12 · QC

<a id="menu-8"></a>

## 08 · Perubahan Order Berjalan

**Kontrol pesanan.** Tinjau dampak perubahan kuantitas, desain atau tanggal sesudah SPK terbit. [Buka layar](../../web/index.html#/6/8)

**Alur status** Diajukan → Dianalisis → Diputuskan  
**Aturan bisnis yang dirancang** Catat persetujuan pelanggan dan rilis revisi instruksi operator.

| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |
|---|---|---|---|---|
| SPK | Nomor instruksi kerja yang menghubungkan pesanan dengan pelaksanaan produksi. | Teks | Wajib | SPK-0128 |
| Pemohon | Mencatat pemohon yang dipakai perubahan order berjalan saat data ditinjau dan diteruskan. | Teks | Wajib | Sales |
| Perubahan | Mencatat perubahan yang dipakai perubahan order berjalan saat data ditinjau dan diteruskan. | Teks | Wajib | Tambahan 5 meter |
| Dampak bahan | Mencatat dampak bahan yang dipakai perubahan order berjalan saat data ditinjau dan diteruskan. | Teks | Wajib | Film PET 5 meter |
| Biaya tambahan | Nilai biaya tambahan dalam rupiah pada catatan ini. Gunakan dasar satuan atau periode dokumen. | Rp | Wajib | 100000 |
| Keputusan | Menentukan keputusan yang berlaku pada perubahan order berjalan. Pilih satu nilai dari daftar. | Pilihan | Wajib | Menunggu / Terima / Tolak |
