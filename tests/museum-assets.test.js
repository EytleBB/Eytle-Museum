const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

test('all museum materials, textures, models and music exist and are non-empty', () => {
  const required = [
    'images/museum/brushed.webp',
    'images/museum/granite-surface.webp',
    'images/museum/granite.webp',
    'images/museum/lime-surface.webp',
    'images/museum/lime.webp',
    'images/museum/pebbles.webp',
    'images/museum/walnut-surface.webp',
    'images/museum/walnut.webp',
    'images/textures/gallery-carpet-celestial.png',
    'images/textures/gallery-floor-microcement.png',
    'images/textures/gallery-frame-wood.png',
    'images/textures/gallery-trim-vault.png',
    'images/textures/gallery-wall-plaster.png',
    'models/classic-knife-v6-right-hand.glb',
    'models/rock-speaker.glb',
    'audio/museum.mp3',
  ];

  for (const rel of required) {
    const target = path.join(root, rel);
    assert.ok(fs.existsSync(target), `missing museum asset: ${rel}`);
    assert.ok(fs.statSync(target).size > 0, `empty museum asset: ${rel}`);
  }
});

test('when server photo backup directories are present, indexes and previews are consistent', () => {
  const galleryIndex = path.join(root, 'images', 'gallery', 'index.json');
  const previewIndex = path.join(root, 'images', 'gallery-preview', 'index.json');
  if (!fs.existsSync(galleryIndex) && !fs.existsSync(previewIndex)) return;

  assert.ok(fs.existsSync(galleryIndex), 'missing images/gallery/index.json');
  assert.ok(fs.existsSync(previewIndex), 'missing images/gallery-preview/index.json');
  const filenames = JSON.parse(fs.readFileSync(galleryIndex, 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(previewIndex, 'utf8'));
  assert.equal(manifest.version, 1);
  assert.deepEqual(Object.keys(manifest.items), filenames);

  for (const filename of filenames) {
    const item = manifest.items[filename];
    const originalPath = path.join(root, 'images', 'gallery', filename);
    const previewPath = path.join(root, 'images', 'gallery-preview', item.preview);
    assert.ok(fs.existsSync(originalPath), `missing original ${filename}`);
    assert.ok(fs.existsSync(previewPath), `missing preview ${item.preview}`);
    assert.equal(item.sourceBytes, fs.statSync(originalPath).size);
    assert.equal(item.previewBytes, fs.statSync(previewPath).size);
  }
});
