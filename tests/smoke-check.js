const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const js = read('script.js');
const html = read('index.html');
const css = read('style.css');
const vm = require('node:vm');
const dateHelper = js.match(/function validISODate\(value\)\{[^\n]+/)?.[0];
if (!dateHelper) { console.error('FAIL date validation helper is defined'); process.exitCode = 1; }
else {
  const validISODate = vm.runInNewContext(`(${dateHelper})`);
  for (const [date, expected] of [['2026-02-28', true], ['2026-02-31', false], ['2026-13-01', false], ['', false]]) {
    const ok = validISODate(date) === expected;
    console.log(`${ok ? 'PASS' : 'FAIL'} calendar date validation: ${date || '(blank)'}`);
    if (!ok) process.exitCode = 1;
  }
}
const required = [
  ['Add/edit transaction flow', 'function txModal'],
  ['Saved browser history', 'localStorage.setItem(KEY'],
  ['Delete transaction flow', "case'delete-tx'"],
  ['Search and filtering', 'function paintTx'],
  ['Goal progress', 'function goalCard'],
  ['Date-aware alerts', 'It has been ${gap} days since your last entry'],
  ['Virtual piggy bank', 'function piggyBank'],
  ['Achievement badges', 'function achievementPanel'],
  ['Weekly report', 'function weeklyReport'],
  ['MoneyWise Assistant', 'MoneyWise Assistant'],
  ['Learning zone', 'function learn'],
  ['Wishlist planner', 'function wishlist']
];
let failed = 0;
for (const [label, needle] of required) {
  const ok = js.includes(needle);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
  if (!ok) failed++;
}
for (const file of ['index.html', 'style.css', 'script.js', 'README.md', 'LICENSE', '.github/workflows/pages.yml', '.github/workflows/quality.yml']) {
  const ok = fs.existsSync(path.join(root, file));
  console.log(`${ok ? 'PASS' : 'FAIL'} required file: ${file}`);
  if (!ok) failed++;
}
for (const [label, ok] of [
  ['HTML loads local stylesheet', html.includes('href="style.css"')],
  ['HTML loads local app script', html.includes('src="script.js"')],
  ['Equal-height challenge card CSS', css.includes('.challenge-grid') && css.includes('grid-auto-rows:1fr')],
  ['Impossible date validation', js.includes('function validISODate')]
]) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
  if (!ok) failed++;
}
if (failed) process.exitCode = 1;
else console.log('\nAll MONEYWISE smoke checks passed.');
