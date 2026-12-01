/* Every reference table on the site compared with the answer key. */
module.exports = (t, S, K) => {
  const si = (n) => K.SIGNS.indexOf(n);
  // signs
  t.eq('12 signs in order', S.SIGNS.map((s) => s.n).join(), K.SIGNS.join());
  K.SIGNS.forEach((n, i) => {
    const s = S.SIGNS[i];
    t.ok(`${n}: lord`, s.lord.split(' ')[0] === K.SIGN_LORD[i], `got ${s.lord}`);
    t.eq(`${n}: SIGN_LORD table`, S.SIGN_LORD[i], K.SIGN_LORD[i]);
    t.eq(`${n}: movable/fixed/dual`, s.mod, K.MODALITY[i % 3]);
    t.eq(`${n}: element`, s.el, K.ELEMENT[i % 4]);
    t.eq(`${n}: odd/even`, s.sex.split(' ')[0], i % 2 === 0 ? 'Odd' : 'Even');
    t.ok(`${n}: rising type`, s.rise.startsWith(K.RISING[n].slice(0, 5)) || (K.RISING[n] === 'Ubhayodaya' && /^Ubh/.test(s.rise)), `got ${s.rise}, want ${K.RISING[n]}`);
    t.eq(`${n}: Sanskrit name`, s.s.toLowerCase().slice(0, 4), K.SIGN_SANSKRIT[i].toLowerCase().slice(0, 4));
    t.eq(`${n}: isOdd()`, S.isOdd(i), i % 2 === 0);
  });

  // planets
  for (const [p, k] of Object.entries(K.PLANETS)) {
    const g = S.PL[p];
    t.eq(`${p}: Vimshottari years`, g.dasha, k.dasha);
    if (!k.ex) continue;
    t.eq(`${p}: exaltation`, `${K.SIGNS[g.ex[0]]} ${g.ex[1]}`, `${k.ex[0]} ${k.ex[1]}`);
    t.eq(`${p}: debilitation`, `${K.SIGNS[g.deb[0]]} ${g.deb[1]}`, `${k.deb[0]} ${k.deb[1]}`);
    t.eq(`${p}: debilitation is 7th from exaltation`, (g.deb[0] - g.ex[0] + 12) % 12, 6);
    t.eq(`${p}: moolatrikona`, `${K.SIGNS[g.mt[0]]} ${g.mt[1]}-${g.mt[2]}`, `${k.mt[0]} ${k.mt[1]}-${k.mt[2]}`);
    t.eq(`${p}: own signs`, g.own.map((s) => K.SIGNS[s]).sort().join(), [...k.own].sort().join());
    t.eq(`${p}: own signs = signs it lords`, K.SIGN_LORD.map((l, i) => (l === p ? K.SIGNS[i] : null)).filter(Boolean).sort().join(), [...k.own].sort().join());
    t.eq(`${p}: combustion orb`, g.comb, k.comb);
    t.eq(`${p}: dig bala house`, g.dig, k.dig);
  }
  const AT = ['avatar', 'cabinet', 'gem', 'guna', 'sex', 'direction', 'varna', 'tattva'], FIELD = ['av', 'cab', 'gem', 'guna', 'sex', 'dir', 'varna', 'tat'];
  for (const [p, vals] of Object.entries(K.ATTR)) vals.forEach((v, i) => { if (v) t.ok(`${p}: ${AT[i]}`, String(S.PL[p][FIELD[i]]).startsWith(v), `got "${S.PL[p][FIELD[i]]}", want ${v}`); });
  // classical books and authors (book match game, flashcards, practice)
  const books = [...(S.BOOKS || []), ...(S.FLASH || []).filter(([q]) => / was written by$/.test(q)).map(([q, a]) => [q.replace(/ was written by$/, '').replace(/ \(.*\)$/, ''), a])];
  t.ok('books list present', books.length >= 20, `${books.length}`);
  for (const [title, author] of books) {
    const key = Object.keys(K.BOOKS).find((b) => b.toLowerCase() === title.toLowerCase());
    if (key) t.ok(`${title}: author`, new RegExp(K.BOOKS[key], 'i').test(author), `got ${author}, want ${K.BOOKS[key]}`);
  }
  t.eq('Vimshottari total 120 years', Object.values(S.PL).reduce((a, p) => a + (p.dasha || 0), 0), 120);
  t.eq('dasha order', S.DASHA_ORDER.join(), K.DASHA_ORDER.join());
  t.eq('Chaldean order', S.CHALDEAN.join(), K.CHALDEAN.join());
  t.eq('weekday lords', S.WEEK_LORD.join(), K.WEEK_LORD.join());
  for (const [p, a] of Object.entries(K.ASPECTS)) t.eq(`${p}: aspects`, S.ASPECTS[p].join(), a.join());
  for (const [p, r] of Object.entries(K.FRIENDS)) for (const k of ['F', 'N', 'E']) {
    t.eq(`${p}: natural ${({ F: 'friends', N: 'neutrals', E: 'enemies' })[k]}`, [...S.NATREL[p][k]].sort().join(), [...r[k]].sort().join());
    r[k].forEach((q) => t.eq(`natRel(${p}, ${q})`, S.natRel(p, q), k));
  }

  // nakshatras
  t.eq('27 nakshatras in order', S.NAK.map((n) => n.n).join(), K.NAKSHATRAS.join());
  K.NAKSHATRAS.forEach((n, i) => {
    t.eq(`${n}: lord`, S.NAK[i].lord, K.DASHA_ORDER[i % 9]);
    t.ok(`${n}: deity`, new RegExp(K.NAK_DEITY[i], 'i').test(S.NAK[i].deity), `got ${S.NAK[i].deity}, want ${K.NAK_DEITY[i]}`);
    const x = (S.NAKX || [])[i];
    if (x) {
      t.eq(`${n}: explorer name`, x.n, n);
      t.eq(`${n}: explorer lord`, x.lord, K.DASHA_ORDER[i % 9]);
      const grp = Object.entries(K.NAK_NATURE).find(([, list]) => list.includes(n));
      if (grp) t.ok(`${n}: nature`, new RegExp(grp[0], 'i').test(x.nature), `got "${x.nature}", want ${grp[0]}`);
      t.eq(`${n}: 4 pada syllables`, String(x.syl).trim().split(/[\s,]+/).length, 4);
      t.ok(`${n}: has meaning, symbol and traits`, x.meaning && x.symbol && x.traits);
    }
  });
  t.eq('nakshatra explorer has all 27', (S.NAKX || []).length, 27);

  // panchanga names
  t.eq('tithi names', S.TITHI.join(), K.TITHIS.join());
  t.eq('27 yogas', S.YOGAS.join(), K.YOGAS27.join());
  t.eq('movable karanas', S.KARANA_MOV.join(), K.KARANA_MOVABLE.join());

  // houses
  for (const [g, hs] of Object.entries(K.HOUSE_GROUPS)) {
    const key = Object.keys(S.HOUSE_CLASS).find((x) => x.startsWith(g));
    t.ok(`house group ${g} exists`, !!key);
    if (key) t.eq(`house group ${g}`, S.HOUSE_CLASS[key].join(), hs.join());
  }
  t.eq('12 bhavas', (S.BHAVA || []).length, 12);
  (S.BHAVA || []).forEach((b, i) => t.ok(`house ${i + 1} karaka includes ${K.HOUSE_KARAKA[i]}`, b[2].includes(K.HOUSE_KARAKA[i]), `got "${b[2]}"`));

  // lagna tables
  K.SIGNS.forEach((n, i) => {
    t.eq(`${n} lagna: badhaka house`, S.BADHAKA[i], K.BADHAKA_HOUSE[i % 3]);
    t.eq(`${n} lagna: yogakaraka`, S.YOGAKARAKA[i] || 'none', K.YOGAKARAKA[n] || 'none');
    const f = S.lagnaFacts(i);
    t.eq(`${n} lagna: lord`, f.lord, K.SIGN_LORD[i]);
    t.eq(`${n} lagna: marakas (2nd, 7th lords)`, f.marakas.join(), [K.SIGN_LORD[(i + 1) % 12], K.SIGN_LORD[(i + 6) % 12]].join());
    t.eq(`${n} lagna: 8th lord`, f.eighth, K.SIGN_LORD[(i + 7) % 12]);
    t.eq(`${n} lagna: badhakesh`, f.badhakaLord, K.SIGN_LORD[(i + K.BADHAKA_HOUSE[i % 3] - 1) % 12]);
    // a yogakaraka must own a kendra (4, 7, 10) and a trikona (5, 9)
    const owns = (p) => K.SIGN_LORD.map((l, s) => (l === p ? ((s - i + 12) % 12) + 1 : 0)).filter(Boolean);
    if (K.YOGAKARAKA[n]) { const h = owns(K.YOGAKARAKA[n]); t.ok(`${n} lagna: yogakaraka owns kendra + trikona`, h.some((x) => [4, 7, 10].includes(x)) && h.some((x) => [5, 9].includes(x)), `owns ${h}`); }
    // functional nature must match the notes' summary table cell for cell
    const notesRow = K.FUNC_NOTES[n].split('|').map((x) => x.trim().replace(/,/g, ''));
    K.SEVEN.forEach((p, k) => {
      t.eq(`${n} lagna, ${p}: functional nature (notes table)`, S.FUNC_TABLE[i][k], notesRow[k]);
      const h = owns(p);
      // and the table's flags must follow the rules stated in the notes
      t.eq(`${n} lagna, ${p}: YK flag = owns kendra + trikona`, /^YK/.test(notesRow[k]), K.YOGAKARAKA[n] === p);
      t.eq(`${n} lagna, ${p}: Bd flag = badhaka lord (a yogakaraka is not marked)`, /\bBd\b/.test(notesRow[k]), h.includes(K.BADHAKA_HOUSE[i % 3]) && K.YOGAKARAKA[n] !== p);
      if (/\bMr\b/.test(notesRow[k])) t.ok(`${n} lagna, ${p}: Mr flag only on a 2nd or 7th lord`, h.includes(2) || h.includes(7), `owns ${h}`);
    });
  });
};
