/* Predictive Astrology — Paper II, Part 2 */
(() => {
const BHAVA = [
  ['Tanu', 'Self, body, health, appearance, character, fame, birthplace', 'Sun', 'Head'],
  ['Dhana', 'Wealth, family, speech, face, right eye, food, early education, death (maraka)', 'Jupiter (wealth), Mercury (speech)', 'Face, right eye'],
  ['Sahaja / Bhratru', 'Younger siblings, courage, efforts, short travels, communication, neighbours, hobbies', 'Mars; Mercury (communication)', 'Right ear, neck, right shoulder and arm'],
  ['Sukha / Matru', 'Mother, home, land and buildings, vehicles, happiness, education, mind', 'Moon (mother), Mars (land), Venus (vehicles), Mercury (education)', 'Chest, heart'],
  ['Putra', 'Children, intelligence, purva punya, mantra, devotion, speculation, higher education', 'Jupiter', 'Upper abdomen, stomach'],
  ['Ripu / Shatru', 'Enemies, debts (runa), disease (roga), litigation, service, maternal uncle, obstacles', 'Mars, Saturn; Mercury (maternal uncle)', 'Waist, intestines'],
  ['Kalatra / Yuvati', 'Spouse, marriage, partnerships, business, public, foreign travel, death (maraka)', 'Venus', 'Lower abdomen, pelvis'],
  ['Ayu / Randhra', 'Longevity, sudden events, accidents, inheritance, chronic disease, occult, mode of death', 'Saturn', 'Private parts'],
  ['Bhagya / Dharma', 'Fortune, dharma, guru, father, pilgrimage, long journeys, grandchildren', 'Jupiter (guru, fortune), Sun (father)', 'Thighs, hips'],
  ['Karma', 'Profession, status, authority, government, honour, deeds, father (north Indian view)', 'Sun, Mercury, Jupiter, Saturn', 'Knees'],
  ['Labha', 'Gains, income, elder siblings, friends, fulfilment of desires', 'Jupiter', 'Calves, ankles, left ear, left shoulder and arm'],
  ['Vyaya', 'Losses, expenses, moksha, foreign lands, hospital, imprisonment, bed pleasures, sleep', 'Saturn; Ketu (moksha); Venus (bed pleasures)', 'Feet, left eye'],
];
const CLASS = { Kendra: [1, 4, 7, 10], Trikona: [1, 5, 9], Panaphara: [2, 5, 8, 11], Apoklima: [3, 6, 9, 12], 'Dusthana (Trika)': [6, 8, 12], Upachaya: [3, 6, 10, 11], Trishadaya: [3, 6, 11], Maraka: [2, 7], 'Chaturashra': [4, 8], Moksha: [4, 8, 12], Artha: [2, 6, 10], Kama: [3, 7, 11] };
const CLASS_NOTE = {
  Kendra: 'Angles — pillars of the chart; strength and material success. Planets here are powerful.', Trikona: 'Trines — Lakshmi sthanas, houses of fortune and dharma. Lords are always auspicious.',
  Panaphara: 'Succedent houses following the kendras: accumulation and future.', Apoklima: 'Cadent houses (3, 6, 9, 12): weaker, of change and dispersal.',
  'Dusthana (Trika)': 'Evil houses of disease, longevity troubles and loss. Their lords are functional malefics.', Upachaya: 'Houses of growth: malefics improve here over time.',
  Trishadaya: '3, 6, 11 — their lords produce difficulty, disease and desire.', Maraka: 'Killer houses: 12th from the 8th and the 3rd, the two houses of longevity.',
  Chaturashra: '4th and 8th — houses that can cause trouble when transited by malefics.', Moksha: 'Liberation houses: watery trine.', Artha: 'Wealth trine: earthy.', Kama: 'Desire trine: airy.',
};
const SECTIONS = [
  { id: 'rashi', title: 'The twelve rashis', short: 'Rashis', sub: 'Pick a sign, or filter by element, modality, rising type and more. Body parts are those of the Kalapurusha.', exam: ['Dec 25 Q7-8, Dec 23 Q9, Jun 25 Q10'], render: rashi },
  { id: 'bhava', title: 'The twelve bhavas and their karakas', short: 'Bhavas', sub: 'Click a house in the chart. Use the groups to see kendras, trikonas, dusthanas and the rest.', exam: ['Jun 26 Q10, Jun 25 Q6-7, Dec 23 Q7, Dec 25 Q8d'], render: bhava },
  { id: 'graha', title: 'The nine grahas', short: 'Grahas', sub: 'Dignities, karakatwas and the natural friendships of each planet.', exam: ['Dec 25 Q10, Dec 23 Q10, Dec 24 Q7'], render: graha },
  { id: 'nakshatra', title: 'The 27 nakshatras', short: 'Nakshatras', sub: 'Tap a nakshatra for its meaning, symbol, deity, nature, body part, naming syllables and the traits of people born in it (from the notes). Filter by nature.', exam: ['Syllabus Topic 6'], render: (b) => window.renderNakExplorer(b) },
  { id: 'maitri', title: 'Planetary relationships: Panchadha maitri', short: 'Panchadha maitri', sub: 'Natural friendship + temporary friendship = compound (five-fold) relationship.', exam: ['Dec 24 Q10, Dec 25 Q8b, Dec 23 Q6b'], render: maitri },
  { id: 'aspects', title: 'Aspects (drishti)', short: 'Aspects', sub: 'Every planet aspects the 7th. Mars adds 4 and 8, Jupiter 5 and 9, Saturn 3 and 10 (Rahu and Ketu 5 and 9).', exam: ['Dec 25 Q6e, Dec 23 Q6c'], render: aspects },
  { id: 'lagna', title: 'Lagna lab: yogakaraka, badhaka, maraka', short: 'Lagna lab', sub: 'Choose an ascendant and see its functional benefics and malefics — the source of many fill-in-the-blanks.', exam: ['Every Paper II Part 2'], render: lagnaLab },
  { id: 'avastha', title: 'Avasthas and combustion', short: 'Avasthas', sub: 'States of a planet: age (Baladi), alertness (Jagradadi), and Deeptadi.', exam: ['Dec 24 Q8, Jun 23 Q8g'], render: avastha },
  { id: 'yogas', title: 'Yogas', short: 'Yogas', sub: 'Each yoga drawn on a sample chart. Step through to see the rule light up.', exam: ['Asked in every Paper II'], render: yogas },
  { id: 'analyzer', title: 'Chart analyser', short: 'Chart analyser', sub: 'Load any chart from a past paper and get every answer the paper asks: dignities, vargottama, kendras, apoklimas, aspects, yogas.', exam: ['Jun 26 Q8, Jun 24 Q8, Dec 24 Q2, Jun 23 Q8'], render: analyzer },
];
App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.predictive = SECTIONS.length;

function rashi(b) {
  const filters = { All: () => true, Fiery: (s) => s.el === 'Fire', Earthy: (s) => s.el === 'Earth', Airy: (s) => s.el === 'Air', Watery: (s) => s.el === 'Water', Movable: (s) => s.mod === 'Movable', Fixed: (s) => s.mod === 'Fixed', Dual: (s) => s.mod === 'Dual', Odd: (s) => s.sex.startsWith('Odd'), Even: (s) => s.sex.startsWith('Even'), Shirshodaya: (s) => s.rise === 'Shirshodaya', Prishtodaya: (s) => s.rise === 'Prishtodaya' };
  const box = el(`<div class="lab"><div class="controls" id="ra-f"></div><div class="split"><svg viewBox="0 0 400 400" class="stage" id="ra-svg" role="group" aria-label="Zodiac signs"></svg><div class="detail" id="ra-d"></div></div></div>`);
  b.appendChild(box);
  let f = 'All', cur = 0;
  const draw = () => {
    let s = ''; const C = 200;
    SIGNS.forEach((sg, i) => {
      const a0 = (180 - i * 30) * Math.PI / 180, a1 = (180 - (i + 1) * 30) * Math.PI / 180; const P = (a, r) => [C + r * Math.cos(a), C - r * Math.sin(a)];
      const [x1, y1] = P(a0, 190), [x2, y2] = P(a1, 190), [x3, y3] = P(a1, 80), [x4, y4] = P(a0, 80); const on = filters[f](sg); const col = { Fire: '#e8705f', Earth: '#7fcf9f', Air: '#8fb2ee', Water: '#b79cf0' }[sg.el];
      const [tx, ty] = P((a0 + a1) / 2, 140), [nx, ny] = P((a0 + a1) / 2, 105);
      s += `<g class="hot ${i === cur ? 'on' : ''}" data-i="${i}" tabindex="0"><path class="hl" d="M${x1} ${y1} A190 190 0 0 0 ${x2} ${y2} L${x3} ${y3} A80 80 0 0 1 ${x4} ${y4}Z" fill="${on ? col : 'rgba(18,25,56,.8)'}" fill-opacity="${on ? (i === cur ? .8 : .35) : 1}" stroke="#121938" stroke-width="2"/><text x="${tx}" y="${ty + 7}" text-anchor="middle" font-size="22" fill="${on ? '#121938' : '#555b7e'}" font-family="Tiro Devanagari Sanskrit">${sg.d}</text><text x="${nx}" y="${ny + 4}" text-anchor="middle" font-size="10" fill="${on ? '#121938' : '#555b7e'}" font-family="Hanken Grotesk" font-weight="600">${sg.n}</text></g>`;
    });
    s += `<text x="200" y="196" text-anchor="middle" font-size="13" fill="#a9a9c4" font-family="Hanken Grotesk">${f === 'All' ? 'Kalapurusha' : f}</text><text x="200" y="216" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">${SIGNS.filter(filters[f]).length} signs</text>`;
    $('#ra-svg', box).innerHTML = s;
    $$('#ra-svg .hot', box).forEach((g) => { g.onclick = () => { cur = +g.dataset.i; draw(); }; g.onkeydown = (e) => { if (e.key === 'Enter') { cur = +g.dataset.i; draw(); } }; });
    const sg = SIGNS[cur]; const ex = PORDER.filter((p) => PL[p].ex && PL[p].ex[0] === cur).map((p) => `${p} ${PL[p].ex[1]}°`); const db = PORDER.filter((p) => PL[p].deb && PL[p].deb[0] === cur).map((p) => p); const mt = PORDER.filter((p) => PL[p].mt && PL[p].mt[0] === cur).map((p) => `${p} ${PL[p].mt[1]}–${PL[p].mt[2]}°`);
    $('#ra-d', box).innerHTML = `<div class="sk">${sg.d} · ${sg.s}</div><h3>${sg.sym} ${sg.n}</h3><p>${sg.traits}</p><dl>
      <dt>Lord</dt><dd>${sg.lord}</dd><dt>Element</dt><dd>${sg.el}</dd><dt>Modality</dt><dd>${sg.mod} (${sg.guna})</dd><dt>Nature</dt><dd>${sg.sex}</dd><dt>Rising</dt><dd>${sg.rise} — strong by ${sg.strong.toLowerCase()}</dd><dt>Varna</dt><dd>${sg.varna}</dd><dt>Direction</dt><dd>${sg.dir}</dd><dt>Limbs</dt><dd>${sg.limbs}</dd><dt>Kalapurusha</dt><dd>${sg.body}</dd>
      <dt>Span</dt><dd>${cur * 30}°–${cur * 30 + 30}°; nakshatras ${[...new Set([0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => NAK[Math.floor((cur * 30 + k * 10 / 3 + .01) / NAKSPAN)].n))].join(', ')}</dd>
      ${ex.length ? `<dt>Exalted here</dt><dd class="t-good">${ex.join(', ')}</dd>` : ''}${db.length ? `<dt>Debilitated here</dt><dd class="t-bad">${db.join(', ')}</dd>` : ''}${mt.length ? `<dt>Moolatrikona</dt><dd class="t-gold">${mt.join(', ')}</dd>` : ''}</dl>`;
  };
  $('#ra-f', box).appendChild(segmented(Object.keys(filters).map((k) => [k, k]), 'All', (v) => { f = v; draw(); }));
  draw();
}

function bhava(b) {
  const box = el(`<div class="lab"><div class="controls" id="bv-c"></div><div class="split"><div id="bv-ch"></div><div class="detail" id="bv-d"></div></div></div>`);
  b.appendChild(box);
  let cur = 1, grp = null;
  const draw = () => {
    const hi = grp ? CLASS[grp] : [cur]; const by = {}; for (let h = 1; h <= 12; h++) by[h - 1] = [{ t: BHAVA[h - 1][0].split(' ')[0], col: hi.includes(h) ? '#e9b44c' : '#a9a9c4' }];
    $('#bv-ch', box).innerHTML = chartSVG(0, by, { clickable: true, highlightHouse: hi });
    $$('#bv-ch .hot', box).forEach((g) => g.onclick = () => { cur = +g.dataset.house; grp = null; $$('#bv-c button', box).forEach((x) => x.setAttribute('aria-pressed', x.textContent === 'Single house')); draw(); });
    if (grp) { $('#bv-d', box).innerHTML = `<h3>${grp}</h3><p class="sk">Houses ${CLASS[grp].join(', ')}</p><p>${CLASS_NOTE[grp]}</p>`; return; }
    const [n, k, kar, body] = BHAVA[cur - 1]; const groups = Object.keys(CLASS).filter((g) => CLASS[g].includes(cur));
    $('#bv-d', box).innerHTML = `<div class="sk">${ord(cur)} house</div><h3>${n} bhava</h3><p>${k}</p><dl><dt>Karaka</dt><dd>${kar}</dd><dt>Body (Kalapurusha)</dt><dd>${body}</dd><dt>Groups</dt><dd>${groups.map((g) => `<span class="pill gold">${g}</span>`).join(' ')}</dd><dt>Bhavat bhavam</dt><dd>${ord(cur)} from the ${ord(cur)} = <b>${ord(((cur - 1) * 2) % 12 + 1)}</b> house also carries its meaning; the 12th from it, the <b>${ord((cur + 10) % 12 + 1)}</b>, shows its loss.</dd></dl>`;
  };
  $('#bv-c', box).appendChild(segmented([['', 'Single house'], ...Object.keys(CLASS).map((k) => [k, k])], '', (v) => { grp = v || null; draw(); }));
  draw();
  b.appendChild(el(`<div class="callout small"><b>Maraka logic:</b> 8th and 3rd (8th from 8th) are houses of longevity; the 12th from each — the 7th and 2nd — destroy it. <b>Badhaka:</b> 11th for movable lagnas, 9th for fixed, 7th for dual. <b>Karako bhava nashaya:</b> a karaka placed in its own house harms that house (e.g. Jupiter in the 5th for children).</div>`));
}

function graha(b) {
  const box = el(`<div class="lab"><div class="controls" id="gr-c"></div><div class="detail" id="gr-d"></div></div>`);
  b.appendChild(box);
  const show = (p) => {
    const g = PL[p]; const r = NATREL[p];
    $('#gr-d', box).innerHTML = `<div class="split even"><div><div class="sk">${g.s}</div><h3><span style="color:${g.col}">${g.sym}</span> ${p}</h3><p>${g.kar}</p><dl>
      <dt>Nature</dt><dd>${g.nat}</dd><dt>Role in court</dt><dd>${g.cab}</dd><dt>Avatar</dt><dd>${g.av}</dd><dt>Guna / tattva</dt><dd>${g.guna} / ${g.tat}</dd><dt>Gender / varna</dt><dd>${g.sex} / ${g.varna}</dd><dt>Direction</dt><dd>${g.dir}</dd><dt>Gem / metal</dt><dd>${g.gem} / ${g.metal}</dd><dt>Vimshottari</dt><dd>${g.dasha} years</dd></dl></div>
      <div><dl><dt>Exaltation</dt><dd class="t-good">${g.ex ? `${SIGNS[g.ex[0]].n} ${g.ex[1]}°` : 'Taurus / Gemini (Rahu), Scorpio / Sagittarius (Ketu) — not agreed'}</dd><dt>Debilitation</dt><dd class="t-bad">${g.deb ? `${SIGNS[g.deb[0]].n} ${g.deb[1]}°` : 'opposite of exaltation'}</dd><dt>Moolatrikona</dt><dd class="t-gold">${g.mt ? `${SIGNS[g.mt[0]].n} ${g.mt[1]}°–${g.mt[2]}°` : '—'}</dd><dt>Own signs</dt><dd>${g.own.length ? g.own.map((i) => SIGNS[i].n).join(', ') : p === 'Rahu' ? 'Co-ruler of Aquarius' : 'Co-ruler of Pisces'}</dd>
      <dt>Combust within</dt><dd>${g.comb ? g.comb + '°' : p === 'Sun' ? '—' : 'never combust'}</dd><dt>Directional strength</dt><dd>${g.dig ? `${ord(g.dig)} house` : '—'}</dd><dt>Aspects</dt><dd>${ASPECTS[p].map(ord).join(', ')}</dd>
      ${r ? `<dt>Friends</dt><dd class="t-good">${r.F.join(', ') || '—'}</dd><dt>Neutral</dt><dd>${r.N.join(', ') || '—'}</dd><dt>Enemies</dt><dd class="t-bad">${r.E.join(', ') || 'none'}</dd>` : ''}</dl></div></div>`;
  };
  $('#gr-c', box).appendChild(segmented(PORDER.map((p) => [p, `${PL[p].sym} ${p}`]), 'Sun', show)); show('Sun');
  b.appendChild(el(`<div class="tbl-wrap"><table><thead><tr><th>Planet</th><th>Exaltation</th><th>Debilitation</th><th>Moolatrikona</th><th>Own</th><th>Dig bala</th></tr></thead><tbody>${PORDER.slice(0, 7).map((p) => { const g = PL[p]; return `<tr><td style="color:${g.col}">${g.sym} ${p}</td><td>${SIGNS[g.ex[0]].n} ${g.ex[1]}°</td><td>${SIGNS[g.deb[0]].n} ${g.deb[1]}°</td><td>${SIGNS[g.mt[0]].n} ${g.mt[1]}–${g.mt[2]}°</td><td>${g.own.map((i) => SIGNS[i].n).join(', ')}</td><td>${ord(g.dig)}</td></tr>`; }).join('')}</tbody></table></div>
    <p class="small muted">Uchchabhilashi: within one sign of, and moving toward, exaltation (good). Neechabhilashi: moving toward debilitation (poor). Natural benefics: Jupiter, Venus, waxing Moon, unafflicted Mercury. Natural malefics: Sun (mild), Mars, Saturn, Rahu, Ketu, waning Moon. Saturn and Mercury are neuter; Rahu is "Shanivat", Ketu "Kujavat".</p>`));
}

function maitri(b) {
  b.appendChild(el(`<div class="tbl-wrap"><table><thead><tr><th>Natural</th>${PORDER.slice(0, 7).map((p) => `<th class="c">${PL[p].a}</th>`).join('')}</tr></thead><tbody>${PORDER.slice(0, 7).map((a) => `<tr><td style="color:${PL[a].col}">${a}</td>${PORDER.slice(0, 7).map((c) => { if (a === c) return '<td class="c muted">—</td>'; const r = natRel(a, c); return `<td class="c"><span class="pill ${r === 'F' ? 'good' : r === 'E' ? 'bad' : ''}">${r}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="small muted">Read across: how the row planet regards the column planet. Rule: lords of the 2nd, 4th, 5th, 8th, 9th and 12th from a planet's moolatrikona, plus its exaltation lord, are friends; if a planet is friend by one sign and enemy by the other, it is neutral.</p>`));
  const box = el(`<div class="lab"><p class="lab-title">Five-fold relationship calculator</p><p class="lab-hint">Temporary friends sit in the 2nd, 3rd, 4th, 10th, 11th or 12th from each other; all other positions make temporary enemies.</p>
    <div class="controls"><label class="field">Planet A<select id="mt-a">${PORDER.slice(0, 7).map((p) => `<option>${p}</option>`).join('')}</select></label><label class="field">in house<input type="number" id="mt-ha" value="1" min="1" max="12"></label><label class="field">Planet B<select id="mt-b">${PORDER.slice(0, 7).map((p, i) => `<option ${i === 4 ? 'selected' : ''}>${p}</option>`).join('')}</select></label><label class="field">in house<input type="number" id="mt-hb" value="4" min="1" max="12"></label></div>
    <div class="readout" id="mt-r"></div>
    <div class="tbl-wrap"><table><thead><tr><th>Natural</th><th>+ Temporary</th><th>= Compound</th></tr></thead><tbody><tr><td>Friend</td><td>Friend</td><td class="t-good">Adhimitra (great friend)</td></tr><tr><td>Friend</td><td>Enemy</td><td>Sama (neutral)</td></tr><tr><td>Neutral</td><td>Friend</td><td class="t-good">Mitra (friend)</td></tr><tr><td>Neutral</td><td>Enemy</td><td class="t-bad">Shatru (enemy)</td></tr><tr><td>Enemy</td><td>Friend</td><td>Sama (neutral)</td></tr><tr><td>Enemy</td><td>Enemy</td><td class="t-bad">Adhishatru (great enemy)</td></tr></tbody></table></div></div>`);
  b.appendChild(box);
  const upd = () => {
    const A = $('#mt-a', box).value, B = $('#mt-b', box).value, ha = +$('#mt-ha', box).value, hb = +$('#mt-hb', box).value;
    if (A === B) { $('#mt-r', box).innerHTML = '<div>Pick two different planets.</div>'; return; }
    const nat = natRel(A, B); const d = ((hb - ha + 12) % 12) + 1; const tmp = [2, 3, 4, 10, 11, 12].includes(d) ? 'F' : 'E';
    const C = { FF: 'Adhimitra', FE: 'Sama', NF: 'Mitra', NE: 'Shatru', EF: 'Sama', EE: 'Adhishatru' }[nat + tmp];
    $('#mt-r', box).innerHTML = `<div><small>Natural (${A} → ${B})</small><b>${{ F: 'Friend', N: 'Neutral', E: 'Enemy' }[nat]}</b></div><div><small>${B} is ${ord(d)} from ${A}</small><b>Temporary ${tmp === 'F' ? 'friend' : 'enemy'}</b></div><div><small>Compound</small><b class="${C.includes('mitra') || C === 'Mitra' ? 't-good' : C.includes('hatru') ? 't-bad' : ''}">${C}</b></div>`;
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();
}

function aspects(b) {
  const box = el(`<div class="lab"><div class="controls"><label class="field">Planet<select id="as-p">${PORDER.map((p) => `<option>${p}</option>`).join('')}</select></label><label class="field">Placed in house<input type="number" id="as-h" value="1" min="1" max="12"></label></div>
    <div class="split even"><div id="as-ch"></div><div class="detail" id="as-d"></div></div></div>`);
  b.appendChild(box);
  const centre = (h) => houseCenter(0, h);
  const upd = () => {
    const p = $('#as-p', box).value, h = +$('#as-h', box).value || 1; const asp = ASPECTS[p].map((n) => ((h + n - 2) % 12) + 1);
    let svg = chartSVG(0, { [h - 1]: [{ t: PL[p].a, col: PL[p].col }] }, { highlightHouse: asp });
    const [x0, y0] = centre(h); let arrows = `<defs><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e9b44c"/></marker></defs>`;
    asp.forEach((t, i) => { const [x1, y1] = centre(t); arrows += `<line x1="${x0}" y1="${y0}" x2="${x0 + (x1 - x0) * .86}" y2="${y0 + (y1 - y0) * .86}" stroke="#e9b44c" stroke-width="2" marker-end="url(#aa)" stroke-dasharray="300" stroke-dashoffset="${REDUCED ? 0 : 300}">${REDUCED ? '' : `<animate attributeName="stroke-dashoffset" from="300" to="0" dur=".6s" begin="${i * .15}s" fill="freeze"/>`}</line>`; });
    $('#as-ch', box).innerHTML = svg.replace('</svg>', arrows + '</svg>');
    $('#as-d', box).innerHTML = `<h3 style="color:${PL[p].col}">${PL[p].sym} ${p} in the ${ord(h)}</h3><p>Full aspect on the ${ASPECTS[p].map(ord).join(', ')} from itself → houses <b>${asp.join(', ')}</b>.</p><p class="small muted">Classical partial aspects: every planet gives ¾ to the 4th and 8th, ½ to the 5th and 9th, ¼ to the 3rd and 10th. Mars, Jupiter and Saturn make their special ones full. In degrees: 3rd = 60°, 4th = 90°, 5th = 120°, 7th = 180°, 8th = 210°, 9th = 240°, 10th = 270°.</p>`;
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();
}

function lagnaLab(b) {
  const box = el(`<div class="lab"><div class="controls"><label class="field">Ascendant (lagna)${signSelect(10)}</label></div><div class="split"><div id="ll-ch"></div><div><div class="readout" id="ll-r"></div><div class="tbl-wrap"><table><thead><tr><th>Planet</th><th>Owns houses</th><th>Functional nature (ICAS table)</th></tr></thead><tbody id="ll-t"></tbody></table></div></div></div></div>`);
  b.appendChild(box);
  const TAG = { FB: ['Functional benefic', 'good'], FM: ['Functional malefic', 'bad'], FN: ['Neutral', ''], YK: ['Yogakaraka', 'gold'], Mr: ['Maraka', 'bad'], Bd: ['Badhakesh', 'sky'] };
  const upd = () => {
    const ls = +$('select', box).value; const f = lagnaFacts(ls);
    const by = {}; for (let h = 0; h < 12; h++) by[(ls + h) % 12] = [{ t: SIGN_LORD[(ls + h) % 12].slice(0, 2), col: '#a9a9c4' }];
    $('#ll-ch', box).innerHTML = chartSVG(ls, by, { highlightHouse: [f.badhakaHouse, 2, 7] });
    $('#ll-r', box).innerHTML = `<div><small>Lagna lord</small><b>${f.lord}</b></div><div><small>Yogakaraka</small><b>${f.yk || 'none'}</b></div><div><small>Badhaka (${ord(f.badhakaHouse)} house, ${SIGNS[f.badhakaSign].n})</small><b>${f.badhakaLord}</b></div><div><small>Marakas (2nd, 7th lords)</small><b>${[...new Set(f.marakas)].join(', ')}</b></div><div><small>8th lord</small><b>${f.eighth}</b></div><div><small>Lagna = 8th lord too?</small><b>${f.lord === f.eighth ? 'Yes' : 'No'}</b></div>`;
    $('#ll-t', box).innerHTML = PORDER.slice(0, 7).map((p, i) => `<tr><td style="color:${PL[p].col}">${PL[p].sym} ${p}</td><td>${housesOwned(ls, p).join(', ')}</td><td>${FUNC_TABLE[ls][i].split(' ').map((t) => `<span class="pill ${TAG[t][1]}">${TAG[t][0]}</span>`).join(' ')}</td></tr>`).join('');
  };
  $('select', box).addEventListener('input', upd); upd();
  b.appendChild(el(`<div class="tbl-wrap"><table><thead><tr><th>Lagna</th><th>Yogakaraka</th><th>Badhaka house / lord</th><th>Marakas</th><th>Kendradhipati dosha</th></tr></thead><tbody>${SIGNS.map((s, i) => { const f = lagnaFacts(i); const kd = PORDER.slice(0, 7).filter((p) => ['Jupiter', 'Venus', 'Mercury', 'Moon'].includes(p) && p !== f.lord && housesOwned(i, p).some((h) => [4, 7, 10].includes(h)) && !housesOwned(i, p).some((h) => [5, 9].includes(h))); return `<tr><td>${s.n}</td><td class="${f.yk ? 't-gold' : 'muted'}">${f.yk || '—'}</td><td>${ord(f.badhakaHouse)} / ${f.badhakaLord}</td><td>${[...new Set(f.marakas)].join(', ')}</td><td class="small">${kd.join(', ') || '—'}</td></tr>`; }).join('')}</tbody></table></div>
    <div class="prose small"><p><b>Yogakaraka</b> owns a kendra and a trikona at once: Saturn for Taurus and Libra, Mars for Cancer and Leo, Venus for Capricorn and Aquarius. The Check Saturn: for Taurus lagna it rules Capricorn (9th, trikona) and Aquarius (10th, kendra); for Libra lagna, Capricorn (4th, kendra) and Aquarius (5th, trikona). For Virgo lagna it rules the 5th and 6th (trikona + dusthana), so it is <b>not</b> yogakaraka — one slide in the class notes says “Taurus and Virgo”, but the notes’ own table and the classics give Taurus and Libra. The Sun and Moon own one sign each, so they can never be yogakaraka; Jupiter and Mercury can't either, because for their kendra-trikona combinations the other sign is a dusthana or they own two kendras.</p>
    <p><b>Kendradhipatya dosha:</b> natural benefics owning kendras (4, 7, 10) lose their beneficence and become neutral; natural malefics owning kendras lose maleficence. The lagna lord is exempt. Example: for Gemini lagna, Jupiter (7th and 10th lord) is affected.</p>
    <p><b>Same lagna lord and 8th lord:</b> Aries (Mars) and Libra (Venus). <b>Mercury for Capricorn</b> (6th and 9th) acts benefic because its moolatrikona Virgo is the 9th.</p></div>`));
}

function avastha(b) {
  b.appendChild(el(`<div class="split even"><div class="lab plain"><p class="lab-title">Baladi avastha (age of the planet)</p><p class="lab-hint">Odd signs run Bala → Mrita; even signs run the reverse.</p>
    <div class="controls"><label class="field">Sign${signSelect(4)}</label><label class="field">Degree<input type="number" id="av-d" value="3" min="0" max="29"></label></div><div class="readout" id="av-r"></div>
    <div class="tbl-wrap"><table><thead><tr><th>Degrees</th><th>Odd sign</th><th>Even sign</th><th>Result</th></tr></thead><tbody><tr><td>0–6</td><td>Bala (infant)</td><td>Mrita</td><td>¼ / nil</td></tr><tr><td>6–12</td><td>Kumara (youth)</td><td>Vriddha</td><td>½ / little</td></tr><tr><td>12–18</td><td>Yuva (adult)</td><td>Yuva</td><td>full</td></tr><tr><td>18–24</td><td>Vriddha (old)</td><td>Kumara</td><td>little / ½</td></tr><tr><td>24–30</td><td>Mrita (dead)</td><td>Bala</td><td>nil / ¼</td></tr></tbody></table></div></div>
    <div><div class="tbl-wrap"><table><thead><tr><th>Deeptadi avastha</th><th>Condition</th><th>Result</th></tr></thead><tbody>${[['Deepta', 'Exalted', 'Success'], ['Swastha', 'Own sign', 'Comfort, fame'], ['Mudita', "Friend's sign", 'Wealth, happiness'], ['Deena', 'Debilitated', 'Sorrow'], ['Supta', "Enemy's sign", 'Sorrow, fear of enemies'], ['Nipeedita', 'Defeated in planetary war', 'Loss of money'], ['Mushita', 'Combust (heliacal setting)', 'Failure, loss of money'], ['Pariheena', 'Approaching debilitation', 'Failure, loss of money'], ['Suveerya', 'Approaching exaltation', 'Conveyances and gold'], ['Ativeerya', 'In benefic vargas', 'Political success, valuable contacts']].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
    <p class="small muted"><b>Jagradadi:</b> Jagrat (awake) in own or exaltation sign — full results; Swapna (dreaming) in friend's or neutral sign — medium; Sushupti (deep sleep) in enemy's or debilitation sign — poor. <b>Lajjitadi</b> (mood): Lajjita, Garvita, Kshudhita, Trashita, Mudita, Kshobhita.</p></div></div>`));
  const upd = () => { const s = +$('select', b).value, d = +$('#av-d', b).value || 0; const idx = Math.min(4, Math.floor(d / 6)); const names = ['Bala', 'Kumara', 'Yuva', 'Vriddha', 'Mrita']; const n = isOdd(s) ? names[idx] : names[4 - idx]; $('#av-r', b).innerHTML = `<div><small>${isOdd(s) ? 'Odd' : 'Even'} sign, ${d}°</small><b>${n} avastha</b></div>`; };
  $$('input,select', b.firstChild).forEach((x) => x.addEventListener('input', upd)); upd();
}

const YOGA_DEFS = [
  { n: 'Ruchaka (Mars)', g: 'Pancha Mahapurusha', rule: 'Mars in own sign (Aries, Scorpio) or exaltation (Capricorn) in a kendra from lagna.', res: 'Bold, strong, commander, famous, defeats enemies.', ex: { lag: 0, pl: { Mars: 9 }, hl: [10] } },
  { n: 'Bhadra (Mercury)', g: 'Pancha Mahapurusha', rule: 'Mercury in Gemini or Virgo in a kendra.', res: 'Learned, eloquent, clever, long-lived, skilled in arts.', ex: { lag: 2, pl: { Mercury: 5 }, hl: [4] } },
  { n: 'Hamsa (Jupiter)', g: 'Pancha Mahapurusha', rule: 'Jupiter in Sagittarius, Pisces or Cancer in a kendra.', res: 'Virtuous, learned, respected like a king, long life.', ex: { lag: 0, pl: { Jupiter: 3 }, hl: [4] } },
  { n: 'Malavya (Venus)', g: 'Pancha Mahapurusha', rule: 'Venus in Taurus, Libra or Pisces in a kendra. For Aries lagna, Venus in Libra (7th).', res: 'Beautiful, wealthy, comforts, vehicles, artistic.', ex: { lag: 0, pl: { Venus: 6 }, hl: [7] } },
  { n: 'Sasa (Saturn)', g: 'Pancha Mahapurusha', rule: 'Saturn in Capricorn, Aquarius or Libra in a kendra.', res: 'Leader of masses, head of a town, hard-working, powerful.', ex: { lag: 3, pl: { Saturn: 6 }, hl: [4] } },
  { n: 'Sunapha', g: 'Lunar', rule: 'Any planet except the Sun in the 2nd from the Moon.', res: 'Self-earned wealth, fame, intelligence.', ex: { lag: 0, pl: { Moon: 3, Mars: 4 }, hl: [4, 5] } },
  { n: 'Anapha', g: 'Lunar', rule: 'Any planet except the Sun in the 12th from the Moon.', res: 'Charming, healthy, famous, happy.', ex: { lag: 0, pl: { Moon: 3, Venus: 2 }, hl: [3, 4] } },
  { n: 'Durudhara', g: 'Lunar', rule: 'Planets (not the Sun) in both the 2nd and the 12th from the Moon.', res: 'Wealth, vehicles, charity, high position.', ex: { lag: 0, pl: { Moon: 3, Venus: 2, Mars: 4 }, hl: [3, 4, 5] } },
  { n: 'Kemadruma', g: 'Lunar', rule: 'No planet (other than the Sun) in the 2nd or 12th from the Moon. Cancelled by a planet in a kendra from lagna or Moon, or Jupiter aspecting lagna.', res: 'Poverty and misery if uncancelled.', ex: { lag: 0, pl: { Moon: 3, Sun: 4, Saturn: 8 }, hl: [3, 4, 5] } },
  { n: 'Gajakesari', g: 'Lunar', rule: 'Jupiter in a kendra (1, 4, 7, 10) from the Moon, unafflicted.', res: 'Lion-like vigour with elephant-like dignity; fame, status.', ex: { lag: 0, pl: { Moon: 1, Jupiter: 4 }, hl: [2, 5] } },
  { n: 'Chandra-Mangala', g: 'Lunar', rule: 'Moon and Mars conjoined or in mutual 7th aspect.', res: 'Wealth, often by bold or unscrupulous means; harsh to mother.', ex: { lag: 0, pl: { Moon: 2, Mars: 8 }, hl: [3, 9] } },
  { n: 'Shakata', g: 'Lunar', rule: 'Moon in the 6th, 8th or 12th from Jupiter.', res: 'Ups and downs like a cart wheel; insecurity.', ex: { lag: 0, pl: { Jupiter: 1, Moon: 6 }, hl: [2, 7] } },
  { n: 'Chandradhi (Adhi)', g: 'Lunar', rule: 'Benefics in the 6th, 7th and/or 8th from the Moon.', res: 'High position, wealth, victory over rivals.', ex: { lag: 0, pl: { Moon: 0, Mercury: 5, Jupiter: 6, Venus: 7 }, hl: [6, 7, 8] } },
  { n: 'Amala', g: 'Lunar / lagna', rule: 'A benefic in the 10th from lagna or the Moon.', res: 'Spotless reputation, charitable, honoured.', ex: { lag: 0, pl: { Jupiter: 9 }, hl: [10] } },
  { n: 'Vesi', g: 'Solar', rule: 'ICAS notes: a planet (except Moon, Rahu and Ketu) in the 2nd from the Sun. (BPHS: any planet but the Moon.)', res: 'Lucky, rich, honoured, happy, virtuous, balanced, kind and dignified. Classical texts add: with a malefic the results turn adverse.', ex: { lag: 0, pl: { Sun: 4, Mars: 5 }, hl: [5, 6] } },
  { n: 'Vasi (Vosi)', g: 'Solar', rule: 'ICAS notes: a <b>benefic</b> planet (except Moon, Rahu and Ketu) in the 12th from the Sun. (BPHS counts any planet but the Moon, giving adverse results with a malefic.)', res: 'Venus: virtuous, charming, diplomatic. Jupiter: strong, intelligent, wise. Mercury: obedient, beautiful, melodious speech.', ex: { lag: 0, pl: { Sun: 4, Mercury: 3 }, hl: [4, 5] } },
  { n: 'Ubhayachari', g: 'Solar', rule: 'ICAS notes: a planet (except Moon, Rahu and Ketu) in both the 2nd and the 12th from the Sun — Vesi and Vosi together.', res: 'King or equal to a king, excellent oratory, fortune, enthusiasm and comforts. Confronted by malefics, the results turn contrary.', ex: { lag: 0, pl: { Sun: 4, Mercury: 3, Venus: 5 }, hl: [4, 5, 6] } },
  { n: 'Budha-Aditya', g: 'Solar', rule: 'Sun and Mercury together. Best in Gemini, Leo or Virgo, when Mercury is not deeply combust.', res: 'Intelligence, sudden rise, status.', ex: { lag: 0, pl: { Sun: 4, Mercury: 4 }, hl: [5] } },
  { n: 'Viparita Raja (Harsha, Sarala, Vimala)', g: 'Lagna', rule: 'Lord of 6, 8 or 12 placed in 6 (Harsha), 8 (Sarala) or 12 (Vimala). Unlike ordinary raja yogas, success comes after a reversal — through the fall of enemies or obstacles.', res: 'Harsha: health, victory. Sarala: long life, fearless. Vimala: frugal, independent, good conduct.', ex: { lag: 0, pl: { Mercury: 7 }, hl: [6, 8] } },
  { n: 'Neecha Bhanga Raja', g: 'Lagna', rule: 'A debilitated planet\'s fall is cancelled: e.g. the lord of its debilitation sign or exaltation sign is in a kendra from lagna or Moon, or the planet is aspected by its debilitation lord.', res: 'Rise after early struggle; can give raja yoga results.', ex: { lag: 0, pl: { Jupiter: 9, Saturn: 3 }, hl: [10, 4] } },
  { n: 'Jaya', g: 'Lagna', rule: '6th lord debilitated and 10th lord exalted.', res: 'Victory, long life, success in undertakings.', ex: { lag: 0, pl: { Mercury: 11, Saturn: 6 }, hl: [12, 7] } },
  { n: 'Shubha / Papa Kartari', g: 'Lagna', rule: 'A house hemmed in by benefics (Shubha) or by malefics (Papa) on both sides.', res: 'Shubha protects that house; Papa damages only that house and its occupants.', ex: { lag: 0, pl: { Jupiter: 11, Venus: 1 }, hl: [12, 1, 2] } },
  { n: 'Mahabhagya', g: 'Lagna', rule: 'Male: day birth with lagna, Sun and Moon all in odd signs. Female: night birth with all three in even signs.', res: 'Great fortune, generosity, long life.', ex: { lag: 0, pl: { Sun: 4, Moon: 8 }, hl: [1, 5, 9] } },
];
function yogas(b) {
  const box = el(`<div class="lab"><div class="controls" id="yg-g"></div><div class="split"><div id="yg-ch"></div><div class="detail" id="yg-d"></div></div><div class="controls"><button class="btn ghost" id="yg-p" type="button">Previous</button><button class="btn" id="yg-n" type="button">Next yoga</button><span class="small muted" id="yg-c"></span></div></div>`);
  b.appendChild(box);
  let list = YOGA_DEFS, i = 0;
  const show = () => {
    const y = list[i]; const by = {}; Object.entries(y.ex.pl).forEach(([p, s]) => (by[s] = by[s] || []).push({ t: PL[p].a, col: PL[p].col }));
    $('#yg-ch', box).innerHTML = chartSVG(y.ex.lag, by, { highlightHouse: y.ex.hl });
    $('#yg-d', box).innerHTML = `<div class="sk">${y.g}</div><h3>${y.n} yoga</h3><p><b>Rule:</b> ${y.rule}</p><p><b>Result:</b> ${y.res}</p><p class="small muted">Example chart: ${SIGNS[y.ex.lag].n} lagna; highlighted houses carry the yoga.</p>`;
    $('#yg-c', box).textContent = `${i + 1} of ${list.length}`;
  };
  const groups = ['All', ...new Set(YOGA_DEFS.map((y) => y.g))];
  $('#yg-g', box).appendChild(segmented(groups.map((g) => [g, g]), 'All', (g) => { list = g === 'All' ? YOGA_DEFS : YOGA_DEFS.filter((y) => y.g === g); i = 0; show(); }));
  $('#yg-n', box).onclick = () => { i = (i + 1) % list.length; show(); }; $('#yg-p', box).onclick = () => { i = (i - 1 + list.length) % list.length; show(); };
  show();
  b.appendChild(el(`<div class="callout small"><b>Basic combinations:</b> Raja yoga — lords of 5 or 9 associate with lords of 1, 4, 7 or 10. Dhana yoga — lords of 2 or 11 with lords of 5 or 9. Arishta yoga — lords of 6, 8, 12 with lords of 1, 4, 5, 7, 9, 10. Association = conjunction, mutual aspect or exchange.<br><b>True/False trap (Dec 2023):</b> planets in the 2nd from the <i>Sun</i> make Vesi, not Sunapha; Sunapha and Anapha are from the <i>Moon</i>. Jupiter with Moon is Gajakesari, not Chandra-Mangala.</div>`));
}

function analyzer(b) {
  let chart = EXAM_CHARTS.find((c) => c.id === 'jun26b');
  const box = el(`<div class="lab"><div class="controls" id="an-top"></div><div class="charts an-charts" id="an-ch"></div><details style="margin-top:12px"><summary class="small t-gold" style="cursor:pointer">Edit positions</summary><div id="an-f" style="max-width:520px"></div></details>
    <div class="readout" id="an-l"></div>
    <div class="tbl-wrap"><table><thead><tr><th>Planet</th><th>Position</th><th class="c">House</th><th>Nakshatra</th><th>Dignity</th><th>Notes</th></tr></thead><tbody id="an-t"></tbody></table></div>
    <div class="split even"><div><p class="lab-title">Groupings</p><dl class="small" id="an-g" style="display:grid;grid-template-columns:max-content 1fr;gap:6px 14px"></dl></div><div><p class="lab-title">Yogas found</p><ul class="small" id="an-y" style="padding-left:1.1em"></ul></div></div></div>`);
  b.appendChild(box);
  const form = chartForm(chart, (c) => { chart = c; render(); }); $('#an-f', box).appendChild(form);
  $('#an-top', box).appendChild(chartPicker((c) => { chart = c; form.load(c); render(); }, chart.id));
  function render() {
    const ls = signOf(chart.lagna); const f = lagnaFacts(ls); const H = (p) => houseOf(chart, chart.pl[p]);
    const p1 = placements(chart, 'D1', { color: true }), p9 = placements(chart, 'D9', { color: true });
    $('#an-ch', box).innerHTML = `<figure class="chartbox">${chartSVG(p1.lag, p1.by, { center: 'D1', sub: SIGNS[ls].n + ' lagna' })}<figcaption>Rashi chart</figcaption></figure><figure class="chartbox">${chartSVG(p9.lag, p9.by, { center: 'D9', sub: 'Navamsha' })}<figcaption>Navamsha</figcaption></figure>`;
    $('#an-l', box).innerHTML = `<div><small>Lagna</small><b>${fmtLon(chart.lagna)}</b></div><div><small>Lagna lord</small><b>${f.lord} in ${ord(H(f.lord))}</b></div><div><small>Yogakaraka</small><b>${f.yk ? `${f.yk} in ${ord(H(f.yk))}` : 'none'}</b></div><div><small>Badhakesh</small><b>${f.badhakaLord} in ${ord(H(f.badhakaLord))}</b></div><div><small>Marakas</small><b>${[...new Set(f.marakas)].map((m) => `${m} (${ord(H(m))})`).join(', ')}</b></div><div><small>Janma rashi / nakshatra</small><b>${SIGNS[signOf(chart.pl.Moon)].n} / ${nakOf(chart.pl.Moon).n}</b></div>`;
    const sun = chart.pl.Sun;
    $('#an-t', box).innerHTML = PORDER.map((p) => {
      const l = chart.pl[p]; const d = dignity(p, l, chart); const n = nakOf(l); const notes = [];
      if (VARGAS.D9.f(l) === signOf(l)) notes.push('<span class="pill good">Vargottama</span>');
      if (PL[p].comb && p !== 'Sun') { const dist = Math.abs(norm(l - sun + 180) - 180); if (dist <= PL[p].comb) notes.push(`<span class="pill bad">Combust (${dist.toFixed(1)}°)</span>`); }
      if ((chart.retro || []).includes(p)) notes.push('<span class="pill sky">Retrograde</span>');
      if (PL[p].dig === H(p)) notes.push('<span class="pill gold">Dig bala</span>');
      if (p !== 'Rahu' && p !== 'Ketu') { const s = signOf(l), dg = degIn(l); const idx = Math.min(4, Math.floor(dg / 6)); const nm = ['Bala', 'Kumara', 'Yuva', 'Vriddha', 'Mrita']; notes.push(`<span class="pill">${isOdd(s) ? nm[idx] : nm[4 - idx]}</span>`); }
      const cls = { ex: 't-good', mt: 't-good', own: 't-good', fr: 't-good', deb: 't-bad', en: 't-bad' }[d.k] || '';
      return `<tr><td style="color:${PL[p].col}">${PL[p].sym} ${p}</td><td>${fmtLon(l)}</td><td class="c">${H(p)}</td><td>${n.n} ${n.pada}</td><td class="${cls}">${d.t}</td><td>${notes.join(' ')}</td></tr>`;
    }).join('');
    const inH = (hs) => PORDER.filter((p) => hs.includes(H(p))).join(', ') || '—';
    const inEl = (e) => PORDER.filter((p) => SIGNS[signOf(chart.pl[p])].el === e).join(', ') || '—';
    const jup = ASPECTS.Jupiter.map((n) => (signOf(chart.pl.Jupiter) + n - 1) % 12);
    const aspL = PORDER.filter((p) => ASPECTS[p].some((n) => (signOf(chart.pl[p]) + n - 1) % 12 === ls));
    const trish = [3, 6, 11].map((h) => SIGN_LORD[(ls + h - 1) % 12]);
    const putra = H('Jupiter');
    $('#an-g', box).innerHTML = `<dt>Kendras (1,4,7,10)</dt><dd>${inH([1, 4, 7, 10])}</dd><dt>Trikonas (1,5,9)</dt><dd>${inH([1, 5, 9])}</dd><dt>Panaphara (2,5,8,11)</dt><dd>${inH([2, 5, 8, 11])}</dd><dt>Apoklima (3,6,9,12)</dt><dd>${inH([3, 6, 9, 12])}</dd><dt>Dusthanas (6,8,12)</dt><dd>${inH([6, 8, 12])}</dd>
      <dt>Airy signs</dt><dd>${inEl('Air')}</dd><dt>Fiery / earthy / watery</dt><dd>${inEl('Fire')} | ${inEl('Earth')} | ${inEl('Water')}</dd>
      <dt>Jupiter aspects</dt><dd>${jup.map((s) => SIGNS[s].n).join(', ')} (houses ${ASPECTS.Jupiter.map((n) => (H('Jupiter') + n - 2) % 12 + 1).join(', ')})</dd><dt>Planets aspecting lagna</dt><dd>${aspL.join(', ') || '—'}</dd>
      <dt>Trishadaya lords (3,6,11)</dt><dd>${[...new Set(trish)].join(', ')}</dd><dt>Putrakaraka (Jupiter)</dt><dd>${SIGNS[signOf(chart.pl.Jupiter)].n}, ${ord(putra)} house</dd>
      <dt>Exalted & own at once</dt><dd>${PORDER.filter((p) => PL[p].ex && PL[p].own.includes(PL[p].ex[0]) && signOf(chart.pl[p]) === PL[p].ex[0]).join(', ') || '— (only Mercury in Virgo qualifies)'}</dd>`;
    $('#an-y', box).innerHTML = detectYogas(chart).map((y) => `<li><b class="${y.good ? 't-good' : 't-bad'}">${y.n}</b> — ${y.why}</li>`).join('') || '<li class="muted">None of the listed yogas.</li>';
  }
  render();
}

window.YOGA_DEFS = YOGA_DEFS; window.BHAVA = BHAVA; window.HOUSE_CLASS = CLASS;
App.register('predictive', (root) => buildPage(root, { key: 'predictive', deva: 'फलित', title: 'Predictive Astrology', lead: 'Paper II, Part 2. Signs, houses and planets as things you can click, the lagna-by-lagna tables that fill-in-the-blanks come from, and an analyser that reads a whole chart.', sections: SECTIONS }));
})();
