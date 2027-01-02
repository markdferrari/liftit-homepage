import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { runInNewContext } from "node:vm";

test("the exercise library accepts only configured release and live CDN URLs", async () => {
  const source = readFileSync("app/exercises/media.tsx", "utf8");
  const js = ts.transpileModule(source, {compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX
  }}).outputText;
  for (const [url, expected] of [
    ["https://cdn.liftit.fit/exercises/current.json", true],
    ["https://cdn.liftit.fit/exercises/releases/" + "a".repeat(64) + ".json", true],
    ["https://d123.cloudfront.net/exercises/releases/" + "b".repeat(64) + ".json", true],
    ["https://cdn.liftit.fit.example.org/exercises/current.json", false],
    ["http://cdn.liftit.fit/exercises/current.json", false],
    ["https://cdn.liftit.fit/exercises/other.json", false],
    ["", false],
  ]) {
    const calls = [];
    const exports = {};
    const hooks = {
      useState: value => [value, () => {}],
      useEffect: fn => fn(),
      useSyncExternalStore: (subscribe, get) => { subscribe(() => {}); return get(); },
    };
    runInNewContext(js, {
      exports, require: () => hooks, URL,
      process: {env: {NODE_ENV:"production", NEXT_PUBLIC_EXERCISE_MANIFEST: url}},
      document: {addEventListener() {}, visibilityState:"visible"},
      fetch: async (url, opts) => { calls.push([url, opts.credentials]); return {ok:true,json:async()=>({})}; },
    });
    exports.default({id:"Squat", name:"Squat"});
    exports.default({id:"Curl", name:"Curl"});
    assert.deepEqual(calls, expected ? [[url,"omit"]] : [],url);
  }
});

test("a foreground refresh withdraws a released clip after five minutes", async () => {
  const js = ts.transpileModule(readFileSync("app/exercises/media.tsx","utf8"), {compilerOptions:{
    target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.CommonJS, jsx:ts.JsxEmit.ReactJSX
  }}).outputText;
  let now = 1_000_000;
  const listeners = new Set();
  const exports = {};
  let count = 0;
  const hooks = {
    useState: x => [x,()=>{}], useEffect: fn=>fn(), jsx: (_tag,props)=>props,
    useSyncExternalStore: (subscribe,get)=>{subscribe(()=>{});return get();},
  };
  runInNewContext(js,{
    exports, require:()=>hooks, URL, Date:{now:()=>now},
    process:{env:{NEXT_PUBLIC_EXERCISE_MANIFEST:"https://cdn.liftit.fit/exercises/current.json"}},
    document:{visibilityState:"visible",addEventListener:(_,fn)=>listeners.add(fn)},
    fetch:async()=>({ok:true,json:async()=>++count===1?{Squat:"a".repeat(64)}:{}}),
  });
  const render=()=>exports.default({id:"Squat",name:"Squat"});
  render();
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(render().src,/clip.mp4$/);
  now+=301000;
  for (const fn of listeners) fn();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(render(),null);
  assert.equal(count,2);
});

test("only production defaults to the shared live manifest and operators can disable it", async () => {
  const js = ts.transpileModule(readFileSync("sst.config.ts", "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText;
  for (const [stage, setting, expected] of [
    ["dev", undefined, ""],
    ["production", undefined, "https://cdn.liftit.fit/exercises/current.json"],
    ["production", "", ""],
    ["production", "override", "override"],
  ]) {
    const exports = {};
    let site;
    class StaticSite {
      constructor(_name, options) { site = options; }
    }
    runInNewContext(js, {
      exports, require: () => ({ readFileSync }),
      process: { env: { NEXT_PUBLIC_EXERCISE_MANIFEST: setting } },
      $config: config => config, $app: { stage }, sst: { aws: { StaticSite } },
    });
    await exports.default.run();
    assert.equal(site.environment.NEXT_PUBLIC_EXERCISE_MANIFEST, expected);
  }
});
