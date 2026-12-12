const chosenProducts = new Set();
function bulkBar(rows) {
  const visible = rows.filter((r) => chosenProducts.has(r.id));
  return `<div class="bulkbar"><b>${visible.length} dipilih</b>${['Kategori', 'Ketersediaan', 'Arsipkan'].map((t) => btn('bulk', t, 'btn quiet', `data-kind="${t}" ${visible.length ? '' : 'disabled'}`)).join('')}</div>`;
}
function productInspector(r) {
  const fields = modules[1].menus[0].fields;
  return `<form id="quickProduct" data-id="${esc(r.id)}"><div class="field-grid">${fields
    .filter((_, i) => [0, 1, 2, 3, 5].includes(i))
    .map((f) => control(f, r.fields[f.label], 'quick'))
    .join(
      '',
    )}</div><div class="handoffs"><button type="submit" class="btn">Simpan perubahan</button></div></form>`;
}
async function saveQuick(form) {
  const next = structuredClone(db),
    r = next['2/1'].find((v) => v.id === form.dataset.id);
  for (const input of form.querySelectorAll('[data-quick]'))
    r.fields[input.dataset.quick] = input.value.trim();
  const msg = validation(r, '2/1', next);
  if (msg) throw Error(msg);
  changeLog(r, 'Identitas produk diperbarui');
  await persist(next);
  render();
  notify('Produk disimpan.');
}
function bulkDialog(kind) {
  const count = listRows().filter((r) => chosenProducts.has(r.id)).length;
  if (!count) return;
  const input =
    kind === 'Kategori'
      ? '<label class="field"><span>Kategori baru</span><input id="bulkCategory" required></label>'
      : kind === 'Ketersediaan'
        ? `<label class="field"><span>Brand tersedia</span><select id="bulkBrand">${options(['Semua brand', ...BRANDS])}</select></label><label class="field"><span>Cabang tersedia</span><select id="bulkBranch">${options(['Semua cabang', ...BRANCHES])}</select></label>`
        : '<p>Produk akan berstatus Arsip. Riwayat transaksi tetap dapat ditelusuri.</p>';
  showDialog(
    dialogHeading(kind + ' · ' + count + ' produk') +
      input +
      `<div class="handoffs">${btn('bulkApply', 'Terapkan', 'btn primary', `data-kind="${kind}"`)}${btn('close', 'Batal')}</div>`,
  );
}
async function bulkApply(kind) {
  const ids = new Set(
      listRows()
        .filter((r) => chosenProducts.has(r.id))
        .map((r) => r.id),
    ),
    next = structuredClone(db);
  for (const r of next['2/1'].filter((r) => ids.has(r.id))) {
    if (kind === 'Kategori') {
      const val = $('#bulkCategory').value.trim();
      if (!val) throw Error('Isi kategori baru.');
      r.fields.Kategori = val;
    }
    if (kind === 'Ketersediaan') {
      r.extra ??= Object.fromEntries(productExtra);
      r.extra['Brand tersedia'] =
        $('#bulkBrand').value === 'Semua brand' ? BRANDS.join(', ') : $('#bulkBrand').value;
      r.extra['Cabang tersedia'] = $('#bulkBranch').value;
    }
    if (kind === 'Arsipkan') r.status = 'Arsip';
    changeLog(r, kind + ' melalui aksi massal');
  }
  await persist(next);
  chosenProducts.clear();
  $('#dialog').close();
  render();
  notify(ids.size + ' produk diperbarui.');
}
