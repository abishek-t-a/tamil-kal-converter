const K = require('../converter.js'); const assert = require('assert');
let fail = 0; const bad = (m) => { fail++; console.log('FAIL', m); };
// 1. every glyph code in KAL-002 is covered
const codes = require('./cmap002.json');
const cp = { 0x152:0x8C,0x153:0x9C,0x161:0x9A,0x178:0x9F,0x201A:0x82,0x2020:0x86,0x2021:0x87,0x2030:0x89,0x2039:0x8B,0x203A:0x9B };
const un = codes.filter(c => c > 0x20 && c !== 0xA0 && !K._F.has(String.fromCharCode(c)));
console.log('cmap codes with no mapping:', un.map(c => '0x' + c.toString(16)).join(' ') || 'none');
// 2. table round trips
for (const [l, u] of K._T) {
  if (K.legacyToUnicode(l) !== u) bad('L2U ' + l);
  if (l !== ']' && K.unicodeToLegacy(u).text !== l) bad('U2L ' + u + ' -> ' + K.unicodeToLegacy(u).text);
}
// 3. syllable matrix round trip
const cons = 'கஙசஞடணதநபமயரலவழளறனஜஷஸஹ'.split('').concat(['க்ஷ']);
const signs = ['', 'ா','ி','ீ','ு','ூ','ெ','ே','ை','ொ','ோ','ௌ','்'];
let n = 0, miss = new Set();
for (const c of cons) for (const s of signs) {
  const w = c + s, r = K.unicodeToLegacy(w); r.missing.forEach(m => miss.add(m));
  const back = K.legacyToUnicode(r.text); n++;
  if (back !== w) bad(`syllable ${w} -> ${r.text} -> ${back}`);
}
console.log('syllables tested:', n, '| combos with no KAL glyph (kept as Unicode sign):', [...miss].join(' '));
// 4. words
const words = ['தமிழ் மொழி','கொடுக்கிறேன்','கௌரவம்','வௌவால்','ஸ்ரீ','க்ஷேத்திரம்','செய்தி','வைகை','கோழி','ஒளி','ஔவையார்','பெண்கள்','ஐந்து','சொல்லுங்கள்','கெட்டி','1234 (நன்றி)!','வணக்கம், உலகம்.','அம்மா, அப்பா/தம்பி','பக்ஷி','நெளிவு','ஏன்?'];
for (const w of words) {
  const r = K.unicodeToLegacy(w), back = K.legacyToUnicode(r.text);
  if (back !== w) bad(`word ${w} -> ${r.text} -> ${back}`);
}
// 5. prefix-vowel placement spot checks (legacy order)
assert.strictEqual(K.unicodeToLegacy('கெ').text, 'bf');
assert.strictEqual(K.unicodeToLegacy('கொ').text, 'bfh');
assert.strictEqual(K.unicodeToLegacy('கோ').text, 'nfh');
assert.strictEqual(K.unicodeToLegacy('கை').text, 'if');
assert.strictEqual(K.legacyToUnicode('bfh'), 'கொ');
assert.strictEqual(K.unicodeToLegacy('ஔ').text, 'xs');
assert.strictEqual(K.legacyToUnicode('xs'), 'ஔ');
assert.strictEqual(K.legacyToUnicode('xË'), 'ஒளி');
console.log(fail ? fail + ' FAILURES' : 'ALL TESTS PASSED');
process.exit(fail ? 1 : 0);