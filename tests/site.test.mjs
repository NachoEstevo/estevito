import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

test('local markup assets and stylesheet references resolve', () => {
  const html = read('index.html');
  for (const [, path] of html.matchAll(/(?:src|href|data-src)="(\.\/[^"?#]+)(?:[?#][^"]*)?"/g)) {
    assert.ok(existsSync(new URL(path, root)), path);
  }
  assert.match(html, /<title>Ignacio Estevo<\/title>/);
  assert.doesNotMatch(html, /class="dialog-close"|class="toolkit"/);
});

test('interaction scripts ship as one deferred bundle in their original order', () => {
  const html = read('index.html');
  const order = ['i18n', 'script', 'social-preview', 'expansions', 'social-details', 'projects', 'activity'];
  assert.deepEqual(
    [...read('site.js').matchAll(/^import '\.\/([\w-]+)\.js';$/gm)].map(match => match[1]),
    order
  );
  assert.match(html, /<script src="\.\/site\.min\.js" defer><\/script>/);
  for (const name of order) assert.doesNotMatch(html, new RegExp(`src="\\./${name}\\.js"`));
  assert.ok(statSync(new URL('site.min.js', root)).size < 70_000);
});

test('the landing shows content directly without a drawing runtime', () => {
  assert.doesNotMatch(read('index.html'), /gen-boot|data-gen-pending|generative\.min/);
  assert.doesNotMatch(read('site.min.js'), /cv:generate/);
  assert.doesNotMatch(read('site.min.css'), /\.t-tig|\.t-gen/);
});

test('only Rely, Atrae and Mira are featured and Kyoto opens from all projects', () => {
  const html = read('index.html');
  const [featured, rest] = html.split('id="more-projects"');
  assert.deepEqual([...featured.matchAll(/data-project="([^"]+)"/g)].map(m => m[1]),
    ['rely', 'atrae', 'mira']);
  assert.match(rest.split('id="experiments-heading"')[0], /data-project="kyoto"/);
  assert.match(featured, /data-social="x"/);
  assert.doesNotMatch(rest, /data-social="x"/);
});

test('Cardo is featured in hackathons and YieldOS remains in all projects', () => {
  const [more, hackathons] = read('index.html').split('id="more-projects"')[1].split('id="experiments-heading"');
  assert.match(more, /data-project="yieldos"/);
  assert.deepEqual([...hackathons.matchAll(/data-project="([^"]+)"/g)].map(m => m[1]),
    ['faro', 'vueltito', 'musa', 'cardo']);
});

test('expanded gallery does not repeat a featured photograph', () => {
  const featured = new Set(
    [...read('index.html').matchAll(/data-story="(\d+)"/g)].map(([, id]) => Number(id))
  );
  const { photos } = JSON.parse(read('data/photos.json'));
  for (const { id } of photos) {
    assert.ok(!featured.has(id), `Featured photo ${id} appears in the expanded gallery`);
  }
});

test('replacement gallery photos have optimized local files and bilingual captions', () => {
  const photos = JSON.parse(read('data/photos.json')).photos;
  assert.equal(new Set(photos.map(photo => photo.id)).size, photos.length);
  for (const photo of photos) {
    assert.ok(photo.caption.es && photo.caption.en);
    assert.ok(photo.width > 0 && photo.height > 0);
    assert.doesNotMatch(photo.caption.es, /Ignacio Estevo/);
  }
  for (const id of [36940515, 36920213, 33259732]) {
    const photo = photos.find(photo => photo.id === id);
    assert.ok(photo, `missing ${id}`);
    assert.match(photo.src, /^\.\/assets\/photos\//);
    assert.ok(statSync(fileURLToPath(new URL(photo.src, root))).size < 80_000);
    assert.ok(statSync(fileURLToPath(new URL(photo.full, root))).size < 350_000);
    assert.notEqual(photo.src, photo.full);
  }
  for (const oldId of [36958112, 36958104, 36958105]) {
    assert.ok(!photos.some(photo => photo.id === oldId));
  }
});

test('profile media stays within the combined 50 KB budget', () => {
  let total = 0;
  for (const network of ['x', 'linkedin']) {
    for (const kind of ['avatar', 'banner']) {
      total += statSync(new URL(`assets/social/${network}-${kind}.webp`, root)).size;
    }
  }
  assert.ok(total < 50_000);
});

test('the Pexels hover uses three lightweight previews', () => {
  const fan = read('index.html').match(/<span class="pexels-preview"[\s\S]*?<\/a>/)[0];
  const previews = [...fan.matchAll(/data-src="([^"]+)"/g)];
  assert.equal(previews.length, 3);
  const bytes = previews.reduce((sum, [, src]) => sum + statSync(new URL(src, root)).size, 0);
  assert.ok(bytes < 40_000);
});

test('responsive project sources exist and retain originals for the reader', () => {
  const html = read('index.html');
  const sets = [...html.matchAll(/srcset="([^"]+)"/g)];
  assert.equal(sets.length, 15);
  for (const [, set] of sets) {
    const sources = set.split(',').map(candidate => candidate.trim().split(/\s+/)[0]);
    assert.equal(sources.length, 2);
    assert.match(sources[0], /-thumb\.webp$/);
    assert.doesNotMatch(sources[1], /-thumb\.webp$/);
    for (const source of sources) assert.ok(existsSync(new URL(source, root)), source);
    assert.ok(statSync(new URL(sources[0], root)).size < statSync(new URL(sources[1], root)).size);
  }
  assert.match(html, /href="\.\/assets\/photo-bellagio.webp"/);
  assert.match(html, /src="\.\/assets\/photo-bellagio-thumb.webp"/);
});
