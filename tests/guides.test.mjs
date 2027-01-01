import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const page = (path) =>
  existsSync("out/" + path + ".html")
    ? readFileSync("out/" + path + ".html", "utf8")
    : "";
test("the homepage links to the overload guide, installation steps and library", () => {
  for (const route of [
    "progressive-overload-tracker",
    "install",
    "exercises",
  ]) {
    assert.ok(page("index").includes('href="/' + route + '"'), route);
    assert.ok(page(route).includes('href="https://app.liftit.fit"'));
  }
});
test("installation starts at the app and covers iOS and Android", () => {
  for (const part of [
    "Safari",
    "Chrome",
    "Add to Home Screen",
    "Android",
    "iPhone",
    "app.liftit.fit",
  ])
    assert.ok(page("install").includes(part), part);
});
test("progressive overload example connects to workout volume", () => {
  const html = page("progressive-overload-tracker");
  for (const part of [
    "Last session",
    "This session",
    "/tools/workout-volume-calculator",
    "bench-press.png",
  ])
    assert.ok(html.includes(part), part);
});
test("library links 25 distinct guides with instructions, metadata and related exercises", () => {
  const slugs = new Set(
    [...page("exercises").matchAll(/href="\/exercises\/([a-z0-9-]+)"/g)].map(
      (m) => m[1],
    ),
  );
  assert.equal(slugs.size, 25);
  for (const slug of slugs) {
    const html = page("exercises/" + slug);
    for (const s of [
      "How to",
      "<ol",
      "ExerciseAction",
      "BreadcrumbList",
      "Related exercises",
      "https://app.liftit.fit",
      "https://www.liftit.fit/exercises/" + slug,
    ])
      assert.ok(html.includes(s), slug + " " + s);
  }
});
test("website media uses the same configured manifest and loads clips on demand", () => {
  const file = "app/exercises/media.tsx";
  assert.ok(existsSync(file));
  const source = readFileSync(file, "utf8");
  for (const term of [
    "NEXT_PUBLIC_EXERCISE_MANIFEST",
    'preload="none"',
    "playsInline",
    "poster.webp",
    "clip.mp4",
  ])
    assert.ok(source.includes(term), term);
});
test("website deployment forwards the shared release and sets one-year media TTL", () => {
  const config = readFileSync("sst.config.ts", "utf8");
  assert.match(
    config,
    /NEXT_PUBLIC_EXERCISE_MANIFEST:\s*process\.env\.NEXT_PUBLIC_EXERCISE_MANIFEST/,
  );
  assert.match(config, /public,max-age=31536000,s-maxage=31536000/);
});
