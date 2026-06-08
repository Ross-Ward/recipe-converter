import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

ok('scale', C.scale(200,4,6)===300); ok('convert', Math.abs(C.convert(250,'g','oz')-8.82)<0.1);

if (fails) { console.error('niche/recipe-converter: ' + fails + ' failed'); process.exit(1); }
else console.log('niche/recipe-converter: ok');
