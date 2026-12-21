import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { createHash, randomUUID } from 'node:crypto';

function loadHandler(fetchMock) {
  const source = fs.readFileSync('src/app/api/contact/route.ts', 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const exports = {};
  const context = {
    exports,
    require(id) {
      if (id === 'next/server') return { NextResponse: { json: (body, options) => Response.json(body, options) } };
      if (id === 'node:crypto') return { createHash, randomUUID };
      throw new Error(`Unexpected import: ${id}`);
    },
    process: { env: { BREVO_API_KEY: 'simulated-key' } },
    fetch: fetchMock,
    Response,
    TextEncoder,
  };
  vm.runInNewContext(code, context);
  return exports.POST;
}

const input = { name: 'Test', email: 'test@example.com', message: 'Message de test', privacyAcknowledged: true, companyWebsite: '', requestId: randomUUID() };
const request = (data = input) => new Request('http://localhost/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
const response = (status, body = {}) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

test('succès : la confirmation suit l’acceptation du message pour GregoDev', async () => {
  const calls = [];
  const post = loadHandler(async (url, options) => {
    calls.push(JSON.parse(options.body));
    return response(201);
  });
  const result = await post(request());
  assert.equal((await result.json()).status, 'sent');
  assert.equal(calls.length, 2);
  assert.equal(calls[0].to[0].email, 'contact@gregodev.com');
  assert.equal(calls[1].to[0].email, input.email);
  assert.equal(calls[0].headers.idempotencyKey, input.requestId);
  assert.notEqual(calls[0].headers.idempotencyKey, calls[1].headers.idempotencyKey);
});

test('refus : aucune confirmation et même clé lors d’une nouvelle tentative', async () => {
  const calls = [];
  const post = loadHandler(async (url, options) => {
    calls.push(JSON.parse(options.body));
    return response(400, { code: 'invalid_parameter' });
  });
  for (let i = 0; i < 2; i++) {
    const result = await post(request());
    assert.equal(result.status, 502);
    assert.equal((await result.json()).status, 'rejected');
  }
  assert.equal(calls.length, 2);
  assert.equal(calls[0].headers.idempotencyKey, calls[1].headers.idempotencyKey);
  assert.ok(calls.every(call => call.to[0].email === 'contact@gregodev.com'));
});

test('envoi partiel : demande acceptée, confirmation refusée', async () => {
  const calls = [];
  const post = loadHandler(async (url, options) => {
    calls.push(JSON.parse(options.body));
    return calls.length === 1 ? response(201) : response(400, { code: 'invalid_parameter' });
  });
  const result = await post(request());
  assert.equal(result.status, 200);
  assert.equal((await result.json()).status, 'partial');
  assert.equal(calls.length, 2);
});

test('confirmation incertaine après acceptation : état partiel', async () => {
  let calls = 0;
  const post = loadHandler(async () => {
    if (++calls === 1) return response(201);
    throw new Error('network');
  });
  const result = await post(request());
  assert.equal((await result.json()).status, 'partial');
  assert.equal(calls, 2);
});

test('résultat réseau incertain : aucune confirmation envoyée', async () => {
  let calls = 0;
  const post = loadHandler(async () => { calls++; throw new Error('network'); });
  const result = await post(request());
  assert.equal((await result.json()).status, 'unknown');
  assert.equal(calls, 1);
});

test('doublon et erreur serveur Brevo : état incertain, aucune confirmation', async () => {
  for (const simulated of [response(400, { code: 'duplicate_parameter' }), response(500)]) {
    let calls = 0;
    const post = loadHandler(async () => { calls++; return simulated; });
    const result = await post(request());
    assert.equal((await result.json()).status, 'unknown');
    assert.equal(calls, 1);
  }
});

test('requêtes simultanées avec la même clé : une seule confirmation', async () => {
  const keys = new Set();
  const calls = [];
  const post = loadHandler(async (url, options) => {
    const payload = JSON.parse(options.body);
    calls.push(payload);
    const key = payload.headers.idempotencyKey;
    if (keys.has(key)) return response(400, { code: 'duplicate_parameter' });
    keys.add(key);
    return response(201);
  });
  const results = await Promise.all([post(request()), post(request())]);
  const statuses = await Promise.all(results.map(async result => (await result.json()).status));
  assert.deepEqual(statuses.sort(), ['sent', 'unknown']);
  assert.equal(calls.filter(call => call.to[0].email === input.email).length, 1);
});

test('données invalides : aucun appel externe', async () => {
  let calls = 0;
  const post = loadHandler(async () => { calls++; return response(201); });
  const result = await post(request({ ...input, name: { unexpected: true } }));
  assert.equal(result.status, 400);
  assert.equal(calls, 0);
});

test('prise de connaissance requise côté serveur', async () => {
  let calls = 0;
  const post = loadHandler(async () => { calls++; return response(201); });
  const result = await post(request({ ...input, privacyAcknowledged: false }));
  assert.equal(result.status, 400);
  assert.equal(calls, 0);
});

test('honeypot rempli : aucun appel externe', async () => {
  let calls = 0;
  const post = loadHandler(async () => { calls++; return response(201); });
  const result = await post(request({ ...input, companyWebsite: 'spam.example' }));
  assert.equal(result.status, 400);
  assert.equal(calls, 0);
});

test('adresse de simulateur non autorisée dans la charge API', async () => {
  let calls = 0;
  const post = loadHandler(async () => { calls++; return response(201); });
  const result = await post(request({ ...input, address: '1 rue de test' }));
  assert.equal(result.status, 400);
  assert.equal(calls, 0);
});

test('limitation par adresse : cinq envois autorisés, le suivant est limité', async () => {
  let calls = 0;
  const post = loadHandler(async () => { calls++; return response(201); });
  for (let i = 0; i < 5; i++) {
    const result = await post(request({ ...input, requestId: randomUUID() }));
    assert.equal(result.status, 200);
  }
  const limited = await post(request({ ...input, requestId: randomUUID() }));
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('Retry-After')) > 0);
  assert.equal(calls, 10);
});
