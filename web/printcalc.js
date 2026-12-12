// Kalkulator Cetak: rumus plano digital/ofset, kertas, finishing, margin dan berat
// mengikuti kalkulator cetak e-commerce Pusat Cetak (utils/printCalculator.ts).
const printMaster = {
  digital: [
    { name: 'Digital A3+', size_first: 32, size_second: 48, sheetPrice: 3500 },
    { name: 'Digital B3', size_first: 35, size_second: 50, sheetPrice: 4200 },
  ],
  offset: [
    {
      name: 'Ofset GTO 52',
      size_first: 36,
      size_second: 52,
      minPrinted: 1000,
      minPrintedPrice: 175000,
      pricePerSheet: 120,
      platePrice: 60000,
      inSheet: 50,
    },
    {
      name: 'Ofset SM 74',
      size_first: 52,
      size_second: 74,
      minPrinted: 1000,
      minPrintedPrice: 260000,
      pricePerSheet: 160,
      platePrice: 95000,
      inSheet: 75,
    },
  ],
  papers: [
    {
      name: 'Art Paper 150 gsm',
      gramatur: 150,
      sheets: [
        { name: 'Plano 65 x 100', size_first: 65, size_second: 100, price: 2600 },
        { name: 'Plano 79 x 109', size_first: 79, size_second: 109, price: 3500 },
      ],
    },
    {
      name: 'Art Carton 260 gsm',
      gramatur: 260,
      sheets: [
        { name: 'Plano 65 x 100', size_first: 65, size_second: 100, price: 4400 },
        { name: 'Plano 79 x 109', size_first: 79, size_second: 109, price: 5900 },
      ],
    },
    {
      name: 'HVS 80 gsm',
      gramatur: 80,
      sheets: [
        { name: 'Plano 65 x 100', size_first: 65, size_second: 100, price: 1200 },
        { name: 'Plano 79 x 109', size_first: 79, size_second: 109, price: 1600 },
      ],
    },
  ],
  materials: [
    { name: 'Flexi China 280 gsm', gramatur: 280, pricePerMeter: 22000 },
    { name: 'Flexi Korea 440 gsm', gramatur: 440, pricePerMeter: 45000 },
    { name: 'Albatros', gramatur: 180, pricePerMeter: 65000 },
  ],
  finishings: [
    {
      name: 'Laminasi doff',
      formula: 'laminasi',
      minimumPrice: 25000,
      pricePerSheet: 1500,
      relativePrice: 0.5,
    },
    { name: 'Lipat', formula: 'lipat', minimumPrice: 20000, pricePerCentimeter: 2 },
  ],
};
const PRINT_FINISHING = {
  'Tanpa finishing': [],
  'Laminasi doff': ['Laminasi doff'],
  Lipat: ['Lipat'],
  'Laminasi doff + lipat': ['Laminasi doff', 'Lipat'],
};

// Ukuran cetak + 0,6 cm. Dua orientasi diuji; lembar cetak + 1,4 cm.
function planoLayout(plano, size) {
  const long = size.long + 0.6,
    width = size.width + 0.6;
  const a = Math.floor(plano.size_first / width),
    b = Math.floor(plano.size_second / long),
    c = Math.floor(plano.size_first / long),
    d = Math.floor(plano.size_second / width);
  return {
    first: {
      result: a * b,
      size_first: Number((width * a).toFixed(1)) + 1.4,
      size_second: Number((long * b).toFixed(1)) + 1.4,
    },
    second: {
      result: c * d,
      size_first: Number((long * c).toFixed(1)) + 1.4,
      size_second: Number((width * d).toFixed(1)) + 1.4,
    },
  };
}
function cheapest(rows, key) {
  return rows.reduce((min, row) => (row[key] < min[key] ? row : min));
}
function finishingCost(finishings, sheet, sheets, quantity, foldCm) {
  let total = 0;
  const lines = [];
  for (const f of finishings) {
    let cost = 0;
    if (f.formula === 'laminasi') {
      const price = sheet.size_first * sheet.size_second * f.relativePrice * sheets;
      cost = price < f.minimumPrice ? sheets * f.pricePerSheet : price;
    } else if (f.formula === 'lipat') {
      const price = Math.trunc(foldCm) * f.pricePerCentimeter * quantity;
      cost = price < f.minimumPrice ? f.minimumPrice : price;
    }
    total += cost;
    lines.push({ name: f.name, cost });
  }
  return { total, lines };
}
function printDigital(master, size, quantity, sides, finishings, margin, foldCm) {
  const rows = master.digital.map((m) => {
    const fit = planoLayout(m, size),
      best = Math.max(fit.first.result, fit.second.result),
      pick = best === fit.first.result ? fit.first : fit.second,
      sheets = Math.ceil(quantity / pick.result);
    return {
      machine: m.name,
      fit: pick.result,
      size_first: pick.size_first,
      size_second: pick.size_second,
      sheets,
      print: sheets * m.sheetPrice * sides,
    };
  });
  const best = cheapest(rows, 'print'),
    finishing = finishingCost(finishings, best, best.sheets, quantity, foldCm),
    printed = best.print + best.print * (margin / 100);
  return {
    type: 'Digital',
    ...best,
    cost: best.print,
    finishing,
    total: printed + finishing.total,
  };
}
function printOffset(master, size, quantity, papers, finishings, margin, foldCm) {
  if (!papers.length) return null;
  const rows = master.offset.map((m) => {
    const fit = planoLayout(m, size),
      pick = fit.first.result > fit.second.result ? fit.first : fit.second;
    const options = papers.map((p) => {
      const a = Math.floor(p.size_first / pick.size_second) * Math.floor(p.size_second / pick.size_first),
        b = Math.floor(p.size_first / pick.size_first) * Math.floor(p.size_second / pick.size_second),
        perPaper = Math.max(a, b),
        sheets = m.inSheet + Math.ceil(quantity / pick.result),
        planos = Math.ceil(sheets / perPaper);
      return { paper: p.name, planos, sheets, price: planos * p.price };
    });
    const paper = cheapest(options, 'price');
    return { m, pick, paper };
  });
  const best = rows.reduce((min, row) => (row.paper.price < min.paper.price ? row : min)),
    { m, pick, paper } = best,
    print =
      (paper.sheets > m.minPrinted
        ? m.minPrintedPrice + (paper.sheets - m.minPrinted) * m.pricePerSheet
        : m.minPrintedPrice) + paper.price,
    cost = print + m.platePrice,
    finishing = finishingCost(finishings, pick, paper.sheets, quantity, foldCm);
  return {
    type: 'Ofset',
    machine: m.name,
    fit: pick.result,
    size_first: pick.size_first,
    size_second: pick.size_second,
    sheets: paper.sheets,
    paper: paper.paper,
    planos: paper.planos,
    paperCost: paper.price,
    plate: m.platePrice,
    cost,
    finishing,
    total: cost + cost * (margin / 100) + finishing.total,
  };
}
function printQuote(f, master = printMaster) {
  const formula = f['Jenis formula'],
    quantity = Number(f.Jumlah),
    size = { long: Number(f['Panjang cm']), width: Number(f['Lebar cm']) };
  if (!(quantity > 0)) return { error: 'Isi jumlah cetak.' };
  if (formula === 'Produk jadi') {
    const total = Number(f['Harga satuan produk jadi']) * quantity;
    return { formula, quantity, total, unit: total / quantity, weight: null };
  }
  if (!(size.long > 0 && size.width > 0)) return { error: 'Isi panjang dan lebar cetak.' };
  if (formula === 'Indoor/Outdoor') {
    const material = master.materials.find((m) => m.name === f.Bahan);
    if (!material) return { error: 'Pilih bahan.' };
    const area = (size.long * size.width) / 10000,
      total = area * material.pricePerMeter * quantity;
    return {
      formula,
      quantity,
      material: material.name,
      area,
      total,
      unit: total / quantity,
      weight: area * material.gramatur * quantity,
    };
  }
  const finishings = (PRINT_FINISHING[f.Finishing] || [])
      .map((name) => master.finishings.find((x) => x.name === name))
      .filter(Boolean),
    foldCm = Number(f['Nilai lipat cm']) || 0;
  if (finishings.some((x) => x.formula === 'lipat') && !(foldCm > 0))
    return { error: 'Isi nilai lipat untuk finishing lipat.' };
  const category = master.papers.find((p) => p.name === f['Kategori kertas']),
    margin = Number(f.Margin) || 0,
    sides = f['Sisi cetak'] === '2 sisi' ? 2 : 1,
    digital = printDigital(master, size, quantity, sides, finishings, margin, foldCm),
    offset = printOffset(master, size, quantity, category?.sheets || [], finishings, margin, foldCm),
    total = Math.min(digital.total, offset ? offset.total : Infinity);
  if (!Number.isFinite(total)) return { error: 'Gagal, cek ukuran cetak terhadap mesin.' };
  const chosen = total === digital.total ? digital : offset,
    rounded = Math.round(total);
  return {
    formula,
    quantity,
    digital,
    offset,
    chosen,
    margin,
    total: rounded,
    unit: rounded / quantity,
    weight: category ? ((size.long * size.width * category.gramatur) / 10000) * quantity : null,
  };
}
function printSummary(f) {
  const q = printQuote(f);
  if (q.error) return q.error;
  const unit = rp(q.unit) + '/pcs';
  if (q.chosen) return `${q.chosen.type} · ${q.chosen.machine} · ${num(q.chosen.sheets)} lembar · ${rp(q.total)} (${unit})`;
  return `${rp(q.total)} (${unit})`;
}
function printBreakdown(f) {
  const q = printQuote(f);
  if (q.error) return `<p class="muted">${esc(q.error)}</p>`;
  const row = (k, v) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`,
    weight = q.weight != null ? row('Berat', num(Math.round(q.weight)) + ' gram') : '';
  if (!q.chosen)
    return `<div class="table-wrap"><table><tbody>${q.area != null ? row('Bahan', q.material) + row('Luas per pcs', num(q.area) + ' m²') : ''}${row('Total', rp(q.total))}${row('Harga satuan', rp(q.unit))}${weight}</tbody></table></div>`;
  const col = (x) =>
    x
      ? `<td>${esc(x.machine)}<br><small>${num(x.fit)} per lembar · ${num(x.sheets)} lembar${x.paper ? ' · ' + esc(x.paper) + ' ' + num(x.planos) + ' plano' : ''}</small></td><td>${rp(x.cost)}</td><td>${rp(x.finishing.total)}</td><td>${rp(x.total)}</td>`
      : '<td colspan="4">Pilih kategori kertas untuk ofset</td>';
  return `<div class="table-wrap"><table><thead><tr><th>Mesin</th><th>Pilihan</th><th>Ongkos cetak</th><th>Finishing</th><th>Total + margin</th></tr></thead><tbody><tr${q.chosen.type === 'Digital' ? ' class="selected"' : ''}><td>Digital</td>${col(q.digital)}</tr><tr${q.chosen.type === 'Ofset' ? ' class="selected"' : ''}><td>Ofset</td>${col(q.offset)}</tr></tbody></table></div><div class="table-wrap"><table><tbody>${row('Mesin terpilih', q.chosen.type + ' · ' + q.chosen.machine)}${row('Lembar cetak', num(q.chosen.sheets) + ' lembar ' + num(q.chosen.size_first) + ' x ' + num(q.chosen.size_second) + ' cm')}${q.chosen.finishing.lines.map((l) => row(l.name, rp(l.cost))).join('')}${row('Margin', num(q.margin) + '% (sebelum finishing)')}${row('Total', rp(q.total))}${row('Harga satuan', rp(q.unit))}${weight}</tbody></table></div>`;
}
function printMasterPane() {
  const table = (head, rows) =>
    `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const m = printMaster;
  return `<section class="panel"><h2>Data mesin & bahan</h2><p>Acuan tarif kalkulator. Nilai ilustrasi mengikuti struktur master e-commerce.</p><h3>Mesin digital</h3>${table(
    ['Mesin', 'Ukuran plano cm', 'Harga per lembar'],
    m.digital.map((x) => [x.name, x.size_first + ' x ' + x.size_second, rp(x.sheetPrice)]),
  )}<h3>Mesin ofset</h3>${table(
    ['Mesin', 'Ukuran cm', 'Min cetak', 'Ongkos minimum', 'Per lembar', 'Plat', 'Lembar cadangan'],
    m.offset.map((x) => [
      x.name,
      x.size_first + ' x ' + x.size_second,
      num(x.minPrinted),
      rp(x.minPrintedPrice),
      rp(x.pricePerSheet),
      rp(x.platePrice),
      num(x.inSheet),
    ]),
  )}<h3>Kertas</h3>${table(
    ['Kategori', 'Gramatur', 'Plano', 'Harga per plano'],
    m.papers.flatMap((p) =>
      p.sheets.map((s) => [p.name, p.gramatur + ' gsm', s.name, rp(s.price)]),
    ),
  )}<h3>Bahan indoor/outdoor</h3>${table(
    ['Bahan', 'Gramatur', 'Harga per m²'],
    m.materials.map((x) => [x.name, x.gramatur + ' gsm', rp(x.pricePerMeter)]),
  )}<h3>Finishing</h3>${table(
    ['Finishing', 'Rumus', 'Harga minimum', 'Tarif'],
    m.finishings.map((x) => [
      x.name,
      x.formula === 'laminasi' ? 'Luas lembar × tarif relatif × lembar' : 'Nilai lipat × harga per cm × jumlah',
      rp(x.minimumPrice),
      x.formula === 'laminasi'
        ? num(x.relativePrice) + '/cm² · ' + rp(x.pricePerSheet) + '/lembar'
        : rp(x.pricePerCentimeter) + '/cm',
    ]),
  )}</section>`;
}
