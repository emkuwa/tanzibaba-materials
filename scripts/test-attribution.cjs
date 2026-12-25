const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const store = new Map();
const sandbox = { exports: {}, URL, URLSearchParams, Date, window: {},
  document: { referrer: 'https://chatgpt.com/' },
  location: { search: '', hostname: 'materials.tanzibaba.com' },
  localStorage: { getItem: k => store.get(k) || null, setItem: (k,v) => store.set(k,v) },
};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/lib/analytics/attribution.ts','utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText, sandbox);
const {detectAI, firstTouch, attributionParams} = sandbox.exports;
for (const [url, expected] of [
  ['https://chatgpt.com/c/123','chatgpt'],
  ['https://perplexity.ai/','perplexity'],
  ['https://claude.ai/','claude'],
  ['https://gemini.google.com/','gemini'],
  ['https://copilot.microsoft.com/','copilot'],
  ['https://www.bing.com/copilot','copilot'],
  ['https://www.bing.com/search?q=concrete',null],
  ['https://www.google.com/search?q=concrete',null],
  ['https://chatgpt.com.evil.example/',null],
  ['',null],
]) assert.equal(detectAI(url),expected,url);
assert.equal(firstTouch().ai,'chatgpt');
sandbox.document.referrer='https://www.google.com/';
assert.equal(attributionParams().first_touch_ai,'chatgpt');
assert.equal(attributionParams().current_ai_referrer,'not_observed');
store.clear();
sandbox.document.referrer='';
sandbox.location.search='?utm_source=perplexity&utm_campaign=private_value';
assert.equal(firstTouch().source,'perplexity');
assert.equal(firstTouch().ai,'not_observed');
assert.ok(!JSON.stringify([...store]).includes('private_value'));
console.log('Attribution: 10 referrer cases, first-touch retention, tagged source and no raw campaign values PASS');
