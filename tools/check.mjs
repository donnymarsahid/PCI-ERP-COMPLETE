import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const box = vm.createContext({
  console,
  structuredClone,
  Intl,
  crypto,
  atob,
  document: { querySelector: () => null },
  location: { hash: '' },
});
const html = fs.readFileSync('web/index.html', 'utf8');
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  const code = fs.readFileSync('web/' + file, 'utf8');
  new vm.Script(code, { filename: file });
  if (file !== 'actions.js') vm.runInContext(code, box, { filename: file });
}
const evaluate = (code) => vm.runInContext(code, box);
const data = evaluate('({modules,categories,references,db,handoffs,overviewMetrics})');
assert.equal(data.modules.length, 20);
assert.deepEqual(
  Array.from(data.categories, (_, i) => data.modules.filter((m) => m.category === i).length),
  [4, 5, 4, 3, 4],
);
assert.equal(data.modules[1].menus.length, 12);
assert.equal(data.modules[2].menus.length, 12);
let menus = 0,
  fields = 0;
for (const m of data.modules) {
  for (const s of m.menus) {
    menus++;
    fields += s.fields.length;
    const key = m.id + '/' + s.id;
    assert(new Set(s.fields.map((f) => f.label)).size === s.fields.length, key);
    evaluate("location.hash='#/" + key + "';ctx=context()");
    assert(evaluate('listView().includes(esc(ctx.s.name))'), key);
    for (const r of data.db[key]) {
      box.sample = r;
      assert.equal(evaluate('validation(sample,ctx.key)'), '', key);
      evaluate("location.hash='#/" + key + "/'+sample.id;ctx=context()");
      assert(evaluate('detailView()').includes('Simpan perubahan'), key);
      assert(evaluate('specPane()').includes('Kamus field'));
    }
  }
  for (const [id] of data.overviewMetrics[m.id - 1]) assert(m.menus[id - 1], m.name);
}
for (const [key, flows] of Object.entries(data.handoffs)) {
  const menu = (k) => {
    const [m, s] = k.split('/');
    return data.modules[m - 1].menus[s - 1];
  };
  for (const [dest, , status, map] of flows) {
    assert(menu(key).flow.includes(status), key);
    for (const [to, from] of Object.entries(map)) {
      assert(
        menu(key).fields.some((f) => f.label === from),
        key + ' ' + from,
      );
      assert(
        menu(dest).fields.some((f) => f.label === to),
        dest + ' ' + to,
      );
    }
  }
}
assert(data.references.every((p) => data.db[p.key]));
assert.equal(evaluate('domain.quote_total(10,25000,0,0)'), 250000);
// Kalkulator Cetak (2/9) mengikuti rumus kalkulator e-commerce.
box.print = Object.fromEntries(data.modules[1].menus[8].fields.map((f) => [f.label, f.value]));
const quote = (patch) => evaluate('printQuote({...print,...' + JSON.stringify(patch) + '})');
let q = quote({});
assert.equal(q.digital.total, 1050000);
assert.equal(q.offset.machine, 'Ofset GTO 52');
assert.equal(q.offset.sheets, 300);
assert.equal(q.offset.planos, 75);
assert.equal(q.chosen.type, 'Ofset');
assert.equal(q.total, 516000);
assert.equal(q.weight, 4677.75);
q = quote({ Jumlah: '5000', Finishing: 'Laminasi doff + lipat', 'Nilai lipat cm': '21', 'Sisi cetak': '2 sisi' });
assert.equal(q.digital.total, 22977275);
assert.equal(q.chosen.finishing.lines[1].cost, 210000);
assert.equal(q.total, 4508381);
assert.equal(quote({ 'Jenis formula': 'Indoor/Outdoor', 'Panjang cm': '200', 'Lebar cm': '100', Jumlah: '2' }).total, 88000);
assert.equal(quote({ 'Jenis formula': 'Produk jadi', 'Harga satuan produk jadi': '15000', Jumlah: '10' }).total, 150000);
assert(quote({ 'Panjang cm': '200' }).error);
assert(quote({ Finishing: 'Lipat' }).error);
console.log(
  JSON.stringify(
    {
      modules: 20,
      categories: 5,
      menus,
      fields,
      backoffice: data.references.length,
      transfers: Object.values(data.handoffs).flat().length,
    },
    null,
    2,
  ),
);
export { data, evaluate };
