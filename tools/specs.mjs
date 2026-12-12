import fs from 'node:fs';
import { data, evaluate } from './check.mjs';
const md = (s) =>
  String(s ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\n/g, ' ');
const folder = 'docs/modul';
fs.mkdirSync(folder, { recursive: true });
const slug = (m) =>
  `${String(m.id).padStart(2, '0')}-${m.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '')}.md`;
const { modules, categories, db, references, handoffs } = data;
const business = evaluate('processes'),
  calc = evaluate('Object.fromEntries(Object.entries(calcKeys).map(([k,[name]])=>[k,name]))');
const recordCount = modules.reduce((n, m) => n + m.menus.length, 0),
  fieldCount = modules.flatMap((m) => m.menus.flatMap((s) => s.fields)).length;
const index = [
  '# Peta modul dan spesifikasi PCI ERP',
  '',
  `Lima kategori memuat ${modules.length} modul, ${recordCount} submenu dan ${fieldCount} definisi field inti. Jumlah field dihitung per submenu sehingga field seperti SKU dan nomor dokumen dihitung kembali saat dipakai dalam konteks lain. Field tambahan produk, tarif bertingkat, metadata dan kendali sistem dijelaskan tersendiri.`,
  '',
  '[Model bisnis dan keputusan PCI](BISNIS.md) · [Arsitektur full stack](FULL-STACK.md) · [Buka prototipe](../web/index.html)',
  '',
];
for (let i = 0; i < categories.length; i++) {
  index.push(
    '## ' + categories[i],
    '',
    '| Modul | Kelompok menu | Submenu | Field inti |',
    '|---|---|---:|---:|',
  );
  for (const m of modules.filter((v) => v.category === i)) {
    index.push(
      `| [${String(m.id).padStart(2, '0')} · ${m.name}](modul/${slug(m)}) | ${[...new Set(m.menus.map((s) => s.group))].join(', ')} | ${m.menus.length} | ${m.menus.reduce((n, s) => n + s.fields.length, 0)} |`,
    );
  }
  index.push('');
}
index.push(
  '## Cara membaca satu menu',
  '',
  'Setiap berkas modul memuat masukan dan keluaran, pemilik proses, pengecualian, hubungan lintas modul, kelompok menu, fungsi, data masukan, contoh pengisian, alur status, aturan bisnis, hasil perhitungan dan alih dokumen yang tersedia. Bagian acuan backoffice menautkan kemampuan yang terindeks dengan rancangan ERP. Fungsi yang dirancang dapat melampaui kemampuan kedua backoffice.',
  '',
  '## Pola interaksi bersama',
  '',
  'Daftar mendukung pencarian isi, filter brand, cabang dan status, ekspor CSV dan panel ringkasan. Detail memuat field yang dapat diubah, riwayat, workflow dan spesifikasi. Perubahan disimpan saat pengguna menekan Simpan perubahan atau melakukan aksi status. Tindakan penerusan membuka draf tujuan yang perlu diperiksa dan dilengkapi.',
  '',
  'Brand dan cabang pada semua record wajib berasal dari ruang demo. ID internal membedakan dua record bernama sama. Riwayat mencatat aktor ilustrasi, waktu dan peristiwa. Waktu ditampilkan sebagai WIB.',
  '',
  '## Cakupan acuan backoffice',
  '',
  '99 entri dari MCP MODUL PCI dipetakan ke menu rancangan. Entri dapat berupa halaman utama, detail, pengaturan maupun autentikasi. Beberapa halaman hanya menyediakan nama atau aksi ringkas.',
  '',
  '| Aplikasi | Halaman sumber | Modul / menu tujuan |',
  '|---|---|---|',
);
for (const p of references) {
  const [mi, si] = p.key.split('/').map(Number),
    m = modules[mi - 1],
    s = m.menus[si - 1];
  index.push(
    `| ${p.app.toUpperCase()} | ${md(p.title)} · \`${p.route}\` | [${m.name} / ${s.name}](modul/${slug(m)}#menu-${si}) |`,
  );
}
fs.writeFileSync('docs/MODUL.md', index.join('\n') + '\n');
for (const m of modules) {
  const lines = [
    `# ${String(m.id).padStart(2, '0')} · ${m.name}`,
    '',
    `[Peta seluruh modul](../MODUL.md) · [Ringkasan interaktif](../../web/index.html#/${m.id})`,
    '',
    `**Kategori** ${categories[m.category]}  `,
    `**Penanggung jawab usulan** ${m.owner}`,
    '',
    '| Aspek operasional | Rancangan |',
    '|---|---|',
  ];
  business[m.id - 1].forEach((v, i) =>
    lines.push(`| ${['Masukan', 'Hasil kerja', 'Pemeriksaan', 'Pengecualian'][i]} | ${md(v)} |`),
  );
  lines.push(
    '',
    '**Terhubung ke** ' +
      m.links.map((i) => `[${modules[i - 1].name}](${slug(modules[i - 1])})`).join(' · '),
    '',
    '## Navigasi',
    '',
  );
  for (const s of m.menus) lines.push(`- ${s.group} → [${s.name}](#menu-${s.id})`);
  for (const s of m.menus) {
    const key = m.id + '/' + s.id;
    lines.push(
      '',
      `<a id="menu-${s.id}"></a>`,
      '',
      `## ${String(s.id).padStart(2, '0')} · ${s.name}`,
      '',
      `**${s.group}.** ${s.purpose} [Buka layar](../../web/index.html#/${key})`,
      '',
      `**Alur status** ${s.flow.join(' → ')}  `,
      `**Aturan bisnis yang dirancang** ${s.rule}`,
      '',
      '| Field | Fungsi | Tipe / satuan | Pengisian | Contoh atau pilihan |',
      '|---|---|---|---|---|',
    );
    for (const f of s.fields) {
      const desc = evaluate(
        `fieldMeaning(modules[${m.id - 1}].menus[${s.id - 1}].fields[${s.fields.indexOf(f)}],modules[${m.id - 1}].menus[${s.id - 1}])`,
      );
      lines.push(
        `| ${md(f.label)} | ${md(desc)} | ${f.unit || { select: 'Pilihan', text: 'Teks', number: 'Angka ≥ 0', date: 'Tanggal' }[f.type]} | ${f.required ? 'Wajib' : 'Opsional'} | ${md(f.options?.join(' / ') || f.value || 'Boleh kosong')} |`,
      );
    }
    const worksheet = evaluate('worksheets')[key];
    if (worksheet) {
      lines.push('', '### ' + worksheet[0], '', 'Tab ini menampung beberapa baris dalam satu dokumen. Tambahkan atau hapus baris, lalu simpan perubahan. Kolom bertanda # menerima angka nonnegatif.', '', '**Kolom per baris** ' + worksheet[1].split(',').join(' · '), '', '**Contoh** ' + worksheet[2].split(',').join(' · '));
    }
    const choices = evaluate('alternatives')[key];
    if (choices) {
      lines.push(
        '',
        '**Keputusan alternatif** ' +
          Object.entries(choices)
            .map(([from, to]) => from + ' → ' + to.join(' / '))
            .join(' · ') +
          '. Setiap keputusan mencatat alasan ke riwayat.',
      );
    }
    if (calc[key])
      lines.push(
        '',
        `**Hasil perhitungan interaktif** ${calc[key]}. Nilai diperbarui saat field sumber berubah.`,
      );
    if (key === '2/1')
      lines.push(
        '',
        '### Detail khusus produk',
        '',
        '| Tab | Field dan aksi |',
        '|---|---|',
        '| Informasi produk | Brand/cabang pemilik dan ketersediaan, satuan beli/stok/jual pada menu satuan, faktor konversi, minimum order, dokumen katalog, lampirkan foto/PDF, arsip |',
        '| Varian | Bahan, teknik, warna, ukuran, sisi dan area cetak. Buat kombinasi dari daftar pilihan lalu simpan SKU turunan |',
        '| Harga | Telusuri daftar harga yang mengacu ke produk atau siapkan draf tarif baru |',
        '| Pemenuhan | Internal/vendor/kombinasi, komponen vendor, tahap internal, waktu standar, kewajiban desain dan approval, harga per varian |',
        '| Riwayat | Urutan perubahan, waktu dan aktor demo |',
        '',
        'Daftar produk juga memuat edit cepat, pilih beberapa produk, terapkan kategori/ketersediaan/arsip, ekspor hasil filter dan impor CSV dengan pratinjau serta deteksi SKU ganda.',
      );
    if (key === '2/5')
      lines.push(
        '',
        '### Detail simulasi harga',
        '',
        'Batas awal tiap tier bilangan bulat, dimulai dari 1 dan meningkat. Satu tier berlaku pada seluruh kuantitas pesanan. Periksa harga kontrak aktif sesuai SKU, pelanggan, periode, brand dan cabang; bila tidak cocok gunakan tier daftar terpilih. Field tambahan meliputi kuantitas simulasi, pelanggan, tanggal penawaran, diskon, biaya tambahan, HPP per unit, margin minimum dan batas diskon.',
        '',
        'Total sebelum pajak = jumlah × harga terpilih × (1 − diskon/100) + biaya tambahan; dibulatkan ke rupiah. Margin = laba kotor / penjualan bersih. Markup = laba kotor / HPP. Versi disetujui dengan simulasi yang memenuhi batas dapat menjadi draf quotation. Perubahan tarif memulai revisi.',
      );
    if (handoffs[key]) {
      lines.push('', '### Penerusan dokumen', '');
      for (const [dest, title, gate, map] of handoffs[key]) {
        const [mi, si] = dest.split('/').map(Number);
        lines.push(
          `- **${title}.** Setelah status ${gate} tersimpan, buka draf ${modules[mi - 1].menus[si - 1].name}. ${
            Object.keys(map).length
              ? 'Mapping ' +
                Object.entries(map)
                  .map(([to, from]) => from + ' → ' + to)
                  .join(', ') +
                '.'
              : 'Nilai turunan dihitung dari rincian sumber.'
          } Brand, cabang dan referensi sumber dibawa ke tujuan.`,
        );
      }
    }
    const refs = references.filter((p) => p.key === key);
    if (refs.length) {
      lines.push('', '### Acuan backoffice PCI', '');
      for (const p of refs) {
        lines.push(`**${p.app.toUpperCase()} · ${md(p.title)}** · \`${p.route}\``, '');
        for (const [section, vals] of Object.entries(p.sections))
          lines.push(`- **${md(section)}** ${vals.map(md).join(' · ')}`);
        if (!Object.keys(p.sections).length)
          lines.push('Indeks sumber menyediakan identitas halaman.');
        lines.push('');
      }
    }
  }
  fs.writeFileSync(folder + '/' + slug(m), lines.join('\n') + '\n');
}
console.log('Spesifikasi 20 modul ditulis ke docs/.');
