const BRANDS = ['PCI', 'Tinggal Cetak Aja'],
  BRANCHES = ['Bungur', 'Toko demo'];
const productRows = [
  ['Print DTF Meteran', 'DTF-MTR', 'Cetak / DTF', 'Custom', 'meter', 'Internal'],
  ['Kaos Custom DTF', 'KCS-DTF', 'Apparel / Kaos', 'Custom', 'pcs', 'Kombinasi'],
  ['Spunbond HLS Polos', 'SPB-HLS', 'Tas / Spunbond', 'Stok', 'pcs', 'Vendor'],
  ['Kalender Meja Custom', 'KAL-MJ', 'Cetak / Kalender', 'Custom', 'pcs', 'Kombinasi'],
  ['Jersey Sublimasi', 'JRS-SUB', 'Apparel / Jersey', 'Custom', 'pcs', 'Internal'],
  ['Jasa Desain', 'JS-DSN', 'Layanan / Desain', 'Jasa', 'pekerjaan', 'Internal'],
];
const productExtra = [
  ['Bahan', 'Cotton Combed 24s'],
  ['Teknik', 'DTF'],
  ['Warna', 'Hitam, Putih, Navy'],
  ['Ukuran', 'S, M, L, XL'],
  ['Sisi cetak', 'Depan'],
  ['Area cetak', 'A4'],
  ['Satuan beli', 'lusin'],
  ['Faktor konversi', '12'],
  ['Minimum order', '1'],
  ['Komponen vendor', 'Kaos polos'],
  ['Proses internal', 'Cetak DTF dan press'],
  ['Waktu standar (hari)', '3'],
  ['Wajib desain', 'Ya'],
  ['Wajib approval desain', 'Ya'],
  ['Harga per varian', 'Ya'],
  ['Panduan ukuran', 'Panduan kaos dewasa'],
  ['Foto produk', ''],
  ['Brand tersedia', 'PCI, Tinggal Cetak Aja'],
  ['Cabang tersedia', 'Semua cabang'],
];
const defaultRates = {
  tiers: [
    { min: 1, price: 25000 },
    { min: 50, price: 23000 },
    { min: 100, price: 21000 },
  ],
  hpp: 20000,
  margin: 15,
  limit: 5,
  fees: 0,
  segment: 'Umum',
  approved: false,
  revision: 1,
};
function initialRecord(m, s, id = 'contoh') {
  const fields = Object.fromEntries(s.fields.map((f) => [f.label, f.value]));
  return {
    id,
    brand: 'PCI',
    branch: 'Bungur',
    status: s.flow[0],
    fields,
    history: [{ time: '2026-12-09T02:00:00Z', event: 'Data ilustrasi disiapkan', actor: m.owner }],
  };
}
function seed() {
  const all = {};
  for (const m of modules) for (const s of m.menus) all[`${m.id}/${s.id}`] = [initialRecord(m, s)];
  const m = modules[1],
    s = m.menus[0];
  all['2/1'] = productRows.map((row, i) => {
    const r = initialRecord(m, s, row[1]);
    row.forEach((v, j) => (r.fields[s.fields[j].label] = v));
    r.fields.Deskripsi =
      i === 1 ? s.fields[6].value : row[0] + ' untuk kebutuhan pesanan pelanggan.';
    r.fields['Stok produk akhir'] = row[3] === 'Stok' ? 'Ya' : 'Tidak';
    r.branch = i === 2 ? 'Toko demo' : 'Bungur';
    r.brand = [2, 4].includes(i) ? BRANDS[1] : 'PCI';
    r.extra = Object.fromEntries(productExtra);
    if (i !== 1)
      Object.assign(r.extra, {
        Bahan: i === 0 ? 'Film PET' : 'Sesuai spesifikasi',
        Teknik: i === 4 ? 'Sublimasi' : i === 0 ? 'DTF' : 'Standar',
        Warna: 'Standar',
        Ukuran: 'Standar',
        'Satuan beli': row[4],
        'Faktor konversi': '1',
        'Komponen vendor': row[5] === 'Vendor' ? row[0] : '—',
        'Proses internal': row[5] === 'Vendor' ? 'QC penerimaan' : row[0],
      });
    r.variants = i === 1 ? [{ sku: 'KCS-HTM-M-A4', color: 'Hitam', size: 'M', area: 'A4' }] : [];
    return r;
  });
  const records = [
    [
      'SO-0128',
      'PT Maju Contoh',
      'B2B langsung',
      'DTF-MTR',
      50,
      25000,
      '2026-12-15',
      'PCI',
      'Bungur',
      'Diproses',
    ],
    [
      'SO-0127',
      'Komunitas Lari',
      'Website',
      'JRS-SUB',
      24,
      85000,
      '2026-12-16',
      BRANDS[1],
      'Bungur',
      'Dikonfirmasi',
    ],
    [
      'SO-0126',
      'Toko Nusa',
      'POS',
      'SPB-HLS',
      100,
      15000,
      '2026-12-14',
      'PCI',
      'Toko demo',
      'Dikonfirmasi',
    ],
    [
      'SO-0125',
      'Pelanggan ritel',
      'Marketplace',
      'KCS-DTF',
      2,
      95000,
      '2026-12-15',
      BRANDS[1],
      'Toko demo',
      'Diproses',
    ],
  ];
  all['4/1'] = records.map((row, i) => {
    const m = modules[3],
      s = m.menus[0],
      r = initialRecord(m, s, 'order-' + i);
    s.fields.forEach((f, j) => (r.fields[f.label] = String(row[j])));
    [r.brand, r.branch, r.status] = row.slice(7);
    return r;
  });
  all['6/3'] = ['INV-0128', 'INV-0127', 'INV-0126'].map((invoice, i) => {
    const r = initialRecord(modules[5], modules[5].menus[2], 'queue-' + i);
    Object.assign(r.fields, {
      Invoice: invoice,
      'Urutan FIFO': String(i + 1),
      'Urutan usulan': String([2, 1, 3][i]),
      'Estimasi menit': String([45, 25, 30][i]),
    });
    return r;
  });
  all['2/5'][0].rates = structuredClone(defaultRates);
  return all;
}
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const rp = (v) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(v || 0);
const num = (v) => new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(v || 0);
const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' }).format(new Date());
const fmtDate = (v) =>
  v
    ? new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
      }).format(new Date(v))
    : '—';
const storageKey = 'pci-erp-prototype-v1';
let db = seed(),
  version = 0,
  server = false,
  saving = false;
function scoped(r) {
  const brands = r.extra?.['Brand tersedia']?.split(',').map((v) => v.trim()),
    branches = r.extra?.['Cabang tersedia']?.split(',').map((v) => v.trim());
  return (
    (!scope.brand || (brands ? brands.includes(scope.brand) : scope.brand === r.brand)) &&
    (!scope.branch ||
      (branches
        ? branches.includes('Semua cabang') || branches.includes(scope.branch)
        : scope.branch === r.branch))
  );
}
const options = (values, selected = '') =>
  values
    .map((v) => `<option value="${esc(v)}"${v === selected ? ' selected' : ''}>${esc(v)}</option>`)
    .join('');
function recordLabel(s, r) {
  return r.fields[s.fields[0].label] || 'Tanpa nama';
}
function changeLog(r, event) {
  r.history = [
    ...(r.history || []),
    { time: new Date().toISOString(), event, actor: 'Caesar · Demo' },
  ];
}
async function persist(next) {
  if (saving) throw Error('Penyimpanan sedang berlangsung.');
  saving = true;
  try {
    if (server) {
      const res = await fetch('/api/workspace', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version, records: next }),
      });
      if (!res.ok) throw Error((await res.json()).error || 'Penyimpanan gagal.');
      version = (await res.json()).version;
    } else {
      const last = JSON.parse(localStorage.getItem(storageKey) || '{"version":0}');
      if (last.version !== version) throw Error('Data berubah di tab lain. Muat ulang halaman.');
      localStorage.setItem(storageKey, JSON.stringify({ version: version + 1, records: next }));
      version++;
    }
    db = next;
  } finally {
    saving = false;
  }
}
async function hydrate() {
  let snapshot;
  if (location.protocol === 'file:') {
    snapshot = JSON.parse(localStorage.getItem(storageKey) || 'null');
  } else {
    const res = await fetch('/api/workspace');
    if (!res.ok || !res.headers.get('content-type')?.includes('application/json'))
      throw Error('API Rust belum tersedia. Buka web/index.html untuk pratinjau offline.');
    snapshot = await res.json();
    server = true;
  }
  if (snapshot) {
    version = snapshot.version;
    Object.assign(db, snapshot.records);
  }
}
