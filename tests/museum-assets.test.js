const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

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

test('exhibition photos are excluded from repository tracking', () => {
  const tracked = execFileSync('git', ['-C', root, 'ls-files', '--', 'images/gallery', 'images/gallery-preview'], {
    encoding: 'utf8',
  }).trim();
  assert.equal(tracked, '', 'gallery photos must live only on the server, never in Git');
});
