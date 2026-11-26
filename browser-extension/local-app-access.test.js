const assert = require("assert");
const {
  mayDirectFetchLocalApp,
  shouldDirectFetchFallback,
  createKeyedOnce,
} = require("./local-app-access.js");

assert.strictEqual(mayDirectFetchLocalApp({ protocol: "https:", importScripts: false }), false);
assert.strictEqual(mayDirectFetchLocalApp({ protocol: "chrome-extension:", importScripts: false }), true);
assert.strictEqual(mayDirectFetchLocalApp({ protocol: "https:", importScripts: true }), true);

assert.strictEqual(shouldDirectFetchFallback({ ok: true }, { protocol: "https:" }), false);
assert.strictEqual(
  shouldDirectFetchFallback({ ok: false, swUnavailable: true }, { protocol: "https:" }),
  false
);
assert.strictEqual(
  shouldDirectFetchFallback({ ok: false, error: "down" }, { protocol: "https:" }),
  false
);
assert.strictEqual(
  shouldDirectFetchFallback({ ok: false, swUnavailable: true }, { protocol: "chrome-extension:" }),
  true
);

const cache = createKeyedOnce();
let calls = 0;
const run = () => {
  calls += 1;
  return Promise.resolve(calls);
};
const first = cache.run("v1", run);
const second = cache.run("v1", run);
assert.strictEqual(first, second);
assert.strictEqual(calls, 0);
return Promise.all([first, second]).then(([a, b]) => {
  assert.strictEqual(a, 1);
  assert.strictEqual(b, 1);
  assert.strictEqual(calls, 1);
  const next = cache.run("v2", run);
  return next.then((n) => {
    assert.strictEqual(n, 2);
    assert.strictEqual(calls, 2);
    console.log("local-app-access tests passed");
  });
});