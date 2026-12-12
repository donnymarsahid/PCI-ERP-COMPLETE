/* Jalankan dengan PLAYWRIGHT_PATH dan BROWSER_PATH jika memakai instalasi portabel. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.BROWSER_PATH || undefined,
    headless: true,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const url = process.env.PCI_TEST_URL || pathToFileURL(path.resolve('web/index.html')).href;
    const visit = async (k) => {
      await page.goto(url + '#/' + k);
      await page.locator('main h1').first().waitFor();
    };
    await visit('');
    await page.locator('.mod-card').first().waitFor();
    assert.equal(await page.locator('.mod-card').count(), 20);
    if (process.env.PCI_SCREENSHOT) await page.screenshot({ path: process.env.PCI_SCREENSHOT });
    await page.locator('.cat-tabs button').nth(2).click();
    assert.equal(await page.locator('.mod-card').count(), 5);
    await visit('2');
    assert.equal(await page.locator('.menu-card').count(), 12);
    await visit('2/1');
    await page.getByRole('link', { name: 'Buka detail lengkap' }).click();
    await page.getByRole('tab', { name: 'Varian', exact: true }).click();
    await page.getByRole('button', { name: 'Buat kombinasi' }).click();
    assert.equal(await page.locator('#editor tbody tr').count(), 12);
    await page.getByRole('button', { name: 'Simpan perubahan' }).click();
    await page.waitForFunction(
      () => document.querySelector('#toast').textContent === 'Perubahan disimpan',
    );
    await page.reload();
    await page.getByRole('tab', { name: 'Varian', exact: true }).click();
    assert.equal(await page.locator('#editor tbody tr').count(), 12);
    await visit('2/5/contoh');
    await page.locator('#sim-qty').waitFor();
    assert((await page.locator('#simulation').innerText()).includes('250.000'));
    await page.locator('#sim-qty').fill('50');
    assert((await page.locator('#simulation').innerText()).includes('1.150.000'));
    await page.getByRole('button', { name: 'Ajukan persetujuan' }).click();
    await page.getByRole('button', { name: 'Setujui versi harga' }).click();
    await page.getByRole('button', { name: 'Buat draf penawaran' }).click();
    await page.waitForFunction(() =>
      document.querySelector('#toast').textContent.includes('melampaui batas'),
    );
    await page.locator('#sim-qty').fill('10');
    await page.getByRole('button', { name: 'Buat draf penawaran' }).click();
    await page.waitForURL((u) => u.hash === '#/4/2/baru');
    assert.equal(await page.locator('[data-field="Nilai"]').inputValue(), '250000');
    await visit('12/3/contoh');
    await page.getByRole('tab', { name: 'Alur kerja' }).click();
    await page.getByRole('button', { name: 'Lanjut ke Diperiksa' }).click();
    await page.getByRole('button', { name: 'Lanjut ke Ditutup' }).click();
    await page.getByRole('button', { name: 'Lepaskan hasil lolos' }).click();
    await page.waitForURL((u) => u.hash === '#/12/6/baru');
    assert.equal(await page.locator('[data-field="Jumlah dilepas"]').inputValue(), '48');
    await page.locator('[data-field="Batch"]').fill('BT-TEST');
    await page.locator('[data-field="Penerima"]').fill('Packing');
    await page.locator('[data-field="Jumlah dilepas"]').fill('49');
    await page.getByRole('button', { name: 'Simpan perubahan' }).click();
    await page.waitForFunction(() =>
      document.querySelector('#toast').textContent.includes('melampaui'),
    );
    await page.locator('[data-field="Jumlah dilepas"]').fill('48');
    await page.getByRole('button', { name: 'Simpan perubahan' }).click();
    await page.waitForURL((u) => !u.hash.endsWith('baru'));
    await visit('4/1/order-0');
    await page.getByRole('tab', {name:'Alokasi pemenuhan'}).click();
    await page.getByRole('button', {name:'Tambah baris'}).click();
    for (const [field, value] of Object.entries({'SKU varian':'DTF-MTR','Cabang pelaksana':'Bungur',Gudang:'BG',Metode:'Internal',Jumlah:'10'})) {
      await page.locator('[data-column="'+field+'"]').fill(value);
    }
    await page.getByRole('button', {name:'Simpan perubahan'}).click();
    await page.waitForFunction(()=>document.querySelector('#toast').textContent==='Perubahan disimpan');
    await page.reload();
    await page.getByRole('tab', {name:'Alokasi pemenuhan'}).click();
    assert.equal(await page.locator('[data-column="Jumlah"]').inputValue(),'10');
    await visit('2/1');
    await page.locator('[data-pick="SPB-HLS"]').check();
    await page.getByRole('button', {name:'Kategori',exact:true}).click();
    await page.locator('#bulkCategory').fill('Tas / Pengujian');
    await page.getByRole('button', {name:'Terapkan'}).click();
    await page.waitForFunction(()=>!document.querySelector('dialog').open);
    await visit('2/1/SPB-HLS');
    assert.equal(await page.locator('[data-field="Kategori"]').inputValue(),'Tas / Pengujian');
    await visit('4/2/contoh');
    await page.getByRole('tab',{name:'Alur kerja'}).click();
    await page.getByRole('button',{name:'Lanjut ke Dikirim'}).click();
    await page.getByRole('button',{name:'Ditolak',exact:true}).click();
    await page.locator('#decisionReason').fill('Revisi anggaran pelanggan');
    await page.getByRole('button',{name:'Simpan keputusan'}).click();
    await page.waitForFunction(()=>!document.querySelector('dialog').open);
    await page.getByRole('tab',{name:'Riwayat'}).click();
    assert((await page.locator('.timeline').innerText()).includes('Revisi anggaran pelanggan'));
    await visit('6/3');
    await page.getByRole('button', { name: 'Majukan INV-0128' }).click();
    await page.waitForFunction(() =>
      document
        .querySelector('.queue-grid>div:nth-child(2) .queue-row')
        .textContent.includes('INV-0128'),
    );
    await visit('');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.mobile-toggle').click();
    await page.locator('#sidebar .side-link').filter({ hasText: 'Keuangan' }).click();
    assert.equal(await page.locator('.mod-card').count(), 3);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log(
      'Browser OK · navigasi, penyimpanan, varian, simulasi, approval, alih dokumen, QC, antrean, seluler.',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
