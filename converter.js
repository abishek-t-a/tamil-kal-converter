/* KAL (legacy Tamil font) <-> Unicode Tamil converter.
   Mapping verified against KAL-001 / KAL-002 (same layout). Legacy text = the
   Windows-1252 characters you get when you copy text typed in the KAL font. */
(function (root) {
  'use strict';

  const CP = { 0x82:'\u201A', 0x86:'\u2020', 0x87:'\u2021', 0x89:'\u2030', 0x8B:'\u2039',
               0x8C:'\u0152', 0x9A:'\u0161', 0x9B:'\u203A', 0x9C:'\u0153', 0x9F:'\u0178' };
  const chr = c => CP[c] || String.fromCharCode(c);

  // [byte code, Unicode Tamil (or punctuation)]
  const T = [];
  const add = (code, u) => T.push([chr(code), u]);

  // ---- ASCII range ----
  [[0x21,'!'],[0x22,'\u2018'],[0x23,'ஜ'],[0x24,'ஸ்ரீ'],[0x25,'ரூ'],[0x26,'\u0BD7'],[0x28,'('],[0x29,')'],
   [0x2B,'+'],[0x2C,'இ'],[0x2D,'-'],[0x2E,'.'],[0x2F,','],[0x3A,':'],[0x3B,';'],[0x3C,'ஈ'],[0x3D,'='],
   [0x3E,'ழூ'],[0x3F,'?'],[0x5B,'ஸ'],[0x5C,'ஷ'],[0x5D,'ஔ'],[0x5E,'டூ'],[0x5F,'மூ'],[0x60,'\u2019'],
   [0x7B,'ஜீ'],[0x7D,'னூ'],[0x7E,'ஃ']].forEach(([c,u]) => add(c,u));
  for (let d = 0; d < 10; d++) add(0x30 + d, String(d));
  ['ஹ','க்ஷ','ஊ','னு','நு','கு','ழு','ழ','ஐ','து','மு','டு','ஆ','சூ','டீ','ஞ','ணூ','சு','ளு','கூ','ரு','ஏ','று','ஓ','லு','ஷீ']
    .forEach((u,i) => add(0x41 + i, u));
  ['ய','ெ','உ','ன','ந','க','ப','ா','ை','த','ம','ட','அ','ே','டி','ய்','ளூ','ச','ள','வ','ர','எ','ற','ஒ','ல','ண']
    .forEach((u,i) => add(0x61 + i, u));

  // ---- High range (Windows-1252 positions) ----
  [[0x82,'/'],[0x86,'ங்'],[0x87,'ங'],[0x89,'றீ'],[0x8B,'னீ'],[0x8C,'யீ'],[0x9A,'லீ'],[0x9B,'வீ'],
   [0x9C,'ழீ'],[0x9F,'ளீ'],[0xA1,'கீ'],[0xA2,'சீ'],[0xA3,'ட்'],[0xA4,'தீ'],[0xA5,'பீ'],[0xA9,'ணீ'],
   [0xAA,'நீ'],[0xAB,'மீ'],[0xAE,'ரீ'],[0xB0,'ஸீ'],[0xBA,'க்ஷு'],[0xBB,'கி'],[0xBF,'றி'],[0xC2,'ணி'],
   [0xC3,'நி'],[0xC4,'மி'],[0xC5,'னி'],[0xC6,'யி'],[0xC7,'ரி'],[0xC8,'லி'],[0xC9,'வி'],[0xCA,'ழி'],
   [0xCB,'ளி'],[0xCC,'ஸி'],[0xCD,'ஜி'],[0xCE,'ஷி'],[0xCF,'ஹி'],[0xD1,'க்'],[0xD3,'ச்'],[0xD4,'த்'],
   [0xD5,'ப்'],[0xD6,'ற்'],[0xD8,'ஞ்'],[0xD9,'ண்'],[0xDA,'ந்'],[0xDB,'ம்'],[0xDC,'ன்'],[0xDF,'ர்'],
   [0xE0,'ஹீ'],[0xE1,'சி'],[0xE2,'தி'],[0xE3,'பி'],[0xE4,'ல்'],[0xE5,'வ்'],[0xE6,'ழ்'],[0xE7,'ள்'],
   [0xE8,'ஸ்'],[0xE9,'ஜ்'],[0xEA,'ஷ்'],[0xEB,'ஹ்'],[0xEC,'க்ஷ்'],[0xED,'யு'],[0xEE,'வு'],[0xF1,'வூ'],
   [0xF2,'பு'],[0xF3,'பூ'],[0xF4,'யூ'],[0xF6,'தூ'],[0xF8,'க்ஷி'],[0xF9,'றூ'],[0xFB,'ணு'],[0xFC,'நூ'],
   [0xFF,'லூ']].forEach(([c,u]) => add(c,u));

  // Forward map (legacy -> Unicode). Extras exist only in KAL-001.
  const F = new Map(T);
  F.set('\u0090', 'ஜ்');        // KAL-001 duplicate of ஜ்
  F.set('\u2018', 'க்ஷீ');      // KAL-001 only (0x91)

  // Reverse map (Unicode -> legacy), primary table only.
  const R = new Map();
  T.forEach(([l,u]) => { if (!R.has(u)) R.set(u, l); });
  R.set('\u2018', chr(0x22)); R.set('\u2019', chr(0x60)); R.set("'", chr(0x60)); R.set('"', chr(0x22));
  R.set('\u201C', chr(0x22)+chr(0x22)); R.set('\u201D', chr(0x60)+chr(0x60));
  R.set('ஔ', chr(0x78) + chr(0x73));   // ஔ = ஒ + ள in KAL (the ] glyph is not used)
  '௦௧௨௩௪௫௬௭௮௯'.split('').forEach((d,i) => R.set(d, String(i)));

  const E = '\u0BC6', EE = '\u0BC7', AI = '\u0BC8', AA = '\u0BBE', AU_MARK = '\u0BD7', LLA = 'ள';
  const isConsCh = ch => ch !== undefined && ch >= '\u0B95' && ch <= '\u0BB9';
  const endsCons = u => { const a = Array.from(u); return isConsCh(a[a.length-1]); };

  function legacyToUnicode(input) {
    const a = Array.from(input.replace(/\r\n?/g, '\n')); let out = '';
    for (let i = 0; i < a.length; i++) {
      const m = F.get(a[i]);
      if (m === undefined) { out += a[i]; continue; }
      if (m === E || m === EE || m === AI) {            // prefix vowel sign: moves after next consonant
        const nx = F.get(a[i+1]);
        if (nx !== undefined && endsCons(nx)) {
          let sign = m, used = 1; const n2 = F.get(a[i+2]);
          if (m === E || m === EE) {
            if (n2 === AA) { sign = m === E ? '\u0BCA' : '\u0BCB'; used = 2; }
            else if (m === E && (n2 === AU_MARK || n2 === LLA)) { sign = '\u0BCC'; used = 2; }
          }
          out += nx + sign; i += used; continue;
        }
      }
      if (m === 'ஒ' && F.get(a[i+1]) === LLA) { out += 'ஔ'; i++; continue; }   // ஒ + ள = ஔ
      out += m;
    }
    return out;
  }

  function unicodeToLegacy(input) {
    const a = Array.from(input.replace(/\r\n?/g, '\n').normalize('NFC').replace(/[\u200B-\u200D\uFEFF]/g, ''));
    let out = ''; const missing = new Set();
    for (let i = 0; i < a.length; i++) {
      const ch = a[i];
      if (!isConsCh(ch)) { out += R.has(ch) ? R.get(ch) : ch; continue; }
      let key = null, len = 0;
      for (const L of [4,3,2,1]) { const c = a.slice(i, i+L).join(''); if (R.has(c)) { key = c; len = L; break; } }
      if (key === null) { out += ch; continue; }         // consonant without glyph (e.g. ஶ)
      const g = R.get(key); let j = i + len; const nx = a[j];
      if (endsCons(key)) {
        if (nx === E)  { out += R.get(E) + g; j++; }
        else if (nx === EE) { out += R.get(EE) + g; j++; }
        else if (nx === AI) { out += R.get(AI) + g; j++; }
        else if (nx === '\u0BCA') { out += R.get(E) + g + R.get(AA); j++; }
        else if (nx === '\u0BCB') { out += R.get(EE) + g + R.get(AA); j++; }
        else if (nx === '\u0BCC') { out += R.get(E) + g + R.get(LLA); j++; }
        else {
          out += g;
          if (nx && 'ிீுூ'.includes(nx)) missing.add(key + nx);   // sign stays as plain Unicode
        }
      } else out += g;
      i = j - 1;
    }
    return { text: out, missing: [...missing] };
  }

  const api = { legacyToUnicode, unicodeToLegacy, _T: T, _F: F, _R: R };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KalConverter = api;
})(typeof self !== 'undefined' ? self : this);