/* Reels — swipeable animated concept cards with background music */
(() => {
const MUSIC_API = 'https://jiosaavn-api-f7gj.onrender.com';
const MOODS = [['flute', 'Bansuri flute', 'bansuri flute instrumental'], ['sitar', 'Sitar', 'sitar instrumental raga'], ['veena', 'Veena', 'veena instrumental'], ['lofi', 'Lo-fi study', 'lofi study instrumental'], ['chant', 'Om chants', 'om chanting meditation'], ['none', 'No music', '']];
const SUBJ = { general: ['General', '#e9b44c', 'ज्योतिष'], astronomy: ['Astronomy', '#8fb2ee', 'खगोल'], math: ['Mathematical', '#7fcf9f', 'गणित'], predictive: ['Predictive', '#b79cf0', 'फलित'] };

/* ---------- visual builders (300×300 SVG, CSS-animated when the reel is active) ---------- */
const C = 150;
const pol = (deg, r) => [C + r * Math.cos(deg * Math.PI / 180), C - r * Math.sin(deg * Math.PI / 180)];
const svg = (inner) => `<svg viewBox="0 0 300 300" class="rviz" aria-hidden="true">${inner}</svg>`;
const V = {
  seq: (items, col) => `<div class="rseq">${items.map(([a, b], i) => `<div class="a-pop" style="--d:${0.25 + i * 0.32}s"><b style="--c:${col}">${a}</b>${b ? `<span>${b}</span>` : ''}</div>`).join('')}</div>`,
  formula: (f, ex, auto) => `<div class="rformula${(auto || f.length > 110) ? ' long' : ''}"><p class="a-pop" style="--d:.3s">${f}</p>${ex ? `<p class="rex a-pop" style="--d:1.4s">${ex}</p>` : ''}</div>`,
  wheel: (hi) => svg(`<circle cx="150" cy="150" r="128" fill="none" stroke="rgba(236,229,210,.25)" stroke-width="30"/>` +
    SIGNS.map((s, i) => { const [x, y] = pol(180 - i * 30 - 15, 128); const [lx, ly] = pol(180 - i * 30, 143); const [lx2, ly2] = pol(180 - i * 30, 113); return `<line x1="${lx}" y1="${ly}" x2="${lx2}" y2="${ly2}" stroke="#0d1129" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" fill="#f3dca0" font-family="Tiro Devanagari Sanskrit">${s.d}</text>`; }).join('') +
    hi.map(([s, lab, col], k) => { const [x, y] = pol(180 - s * 30 - 15, 80); return `<g class="a-pop" style="--d:${0.3 + k * 0.35}s"><line x1="150" y1="150" x2="${x}" y2="${y}" stroke="${col}" stroke-opacity=".35"/><circle cx="${x}" cy="${y}" r="17" fill="${col}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="700" fill="#121938" font-family="Hanken Grotesk">${lab}</text></g>`; }).join('')),
  trine: () => svg(`<circle cx="150" cy="150" r="125" fill="none" stroke="rgba(236,229,210,.2)"/>` + [['#e9b44c', 0, 'Dharma'], ['#7fcf9f', 1, 'Artha'], ['#e8705f', 2, 'Kama'], ['#8fb2ee', 3, 'Moksha']].map(([col, off, n], k) => {
    const pts = [0, 4, 8].map((s) => pol(180 - (s + off) * 30 - 15, 118)); const d = `M${pts.map((p) => p.join(' ')).join(' L')} Z`;
    return `<path d="${d}" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-width="2.5" class="a-draw" style="--d:${0.3 + k * 0.7}s;--len:620"/>${pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${col}" class="a-pop" style="--d:${0.3 + k * 0.7}s"/>`).join('')}<text x="${pol(180 - off * 30 - 15, 140)[0]}" y="${pol(180 - off * 30 - 15, 140)[1] + 4}" text-anchor="middle" font-size="11" fill="${col}" class="a-pop" style="--d:${0.5 + k * 0.7}s" font-family="Hanken Grotesk">${n}</text>`;
  }).join('')),
  retro: () => svg(`<path id="rl" d="M20 220 C 90 170, 140 150, 175 150 C 215 150, 210 200, 180 196 C 150 192, 170 130, 210 110 C 240 95, 265 90, 285 85" fill="none" stroke="#7fcf9f" stroke-width="3" class="a-draw" style="--len:520;--dur:3.4s"/>
    <circle r="8" fill="#ef6b5a" class="a-move" style="offset-path:path('M20 220 C 90 170, 140 150, 175 150 C 215 150, 210 200, 180 196 C 150 192, 170 130, 210 110 C 240 95, 265 90, 285 85')"/>
    <text x="150" y="250" text-anchor="middle" font-size="12" fill="#e8705f" font-family="Hanken Grotesk" class="a-pop" style="--d:1.9s">backward loop = vakra</text><text x="20" y="40" font-size="12" fill="#a9a9c4" font-family="Hanken Grotesk">Mars against the stars, seen from Earth</text>`),
  phases: () => svg(`<circle cx="150" cy="150" r="22" fill="#5b8def"/><circle cx="150" cy="150" r="100" fill="none" stroke="rgba(236,229,210,.2)" stroke-dasharray="3 5"/><text x="10" y="155" font-size="22">☀</text>` +
    Array.from({ length: 8 }, (_, i) => { const e = i * 45; const [x, y] = pol(180 + e, 100); const k = Math.cos(e * Math.PI / 180), rx = Math.abs(k) * 14; const wax = e <= 180; const path = wax ? `M${x} ${y - 14} A14 14 0 0 1 ${x} ${y + 14} A${rx} 14 0 0 ${e < 90 ? 0 : 1} ${x} ${y - 14}Z` : `M${x} ${y - 14} A14 14 0 0 0 ${x} ${y + 14} A${rx} 14 0 0 ${e > 270 ? 1 : 0} ${x} ${y - 14}Z`; return `<g class="a-pop" style="--d:${0.2 + i * 0.3}s"><circle cx="${x}" cy="${y}" r="14" fill="#262b48"/><path d="${path}" fill="#e8e4d6"/><text x="${x}" y="${y + (y > 150 ? 30 : -20)}" text-anchor="middle" font-size="10" fill="#a9a9c4" font-family="Hanken Grotesk">${e}°</text></g>`; }).join('')),
  eclipse: () => svg(`<line x1="20" y1="150" x2="280" y2="150" stroke="#e9b44c" stroke-opacity=".5"/><text x="22" y="142" font-size="10" fill="#e9b44c" font-family="Hanken Grotesk">ecliptic</text><ellipse cx="150" cy="150" rx="120" ry="34" transform="rotate(-9 150 150)" fill="none" stroke="#dfe6f5" stroke-dasharray="4 5"/><circle cx="31" cy="169" r="6" fill="#b79cf0" class="a-pulse"/><circle cx="269" cy="131" r="6" fill="#c9a37a" class="a-pulse"/><text x="20" y="192" font-size="11" fill="#b79cf0" font-family="Hanken Grotesk">Rahu</text><text x="252" y="120" font-size="11" fill="#c9a37a" font-family="Hanken Grotesk">Ketu</text>
    <circle r="9" fill="#e8e4d6" class="a-move a-loop" style="offset-path:path('M150 116 A120 34 0 1 1 150 184 A120 34 0 1 1 150 116');transform:rotate(-9deg);transform-origin:150px 150px"/><text x="150" y="250" text-anchor="middle" font-size="12" fill="#a9a9c4" font-family="Hanken Grotesk">eclipse only where the orbits cross</text>`),
  tilt: () => svg(`<circle cx="150" cy="150" r="26" fill="#f2b84b"/><ellipse cx="150" cy="150" rx="120" ry="52" fill="none" stroke="rgba(236,229,210,.2)" stroke-dasharray="4 5"/>
    <g class="a-move a-loop" style="offset-path:path('M30 150 A120 52 0 1 0 270 150 A120 52 0 1 0 30 150');offset-rotate:0deg;--dur:7s"><circle r="13" fill="#5b8def"/><line x1="-6" y1="14" x2="6" y2="-14" stroke="#fff" stroke-width="2"/></g>
    <text x="150" y="232" text-anchor="middle" font-size="12" fill="#a9a9c4" font-family="Hanken Grotesk">axis keeps its 23°26′ tilt all year</text>`),
  precess: () => svg(`<circle cx="150" cy="150" r="125" fill="none" stroke="#e9b44c" stroke-width="16" stroke-opacity=".35"/><g class="a-spin" style="--dur:14s"><circle cx="150" cy="150" r="98" fill="none" stroke="#8fb2ee" stroke-width="14" stroke-opacity=".35"/><line x1="150" y1="150" x2="52" y2="150" stroke="#8fb2ee" stroke-width="3"/><text x="58" y="142" font-size="11" fill="#8fb2ee" font-family="Hanken Grotesk">Sayana 0°</text></g><line x1="150" y1="150" x2="25" y2="150" stroke="#e9b44c" stroke-width="3"/><text x="24" y="172" font-size="11" fill="#e9b44c" font-family="Hanken Grotesk">Nirayana 0°</text><text x="150" y="156" text-anchor="middle" font-size="13" fill="#ece5d2" font-family="Hanken Grotesk">≈ 50.29″ / year</text>`),
  hepta: () => { const pos = (i) => pol(90 - i * 360 / 7, 112); let d = ''; for (let i = 0; i <= 7; i++) { const p = pos((3 + i * 3) % 7); d += (i ? 'L' : 'M') + p.join(' '); }
    return svg(`<path d="${d}" fill="none" stroke="#e9b44c" stroke-width="2.5" class="a-draw" style="--len:1500;--dur:4s"/>` + CHALDEAN.map((p, i) => { const [x, y] = pos(i); return `<circle cx="${x}" cy="${y}" r="18" fill="#121938" stroke="${PL[p].col}" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" fill="${PL[p].col}">${PL[p].sym}</text>`; }).join('') + `<text x="150" y="155" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">Sun → Moon → Mars → …</text>`); },
  lmt: () => svg(`<line x1="20" y1="150" x2="280" y2="150" stroke="rgba(236,229,210,.35)"/><line x1="160" y1="80" x2="160" y2="220" stroke="#e9b44c" stroke-width="3"/><text x="160" y="72" text-anchor="middle" font-size="12" fill="#e9b44c" font-family="Hanken Grotesk">IST 82°30′</text>
    <g class="a-pop" style="--d:.5s"><line x1="160" y1="130" x2="62" y2="130" stroke="#e8705f" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="150" r="8" fill="#e8705f"/><text x="62" y="178" text-anchor="middle" font-size="12" fill="#e8705f" font-family="Hanken Grotesk">Mumbai</text><text x="111" y="120" text-anchor="middle" font-size="12" fill="#e8705f" font-family="Hanken Grotesk">− 38m36s</text></g>
    <g class="a-pop" style="--d:1.2s"><line x1="160" y1="130" x2="243" y2="130" stroke="#7fcf9f" stroke-width="5" stroke-linecap="round"/><circle cx="243" cy="150" r="8" fill="#7fcf9f"/><text x="243" y="178" text-anchor="middle" font-size="12" fill="#7fcf9f" font-family="Hanken Grotesk">Kolkata</text><text x="203" y="120" text-anchor="middle" font-size="12" fill="#7fcf9f" font-family="Hanken Grotesk">+ 23m28s</text></g>
    <text x="150" y="240" text-anchor="middle" font-size="13" fill="#ece5d2" font-family="Hanken Grotesk">1° = 4 minutes</text>`),
  cycle: (nodes) => svg(`<circle cx="150" cy="150" r="95" fill="none" stroke="rgba(233,180,76,.35)" stroke-width="2" stroke-dasharray="6 6"/><circle r="7" fill="#e9b44c" class="a-move a-loop" style="offset-path:path('M150 55 A95 95 0 1 1 149.9 55');--dur:6s"/>` + nodes.map(([n, s, col], i) => { const [x, y] = pol(90 - i * 90, 95); return `<g class="a-pop" style="--d:${0.3 + i * 0.4}s"><circle cx="${x}" cy="${y}" r="38" fill="#121938" stroke="${col}" stroke-width="2"/><text x="${x}" y="${y - 2}" text-anchor="middle" font-size="13" fill="${col}" font-family="Tiro Devanagari Sanskrit">${n}</text><text x="${x}" y="${y + 13}" text-anchor="middle" font-size="9" fill="#a9a9c4" font-family="Hanken Grotesk">${s}</text></g>`; }).join('')),
  ring: () => { let a = 90, out = ''; DASHA_ORDER.forEach((p, i) => { const sw = PL[p].dasha * 3; const [x1, y1] = pol(a, 110), [x2, y2] = pol(a - sw + 1, 110); const [tx, ty] = pol(a - sw / 2, 138); out += `<path d="M${x1} ${y1} A110 110 0 ${sw > 180 ? 1 : 0} 1 ${x2} ${y2}" fill="none" stroke="${PL[p].col}" stroke-width="22" class="a-draw" style="--d:${0.2 + i * 0.3}s;--len:${Math.ceil(sw * 1.93)};--dur:.5s"/><text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="11" fill="${PL[p].col}" font-family="Hanken Grotesk" class="a-pop" style="--d:${0.3 + i * 0.3}s">${PL[p].a} ${PL[p].dasha}</text>`; a -= sw; });
    return svg(out + `<text x="150" y="146" text-anchor="middle" font-size="26" fill="#ece5d2" font-family="Tiro Devanagari Sanskrit">120</text><text x="150" y="166" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">years</text>`); },
  bands: () => { const odd = [[5, 'Ma', 'Ar'], [5, 'Sa', 'Aq'], [8, 'Ju', 'Sg'], [7, 'Me', 'Ge'], [5, 'Ve', 'Li']], even = [[5, 'Ve', 'Ta'], [7, 'Me', 'Vi'], [8, 'Ju', 'Pi'], [5, 'Sa', 'Cp'], [5, 'Ma', 'Sc']];
    const row = (arr, y, lab, d0) => { let x = 30; return `<text x="30" y="${y - 10}" font-size="12" fill="#a9a9c4" font-family="Hanken Grotesk">${lab}</text>` + arr.map(([w, p, s], i) => { const W = w * 8; const pl = { Ma: 'Mars', Sa: 'Saturn', Ju: 'Jupiter', Me: 'Mercury', Ve: 'Venus' }[p]; const g = `<g class="a-pop" style="--d:${d0 + i * 0.25}s"><rect x="${x}" y="${y}" width="${W - 2}" height="40" rx="6" fill="${PL[pl].col}" fill-opacity=".85"/><text x="${x + W / 2}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#121938" font-family="Hanken Grotesk">${p}</text><text x="${x + W / 2}" y="${y + 33}" text-anchor="middle" font-size="10" fill="#121938" font-family="Hanken Grotesk">${s} ${w}°</text></g>`; x += W; return g; }).join(''); };
    return svg(row(odd, 80, 'Odd signs: 5 · 5 · 8 · 7 · 5', 0.3) + row(even, 180, 'Even signs: 5 · 7 · 8 · 5 · 5 (reversed)', 1.6)); },
  aspect: () => { const ctr = (h) => { const p = NORTH_HOUSES[h - 1]; return [p.reduce((a, q) => a + q[0], 0) / p.length * .7 + 10, p.reduce((a, q) => a + q[1], 0) / p.length * .7 + 10]; };
    let s = NORTH_HOUSES.map((p) => `<polygon points="${p.map(([x, y]) => `${x * .7 + 10},${y * .7 + 10}`).join(' ')}" fill="none" stroke="rgba(233,180,76,.45)"/>`).join('');
    const [x0, y0] = ctr(1); s += `<text x="${x0}" y="${y0 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#9db1ff" font-family="Hanken Grotesk">Sa</text>`;
    [3, 7, 10].forEach((n, i) => { const [x1, y1] = ctr(n); s += `<line x1="${x0}" y1="${y0}" x2="${x0 + (x1 - x0) * .85}" y2="${y0 + (y1 - y0) * .85}" stroke="#9db1ff" stroke-width="2.5" class="a-draw" style="--d:${0.3 + i * 0.5}s;--len:260"/><circle cx="${x1}" cy="${y1}" r="15" fill="none" stroke="#9db1ff" class="a-pop" style="--d:${0.6 + i * 0.5}s"/><text x="${x1}" y="${y1 + 4}" text-anchor="middle" font-size="11" fill="#cfe0ff" class="a-pop" style="--d:${0.6 + i * 0.5}s" font-family="Hanken Grotesk">${n}</text>`; });
    return svg(s); },
};

/* ---------- the reels ---------- */
const R = (s, title, line, viz, q, a) => ({ s, title, line, viz, q, a });
const col = (s) => SUBJ[s][1];
const REELS = [
  R('general', 'Six Vedangas', 'The Veda as a body. Jyotisha is its eyes — the power to see time.', () => V.seq([['Shiksha', 'mouth · phonetics'], ['Vyakarana', 'skeleton · grammar'], ['Chandas', 'feet · metre'], ['Nirukta', 'ears · etymology'], ['Kalpa', 'hands · ritual'], ['Jyotisha', 'eyes · time']], col('general')), 'Which Vedanga is the ears?', 'Nirukta (etymology).'),
  R('general', 'How karma flows', 'The store, the arrow shot, the arrow being aimed, the arrows to come.', () => V.cycle([['Sanchita', 'the store', '#e9b44c'], ['Prarabdha', 'this life', '#e8705f'], ['Kriyamana', 'acting now', '#7fcf9f'], ['Agami', 'future', '#8fb2ee']]), 'Which karma ends with death when exhausted?', 'Prarabdha.'),
  R('general', 'Three bodies', 'Stored in the causal, activated in the subtle, experienced in the physical.', () => V.seq([['Sthula', 'physical · Prarabdha · Annamaya'], ['Sukshma', 'astral · Kriyamana · carries karma'], ['Karana', 'causal · Sanchita & Agami']], col('general')), 'Which body carries resultant karma between lives?', 'Sukshma (subtle) sharira.'),
  R('general', 'Purushartha trines', 'Each aim of life owns one element trine of signs and houses.', () => V.trine(), 'Name the Moksha signs.', 'Cancer, Scorpio, Pisces (houses 4, 8, 12).'),
  R('general', 'Nine grahas, nine avatars', 'Kalki, the tenth, belongs to no graha.', () => V.seq([['Sun · Rama', ''], ['Moon · Krishna', ''], ['Mars · Narasimha', ''], ['Mercury · Buddha', ''], ['Jupiter · Vamana', ''], ['Venus · Parashurama', ''], ['Saturn · Kurma', ''], ['Rahu · Varaha', ''], ['Ketu · Matsya', '']], col('general')), 'Varaha avatar is represented by…?', 'Rahu.'),
  R('general', 'Skandha-traya', 'Three branches — plus Prashna and Shakuna make five.', () => V.seq([['Siddhanta', 'astronomy, ganita'], ['Samhita', 'mundane, muhurta, omens'], ['Hora', 'natal astrology'], ['+ Prashna', 'horary'], ['+ Shakuna', 'omens']], col('general')), 'Muhurta belongs to which branch?', 'Samhita.'),
  R('general', 'Books that always come', 'Five authors that fill the blanks every year.', () => V.seq([['Saravali', 'Kalyana Varma'], ['Phaladeepika', 'Mantreshwara'], ['Jataka Parijata', 'Vaidyanatha Dikshita'], ['Uttara Kalamrita', 'Kalidasa'], ['Brihat Jataka', 'Varahamihira']], col('general')), 'Who wrote Sarvartha Chintamani?', 'Venkatesha Sharma.'),
  R('general', 'Desha · Kala · Patra', 'Same yoga, different place, time and person — different result.', () => V.seq([['Desha', 'place & environment'], ['Kala', 'age, era, dasha'], ['Patra', 'capacity of the person']], col('general')), 'Strong Mars in the 10th, rural village. Likely result?', 'Land ownership and agriculture rather than army or engineering.'),

  R('astronomy', 'Why planets go retrograde', 'Earth overtakes an outer planet near opposition — its path loops backward.', () => V.retro(), 'When do inner planets retrograde?', 'Near inferior conjunction (between Earth and Sun).'),
  R('astronomy', 'Phases and tithis', 'Every 12° the Moon gains on the Sun is one tithi.', () => V.phases(), 'Moon − Sun = 180°. Which tithi?', 'Purnima (end of tithi 15).'),
  R('astronomy', 'Why eclipses are rare', 'The Moon\'s orbit is tilted 5°; only near Rahu or Ketu do the three line up.', () => V.eclipse(), 'On which tithi can a lunar eclipse happen?', 'Purnima, with the Moon near a node.'),
  R('astronomy', 'Seasons come from tilt', 'Not distance — the fixed 23°26′ tilt of Earth\'s axis.', () => V.tilt(), 'On Makara Sankranti the Sun enters…?', 'Capricorn (Uttarayana begins in the Jyotish sense).'),
  R('astronomy', 'Precession and ayanamsha', 'The equinox slides back; the gap is the ayanamsha.', () => V.precess(), 'Formula for Nirayana longitude?', 'Nirayana = Sayana − Ayanamsha.'),
  R('astronomy', 'Why Monday follows Sunday', '24 horas a day in Chaldean order — the star connects the weekdays.', () => V.hepta(), 'Who rules the 5th hora of Monday?', 'The Sun.'),
  R('astronomy', 'Upagraha chain', 'Five steps from the Sun.', () => V.formula('Dhuma = Sun + 133°20′<br>Pata = 360° − Dhuma<br>Paridhi = Pata + 180°<br>Indrachapa = 360° − Paridhi<br>Upaketu = Indrachapa + 16°40′', 'Check: Upaketu = Sun − 30°'), 'Sun 75°. Shikhi (Upaketu)?', '45°.'),
  R('astronomy', 'Combustion orbs', 'How close to the Sun before a planet is lost in its glare.', () => V.seq([['Moon 12°', ''], ['Mars 17°', ''], ['Mercury 14° (12° R)', ''], ['Jupiter 11°', ''], ['Venus 10° (8° R)', ''], ['Saturn 15°', ''], ['Rahu, Ketu: never', '']], col('astronomy')), 'Which planet\'s orb is largest?', 'Mars, 17°.'),
  R('astronomy', 'Never, always', 'Three facts examiners love.', () => V.seq([['Never retrograde', 'Sun and Moon'], ['Always retrograde', 'Rahu and Ketu'], ['Never combust', 'Rahu and Ketu'], ['Always 180° apart', 'Rahu and Ketu']], col('astronomy')), 'Smallest planet of the solar system?', 'Mercury.'),

  R('math', 'Ghatis in one line', 'Multiply hours by 2½. Divide ghatis by 2½.', () => V.formula('1 day = 60 ghatis<br>1 ghati = 24 min<br>1 vighati = 24 s', '11 h 30 m × 2.5 = 28 gh 45 vig'), '17 h 15 m in ghatis?', '43 ghatis 7½ vighatis.'),
  R('math', 'LMT in one rule', 'East of 82°30′ add, west subtract — 4 minutes a degree.', () => V.lmt(), 'IST 12:00, Kolkata 88°22′. LMT?', '12:23:28.'),
  R('math', 'Tithi, karana, yoga', 'Two subtractions and one addition.', () => V.formula('Tithi = (Moon − Sun) ÷ 12° + 1<br>Karana = (Moon − Sun) ÷ 6° + 1<br>Yoga = (Sun + Moon) ÷ 13°20′ + 1', 'Quotient + 1, always'), 'Moon − Sun = 120°. Tithi?', 'Tithi 11 — Shukla Ekadashi.'),
  R('math', 'Vimshottari wheel', 'Nine lords, 120 years, starting from the Moon\'s nakshatra lord.', () => V.ring(), 'Which dasha follows Rahu?', 'Jupiter (16 years).'),
  R('math', 'Dasha balance', 'The part of the nakshatra the Moon has yet to cross, times the lord\'s years, over 13°20′.', () => V.formula('Balance =<br>(nakshatra end − Moon)<br>× dasha years ÷ 13°20′', 'Notes: 725′ × 16 ÷ 800′ = 14.5 y (Jupiter)'), 'Moon at Aries 0°. Balance?', 'Full 7 years of Ketu.'),
  R('math', 'Navamsha in three words', 'Movable — same. Fixed — ninth. Dual — fifth.', () => V.seq([['Movable', 'count from the same sign'], ['Fixed', 'count from the 9th'], ['Dual', 'count from the 5th'], ['Shortcut', '⌊longitude ÷ 3°20′⌋ mod 12']], col('math')), 'Mars Aries 25°. D9?', 'Scorpio.'),
  R('math', 'D30 bands', 'Odd signs 5-5-8-7-5 from Mars; even signs reversed from Venus.', () => V.bands(), 'Venus Cancer 11°17′. D30?', 'Virgo (even, 5–12° Mercury).'),
  R('math', 'Shripati cusps', 'Divide each quadrant into six. Cusps at 2/6 and 4/6.', () => V.formula('4th = MC + 180°<br>7th = Asc + 180°<br>quadrant ÷ 6', 'Madhya at even sixths, sandhi at odd'), 'What is a bhava sandhi?', 'The junction between two bhavas, where a planet is weak.'),

  R('predictive', 'Exaltation map', 'Where each planet is strongest.', () => V.wheel([[0, 'Su', PL.Sun.col], [1, 'Mo', PL.Moon.col], [9, 'Ma', PL.Mars.col], [5, 'Me', PL.Mercury.col], [3, 'Ju', PL.Jupiter.col], [11, 'Ve', PL.Venus.col], [6, 'Sa', PL.Saturn.col]]), 'Mars is exalted at…?', 'Capricorn 28°.'),
  R('predictive', 'Special aspects', 'Mars 4·8, Jupiter 5·9, Saturn 3·10 — all see the 7th.', () => V.aspect(), 'Saturn in the 4th aspects which houses?', '6th, 10th and 1st.'),
  R('predictive', 'Yogakarakas', 'Owner of a kendra and a trikona at once.', () => V.seq([['Taurus, Libra', 'Saturn'], ['Cancer, Leo', 'Mars'], ['Capricorn, Aquarius', 'Venus'], ['Sun, Moon', 'never — one sign each']], col('predictive')), 'Yogakaraka for Libra lagna?', 'Saturn (4th and 5th).'),
  R('predictive', 'Badhaka in one glance', 'Movable 11th, fixed 9th, dual 7th.', () => V.seq([['Movable lagna', '11th house'], ['Fixed lagna', '9th house'], ['Dual lagna', '7th house'], ['Marakas', '2nd and 7th lords']], col('predictive')), 'Badhaka house for Capricorn?', '11th — Scorpio, Mars.'),
  R('predictive', 'Pancha Mahapurusha', 'Own or exalted sign, in a kendra.', () => V.seq([['Ruchaka', 'Mars'], ['Bhadra', 'Mercury'], ['Hamsa', 'Jupiter'], ['Malavya', 'Venus'], ['Sasa', 'Saturn']], col('predictive')), 'Malavya for Aries lagna?', 'Venus in Libra, the 7th.'),
  R('predictive', 'Yogas from the Moon', 'Look either side of the Moon (not the Sun).', () => V.seq([['2nd from Moon', 'Sunapha'], ['12th from Moon', 'Anapha'], ['Both', 'Durudhara'], ['Neither', 'Kemadruma'], ['Jupiter in kendra', 'Gajakesari']], col('predictive')), 'Planet in the 12th from the Moon makes…?', 'Anapha yoga.'),
  R('predictive', 'Yogas from the Sun', 'Either side of the Sun, leaving out Moon, Rahu, Ketu.', () => V.seq([['2nd from Sun', 'Vesi — any planet'], ['12th from Sun', 'Vosi — a benefic (notes)'], ['Both', 'Ubhayachari'], ['Sun + Mercury', 'Budha-Aditya']], col('predictive')), 'Per the ICAS notes, what must be in the 12th from the Sun for Vosi?', 'A benefic planet (not the Moon, Rahu or Ketu).'),
  R('predictive', 'House groups', 'Learn the numbers once.', () => V.seq([['Kendra', '1 4 7 10'], ['Trikona', '1 5 9'], ['Dusthana', '6 8 12'], ['Upachaya', '3 6 10 11'], ['Apoklima', '3 6 9 12']], col('predictive')), 'Which are the Trishadaya houses?', '3, 6, 11.'),
  R('predictive', 'Five-fold friendship', 'Natural + temporary = compound.', () => V.seq([['F + F', 'Adhimitra'], ['N + F', 'Mitra'], ['F + E', 'Sama'], ['N + E', 'Shatru'], ['E + E', 'Adhishatru'], ['Temp friend', '2 3 4 10 11 12 away']], col('predictive')), 'Natural enemy + temporary friend =?', 'Sama (neutral).'),
  // ---- added set ----
  R('general', 'Shruti and Smriti', 'Jyotish takes its philosophy from Shruti and its application from Smriti.', () => V.seq([['Shruti', '"heard" · revealed · eternal'], ['', 'Vedas, Upanishads'], ['Smriti', '"remembered" · composed by sages'], ['', 'Dharma Shastras, Puranas, Itihasas']], col('general')), 'Is the Mahabharata Shruti or Smriti?', 'Smriti (Itihasa).'),
  R('general', 'Four Vedas', 'Rig is the foundation; Jyotisha serves all four as their eyes.', () => V.seq([['Rig', 'hymns of praise'], ['Yajur', 'rituals, sacrifice'], ['Sama', 'chanting, music'], ['Atharva', 'daily life, healing']], col('general')), 'Name one Upaveda.', 'Ayurveda, Dhanurveda, Gandharva Veda or Sthapatya Veda.'),
  R('general', 'Three ways to act', 'Karma is made by mind, speech and body — mind is the subtlest and strongest.', () => V.seq([['Manasa', 'mind · thoughts, intent'], ['Vachika', 'speech · satya, hita, mita'], ['Kayika', 'body · visible action']], col('general')), 'Which form of karma is most potent?', 'Manasa — mental karma.'),
  R('general', 'How fixed is fate?', 'Prarabdha comes in three degrees; remedies help more as fixity falls.', () => V.seq([['Dridha', 'fixed — remedies only give strength'], ['Dridha-Adridha', 'semi-fixed — timing and intensity change'], ['Adridha', 'flexible — effort decides']], col('general')), 'Where do remedies work best?', 'On Adridha (flexible) karma.'),
  R('general', 'Fate meets free will', 'Fate sets the circumstance; free will chooses the response.', () => V.seq([['Daiva', 'Prarabdha · circumstances'], ['Purushartha', 'Kriyamana · response'], ['Astrology', 'foresight, not fatalism']], col('general')), 'Is astrology against free will?', 'No — it shows the karmic weather so you can act wisely.'),
  R('general', 'The planetary court', 'BPHS chapter 3: who rules and who serves.', () => V.seq([['Sun', 'King'], ['Moon', 'Queen'], ['Mercury', 'Prince'], ['Mars', 'Commander'], ['Jupiter, Venus', 'Ministers'], ['Saturn', 'Servant'], ['Rahu, Ketu', 'Army']], col('general')), 'Who is the Senapati?', 'Mars.'),
  R('general', 'Five qualities to quote', 'For the "qualities of a good astrologer" question.', () => V.seq([['Knowledge', 'Siddhanta, Hora, Samhita'], ['Accuracy', 'in computation'], ['Viveka', 'synthesis, judgment'], ['Ethics', 'truthful, no greed'], ['Hita-vakya', 'compassionate speech']], col('general')), 'Name a sixth quality.', 'Knowledge of Desha-Kala-Patra (or calmness, humility, remedial orientation).'),
  R('general', 'Varahamihira\'s shelf', 'One author, every branch.', () => V.seq([['Brihat Jataka', 'Hora'], ['Brihat Samhita', 'Samhita'], ['Pancha Siddhantika', 'Ganita'], ['Yoga Yatra', 'Muhurta']], col('general')), 'Who was Varahamihira\'s son and what did he write?', 'Prithuyashas — Shatpanchashika (Prashna) and Horasara.'),
  R('general', 'Dating history by the sky', 'Two techniques to date the epics.', () => V.seq([['Precession', '50.29″ a year — a slow clock'], ['Sky records', 'eclipses, planet positions, Moon\'s nakshatra']], col('general')), 'How long for the equinox to move 1°?', 'About 72 years.'),

  R('astronomy', 'Inferior and superior', 'Inside Earth\'s orbit or outside it.', () => V.seq([['Inferior', 'Mercury, Venus'], ['', 'never far from the Sun; show phases'], ['Superior', 'Mars, Jupiter, Saturn'], ['', 'retrograde around opposition']], col('astronomy')), 'Planets between Sun and Earth are called…?', 'Inferior planets.'),
  R('astronomy', 'Zodiac by numbers', 'Learn these six numbers and half the fill-ins are done.', () => V.formula('Belt = 18° (9° each side)<br>12 signs × 30°<br>27 nakshatras × 13°20′<br>108 padas × 3°20′', '9 padas in every sign'), 'How many padas in one sign?', '9.'),
  R('astronomy', 'Solstices and equinoxes', 'Four dates to remember.', () => V.seq([['20 March', 'vernal equinox'], ['21 June', 'summer solstice'], ['23 September', 'autumnal equinox'], ['22 December', 'winter solstice']], col('astronomy')), 'When does the Sun enter Uttarayana (astronomically)?', 'Around 22 December; in the Jyotish sense at Makara Sankranti, about 14 January.'),
  R('astronomy', 'Six ritus', 'Two lunar months each, starting with spring.', () => V.seq([['Vasanta', 'Chaitra, Vaishakha'], ['Grishma', 'Jyeshtha, Ashadha'], ['Varsha', 'Shravana, Bhadrapada'], ['Sharad', 'Ashvina, Kartika'], ['Hemanta', 'Margashira, Pushya'], ['Shishira', 'Magha, Phalguna']], col('astronomy')), 'Which ritu is monsoon?', 'Varsha.'),
  R('astronomy', 'Eight kinds of motion', 'As seen from Earth.', () => V.seq([['Vakra', 'retrograde'], ['Anuvakra', 'retrograde into previous sign'], ['Vikala', 'stationary'], ['Manda · Mandatara', 'slow · very slow'], ['Sama', 'mean speed'], ['Chara · Atichara', 'fast · very fast']], col('astronomy')), 'Jupiter racing into the next sign early is…?', 'Atichara.'),
  R('astronomy', 'Total or annular', 'It depends on how far the Moon is.', () => V.seq([['Perigee', 'Moon looks bigger → total'], ['Apogee', 'Moon looks smaller → annular ring'], ['Penumbra', 'partial eclipse'], ['Purnima', 'lunar eclipse, up to 1 h 40 m']], col('astronomy')), 'Longest possible total solar eclipse?', 'About 7½ minutes.'),
  R('astronomy', 'A new lagna every two hours', 'Earth turns 1° in 4 minutes, 30° in two hours.', () => V.formula('360° in 24 h<br>30° (one sign) ≈ 2 h<br>1° = 4 minutes', 'Noon → Sun in the 10th'), 'Sun\'s house for a birth at sunset?', 'The 7th.'),
  R('astronomy', 'Five limbs of time', 'Panchanga — the basis of every muhurta.', () => V.seq([['Vara', 'weekday'], ['Tithi', 'Moon − Sun ÷ 12°'], ['Nakshatra', 'Moon ÷ 13°20′'], ['Yoga', 'Sun + Moon ÷ 13°20′'], ['Karana', 'half a tithi']], col('astronomy')), 'How many karanas in a lunar month?', '60 (11 kinds: 7 movable, 4 fixed).'),
  R('astronomy', 'Latitude and declination', 'Same idea, different reference circle.', () => V.seq([['Latitude', 'from Earth\'s equator'], ['Declination', 'from the celestial equator'], ['Celestial latitude', 'from the ecliptic'], ['Longitude', '1° = 4 min of time']], col('astronomy')), 'Why does longitude matter in astrology?', 'It fixes local time (4 min per degree) and so the lagna.'),

  R('math', 'Arc into time', 'The conversion behind LMT and sidereal time.', () => V.formula('15° = 1 hour<br>1° = 4 minutes<br>1′ = 4 seconds', '82°30′ × 4 = 330 min = 5 h 30 m'), 'Why is IST GMT + 5:30?', '82°30′ × 4 min = 330 min.'),
  R('math', 'Sidereal day', 'Shorter than the solar day by about 4 minutes.', () => V.formula('Sidereal day ≈ 23 h 56 m 4 s<br>Solar day = 24 h', 'Earth turns ~1° extra to face the Sun again'), 'How much earlier does a star rise each night?', 'About 3 m 56 s.'),
  R('math', 'Nakshatra and pada', 'Divide, take the quotient, read the remainder.', () => V.formula('Nakshatra = ⌊Moon ÷ 13°20′⌋ + 1<br>Pada = ⌊remainder ÷ 3°20′⌋ + 1', '145° → 10.875 → Purva Phalguni, pada 4'), 'Moon 100°. Nakshatra and pada?', 'Pushya, pada 3.'),
  R('math', 'Antardasha', 'Every MD splits into nine, starting with itself.', () => V.formula('AD = MD years × AD years ÷ 120<br>× 360 → days', 'Ketu/Ketu = 7 × 7 ÷ 120 = 147 days = 4 m 27 d'), 'Saturn MD / Mercury AD?', '19 × 17 ÷ 120 = 2 y 8 m 9 d.'),
  R('math', 'D10 and D7', 'Odd signs count from themselves; even signs jump.', () => V.seq([['D10 odd', 'from the same sign (3° parts)'], ['D10 even', 'from the 9th'], ['D7 odd', 'from the same sign (4°17′ parts)'], ['D7 even', 'from the 7th']], col('math')), 'Sun Gemini 14°. D10?', 'Libra.'),
  R('math', 'D2 and D3', 'Two halves, three thirds.', () => V.seq([['D2 odd', '0–15 Sun (Leo), 15–30 Moon (Cancer)'], ['D2 even', 'reverse'], ['D3', '0–10 same · 10–20 5th · 20–30 9th']], col('math')), 'Venus Leo 18°. D3?', 'Sagittarius.'),
  R('math', 'Horas of a day', 'Split day and night separately.', () => V.formula('Day hora = dinamana ÷ 12<br>Night hora = ratrimana ÷ 12', 'Hora 1 = day lord, then Chaldean order'), 'Dinamana 11 h 40 m. One day hora?', '58 m 20 s.'),
  R('math', 'Gulika kala', 'Eight parts of the day; Saturn\'s part is Gulika.', () => V.formula('Day ÷ 8 · lords from the weekday lord<br>Night: from the 5th lord<br>8th part — no lord', 'Sunday: Saturn is the 7th part'), 'Gulika is whose portion?', 'Saturn\'s.'),
  R('math', 'Fixed and movable karanas', 'Seven repeat; four come once a month.', () => V.seq([['Movable (7)', 'Bava, Balava, Kaulava, Taitila, Gara, Vanija, Vishti'], ['Fixed (4)', 'Shakuni, Chatushpada, Naga, Kimstughna'], ['Kimstughna', 'karana 1'], ['Shakuni…Naga', 'karanas 58–60']], col('math')), 'Which karana is the first of the month?', 'Kimstughna.'),
  R('math', 'Tithi groups', 'Five names, each a cycle of three tithis.', () => V.seq([['Nanda', '1 6 11 · Venus'], ['Bhadra', '2 7 12 · Mercury'], ['Jaya', '3 8 13 · Mars'], ['Rikta', '4 9 14 · Saturn'], ['Poorna', '5 10 15 · Jupiter']], col('math')), 'Name the Poorna tithis.', 'Panchami, Dashami, Purnima/Amavasya.'),

  R('predictive', 'Debilitation map', 'Exactly opposite the exaltation sign, same degree.', () => V.wheel([[6, 'Su', PL.Sun.col], [7, 'Mo', PL.Moon.col], [3, 'Ma', PL.Mars.col], [11, 'Me', PL.Mercury.col], [9, 'Ju', PL.Jupiter.col], [5, 'Ve', PL.Venus.col], [0, 'Sa', PL.Saturn.col]]), 'Jupiter is debilitated at…?', 'Capricorn 5°.'),
  R('predictive', 'Moolatrikona', 'Where each planet feels most at home.', () => V.seq([['Sun', 'Leo 0–20'], ['Moon', 'Taurus 4–30'], ['Mars', 'Aries 0–12'], ['Mercury', 'Virgo 16–20'], ['Jupiter', 'Sagittarius 0–10'], ['Venus', 'Libra 0–15'], ['Saturn', 'Aquarius 0–20']], col('predictive')), 'Mercury\'s moolatrikona sign?', 'Virgo.'),
  R('predictive', 'Dig bala', 'Directional strength by house.', () => V.seq([['1st (East)', 'Jupiter, Mercury'], ['4th (North)', 'Moon, Venus'], ['7th (West)', 'Saturn'], ['10th (South)', 'Sun, Mars']], col('predictive')), 'Where does Saturn get dig bala?', 'The 7th house.'),
  R('predictive', 'Signs by nature', 'Modality repeats every 3 signs, element every 4.', () => V.seq([['Movable', 'Ar Cn Li Cp'], ['Fixed', 'Ta Le Sc Aq'], ['Dual', 'Ge Vi Sg Pi'], ['Fire · Earth', 'Ar Le Sg · Ta Vi Cp'], ['Air · Water', 'Ge Li Aq · Cn Sc Pi']], col('predictive')), 'Capricorn is which element?', 'Earth.'),
  R('predictive', 'How signs rise', 'Head first, back first, or both.', () => V.seq([['Shirshodaya', 'Ge Le Vi Li Sc Aq — strong by day'], ['Prishtodaya', 'Ar Ta Cn Sg Cp — strong by night'], ['Ubhayodaya', 'Pisces']], col('predictive')), 'Is Leo Shirshodaya or Prishtodaya?', 'Shirshodaya.'),
  R('predictive', 'Kendradhipatya dosha', 'Benefics owning kendras lose their goodness.', () => V.seq([['Rule', 'natural benefic owns 4, 7 or 10'], ['Effect', 'becomes neutral'], ['Exempt', 'the lagna lord'], ['Example', 'Gemini lagna — Jupiter (7, 10)']], col('predictive')), 'Does a malefic owning a kendra get worse?', 'No — it loses its maleficence and becomes neutral.'),
  R('predictive', 'Viparita Raja yoga', 'Dusthana lords in dusthanas — rise through reversal.', () => V.seq([['Harsha', '6/8/12 lord in the 6th'], ['Sarala', 'in the 8th'], ['Vimala', 'in the 12th']], col('predictive')), 'Same results as other raja yogas?', 'No — success comes after a fall of enemies or obstacles, not directly.'),
  R('predictive', 'Moon with Jupiter and Mars', 'Three yogas built on the Moon.', () => V.seq([['Gajakesari', 'Jupiter in a kendra from Moon'], ['Shakata', 'Moon 6/8/12 from Jupiter'], ['Chandra-Mangala', 'Moon + Mars together or 7th']], col('predictive')), 'Jupiter and Moon in the same sign — which yoga?', 'Gajakesari (the 1st is a kendra).'),
  R('predictive', 'Bhavat bhavam', 'The Nth from the Nth repeats the meaning.', () => V.formula('Nth from Nth = house (2N − 1)<br>Loss of a house = 12th from it', '4th from 4th = 7th · 12th from 2nd = 1st'), 'Which house is 8th from the 8th?', 'The 3rd — another house of longevity.'),
  R('predictive', 'Baladi avastha', 'A planet\'s age by degree.', () => V.seq([['0–6°', 'Bala (odd) · Mrita (even)'], ['6–12°', 'Kumara · Vriddha'], ['12–18°', 'Yuva · Yuva'], ['18–24°', 'Vriddha · Kumara'], ['24–30°', 'Mrita · Bala']], col('predictive')), 'Planet at Taurus 20°?', 'Kumara (even sign).'),
];

/* ---------- rule reels generated from the notes-based data tables ---------- */
V.chart = (lag, by, hl) => `<div class="rchart">${northSVG(lag, by, { highlightHouse: hl })}</div>`;
const VRULES = {
  D2: [['Parts', '2 × 15°'], ['Odd sign', '0–15 Sun (Leo) · 15–30 Moon (Cancer)'], ['Even sign', '0–15 Moon (Cancer) · 15–30 Sun (Leo)']],
  D3: [['Parts', '3 × 10°'], ['0–10°', 'same sign'], ['10–20°', '5th sign'], ['20–30°', '9th sign']],
  D4: [['Parts', '4 × 7°30′'], ['0–7°30′', 'same sign'], ['7°30′–15°', '4th sign'], ['15°–22°30′', '7th sign'], ['22°30′–30°', '10th sign']],
  D7: [['Parts', '7 × 4°17′08″'], ['Odd sign', 'count from the same sign'], ['Even sign', 'count from the 7th sign']],
  D9: [['Parts', '9 × 3°20′ (= padas)'], ['Movable', 'count from the same sign'], ['Fixed', 'count from the 9th'], ['Dual', 'count from the 5th']],
  D10: [['Parts', '10 × 3°'], ['Odd sign', 'count from the same sign'], ['Even sign', 'count from the 9th sign']],
  D12: [['Parts', '12 × 2°30′'], ['All signs', 'count from the same sign']],
  D16: [['Parts', '16 × 1°52′30″'], ['Movable', 'from Aries'], ['Fixed', 'from Leo'], ['Dual', 'from Sagittarius']],
  D30: [['Odd', 'Mars 5 · Saturn 5 · Jupiter 8 · Mercury 7 · Venus 5'], ['Odd signs', 'Aries · Aquarius · Sagittarius · Gemini · Libra'], ['Even', 'Venus 5 · Mercury 7 · Jupiter 8 · Saturn 5 · Mars 5'], ['Even signs', 'Taurus · Virgo · Pisces · Capricorn · Scorpio']],
  D40: [['Parts', '40 × 0°45′'], ['Odd sign', 'count from Aries'], ['Even sign', 'count from Libra']],
  D60: [['Parts', '60 × 0°30′'], ['All signs', 'count from the same sign']],
};
const TAGN = { FB: 'Functional benefic', FM: 'Functional malefic', FN: 'Neutral', YK: 'Yogakaraka', Mr: 'Maraka', Bd: 'Badhakesh' };
const FGROUP = { time: 'math', panchanga: 'math', dasha: 'math', varga: 'math', bhava: 'math', astro: 'astronomy', pred: 'predictive' };
function ruleReels() {
  const rules = [], forms = [], SEVENP = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  // planets: dignities and profile
  SEVENP.forEach((p) => {
    const g = PL[p]; const marks = {};
    const put = (sg, lab, c) => { marks[sg] = marks[sg] ? [marks[sg][0] + '/' + lab, marks[sg][1]] : [lab, c]; };
    put(g.ex[0], 'Ex', '#7fcf9f'); put(g.deb[0], 'Db', '#e8705f'); g.own.forEach((o) => put(o, 'Own', '#e9b44c')); put(g.mt[0], 'MT', '#8fb2ee');
    rules.push(R('predictive', `${p}: dignities`, `Exalted ${SIGNS[g.ex[0]].n} ${g.ex[1]}°, debilitated ${SIGNS[g.deb[0]].n} ${g.deb[1]}°, moolatrikona ${SIGNS[g.mt[0]].n} ${g.mt[1]}°–${g.mt[2]}°, own ${g.own.map((o) => SIGNS[o].n).join(' & ')}.`, () => V.wheel(Object.entries(marks).map(([sg, [lab, c]]) => [+sg, lab.length > 6 ? lab.replace('Own/', 'O/') : lab, c])), `${p}'s moolatrikona?`, `${SIGNS[g.mt[0]].n} ${g.mt[1]}°–${g.mt[2]}°.`));
  });
  PORDER.forEach((p) => {
    const g = PL[p]; const r = NATREL[p];
    rules.push(R('predictive', `${p} (${g.s})`, g.kar, () => V.seq([['Nature', g.nat], ['Court · avatar', `${g.cab} · ${g.av}`], ['Guna · tattva', `${g.guna} · ${g.tat}`], ['Gender · varna', `${g.sex} · ${g.varna}`], ['Dasha · gem', `${g.dasha} y · ${g.gem}`], ['Aspects', ASPECTS[p].map(ord).join(', ')], ...(r ? [['Friends · enemies', `${r.F.join(', ') || '—'} · ${r.E.join(', ') || 'none'}`]] : [])], g.col), `How many years is ${p}'s Vimshottari dasha?`, `${g.dasha} years.`));
  });
  // lagnas (functional nature from the ICAS notes table)
  SIGNS.forEach((sg, i) => {
    const f = lagnaFacts(i); const row = FUNC_TABLE[i]; const by = {};
    const fb = [], fm = []; SEVENP.forEach((p, k) => { const t = row[k]; if (t.startsWith('FB') || t.startsWith('YK')) fb.push(p); if (t.startsWith('FM')) fm.push(p); });
    for (let h = 0; h < 12; h++) by[(i + h) % 12] = [{ t: SIGN_LORD[(i + h) % 12].slice(0, 2), col: '#a9a9c4' }];
    const qs = [[`Yogakaraka for ${sg.n} lagna?`, f.yk ? `${f.yk} (houses ${housesOwned(i, f.yk).join(' and ')}).` : 'None.'], [`Badhakesh for ${sg.n} lagna?`, `${f.badhakaLord} — lord of the ${ord(f.badhakaHouse)} (${SIGNS[f.badhakaSign].n}).`], [`Marakas for ${sg.n} lagna?`, `${[...new Set(f.marakas)].join(' and ')} (2nd and 7th lords).`]];
    const [q, a] = qs[i % 3];
    rules.push(R('predictive', `${sg.n} lagna`, `Lord ${f.lord}. Functional benefics ${fb.join(', ') || '—'}; malefics ${fm.join(', ') || '—'} (ICAS table).`, () => V.seq([['Lagna lord', f.lord], ['Yogakaraka', f.yk || 'none'], ['Badhaka', `${ord(f.badhakaHouse)} · ${f.badhakaLord}`], ['Marakas', [...new Set(f.marakas)].join(', ')], ['8th lord', f.eighth], ['Benefics', fb.join(', ') || '—']], col('predictive')), q, a));
  });
  // signs
  SIGNS.forEach((sg, i) => rules.push(R('predictive', `${sg.n} — ${sg.s}`, sg.traits, () => V.seq([['Lord', sg.lord], ['Element · modality', `${sg.el} · ${sg.mod}`], ['Nature', sg.sex], ['Rising', `${sg.rise} · ${sg.strong.toLowerCase()}`], ['Varna · direction', `${sg.varna} · ${sg.dir}`], ['Body', sg.body], ['Limbs', sg.limbs]], col('predictive')), `Which body part does ${sg.n} rule?`, sg.body + '.')));
  // houses
  (window.BHAVA || []).forEach(([n, k, kar, body], i) => { const h = i + 1; const groups = Object.keys(window.HOUSE_CLASS || {}).filter((g) => window.HOUSE_CLASS[g].includes(h));
    rules.push(R('predictive', `${ord(h)} house — ${n}`, k, () => V.seq([['Karaka', kar], ['Body', body], ['Groups', groups.join(', ')], ['Bhavat bhavam', `${ord(((h - 1) * 2) % 12 + 1)} repeats it · ${ord((h + 10) % 12 + 1)} is its loss`]], col('predictive')), `Karaka of the ${ord(h)} house?`, kar + '.')); });
  // nakshatra lords
  DASHA_ORDER.forEach((lord, k) => { const ns = [k, k + 9, k + 18];
    rules.push(R('math', `${lord}'s nakshatras`, `${lord} rules three nakshatras, 120° apart, and a ${PL[lord].dasha}-year dasha.`, () => V.seq(ns.map((i) => [NAK[i].n, `${fmtLon(i * NAKSPAN)} – ${fmtLon((i + 1) * NAKSPAN - 1e-6)}`]).concat([['Dasha', `${PL[lord].dasha} years · ${ord(k + 1)} in the cycle`]]), PL[lord].col), `Which planet rules ${NAK[ns[1]].n}?`, `${lord}.`)); });
  // vargas — rule plus two worked examples computed from the rule
  Object.keys(VRULES).forEach((v) => { const ex1 = 2 * 30 + 17.5, ex2 = 3 * 30 + 17.5;
    rules.push(R('math', `${v} ${VARGAS[v].name}`, `Used for ${VARGAS[v].use.toLowerCase()}. Gemini 17°30′ → ${SIGNS[VARGAS[v].f(ex1)].n}; Cancer 17°30′ → ${SIGNS[VARGAS[v].f(ex2)].n}.`, () => V.seq(VRULES[v], col('math')), `Gemini 17°30′ in the ${v}?`, `${SIGNS[VARGAS[v].f(ex1)].n} — ${VARGAS[v].how(ex1)}.`)); });
  // yogas (definitions as in the notes)
  (window.YOGA_DEFS || []).forEach((y) => { const by = {}; Object.entries(y.ex.pl).forEach(([p, sg]) => (by[sg] = by[sg] || []).push({ t: PL[p].a, col: PL[p].col }));
    rules.push(R('predictive', `${y.n} yoga`, y.rule.replace(/<[^>]+>/g, ''), () => V.chart(y.ex.lag, by, y.ex.hl), `Results of ${y.n} yoga?`, y.res)); });
  // every formula
  (window.FORMULAS || []).forEach((f) => forms.push(R(FGROUP[f.g] || 'math', f.t, f.ex.replace(/<[^>]+>/g, ''), () => V.formula(f.f.replace(/ · /g, '<br>'), '', true), `State the rule: ${f.t}.`, f.f.replace(/<br>/g, ' · '))));
  return { rules, forms };
}

App.sectionCounts = App.sectionCounts || {};
App.register('reels', (root) => {
  root.innerHTML = '';
  document.body.classList.add('reels-mode');
  const known = JSON.parse(localStorage.getItem('praveena.reels.known') || '{}');
  let filter = localStorage.getItem('praveena.reels.subj') || '';
  const wrap = el(`<section class="reels" aria-label="Concept reels">
    <div class="reel-start" id="rs">
      <div class="rs-in"><p class="rs-deva" aria-hidden="true">रील</p><h1>Concept reels</h1><p>Short animated cards across all four subjects — hand-made concept reels, a reel for every rule in the notes, and every formula. Swipe up for the next one; each plays for about ten seconds. Tap ? to test yourself.</p>
        <p class="rs-label">Subject</p><div class="chips" id="rs-subj"></div>
        <p class="rs-label">Deck</p><div class="chips" id="rs-deck"></div>
        <p class="rs-label">Order</p><div class="chips" id="rs-order"></div>
        <p class="rs-label">Background music</p><div class="chips" id="rs-mood"></div>
        <button class="btn solid rs-go" id="rs-go" type="button">Start reels</button><p class="small rs-note">Music streams from JioSaavn through a public API. Songs belong to their artists and labels.</p></div></div>
    <div class="feed" id="feed" tabindex="0" aria-label="Reels feed — use arrow keys"></div>
    <div class="rbar" id="rbar" hidden><button class="rbtn" id="rb-play" type="button" aria-label="Pause">❚❚</button><div class="rtrack"><span id="rb-title">Music off</span></div><button class="rbtn" id="rb-skip" type="button" aria-label="Next song" title="Next song">⏭</button><button class="rbtn" id="rb-mute" type="button" aria-label="Mute music">♪</button></div>
  </section>`);
  root.appendChild(wrap);

  let mood = localStorage.getItem('praveena.reels.mood') || 'flute';
  let order = localStorage.getItem('praveena.reels.order') || 'shuffle';
  const GEN = ruleReels(); const DECKS = { concepts: REELS, rules: GEN.rules, formulas: GEN.forms, all: [...REELS, ...GEN.rules, ...GEN.forms] };
  let deck = localStorage.getItem('praveena.reels.deck') || 'concepts';
  $('#rs-deck', wrap).replaceWith(Object.assign(segmented([['concepts', `Concepts (${REELS.length})`], ['rules', `Every rule (${GEN.rules.length})`], ['formulas', `Formulas (${GEN.forms.length})`], ['all', `All (${DECKS.all.length})`]], deck, (v) => { deck = v; localStorage.setItem('praveena.reels.deck', v); }), { id: 'rs-deck' }));
  $('#rs-order', wrap).replaceWith(Object.assign(segmented([['shuffle', 'Shuffled'], ['seq', 'By subject']], order, (v) => { order = v; localStorage.setItem('praveena.reels.order', v); }), { id: 'rs-order' }));
  $('#rs-mood', wrap).replaceWith(Object.assign(segmented(MOODS.map(([k, n]) => [k, n]), mood, (v) => { mood = v; localStorage.setItem('praveena.reels.mood', v); }), { id: 'rs-mood' }));
  $('#rs-subj', wrap).replaceWith(Object.assign(segmented([['', 'All'], ...Object.entries(SUBJ).map(([k, v]) => [k, v[0]])], filter, (v) => { filter = v; localStorage.setItem('praveena.reels.subj', v); }), { id: 'rs-subj' }));

  /* ---------- music ---------- */
  const audio = new Audio(); audio.preload = 'auto'; audio.volume = 0.35; let tracks = [], ti = 0, muted = false;
  const decode = (s) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
  const setTitle = (t) => { const e = $('#rb-title', wrap); e.textContent = t; e.parentElement.classList.toggle('scroll', t.length > 28); };
  const playTrack = () => { if (!tracks.length) return; const t = tracks[ti % tracks.length]; audio.src = t.url; setTitle(`${t.name} — ${t.artist}`); if (!muted) audio.play().catch(() => {}); };
  audio.addEventListener('ended', () => { ti++; playTrack(); });
  audio.addEventListener('error', () => { if (tracks.length > 1) { tracks.splice(ti % tracks.length, 1); playTrack(); } });
  async function loadMusic() {
    const m = MOODS.find((x) => x[0] === mood); if (!m || !m[2]) { setTitle('Music off'); return; }
    setTitle('Waking the music server… (first load can take up to a minute)');
    try {
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 75000);
      const r = await fetch(`${MUSIC_API}/api/search/songs?query=${encodeURIComponent(m[2])}&limit=25`, { signal: ctl.signal }); clearTimeout(to);
      const j = await r.json();
      tracks = (j.data && j.data.results || []).filter((s) => s.downloadUrl && s.downloadUrl.length && s.duration > 60).map((s) => ({ name: decode(s.name), artist: decode((s.artists && s.artists.primary || []).map((a) => a.name).join(', ') || 'Unknown'), url: (s.downloadUrl.find((d) => d.quality === '96kbps') || s.downloadUrl[s.downloadUrl.length - 1]).url })).sort(() => Math.random() - .5);
      if (!tracks.length) { setTitle('No songs found for this mood — reels continue without music'); return; }
      ti = 0; playTrack();
    } catch (e) { setTitle('Music server did not respond — reels continue without music'); }
  }
  $('#rb-skip', wrap).onclick = () => { ti++; playTrack(); };
  $('#rb-mute', wrap).onclick = (e) => { muted = !muted; e.currentTarget.classList.toggle('off', muted); e.currentTarget.setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music'); if (muted) audio.pause(); else if (audio.src) audio.play().catch(() => {}); };

  /* ---------- feed ---------- */
  const feed = $('#feed', wrap); let list = [], cur = -1, elapsed = 0, playing = true; const DUR = 10000;
  function build() {
    list = (DECKS[deck] || REELS).filter((r) => !filter || r.s === filter);
    if (order === 'shuffle') list = list.map((r) => [Math.random(), r]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    feed.innerHTML = list.map((r, i) => `<article class="reel" data-i="${i}"><div class="reel-card" style="--c1:${SUBJ[r.s][1]}">
      <div class="rprog"><i></i></div>
      <div class="rtop"><span class="rchip">${SUBJ[r.s][0]}</span><span class="rcount">${i + 1} / ${list.length}</span></div>
      <p class="rdeva" aria-hidden="true">${SUBJ[r.s][2]}</p>
      <div class="rvis">${r.viz()}</div>
      <h2 class="rtitle">${r.title}</h2><p class="rline">${r.line}</p>
      <div class="rquiz" hidden><p class="rq">${r.q}</p><p class="ra">${r.a}</p></div>
      <div class="racts"><button class="ract rknow ${known[r.title] ? 'on' : ''}" type="button" aria-label="I know this" title="I know this">✓</button><button class="ract rask" type="button" aria-label="Quiz me" title="Quiz me">?</button></div>
    </div></article>`).join('');
    $$('.rknow', feed).forEach((b, i) => b.onclick = () => { const t = list[i].title; known[t] = !known[t]; b.classList.toggle('on', !!known[t]); localStorage.setItem('praveena.reels.known', JSON.stringify(known)); });
    $$('.rask', feed).forEach((b) => b.onclick = () => { const q = $('.rquiz', b.closest('.reel-card')); q.hidden = !q.hidden; if (!q.hidden) { playing = false; syncPlay(); } });
    const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > .6) activate(+e.target.dataset.i); }), { root: feed, threshold: [.6] });
    $$('.reel', feed).forEach((r) => io.observe(r));
  }
  function activate(i) {
    if (i === cur) return; const old = $(`.reel[data-i="${cur}"]`, feed); if (old) { old.classList.remove('active'); $('.rquiz', old).hidden = true; }
    cur = i; elapsed = 0; const r = $(`.reel[data-i="${i}"]`, feed); void r.offsetWidth; r.classList.add('active'); playing = true; syncPlay();
  }
  const go = (d) => { const n = Math.max(0, Math.min(list.length - 1, cur + d)); const r = $(`.reel[data-i="${n}"]`, feed); if (r) r.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }); };
  const syncPlay = () => { const b = $('#rb-play', wrap); b.textContent = playing ? '❚❚' : '▶'; b.setAttribute('aria-label', playing ? 'Pause reels' : 'Play reels'); wrap.classList.toggle('paused', !playing); };
  $('#rb-play', wrap).onclick = () => { playing = !playing; syncPlay(); };
  feed.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); go(1); } if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); go(-1); } if (e.key === ' ') { e.preventDefault(); playing = !playing; syncPlay(); } });
  const timer = setInterval(() => {
    if (!playing || cur < 0 || document.hidden) return; elapsed += 100;
    const bar = $(`.reel[data-i="${cur}"] .rprog i`, feed); if (bar) bar.style.width = Math.min(100, elapsed / DUR * 100) + '%';
    if (elapsed >= DUR) { if (cur < list.length - 1) go(1); else playing = false, syncPlay(); }
  }, 100);

  $('#rs-go', wrap).onclick = () => { $('#rs', wrap).hidden = true; $('#rbar', wrap).hidden = false; build(); feed.focus({ preventScroll: true }); loadMusic(); };
  App.cleanup = () => { clearInterval(timer); audio.pause(); audio.src = ''; document.body.classList.remove('reels-mode'); };
});
})();
