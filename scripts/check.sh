#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
for script in dist/*.js; do node --check "$script"; done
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
const home = fs.readFileSync('dist/index.html', 'utf8');
const about = fs.readFileSync('dist/about.html', 'utf8');
const bio = page => page.match(/<h2 id="about-title">[\s\S]+?(?=<div class="row">)/)?.[0];
assert(bio(home) && bio(home) === bio(about), 'Keep both bios in sync');
const reels = [...home.matchAll(/href="https:\/\/www\.instagram\.com\/paulriccirealestate\/reel\/([\w-]+)\/"/g)];
assert(reels.length > 0 && reels.length <= 6, 'Expected up to six real estate Reels');
assert.equal(new Set(reels.map(m=>m[1])).size, reels.length, 'Duplicate Instagram Reel');
const covers = [...home.matchAll(/<img src="(reel-\d+\.webp)"/g)];
assert.equal(covers.length, reels.length, 'Each Reel needs its own cover');
for (let i=1; i<=reels.length; i++) {
  const cover = 'reel-' + i + '.webp';
  assert(covers[i-1][1]===cover && fs.statSync('dist/'+cover).size, 'Missing cover '+cover);
}
global.window = {};
require('./dist/builder-data.js');
const builds = window.newBuilds;
const areas = [...home.matchAll(/class="area" data-city="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(builds.map(b=>b.url)).size, builds.length, 'Duplicate builder URL');
for (const b of builds) {
  assert(b.builder && b.community && b.location && b.type && areas.includes(b.area), 'Invalid builder option');
  assert.equal(new URL(b.url).protocol, 'https:');
  assert((b.alsoIn || []).every(area=>areas.includes(area)));
}
for (const area of areas) {
  assert.equal(builds.filter(b=>b.area===area && b.featured).length, 1, 'Expected one featured option in '+area);
}
assert.equal(JSON.parse(fs.readFileSync('vercel.json')).outputDirectory, 'dist');
console.log('JavaScript, local assets, bios, Reel links, '+builds.length+' builder options and static output checked.');
NODE
