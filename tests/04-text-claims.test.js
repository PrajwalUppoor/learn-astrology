/*
 * Reads every piece of text the site shows (page text, practice questions, flashcards,
 * formulas, papers, reels, yoga cards) and checks each factual claim it can recognise
 * against the answer key: sign lords, exaltation and debilitation, own signs, moolatrikona,
 * nakshatra lords, dasha years, combustion orbs, aspects, sign types and lagna facts.
 * Run with SHOW_CLAIMS=1 to print how many claims of each kind were found.
 */
const fs = require('fs'); const path = require('path');
module.exports = (t, S, K) => {
  const ROOT = path.join(__dirname, '..');
  const SIG = K.SIGNS.join('|'), PLA = 'Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn', PL9 = PLA + '|Rahu|Ketu', NAKS = K.NAKSHATRAS.join('|');
  const AB = { Ar: 0, Ta: 1, Ge: 2, Cn: 3, Le: 4, Vi: 5, Li: 6, Sc: 7, Sg: 8, Cp: 9, Aq: 10, Pi: 11 };
  const sIdx = (x) => K.SIGNS.indexOf(x[0].toUpperCase() + x.slice(1).toLowerCase());
  const owns = (lagna, p) => K.SIGN_LORD.map((l, s) => (l === p ? ((s - lagna + 12) % 12) + 1 : 0)).filter(Boolean);
  const re = (src, flags = 'g') => new RegExp(src, flags);

  // ---- gather every text unit
  const units = [];
  const clean = (x) => String(x).replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\\n/g, '\n').replace(/[′’]/g, "'");
  for (const f of S.__files) {
    const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
    // each string literal is one unit, so a claim never runs across two pieces of text
    for (const m of src.matchAll(/'((?:[^'\\\n]|\\.){12,})'|`((?:[^`\\]|\\.){12,})`|"((?:[^"\\\n]|\\.){12,})"/g)) units.push({ where: f, text: clean(m[1] || m[2] || m[3]) });
  }
  // generated text that never appears literally in the source; questions joined to their answers
  const R = S.__reelData();
  for (const deck of ['concepts', 'rules', 'forms', 'nak', 'yogas', 'simple', 'vargas']) R[deck].forEach((r) => units.push({ where: `reel "${r.title}"`, text: clean(`${r.title}\n${r.line}\n${r.q} ${r.a}`) }));
  Object.entries(S.PRACTICE).forEach(([k, list]) => list.forEach(([q, a]) => units.push({ where: `practice ${k}`, text: clean(`${q} ${a}`) })));
  (S.FLASH || []).forEach(([q, a]) => units.push({ where: 'flashcard', text: clean(`${q} ${a}`) }));
  t.ok('collected the site text', units.length > 2000, `${units.length} units`);

  const fails = {}; const checked = {};
  const claim = (kind, ok, u, what) => { checked[kind] = (checked[kind] || 0) + 1; if (!ok) (fails[kind] = fails[kind] || []).push(`${u.where}: ${what}`); };
  // clauses; a question stays joined to its answer ("Mars is exalted at…? Capricorn 28°.")
  const clauses = (txt) => txt.split(/(?<=[.!])\s+(?=[A-Z])|\n|;|·/);

  for (const u of units) for (const s of clauses(u.text)) {
    // 1. sign lords
    for (const m of s.matchAll(re(`\\b(${SIG})\\b\\s*[(:,]\\s*(?:lord|ruled by|ruler)[:\\s]+(?:the\\s+)?(${PLA})\\b`))) claim('sign lord', K.SIGN_LORD[sIdx(m[1])] === m[2], u, m[0]);
    for (const m of s.matchAll(re(`\\blord of (${SIG}) is (?:the\\s+)?(${PLA})\\b`))) claim('sign lord', K.SIGN_LORD[sIdx(m[1])] === m[2], u, m[0]);
    for (const m of s.matchAll(re(`\\b(${SIG}) is ruled by (?:the\\s+)?(${PLA})\\b`))) claim('sign lord', K.SIGN_LORD[sIdx(m[1])] === m[2], u, m[0]);
    for (const m of s.matchAll(re(`\\b(${PLA}) (?:rules|owns|lords) (${SIG})(?:(?:,| and) (${SIG}))?\\b`))) for (const x of [m[2], m[3]].filter(Boolean)) claim('sign lord', K.SIGN_LORD[sIdx(x)] === m[1], u, m[0]);
    // "Aries (Mars) and Libra (Venus)": a sign followed by a planet in brackets names its lord
    for (const m of s.matchAll(re(`\\b(${SIG}) \\((${PLA})\\)`))) {
      if (/\b(?:in|from|to|at|into)\s+$/.test(s.slice(Math.max(0, m.index - 6), m.index))) continue; // a placement, not a lordship
      claim('sign lord', K.SIGN_LORD[sIdx(m[1])] === m[2], u, m[0]);
    }

    // 2. exaltation / debilitation sign, and the degree when given
    for (const m of s.matchAll(re(`\\b(${PLA})\\b(?:'s)?[^.!]{0,20}?\\b(exalt\\w*|uchcha|debilitat\\w*|neecha)\\b(?: (?:sign|point))?(?: is| at| in|:)?[\\s…?:.]*(?:in\\s+)?(${SIG})(?:\\s+(\\d+)\\s*°?)?`))) {
      const k = K.PLANETS[m[1]]; const deb = /debil|neecha/.test(m[2]); const want = deb ? k.deb : k.ex;
      claim('exaltation/debilitation', m[3] === want[0] && (!m[4] || +m[4] === want[1]), u, `${m[0]}  (notes: ${deb ? 'debilitated' : 'exalted'} ${want[0]} ${want[1]}°)`);
    }
    // "Mars in Aries, Scorpio (own) or Capricorn (exalted)", "Libra (4th, exalted)": the nearest planet named before it
    for (const m of s.matchAll(re(`\\b(${SIG}) \\(([^)]{0,16})\\)`))) {
      const tag = /exalt/.test(m[2]) ? 'ex' : /debilit/.test(m[2]) ? 'deb' : /(^|, )own( sign)?$/.test(m[2]) ? 'own' : null; if (!tag) continue;
      const pm = [...s.slice(0, m.index).matchAll(re(`\\b(${PLA})\\b`))].pop(); if (!pm) continue;
      const k = K.PLANETS[pm[1]];
      claim(tag === 'own' ? 'own sign' : 'exaltation/debilitation', tag === 'own' ? k.own.includes(m[1]) : k[tag][0] === m[1], u, `${pm[1]} … ${m[0]}`);
    }
    // compact lists such as "Sun Ar 10 · Moon Ta 3" or "Sun: Aries 10°" in an exaltation context
    if (/exalt|uchcha/i.test(s) && !/debil|neecha/i.test(s)) for (const m of s.matchAll(re(`\\b(${PLA})\\b[^A-Za-z0-9]{1,4}(${SIG}|${Object.keys(AB).join('|')})\\s*(\\d+)°?`))) {
      const sg = AB[m[2]] !== undefined ? K.SIGNS[AB[m[2]]] : m[2]; const k = K.PLANETS[m[1]];
      if (sg === k.deb[0]) continue; // "Sun: Aries 10° and Libra 10°" pairs
      claim('exaltation degree', sg === k.ex[0] && +m[3] === k.ex[1], u, `${m[0]}  (notes: ${k.ex[0]} ${k.ex[1]}°)`);
    }

    // "Mars exaltation 28° Capricorn", "Moon deepest exaltation 3° Taurus"
    for (const m of s.matchAll(re(`\\b(${PLA})\\b(?:'s)? (?:deepest )?(exaltation|debilitation) (\\d+)° (${SIG})`))) {
      const k = K.PLANETS[m[1]][m[2] === 'exaltation' ? 'ex' : 'deb']; claim('exaltation/debilitation', m[4] === k[0] && +m[3] === k[1], u, `${m[0]}  (notes: ${k[0]} ${k[1]}°)`);
    }
    // "Mars in own sign (Aries, Scorpio) or exaltation (Capricorn)"
    for (const m of s.matchAll(re(`\\b(own signs?|exaltation|debilitation) \\(((?:${SIG})(?:, (?:${SIG}))*)\\)`))) {
      const pm = [...s.slice(0, m.index).matchAll(re(`\\b(${PLA})\\b`))].pop(); if (!pm) continue; const k = K.PLANETS[pm[1]];
      for (const x of m[2].split(', ')) claim(/^own/.test(m[1]) ? 'own sign' : 'exaltation/debilitation', /^own/.test(m[1]) ? k.own.includes(x) : k[m[1] === 'exaltation' ? 'ex' : 'deb'][0] === x, u, `${pm[1]} … ${m[0]}`);
    }
    // "Mars's moolatrikona? Aries 0°–12°", "Mercury moolatrikona Virgo (16°–20°)", "Mercury's moolatrikona sign? Virgo"
    for (const m of s.matchAll(re(`\\b(${PLA})(?:'s)? moolatrikona(?: sign)?\\??\\s*(${SIG})(?:\\s*\\(?(\\d+)°?\\s*[–-]\\s*(\\d+)°?)?`))) {
      const k = K.PLANETS[m[1]].mt; claim('moolatrikona', m[2] === k[0] && (!m[3] || (+m[3] === k[1] && +m[4] === k[2])), u, `${m[0]}  (notes: ${k[0]} ${k[1]}–${k[2]})`);
    }
    // 3. moolatrikona ranges, e.g. "Mars, Aries 0–12" in a moolatrikona context
    if (/moolatrikona|\bMT\b/i.test(s) || /^Moolatrikona/.test(u.text)) for (const m of s.matchAll(re(`\\b(${PLA})\\b[^A-Za-z0-9]{1,6}(${SIG})\\s+(\\d+)\\s*[–-]\\s*(\\d+)`))) {
      const k = K.PLANETS[m[1]].mt; claim('moolatrikona', m[2] === k[0] && +m[3] === k[1] && +m[4] === k[2], u, `${m[0]}  (notes: ${k[0]} ${k[1]}–${k[2]})`);
    }

    // 4. nakshatra lords
    for (const m of s.matchAll(re(`\\b(${NAKS})\\b[^.!]{0,30}?\\blord(?:ed by|:|\\s+is)?\\s+(${PL9})\\b`))) {
      if (re(`\\b(${NAKS})\\b`, '').test(m[0].slice(m[1].length))) continue; // another nakshatra sits nearer the lord
      claim('nakshatra lord', K.DASHA_ORDER[K.NAKSHATRAS.indexOf(m[1]) % 9] === m[2], u, m[0]);
    }
    for (const m of s.matchAll(re(`\\b(${PL9})-ruled nakshatras? in (${SIG})\\??[^A-Za-z]{0,12}(${NAKS})`))) {
      const i = K.NAKSHATRAS.indexOf(m[3]), a = i * 40 / 3, b = a + 40 / 3, sg = sIdx(m[2]) * 30;
      claim('nakshatra lord', K.DASHA_ORDER[i % 9] === m[1] && a < sg + 30 && b > sg, u, m[0]);
    }

    // 5. Vimshottari years: "Venus 20 years", "Lord: Ketu (7-year dasha)"
    if (!/balance|remain|left|elapsed|\bAD\b|antar|bhukti/i.test(s)) for (const m of s.matchAll(re(`\\b(${PL9})\\b(?:'s)?(?: mahadasha| dasha| MD)?(?: is| =| of|:|\\s)\\s*\\(?(\\d+)(?:-year| years?\\b)(?!\\s*\\d+\\s*m)`))) {
      claim('dasha years', K.PLANETS[m[1]].dasha === +m[2], u, m[0]);
    }

    // 6. combustion orbs in any clause about combustion
    if (/combust|asta/i.test(s)) for (const m of s.matchAll(/\b(Moon|Mars|Mercury|Jupiter|Venus|Saturn)\b(?:'s)?(?: (?:within|orb|is))?[\s:]*(\d+)°(?:\s*\((\d+)°\s*(?:R|retro\w*|when retrograde)\))?/g)) {
      const k = K.PLANETS[m[1]]; claim('combustion orb', +m[2] === k.comb || +m[2] === k.combR, u, `${m[0]}  (notes: ${k.comb}°${k.combR ? `, ${k.combR}° retrograde` : ''})`);
      if (m[3]) claim('combustion orb', +m[3] === k.combR, u, m[0]);
    }

    // 7. special aspects: "Mars aspects the 4th, 7th and 8th", "Saturn also looks at the 3rd and 10th"
    for (const m of s.matchAll(/\b(Mars|Jupiter|Saturn|Rahu|Ketu)\b(?: also)? (?:aspects|looks at|has (?:special )?aspects? on|casts (?:special )?aspects? on|special aspects?:?) (?:the )?((?:\d{1,2}(?:st|nd|rd|th)?(?:,\s*| and | & |\/)?(?:the )?)+)/g)) {
      if (/\b(?:in|from) (?:the )?\d|placed/.test(s.slice(Math.max(0, m.index - 25), m.index + m[1].length + 25))) continue; // "Saturn in the 4th aspects…" lists houses, not aspect numbers
      const nums = [...m[2].matchAll(/\d+/g)].map((x) => +x[0]);
      claim('aspects', nums.every((x) => K.ASPECTS[m[1]].includes(x)), u, `${m[0]}  (notes: ${K.ASPECTS[m[1]].join(', ')})`);
    }

    // 8. sign type: "Scorpio is fixed", "Gemini (dual)", "Cancer is a movable sign"
    for (const m of s.matchAll(re(`\\b(${SIG}) (?:is (?:a )?|\\()(movable|fixed|dual|chara|sthira|dwiswabhava|dviswabhava)\\b(?! \\/)`, 'gi'))) {
      const want = K.MODALITY[sIdx(m[1]) % 3]; const g = m[2].toLowerCase();
      claim('sign type', ({ chara: 'Movable', sthira: 'Fixed', dwiswabhava: 'Dual', dviswabhava: 'Dual' }[g] || g[0].toUpperCase() + g.slice(1)) === want, u, m[0]);
    }
    for (const m of s.matchAll(re(`\\b(${SIG}) is (?:an? )?(odd|even|fire|earth|air|water|fiery|earthy|airy|watery)\\b`, 'gi'))) {
      const i = sIdx(m[1]); const x = m[2].toLowerCase();
      const ok = x === 'odd' ? i % 2 === 0 : x === 'even' ? i % 2 === 1 : K.ELEMENT[i % 4].toLowerCase().slice(0, 3) === x.slice(0, 3).replace('fie', 'fir');
      claim('sign type', ok, u, m[0]);
    }

    // 9. lagna facts
    const lag = s.match(re(`\\b(${SIG})(?: \\(\\w+\\))? (?:lagna|ascendant)`, '')) || u.text.match(re(`\\b(${SIG})(?: \\(\\w+\\))? (?:lagna|ascendant)`, ''));
    const oneLagna = (u.text.match(re(`\\b(?:${SIG})(?: \\(\\w+\\))? (?:lagna|ascendant)`)) || []).length === 1;
    for (const m of s.matchAll(re(`\\b(${SIG}) (?:lagna|ascendant)[^.!]{0,25}?\\blagna lord(?: is|:)?\\s+(${PLA})\\b`, 'gi'))) claim('lagna lord', K.SIGN_LORD[sIdx(m[1])] === m[2], u, m[0]);
    for (const m of s.matchAll(re(`\\byogakaraka(?: for| of)? (?:an? )?(${SIG}) (?:lagna|ascendant)\\W{0,8}(?:is\\s+)?(${PLA}|None|none)\\b`))) claim('yogakaraka', (K.YOGAKARAKA[m[1]] || 'none') === m[2].toLowerCase().replace(/^(?!none)./, (c) => c.toUpperCase()).replace(/^none$/i, 'none'), u, m[0]);
    for (const m of s.matchAll(re(`\\b(${PLA}) is (?:the )?yogakaraka for ((?:(?:${SIG})(?:,? (?:and )?)?)+)`))) for (const x of m[2].match(re(SIG))) claim('yogakaraka', K.YOGAKARAKA[x] === m[1], u, m[0]);
    for (const m of s.matchAll(re(`\\b(${SIG}) (?:lagna|ascendant)[^.!]{0,30}?\\bbadhak\\w*(?: house)?[^0-9A-Za-z]{0,6}(?:is )?(?:the )?(\\d+)(?:st|nd|rd|th)`, 'gi'))) claim('badhaka', K.BADHAKA_HOUSE[sIdx(m[1]) % 3] === +m[2], u, m[0]);
    for (const m of s.matchAll(re(`\\bbadhaka house for (${SIG}) lagna\\?\\s*(\\d+)`))) claim('badhaka', K.BADHAKA_HOUSE[sIdx(m[1]) % 3] === +m[2], u, m[0]);
    for (const m of s.matchAll(re(`\\b(${SIG}) (?:lagna|ascendant)[,:]?[^.!]{0,60}?\\b(${PLA})\\b(?: owns| rules| is lord of|,? lord of)(?: the)? ((?:\\d+(?:st|nd|rd|th)?(?:,? and |, | & )?(?:the )?)+)`))) {
      const own = owns(sIdx(m[1]), m[2]); const nums = [...m[3].matchAll(/\d+/g)].map((x) => +x[0]);
      claim('house ownership', nums.every((x) => own.includes(x)), u, `${m[0]}  (${m[2]} owns ${own.join(' and ')})`);
    }
    for (const m of s.matchAll(re(`\\bBadhakesh for (${SIG})(?: \\(\\w+\\))? lagna\\??\\s+(${PLA})\\b`))) { const i = sIdx(m[1]); claim('badhaka', K.SIGN_LORD[(i + K.BADHAKA_HOUSE[i % 3] - 1) % 12] === m[2], u, m[0]); }
    for (const m of s.matchAll(re(`\\bMaraka for (${SIG}) lagna\\??\\s+(${PLA})\\b`))) { const i = sIdx(m[1]); claim('maraka', [K.SIGN_LORD[(i + 1) % 12], K.SIGN_LORD[(i + 6) % 12]].includes(m[2]), u, m[0]); }
    // "Saturn, lord of the 9th (Capricorn)": the planet must rule that sign
    for (const m of s.matchAll(re(`\\b(${PLA})\\b[,\\s—–-]+lord of (?:both )?the \\d+(?:st|nd|rd|th) \\((${SIG})\\)(?: and (?:the )?\\d+(?:st|nd|rd|th) \\((${SIG})\\))?`))) for (const x of [m[2], m[3]].filter(Boolean)) claim('sign lord', K.SIGN_LORD[sIdx(x)] === m[1], u, m[0]);
    if (lag && oneLagna) {
      const L0 = sIdx(lag[1]);
      // "Jupiter (7th and 10th lord)", "Jupiter (7th lord)"
      for (const m of s.matchAll(re(`\\b(${PLA}) \\((\\d+)(?:st|nd|rd|th)?(?: and (\\d+)(?:st|nd|rd|th)?)? lords?\\)`))) {
        const own = owns(L0, m[1]); claim('house ownership', [m[2], m[3]].filter(Boolean).every((x) => own.includes(+x)), u, `${lag[0]}: ${m[0]}  (${m[1]} owns ${own.join(' and ')})`);
      }
      // "the 2nd (Taurus) and 7th (Libra)", "Capricorn (9th"
      for (const m of s.matchAll(re(`\\b(\\d+)(?:st|nd|rd|th) (?:house )?\\((${SIG})\\)`))) {
        const want = ((sIdx(m[2]) - L0 + 12) % 12) + 1; claim('house of a sign', +m[1] === want, u, `${lag[0]}: ${m[0]}  (${m[2]} is the ${want}th)`);
      }
      for (const m of s.matchAll(re(`\\b(${SIG}) \\((\\d+)(?:st|nd|rd|th)`))) {
        if (m[1] === lag[1] && +m[2] === 1) continue;
        const want = ((sIdx(m[1]) - L0 + 12) % 12) + 1; claim('house of a sign', +m[2] === want, u, `${lag[0]}: ${m[0]}  (${m[1]} is the ${want}th)`);
      }
    }
  }
  for (const kind of ['sign lord', 'exaltation/debilitation', 'exaltation degree', 'own sign', 'moolatrikona', 'nakshatra lord', 'dasha years', 'combustion orb', 'aspects', 'sign type', 'lagna lord', 'yogakaraka', 'badhaka', 'house ownership', 'house of a sign']) {
    const n = checked[kind] || 0, bad = fails[kind] || [];
    t.ok(`${kind}: ${n - bad.length}/${n} claims in the text agree with the notes`, !bad.length, bad.slice(0, 15).join('\n      '));
  }
  if (process.env.SHOW_CLAIMS) console.log(checked);
};
