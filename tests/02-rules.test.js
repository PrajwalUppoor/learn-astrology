/* Every calculation rule recomputed with separate code from the notes, at many points. */
module.exports = (t, S, K) => {
  const N = (x) => ((x % 360) + 360) % 360; const eps = 1e-7;
  // ---- divisional charts: every part of every sign, at its start, middle and end
  for (const [v, rule] of Object.entries(K.VARGA_RULES)) {
    t.ok(`${v} exists on the site`, !!S.VARGAS[v]);
    if (!S.VARGAS[v]) continue;
    let bad = [], pts = 0;
    for (let s = 0; s < 12; s++) {
      const cuts = new Set([0, 30]);
      for (let d = 0; d < 30; d += 0.05) { cuts.add(+d.toFixed(4)); }
      for (const d0 of cuts) for (const d of [d0 + eps, d0 - eps]) {
        if (d < 0 || d >= 30) continue; pts++;
        const want = ((rule(s, d) % 12) + 12) % 12, got = S.VARGAS[v].f(s * 30 + d);
        if (got !== want && bad.length < 3) bad.push(`${K.SIGNS[s]} ${d.toFixed(4)}° → site ${K.SIGNS[got]}, notes ${K.SIGNS[want]}`);
      }
    }
    t.ok(`${v}: every part of every sign (${pts} points)`, !bad.length, bad.join('; '));
    // the worked explanation shown with each answer gives the right part (or planet, for D30)
    let howBad = [];
    const D30P = { odd: [[5, 'Mars'], [10, 'Saturn'], [18, 'Jupiter'], [25, 'Mercury'], [30, 'Venus']], even: [[5, 'Venus'], [12, 'Mercury'], [20, 'Jupiter'], [25, 'Saturn'], [30, 'Mars']] };
    for (let s = 0; s < 12; s++) for (let d = 0.37; d < 30; d += 1.13) {
      const l = s * 30 + d, how = S.VARGAS[v].how ? String(S.VARGAS[v].how(l)).replace(/<[^>]+>/g, '') : '';
      if (!how) continue; let ok = true, want;
      if (v === 'D30') { want = D30P[s % 2 === 0 ? 'odd' : 'even'].find(([e]) => d < e)[1]; ok = how.includes(want); }
      else if (v === 'D2') { want = K.SIGNS[rule(s, d)]; ok = how.includes(want); }
      else if (['D3', 'D4'].includes(v)) { const k = (((rule(s, d) - s) % 12) + 12) % 12 + 1; want = k === 1 ? 'same sign' : `${k}th sign from ${K.SIGNS[s]}`; ok = how.includes(want) || (k === 1 && /same|itself|1st/i.test(how)); }
      else { want = Math.floor(d / (30 / K.VARGA_PARTS[v])) + 1; const m = how.match(/(?:Part|Navamsha|=)\s*(\d+)/); ok = !!m && +m[1] === want; }
      if (!ok && howBad.length < 3) howBad.push(`${K.SIGNS[s]} ${d.toFixed(2)}: "${how}" should give ${want}`);
    }
    t.ok(`${v}: worked explanation gives the right part`, !howBad.length, howBad.join('; '));
    // the simple rule animation (part plan) agrees with the rule
    if (S.vargaPlan) for (let s = 0; s < 12; s++) {
      const P = S.vargaPlan(v, s);
      t.eq(`${v} ${K.SIGNS[s]}: number of parts`, P.N, K.VARGA_PARTS[v]);
      const wrong = P.steps.filter((st) => st.t !== ((rule(s, (st.a + st.b) / 2) % 12) + 12) % 12);
      t.ok(`${v} ${K.SIGNS[s]}: animated parts land in the right signs`, !wrong.length, wrong.map((w) => `part ${w.i + 1} → ${K.SIGNS[w.t]}`).join(', '));
      if (['D9', 'D16', 'D20', 'D45'].includes(v)) t.eq(`${v} ${K.SIGNS[s]}: chart tag`, P.tag, ['Chara', 'Sthira', 'Dviswabhava'][s % 3]);
      if (['D2', 'D7', 'D10', 'D24', 'D30', 'D40'].includes(v)) t.eq(`${v} ${K.SIGNS[s]}: chart tag`, P.tag, s % 2 === 0 ? 'Odd' : 'Even');
      if (v === 'D27') t.eq(`D27 ${K.SIGNS[s]}: chart tag`, P.tag, K.ELEMENT[s % 4]);
      if (v === 'D2') t.eq(`D2 ${K.SIGNS[s]}: labels`, P.steps.map((x) => x.lab).join(), s % 2 === 0 ? 'Sun,Moon' : 'Moon,Sun');
    }
  }
  t.eq('D1 is the sign itself', [0, 45.5, 359.9].map((l) => S.VARGAS.D1.f(l)).join(), '0,1,11');

  // ---- nakshatra and pada
  { let bad = [];
    for (let l = 0; l < 360; l += 0.07) {
      const n = S.nakOf(l), i = Math.floor(l / (40 / 3)), pada = Math.floor((l % (40 / 3)) / (10 / 3)) + 1;
      if ((n.n !== K.NAKSHATRAS[i] || n.pada !== pada || n.lord !== K.DASHA_ORDER[i % 9]) && bad.length < 3) bad.push(`${l.toFixed(2)}° → ${n.n} ${n.pada}`);
    }
    t.ok('nakshatra, pada and lord at every 0.07°', !bad.length, bad.join('; '));
    t.eq('Ashwini starts at 0° and Revati ends at 360°', S.nakOf(0).n + '/' + S.nakOf(359.999).n, 'Ashwini/Revati');
    t.eq('Pushya pada 1 starts at Cancer 3°20′', S.nakOf(93 + 1 / 3 + eps).n + ' ' + S.nakOf(93 + 1 / 3 + eps).pada, 'Pushya 1');
  }
  // ---- tithi, yoga, karana
  { let bad = [];
    for (let sun = 0; sun < 360; sun += 17.3) for (let moon = 0; moon < 360; moon += 0.9) {
      const e = N(moon - sun), ti = Math.floor(e / 12) + 1;
      const tName = ti === 15 ? 'Purnima' : ti === 30 ? 'Amavasya' : K.TITHIS[(ti - 1) % 15];
      const tt = S.tithiOf(sun, moon);
      if ((tt.name !== tName || tt.paksha !== (ti <= 15 ? 'Shukla' : 'Krishna')) && bad.length < 3) bad.push(`tithi Sun ${sun} Moon ${moon}: ${tt.paksha} ${tt.name}, want ${tName}`);
      const yi = Math.floor(N(sun + moon) / (40 / 3));
      if (S.yogaOf(sun, moon).name !== K.YOGAS27[yi] && bad.length < 3) bad.push(`yoga Sun ${sun} Moon ${moon}: ${S.yogaOf(sun, moon).name}, want ${K.YOGAS27[yi]}`);
      const k = Math.floor(e / 6) + 1; const kName = K.KARANA_FIXED[k] || K.KARANA_MOVABLE[(k - 2) % 7];
      if (S.karanaOf(sun, moon).name !== kName && bad.length < 3) bad.push(`karana Sun ${sun} Moon ${moon}: ${S.karanaOf(sun, moon).name}, want ${kName}`);
    }
    t.ok('tithi, yoga and karana over the whole circle', !bad.length, bad.join('; '));
  }
  // ---- Vimshottari balance: (nakshatra end − Moon) × years ÷ 13°20′
  { let bad = [];
    for (let l = 0.01; l < 360; l += 0.37) {
      const i = Math.floor(l / (40 / 3)), lord = K.DASHA_ORDER[i % 9], want = ((i + 1) * (40 / 3) - l) * K.PLANETS[lord].dasha / (40 / 3);
      const n = S.nakOf(l), got = (n.start + S.NAKSPAN - l) * S.PL[n.lord].dasha / S.NAKSPAN;
      if ((Math.abs(got - want) > 1e-9 || n.lord !== lord) && bad.length < 3) bad.push(`${l.toFixed(2)}°: ${got} ${n.lord}, want ${want} ${lord}`);
    }
    t.ok('dasha balance formula at every 0.37°', !bad.length, bad.join('; '));
  }
  // ---- dignity of every planet in every sign
  for (const p of K.SEVEN) {
    const k = K.PLANETS[p];
    for (let s = 0; s < 12; s++) for (const d of [0.5, 5.5, 12.5, 18, 29.5]) {
      const sign = K.SIGNS[s]; let want;
      if (k.mt[0] === sign && d >= k.mt[1] && d < k.mt[2]) want = 'mt';
      else if (k.ex[0] === sign && k.mt[0] === sign && d >= k.mt[2]) want = 'own'; // Mercury in Virgo after its MT range (notes)
      else if (k.ex[0] === sign) want = 'ex';
      else if (k.deb[0] === sign) want = 'deb';
      else if (k.own.includes(sign)) want = 'own';
      else want = { F: 'fr', N: 'ne', E: 'en' }[Object.keys(K.FRIENDS[p]).find((r) => K.FRIENDS[p][r].includes(K.SIGN_LORD[s]))];
      t.eq(`dignity: ${p} in ${sign} ${d}°`, S.dignity(p, s * 30 + d).k, want);
    }
  }
  // ---- hora lords: Chaldean order from the day lord
  for (let w = 0; w < 7; w++) for (let h = 1; h <= 24; h++) {
    if (!S.CHALDEAN) break;
    const want = K.CHALDEAN[(K.CHALDEAN.indexOf(K.WEEK_LORD[w]) + h - 1) % 7];
    t.eq(`hora ${h} of ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][w]}day`, S.CHALDEAN[(S.CHALDEAN.indexOf(S.WEEK_LORD[w]) + h - 1) % 7], want);
  }
  t.eq('the next day lord is the 25th hora (skip 3 in Chaldean order)', K.WEEK_LORD.map((d, w) => K.CHALDEAN[(K.CHALDEAN.indexOf(d) + 24) % 7] === K.WEEK_LORD[(w + 1) % 7]).every(Boolean), true);
  // ---- angle and time helpers
  t.eq('dms', S.dms(24 + 13 / 60), "24°13'"); t.eq('dms with seconds', S.dms(14 + 12 / 60 + 40 / 3600, true), `14°12'40"`);
  t.eq('fmtLon', S.fmtLon(275 + 47 / 60), "Capricorn 5°47'");
  t.eq('hms', S.hms(738.8), '12h 18m 48s'); t.eq('clock wraps midnight', S.clock(1440 + 61), '01:01:00');
  t.eq('parseClock', S.parseClock('18:37:30'), 1117.5);
};
