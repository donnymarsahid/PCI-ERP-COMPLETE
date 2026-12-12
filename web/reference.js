const references = [
 {
  "app": "b2b",
  "route": "/",
  "title": "(di luar sidebar)",
  "sections": {},
  "key": "20/1"
 },
 {
  "app": "b2b",
  "route": "/create-password/[slug]",
  "title": "(di luar sidebar)",
  "sections": {
   "Tombol / aksi": [
    "Ganti Password"
   ],
   "Field form & filter": [
    "Password Baru",
    "Konfirmasi Password"
   ],
   "Navigasi ke halaman lain": [
    "`/login`",
    "`/dashboard`"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "b2b",
  "route": "/login",
  "title": "(di luar sidebar)",
  "sections": {
   "Tombol / aksi": [
    "Masuk ke Dashboard"
   ],
   "Field form & filter": [
    "Email",
    "Password",
    "Ingat saya di perangkat ini"
   ],
   "Navigasi ke halaman lain": [
    "`/dashboard`"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "b2b",
  "route": "/loker-management/questions",
  "title": "(di luar sidebar)",
  "sections": {},
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/payroll/runs/[id]",
  "title": "(di luar sidebar)",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Export",
    "Approve & Kunci",
    "Tandai Sudah Dibayar",
    "Lihat rincian per hari",
    "Adjust bonus/potongan lain",
    "Tutup",
    "Ya, approve sekarang",
    "Batal",
    "Ya, sudah dibayar",
    "Simpan"
   ],
   "Modal / dialog": [
    "Rincian Telat — {name} — Total telat {[disembunyikan]} · Total potongan {[disembunyikan]}",
    "Tandai sudah dibayar?",
    "Adjust — {name}"
   ],
   "Field form & filter": [
    "Metode Pembayaran",
    "Jumlah THR (Rp)",
    "Jumlah Bonus Adhoc (Rp)",
    "Bonus Lain (Rp)",
    "Potongan Lain (Rp)",
    "Catatan Adjust"
   ],
   "Kolom tabel": [
    "Karyawan",
    "Bank",
    "Pokok",
    "Makan",
    "THR",
    "Adhoc",
    "Telat",
    "Insentif",
    "+[disembunyikan] Lain",
    "Net",
    "Transfer",
    "Aksi",
    "Tanggal",
    "Aturan",
    "Sumber",
    "Potong (Rp)"
   ],
   "Navigasi ke halaman lain": [
    "`/payroll/runs`"
   ]
  },
  "key": "17/7"
 },
 {
  "app": "b2b",
  "route": "/admin-management",
  "title": "ADMIN MANAGEMENT › Admin Management",
  "sections": {
   "Tombol / aksi": [
    "Tambah Admin",
    "Refresh",
    "Edit",
    "Hapus",
    "Ya, hapus",
    "Batal",
    "Buat Admin / Simpan Perubahan"
   ],
   "Modal / dialog": [
    "Hapus admin ini?"
   ],
   "Field form & filter": [
    "Cari nama, email, atau HP...",
    "Nama Lengkap",
    "Email",
    "No. HP / WhatsApp",
    "Password Baru (opsional)",
    "Role",
    "Status"
   ],
   "Kolom tabel": [
    "Nama",
    "Role",
    "Status",
    "Dibuat",
    "Aksi"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "b2b",
  "route": "/role-access",
  "title": "ADMIN MANAGEMENT › Role Access",
  "sections": {
   "Tombol / aksi": [
    "Tambah Role",
    "Muat Ulang",
    "Edit",
    "Ya, hapus",
    "Batal",
    "Simpan"
   ],
   "Modal / dialog": [
    "Hapus role \"{label}\"? — Tindakan ini tidak dapat dibatalkan.",
    "Atur hak akses route, action, dan alur login untuk role ini."
   ],
   "Field form & filter": [
    "Cari role atau label...",
    "Role key",
    "Label",
    "Boleh login",
    "Wajib ganti password",
    "Redirect setelah login"
   ],
   "Kolom tabel": [
    "Role",
    "Member",
    "Login",
    "Redirect",
    "Route",
    "Action",
    "Aksi"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "b2b",
  "route": "/attendance/assignments",
  "title": "PRESENSI KARYAWAN › Assignment Shift",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Assignment Baru",
    "Preview jadwal 30 hari",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Tambah Hari",
    "Hapus hari",
    "+ Tambah istirahat",
    "Tambah Override",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus assignment?"
   ],
   "Field form & filter": [
    "Karyawan *",
    "Nama Assignment",
    "Berlaku Dari",
    "Berlaku Sampai",
    "Priority",
    "Aktif",
    "Mode Pola Rotasi",
    "Tanggal Patokan (Senin minggu-0)",
    "Hari",
    "Shift",
    "Istirahat Siang",
    "Tanggal",
    "Catatan"
   ],
   "Kolom tabel": [
    "Karyawan",
    "Nama Assignment",
    "Berlaku",
    "Priority",
    "Pola Mingguan",
    "Override",
    "Status",
    "Aksi",
    "Tanggal",
    "Hari",
    "Shift",
    "Istirahat",
    "Sumber"
   ]
  },
  "key": "17/3"
 },
 {
  "app": "b2b",
  "route": "/attendance/devices",
  "title": "PRESENSI KARYAWAN › Perangkat Absensi",
  "sections": {
   "Tombol / aksi": [
    "Tambah Device",
    "Refresh",
    "Salin URL",
    "Test koneksi",
    "Simulasi tap",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Buat Log",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Simulasi Tap — {name} — Buat 1 log tap fake untuk uji UI (device fisik belum ada / QA).",
    "Hapus device?"
   ],
   "Field form & filter": [
    "Nama Device *",
    "Serial *",
    "Brand",
    "Model",
    "Lokasi",
    "Connector *",
    "Host / IP (opsional)",
    "Port (opsional)",
    "API Key (shared secret webhook)",
    "Cloud Token (kalau pakai Fingerspot Cloud)",
    "Cloud Device ID",
    "Firmware",
    "Device aktif",
    "PIN Karyawan *",
    "Jenis Event"
   ],
   "Kolom tabel": [
    "Nama / Model",
    "Serial",
    "Connector",
    "Webhook",
    "Terakhir Sync",
    "Status",
    "Aksi"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/attendance/employees",
  "title": "PRESENSI KARYAWAN › Karyawan",
  "sections": {
   "Tombol / aksi": [
    "Tambah Karyawan",
    "Refresh",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus karyawan?"
   ],
   "Field form & filter": [
    "Cari NIK, nama, PIN, atau departemen...",
    "NIK / Kode Karyawan",
    "PIN Mesin Absensi",
    "Nama Lengkap",
    "Akun Login (User)",
    "Departemen",
    "Jabatan",
    "Email",
    "No. HP",
    "Tanggal Bergabung",
    "Gaji Pokok (Rp)",
    "Tunjangan Makan (Rp)",
    "Plafon Kasbon (Rp)",
    "Nama Bank",
    "Nomor Rekening",
    "Nama Pemilik Rekening",
    "Karyawan aktif"
   ],
   "Kolom tabel": [
    "NIK",
    "Nama",
    "PIN",
    "Departemen",
    "Akun Login",
    "Gaji Pokok",
    "T. Makan",
    "Status",
    "Aksi"
   ]
  },
  "key": "17/1"
 },
 {
  "app": "b2b",
  "route": "/attendance/logs",
  "title": "PRESENSI KARYAWAN › Log Presensi",
  "sections": {
   "Tombol / aksi": [
    "Log Manual",
    "Refresh",
    "Hapus log",
    "Batal",
    "Simpan",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Log Manual — Tambah log absensi manual (koreksi, backfill, mesin offline).",
    "Hapus log? — Log akan dihapus dari histori. Data mentah masih ada di device — bisa di-import ulang."
   ],
   "Field form & filter": [
    "Dari",
    "Sampai",
    "Karyawan",
    "Device",
    "Event",
    "Karyawan *",
    "Waktu Tap *",
    "Metode Verifikasi",
    "Catatan"
   ],
   "Kolom tabel": [
    "Foto",
    "Waktu",
    "Karyawan",
    "Event",
    "Verifikasi",
    "Device",
    "Sumber",
    "Aksi"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/attendance/pending-logs",
  "title": "PRESENSI KARYAWAN › Log Invalid",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Hapus Log Permanen",
    "Batal pilih",
    "Ya, Hapus Permanen",
    "Ya, Hapus {size} Log",
    "Link Karyawan",
    "Convert",
    "Abaikan",
    "Hapus permanen",
    "Batal",
    "Link"
   ],
   "Modal / dialog": [
    "Hapus 1 log PERMANEN?",
    "Hapus {size} log PERMANEN? — Semua {size} log yang dipilih akan dihapus dari database. Tindakan ini TIDAK BISA dibatalkan. Yakin?",
    "Convert ke Log Valid",
    "Abaikan Log Ini?",
    "Link PIN \"{[disembunyikan]}\" ke Karyawan"
   ],
   "Field form & filter": [
    "Status",
    "Karyawan",
    "Dari",
    "Sampai",
    "Semua {length} terpilih",
    "Event Type",
    "Jam Absen",
    "Catatan (opsional)",
    "Alasan (opsional)"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/attendance/performance",
  "title": "PRESENSI KARYAWAN › Performa Presensi",
  "sections": {
   "Tombol / aksi": [
    "Refresh"
   ],
   "Field form & filter": [
    "Dari",
    "Sampai",
    "Departemen",
    "Urutkan"
   ],
   "Kolom tabel": [
    "Karyawan",
    "Hadir / Jadwal",
    "Lebih Awal",
    "Tepat Waktu",
    "Terlambat",
    "Total Telat",
    "Tanpa Kabar",
    "Kehadiran",
    "Ketepatan"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/attendance/shifts",
  "title": "PRESENSI KARYAWAN › Shift Kerja",
  "sections": {
   "Tombol / aksi": [
    "Tambah Shift",
    "Refresh",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Tambah Break",
    "Hapus break",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus shift?"
   ],
   "Field form & filter": [
    "Nama Shift *",
    "Jam Masuk *",
    "Jam Pulang *",
    "Toleransi Terlambat (menit)",
    "Toleransi Pulang Cepat (menit)",
    "Absen Lebih Awal (menit sebelum jam masuk)",
    "Batas Absen Telat (menit setelah jam masuk)",
    "Warna",
    "Shift aktif",
    "Nama",
    "Mulai",
    "Selesai",
    "Grace Mulai (menit)",
    "Grace Selesai (menit)"
   ]
  },
  "key": "17/3"
 },
 {
  "app": "b2b",
  "route": "/attendance/summary",
  "title": "PRESENSI KARYAWAN › Rekap Harian",
  "sections": {
   "Tombol / aksi": [
    "Export CSV",
    "Refresh"
   ],
   "Field form & filter": [
    "Dari",
    "Sampai",
    "Departemen",
    "Karyawan"
   ],
   "Kolom tabel": [
    "Tanggal",
    "Karyawan",
    "Shift",
    "Masuk",
    "Pulang",
    "Terlambat",
    "Pulang Cepat",
    "Kerja",
    "Istirahat",
    "Lebih / Missing",
    "Status"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/b2b/customers",
  "title": "B2B SALES › B2B Customers",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Customer Baru",
    "Detail",
    "Revoke Portal Access",
    "Edit",
    "Hapus",
    "Prev",
    "Next",
    "Batal",
    "Simpan",
    "Tutup",
    "Generate Link Baru",
    "Copy link",
    "Copy token",
    "Cabut Akses"
   ],
   "Modal / dialog": [
    "B2B Customer Detail",
    "Hapus B2B Customer?",
    "Cabut Akses Portal?"
   ],
   "Field form & filter": [
    "Cari nama / NPWP / PIC...",
    "Nama Perusahaan / PT *",
    "PT Contoh Sejahtera",
    "Brand / Nama Dagang",
    "NPWP",
    "Alamat Penagihan (Billing)",
    "Alamat Pengiriman (Shipping)",
    "Nama",
    "Jabatan",
    "Telepon",
    "Email",
    "PKP (kena PPN default)",
    "PPN Default (%)",
    "Payment Term (hari)",
    "Credit Limit",
    "Catatan",
    "Email PIC Login",
    "pic@[disembunyikan]"
   ],
   "Kolom tabel": [
    "Kode",
    "Nama Perusahaan",
    "NPWP",
    "PIC",
    "PKP / PPN",
    "Term",
    "Aksi"
   ],
   "Permission aksi (role access)": [
    "`b2bCustomerCreate`",
    "`b2bCustomerUpdate`",
    "`b2bCustomerDelete`"
   ]
  },
  "key": "3/1"
 },
 {
  "app": "b2b",
  "route": "/b2b/document-settings",
  "title": "B2B SALES › Pengaturan Dokumen",
  "sections": {
   "Tombol / aksi": [
    "Simpan",
    "Tambah rekening",
    "Hapus rekening"
   ],
   "Field form & filter": [
    "Bank",
    "No. rekening",
    "Atas nama",
    "Catatan pembayaran (opsional)"
   ],
   "Permission aksi (role access)": [
    "`b2bDocumentSettingsManage`"
   ]
  },
  "key": "4/8"
 },
 {
  "app": "b2b",
  "route": "/b2b/invoices",
  "title": "B2B SALES › Invoices B2B",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Invoice Baru",
    "Detail",
    "Download PDF",
    "Bayar",
    "Edit",
    "Hapus",
    "Prev",
    "Next",
    "Batal",
    "Simpan / Perbarui",
    "Simpan Pembayaran",
    "Ya, simpan",
    "Hapus pilihan",
    "Add Item",
    "Konfirmasi / Tolak",
    "Konfirmasi",
    "Tolak"
   ],
   "Modal / dialog": [
    "Update Invoice — Payment",
    "Simpan pembayaran?",
    "Invoice B2B Detail",
    "Hapus Invoice B2B?"
   ],
   "Field form & filter": [
    "Cari nomor / PO / customer...",
    "Purchase Order *",
    "Customer B2B *",
    "Tanggal Invoice",
    "Jatuh Tempo (opsional)",
    "Tipe Pembayaran *",
    "Total Payment *",
    "Payment Date *",
    "Payment Method *",
    "Catatan (opsional)",
    "Category *",
    "Description",
    "Qty",
    "Unit Price",
    "Total",
    "Catatan Dokumen",
    "Diskon",
    "PPN (%)",
    "Masuk ke rekening",
    "Alasan penolakan",
    "Mis. nominal tidak masuk ke rekening"
   ],
   "Kolom tabel": [
    "Nomor",
    "Customer",
    "Tanggal",
    "Jatuh Tempo",
    "Total",
    "Paid",
    "Sisa",
    "Status",
    "Aksi",
    "Payment Date",
    "Created At",
    "Keterangan",
    "Method",
    "Total Payment",
    "Deskripsi",
    "Qty",
    "Harga",
    "Total Tagihan"
   ],
   "Permission aksi (role access)": [
    "`invoiceB2BCreate`",
    "`invoiceB2BUpdate`",
    "`invoiceB2BDelete`",
    "`invoiceB2BPay`"
   ]
  },
  "key": "4/6"
 },
 {
  "app": "b2b",
  "route": "/b2b/offerings",
  "title": "B2B SALES › Offerings",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Offering Baru",
    "Detail",
    "Download PDF",
    "Edit",
    "Hapus",
    "Prev",
    "Next",
    "Batal",
    "Simpan / Perbarui",
    "Add Item"
   ],
   "Modal / dialog": [
    "Offering Detail",
    "Hapus Offering?"
   ],
   "Field form & filter": [
    "Cari nomor / customer...",
    "Customer B2B *",
    "Tanggal Offering",
    "Berlaku Sampai",
    "Status",
    "Category *",
    "Description",
    "Qty",
    "Unit Price",
    "Total",
    "Catatan Dokumen",
    "Diskon",
    "PPN (%)"
   ],
   "Kolom tabel": [
    "Nomor",
    "Customer",
    "Tanggal",
    "Berlaku sampai",
    "Total",
    "Status",
    "Aksi",
    "Deskripsi",
    "Qty",
    "Harga",
    "Total Tagihan"
   ],
   "Permission aksi (role access)": [
    "`offeringCreate`",
    "`offeringUpdate`",
    "`offeringDelete`"
   ]
  },
  "key": "4/2"
 },
 {
  "app": "b2b",
  "route": "/b2b/purchase-orders",
  "title": "B2B SALES › Purchase Orders",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PO Baru",
    "Detail",
    "Download PDF",
    "Edit",
    "Hapus",
    "Prev",
    "Next",
    "Batal",
    "Simpan / Perbarui",
    "Hapus pilihan",
    "Add Item"
   ],
   "Modal / dialog": [
    "Purchase Order Detail",
    "Hapus Purchase Order?"
   ],
   "Field form & filter": [
    "Cari nomor / buyer PO / customer...",
    "Quotation (opsional)",
    "Customer B2B *",
    "Merchant Tujuan (Invoice B2C) *",
    "PO Buyer (dari upload Portal B2B)",
    "Nomor PO Buyer",
    "PO/2026/001",
    "Tanggal PO Buyer",
    "Tanggal PO (internal)",
    "Delivery Date",
    "Delivery Address",
    "Status",
    "File PO Buyer (PDF/JPG/PNG/WEBP max 5MB)",
    "Category *",
    "Description",
    "Qty",
    "Unit Price",
    "Total",
    "Catatan Dokumen",
    "Diskon",
    "PPN (%)"
   ],
   "Kolom tabel": [
    "Nomor PO",
    "Buyer PO",
    "Customer",
    "Delivery",
    "Total",
    "Status",
    "Aksi",
    "Deskripsi",
    "Qty",
    "Harga",
    "Total Tagihan"
   ],
   "Permission aksi (role access)": [
    "`purchaseOrderCreate`",
    "`purchaseOrderUpdate`",
    "`purchaseOrderDelete`"
   ]
  },
  "key": "4/3"
 },
 {
  "app": "b2b",
  "route": "/b2b/quotations",
  "title": "B2B SALES › Quotations",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Quotation Baru",
    "Detail",
    "Download PDF",
    "Edit",
    "Hapus",
    "Prev",
    "Next",
    "Batal",
    "Simpan / Perbarui",
    "Hapus pilihan",
    "Add Item"
   ],
   "Modal / dialog": [
    "Quotation Detail",
    "Hapus Quotation?"
   ],
   "Field form & filter": [
    "Cari nomor / customer...",
    "Offering (opsional)",
    "Customer B2B *",
    "Tanggal Quotation",
    "Berlaku Sampai",
    "Payment Term (hari)",
    "Status",
    "Alasan Reject *",
    "Mis. harga belum sesuai budget",
    "Category *",
    "Description",
    "Qty",
    "Unit Price",
    "Total",
    "Catatan Dokumen",
    "Diskon",
    "PPN (%)"
   ],
   "Kolom tabel": [
    "Nomor",
    "Customer",
    "Tanggal",
    "Term",
    "Total",
    "Status",
    "PO Buyer",
    "Aksi",
    "Deskripsi",
    "Qty",
    "Harga",
    "Total Tagihan"
   ],
   "Permission aksi (role access)": [
    "`quotationCreate`",
    "`quotationUpdate`",
    "`quotationDelete`"
   ]
  },
  "key": "4/2"
 },
 {
  "app": "b2b",
  "route": "/crm/broadcasts",
  "title": "CRM & MARKETING › Broadcast WhatsApp",
  "sections": {
   "Tombol / aksi": [
    "Kirim",
    "Jeda",
    "Lanjutkan",
    "Batalkan",
    "Hapus",
    "Refresh",
    "Buat Broadcast",
    "Batal",
    "Simpan Draft",
    "Kirim ke {length} penerima / Jadwalkan",
    "Tambahkan ke daftar",
    "Kosongkan",
    "Hapus penerima",
    "Ganti",
    "Hapus lampiran",
    "Tambah gambar / PDF",
    "Acak variasi"
   ],
   "Modal / dialog": [
    "Hapus broadcast? — Broadcast \"{name}\" beserta riwayat pengirimannya akan dihapus.",
    "Buat Broadcast WhatsApp"
   ],
   "Field form & filter": [
    "Nama broadcast",
    "Pakai template",
    "Perangkat WhatsApp",
    "Kirim sekarang",
    "Jadwalkan",
    "Waktu kirim",
    "Jeda min (detik)",
    "Jeda maks (detik)",
    "Top N",
    "Dari",
    "Sampai",
    "Tidak order selama",
    "Tag lead"
   ],
   "Kolom tabel": [
    "Broadcast",
    "Status",
    "Jadwal",
    "Progress",
    "Aksi",
    "Penerima",
    "Waktu"
   ]
  },
  "key": "19/4"
 },
 {
  "app": "b2b",
  "route": "/crm/customer-performance",
  "title": "CRM & MARKETING › Performa Customer",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Prev",
    "Next"
   ],
   "Kolom tabel": [
    "Customer",
    "Order Terakhir",
    "Tidak Order",
    "Total Belanja",
    "Order",
    "Follow Up"
   ]
  },
  "key": "3/10"
 },
 {
  "app": "b2b",
  "route": "/crm/leads",
  "title": "CRM & MARKETING › Database Lead",
  "sections": {
   "Tombol / aksi": [
    "Import",
    "Tambah Lead",
    "Hapus",
    "Sebelumnya",
    "Berikutnya",
    "Batal",
    "Simpan",
    "Import kontak"
   ],
   "Modal / dialog": [
    "Tambah Lead",
    "Import Lead — Tempel daftar kontak (satu per baris: \"nama, nomor\" atau \"nomor\") atau pilih file CSV.",
    "Hapus lead terpilih? — {size} lead akan dihapus permanen."
   ],
   "Field form & filter": [
    "Cari nama / nomor…",
    "Nama",
    "Nomor WhatsApp",
    "Tag",
    "Catatan",
    "Tag untuk semua kontak"
   ],
   "Kolom tabel": [
    "Nama",
    "Nomor WhatsApp",
    "Tag",
    "Sumber",
    "Ditambahkan"
   ]
  },
  "key": "3/4"
 },
 {
  "app": "b2b",
  "route": "/crm/templates",
  "title": "CRM & MARKETING › Template Pesan",
  "sections": {
   "Tombol / aksi": [
    "Template Baru",
    "Ubah",
    "Hapus",
    "Batal",
    "Simpan",
    "+ Nama",
    "+ Telepon",
    "+ Variasi sapaan",
    "Ganti",
    "Hapus lampiran",
    "Tambah gambar / PDF",
    "Acak variasi"
   ],
   "Modal / dialog": [
    "Hapus template? — Template \"{name}\" akan dihapus permanen."
   ],
   "Field form & filter": [
    "Cari nama atau kategori…",
    "Nama template",
    "Kategori",
    "Isi pesan *"
   ]
  },
  "key": "19/4"
 },
 {
  "app": "b2b",
  "route": "/crm/whatsapp-devices",
  "title": "CRM & MARKETING › Perangkat WhatsApp",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Tambah Perangkat",
    "Putuskan",
    "Logout",
    "Hubungkan",
    "Hapus",
    "Batal",
    "Tampilkan QR"
   ],
   "Modal / dialog": [
    "Tambah Perangkat WhatsApp — Beri nama supaya mudah dikenali, mis. WA Marketing 1."
   ],
   "Field form & filter": [
    "Nama perangkat"
   ]
  },
  "key": "19/4"
 },
 {
  "app": "b2b",
  "route": "/dashboard",
  "title": "Dashboard",
  "sections": {
   "Tombol / aksi": [
    "Monthly",
    "Yearly",
    "Harian / Mingguan"
   ],
   "Kolom tabel": [
    "Product Details",
    "Period In",
    "Period Out",
    "Sisa Stock (All)",
    "Status",
    "Customer",
    "Invoice",
    "Total Tagihan",
    "Dibayar",
    "Sisa Tagihan",
    "Invoice Tertua"
   ]
  },
  "key": "20/1"
 },
 {
  "app": "b2b",
  "route": "/finance/account-payables",
  "title": "FINANCE ACCOUNTING › Journals › Account Payable",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Detail",
    "Prev",
    "Next"
   ],
   "Modal / dialog": [
    "Account Payable Detail"
   ],
   "Field form & filter": [
    "Cari nomor AP / Manual Invoice / vendor..."
   ],
   "Kolom tabel": [
    "Nomor AP",
    "Manual Invoice",
    "Tanggal",
    "Vendor",
    "Metode",
    "Tipe",
    "Jumlah",
    "Status",
    "Aksi",
    "Kode",
    "Nama Akun",
    "Debit",
    "Credit"
   ]
  },
  "key": "16/6"
 },
 {
  "app": "b2b",
  "route": "/finance/account-receives",
  "title": "FINANCE ACCOUNTING › Journals › Account Receive",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Detail",
    "Prev",
    "Next"
   ],
   "Modal / dialog": [
    "Account Receive Detail"
   ],
   "Field form & filter": [
    "Cari nomor AR / invoice / customer..."
   ],
   "Kolom tabel": [
    "Nomor AR",
    "Invoice",
    "Tanggal",
    "Customer",
    "Method",
    "Tipe",
    "Jumlah",
    "Status",
    "Aksi",
    "Kode",
    "Nama Akun",
    "Debit",
    "Credit"
   ]
  },
  "key": "16/5"
 },
 {
  "app": "b2b",
  "route": "/finance/adjusting-entries",
  "title": "FINANCE ACCOUNTING › Journals › Adjusting Entry",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Buat Jurnal",
    "View",
    "Edit",
    "Posting",
    "Hapus",
    "Reverse",
    "Hapus permanen",
    "Prev",
    "Next",
    "Tutup",
    "Batal",
    "Simpan Draft",
    "Simpan / Simpan & Posting",
    "Hapus baris",
    "Tambah Baris",
    "· · Normal"
   ],
   "Modal / dialog": [
    "Posting Jurnal? — Jurnal {[disembunyikan]} akan dikunci (tidak bisa di-edit lagi) dan masuk ke General Ledger. Lanjutkan?",
    "Reverse Jurnal? — Jurnal {[disembunyikan]} akan dibalikkan (status REVERSED) dan efeknya ditarik dari General Ledger.",
    "Hapus Jurnal? — Jurnal {[disembunyikan]} akan dihapus permanen."
   ],
   "Field form & filter": [
    "Cari nomor / deskripsi...",
    "Tanggal Jurnal *",
    "Deskripsi *",
    "Contoh: Penyesuaian beban sewa prepaid Oktober 2026"
   ],
   "Kolom tabel": [
    "Nomor",
    "Tanggal",
    "Deskripsi",
    "Jumlah",
    "Status",
    "Aksi",
    "Akun (COA v2)",
    "Debit",
    "Credit",
    "Memo"
   ]
  },
  "key": "15/4"
 },
 {
  "app": "b2b",
  "route": "/finance/balance-sheet",
  "title": "FINANCE ACCOUNTING › Report Finance › Balance Sheet",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PDF",
    "Excel"
   ],
   "Field form & filter": [
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai"
   ]
  },
  "key": "15/6"
 },
 {
  "app": "b2b",
  "route": "/finance/bills",
  "title": "FINANCE ACCOUNTING › Journals › Bill",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Detail",
    "Prev",
    "Next"
   ],
   "Modal / dialog": [
    "Bill Detail"
   ],
   "Field form & filter": [
    "Cari nomor Bill / Manual Invoice / vendor..."
   ],
   "Kolom tabel": [
    "Nomor Bill",
    "Manual Invoice",
    "Tanggal",
    "Vendor",
    "Jumlah",
    "Akun D/K",
    "Status",
    "Aksi",
    "Kode",
    "Nama Akun",
    "Debit",
    "Credit"
   ]
  },
  "key": "16/6"
 },
 {
  "app": "b2b",
  "route": "/finance/cash-flow",
  "title": "FINANCE ACCOUNTING › Report Finance › Cash Flow (Arus Kas)",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PDF",
    "Excel"
   ],
   "Field form & filter": [
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai"
   ],
   "Kolom tabel": [
    "Tanggal",
    "Sumber",
    "Nomor",
    "Deskripsi",
    "Lawan Akun",
    "Jumlah"
   ]
  },
  "key": "15/6"
 },
 {
  "app": "b2b",
  "route": "/finance/chart-of-accounts",
  "title": "FINANCE ACCOUNTING › Chart of Accounts",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Jalankan Seeder Default",
    "Jalankan"
   ],
   "Field form & filter": [
    "Cari kode / nama / subtipe..."
   ],
   "Kolom tabel": [
    "Kode",
    "Nama Akun",
    "Kelompok",
    "Tipe",
    "Lv.",
    "Normal",
    "Flags",
    "Status"
   ],
   "Permission aksi (role access)": [
    "`chartOfAccountsSeed`"
   ]
  },
  "key": "15/1"
 },
 {
  "app": "b2b",
  "route": "/finance/closing-entries",
  "title": "FINANCE ACCOUNTING › Journals › Closing Entries",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PDF",
    "Excel",
    "Buat Jurnal Penutup",
    "View",
    "Posting",
    "Hapus",
    "Reverse",
    "Hapus permanen",
    "Tutup",
    "Batal",
    "Simpan Draft",
    "Simpan & Posting",
    "Generate"
   ],
   "Modal / dialog": [
    "Posting Jurnal Penutup? — Jurnal {[disembunyikan]} akan dikunci dan masuk ke General Ledger.",
    "Reverse Jurnal Penutup? — Jurnal {[disembunyikan]} akan dibalikkan.",
    "Hapus Jurnal Penutup? — Jurnal {[disembunyikan]} akan dihapus permanen."
   ],
   "Field form & filter": [
    "Cari nomor / deskripsi / periode...",
    "Tipe Periode",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai",
    "Tgl Jurnal",
    "Deskripsi",
    "Jurnal Penutup..."
   ],
   "Kolom tabel": [
    "Nomor",
    "Tanggal",
    "Periode",
    "Pendapatan",
    "Beban",
    "Laba/Rugi",
    "Status",
    "Aksi",
    "Akun",
    "Debit",
    "Credit",
    "Memo"
   ]
  },
  "key": "15/4"
 },
 {
  "app": "b2b",
  "route": "/finance/coa",
  "title": "FINANCE ACCOUNTING › COA",
  "sections": {
   "Tombol / aksi": [
    "Export Excel",
    "Tambah COA",
    "Refresh",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus COA?"
   ],
   "Field form & filter": [
    "Cari code, nama, tipe...",
    "Code *",
    "Nama *",
    "Tipe",
    "Normal Balance",
    "COA aktif"
   ],
   "Kolom tabel": [
    "Code",
    "Name",
    "Type",
    "Normal Balance",
    "Dibuat",
    "Aksi"
   ]
  },
  "key": "15/1"
 },
 {
  "app": "b2b",
  "route": "/finance/debit-notes",
  "title": "FINANCE ACCOUNTING › Journals › Debit Note",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Detail",
    "Prev",
    "Next"
   ],
   "Modal / dialog": [
    "Debit Note Detail"
   ],
   "Field form & filter": [
    "Cari nomor DN / invoice / customer..."
   ],
   "Kolom tabel": [
    "Nomor DN",
    "Invoice",
    "Tanggal",
    "Customer",
    "Lead",
    "Jumlah",
    "Akun D/K",
    "Status",
    "Aksi",
    "Kode",
    "Nama Akun",
    "Debit",
    "Credit"
   ]
  },
  "key": "16/7"
 },
 {
  "app": "b2b",
  "route": "/finance/general-journal",
  "title": "FINANCE ACCOUNTING › Journals › Jurnal Umum",
  "sections": {
   "Tombol / aksi": [
    "Entri jurnal umum",
    "Hapus filter akun",
    "Refresh",
    "PDF",
    "Excel",
    "Reset filter",
    "Sebelumnya",
    "Berikutnya",
    "Ubah {[disembunyikan]}",
    "Posting",
    "Hapus {[disembunyikan]}",
    "Balik",
    "Batal",
    "Balik jurnal",
    "Simpan draft",
    "Simpan & posting",
    "Hapus baris",
    "Tambah baris",
    "· · Normal",
    "Kembali ke jurnal",
    "Lihat Invoice",
    "Tutup"
   ],
   "Modal / dialog": [
    "Balik jurnal {[disembunyikan]} — Jurnal dikeluarkan dari buku besar & laporan; catatannya tetap tersimpan untuk jejak audit.",
    "Untuk transaksi yang tidak punya modul sendiri. Setiap entri wajib seimbang (total debit = total kredit)."
   ],
   "Field form & filter": [
    "Kata kunci",
    "No. bukti, keterangan, akun, referensi...",
    "Akun",
    "Cari nomor, keterangan, referensi...",
    "Alasan",
    "Tanggal",
    "Keterangan",
    "No. bukti / referensi",
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai",
    "No. Bukti",
    "Sumber",
    "Status",
    "Jenis",
    "No. Invoice",
    "Tgl Invoice",
    "Jatuh Tempo",
    "Total",
    "Terbayar",
    "Pembayaran",
    "Customer",
    "Telepon",
    "Alamat"
   ],
   "Kolom tabel": [
    "Tanggal",
    "No. Bukti",
    "Akun & Keterangan",
    "Ref",
    "Debit",
    "Kredit",
    "No. Jurnal",
    "Keterangan",
    "Akun",
    "Jumlah",
    "Status",
    "Aksi",
    "Keterangan baris",
    "Kode",
    "Nama Akun",
    "Keterangan Baris",
    "Item",
    "Qty",
    "Harga",
    "Subtotal"
   ],
   "Permission aksi (role access)": [
    "`generalJournalManage`",
    "`generalJournalPost`"
   ]
  },
  "key": "15/2"
 },
 {
  "app": "b2b",
  "route": "/finance/general-ledger",
  "title": "FINANCE ACCOUNTING › General Ledger",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PDF",
    "Excel",
    "Reset filter ( )",
    "No. Akun · · Saldo normal Kredit / Debit mutasi · D · K Saldo akhir",
    "Lihat detail jurnal",
    "Pilih hasil / semua",
    "Bersihkan",
    "Kembali ke jurnal",
    "Lihat Invoice",
    "Tutup"
   ],
   "Field form & filter": [
    "Kata kunci",
    "No. bukti, keterangan, akun lawan...",
    "Akun",
    "Semua akun",
    "Sumber jurnal",
    "Semua sumber",
    "Tampilkan akun tanpa mutasi",
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai",
    "No. Bukti",
    "Tanggal",
    "Sumber",
    "Status",
    "Keterangan",
    "Jenis",
    "No. Invoice",
    "Tgl Invoice",
    "Jatuh Tempo",
    "Total",
    "Terbayar",
    "Pembayaran",
    "Customer",
    "Telepon",
    "Alamat"
   ],
   "Kolom tabel": [
    "Tanggal",
    "No. Bukti",
    "Sumber",
    "Keterangan",
    "Akun Lawan",
    "Debit",
    "Kredit",
    "Saldo Debit",
    "Saldo Kredit",
    "Aksi",
    "Kode",
    "Nama Akun",
    "Keterangan Baris",
    "Item",
    "Qty",
    "Harga",
    "Subtotal"
   ]
  },
  "key": "15/3"
 },
 {
  "app": "b2b",
  "route": "/finance/kas-keluar",
  "title": "FINANCE ACCOUNTING › Kas Keluar",
  "sections": {
   "Tombol / aksi": [
    "Export Excel",
    "Tambah Kas Keluar",
    "Refresh",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus Kas Keluar?"
   ],
   "Field form & filter": [
    "Cari kode, judul...",
    "Kode",
    "Tanggal *",
    "Judul *",
    "Deskripsi",
    "Metode Pembayaran",
    "Total (Rp) *"
   ],
   "Kolom tabel": [
    "Kode",
    "Tanggal",
    "Judul",
    "Metode",
    "Total (Rp)",
    "Aksi"
   ]
  },
  "key": "16/3"
 },
 {
  "app": "b2b",
  "route": "/finance/manual-invoices",
  "title": "FINANCE ACCOUNTING › Manual Invoice",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Manual Invoice Baru",
    "Batal pilih",
    "Posting Draft",
    "Detail",
    "Bayar",
    "Edit",
    "Hapus",
    "Prev",
    "Next",
    "Batal",
    "Simpan Draft",
    "Simpan & Posting / Perbarui",
    "Tambah Item",
    "Hapus item",
    "Posting",
    "Tutup"
   ],
   "Modal / dialog": [
    "Manual Invoice Detail",
    "Hasil Posting",
    "Hapus Manual Invoice?"
   ],
   "Field form & filter": [
    "Cari nomor / vendor...",
    "Nama Vendor *",
    "Nama toko / PT",
    "Telepon",
    "Alamat",
    "Tanggal Invoice *",
    "Jatuh Tempo (opsional)",
    "Items *",
    "Deskripsi",
    "Barang / jasa",
    "Qty",
    "Harga Satuan",
    "COA v2 * (akun beban / aset)",
    "Catatan (opsional)",
    "Diskon Total",
    "Catatan",
    "Foto / PDF Struk (opsional)",
    "Sudah langsung dibayar (skip Bill, langsung Account Payable)",
    "Metode Pembayaran",
    "Jumlah Bayar",
    "Tanggal Bayar"
   ],
   "Kolom tabel": [
    "Nomor",
    "Vendor",
    "Tanggal",
    "Jatuh Tempo",
    "Total",
    "Paid",
    "Sisa",
    "Status",
    "Aksi",
    "Deskripsi",
    "COA",
    "Qty",
    "Harga",
    "Sub Total",
    "Nomor AP",
    "Metode",
    "Tipe",
    "Jumlah"
   ],
   "Permission aksi (role access)": [
    "`manualInvoiceCreate`",
    "`manualInvoiceUpdate`",
    "`manualInvoiceDelete`",
    "`manualInvoicePay`",
    "`manualInvoicePost`"
   ]
  },
  "key": "4/6"
 },
 {
  "app": "b2b",
  "route": "/finance/order-items-performance",
  "title": "FINANCE ACCOUNTING › Performance › Order Items",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Prev",
    "Next"
   ],
   "Field form & filter": [
    "Kategori",
    "Lead source",
    "Cari kode / invoice / deskripsi..."
   ],
   "Kolom tabel": [
    "Kategori",
    "Qty",
    "Revenue",
    "Avg",
    "Paid",
    "Unpaid",
    "%Paid",
    "Order Code",
    "Invoice",
    "Tanggal",
    "Deskripsi",
    "Sub Total",
    "Status"
   ]
  },
  "key": "14/5"
 },
 {
  "app": "b2b",
  "route": "/finance/petty-cash",
  "title": "FINANCE ACCOUNTING › Petty Cash",
  "sections": {
   "Tombol / aksi": [
    "Catat pengisian",
    "PDF",
    "Excel",
    "Sebelumnya",
    "Berikutnya",
    "Batal",
    "Simpan",
    "Batalkan pengisian",
    "Kembali ke jurnal",
    "Lihat Invoice",
    "Tutup"
   ],
   "Modal / dialog": [
    "Dana yang ditransfer ke kas kecil dicatat langsung sebagai beban.",
    "Batalkan {number} — Jurnal {[disembunyikan]} dibalik (REVERSED) dan nominal {amount} tidak lagi dihitung sebagai beban."
   ],
   "Field form & filter": [
    "Status",
    "Sumber dana",
    "Kata kunci",
    "No., keterangan, sumber...",
    "Tanggal",
    "Nominal (Rp)",
    "Keterangan",
    "Dana sudah ditransfer Langsung dijurnal D Beban Kas Kecil / K . Bila tidak dicentang, disimpan sebagai draft.",
    "Alasan pembatalan",
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai",
    "No. Bukti",
    "Sumber",
    "Jenis",
    "No. Invoice",
    "Tgl Invoice",
    "Jatuh Tempo",
    "Total",
    "Terbayar",
    "Pembayaran",
    "Customer",
    "Telepon",
    "Alamat"
   ],
   "Kolom tabel": [
    "Tanggal",
    "No.",
    "Sumber dana",
    "Keterangan",
    "Nominal",
    "Status",
    "Aksi",
    "Kode",
    "Nama Akun",
    "Keterangan Baris",
    "Debit",
    "Kredit",
    "Item",
    "Qty",
    "Harga",
    "Subtotal"
   ],
   "Permission aksi (role access)": [
    "`pettyCashManage`",
    "`pettyCashApprove`"
   ]
  },
  "key": "16/1"
 },
 {
  "app": "b2b",
  "route": "/finance/profit-loss",
  "title": "FINANCE ACCOUNTING › Report Finance › Profit & Loss",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PDF",
    "Excel"
   ],
   "Field form & filter": [
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai"
   ]
  },
  "key": "15/6"
 },
 {
  "app": "b2b",
  "route": "/finance/trial-balance",
  "title": "FINANCE ACCOUNTING › Report Finance › Trial Balance",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "PDF",
    "Excel"
   ],
   "Field form & filter": [
    "Filter",
    "Bulan",
    "Tahun",
    "Dari",
    "Sampai"
   ],
   "Kolom tabel": [
    "Kode",
    "Nama Akun",
    "Opening D",
    "Opening K",
    "Debit Period",
    "Credit Period",
    "Ending D",
    "Ending K"
   ]
  },
  "key": "15/6"
 },
 {
  "app": "b2b",
  "route": "/hris/dashboard",
  "title": "APPROVAL KARYAWAN › Ringkasan HRIS",
  "sections": {},
  "key": "17/1"
 },
 {
  "app": "b2b",
  "route": "/hris/izin",
  "title": "APPROVAL KARYAWAN › Izin Libur",
  "sections": {
   "Tombol / aksi": [
    "Tolak",
    "Setujui",
    "Batal",
    "Setujui / Tolak",
    "Kembali",
    "Tutup"
   ],
   "Modal / dialog": [
    "Setujui pengajuan izin?",
    "Tolak pengajuan izin?"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/hris/kasbon",
  "title": "APPROVAL KARYAWAN › Kasbon",
  "sections": {
   "Tombol / aksi": [
    "Tolak",
    "Setujui",
    "Cairkan",
    "Batal",
    "Tandai Dicairkan",
    "Setujui / Tolak",
    "Tutup",
    "Kembali"
   ],
   "Modal / dialog": [
    "Setujui kasbon {employee}?",
    "Tolak kasbon {employee}?",
    "Cairkan kasbon {employee}?"
   ],
   "Field form & filter": [
    "Contoh: Transfer BCA a/n xxx, cash via kasir, dll."
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/hris/koreksi",
  "title": "APPROVAL KARYAWAN › Koreksi Absensi",
  "sections": {
   "Tombol / aksi": [
    "Tolak",
    "Setujui",
    "Batal",
    "Setujui / Tolak",
    "Kembali",
    "Tutup"
   ],
   "Modal / dialog": [
    "Setujui koreksi absensi?",
    "Tolak koreksi absensi?"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/hris/lembur",
  "title": "APPROVAL KARYAWAN › Lembur",
  "sections": {
   "Tombol / aksi": [
    "Tolak",
    "Setujui",
    "Batal",
    "Setujui / Tolak",
    "Kembali",
    "Tutup"
   ],
   "Modal / dialog": [
    "Tolak pengajuan lembur?"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/hris/mangkir",
  "title": "APPROVAL KARYAWAN › Mangkir Karyawan",
  "sections": {
   "Tombol / aksi": [
    "Batalkan pemaafan",
    "Maafkan",
    "Batal",
    "Tutup",
    "Kembali"
   ],
   "Modal / dialog": [
    "Maafkan mangkir {name}"
   ],
   "Field form & filter": [
    "Contoh: Sakit mendadak, lupa tap, motor mogok, dll."
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/hris/presensi",
  "title": "APPROVAL KARYAWAN › Presensi Karyawan",
  "sections": {
   "Tombol / aksi": [
    "Reset",
    "Kembali"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/4"
 },
 {
  "app": "b2b",
  "route": "/hris/sakit",
  "title": "APPROVAL KARYAWAN › Izin Sakit",
  "sections": {
   "Tombol / aksi": [
    "Setting Kuota",
    "Tolak",
    "Setuju",
    "Batal",
    "Simpan",
    "Setujui / Tolak",
    "Tutup",
    "Kembali"
   ],
   "Modal / dialog": [
    "Setting Kuota Izin Sakit"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/hris/shift-monitor",
  "title": "APPROVAL KARYAWAN › Monitor Shift",
  "sections": {
   "Tombol / aksi": [
    "Bulan sebelumnya",
    "Bulan selanjutnya",
    "Kembali"
   ],
   "Kolom tabel": [
    "Karyawan"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/3"
 },
 {
  "app": "b2b",
  "route": "/hris/tukar-hari",
  "title": "APPROVAL KARYAWAN › Tukar Hari Kerja",
  "sections": {
   "Tombol / aksi": [
    "Tandai ACC",
    "Kembali"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/hris/tukar-shift",
  "title": "APPROVAL KARYAWAN › Tukar Shift",
  "sections": {
   "Tombol / aksi": [
    "Kembali"
   ],
   "Navigasi ke halaman lain": [
    "`/hris/dashboard`"
   ]
  },
  "key": "17/5"
 },
 {
  "app": "b2b",
  "route": "/incentive/achievements",
  "title": "PENGGAJIAN & INSENTIF › Pencapaian Insentif",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Export"
   ],
   "Field form & filter": [
    "Periode",
    "Program"
   ],
   "Kolom tabel": [
    "Karyawan",
    "Program",
    "Capaian",
    "Tier",
    "Bonus"
   ]
  },
  "key": "17/8"
 },
 {
  "app": "b2b",
  "route": "/incentive/programs",
  "title": "PENGGAJIAN & INSENTIF › Program Insentif",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Buat Program",
    "Batal",
    "Simpan",
    "Tier",
    "Hapus tier",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus program?"
   ],
   "Field form & filter": [
    "Nama Program",
    "Kategori Invoice",
    "Deskripsi",
    "Field Quantity",
    "Unit",
    "Periode",
    "Stacking bonus",
    "Bronze / Silver / Gold",
    "· {department}",
    "Program aktif"
   ]
  },
  "key": "17/8"
 },
 {
  "app": "b2b",
  "route": "/payroll/rules",
  "title": "PENGGAJIAN & INSENTIF › Aturan Telat",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Tambah Aturan",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Potong dari (tunjangan makan / hari kerja). / Potong dari (gaji pokok / hari kerja). Berat — biasanya untuk telat parah.",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Hapus aturan?"
   ],
   "Field form & filter": [
    "Nama Aturan",
    "Menit Telat Minimal",
    "Potongan (%)",
    "Sumber Potongan *",
    "Catatan",
    "Aturan aktif"
   ],
   "Kolom tabel": [
    "Nama Aturan",
    "Min. Telat (menit)",
    "Potongan (%)",
    "Sumber Potongan",
    "Catatan",
    "Status",
    "Aksi"
   ]
  },
  "key": "17/6"
 },
 {
  "app": "b2b",
  "route": "/payroll/runs",
  "title": "PENGGAJIAN & INSENTIF › Penggajian (Runs)",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Buat Penggajian",
    "Hapus draft",
    "Batal",
    "Preview",
    "Simpan sebagai Draft",
    "Ya, simpan draft",
    "Ya, hapus"
   ],
   "Modal / dialog": [
    "Buat Penggajian Baru — Isi periode + tipe, klik Preview untuk cek angka, lalu Simpan sebagai draft.",
    "Simpan penggajian sebagai draft? — Item per karyawan akan digenerate berdasarkan preview. Kamu masih bisa adjust dan cek ulang sebelum Approve.",
    "Hapus draft run?"
   ],
   "Field form & filter": [
    "Tipe Penggajian",
    "Periode Mulai",
    "Periode Selesai",
    "Hari Kerja / Bulan",
    "Judul (opsional)",
    "Catatan (opsional)"
   ],
   "Kolom tabel": [
    "No. Run",
    "Tipe",
    "Periode",
    "Total Bersih",
    "Potongan",
    "Status",
    "Aksi",
    "Karyawan",
    "Pokok",
    "Makan",
    "Potongan Telat",
    "Insentif",
    "+ Bonus Tambahan",
    "- Potongan Tambahan",
    "Catatan",
    "Net"
   ]
  },
  "key": "17/7"
 },
 {
  "app": "b2b",
  "route": "/inventory/dashboard",
  "title": "INVENTORI › Dashboard Stok",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang"
   ],
   "Field form & filter": [
    "Dari",
    "Sampai",
    "Bahan",
    "Periode"
   ],
   "Kolom tabel": [
    "Bahan",
    "Masuk",
    "Keluar",
    "Sisa stok",
    "Ambang",
    "Satuan"
   ]
  },
  "key": "11/3"
 },
 {
  "app": "b2b",
  "route": "/inventory/materials",
  "title": "INVENTORI › Bahan Baku",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang",
    "Tambah",
    "Simpan"
   ],
   "Field form & filter": [
    "Nama bahan",
    "Satuan",
    "Ambang min."
   ]
  },
  "key": "11/1"
 },
 {
  "app": "b2b",
  "route": "/inventory/printing-price",
  "title": "INVENTORI › Harga Vendor Cetak",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang",
    "Coba lagi"
   ],
   "Field form & filter": [
    "Cari layanan atau vendor"
   ]
  },
  "key": "9/2"
 },
 {
  "app": "b2b",
  "route": "/inventory/stock-in",
  "title": "INVENTORI › Stock In",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang"
   ],
   "Field form & filter": [
    "Status",
    "Bulan (tanggal input)",
    "Cari"
   ],
   "Kolom tabel": [
    "Bahan",
    "Qty",
    "Total",
    "Status",
    "Diterima",
    "Remark",
    "Foto gudang"
   ]
  },
  "key": "11/4"
 },
 {
  "app": "b2b",
  "route": "/inventory/stock-out",
  "title": "INVENTORI › Stock Out",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang"
   ],
   "Field form & filter": [
    "Bulan (tanggal input)",
    "Cari"
   ],
   "Kolom tabel": [
    "Kode",
    "Bahan",
    "Qty",
    "Nilai",
    "Tanggal",
    "Diinput",
    "Operator",
    "Catatan",
    "Foto"
   ]
  },
  "key": "11/5"
 },
 {
  "app": "b2b",
  "route": "/loker-management",
  "title": "REKRUTMEN › Link Loker",
  "sections": {
   "Tombol / aksi": [
    "Buat Link",
    "Refresh",
    "Salin URL",
    "Expire link",
    "Hapus",
    "Ya, hapus",
    "Batal",
    "Generate {count} Link / Link"
   ],
   "Modal / dialog": [
    "Hapus link ini?",
    "Buat Link Loker — Setiap link hanya bisa dipakai satu kali oleh kandidat."
   ],
   "Field form & filter": [
    "Cari ID loker atau catatan...",
    "Posisi",
    "Jumlah Link",
    "Catatan (opsional)",
    "Kedaluwarsa (opsional)"
   ],
   "Kolom tabel": [
    "ID Loker",
    "Posisi",
    "Status",
    "Pelamar",
    "Dibuat",
    "Aksi"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/[disembunyikan]",
  "title": "REKRUTMEN › Big Five › Kategori",
  "sections": {
   "Aksi terindeks": [
    "Refresh",
    "Tambah Kategori",
    "Edit",
    "Ya",
    "hapus",
    "Batal",
    "Simpan"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/[disembunyikan]",
  "title": "REKRUTMEN › Big Five › Komposisi",
  "sections": {
   "Aksi terindeks": [
    "Refresh",
    "Hapus baris",
    "Tambah baris",
    "Simpan"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/[disembunyikan]",
  "title": "REKRUTMEN › DISC › Kategori",
  "sections": {
   "Aksi terindeks": [
    "Refresh",
    "Edit",
    "Batal",
    "Simpan"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/[disembunyikan]",
  "title": "REKRUTMEN › DISC › Komposisi",
  "sections": {
   "Aksi terindeks": [
    "Refresh",
    "Hapus baris",
    "Tambah baris",
    "Simpan"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/loker-management/positions",
  "title": "REKRUTMEN › Posisi Lamaran",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Tambah Posisi",
    "Edit",
    "Ya, hapus",
    "Batal",
    "Simpan",
    "Rules Penilaian (custom)",
    "Kustomisasi (Load Default)",
    "+ Dimensi",
    "Reload dari Default",
    "Reset ke Default Sistem (hapus override)",
    "Hapus {dimKey}"
   ],
   "Modal / dialog": [
    "Hapus posisi lamaran?"
   ],
   "Field form & filter": [
    "Key",
    "Label",
    "Deskripsi",
    "Urutan",
    "Durasi Asesmen (jam)",
    "Aktif — muncul di list posisi & dropdown link",
    "Minimal raw score:",
    "Min (≥ pass)",
    "Max (safe zone)",
    "Red Flag Over (>)",
    "Red Flag Under (<)"
   ],
   "Kolom tabel": [
    "Key",
    "Label",
    "Bagian Asesmen Aktif",
    "Durasi Asesmen",
    "Urutan",
    "Status",
    "Aksi"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/loker-management/questions/[category]",
  "title": "REKRUTMEN › Big Five › Bank Soal",
  "sections": {
   "Tombol / aksi": [
    "Template",
    "Import",
    "Tambah Soal",
    "Refresh",
    "Edit",
    "Hapus",
    "batalkan",
    "Hapus terpilih",
    "Ya, hapus",
    "Ya, hapus semua",
    "Batal",
    "Simpan",
    "Tambah Opsi",
    "Tutup",
    "Download Template .xlsx"
   ],
   "Modal / dialog": [
    "Hapus soal ini?",
    "Hapus {size} soal terpilih? — Aksi ini menghapus semua soal yang dicentang di halaman ini. Tindakan tidak bisa dibatalkan dari UI.",
    "Bank soal ditampilkan ke kandidat sebagai Bagian 1-4 (nama kategori disembunyikan)."
   ],
   "Field form & filter": [
    "Cari teks soal...",
    "pilih grup",
    "Posisi",
    "Kategori",
    "Teks Pertanyaan *",
    "Sub-kategori Big Five",
    "Reverse-scored",
    "Sub-kategori DISC",
    "Teks opsi...",
    "Skor",
    "Placeholder / Hint jawaban",
    "Urutan (order)",
    "Aktif — ikut ditampilkan ke kandidat",
    "File .xlsx *"
   ],
   "Navigasi ke halaman lain": [
    "`/loker-management/questions`"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "b2b",
  "route": "/loker-management/submissions",
  "title": "REKRUTMEN › Pelamar Loker",
  "sections": {
   "Tombol / aksi": [
    "Refresh",
    "Lihat detail",
    "Hapus",
    "Ya, hapus",
    "Tutup",
    "Update Remark / Re-send Email",
    "Update Manual jadi LOLOS",
    "Batal",
    "Konfirmasi Update jadi LOLOS"
   ],
   "Modal / dialog": [
    "Hapus data pelamar?",
    "Update Manual: Kandidat LOLOS — Override verdict untuk {[disembunyikan]}. Remark WAJIB — ditampilkan di email \"Selamat\" yang dikirim ke kandidat."
   ],
   "Field form & filter": [
    "Cari nama, email, atau WhatsApp...",
    "Remark HR * (dikirim ke kandidat) / · min"
   ],
   "Kolom tabel": [
    "Pelamar",
    "Posisi",
    "Kontak",
    "Gaji Diharapkan",
    "ID Loker",
    "Status",
    "Hasil",
    "Big Five",
    "SJT",
    "Submit",
    "Aksi",
    "Key",
    "Dimensi",
    "Soal",
    "Max",
    "Fokus"
   ]
  },
  "key": "17/2"
 },
 {
  "app": "tca",
  "route": "/",
  "title": "Dashboard",
  "sections": {
   "Tombol / aksi": [
    "Refresh"
   ],
   "Field form & filter": [
    "Dari",
    "Sampai"
   ]
  },
  "key": "20/1"
 },
 {
  "app": "tca",
  "route": "/admin",
  "title": "MASTER DATA › Admin Management › Admin",
  "sections": {
   "Tombol / aksi": [
    "Tambah Admin",
    "Reset",
    "Refresh",
    "Klik untuk ubah status",
    "Batal",
    "Simpan"
   ],
   "Field form & filter": [
    "Cari nama, telepon, email...",
    "ex: Budi Kasir",
    "ex: budi@[disembunyikan]"
   ],
   "Kolom tabel": [
    "Action"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "tca",
  "route": "/categories",
  "title": "MASTER DATA › Inventories › Categories",
  "sections": {
   "Tombol / aksi": [
    "Tambah Kategori",
    "Refresh",
    "Batal",
    "Simpan",
    "Jadikan gambar utama",
    "Hapus gambar",
    "Mengunggah… / Upload"
   ],
   "Field form & filter": [
    "Cari nama kategori...",
    "ex: PRINT DTF",
    "Show di Backoffice",
    "Show di E-commerce",
    "Gambar kategori",
    "ex: cetak dtf, dtf meteran jakarta",
    "Gambar share (Open Graph)",
    "kosong = URL halaman ini",
    "Sembunyikan dari Google (noindex)",
    "otomatis dari nama"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "1/6"
 },
 {
  "app": "tca",
  "route": "/customers",
  "title": "MASTER DATA › Customers",
  "sections": {
   "Tombol / aksi": [
    "Tambah Customer",
    "Reset",
    "Refresh",
    "Export Excel",
    "Export PDF",
    "Batal",
    "Simpan",
    "Tutup"
   ],
   "Field form & filter": [
    "Cari kode, nama, telepon, alamat...",
    "Kode Pelanggan",
    "Otomatis kalau kosong",
    "Nama Lengkap *",
    "ex: Budi Santoso",
    "Telepon *",
    "Alamat *",
    "Kode",
    "Nama",
    "Telepon",
    "Alamat"
   ],
   "Kolom tabel": [
    "Action"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "3/1"
 },
 {
  "app": "tca",
  "route": "/master-data-stock",
  "title": "MASTER DATA › Inventories › Master Data Stock",
  "sections": {
   "Tombol / aksi": [
    "Tambah",
    "Edit",
    "Hapus",
    "Batal",
    "Simpan",
    "Reset",
    "Refresh"
   ],
   "Field form & filter": [
    "ex: Vinyl A3 Glossy"
   ],
   "Kolom tabel": [
    "Tanggal",
    "Kode",
    "Nama",
    "Unit",
    "Deskripsi",
    "Harga",
    "Dibuat",
    "Aksi"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "11/1"
 },
 {
  "app": "tca",
  "route": "/merchant",
  "title": "MASTER DATA › Merchant",
  "sections": {
   "Tombol / aksi": [
    "Tambah Merchant",
    "Reset",
    "Refresh",
    "Batal",
    "Simpan",
    "Tutup"
   ],
   "Field form & filter": [
    "Cari nama merchant...",
    "Nama Merchant *",
    "ex: TCA Kelapa Gading",
    "Kode Merchant",
    "ex: KGD",
    "Deskripsi",
    "Alamat *",
    "Jl. ...",
    "Telepon *",
    "Latitude",
    "Longitude",
    "Nama",
    "Kode",
    "Alamat",
    "Telepon"
   ],
   "Kolom tabel": [
    "Action"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "1/3"
 },
 {
  "app": "tca",
  "route": "/products",
  "title": "MASTER DATA › Inventories › Products",
  "sections": {
   "Tombol / aksi": [
    "Tambah Produk",
    "Salin data dari \" \" ke form",
    "Batal",
    "Simpan",
    "Tulis",
    "Pratinjau",
    "Reset",
    "Refresh",
    "Jadikan gambar utama",
    "Hapus gambar",
    "Mengunggah… / Upload",
    "Hapus video",
    "Mengunggah… / Upload video",
    "Tambah URL",
    "Hapus spesifikasi",
    "Tambah spesifikasi",
    "Duplikat tipe",
    "Posisi sablon",
    "Tambah ukuran",
    "Tambah tipe varian",
    "Pakai warna default",
    "Hapus warna {name}",
    "Tambah warna",
    "Pakai ukuran default",
    "Hapus ukuran {size}",
    "Ambil dari pilihan produk",
    "Hapus bahan {name}",
    "Tambah bahan",
    "Pakai default A6–A3",
    "Hapus ukuran cetak {name}",
    "Tambah ukuran cetak"
   ],
   "Field form & filter": [
    "ex: Stiker Vinyl A3",
    "ex: 15.000",
    "Show di Backoffice",
    "Show di E-commerce",
    "Gambar produk",
    "kosong = harga satuan",
    "pcs / meter / lembar",
    "ex: 200",
    "ex: cetak dtf, dtf meteran jakarta",
    "Gambar share (Open Graph)",
    "kosong = URL halaman ini",
    "Sembunyikan dari Google (noindex)",
    "atau tempel URL video ([disembunyikan]",
    "ex: Untuk usaha & kreasi",
    "ex: Transfer desain untuk kreasi kaosmu.",
    "Harga grosir (Rp)",
    "Mulai jumlah ({pcs})",
    "Gratis ongkir mulai jumlah ({pcs})",
    "Badge \"Terlaris\" (juga tampil di produk pilihan Home)",
    "Segera hadir (tampil di katalog, belum bisa masuk keranjang)",
    "Rating (0–5)",
    "Jumlah terjual",
    "ex: Bahan kaos",
    "ex: Lebar cetak",
    "ex: 58 cm",
    "Nama tipe / bahan, ex: HLS 65GSM",
    "Hitam, Putih, Navy",
    "Ukuran, ex: 30x40x8",
    "Harga dasar",
    "Posisi sablon, ex: Satu sisi",
    "+ harga",
    "otomatis dari nama",
    "Bisa didesain sendiri (editor kaos) Menampilkan tombol \"Desain Sendiri\" di halaman produk website.",
    "Nama warna",
    "opsional",
    "Combed 30s",
    "A6",
    "Cetak Custom (desain bebas, termasuk lengan & label)",
    "Variabel",
    "Ongkos press (Rp)"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "2/1"
 },
 {
  "app": "tca",
  "route": "/role",
  "title": "MASTER DATA › Admin Management › Roles",
  "sections": {
   "Tombol / aksi": [
    "Reset",
    "Refresh"
   ],
   "Field form & filter": [
    "Cari nama role..."
   ]
  },
  "key": "1/4"
 },
 {
  "app": "tca",
  "route": "/role-access",
  "title": "MASTER DATA › Admin Management › Role Access",
  "sections": {
   "Tombol / aksi": [
    "Tambah Role",
    "Cari",
    "Refresh",
    "Edit",
    "Batal",
    "Simpan"
   ],
   "Field form & filter": [
    "Cari role atau label...",
    "ex: supervisor",
    "ex: Supervisor",
    "Boleh login",
    "Wajib ganti password"
   ],
   "Kolom tabel": [
    "Role",
    "Member",
    "Login",
    "Redirect",
    "Route",
    "Action",
    "Aksi"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "tca",
  "route": "/stock-in",
  "title": "MASTER DATA › Inventories › Stock In",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang",
    "Catat Stock In",
    "Konfirmasi item",
    "Ubah",
    "Hapus {name}",
    "Konfirmasi Diterima",
    "Hapus",
    "Batal",
    "Simpan",
    "Tambah bahan",
    "✓ Dipakai (batal) / Pakai data ini",
    "Simpan Perubahan",
    "Hapus file",
    "Hapus foto",
    "Ambil Foto",
    "Pilih dari galeri",
    "Hapus foto {i}",
    "Tambah Foto / Ambil Foto",
    "Lihat {label}",
    "Tutup preview",
    "Ganti bahan",
    "Tambah bahan baru “ ”"
   ],
   "Modal / dialog": [
    "Catat Stock In — Pencatat: {userName} (otomatis dari akun login)",
    "{stockIn_code}{[disembunyikan]}"
   ],
   "Field form & filter": [
    "Cari bahan, supplier, no. nota…",
    "Pilih semua draft ( )",
    "Nama bahan baru",
    "Satuan",
    "Qty",
    "Harga per satuan (Rp)",
    "Supplier",
    "Tanggal",
    "No. nota",
    "Foto / PDF kwitansi pembelian",
    "Barang sudah sampai di gudang (langsung Diterima)",
    "Foto barang di gudang",
    "Catatan",
    "Bahan baku",
    "Remark (opsional)",
    "Cari bahan baku…"
   ],
   "Permission aksi (role access)": [
    "`stockInReceivedUpdate`",
    "`stockInReceivedDelete`"
   ]
  },
  "key": "11/4"
 },
 {
  "app": "tca",
  "route": "/stock-out",
  "title": "MASTER DATA › Inventories › Stock Out",
  "sections": {
   "Tombol / aksi": [
    "Muat ulang",
    "Catat Pemakaian Bahan",
    "Batal",
    "Simpan",
    "Hapus file",
    "Hapus foto",
    "Ambil Foto",
    "Pilih dari galeri",
    "Hapus foto {i}",
    "Tambah Foto / Ambil Foto",
    "Lihat {label}",
    "Tutup preview",
    "Ganti bahan",
    "Tambah bahan baru “ ”"
   ],
   "Modal / dialog": [
    "Catat Pemakaian Bahan — Operator: {userName} (otomatis dari akun login)"
   ],
   "Field form & filter": [
    "Cari bahan / catatan…",
    "Jumlah keluar{unit}",
    "Tanggal",
    "Foto proses",
    "Catatan"
   ]
  },
  "key": "11/5"
 },
 {
  "app": "tca",
  "route": "/sub-categories",
  "title": "MASTER DATA › Inventories › Sub Categories",
  "sections": {
   "Tombol / aksi": [
    "Tambah Sub Kategori",
    "Refresh",
    "Batal",
    "Simpan",
    "Jadikan gambar utama",
    "Hapus gambar",
    "Mengunggah… / Upload"
   ],
   "Field form & filter": [
    "Cari nama sub kategori...",
    "ex: DTF Meteran",
    "Show di Backoffice",
    "Show di E-commerce",
    "Gambar sub kategori",
    "ex: cetak dtf, dtf meteran jakarta",
    "Gambar share (Open Graph)",
    "kosong = URL halaman ini",
    "Sembunyikan dari Google (noindex)",
    "otomatis dari nama"
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "1/6"
 },
 {
  "app": "tca",
  "route": "/auth/signin",
  "title": "(di luar sidebar)",
  "sections": {
   "Tombol / aksi": [
    "Mengirim… / Lupa password?"
   ],
   "Field form & filter": [
    "nama@[disembunyikan]"
   ],
   "Navigasi ke halaman lain": [
    "`/spk`",
    "`/invoices`"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "tca",
  "route": "/create-password/[slug]",
  "title": "(di luar sidebar)",
  "sections": {
   "Navigasi ke halaman lain": [
    "`/auth/signin`"
   ]
  },
  "key": "1/4"
 },
 {
  "app": "tca",
  "route": "/ecommerce/faqs",
  "title": "E-COMMERCE › Website TCA › FAQ",
  "sections": {
   "Tombol / aksi": [
    "Edit",
    "Hapus",
    "Batal",
    "Simpan"
   ],
   "Field form & filter": [
    "ex: Baca panduan file",
    "Tampilkan juga di FAQ Home",
    "Tampil di website",
    "otomatis dari nama"
   ]
  },
  "key": "19/2"
 },
 {
  "app": "tca",
  "route": "/ecommerce/guides",
  "title": "E-COMMERCE › Website TCA › Panduan",
  "sections": {
   "Tombol / aksi": [
    "Tambah bagian",
    "Hapus bagian",
    "Tambah",
    "Hapus sumber",
    "Jadikan gambar utama",
    "Hapus gambar",
    "Mengunggah… / Upload",
    "Batal",
    "Simpan",
    "Edit",
    "Hapus"
   ],
   "Field form & filter": [
    "ex: File Desain",
    "Gambar panduan",
    "Panduan unggulan (tampil besar di hub)",
    "Tampil di website",
    "Judul bagian",
    "Checklist persiapan",
    "Judul sumber",
    "otomatis dari nama",
    "ex: Baca panduan file",
    "Tampilkan juga di FAQ Home",
    "ex: cetak dtf, dtf meteran jakarta",
    "Gambar share (Open Graph)",
    "kosong = URL halaman ini",
    "Sembunyikan dari Google (noindex)"
   ]
  },
  "key": "19/2"
 },
 {
  "app": "tca",
  "route": "/ecommerce/seo",
  "title": "E-COMMERCE › Website TCA › SEO",
  "sections": {
   "Tombol / aksi": [
    "Simpan SEO Global",
    "Simpan",
    "Jadikan gambar utama",
    "Hapus gambar",
    "Mengunggah… / Upload",
    "Batal"
   ],
   "Field form & filter": [
    "Nama situs",
    "Template judul",
    "URL utama situs",
    "Nama brand",
    "Nama legal",
    "Telepon",
    "Email",
    "Alamat",
    "Kota",
    "Provinsi",
    "Kode pos",
    "Logo organisasi",
    "Google Search Console",
    "Bing Webmaster",
    "Facebook domain verification",
    "Akun X / Twitter (opsional)",
    "otomatis dari nama",
    "ex: cetak dtf, dtf meteran jakarta",
    "Gambar share (Open Graph)",
    "kosong = URL halaman ini",
    "Sembunyikan dari Google (noindex)"
   ]
  },
  "key": "19/2"
 },
 {
  "app": "tca",
  "route": "/ecommerce/solutions",
  "title": "E-COMMERCE › Website TCA › Solusi",
  "sections": {
   "Tombol / aksi": [
    "Tambah",
    "Hapus rekomendasi",
    "Jadikan gambar utama",
    "Hapus gambar",
    "Mengunggah… / Upload",
    "Batal",
    "Simpan",
    "Edit",
    "Hapus"
   ],
   "Field form & filter": [
    "ex: Kantor & Perusahaan",
    "ex: Untuk HR & panitia gathering",
    "Gambar solusi",
    "Tampil di website",
    "Nama rekomendasi, ex: Kaos Custom",
    "Keterangan singkat",
    "Checklist persiapan",
    "Tampilkan sebagai kartu di section \"Untuk setiap cerita\" Home (maks. 3)",
    "ex: Bikin identitas tim terasa lebih dekat.",
    "otomatis dari nama",
    "ex: Baca panduan file",
    "Tampilkan juga di FAQ Home",
    "ex: cetak dtf, dtf meteran jakarta",
    "Gambar share (Open Graph)",
    "kosong = URL halaman ini",
    "Sembunyikan dari Google (noindex)"
   ]
  },
  "key": "19/2"
 },
 {
  "app": "tca",
  "route": "/invoices",
  "title": "OPERATIONAL › Invoices",
  "sections": {
   "Tombol / aksi": [
    "Buat Invoice",
    "Memuat…",
    "Invoice Reguler",
    "Sticky Notes",
    "Draft (E-Commerce)",
    "Menyusun… / Export Excel",
    "Chat AI",
    "Refresh",
    "Reset Filter",
    "Buat Sticky Note",
    "Omzet"
   ],
   "Field form & filter": [
    "Cari no. invoice, customer, telepon…",
    "Cari sticky note..."
   ],
   "Permission aksi (role access)": [
    "`viewOnly`"
   ]
  },
  "key": "4/6"
 },
 {
  "app": "tca",
  "route": "/smart-queue",
  "title": "OPERATIONAL › Smart Queue",
  "sections": {
   "Tombol / aksi": [
    "‹ Sebelumnya",
    "Berikutnya ›",
    "Estimasi / Set Estimasi",
    "Pindah ke nomor antrian tertentu",
    "Tarik untuk mengubah urutan",
    "Tunda",
    "Jenis antrian: {line} — klik untuk ubah",
    "Batal",
    "Majukan",
    "( order) / j",
    "Reset ke FIFO",
    "Menerapkan... / Terapkan Urutan Ini",
    "Menyimpan... / Simpan Estimasi",
    "Jam Istirahat",
    "Panic Aktif",
    "Panic Button",
    "Refresh Data",
    "Dua Panel",
    "Timeline",
    "Pindahkan",
    "Tutup",
    "Tutup Popup",
    "Tambah Slot",
    "Hapus"
   ],
   "Modal / dialog": [
    "Pindah ke Antrian Nomor"
   ],
   "Field form & filter": [
    "Cari invoice / customer di antrian...",
    "Jam",
    "Menit",
    "Cari invoice / customer di FIFO...",
    "Jenis Panic",
    "Remark (opsional)",
    "Mulai Hari Kerja (24 jam siklus)",
    "Slot Istirahat ( )"
   ]
  },
  "key": "6/3"
 },
 {
  "app": "tca",
  "route": "/spk",
  "title": "OPERATIONAL › Surat Perintah Kerja",
  "sections": {
   "Tombol / aksi": [
    "Export Excel",
    "Reset",
    "Siap Kirim ( )",
    "Selesai ( )",
    "Lihat Bukti Foto",
    "Ambil Foto Bukti ( Item)"
   ],
   "Field form & filter": [
    "Cari Customer Name / Reference No...",
    "Filter"
   ],
   "Navigasi ke halaman lain": [
    "`/auth/signin`"
   ]
  },
  "key": "6/1"
 },
 {
  "app": "tca",
  "route": "/invoices-trash",
  "title": "OTHERS › Trash › Invoices",
  "sections": {
   "Tombol / aksi": [
    "Pulihkan",
    "Hapus permanen",
    "Reset",
    "Refresh"
   ],
   "Kolom tabel": [
    "No. Invoice",
    "Tgl. Invoice",
    "Customer",
    "Total",
    "Status",
    "Aksi"
   ]
  },
  "key": "4/7"
 },
 {
  "app": "tca",
  "route": "/performance",
  "title": "KARYAWAN › Performa Saya",
  "sections": {
   "Tombol / aksi": [
    "Refresh"
   ],
   "Kolom tabel": [
    "Program",
    "Periode",
    "Capaian",
    "Tier",
    "Bonus"
   ]
  },
  "key": "17/8"
 },
 {
  "app": "tca",
  "route": "/remarks",
  "title": "INTERNAL › Remark",
  "sections": {
   "Tombol / aksi": [
    "Buat Laporan",
    "Edit",
    "Hapus",
    "Batal",
    "Tutup"
   ],
   "Field form & filter": [
    "Password login Anda",
    "Cari judul / isi...",
    "cth. Konflik dengan supervisor",
    "cth. hr, produksi"
   ]
  },
  "key": "20/4"
 },
 {
  "app": "tca",
  "route": "/remarks-inbox",
  "title": "INTERNAL › Kotak Masuk Remark",
  "sections": {
   "Tombol / aksi": [
    "Tutup"
   ],
   "Field form & filter": [
    "Cari judul / isi / tag..."
   ]
  },
  "key": "20/4"
 },
 {
  "app": "tca",
  "route": "/waste-log",
  "title": "INTERNAL › Waste Log",
  "sections": {
   "Tombol / aksi": [
    "Buat Catatan",
    "Reset",
    "Hapus",
    "Batal",
    "Simpan"
   ],
   "Field form & filter": [
    "Cari judul atau isi catatan...",
    "cth. Kertas A3 rusak batch 240915"
   ]
  },
  "key": "7/6"
 }
];
