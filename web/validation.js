function validation(r, key, all = db) {
  const lineIssue = checkLines(r, key);
  if (lineIssue) return lineIssue;
  const [mi, si] = key.split('/').map(Number),
    s = modules[mi - 1].menus[si - 1],
    f = r.fields;
  for (const field of s.fields) {
    const value = String(f[field.label] ?? '').trim();
    if (field.required && !value) return 'Lengkapi ' + field.label + ' pada ' + s.name + '.';
    if (!value) continue;
    if (field.options && !field.options.includes(value))
      return 'Pilihan ' + field.label + ' tidak sesuai.';
    if (
      field.type === 'number' &&
      (!Number.isFinite(Number(value)) ||
        Number(value) < 0 ||
        (field.max !== null && Number(value) > field.max))
    )
      return 'Periksa nilai ' + field.label + '.';
    if (
      field.type === 'date' &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)))
    )
      return 'Periksa tanggal ' + field.label + '.';
  }
  for (const [start, end] of [
    ['Mulai', 'Berakhir'],
    ['Berlaku mulai', 'Berlaku sampai'],
  ])
    if (f[start] && f[end] && f[start] > f[end])
      return 'Tanggal akhir harus sama atau sesudah tanggal mulai.';
  const amounts = {
    '10/4': ['Ditolak', 'Jumlah diterima'],
    '11/6': ['Diterima', 'Dikirim'],
    '9/6': ['Selesai', 'Target'],
    '16/2': ['Dialokasikan', 'Diterima'],
    '16/5': ['Dibayar', 'Tagihan'],
    '16/6': ['Sudah bayar', 'Nilai tagih'],
    '18/5': ['Nilai residu', 'Biaya perolehan'],
    '7/6': ['Waste meter', 'Pemakaian meter'],
    '12/2': ['Jumlah reject', 'Jumlah diperiksa'],
    '6/7': ['Alokasi batch', 'Target induk'],
  };
  const pair = amounts[key];
  if (pair && Number(f[pair[0]]) > Number(f[pair[1]]))
    return pair[0] + ' melampaui ' + pair[1] + '.';
  if (key === '2/1') {
    if (
      (all[key] || []).some(
        (v) =>
          v.id !== r.id && v.fields['SKU induk'].toLowerCase() === f['SKU induk'].toLowerCase(),
      )
    )
      return 'SKU induk sudah digunakan.';
    if (r.extra && (+r.extra['Faktor konversi'] <= 0 || +r.extra['Minimum order'] <= 0))
      return 'Konversi dan minimum order harus positif.';
  }
  if (key === '2/3' && +f['Isi per satuan beli'] <= 0) return 'Faktor konversi harus positif.';
  if (key === '2/6') {
    const a = +f['Jumlah mulai'],
      b = +f['Jumlah sampai'];
    if (b < a) return 'Batas atas di bawah batas awal.';
    if (
      all[key].some(
        (v) =>
          v.id !== r.id &&
          v.brand === r.brand &&
          v.branch === r.branch &&
          v.fields.SKU === f.SKU &&
          a <= +v.fields['Jumlah sampai'] &&
          b >= +v.fields['Jumlah mulai'],
      )
    )
      return 'Rentang bertumpuk untuk SKU dan cakupan ini.';
  }
  if (key === '12/3' && +f.Lolos + +f.Reject !== +f.Diperiksa)
    return 'Jumlah lolos ditambah reject harus sama dengan jumlah diperiksa.';
  if (key === '15/2' && +f.Debit !== +f.Kredit) return 'Total debit dan kredit harus seimbang.';
  if (key === '11/3' && +f.Direservasi + +f.Karantina > +f.Fisik)
    return 'Reservasi dan karantina melampaui stok fisik.';
  if (key === '11/8' && +f['Terpakai meter'] + +f['Rusak meter'] > +f['Panjang awal meter'])
    return 'Pemakaian dan kerusakan melampaui panjang roll.';
  if (key === '10/8' && +f.Diterima + +f.Dibatalkan > +f.Dipesan)
    return 'Penerimaan dan pembatalan melampaui kuantitas PO.';
  if (key === '2/5') {
    let p = r.rates;
    if (
      !p ||
      !p.tiers.length ||
      p.tiers[0].min !== 1 ||
      p.tiers.some(
        (v, i) =>
          !Number.isInteger(v.min) ||
          v.price < 0 ||
          !Number.isFinite(v.price) ||
          (i && v.min <= p.tiers[i - 1].min),
      )
    )
      return 'Tingkat pertama mulai 1. Setiap batas berikutnya harus meningkat dengan tarif valid.';
  }
  if (r.origin) {
    const source = all[r.origin.key]?.find((v) => v.id === r.origin.id);
    if (!source) return 'Dokumen asal tidak tersedia.';
    if (
      all[key].some(
        (v) => v.id !== r.id && v.origin?.id === r.origin.id && v.origin?.key === r.origin.key,
      )
    )
      return 'Dokumen tujuan sudah dibuat untuk sumber ini.';
    const caps = {
      '12/3>12/6': ['Jumlah dilepas', 'Lolos'],
      '12/3>12/5': ['Jumlah pengganti', 'Reject'],
      '12/6>13/1': ['Jumlah item', 'Jumlah dilepas'],
      '4/3>4/1': ['Jumlah', 'Jumlah disetujui'],
      '4/1>6/1': ['Jumlah', 'Jumlah'],
      '11/3>11/5': ['Jumlah keluar', 'Direservasi'],
    };
    const cap = caps[r.origin.key + '>' + key];
    if (cap && +f[cap[0]] > +source.fields[cap[1]])
      return 'Jumlah tujuan melampaui jumlah yang disetujui pada dokumen asal.';
  }
  return '';
}
function csvText(rows) {
  return (
    '\uFEFF' +
    rows
      .map((row) =>
        row
          .map((v) => {
            let t = String(v ?? '');
            if (/^[=+@\-\t\r]/.test(t)) t = "'" + t;
            return '"' + t.replace(/"/g, '""') + '"';
          })
          .join(','),
      )
      .join('\r\n')
  );
}
function parseCSV(input) {
  const rows = [];
  let row = [],
    cell = '',
    quoted = false;
  input = input.replace(/^\uFEFF/, '');
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (c === '"') {
      if (quoted && input[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = !quoted;
    } else if (c === ',' && !quoted) {
      row.push(cell);
      cell = '';
    } else if ((c === '\n' || c === '\r') && !quoted) {
      if (c === '\r' && input[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += c;
  }
  if (quoted) throw Error('Tanda kutip CSV belum tertutup.');
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim()));
}
function downloadText(filename, body, type) {
  const a = document.createElement('a'),
    u = URL.createObjectURL(new Blob([body], { type }));
  a.href = u;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
let importBatch = null;
function importDlg() {
  importBatch = null;
  showDialog(
    dialogHeading('Impor produk & jasa') +
      `<p>Gunakan templat CSV UTF-8. Setiap SKU baru akan diperiksa sebelum disimpan.</p><div class="handoffs">${btn('template', 'Unduh templat CSV')}<input type="file" id="csvFile" accept=".csv,text/csv" aria-label="Pilih CSV produk"></div><div id="importPreview"></div>`,
  );
}
async function previewImport(file) {
  if (!file) return;
  if (file.size > 1024 * 1024) throw Error('Batas file CSV 1 MiB.');
  const [header, ...rows] = parseCSV(await file.text()),
    s = modules[1].menus[0],
    cols = [...s.fields.map((f) => f.label), 'Brand', 'Cabang', 'Status'];
  if (!header || cols.some((v) => !header.includes(v)))
    throw Error('Kolom CSV tidak sesuai templat.');
  const next = structuredClone(db),
    items = [],
    issues = [];
  rows.forEach((cells, i) => {
    let values = Object.fromEntries(header.map((h, j) => [h, cells[j] || ''])),
      r = initialRecord(modules[1], s, crypto.randomUUID());
    r.fields = Object.fromEntries(s.fields.map((f) => [f.label, values[f.label]]));
    r.brand = values.Brand;
    r.branch = values.Cabang;
    r.status = values.Status;
    r.extra = Object.fromEntries(productExtra);
    r.variants = [];
    const msg =
      validation(r, '2/1', next) ||
      (!BRANDS.includes(r.brand) || !BRANCHES.includes(r.branch) || !s.flow.includes(r.status)
        ? 'Brand, cabang atau status tidak dikenal.'
        : '');
    if (msg) issues.push('Baris ' + (i + 2) + ' · ' + msg);
    else {
      r.history = [];
      changeLog(r, 'Diimpor dari CSV');
      items.push(r);
      next['2/1'].push(r);
    }
  });
  importBatch = issues.length ? null : items;
  $('#importPreview').innerHTML =
    `<h3>Pratinjau ${rows.length} baris</h3><p>${items.length} valid · ${issues.length} konflik</p>${issues
      .slice(0, 15)
      .map((t) => `<p>${esc(t)}</p>`)
      .join('')}${items
      .slice(0, 5)
      .map((r) => `<p>${esc(r.fields['SKU induk'])} · ${esc(r.fields['Nama produk'])}</p>`)
      .join(
        '',
      )}${btn('applyImport', 'Simpan hasil impor', 'btn primary', !importBatch?.length ? 'disabled' : '')}`;
}
