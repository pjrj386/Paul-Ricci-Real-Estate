#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
node --check dist/site.js
node --check dist/about.js
node <<'NODE'
const fs = require('node:fs');
const assert = require('node:assert/strict');
const files = ['index.html', 'about.html', 'site.css'];
for (const file of files) {
  const contents = fs.readFileSync('dist/' + file, 'utf8');
  for (const [, link] of contents.matchAll(/(?:src=|href=|poster=|url\()["']?([^"'\s)]+)/g)) {
    if (/^(?:[a-z]+:|#|\+|\$)/i.test(link)) continue;
    const path = link.split(/[?#]/)[0];
    assert(fs.existsSync('dist/' + path), file + ' references missing ' + path);
  }
}
for (const name of ['home0','home1','home2','home3','area0','area1','area2']) {
  assert(fs.statSync('dist/' + name + '.webp').size > 0);
}
assert.equal(JSON.parse(fs.readFileSync('vercel.json')).outputDirectory, 'dist');
console.log('JavaScript, local assets and static output checked.');
NODE
