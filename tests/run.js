#!/usr/bin/env node
/* Content test runner. Usage: node tests/run.js [filter]   (no packages needed) */
const fs = require('fs'); const path = require('path');
const { load } = require('./load');
const filter = process.argv[2] || '';
const S = load();
const K = require('./answer-key');
let total = 0, failed = 0; const failures = [];
function suite(file) {
  let n = 0, f = 0;
  const t = {
    eq(name, got, want) { n++; if (String(got) !== String(want)) { f++; failures.push(`${file} › ${name}\n      got:  ${got}\n      want: ${want}`); } },
    ok(name, cond, detail = '') { n++; if (!cond) { f++; failures.push(`${file} › ${name}${detail ? `\n      ${detail}` : ''}`); } },
  };
  require(path.join(__dirname, file))(t, S, K);
  total += n; failed += f;
  console.log(`${f ? '✗' : '✓'} ${file.replace('.test.js', '').padEnd(24)} ${n - f}/${n}`);
}
fs.readdirSync(__dirname).filter((f) => f.endsWith('.test.js') && f.includes(filter)).sort().forEach(suite);
if (failures.length) { console.log('\nFailures:'); failures.forEach((x) => console.log('  ✗ ' + x)); }
console.log(`\n${total - failed}/${total} checks passed${failed ? `, ${failed} failed` : ''}`);
process.exit(failed ? 1 : 0);
