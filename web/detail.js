let edit = null,
  editPath = '',
  priceInputs = { qty: 10, discount: 0 };
const calcKeys = {
  '2/9': [
    'Kebutuhan media',
    (f) => {
      const across = Math.floor(+f['Lebar media cm'] / +f['Lebar desain cm']);
      if (!across || !(+f['Tinggi desain cm'] > 0)) return 'Periksa ukuran desain dan media';
      const meters = domain.roll_length(
        +f['Lebar media cm'],
        +f['Lebar desain cm'],
        +f['Tinggi desain cm'],
        0,
        +f['Jumlah desain'],
      );
      return `${num(meters)} meter · ${rp(meters * +f['Tarif per meter'])}`;
    },
  ],
  '2/10': [
    'Total sebelum pajak',
    (f) => rp(+f.Jumlah * +f['Harga satuan'] * (1 - +f.Diskon / 100) + +f.Tambahan),
  ],
  '4/1': ['Nilai pesanan', (f) => rp(+f.Jumlah * +f['Harga satuan'])],
  '8/4': [
    'Kebutuhan bersih',
    (f) =>
      num(
        domain.net_requirement(
          +f['Kebutuhan bruto'],
          +f['Stok pengaman'],
          +f['Stok bebas'],
          +f['PO terbuka'],
        ),
      ),
  ],
  '11/3': ['Stok bebas', (f) => num(+f.Fisik - +f.Direservasi - +f.Karantina)],
  '14/2': [
    'HPP per unit',
    (f) =>
      rp(
        ['Bahan', 'Tenaga kerja', 'Mesin', 'Overhead', 'Vendor'].reduce(
          (v, k) => v + Number(f[k]),
          0,
        ),
      ),
  ],
  '14/3': [
    'HPP per unit baik',
    (f) =>
      +f['Output baik']
        ? rp(
            ['Bahan riil', 'Tenaga kerja', 'Mesin dan overhead', 'Maklon'].reduce(
              (v, k) => v + Number(f[k]),
              0,
            ) / +f['Output baik'],
          )
        : 'Isi output baik',
  ],
  '14/5': [
    'Kontribusi pesanan',
    (f) => rp(+f['Penjualan bersih'] - +f.HPP - +f['Biaya kanal'] - +f['Subsidi kirim']),
  ],
  '16/5': ['Sisa piutang', (f) => rp(+f.Tagihan - +f.Dibayar)],
  '16/6': ['Sisa utang', (f) => rp(+f['Nilai tagih'] - +f['Sudah bayar'])],
  '17/7': ['Gaji bersih', (f) => rp(+f.Bruto - +f.Potongan)],
  '18/5': [
    'Penyusutan bulanan',
    (f) =>
      +f['Umur bulan']
        ? rp((+f['Biaya perolehan'] - +f['Nilai residu']) / +f['Umur bulan'])
        : 'Isi umur manfaat',
  ],
};
function detailTab() {
  return tab === 'Informasi' && ctx.key === '2/5' ? 'Simulasi' : tab;
}
function currentEdit() {
  const { s, m, key, id } = ctx,
    path = key + '/' + id;
  if (editPath !== path) {
    editPath = path;
    tab = 'Informasi';
    priceInputs = { qty: 10, discount: 0 };
    let r = db[key]?.find((x) => x.id === id);
    if (id === 'baru') {
      r = initialRecord(m, s, crypto.randomUUID());
      r.brand = scope.brand || BRANDS[0];
      r.branch = scope.branch || BRANCHES[0];
      r.history = [];
      r.fields = Object.fromEntries(
        s.fields.map((f) => [
          f.label,
          f.options?.[0] ?? (f.type === 'date' && f.required ? today() : ''),
        ]),
      );
      if (key === '2/1') {
        r.extra = Object.fromEntries(productExtra);
        r.variants = [];
      }
    }
    if (id === 'baru' && pendingDraft?.dest === key) {
      const d = pendingDraft;
      Object.assign(r.fields, d.fields);
      r.brand = d.brand;
      r.branch = d.branch;
      for (const k of ['origin', 'extra', 'variants', 'rates', 'priceSnapshot'])
        if (d[k]) r[k] = structuredClone(d[k]);
      pendingDraft = null;
    }
    edit = r ? structuredClone(r) : null;
  }
  return edit;
}
function control(f, value, area = 'field') {
  const attr = `data-${area}="${esc(f.label)}" ${f.required ? 'required' : ''}`;
  return `<label class="field"><span>${esc(f.label)}${f.unit ? ` (${f.unit})` : ''}${f.required ? ' <i>*</i>' : ''}</span>${f.options ? `<select ${attr}>${options(f.options, value)}</select>` : `<input ${attr} type="${f.type}" value="${esc(value)}" ${f.type === 'number' ? `min="0" step="any" ${f.max != null ? 'max="' + f.max + '"' : ''}` : ''}>`}</label>`;
}
function fieldset(title, contents) {
  return `<section class="panel form-section"><h2>${esc(title)}</h2><div class="field-grid">${contents}</div></section>`;
}
function recordScope(r) {
  return [
    control({ label: 'Brand', options: BRANDS, required: true }, r.brand, 'scopefield'),
    control({ label: 'Cabang', options: BRANCHES, required: true }, r.branch, 'scopefield'),
  ].join('');
}
function extras(r, labels) {
  return labels
    .map((label) =>
      control(
        {
          label,
          type: /Faktor|Minimum|Waktu standar/.test(label) ? 'number' : 'text',
          required: !['Foto produk', 'Panduan ukuran'].includes(label),
          options: /^Wajib|Harga per varian/.test(label) ? ['Ya', 'Tidak'] : null,
        },
        r.extra?.[label],
        'extra',
      ),
    )
    .join('');
}
function historyPane(r) {
  return `<section class="panel"><h2>Riwayat perubahan</h2>${
    r.history.length
      ? `<ol class="timeline">${r.history
          .slice()
          .reverse()
          .map(
            (v) =>
              `<li><b>${esc(v.event)}</b><small>${esc(v.actor)} · ${esc(new Date(v.time).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }))} WIB</small></li>`,
          )
          .join('')}</ol>`
      : '<p>Riwayat dimulai saat data pertama kali disimpan.</p>'
  }</section>`;
}
function variantTable(r) {
  return `<div class="table-wrap"><table><thead><tr><th>SKU varian</th><th>Warna</th><th>Ukuran</th><th>Area cetak</th></tr></thead><tbody>${(r.variants || []).map((v) => `<tr><td>${esc(v.sku)}</td><td>${esc(v.color)}</td><td>${esc(v.size)}</td><td>${esc(v.area)}</td></tr>`).join('')}</tbody></table></div>`;
}
function productPane(r, t) {
  const { s } = ctx;
  if (t === 'Varian')
    return (
      fieldset(
        'Atribut & spesifikasi',
        extras(r, ['Bahan', 'Teknik', 'Warna', 'Ukuran', 'Sisi cetak', 'Area cetak']),
      ) +
      `<section class="panel"><div class="section-head"><div><h2>Kombinasi SKU</h2><p>Pisahkan pilihan warna, ukuran, dan area dengan koma.</p></div>${btn('variants', 'Buat kombinasi', 'btn accent')}</div>${variantTable(r)}</section>`
    );
  if (t === 'Harga')
    return `<section class="panel"><h2>Harga produk</h2><p>Daftar tarif yang menunjuk nama atau SKU produk ini.</p>${
      db['2/5']
        .filter(
          (v) =>
            scoped(v) && [r.fields['Nama produk'], r.fields['SKU induk']].includes(v.fields.Produk),
        )
        .map(
          (v) =>
            `<p>${link('2/5/' + v.id, esc(v.fields.Produk) + ' · ' + rp(v.fields['Tarif dasar']), 'textlink')}</p>`,
        )
        .join('') || '<p>Belum ada tarif untuk produk ini.</p>'
    }${btn('productRate', 'Buat daftar harga produk', 'btn accent')}</section>`;
  if (t === 'Pemenuhan')
    return (
      fieldset(
        'Rute kerja',
        control(s.fields[5], r.fields.Pemenuhan) +
          extras(r, ['Komponen vendor', 'Proses internal', 'Waktu standar (hari)']),
      ) +
      fieldset(
        'Aturan pesanan',
        extras(r, ['Wajib desain', 'Wajib approval desain', 'Harga per varian']),
      ) +
      `<div class="connected">${icon('link')}${link('7/1', 'Buka BOM & Rute Produksi →')}</div>`
    );
  return `<div class="detail-columns"><div>${fieldset(
    'Informasi dasar',
    s.fields
      .filter((_, i) => [0, 1, 2, 3, 6, 7].includes(i))
      .map((f) => control(f, r.fields[f.label]))
      .join(''),
  )}${fieldset('Ketersediaan produk', recordScope(r) + extras(r, ['Brand tersedia', 'Cabang tersedia']))}</div><div>${fieldset('Satuan & konversi', control(s.fields[4], r.fields.Satuan) + extras(r, ['Satuan beli', 'Faktor konversi', 'Minimum order']))}${fieldset('Dokumen & katalog', extras(r, ['Foto produk', 'Panduan ukuran']))}<div class="note">${icon('layers')}<span>SKU induk mengidentifikasi produk. Setiap kombinasi yang dijual mempunyai SKU varian tersendiri.</span></div></div></div>`;
}
function detailView() {
  const { s, key, id } = ctx,
    r = currentEdit();
  if (!r || (!scoped(r) && id !== 'baru'))
    return `<div class="panel"><h1>Data di luar cakupan</h1><p>Pilih cakupan yang sesuai atau kembali ke daftar.</p>${link(key, 'Kembali ke daftar', 'btn')}</div><!--scope-->`;
  let t = detailTab(),
    list =
      key === '2/1'
        ? ['Informasi', 'Varian', 'Harga', 'Pemenuhan', 'Riwayat', 'Spesifikasi']
        : key === '2/5'
          ? ['Simulasi', 'Cakupan', 'Riwayat', 'Spesifikasi']
          : ['Informasi', 'Alur kerja', 'Riwayat', 'Spesifikasi'];
  if (worksheets[key]) list.splice(1, 0, worksheets[key][0]);
  let content =
    t === worksheets[key]?.[0] ? lineEditor(key, r) :
    t === 'Riwayat'
      ? historyPane(r)
      : t === 'Spesifikasi'
        ? specPane()
        : t === 'Alur kerja'
          ? flowPane(r)
          : key === '2/1'
            ? productPane(r, t)
            : key === '2/5' && t === 'Simulasi'
              ? pricingPane(r)
              : fieldset(
                  s.name,
                  s.fields.map((f) => control(f, r.fields[f.label])).join('') + recordScope(r),
                ) +
                `<div class="note">${icon('shield')}<span>${esc(s.rule)}</span></div>` +
                (calcKeys[key]
                  ? `<div class="metric"><span>${calcKeys[key][0]}</span><strong id="derived">${esc(calcKeys[key][1](r.fields))}</strong></div>`
                  : '');
  return `${link(key, '← Kembali ke ' + esc(s.name), 'textlink')}<div class="page-head"><div><div class="eyebrow">${esc(s.group)}</div><h1>${id === 'baru' ? 'Tambah ' + (key === '2/1' ? 'produk' : esc(s.name)) : esc(recordLabel(s, r))}</h1><p>${esc(s.purpose)}</p></div><div class="actions">${pill(r.status)}${id !== 'baru' ? btn('duplicate', 'Duplikat') : ''}</div></div><div role="tablist" class="detail-tabs">${list.map((v) => btn('tab', v === 'Informasi' && key === '2/1' ? 'Informasi produk' : esc(v), t === v ? 'active' : '', `role="tab" aria-selected="${t === v}" data-tab="${esc(v)}"`)).join('')}</div><form id="editor">${r.origin ? `<div class="note">${icon('link')}${link(r.origin.key + '/' + r.origin.id, 'Dokumen asal · ' + esc(r.origin.label))}</div>` : ''}${content}${t === 'Alur kerja' || t === 'Pemenuhan' ? flowTools(r) : appSpecific(key, t, r)}<div class="savebar"><span id="saveState">${id === 'baru' ? 'Data baru' : 'Data ilustrasi · ' + esc(r.brand) + ' / ' + esc(r.branch)}</span>${btn('cancel', 'Batal')}<button class="btn primary" type="submit">Simpan perubahan</button></div></form>`;
}
function flowPane(r) {
  const { s } = ctx;
  return `<section class="panel"><h2>Alur ${esc(s.name)}</h2><div class="steps">${s.flow.map((v) => `<span class="${v === r.status ? 'current' : ''}">${esc(v)}</span>`).join('<b>→</b>')}</div><p>${esc(s.rule)}</p><p>Penanggung jawab · ${esc(ctx.m.owner)}</p>${s.flow.includes(r.status) && s.flow.indexOf(r.status) < s.flow.length - 1 ? btn('advance', 'Lanjut ke ' + esc(s.flow[s.flow.indexOf(r.status) + 1]), 'btn accent') : ''}${decisionActions(r)}</section>`;
}
function specPane() {
  const { s, m, key } = ctx,
    refs = references.filter((p) => p.key === key);
  return `<section class="panel spec"><div class="eyebrow">Rancangan ERP</div><h2>${esc(s.name)}</h2><p>${esc(s.purpose)}</p><h3>Penanggung jawab & alur</h3><p>${esc(m.owner)} · ${esc(s.flow.join(' → '))}</p>${
    alternatives[key]
      ? `<h3>Keputusan alternatif</h3><p>${Object.entries(alternatives[key])
          .map(([a, b]) => esc(a + ' → ' + b.join(' / ')))
          .join(' · ')}. Alasan disimpan pada riwayat.</p>`
      : ''
  }<h3>Aturan bisnis</h3><p>${esc(s.rule)}</p><h3>Kamus field</h3><div class="table-wrap"><table><thead><tr><th>Field</th><th>Fungsi</th><th>Format</th><th>Pengisian</th><th>Contoh / pilihan</th></tr></thead><tbody>${s.fields.map((f) => `<tr><td>${esc(f.label)}</td><td>${esc(fieldMeaning(f, s))}</td><td>${esc(f.unit || { text: 'Teks', number: 'Angka ≥ 0', date: 'Tanggal', select: 'Pilihan' }[f.type])}</td><td>${f.required ? 'Wajib' : 'Opsional'}</td><td>${esc(f.options?.join(' / ') || f.value || '—')}</td></tr>`).join('')}</tbody></table></div>${
    refs.length
      ? `<h3>Acuan backoffice PCI</h3>${refs
          .map(
            (p) =>
              `<details><summary>${esc(p.app.toUpperCase() + ' · ' + p.title)}</summary><p><code>${esc(p.route)}</code></p>${
                Object.entries(p.sections)
                  .map(([k, vals]) => `<p><b>${esc(k)}</b><br>${esc(vals.join(' · '))}</p>`)
                  .join('') || '<p>Indeks hanya mencatat halaman ini.</p>'
              }</details>`,
          )
          .join('')}`
      : '<p class="muted">Rincian menu ini merupakan usulan alur ERP untuk validasi pemilik proses.</p>'
  }</section>`;
}
