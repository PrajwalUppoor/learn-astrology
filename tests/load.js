/* Loads every site script into one sandbox (no browser needed) and returns its globals. */
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ROOT = path.join(__dirname, '..');
function load() {
  const store = {};
  const sandbox = {
    console, Math, Date, JSON, Intl, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, location: { hash: '' }, performance: { now: () => 0 },
    navigator: { userAgent: 'node' },
  };
  sandbox.window = sandbox; sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  const files = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/src="(js\/[\w-]+\.js)/g)].map((m) => m[1]);
  // top-level const/let/class are not visible across vm.runInContext calls, so expose them as var
  const src = files.map((f) => `/* ${f} */\n` + fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^(const|let) /gm, 'var ').replace(/^class (\w+)/gm, 'var $1 = class $1')).join('\n;\n');
  vm.runInContext(src, sandbox, { filename: 'site.js' });
  sandbox.__files = files;
  return sandbox;
}
module.exports = { load, ROOT };
