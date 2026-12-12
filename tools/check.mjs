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
