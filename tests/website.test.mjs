import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => (existsSync(file) ? readFileSync(file, "utf8") : "");
const base = "https://www.liftit.fit";
const tools = [
  "one-rep-max-calculator",
  "plate-calculator",
  "workout-volume-calculator",
];
const paths = [
  "/",
  "/privacy",
  "/progressive-overload-tracker",
  "/install",
  "/exercises",
  ...Array.from(
    new Set(
      [
        ...read("out/exercises.html").matchAll(
          /href="(\/exercises\/[a-z0-9-]+)"/g,
        ),
      ].map((m) => m[1]),
    ),
  ),
  "/terms",
  "/tools",
  ...tools.map((slug) => "/tools/" + slug),
];
const page = (path) => read(`out${path === "/" ? "/index" : path}.html`);

test("each exported page has its own canonical, social metadata and title", () => {
  const titles = new Set();
  for (const path of paths) {
    const html = page(path);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/);
    const social = html.match(/property="og:url" content="([^"]+)"/);
    assert.ok(canonical && social, path);
    assert.equal(new URL(canonical[1]).href, base + path);
    assert.equal(new URL(social[1]).href, base + path);
    assert.match(
      html,
      /property="og:image" content="https:\/\/www\.liftit\.fit\//,
    );
    titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  }
  assert.equal(titles.size, paths.length);
});

test("robots and sitemap point to canonical public pages", () => {
  assert.ok(
    read("out/robots.txt").includes("Sitemap: " + base + "/sitemap.xml"),
  );
  const urls = Array.from(
    read("out/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => m[1],
  );
  assert.deepEqual(urls.sort(), paths.map((p) => base + p).sort());
});

test("homepage shows product, FAQs, pricing, app and free tools", () => {
  const home = page("/");
  assert.match(home, /<title>LiftIt .*Free Workout Tracker/);
  for (const part of [
    "<nav",
    'id="features"',
    'id="pricing"',
    'id="faq"',
    'href="/tools"',
    'href="https://app.liftit.fit"',
    "£2.99",
    "£8.99",
    "bench-press",
  ]) {
    assert.ok(home.includes(part), part);
  }
  const graph = JSON.parse(
    home.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1],
  )["@graph"];
  assert.ok(graph.some((item) => item["@type"] === "Organization"));
  assert.equal(
    graph.find((item) => item["@type"] === "SoftwareApplication").offers.price,
    0,
  );
});

for (const slug of tools) {
  test(slug + " is discoverable and usable without registration", () => {
    const path = "/tools/" + slug;
    for (const source of ["/", "/tools"])
      assert.ok(page(source).includes(`href="${path}"`), source);
    const html = page(path);
    for (const part of [
      "<h1",
      "<form",
      "<output",
      "kg",
      "lb",
      "Example",
      "BreadcrumbList",
      'href="https://app.liftit.fit"',
    ]) {
      assert.ok(html.includes(part), part);
    }
  });
}
