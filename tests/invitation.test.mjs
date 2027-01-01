import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const script = readFileSync(new URL('../dist/coastal-brief.js', import.meta.url), 'utf8');
const day = 86_400_000;

// Drive the actual invitation script with a virtual clock, without mail or a browser.
function visit({local = {}, session = {}, start = 0, cookie = '', landing = false} = {}) {
  const storage = obj => ({
    getItem: key => obj[key] ?? null,
    setItem: (key, value) => { obj[key] = value; }
  });
  let now = start;
  const timers = new Map();
  const events = {};
  const on = (key, fn) => { events[key] = fn; };
  const form = {querySelector: () => ({}), addEventListener:on};
  const panel = {querySelector: key => key === 'h1' ? {childNodes:[], replaceWith(){}} : form};
  const dialog = {
    addEventListener:on, setAttribute(){}, append(){}, querySelector:() => ({}),
    showModal() { this.open = true; }, remove() { this.open = false; }, open:false
  };
  const document = {
    cookie, hidden:false, hasFocus:() => true, addEventListener:on,
    querySelector: key => key.includes('.brief-page') ? (landing ? panel : null) : document.busy,
    createElement:() => dialog, body:{append(){}}
  };
  runInNewContext(script, {
    window:{HTMLDialogElement:true, addEventListener:on}, document,
    localStorage:storage(local), sessionStorage:storage(session),
    performance:{now:() => now}, Date:{now:() => now},
    setTimeout(fn, ms) { timers.set(fn, now + ms); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
    async fetch(url) {
      assert.equal(url, '/coastal-brief.html');
      return {ok:true, text:async () => ''};
    },
    DOMParser:class { parseFromString() { return {querySelector:() => panel}; } }
  });
  async function advance(ms) {
    const end = now + ms;
    while (timers.size) {
      const [fn, when] = [...timers].sort((a,b) => a[1]-b[1])[0];
      if (when > end) break;
      timers.delete(fn);
      now = when;
      await fn();
    }
    now = end;
  }
  return {events, advance, dialog, document, local, session};
}

test('counts foreground time across pages and pauses while hidden', async () => {
  const first = visit();
  await first.advance(3000);
  first.events.pagehide();
  const next = visit({session:first.session});
  await next.advance(2000);
  next.document.hidden = true;
  next.events.visibilitychange();
  await next.advance(90000);
  next.document.hidden = false;
  next.events.visibilitychange();
  await next.advance(2999);
  assert.equal(next.dialog.open, false);
  await next.advance(1);
  assert.equal(next.dialog.open, true);
});

test('one showing per visit, dismissal lasts 30 days across visits', async () => {
  const first = visit();
  await first.advance(8000);
  assert.equal(first.dialog.open, true);
  const sameVisit = visit({session:first.session});
  const otherTab = visit({cookie:first.document.cookie});
  first.events.close();
  const before = visit({start:29*day, local:first.local});
  const after = visit({start:31*day, local:first.local});
  for (const page of [sameVisit, otherTab, before, after]) await page.advance(9000);
  assert.deepEqual([sameVisit, otherTab, before, after].map(v=>v.dialog.open), [false,false,false,true]);
});

test('skips subscribers, landing page, open dialog and partially edited forms', async () => {
  const subscribed = visit({local:{'brief.subscribed':'1'}, start:3650*day});
  const landing = visit({landing:true});
  const busy = visit();
  busy.document.busy = true;
  const edited = visit();
  edited.events.input({target:{closest:()=>true}});
  for (const page of [subscribed, landing, busy, edited]) {
    await page.advance(20000);
    assert.equal(page.dialog.open, false);
  }
});
