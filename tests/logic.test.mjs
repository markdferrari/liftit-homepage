import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

import * as calc from "../app/tools/calculations.ts";
test("LiftIt averages Epley and Brzycki and preserves singles", () => {
  assert.ok(calc.oneRepMax);
  assert.equal(calc.oneRepMax(100, 1), 100);
  assert.equal(calc.oneRepMax(80, 10), 106.7);
  assert.equal(calc.oneRepMax(100, 5), 114.6);
  for (const n of [0, 1.5, 31, NaN]) assert.equal(calc.oneRepMax(80, n), null);
});
test("plate pairs use the app's kg and lb sets, without rounding up", () => {
  assert.ok(calc.plates);
  assert.deepEqual(calc.plates(102, 20, "kg"), { total: 100, side: [[20, 2]] });
  assert.deepEqual(calc.plates(225, 45, "lb"), { total: 225, side: [[45, 2]] });
  assert.deepEqual(calc.plates(17.5, 15, "kg"), {
    total: 17.5,
    side: [[1.25, 1]],
  });
  assert.deepEqual(calc.plates(20, 20, "kg"), { total: 20, side: [] });
  assert.equal(calc.plates(15, 20, "kg"), null);
});
test("volume sums varying sets and rejects invalid values", () => {
  assert.ok(calc.volume);
  assert.equal(
    calc.volume([
      { weight: 80, reps: 8, sets: 3 },
      { weight: 82.5, reps: 6, sets: 1 },
    ]),
    2415,
  );
  for (const row of [
    { weight: 0 },
    { weight: Infinity },
    { weight: -1 },
    { reps: 1.5 },
    { sets: 0 },
  ]) {
    assert.equal(calc.volume([{ weight: 10, reps: 5, sets: 2, ...row }]), null);
  }
});
function edge(host, uri, querystring = {}) {
  const code = readFileSync("viewer-request.txt", "utf8");
  const logs = [];
  const response = runInNewContext(`(function(){${code}})()`, {
    event: {
      request: {
        method: "GET",
        headers: { host: { value: host } },
        uri,
        querystring,
      },
    },
    console: { log: (line) => logs.push(line) },
  });
  return { response, logs };
}
test("production redirects only apex and keeps encoded values and repeated keys", () => {
  const { response } = edge("liftit.fit", "/tools", {
    utm_source: { value: "gym%20day" },
    id: { multiValue: [{ value: "a" }, { value: "b" }] },
  });
  assert.equal(response?.statusCode, 301);
  assert.equal(
    response.headers.location.value,
    "https://www.liftit.fit/tools?utm_source=gym%20day&id=a&id=b",
  );
  assert.equal(edge("www.liftit.fit", "/tools").response, undefined);
  assert.match(readFileSync("sst.config.ts", "utf8"), /viewerRequest/);
});
test("edge counts only known events with no parameters or personal inputs", () => {
  const run = (path) =>
    edge("www.liftit.fit", "/_events/" + path, {
      private: { value: "secret" },
    });
  for (const path of [
    "page_view/home",
    "calculator_completed/plate-calculator",
    "open_app_clicked/home",
  ]) {
    const { response, logs } = run(path);
    assert.equal(response?.statusCode, 204);
    assert.deepEqual(logs, ["liftit " + path]);
  }
  assert.deepEqual(run("open_app_clicked/secret").logs, []);
  assert.deepEqual(run("secret/home").logs, []);
});
test("decimal bar loads don't show a false rounding warning", () => {
  assert.deepEqual(calc.plates(88.04, 8.04, "kg"), {
    total: 88.04,
    side: [[20, 2]],
  });
});
test("count guide visits without recording exercise names", () => {
  for (const page of [
    "install",
    "exercises",
    "exercise-guide",
    "progressive-overload-tracker",
  ]) {
    assert.equal(
      edge("www.liftit.fit", "/_events/page_view/" + page).logs.length,
      1,
    );
  }
});

test("CloudFront JS 2.0 rejects for-of even inside an unused redirect branch", async () => {
  const { default: ts } = await import("typescript");
  const source = ts.createSourceFile(
    "viewer-request.js",
    readFileSync("viewer-request.txt", "utf8"),
    ts.ScriptTarget.Latest,
  );
  function check(node) {
    assert.equal(
      ts.isForOfStatement(node),
      false,
      "CloudFront cannot parse for-of",
    );
    ts.forEachChild(node, check);
  }
  check(source);
});

test("nested page requests use the flat Next.js export before SST appends /index.html", () => {
  const code = readFileSync("viewer-request.txt", "utf8");
  for (const uri of [
    "/exercises/barbell-bench-press",
    "/tools/plate-calculator",
    "/tools/plate-calculator/",
    "/tools/plate-calculator.html",
    "/exercises/barbell-bench-press.txt",
    "/_next/static/app.js",
    "/exercises",
  ]) {
    const request = { uri, headers: { host: { value: "www.liftit.fit" } } };
    runInNewContext(`(function(){${code}})()`, { event: { request } });
    const expected = {
      "/exercises/barbell-bench-press": "/exercises/barbell-bench-press.html",
      "/tools/plate-calculator": "/tools/plate-calculator.html",
      "/tools/plate-calculator/": "/tools/plate-calculator.html",
    };
    assert.equal(request.uri, expected[uri] ?? uri);
  }
  assert.equal(
    edge("liftit.fit", "/tools/plate-calculator").response.headers.location
      .value,
    "https://www.liftit.fit/tools/plate-calculator",
  );
});
