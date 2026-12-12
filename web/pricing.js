function rateField(label, key, value) {
  return `<label class="field"><span>${label}</span><input required type="number" min="0" step="any" data-rate="${key}" value="${esc(value)}" ${['margin', 'limit'].includes(key) ? 'max="100"' : ''}></label>`;
}
function pricingPane(r) {
  const p = (r.rates ??= structuredClone(defaultRates));
  return `<div class="detail-columns"><div><section class="panel"><div class="section-head"><h2>Tarif & harga bertingkat</h2><span class="count">v${p.revision}</span></div><p>Tarif berlaku untuk seluruh jumlah dalam tingkat terpilih.</p><div class="table-wrap"><table><thead><tr><th>Mulai jumlah</th><th>Harga per satuan (Rp)</th><th></th></tr></thead><tbody>${p.tiers.map((v, i) => `<tr><td><input type="number" required min="1" step="1" data-tier="${i}" data-col="min" value="${esc(v.min)}" aria-label="Mulai tingkat ${i + 1}"></td><td><input type="number" required min="0" data-tier="${i}" data-col="price" value="${esc(v.price)}" aria-label="Tarif tingkat ${i + 1}"></td><td>${i ? btn('removeTier', '×', 'close', `data-i="${i}" aria-label="Hapus tingkat ${i + 1}"`) : ''}</td></tr>`).join('')}</tbody></table></div>${btn('addTier', '+ Tambah tingkat', 'btn quiet')}</section>${fieldset('Biaya & kontrol persetujuan', rateField('HPP per satuan (Rp)', 'hpp', p.hpp) + rateField('Biaya tambahan per order (Rp)', 'fees', p.fees) + rateField('Margin minimum (%)', 'margin', p.margin) + rateField('Batas diskon (%)', 'limit', p.limit))}</div><div><section class="panel"><h2>Simulasi penawaran</h2><div class="field-grid"><label class="field"><span>Pelanggan</span><select id="sim-customer">${options(['Umum', ...new Set(db['2/7'].filter((v) => v.brand === r.brand && v.branch === r.branch).map((v) => v.fields.Pelanggan))], priceInputs.customer || 'Umum')}</select></label><label class="field"><span>Tanggal penawaran</span><input id="sim-date" type="date" required value="${esc(priceInputs.date || today())}"></label>${['qty', 'discount'].map((k, i) => `<label class="field"><span>${i ? 'Diskon (%)' : 'Jumlah pesanan'}</span><input id="sim-${k}" type="number" min="${i ? 0 : 1}" ${i ? 'max="100"' : ''} value="${esc(priceInputs[k])}" required></label>`).join('')}</div><div id="simulation"></div></section><section class="panel"><h2>Kontrol versi harga</h2><p>Kontrak pelanggan → harga segmen → daftar harga umum.</p>${r.status === 'Perlu revisi' ? '' : btn('rateApproval', r.status === 'Draf' ? 'Ajukan persetujuan' : r.status === 'Diajukan' ? 'Setujui versi harga' : 'Buat draf penawaran', 'btn accent')}${decisionActions(r)}</section></div></div>`;
}
function priceResult() {
  const p = edit.rates,
    q = +priceInputs.qty,
    d = +priceInputs.discount,
    tier = [...p.tiers].reverse().find((v) => q >= v.min),
    date = priceInputs.date || today(),
    product = db['2/1'].find(
      (v) =>
        v.fields['Nama produk'] === edit.fields.Produk ||
        v.fields['SKU induk'] === edit.fields.Produk,
    ),
    contract = db['2/7'].find(
      (v) =>
        v.status === 'Aktif' &&
        v.brand === edit.brand &&
        v.branch === edit.branch &&
        v.fields.Pelanggan === priceInputs.customer &&
        v.fields.SKU === product?.fields['SKU induk'] &&
        v.fields.Mulai <= date &&
        v.fields.Berakhir >= date,
    ),
    unit = contract ? Number(contract.fields['Harga kontrak']) : tier?.price || 0,
    subtotal = unit * q,
    net = domain.quote_total(q, unit, d, Number(p.fees)),
    cost = q * p.hpp,
    profit = net - cost;
  return {
    source: contract
      ? 'Kontrak · ' + contract.fields.Pelanggan
      : 'Daftar ' + edit.fields.Segmen + ' · mulai ' + (tier?.min || 1),
    unit,
    subtotal,
    net,
    cost,
    profit,
    margin: domain.percent_of(profit, net),
    markup: domain.percent_of(profit, cost),
  };
}
function calculate() {
  if (!$('#simulation')) return;
  const v = priceResult(),
    p = edit.rates;
  $('#simulation').innerHTML = `<dl class="price-lines">${[
    ['Harga terpilih', v.source],
    ['Harga satuan', rp(v.unit)],
    ['Subtotal', rp(v.subtotal)],
    ['Diskon', rp((v.subtotal * priceInputs.discount) / 100)],
    ['Biaya tambahan', rp(p.fees)],
    ['Total sebelum pajak', rp(v.net)],
  ]
    .map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`)
    .join('')}</dl><div class="profit"><b>Estimasi keuntungan</b><dl>${[
    ['Total HPP', rp(v.cost)],
    ['Laba kotor', rp(v.profit)],
    ['Margin kotor', num(v.margin) + '%'],
    ['Markup atas HPP', num(v.markup) + '%'],
  ]
    .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`)
    .join(
      '',
    )}</dl><small>${v.margin >= p.margin && priceInputs.discount <= p.limit ? 'Memenuhi batas margin dan diskon' : 'Memerlukan tinjauan margin atau diskon'}</small></div>`;
}
