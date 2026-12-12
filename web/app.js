const $ = (s) => document.querySelector(s),
  $all = (s) => [...document.querySelectorAll(s)];
const catShort = ['Komersial', 'Produksi', 'Pengadaan & Logistik', 'Keuangan', 'Manajemen'];
const catIcons = ['tag', 'settings', 'truck', 'wallet', 'network'];
const scope = { brand: '', branch: '' };
let category = -1,
  query = '',
  rowQuery = '',
  rowStatus = '',
  rowType = '',
  selected = '',
  tab = 'Informasi',
  mobileNav = false;
let ctx = {},
  previousKey = '',
  toastTimer;
const link = (url, html, cls = '') => `<a class="${cls}" href="#/${url}">${html}</a>`;
const btn = (act, html, cls = 'btn', extra = '') =>
  `<button type="button" class="${cls}" data-act="${act}" ${extra}>${html}</button>`;
const svgBox = (name, cls = '') => `<span class="iconbox ${cls}">${icon(name)}</span>`;
function notify(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 4200);
}
function showDialog(html) {
  const d = $('#dialog');
  d.innerHTML = html;
  if (!d.open) d.showModal();
  d.querySelector('input:not([type=hidden]),button')?.focus();
}
function dialogHeading(title) {
  return `<div class="dialog-head"><h2>${esc(title)}</h2>${btn('close', '×', 'close', 'aria-label="Tutup"')}</div>`;
}
function categoryButtons() {
  return `<div class="cat-tabs">${[-1, 0, 1, 2, 3, 4].map((i) => btn('category', i < 0 ? 'Semua modul' : catShort[i], i === category ? 'on' : '', `data-i="${i}" aria-pressed="${i === category}"`)).join('')}</div>`;
}
function sidebar(m, s) {
  const logo = `<a class="brand" href="#/"><img alt="Pusat Cetak Indonesia" src="assets/pci.png"><span>ERP Workspace</span></a>`;
  const foot = `<div class="side-foot">${btn('guide', icon('help') + ' Panduan workspace', 'side-link')}<div class="profile"><span class="avatar">CN</span><div><strong>Caesar</strong><small>Owner · Workspace PCI</small></div></div></div>`;
  let nav;
  if (m) {
    nav =
      link('', icon('arrow', 16) + ' Semua modul', 'back') +
      `<div class="side-caption">${String(m.id).padStart(2, '0')} / ${esc(catShort[m.category])}</div><h3 class="side-title">${esc(m.name)}</h3>` +
      link(`${m.id}`, icon('dashboard') + ' Ringkasan', 'side-link ' + (!s ? 'active' : '')) +
      m.menus
        .map(
          (v, i) =>
            (i === 0 || v.group !== m.menus[i - 1].group
              ? `<div class="side-caption">${esc(v.group)}</div>`
              : '') +
            link(
              `${m.id}/${v.id}`,
              `<span class="nav-num">${String(v.id).padStart(2, '0')}</span> ${esc(v.name)}`,
              'side-link ' + (s === v ? 'active' : ''),
            ),
        )
        .join('');
  } else {
    nav =
      `<div class="company">${svgBox('building')}<span><strong>Pusat Cetak Indonesia</strong><small>Workspace perusahaan</small></span></div>` +
      link('', icon('home') + ' Beranda', 'side-link active') +
      `<div class="side-caption">Kategori modul</div>` +
      catShort
        .map((v, i) =>
          btn(
            'category',
            icon(catIcons[i]) + v + `<i>${modules.filter((m) => m.category === i).length}</i>`,
            'side-link ' + (category === i ? 'picked' : ''),
            `data-i="${i}"`,
          ),
        )
        .join('') +
      `<div class="side-caption">Akses cepat</div>` +
      [
        [6, 3, 'clock', 'Smart Queue'],
        [20, 3, 'shield', 'Persetujuan'],
        [16, 5, 'wallet', 'Piutang & penagihan'],
      ]
        .map(([a, b, ic, v]) => link(`${a}/${b}`, icon(ic) + v, 'side-link'))
        .join('');
  }
  return logo + `<nav aria-label="Menu utama">${nav}</nav>` + foot;
}
function context() {
  const [a, b, id] = location.hash.replace(/^#\/?/, '').split('/'),
    m = modules.find((x) => x.id === Number(a)),
    s = m?.menus.find((x) => x.id === Number(b)),
    key = m && s ? `${m.id}/${s.id}` : '';
  return { m, s, key, id: id && decodeURIComponent(id), invalid: (!!a && !m) || (!!b && !s) };
}
function scopeSelect(label, key, values) {
  return `<label class="scope">${icon(key === 'brand' ? 'layers' : 'pin', 15)}<span>${label}</span><select aria-label="${label}" data-scope="${key}"><option value="">Semua ${label.toLowerCase()}</option>${options(values, scope[key])}</select></label>`;
}
function render() {
  ctx = context();
  const { m, s, key, id } = ctx;
  if (previousKey !== key) {
    selected = '';
    rowQuery = '';
    rowStatus = '';
    rowType = '';
    tab = 'Informasi';
    previousKey = key;
  }
  $('#sidebar').innerHTML = sidebar(m, s);
  $('#layout').classList.toggle('mobile-open', mobileNav);
  $('#topbar').innerHTML =
    `${btn('nav', icon('menu'), 'icon-btn mobile-toggle', 'aria-label="Navigasi"')}<div class="crumb">${link('', icon('home', 16))}<span>/</span>${m ? link(`${m.id}`, esc(m.name)) : 'Beranda'}${s ? '<span>/</span>' + link(key, esc(s.name)) : ''}${id ? '<span>/</span>Detail' : ''}</div><div class="top-actions">${btn('search', icon('search', 16) + '<span>Cari di workspace</span><kbd>Ctrl K</kbd>', 'global-search')}${btn('alerts', icon('bell', 18), 'icon-btn notif', 'aria-label="Peringatan operasional"')}<span class="avatar small">CN</span></div>`;
  document.title = (s?.name || m?.name || 'Beranda') + ' · PCI ERP';
  const bar = `<div class="scopebar"><div class="scope-controls">${scopeSelect('Brand', 'brand', BRANDS)}${scopeSelect('Cabang', 'branch', BRANCHES)}</div><span class="demo"><i></i> Data ilustrasi</span></div>`;
  $('#main').innerHTML = (
    ctx.invalid
      ? `<h1>Halaman tidak ditemukan</h1>${link('', 'Kembali ke beranda', 'btn')}`
      : !m
        ? home()
        : s
          ? id
            ? detailView()
            : listView()
          : moduleView(m)
  ).replace('<!--scope-->', bar);
  if (s && id && detailTab() === 'Simulasi') calculate();
}
function home() {
  const orders = db['4/1'].filter(scoped),
    receivables = db['16/5'].filter(scoped);
  const amount = orders.reduce((t, r) => t + r.fields.Jumlah * r.fields['Harga satuan'], 0);
  const pending = db['20/3'].filter(scoped).filter((r) => r.status !== 'Disetujui').length;
  return `<section class="hero"><div class="hero-photo"></div><div class="hero-copy"><div class="hero-label"><i></i> WORKSPACE PCI</div><h1>Beranda operasional</h1><p>Selamat datang, Pak Caesar. Pantau aktivitas seluruh brand dari sini.</p></div>${btn('newOrder', icon('plus', 16) + ' Pesanan baru', 'btn primary hero-action')}</section><!--scope-->
 <div class="stats">${[
   ['coins', 'Nilai pesanan', rp(amount), 'Seluruh order sesuai filter'],
   [
     'clipboard',
     'Pesanan aktif',
     orders.filter((r) => r.status !== 'Selesai').length,
     'Dalam alur penjualan',
   ],
   [
     'wallet',
     'Saldo piutang',
     rp(receivables.reduce((v, r) => v + Number(r.fields.Tagihan) - Number(r.fields.Dibayar), 0)),
     'Tagihan setelah pembayaran',
   ],
   ['shield', 'Perlu persetujuan', pending, 'Pengajuan untuk ditinjau'],
 ]
   .map(([ic, title, val, sub], i) =>
     link(
       ['4/1', '4/1', '16/5', '20/3'][i],
       `${svgBox(ic, 'tone' + i)}<div><small>${title}</small><strong>${val}</strong><em>${sub}</em></div>`,
       'stat',
     ),
   )
   .join('')}</div>
 <section class="directory"><div class="section-head"><div><div class="eyebrow">Navigasi workspace</div><h2>Direktori modul</h2></div><label class="searchfield">${icon('search', 16)}<input id="moduleQuery" placeholder="Cari modul..." value="${esc(query)}" aria-label="Cari modul"></label></div>${categoryButtons()}<div id="moduleCards">${moduleCards()}</div></section>${priority(orders)}`;
}
function moduleCards() {
  const filtered = modules.filter(
    (m) =>
      (category < 0 || category === m.category) &&
      `${m.name} ${m.desc} ${m.menus.map((s) => s.name).join(' ')}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return `<div class="grid-cards">${filtered.map((m) => link(`${m.id}`, `<div class="card-top">${svgBox(m.icon, 'c' + m.category)}<span class="mod-no">${String(m.id).padStart(2, '0')}</span></div><strong>${esc(m.name)}</strong><p>${esc(m.desc)}</p><div class="card-foot"><span>${m.menus.length} menu</span>${icon('arrow', 15)}</div>`, 'mod-card')).join('')}</div>${filtered.length ? '' : empty('Modul tidak ditemukan', 'Ubah kata kunci atau kategori.')}`;
}
function priority(rows) {
  return `<section class="panel"><div class="section-head"><h2>Prioritas pesanan</h2>${link('4/1', 'Lihat pesanan →', 'textlink')}</div><div class="table-wrap"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Brand</th><th>Status</th><th>Tenggat</th></tr></thead><tbody>${rows
    .filter((r) => r.status !== 'Selesai')
    .sort((a, b) => a.fields.Tenggat.localeCompare(b.fields.Tenggat))
    .slice(0, 5)
    .map(
      (r) =>
        `<tr><td>${link('4/1/' + encodeURIComponent(r.id), esc(r.fields['Nomor order']), 'textlink')}</td><td>${esc(r.fields.Pelanggan)}</td><td>${esc(r.brand)}</td><td>${pill(r.status)}</td><td>${fmtDate(r.fields.Tenggat)}</td></tr>`,
    )
    .join('')}</tbody></table></div></section>`;
}
function empty(title, explain) {
  return `<div class="empty">${icon('search', 24)}<strong>${title}</strong><p>${explain}</p></div>`;
}
function pill(s) {
  return `<span class="pill">${esc(s)}</span>`;
}
function connected(m) {
  return `<aside class="connected">${icon('link', 19)}<strong>Terhubung ke</strong><div>${m.links.map((n) => link(n, esc(modules[n - 1].name))).join('')}</div></aside>`;
}
function moduleView(m) {
  const homeRoute = m.id + '/' + (m.id === 3 ? '4' : '1');
  return `<div class="page-head"><div><div class="eyebrow">${esc(categories[m.category])} / Modul ${String(m.id).padStart(2, '0')}</div><h1>${esc(m.name)}</h1><p>${esc(m.desc)} untuk seluruh brand dan cabang.</p></div>${link(homeRoute + '/baru', icon('plus', 16) + ' ' + (m.id === 2 ? 'Produk baru' : m.id === 3 ? 'Prospek baru' : 'Tambah data'), 'btn primary')}</div><!--scope-->
 <div class="module-summary">${svgBox(m.icon, 'c' + m.category)}<div><b>${m.id === 2 ? 'Satu katalog, harga sesuai brand dan cabang' : m.id === 3 ? 'Hubungan pelanggan dari prospek hingga repeat order' : esc(m.name)}</b><p>${m.menus.length} menu · Penanggung jawab ${esc(m.owner)}</p></div></div>
 ${moduleMetrics(m)}<details class="process"><summary>Alur bisnis & tanggung jawab</summary><dl>${processes[m.id - 1].map((v, i) => `<div><dt>${['Masukan', 'Hasil kerja', 'Pemeriksaan', 'Pengecualian'][i]}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></details>${[
   ...new Set(m.menus.map((x) => x.group)),
 ]
   .map(
     (g) =>
       `<section class="menu-group"><h2>${esc(g)}</h2><div class="menu-grid">${m.menus
         .filter((x) => x.group === g)
         .map((s) =>
           link(
             `${m.id}/${s.id}`,
             `<div class="menu-title"><span class="menu-num">${String(s.id).padStart(2, '0')}</span><strong>${esc(s.name)}</strong>${icon('chevron', 15)}</div><p>${esc(s.purpose)}</p><small>${esc(
               s.fields
                 .slice(0, 3)
                 .map((f) => f.label)
                 .join(' · '),
             )}</small>`,
             'menu-card',
           ),
         )
         .join('')}</div></section>`,
   )
   .join('')}${connected(m)}`;
}
function siblings() {
  const { m, s } = ctx;
  return `<div class="siblings">${m.menus
    .filter((v) => v.group === s.group)
    .map((v) => link(`${m.id}/${v.id}`, esc(v.name), v === s ? 'active' : ''))
    .join('')}</div>`;
}
function listRows() {
  const { s, key } = ctx;
  return db[key]
    .filter(scoped)
    .filter(
      (r) =>
        (!rowType || r.fields.Jenis === rowType) &&
        (!rowStatus || r.status === rowStatus) &&
        Object.values(r.fields).join(' ').toLowerCase().includes(rowQuery.toLowerCase()),
    );
}
function listView() {
  const { m, s, key } = ctx;
  return `<div class="page-head"><div><div class="eyebrow">${esc(s.group)}</div><h1>${esc(s.name)}</h1><p>${esc(s.purpose)}</p></div><div class="actions">${btn('export', icon('download', 16) + ' Ekspor CSV')}${key === '2/1' ? btn('import', 'Impor CSV') : ''}${link(key + '/baru', icon('plus', 16) + (key === '2/1' ? ' Tambah produk' : ' Tambah data'), 'btn primary')}</div></div><!--scope-->${siblings()}<div class="listtools"><label class="searchfield">${icon('search', 16)}<input id="rowQuery" aria-label="Cari data" placeholder="${key === '2/1' ? 'Cari nama atau SKU...' : 'Cari dalam daftar...'}" value="${esc(rowQuery)}"></label>${key === '2/1' ? `<select id="typeFilter" aria-label="Jenis produk"><option value="">Semua jenis</option>${options(['Stok', 'Custom', 'Jasa'], rowType)}</select>` : ''}<select id="statusFilter" aria-label="Filter status"><option value="">Semua status</option>${options([...new Set([...s.flow, ...Object.values(alternatives[key] || {}).flat()])], rowStatus)}</select>${btn('spec', icon('book', 15) + ' Bedah fungsi', 'btn quiet')}</div>${operationBoard(key)}<div id="records">${recordPanels()}</div>${connected(m)}`;
}
function recordPanels() {
  const { s, key } = ctx,
    rows = listRows(),
    product = key === '2/1';
  let r =
    rows.find((v) => v.id === selected) ||
    (product ? rows.find((v) => v.id === 'KCS-DTF') : null) ||
    rows[0];
  selected = r?.id || '';
  let cols = product
    ? ['SKU induk', 'Nama produk', 'Jenis', 'Satuan']
    : s.fields.slice(0, 3).map((f) => f.label);
  return `<div class="split"><section class="panel"><div class="section-head"><h2>${product ? 'Daftar produk' : 'Daftar data'}</h2><span class="count">${rows.length} data</span></div>${rows.length ? `<div class="table-wrap"><table><thead><tr>${product ? '<th><input type="checkbox" id="pickAll" aria-label="Pilih semua produk yang tampil"></th>' : ''}${cols.map((c) => `<th>${esc(c)}</th>`).join('')}<th>Status</th></tr></thead><tbody>${rows.map((v) => `<tr class="${v.id === selected ? 'selected' : ''}" data-row="${esc(v.id)}">${product ? `<td><input type="checkbox" data-pick="${esc(v.id)}" aria-label="Pilih ${esc(v.fields['Nama produk'])}" ${chosenProducts.has(v.id) ? 'checked' : ''}></td>` : ''}${cols.map((c, i) => `<td>${i === 0 ? btn('select', esc(v.fields[c]), 'rowlink', `data-id="${esc(v.id)}"`) : esc(v.fields[c])}</td>`).join('')}<td>${pill(v.status)}</td></tr>`).join('')}</tbody></table></div>${product ? bulkBar(rows) : ''}` : empty('Belum ada data dalam cakupan ini', 'Sesuaikan filter atau tambahkan data untuk cakupan yang dipilih.')}</section>${r ? `<aside class="panel inspector"><div class="section-head"><h2>${product ? 'Detail produk' : 'Ringkasan data'}</h2>${svgBox(ctx.m.icon, 'c' + ctx.m.category)}</div><h3>${esc(recordLabel(s, r))}</h3>${pill(r.status)}<dl>${[...s.fields.slice(1, 7).map((f) => [f.label, r.fields[f.label]]), ['Brand', r.brand], ['Cabang', r.branch]].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v || '—')}</dd></div>`).join('')}</dl>${product ? productInspector(r) : ''}${link(key + '/' + encodeURIComponent(r.id), 'Buka detail lengkap ' + icon('arrow', 16), 'btn primary full')}</aside>` : ''}</div>`;
}
