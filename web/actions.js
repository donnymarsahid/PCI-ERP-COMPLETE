function go(route) {
  const hash = '#/' + route;
  if (location.hash === hash) render();
  else location.hash = hash;
}
function validateEdit() {
  const msg = validation(edit, ctx.key);
  if (msg) throw Error(msg);
}
async function saveEdit(event = 'Perubahan disimpan') {
  validateEdit();
  const r = structuredClone(edit),
    next = structuredClone(db);
  changeLog(r, event);
  const i = next[ctx.key].findIndex((v) => v.id === r.id);
  if (i >= 0) next[ctx.key][i] = r;
  else next[ctx.key].push(r);
  await persist(next);
  edit = structuredClone(r);
  if (ctx.id === 'baru') {
    editPath = '';
    go(ctx.key + '/' + r.id);
  } else render();
  notify(event);
}
function searchResults(term) {
  const q = term.toLowerCase().trim(),
    matches = [];
  for (const m of modules) {
    if (m.name.toLowerCase().includes(q)) matches.push([m.id, m.name, 'Modul']);
    if (q)
      for (const s of m.menus) {
        if ((s.name + ' ' + s.purpose).toLowerCase().includes(q))
          matches.push([m.id + '/' + s.id, s.name, m.name]);
        for (const r of db[m.id + '/' + s.id].filter(scoped)) {
          if (
            Object.values(r.fields)
              .slice(0, 3)
              .some((v) => String(v).toLowerCase().includes(q))
          )
            matches.push([`${m.id}/${s.id}/${r.id}`, recordLabel(s, r), s.name]);
        }
      }
  }
  return (
    matches
      .slice(0, 60)
      .map(([p, t, c]) => link(p, icon('arrow', 14) + `<b>${esc(t)}</b><small>${esc(c)}</small>`))
      .join('') || empty('Tidak ditemukan', 'Coba nama menu, SKU, atau nomor order.')
  );
}
function revisePrice() {
  if (ctx.key !== '2/5' || !edit) return;
  if (edit.status !== 'Draf') {
    edit.status = 'Draf';
    edit.rates.revision++;
    changeLog(edit, 'Versi harga baru dibuka untuk perubahan');
  }
}
function updateInput(e) {
  const el = e.target,
    d = el.dataset;
  if (el.id === 'moduleQuery') {
    query = el.value;
    $('#moduleCards').innerHTML = moduleCards();
    return;
  }
  if (el.id === 'rowQuery') {
    rowQuery = el.value;
    $('#records').innerHTML = recordPanels();
    return;
  }
  if (el.id === 'findAll') {
    $('#findResults').innerHTML = searchResults(el.value);
    return;
  }
  if (!el.closest('#editor') || !edit) return;
  if (d.line !== undefined) edit.lines[Number(d.line)][d.column] = el.value;
  if (d.field) {
    revisePrice();
    edit.fields[d.field] = el.value;
    if (ctx.key === '2/5' && d.field === 'Tarif dasar')
      edit.rates.tiers[0].price = Number(el.value);
  }
  if (d.extra) edit.extra[d.extra] = el.value;
  if (d.scopefield) {
    revisePrice();
    edit[d.scopefield === 'Brand' ? 'brand' : 'branch'] = el.value;
  }
  if (d.rate) {
    revisePrice();
    edit.rates[d.rate] = Number(el.value);
  }
  if (d.tier !== undefined) {
    revisePrice();
    edit.rates.tiers[Number(d.tier)][d.col] = Number(el.value);
    edit.fields['Tarif dasar'] = String(edit.rates.tiers[0].price);
  }
  if (el.id.startsWith('sim-'))
    priceInputs[el.id.slice(4)] = ['sim-qty', 'sim-discount'].includes(el.id)
      ? Number(el.value)
      : el.value;
  if ($('#derived')) $('#derived').textContent = calcKeys[ctx.key][1](edit.fields);
  if ($('#printBreakdown')) $('#printBreakdown').innerHTML = printBreakdown(edit.fields);
  if ($('#simulation')) calculate();
  if ($('#saveState') && !el.id.startsWith('sim-'))
    $('#saveState').textContent = 'Perubahan belum disimpan';
  const a = document.querySelector('[data-act=rateApproval]');
  if (a && edit.status === 'Draf') a.textContent = 'Ajukan persetujuan';
}
function variants() {
  const parts = (label) => [
    ...new Set(
      edit.extra[label]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];
  const colors = parts('Warna'),
    sizes = parts('Ukuran'),
    areas = parts('Area cetak');
  if (
    !colors.length ||
    !sizes.length ||
    !areas.length ||
    colors.length * sizes.length * areas.length > 500
  )
    throw Error('Isi warna, ukuran dan area. Maksimum 500 kombinasi per produk.');
  const code = (s) => encodeURIComponent(s.trim().toUpperCase()).replace(/-/g, '%2D'),
    base = edit.fields['SKU induk'].trim();
  if (!base) throw Error('Isi SKU induk terlebih dahulu.');
  edit.variants = colors.flatMap((color) =>
    sizes.flatMap((size) =>
      areas.map((area) => ({
        sku: `${base}-${code(color)}-${code(size)}-${code(area)}`,
        color,
        size,
        area,
      })),
    ),
  );
  render();
  notify(edit.variants.length + ' kombinasi siap disimpan.');
}
async function handleAction(el) {
  const a = el.dataset.act;
  if (a === 'addLine') {
    (edit.lines ??= []).push(Object.fromEntries(lineSchema(ctx.key).map(c => [c.label, ''])));
    render();
    return;
  }
  if (a === 'removeLine') {
    edit.lines.splice(Number(el.dataset.i), 1);
    render();
    return;
  }
  if (a === 'decision') {
    showDialog(
      dialogHeading('Keputusan · ' + el.dataset.state) +
        '<label class="field"><span>Alasan keputusan</span><input required id="decisionReason"></label><div class="handoffs">' +
        btn(
          'saveDecision',
          'Simpan keputusan',
          'btn primary',
          'data-state="' + esc(el.dataset.state) + '"',
        ) +
        btn('close', 'Batal') +
        '</div>',
    );
    return;
  }
  if (a === 'saveDecision') {
    await recordDecision(el.dataset.state);
    return;
  }
  if (a === 'queueUp') {
    await promoteQueue(el.dataset.id);
    return;
  }
  if (a === 'removeFile') {
    edit.files.splice(Number(el.dataset.i), 1);
    render();
    return;
  }
  if (a === 'bulk') {
    bulkDialog(el.dataset.kind);
    return;
  }
  if (a === 'bulkApply') {
    await bulkApply(el.dataset.kind);
    return;
  }
  if (a === 'nav') {
    mobileNav = !mobileNav;
    render();
    return;
  }
  if (a === 'close') {
    $('#dialog').close();
    return;
  }
  if (a === 'category') {
    category = Number(el.dataset.i);
    mobileNav = false;
    if (ctx.m) go('');
    else render();
    return;
  }
  if (a === 'search') {
    showDialog(
      dialogHeading('Cari di workspace') +
        '<input class="dialog-input" id="findAll" placeholder="Nama modul, pelanggan, pesanan atau SKU..." aria-label="Cari seluruh ERP"><div id="findResults" class="results">' +
        searchResults('') +
        '</div>',
    );
    $('#findAll').focus();
    return;
  }
  if (a === 'alerts') {
    showDialog(
      dialogHeading('Peringatan operasional') +
        `<div class="results">${
          db['20/4']
            .filter(scoped)
            .filter((r) => r.status !== 'Ditutup')
            .map((r) =>
              link(
                '20/4/' + r.id,
                icon('bell') +
                  esc(r.fields.Kasus) +
                  ' · ' +
                  esc(r.fields.Jenis) +
                  '<small>' +
                  esc(r.fields.Sumber) +
                  '</small>',
              ),
            )
            .join('') || '<p>Tidak ada peringatan terbuka dalam cakupan ini.</p>'
        }</div>`,
    );
    return;
  }
  if (a === 'guide') {
    showDialog(
      dialogHeading('Panduan workspace PCI') +
        `<p>Pilih kategori di beranda, buka modul, lalu pilih menu. Klik baris dan <b>Buka detail lengkap</b> untuk mengubah data ilustrasi. Tab <b>Spesifikasi</b> memuat kamus field, aturan, serta acuan backoffice yang tersedia.</p><p>Gunakan <b>Alur kerja</b> untuk memperbarui status. Pada menu yang saling terhubung, simpan tahap prasyarat lalu buka draf tujuan melalui <b>Teruskan pekerjaan</b>.</p><p>Penyimpanan aktif · <b>${server ? 'API Rust lokal' : 'Browser ini'}</b>.</p>`,
    );
    return;
  }
  if (a === 'newOrder') {
    go('4/1/baru');
    return;
  }
  if (a === 'select') {
    selected = el.dataset.id;
    $('#records').innerHTML = recordPanels();
    return;
  }
  if (a === 'spec') {
    showDialog(dialogHeading('Bedah fungsi & field') + specPane());
    return;
  }
  if (a === 'tab') {
    tab = el.dataset.tab;
    render();
    return;
  }
  if (a === 'cancel') {
    editPath = '';
    go(ctx.key);
    return;
  }
  if (a === 'duplicate') {
    const r = structuredClone(edit);
    pendingDraft = {
      dest: ctx.key,
      fields: r.fields,
      extra: r.extra,
      variants: r.variants,
      brand: r.brand,
      branch: r.branch,
    };
    const f = ctx.s.fields[0].label;
    pendingDraft.fields[f] += ' · Salinan';
    if (ctx.key === '2/1') pendingDraft.fields['SKU induk'] += '-SALIN';
    if (ctx.key === '2/5') pendingDraft.rates = r.rates;
    go(ctx.key + '/baru');
    return;
  }
  if (a === 'handoff') {
    prepareHandoff(Number(el.dataset.i));
    return;
  }
  if (a === 'productRate') {
    prepareHandoff(0);
    return;
  }
  if (a === 'advance' || a === 'productStatus') {
    validateEdit();
    const before = edit.status,
      idx = ctx.s.flow.indexOf(before);
    if (idx >= 0 && idx < ctx.s.flow.length - 1) {
      edit.status = ctx.s.flow[idx + 1];
      try {
        await saveEdit('Status menjadi ' + edit.status);
      } catch (e) {
        edit.status = before;
        throw e;
      }
    }
    return;
  }
  if (a === 'variants') {
    variants();
    return;
  }
  if (a === 'addTier') {
    revisePrice();
    const last = edit.rates.tiers.at(-1);
    edit.rates.tiers.push({ min: last.min + 50, price: last.price });
    render();
    return;
  }
  if (a === 'removeTier') {
    revisePrice();
    edit.rates.tiers.splice(Number(el.dataset.i), 1);
    render();
    return;
  }
  if (a === 'rateApproval') {
    if (!$('#editor').reportValidity()) return;
    validateEdit();
    if (edit.status !== 'Disetujui') {
      const before = edit.status;
      edit.status = before === 'Draf' ? 'Diajukan' : 'Disetujui';
      try {
        await saveEdit('Harga v' + edit.rates.revision + ' · ' + edit.status);
      } catch (e) {
        edit.status = before;
        throw e;
      }
      return;
    }
    const date = priceInputs.date || today();
    if (
      date < edit.fields['Berlaku mulai'] ||
      (edit.fields['Berlaku sampai'] && date > edit.fields['Berlaku sampai'])
    )
      throw Error('Tanggal penawaran di luar masa berlaku harga.');
    const val = priceResult();
    if (val.margin < edit.rates.margin || priceInputs.discount > edit.rates.limit)
      throw Error('Simulasi melampaui batas. Tinjau diskon atau ajukan revisi tarif.');
    pendingDraft = {
      dest: '4/2',
      brand: edit.brand,
      branch: edit.branch,
      fields: {
        Rincian: `${edit.fields.Produk} · ${priceInputs.qty} unit · harga v${edit.rates.revision}`,
        Nilai: String(Math.round(val.net)),
      },
      priceSnapshot: {
        product: edit.fields.Produk,
        version: edit.rates.revision,
        qty: priceInputs.qty,
        discount: priceInputs.discount,
        net: val.net,
      },
    };
    go('4/2/baru');
    return;
  }
  if (a === 'export') {
    const { s } = ctx,
      cols = s.fields.map((f) => f.label);
    downloadText(
      s.name + '.csv',
      csvText([
        [...cols, 'Brand', 'Cabang', 'Status'],
        ...listRows().map((r) => [...cols.map((k) => r.fields[k]), r.brand, r.branch, r.status]),
      ]),
      'text/csv;charset=utf-8',
    );
    return;
  }
  if (a === 'import') {
    importDlg();
    return;
  }
  if (a === 'template') {
    const s = modules[1].menus[0],
      cols = s.fields.map((f) => f.label);
    downloadText(
      'templat-produk.csv',
      csvText([
        [...cols, 'Brand', 'Cabang', 'Status'],
        [
          'Contoh produk',
          'SKU-BARU',
          'Cetak',
          'Custom',
          'pcs',
          'Internal',
          'Deskripsi produk',
          'Tidak',
          'PCI',
          'Bungur',
          'Aktif',
        ],
      ]),
      'text/csv;charset=utf-8',
    );
    return;
  }
  if (a === 'applyImport' && importBatch?.length) {
    const next = structuredClone(db);
    next['2/1'].push(...importBatch);
    await persist(next);
    $('#dialog').close();
    notify(importBatch.length + ' produk diimpor.');
    render();
    return;
  }
}
document.addEventListener('click', async (e) => {
  const a = e.target.closest('[data-act]');
  try {
    if (a) {
      await handleAction(a);
      return;
    }
    if (e.target.closest('dialog a')) $('#dialog').close();
    if (e.target.matches('[data-pick],#pickAll')) return;
    const row = e.target.closest('tr[data-row]');
    if (row) {
      selected = row.dataset.row;
      $('#records').innerHTML = recordPanels();
    }
  } catch (err) {
    notify(err.message);
  }
});
document.addEventListener('input', updateInput);
document.addEventListener('change', async (e) => {
  const el = e.target;
  if (el.matches('[data-pick],#pickAll')) {
    const ids = el.id === 'pickAll' ? listRows().map((r) => r.id) : [el.dataset.pick];
    for (const id of ids) {
      if (el.checked) chosenProducts.add(id);
      else chosenProducts.delete(id);
    }
    $('#records').innerHTML = recordPanels();
    const all = $('#pickAll');
    if (all) all.checked = listRows().every((r) => chosenProducts.has(r.id));
    return;
  }
  if (el.dataset.scope) {
    scope[el.dataset.scope] = el.value;
    render();
  }
  if (el.id === 'statusFilter' || el.id === 'typeFilter') {
    if (el.id === 'typeFilter') rowType = el.value;
    else rowStatus = el.value;
    $('#records').innerHTML = recordPanels();
  }
  if (el.id === 'productFile') {
    const file = el.files[0];
    if (file) {
      if (
        !['application/pdf', 'image/png', 'image/jpeg'].includes(file.type) ||
        file.size > 350 * 1024
      ) {
        notify('Gunakan PNG, JPEG atau PDF maksimal 350 KB.');
        return;
      }
      const record = edit;
      const reader = new FileReader();
      reader.onload = () => {
        if (edit !== record) return;
        (edit.files ??= []).push({ name: file.name, url: reader.result, type: file.type });
        render();
        notify('Lampiran siap disimpan.');
      };
      reader.readAsDataURL(file);
    }
  }
  if (el.id === 'csvFile')
    try {
      await previewImport(el.files[0]);
    } catch (err) {
      importBatch = null;
      $('#importPreview').textContent = err.message;
    }
});
document.addEventListener('submit', async (e) => {
  if (e.target.id === 'quickProduct') {
    e.preventDefault();
    try {
      await saveQuick(e.target);
    } catch (err) {
      notify(err.message);
    }
    return;
  }
  if (e.target.id === 'editor') {
    e.preventDefault();
    try {
      await saveEdit();
    } catch (err) {
      notify(err.message);
    }
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    handleAction({ dataset: { act: 'search' } });
  }
  if (e.key === 'Escape' && mobileNav) {
    mobileNav = false;
    render();
  }
});
window.addEventListener('hashchange', () => {
  mobileNav = false;
  if (context().id !== ctx.id || context().key !== ctx.key) editPath = '';
  render();
  window.scrollTo(0, 0);
});
hydrate()
  .then(render)
  .catch((err) => {
    $('#main').innerHTML =
      '<section class="panel"><h1>Workspace belum dapat dibuka</h1><p>' +
      esc(err.message) +
      '</p></section>';
  });
