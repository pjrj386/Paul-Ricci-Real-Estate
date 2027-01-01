import assert from 'node:assert/strict';
import { test } from 'node:test';
import nodemailer from 'nodemailer';
import signup from '../api/coastal-brief.mjs';

// No real credentials or outbound connections, even if the caller has an .env.
const destination = 'inbox@example.invalid';
const sender = 'sender@example.invalid';
process.env.REALTYJUGGLER_PROSPECT_EMAILFEED = destination;
process.env.GMAIL_USER = sender;
process.env.GMAIL_APP_PASSWORD = 'test only';
const origin = 'https://example.invalid';
let client = 0;
async function submit(data, expected, headers = {}, method = 'POST') {
  const response = await signup.fetch(new Request(origin + '/api/coastal-brief', {
    method,
    headers: {origin, 'content-type': 'application/json', 'x-vercel-forwarded-for': '192.0.2.' + ++client, ...headers},
    body: method === 'POST' ? (typeof data === 'string' ? data : JSON.stringify({website:'', ...data})) : undefined
  }));
  assert.equal(response.status, expected);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), {ok:expected === 200});
}

const messages = [];
const spool = nodemailer.createTransport({streamTransport:true, buffer:true});
let reject = false;
nodemailer.createTransport = options => {
  assert.equal(options.host, 'smtp.gmail.com');
  assert.equal(options.secure, true);
  assert.equal(options.logger, false);
  assert.equal(options.debug, false);
  return {
    async sendMail(message) {
      messages.push(message);
      if (reject) throw new Error('Rejected ' + destination);
      const mime = (await spool.sendMail(message)).message.toString();
      assert.match(mime, /Content-Type: text\/plain/);
      assert(!mime.includes('text/html'));
      return {accepted:[destination]};
    }
  };
};

test('only the configured feed receives the requested plain-text fields, once', async () => {
  const data = {firstName:" Zoë ", lastName:"O’Neil-Smith", email:'reader+brief@example.org'};
  await Promise.all([submit(data, 200), submit(data, 200)]);
  await submit({...data, email:'READER+brief@example.org'}, 200);
  assert.equal(messages.length, 1);
  const message = messages[0];
  assert.equal(message.from, sender);
  assert.equal(message.to, destination);
  assert.equal(message.subject, 'The Coastal Brief signup');
  assert.equal(message.html, undefined);
  const lines = message.text.split('\n');
  const prefix = 'SourceDescription: The Coastal Brief, every two weeks, ';
  assert.deepEqual(lines, ["First Name: Zoë", "Last Name: O’Neil-Smith",
    'Email: reader+brief@example.org', 'Source: Paul Ricci Real Estate Website',
    prefix + new Date(lines[4].slice(prefix.length)).toISOString(), 'Category: Email Subscriber']);
});

test('blank or missing names are omitted independently', async () => {
  await submit({email:'a@example.org', firstName:'  '}, 200);
  assert(messages.at(-1).text.startsWith('Email: a@example.org\nSource: '));
  await submit({email:'b@example.org', lastName:'吴'}, 200);
  assert(messages.at(-1).text.startsWith('Last Name: 吴\nEmail: '));
  await submit({email:'c@example.org', firstName:'Mary Ann'}, 200);
  assert(messages.at(-1).text.startsWith('First Name: Mary Ann\nEmail: '));
});

test('no delivery on bad origin, format, input, bot trap or missing settings', async () => {
  const count = messages.length;
  const data = {email:'validation@example.org'};
  await submit(data, 405, {}, 'GET');
  await submit(data, 403, {origin:'https://foreign.invalid'});
  await submit(data, 403, {'sec-fetch-site':'cross-site'});
  await submit(data, 415, {'content-type':'text/plain'});
  await submit('x'.repeat(2049), 413);
  for (const invalid of ['{','null','[]', {}, {email:'bad@address'}, {email:'a..b@example.org'},
      {email:'a@b.co\nCategory: Other'}, {email:['a@b.co']}, {...data, firstName:'a'.repeat(81)},
      {...data, lastName:'Mary\r\nPhone:123'}, {...data, firstName:'A\u2028B'},
      {...data, website:'spam'}, {...data, to:sender}, {...data, category:'Other'}]) {
    await submit(invalid, 400);
  }
  delete process.env.REALTYJUGGLER_PROSPECT_EMAILFEED;
  await submit(data, 503);
  process.env.REALTYJUGGLER_PROSPECT_EMAILFEED = destination;
  assert.equal(messages.length, count);
});

test('mail failures stay private and can be retried', async () => {
  const data = {email:'retry@example.org'};
  reject = true;
  await submit(data, 502);
  reject = false;
  await submit(data, 200);
});

test('throttles repeated requests from the same client', async () => {
  const headers = {'x-vercel-forwarded-for':'192.0.2.220'};
  for (let i=0; i<6; i++) await submit({}, 400, headers);
  await submit({email:'limited@example.org'}, 429, headers);
});
