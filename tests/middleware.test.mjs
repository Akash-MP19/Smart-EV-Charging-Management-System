import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Exercise the actual Next.js 16 proxy handler with a minimal NextResponse adapter.
const source = readFileSync(new URL('../proxy.js', import.meta.url), 'utf8')
  .replace(/^import .*next\/server.*;$/m, '')
  .replace(/export /g, '');
const NextResponse = {
  next: () => ({ status: 200 }),
  json: (_, options) => ({ status: options.status }),
  redirect: url => ({ status: 307, location: url.href }),
};
const proxy = vm.runInNewContext(source + '\nproxy;', { NextResponse, Headers, URL });
function request(path, token) {
  return proxy({
    nextUrl: { pathname: path },
    url: 'http://localhost:3000' + path,
    headers: new Headers(),
    cookies: { get: () => (token ? { value: token } : undefined) },
  });
}
for (const path of ['/api/users', '/api/stations/1.json', '/api/users.js', '/api/payments']) {
  test('rejects unauthenticated ' + path, () => assert.equal(request(path).status, 401));
}
for (const path of ['/login', '/api/health', '/api/auth/login', '/_next/static/app.js']) {
  test('allows public ' + path, () => assert.equal(request(path).status, 200));
}
test('redirects protected page', () => {
  const result = request('/users');
  assert.equal(result.status, 307);
  assert.equal(new URL(result.location).searchParams.get('redirect'), '/users');
});
test('forwards cookie-bearing request for database validation', () => {
  assert.equal(request('/api/users', 'unverified-token').status, 200);
});
