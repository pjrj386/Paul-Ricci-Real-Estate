#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
for script in dist/*.js api/*.mjs; do node --check "$script"; done
node <<'NODE'
const fs = require('node:fs');
const assert = require('node:assert/strict');
const pages = fs.readdirSync('dist').filter(file=>file.endsWith('.html'));
const files = [...pages, 'site.css', 'coastal-brief.css'];
const route = JSON.parse(fs.readFileSync('vercel.json')).rewrites.find(r=>r.source==='/coastal-brief');
assert.equal(route.destination, '/coastal-brief.html');
for (const file of files) {
  const contents = fs.readFileSync('dist/' + file, 'utf8');
  if (file.endsWith('.html')) {
    const nav = contents.match(/<nav id="nav">([\s\S]*?)<\/nav>/)?.[1];
    assert.match(nav, />Blog<\/a><a href="\/coastal-brief"(?: aria-current="page")?>Newsletter<\/a>/, file);
    assert.equal(nav.includes('href="/coastal-brief" aria-current="page"'), file === 'coastal-brief.html', file);
    assert.match(contents, /<footer>[\s\S]*<a class="brief-link" href="\/coastal-brief">.*Sign up for The Coastal Brief<\/a>[\s\S]*<\/footer>/, file);
    assert(contents.includes('src="coastal-brief.js"') && contents.includes('href="coastal-brief.css"'), file);
  }
  for (const [, link] of contents.matchAll(/(?:src=|href=|poster=|url\()["']?([^"'\s)]+)/g)) {
    if (/^(?:[a-z]+:|#|\+|\$)/i.test(link)) continue;
    const path = link === route.source ? route.destination.slice(1) : link.split(/[?#]/)[0];
    assert(fs.existsSync('dist/' + path), file + ' references missing ' + path);
  }
}
for (const name of ['home0','home1','home2','home3','area0','area1','area2']) {
  assert(fs.statSync('dist/' + name + '.webp').size > 0);
}
const home = fs.readFileSync('dist/index.html', 'utf8');
const about = fs.readFileSync('dist/about.html', 'utf8');
const signup = fs.readFileSync('dist/coastal-brief.html','utf8');
const base = 'https://www.paulriccirealestate.com';
assert(signup.includes('property="og:url" content="'+base+route.source+'"'));
assert(signup.includes('property="og:image" content="'+base+'/coastal-brief-share.jpg"'));
assert(fs.statSync('dist/coastal-brief-share.jpg').size > 0);
assert(!fs.readdirSync('dist').filter(f=>/\.(html|js|css)$/.test(f)).some(f=>
  /REALTYJUGGLER_PROSPECT_EMAILFEED|GMAIL_APP_PASSWORD/.test(fs.readFileSync('dist/'+f,'utf8'))
), 'Server settings must stay out of the static site');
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
