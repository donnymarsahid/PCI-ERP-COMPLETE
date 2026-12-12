/* Identitas modul dan alur kerja prototipe PCI. */
const categories = [
  'Komersial & Pelanggan',
  'Produksi & Kualitas',
  'Pengadaan & Logistik',
  'Keuangan & Profitabilitas',
  'Manajemen & Sumber Daya',
];
const modules = [
  [
    'Struktur & Master Data',
    4,
    'network',
    'Organisasi, akses, dan data induk',
    'Administrator',
    [2, 11, 17, 20],
  ],
  [
    'Katalog & Harga',
    0,
    'tag',
    'Produk, varian, dan aturan harga',
    'Pengelola katalog',
    [4, 11, 7, 9, 14],
  ],
  ['CRM & Pelanggan', 0, 'users', 'Prospek, follow-up, dan retensi', 'Sales', [2, 4, 6, 13, 16]],
  [
    'Penjualan & Omnichannel',
    0,
    'cart',
    'Order, POS, dan marketplace',
    'Admin penjualan',
    [3, 2, 6, 13, 16],
  ],
  ['Desain & Pracetak', 1, 'pen', 'Brief, artwork, dan proof desain', 'Desainer', [4, 6, 7, 12]],
  [
    'SPK & Alur Pesanan',
    1,
    'clipboard',
    'Instruksi kerja dan antrean SPK',
    'Koordinator SPK',
    [4, 5, 7, 8, 13],
  ],
  [
    'Produksi & Finishing',
    1,
    'settings',
    'Cetak, press, jahit, dan finishing',
    'Kepala produksi',
    [6, 8, 9, 11, 12, 14],
  ],
  [
    'Perencanaan & Kapasitas',
    1,
    'calendar',
    'Jadwal mesin dan kebutuhan bahan',
    'Planner',
    [6, 7, 10, 11, 18],
  ],
  [
    'Vendor & Subkontrak',
    2,
    'handshake',
    'Mitra, maklon, dan evaluasi',
    'Koordinator vendor',
    [2, 7, 10, 12, 14],
  ],
  [
    'Pembelian & Pengadaan',
    2,
    'basket',
    'Permintaan, PO, dan penerimaan',
    'Purchasing',
    [8, 9, 11, 16],
  ],
  [
    'Persediaan & Gudang',
    2,
    'box',
    'Stok, mutasi, dan opname',
    'Kepala gudang',
    [2, 7, 10, 13, 14],
  ],
  [
    'Mutu & Cetak Ulang',
    1,
    'shield',
    'Inspeksi, reject, dan rework',
    'Petugas QC',
    [3, 6, 7, 13, 14],
  ],
  [
    'Pengiriman & Logistik',
    2,
    'truck',
    'Packing, resi, dan bukti terima',
    'Admin logistik',
    [4, 6, 11, 12, 16],
  ],
  [
    'HPP & Profitabilitas',
    3,
    'chart',
    'Biaya SPK, laba, dan margin',
    'Analis biaya',
    [2, 7, 9, 11, 15],
  ],
  [
    'Akuntansi & Pajak',
    3,
    'book',
    'Jurnal, laporan, dan perpajakan',
    'Akuntan',
    [4, 10, 14, 16, 17],
  ],
  ['Kas, Utang & Piutang', 3, 'wallet', 'Pembayaran, tagihan, dan bank', 'Finance', [3, 4, 10, 15]],
  [
    'SDM & Penggajian',
    4,
    'badge',
    'Presensi, payroll, dan insentif',
    'HR & payroll',
    [1, 7, 15, 16],
  ],
  ['Aset & Perawatan', 4, 'tool', 'Mesin, servis, dan penyusutan', 'Teknisi', [7, 8, 10, 15]],
  [
    'Marketing & Multi-Brand',
    0,
    'megaphone',
    'Kampanye, kanal, dan atribusi',
    'Marketing',
    [1, 2, 3, 4, 14],
  ],
  [
    'Dashboard & Pengendalian',
    4,
    'dashboard',
    'Kinerja, persetujuan, dan audit',
    'Owner',
    [4, 6, 12, 14, 15, 16],
  ],
].map(([name, category, icon, desc, owner, links], i) => ({
  id: i + 1,
  name,
  category,
  icon,
  desc,
  owner,
  links,
  menus: [],
}));
/* Grup > menu > definisi field. # angka, % persen, @ tanggal, Rp rupiah,
   ? opsional. Pilihan dipisahkan dengan ~. Contoh pertama adalah nilai ilustrasi. */
function define(id, source) {
  let group = '';
  for (const line of source
    .trim()
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)) {
    if (line.startsWith('>')) {
      group = line.slice(1);
      continue;
    }
    const [name, purpose, definition, rule, flow] = line.split('|');
    const fields = definition.split(';').map((s) => {
      const [raw, value] = s.split('='),
        label = raw.replace(/^[#%@?₨]+/, '');
      const options = value.includes('~') ? value.split('~') : null;
      const type = options
        ? 'select'
        : raw.includes('@')
          ? 'date'
          : /[#%₨]/.test(raw)
            ? 'number'
            : 'text';
      return {
        label,
        value: options ? options[0] : value,
        options,
        type,
        required: !raw.includes('?'),
        unit: raw.includes('₨') ? 'Rp' : raw.includes('%') ? '%' : '',
        min: type === 'number' ? 0 : null,
        max: raw.includes('%') ? 100 : null,
      };
    });
    modules[id - 1].menus.push({
      id: modules[id - 1].menus.length + 1,
      group,
      name,
      purpose,
      fields,
      rule,
      flow: flow.split('>'),
    });
  }
}
