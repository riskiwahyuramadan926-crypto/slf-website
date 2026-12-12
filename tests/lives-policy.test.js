import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('Lives and Knock policy is documented consistently in the player guide and homepage', async () => {
  const lives = await read('wiki/artikel/nyawa-reentry.html');
  const rules = await read('wiki/artikel/aturan-server.html');
  const beginner = await read('wiki/artikel/mulai-bermain.html');
  const home = await read('index.html');

  for (const source of [lives, rules, beginner, home]) {
    assert.match(source, /Member[^<]{0,100}8 nyawa|8 nyawa[^<]{0,100}Member/i);
    assert.match(source, /VIP(?:\\+)?[^<]{0,100}10 nyawa|10 nyawa[^<]{0,100}VIP/i);
  }

  assert.match(lives, /Knock[\\s\\S]*?5 nyawa[\\s\\S]*?Mining Fatigue I[\\s\\S]*?Hunger I[\\s\\S]*?Slowness I/i);
  assert.match(lives, /tidak dapat berpindah zona|tidak bisa berpindah zona/i);
  assert.match(rules, /Knock[\\s\\S]*?Mining Fatigue I[\\s\\S]*?Hunger I[\\s\\S]*?Slowness I/i);
});

test('VIP+ and Custom Rank catalogue prices match the current SLF D1 catalogue', async () => {
  const browserCatalog = await read('assets/js/store-config.js');
  const serverCatalog = await read('functions/_lib/catalog.js');
  const schema = await read('functions/_lib/store-schema.js');
  const homepage = await read('index.html');

  assert.match(browserCatalog, /id: 'VIP_PLUS',[\\s\\S]*?price: 45000/);
  assert.match(browserCatalog, /id: 'CUSTOM_RANK',[\\s\\S]*?price: 7500/);
  assert.match(serverCatalog, /VIP_PLUS:[\\s\\S]*?price: 45000/);
  assert.match(serverCatalog, /CUSTOM_RANK:[\\s\\S]*?price: 7500/);
  assert.match(schema, /\\['VIP_PLUS','VIP\\+',45000/);
  assert.match(schema, /\\['CUSTOM_RANK','Custom Rank',7500/);
  assert.doesNotMatch(schema, /catalog-vip-price-v2|UPDATE store_products SET price=/);
  assert.match(homepage, /Rp45\\.000/);
  assert.match(homepage, /Rp7\\.500/);
  assert.doesNotMatch(schema, /DROP\\s+TABLE/i);
});

test('D1 Wiki book summaries are migrated safely without overwriting edited article bodies', async () => {
  const schema = await read('functions/_lib/wiki-schema.js');

  assert.match(schema, /wiki_migrations/);
  assert.match(schema, /lives-knock-v2/);
  assert.match(schema, /legacy-nyawa-reentry/);
  assert.match(schema, /legacy-aturan-server/);
  assert.match(schema, /UPDATE wiki_chapters SET summary/);
  assert.doesNotMatch(schema, /DROP\\s+TABLE/i);
});
