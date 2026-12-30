import test from "node:test";
import assert from "node:assert";
import { decodeJson } from "./teson.js";
import { planAttempts } from "./rotate.js";

test("teson: flattens nested records like the Python library", () => {
  const input = {
    order: 7,
    customer: { name: "Rahim, A.", vip: true },
    tags: ["new", "bd"],
  };
  assert.equal(
    decodeJson(JSON.stringify(input)),
    'customer_name,customer_vip,order,tags\r\n"Rahim, A.",True,7,new|bd'
  );
  assert.throws(() => decodeJson("[1]"));
  assert.throws(() => decodeJson("{"));
});

test("rotate: primary, secondary, then next key, then next model pair", () => {
  const base = { models: ["a", "b", "c", "d"], keyCount: 2 };
  const run = (spentKeys, downModels) =>
    planAttempts({ ...base, spentKeys, downModels }).map(
      (x) => `${x.key}${x.model}${x.error ? "!" : ""}`
    );
  assert.deepEqual(run([], []), ["0a"]);
  assert.deepEqual(run([0], []), ["0a!", "0b!", "1a"]);
  assert.deepEqual(run([], ["a", "b"]), ["0a!", "0b!", "1a!", "1b!", "0c"]);
  assert.equal(run([0, 1], []).length, 8);
});
