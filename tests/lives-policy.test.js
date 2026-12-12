import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('Lives and Knock policy is consistent across player guides', async () => {
  const lives = await read('wiki/artikel/nyawa-reentry.html');
  const rules = await read('wiki/artikel/aturan-server.html');
  const beginner = await read('wiki/artikel/mulai-bermain.html');
  const home = await read('index.html');

  for (const source of [lives, rules, beginner, home]) {
    assert.ok(source.includes('8 nyawa'), 'Member starting lives must be shown');
    assert.ok(source.includes('10 nyawa'), 'VIP/VIP+ starting lives must be shown');
  }
  assert.ok(lives.includes('Mining Fatigue I'));
  assert.ok(lives.includes('Hunger I'));
  assert.ok(lives.includes('Slowness I'));
  assert.ok(lives.includes('tidak dapat berpindah zona'));
  assert.ok(rules.includes('Knock Mode'));
});

test('One re-entry ticket restores rank starting lives instead of granting 3 or 5 lives', async () => {
  const catalog = await read('functions/_lib/catalog.js');
  const browser = await read('assets/js/store-config.js');
  const schema = await read('functions/_lib/store-schema.js');
  const form = await read('store/form.html');
  const ticket = await read('store/ticket.html');
  const lives = await read('wiki/artikel/nyawa-reentry.html');
  const rules = await read('wiki/artikel/aturan-server.html');
  const homepage = await read('index.html');

  for (const source of [catalog, browser, form, ticket, lives, rules, homepage]) {
    assert.ok(
      source.includes('set awal') || source.includes('set awal rank') || source.includes('jumlah nyawa'),
      'Re-entry rule must describe restoration to the starting life count'
    );
    assert.ok(!source.includes('5 nyawa per tiket'), 'Old VIP+ ticket life bonus must be removed');
    assert.ok(!source.includes('3 nyawa untuk Member'), 'Old Member ticket life grant must be removed');
  }

  const seedStart = schema.indexOf('const products = [');
  const seedEnd = schema.indexOf('\n      ];', seedStart);
  const productSeeds = schema.slice(seedStart, seedEnd);
  assert.ok(!productSeeds.includes('5 nyawa per tiket'));
  assert.ok(!productSeeds.includes('3 nyawa untuk Member'));
  assert.ok(form.includes('Member 8'));
  assert.ok(ticket.includes('VIP/VIP+ 10'));
  assert.ok(lives.includes('Member 8'));
  assert.ok(lives.includes('VIP/VIP+ 10'));
});

test('Admin ticket completion prompts for the correct manual life restoration', async () => {
  const admin = await read('admin/index.html');
  const adminJs = await read('assets/js/admin.js');
  const statusApi = await read('functions/api/admin/ticket-status.js');

  assert.ok(admin.includes('Member 8'));
  assert.ok(admin.includes('VIP/VIP+ 10'));
  assert.ok(adminJs.includes('Member 8'));
  assert.ok(adminJs.includes('VIP/VIP+ 10'));
  assert.ok(statusApi.toLowerCase().includes('nyawa kamu sudah dipulihkan ke set awal'));
});

test('Owner-selected VIP+ and Custom Rank catalogue prices stay unchanged', async () => {
  const browser = await read('assets/js/store-config.js');
  const server = await read('functions/_lib/catalog.js');
  const schema = await read('functions/_lib/store-schema.js');
  const home = await read('index.html');

  assert.ok(browser.includes("id: 'VIP_PLUS', name: 'VIP+', price: 45000"));
  assert.ok(browser.includes("id: 'CUSTOM_RANK', name: 'Custom Rank', price: 7500"));
  assert.ok(server.includes("VIP_PLUS: { name: 'VIP+', price: 45000"));
  assert.ok(server.includes("CUSTOM_RANK: { name: 'Custom Rank', price: 7500"));
  assert.ok(schema.includes("['VIP_PLUS','VIP+',45000"));
  assert.ok(schema.includes("['CUSTOM_RANK','Custom Rank',7500"));
  assert.ok(home.includes('Rp45.000'));
  assert.ok(home.includes('Rp7.500'));
  assert.ok(!schema.includes('catalog-vip-price-v2'));
  assert.ok(!schema.includes('UPDATE store_products SET price='));
});

test('D1 re-entry product descriptions migrate only the untouched default rows', async () => {
  const schema = await read('functions/_lib/store-schema.js');

  assert.ok(schema.includes('reentry-start-lives-v2'));
  assert.ok(schema.includes("['REENTRY_1','Paket satu tiket masuk kembali']"));
  assert.ok(schema.includes("['REENTRY_2','Paket dua tiket masuk kembali']"));
  assert.ok(schema.includes("['REENTRY_3','Paket tiga tiket masuk kembali']"));
  assert.ok(schema.includes("activeStep = 'catalog-vip-lives-v2'"));
  assert.ok(schema.includes("WHERE id='VIP_PLUS' AND description=? AND note=?"));
  assert.ok(schema.includes('WHERE id=? AND description=? AND note=?'));
  assert.ok(schema.includes('Tiket diproses manual sesuai aturan season SLF.'));
  assert.ok(!/DROP\\s+TABLE/i.test(schema));
});
