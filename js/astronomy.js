/* Astronomy relevant to Astrology — Paper I, Part 2 */
(() => {
const SECTIONS = [
  { id: 'solar', title: 'The solar system as an astrologer sees it', short: 'Solar system', sub: 'Inner and outer, inferior and superior planets, and their key numbers.', exam: ['Dec 23 Q8, Jun 23 Q6, Jun 25 Q8'], render: solar },
  { id: 'retro', title: 'Retrograde motion (Vakra gati)', short: 'Retrograde', sub: 'Watch Earth overtake Mars, or Venus overtake Earth. The line of sight sweeps backwards across the zodiac: that is retrogression.', exam: ['Asked in 8 papers'], render: retro },
  { id: 'moon', title: 'Phases of the Moon and the tithi', short: 'Moon phases', sub: 'Drag the Moon around the Earth. Every 12° of separation from the Sun is one tithi; every 6° one karana.', exam: ['Jun 23, Dec 25, Jun 26'], render: moon },
  { id: 'eclipse', title: 'Eclipses and why they are rare', short: 'Eclipses', sub: "The Moon's orbit is tilted about 5° to the ecliptic, so the Sun-Moon-Earth line only straightens near Rahu or Ketu.", exam: ['Jun 25 Q6, Jun 24 Q6, Jun 23 Q9'], render: eclipse },
  { id: 'seasons', title: 'Axial tilt, seasons and the ayanas', short: 'Seasons & ayanas', sub: "Earth's axis stays tilted 23°26' in one direction all year. Move through the year to see the seasons and Uttarayana / Dakshinayana.", exam: ['Dec 24 Q9, Dec 25 Q7'], render: seasons },
  { id: 'precession', title: 'Precession of the equinoxes and ayanamsha', short: 'Precession & ayanamsha', sub: 'The vernal equinox slides back about 50.29" a year against the fixed stars. The gap is the ayanamsha.', exam: ['Asked in 6 papers'], render: precession },
  { id: 'sphere', title: 'Zodiac, celestial sphere and coordinates', short: 'Coordinates & zodiac', sub: 'Ecliptic, celestial equator, the 18° zodiac belt, latitude, longitude, declination and right ascension.', exam: ['Jun 26 Q9, Dec 24 Q10, Dec 23 Q7'], render: sphere },
  { id: 'lagna', title: 'How the lagna rises through the day', short: 'Rising lagna', sub: 'Earth turns 1° every 4 minutes, so a new sign climbs over the eastern horizon roughly every two hours. Scrub the clock and watch the houses turn.', exam: ['Jun 26 Q1A, Dec 25 Q5d'], render: lagnaRise },
  { id: 'motion', title: 'Types of planetary motion and combustion', short: 'Motion & combustion', sub: 'Eight kinds of motion seen from Earth, and how close to the Sun a planet must be to become combust (asta).', exam: ['Jun 24 Q9, Jun 25 Q8, Dec 24 Q6'], render: motion },
  { id: 'upagraha', title: 'Upagrahas (Aprakasha grahas)', short: 'Upagrahas', sub: 'The five sun-based shadow points from BPHS, and the time-based Gulika, Kaala, Mrityu, Ardhaprahara, Yamaghantaka.', exam: ['Jun 26, Jun 25, Jun 24, Dec 25'], render: upagraha },
  { id: 'hora', title: 'Hora and the order of weekdays', short: 'Hora & weekdays', sub: 'Why Sunday is followed by Monday: 24 horas a day, ruled in Chaldean order.', exam: ['Jun 26 Q8, Dec 25 P-II Q5, Dec 23 P-II'], render: hora },
  { id: 'panchanga', title: 'Panchanga: the five limbs', short: 'Panchanga', sub: 'Vara, tithi, nakshatra, yoga and karana — what each one measures.', exam: ['Dec 25 Q8, Dec 23 Q10'], render: panchanga },
  { id: 'history', title: 'Universe, history and Siddhantas', short: 'History', sub: 'The Big Bang, milestones of astronomy, Indian astronomers and the Pancha Siddhantas.', render: historyAstro },
];
App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.astronomy = SECTIONS.length;

const ORB = { Mercury: [0.387, 87.97], Venus: [0.723, 224.7], Earth: [1, 365.256], Mars: [1.524, 686.98], Jupiter: [5.203, 4332.6], Saturn: [9.537, 10759] };
const hel = (p, t) => { const [a, T] = ORB[p]; const ph = { Mercury: 1.2, Venus: 2.4, Earth: 0, Mars: 3.9, Jupiter: 0.7, Saturn: 4.4 }[p]; const ang = ph + 2 * Math.PI * t / T; return [a * Math.cos(ang), a * Math.sin(ang)]; };

function solar(b) {
  const data = [
    ['Mercury', '1st', '88 days', '58.65 days', '0', 'Terrestrial, almost no atmosphere'], ['Venus', '2nd', '225 days', '-243 days (retrograde spin)', '0', 'Brightest planet; hotter than Mercury (greenhouse)'],
    ['Earth', '3rd', '365.25 days', '23 h 56 m', '1', '70% water; axis tilted 23°26\''], ['Mars', '4th', '687 days', '24 h 37 m', '2', 'Red from iron oxide'],
    ['Jupiter', '5th', '11.86 years', '9 h 54 m', '97 (notes: 63)', 'Largest, highest gravity; gas giant'], ['Saturn', '6th', '29.45 years', '10 h 38 m', '274, the most (notes: 60)', 'Rings; density lower than water'],
  ];
  b.appendChild(el(`<div class="split even"><div class="prose">
    <p>The Sun holds <b>99.86%</b> of the solar system's mass; it is 4.6 billion years old, about 150 million km away, and its light takes about 8.2 minutes to reach us. Energy comes from nuclear fusion of hydrogen into helium.</p>
    <ul><li><b>Inferior (inner) planets:</b> Mercury and Venus — between Earth and Sun. They are never far from the Sun (Mercury ≤ 28°, Venus ≤ 47°) and show phases.</li>
    <li><b>Superior (outer) planets:</b> Mars, Jupiter, Saturn — beyond Earth. They can be opposite the Sun.</li>
    <li><b>Terrestrial:</b> Mercury, Venus, Earth, Mars. <b>Gas giants (Jovian):</b> Jupiter, Saturn, Uranus, Neptune.</li>
    <li><b>Asteroid belt</b> lies between Mars and Jupiter. Uranus, Neptune and Pluto are extra-Saturnine; the zodiac belt holds every planet except Pluto.</li>
    <li>"Planet" comes from Greek <i>planetes</i>, wanderer. Rotation = <i>bhramana</i>, revolution = <i>paribhramana</i>.</li></ul>
    <p class="small muted">Smallest planet: Mercury. Most satellites today: Saturn, with 274 confirmed by 2025 (the notes' figures, Jupiter 63 and Saturn 60, are out of date). Moon's orbit is inclined about 5° to the ecliptic; its axial tilt is about 6.7° to its orbit (1.5° to the ecliptic).</p></div>
    <div class="tbl-wrap"><table><thead><tr><th>Planet</th><th>Position</th><th>Revolution</th><th>Rotation</th><th>Moons</th></tr></thead><tbody>${data.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table></div></div>`));
}

function retro(b) {
  const box = el(`<div class="lab"><div class="controls" id="r-ctl"></div>
    <div class="split even"><svg viewBox="0 0 400 400" class="stage" id="r-svg" role="img" aria-label="Orbit view"></svg>
    <div><svg viewBox="0 0 400 230" class="stage" id="r-graph" role="img" aria-label="Apparent longitude over time"></svg>
    <div class="readout" id="r-read"></div>
    <div class="range-row"><span>Speed</span><input type="range" id="r-speed" min="1" max="40" value="8" aria-label="Simulation speed"><output id="r-so">8 d/s</output></div></div></div>
    <div class="callout" id="r-note"></div></div>`);
  b.appendChild(box);
  let planet = 'Mars', t = 0, hist = [];
  const notes = {
    Mercury: 'Inner planet: retrograde happens near <b>inferior conjunction</b>, when Mercury passes between Earth and Sun and overtakes us. About 3 times a year for ~3 weeks.',
    Venus: 'Inner planet: retrograde near <b>inferior conjunction</b> (Venus between Earth and Sun), about every 19 months for ~6 weeks. Retrogression is backward motion against the stars only: a retrograde planet still rises in the east and sets in the west every day, because that daily motion comes from Earth’s rotation.',
    Mars: 'Outer planet: retrograde near <b>opposition</b>, when faster Earth overtakes Mars on the inside lane, like a fast car passing a slow one — the slow car seems to slip backwards. Mars is then closest and brightest.',
    Jupiter: 'Outer planet: retrograde for about 4 months around opposition every year.',
    Saturn: 'Outer planet: retrograde for about 4.5 months around opposition every year.',
  };
  $('#r-ctl', box).appendChild(segmented(['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].map((p) => [p, p]), planet, (p) => { planet = p; hist = []; t = 0; draw(); }));
  const speed = $('#r-speed', box); speed.oninput = () => $('#r-so', box).textContent = speed.value + ' d/s';
  const apparent = (tt) => { const e = hel('Earth', tt), p = hel(planet, tt); return norm(Math.atan2(p[1] - e[1], p[0] - e[0]) * 180 / Math.PI); };
  function draw() {
    const a = ORB[planet][0], sc = 150 / Math.max(a, 1) * (a < 1 ? 1 : .95), C = 200;
    const e = hel('Earth', t), p = hel(planet, t);
    const E = [C + e[0] * sc, C - e[1] * sc], Pp = [C + p[0] * sc, C - p[1] * sc];
    const lon = apparent(t); const lr = lon * Math.PI / 180;
    const R = 188; const Z = [C + R * Math.cos(lr), C - R * Math.sin(lr)];
    // find intersection of sight ray from Earth with ring R
    const dx = Math.cos(lr), dy = -Math.sin(lr); const fx = E[0] - C, fy = E[1] - C; const bq = fx * dx + fy * dy; const cq = fx * fx + fy * fy - R * R; const k = -bq + Math.sqrt(bq * bq - cq);
    const hit = [E[0] + dx * k, E[1] + dy * k]; void Z;
    hist.push({ t, lon, hit }); if (hist.length > 900) hist.shift();
    let s = `<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="rgba(233,180,76,.16)" stroke-width="18"/>`;
    for (let i = 0; i < 12; i++) { const a0 = i * 30 * Math.PI / 180; s += `<line x1="${C + (R - 7) * Math.cos(a0)}" y1="${C - (R - 7) * Math.sin(a0)}" x2="${C + (R + 7) * Math.cos(a0)}" y2="${C - (R + 7) * Math.sin(a0)}" stroke="#121938" stroke-width="2"/>`; const am = (i * 30 + 15) * Math.PI / 180; s += `<text x="${C + R * Math.cos(am)}" y="${C - R * Math.sin(am) + 4}" text-anchor="middle" font-size="12" fill="#f3dca0" font-family="Tiro Devanagari Sanskrit">${SIGNS[i].d}</text>`; }
    // trail on ring
    hist.slice(-260).forEach((h, i, arr) => { const r2 = i > 0 && norm(arr[i - 1].lon - h.lon) < 180 && norm(arr[i - 1].lon - h.lon) > 0 ? '#e8705f' : '#7fcf9f'; s += `<circle cx="${h.hit[0]}" cy="${h.hit[1]}" r="2" fill="${r2}" opacity="${.25 + .75 * i / arr.length}"/>`; });
    s += `<circle cx="${C}" cy="${C}" r="${ORB.Earth[0] * sc}" fill="none" stroke="rgba(143,178,238,.35)" stroke-dasharray="3 4"/><circle cx="${C}" cy="${C}" r="${a * sc}" fill="none" stroke="rgba(236,229,210,.25)" stroke-dasharray="3 4"/>`;
    s += `<circle cx="${C}" cy="${C}" r="11" fill="#f2b84b"/><line x1="${E[0]}" y1="${E[1]}" x2="${hit[0]}" y2="${hit[1]}" stroke="rgba(233,180,76,.8)" stroke-width="1.5"/>`;
    s += `<circle cx="${E[0]}" cy="${E[1]}" r="7" fill="#5b8def"/><text x="${E[0] + 10}" y="${E[1] - 8}" font-size="11" fill="#8fb2ee" font-family="Hanken Grotesk">Earth</text>`;
    s += `<circle cx="${Pp[0]}" cy="${Pp[1]}" r="6.5" fill="${PL[planet].col}"/><text x="${Pp[0] + 10}" y="${Pp[1] + 14}" font-size="11" fill="${PL[planet].col}" font-family="Hanken Grotesk">${planet}</text>`;
    $('#r-svg', box).innerHTML = s;
    // graph
    let g = `<rect x="0" y="0" width="400" height="230" fill="none"/>`; const H = hist.slice(-400);
    if (H.length > 2) {
      let un = [H[0].lon]; for (let i = 1; i < H.length; i++) { let d = H[i].lon - H[i - 1].lon; if (d > 180) d -= 360; if (d < -180) d += 360; un.push(un[i - 1] + d); }
      const mn = Math.min(...un), mx = Math.max(...un), span = Math.max(20, mx - mn);
      for (let i = 1; i < H.length; i++) { const x0 = 10 + (i - 1) / 400 * 380, x1 = 10 + i / 400 * 380; const y0 = 200 - (un[i - 1] - mn) / span * 180, y1 = 200 - (un[i] - mn) / span * 180; g += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${un[i] < un[i - 1] ? '#e8705f' : '#7fcf9f'}" stroke-width="2.5" stroke-linecap="round"/>`; }
    }
    g += `<text x="10" y="222" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">time →   apparent (geocentric) longitude rises when direct, falls when retrograde</text>`;
    $('#r-graph', box).innerHTML = g;
    const d1 = norm(apparent(t + 1) - apparent(t)); const daily = d1 > 180 ? d1 - 360 : d1;
    const state = Math.abs(daily) < 0.02 ? ['Stambhana — stationary', 'gold'] : daily < 0 ? ['Vakra — retrograde', 'bad'] : ['Direct (margi)', 'good'];
    $('#r-read', box).innerHTML = `<div><small>Seen from Earth</small><b>${fmtLon(lon)}</b></div><div><small>Daily motion</small><b>${daily >= 0 ? '+' : ''}${daily.toFixed(2)}°</b></div><div><small>State</small><b class="t-${state[1] === 'bad' ? 'bad' : state[1] === 'good' ? 'good' : 'gold'}">${state[0]}</b></div>`;
    $('#r-note', box).innerHTML = notes[planet] + ' <br><span class="small muted">Sun and Moon never retrograde (Sun because Earth itself orbits it; Moon because it truly orbits Earth). Rahu and Ketu are always retrograde (mean motion about 19°20\' a year).</span>';
  }
  const L = addLoop((dt) => { t += dt / 1000 * +speed.value; draw(); }, box);
  $('#r-ctl', box).appendChild(playButton(L));
  if (REDUCED) { for (let i = 0; i < 300; i++) { t += 1; draw(); } } else draw();
}

function moonPhasePath(cx, cy, r, e) {
  e = norm(e); const waxing = e <= 180; const k = Math.cos(e * Math.PI / 180); const rx = Math.abs(k) * r;
  if (waxing) { const crescent = e < 90; return `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${rx} ${r} 0 0 ${crescent ? 0 : 1} ${cx} ${cy - r}Z`; }
  const crescent = e > 270; return `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} A${rx} ${r} 0 0 ${crescent ? 1 : 0} ${cx} ${cy - r}Z`;
}
function moon(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 420 330" class="stage" id="m-svg" role="img" aria-label="Moon orbit"></svg>
    <div><svg viewBox="0 0 200 200" style="max-width:180px;margin:0 auto" id="m-face" role="img" aria-label="Moon as seen from Earth"></svg><div class="readout" id="m-read"></div></div></div>
    <div class="range-row"><span>Moon − Sun</span><input type="range" id="m-e" min="0" max="359.5" step="0.5" value="40" aria-label="Elongation of Moon from Sun"><output id="m-o"></output></div>
    <div class="controls" id="m-ctl"></div></div>`);
  b.appendChild(box);
  const inp = $('#m-e', box);
  function draw() {
    const e = +inp.value; const C = [250, 165], r = 105; const a = (180 - e) * Math.PI / 180; // sun to left; moon angle measured from sun direction
    void a;
    let s = `<defs><linearGradient id="sunl" x1="0" x2="1"><stop offset="0" stop-color="#f2b84b" stop-opacity=".5"/><stop offset="1" stop-color="#f2b84b" stop-opacity="0"/></linearGradient></defs>`;
    s += `<rect x="0" y="40" width="70" height="250" fill="url(#sunl)"/><circle cx="20" cy="165" r="28" fill="#f2b84b"/><text x="20" y="215" text-anchor="middle" font-size="12" fill="#f2b84b" font-family="Hanken Grotesk">Sun</text>`;
    for (let i = 0; i < 5; i++) s += `<line x1="55" y1="${85 + i * 40}" x2="120" y2="${85 + i * 40}" stroke="rgba(242,184,75,.35)" stroke-dasharray="4 5"/>`;
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="${r}" fill="none" stroke="rgba(236,229,210,.2)" stroke-dasharray="3 5"/>`;
    for (let i = 0; i < 30; i++) { const ang = Math.PI + i * 12 * Math.PI / 180; s += `<line x1="${C[0] + (r - 5) * Math.cos(ang)}" y1="${C[1] - (r - 5) * Math.sin(ang)}" x2="${C[0] + (r + 5) * Math.cos(ang)}" y2="${C[1] - (r + 5) * Math.sin(ang)}" stroke="${i < 15 ? 'rgba(233,180,76,.5)' : 'rgba(143,178,238,.5)'}"/>`; }
    // Earth
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="16" fill="#1d3d7a"/><path d="M${C[0]} ${C[1] - 16} A16 16 0 0 0 ${C[0]} ${C[1] + 16}Z" fill="#5b8def"/>`;
    // Moon: angle measured counterclockwise from the Sun direction (left)
    const ang = Math.PI + e * Math.PI / 180; const mx = C[0] + r * Math.cos(ang), my = C[1] - r * Math.sin(ang);
    s += `<circle cx="${mx}" cy="${my}" r="13" fill="#2a2f4f" stroke="#dfe6f5" stroke-width=".6"/><path d="M${mx} ${my - 13} A13 13 0 0 0 ${mx} ${my + 13}Z" fill="#dfe6f5"/>`;
    s += `<line x1="${C[0]}" y1="${C[1]}" x2="${mx}" y2="${my}" stroke="rgba(233,180,76,.4)"/>`;
    s += `<text x="${C[0]}" y="${C[1] + 36}" text-anchor="middle" font-size="11" fill="#8fb2ee" font-family="Hanken Grotesk">Earth</text>`;
    s += `<text x="410" y="28" text-anchor="end" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">top view, Moon moves anticlockwise</text>`;
    $('#m-svg', box).innerHTML = s;
    $('#m-face', box).innerHTML = `<circle cx="100" cy="100" r="80" fill="#262b48"/><path d="${moonPhasePath(100, 100, 80, e)}" fill="#e8e4d6"/><circle cx="100" cy="100" r="80" fill="none" stroke="rgba(236,229,210,.25)"/>`;
    const sun = 0, mo = e; const t = tithiOf(sun, mo), k = karanaOf(sun, mo); const lit = Math.round((1 - Math.cos(e * Math.PI / 180)) / 2 * 100);
    const phase = e < 6 ? 'New Moon (Amavasya)' : e < 84 ? 'Waxing crescent' : e < 96 ? 'First quarter' : e < 174 ? 'Waxing gibbous' : e < 186 ? 'Full Moon (Purnima)' : e < 264 ? 'Waning gibbous' : e < 276 ? 'Last quarter' : e < 354 ? 'Waning crescent' : 'New Moon (Amavasya)';
    $('#m-read', box).innerHTML = `<div><small>Tithi ${t.t} of 30</small><b>${t.paksha} ${t.name}</b></div><div><small>Karana ${k.k} of 60</small><b>${k.name}${k.fixed ? ' (fixed)' : ''}</b></div><div><small>Phase</small><b>${phase}</b></div><div><small>Illuminated</small><b>${lit}%</b></div>`;
    $('#m-o', box).textContent = `${e.toFixed(1)}°`;
  }
  inp.oninput = draw;
  const L = addLoop((dt) => { inp.value = (+inp.value + dt / 1000 * 12) % 360; draw(); }, box); L.running = false;
  $('#m-ctl', box).appendChild(playButton(L, ['Pause', 'Play a lunar month']));
  draw();
  b.appendChild(el(`<div class="split even"><div class="prose small"><p>A lunar (synodic) month — new Moon to new Moon — is about <b>29.53 days</b>; the sidereal month (back to the same star) is <b>27.32 days</b>. Shukla paksha (waxing) runs from Pratipada to Purnima, Krishna paksha (waning) from Pratipada to Amavasya.</p>
    <p>On Amavasya the Sun and Moon are <b>0°</b> apart; on Purnima <b>180°</b>. Shukla Chaturdashi lies between <b>156° and 168°</b>; any Saptami spans <b>72°–84°</b> (Shukla) or 252°–264° (Krishna).</p></div>
    <div class="tbl-wrap"><table><thead><tr><th>Tithi group</th><th>Tithis</th><th>Lord</th></tr></thead><tbody><tr><td>Nanda</td><td>1, 6, 11</td><td>Venus</td></tr><tr><td>Bhadra</td><td>2, 7, 12</td><td>Mercury</td></tr><tr><td>Jaya</td><td>3, 8, 13</td><td>Mars</td></tr><tr><td>Rikta</td><td>4, 9, 14</td><td>Saturn</td></tr><tr><td>Poorna</td><td>5, 10, 15</td><td>Jupiter</td></tr></tbody></table></div></div>`));
}

function eclipse(b) {
  const box = el(`<div class="lab"><div class="split even">
    <svg viewBox="0 0 400 400" class="stage" id="e-top" role="img" aria-label="Top view of Sun, Moon and nodes"></svg>
    <div><svg viewBox="0 0 400 200" class="stage" id="e-side" role="img" aria-label="Side view: Moon above or below the ecliptic"></svg>
      <div class="readout" id="e-read"></div><div class="range-row"><span>Speed</span><input type="range" id="e-sp" min="2" max="40" value="10" aria-label="speed"><output id="e-so">10 d/s</output></div></div></div>
    <div class="controls" id="e-ctl"></div>
    <div class="tbl-wrap" style="max-height:180px"><table><thead><tr><th>Day</th><th>Event</th><th>Moon's latitude</th><th>Result</th></tr></thead><tbody id="e-log"></tbody></table></div></div>`);
  b.appendChild(box);
  let day = 0, sun = 40, moonL = 40 + 150, node = 100; let prevE = norm(moonL - sun);
  const sp = $('#e-sp', box); sp.oninput = () => $('#e-so', box).textContent = sp.value + ' d/s';
  const lat = () => 5.145 * Math.sin((moonL - node) * Math.PI / 180);
  function log(kind, la) {
    const solar = kind === 'New Moon'; const lim = solar ? 1.5 : 1.0; const hit = Math.abs(la) < lim;
    const near = Math.abs(norm((solar ? sun : sun + 180) - node)) < 90 || Math.abs(norm((solar ? sun : sun + 180) - node)) > 270 ? 'Rahu' : 'Ketu';
    const row = el(`<tr><td>${Math.round(day)}</td><td>${kind} (${solar ? 'Amavasya' : 'Purnima'})</td><td>${la >= 0 ? '+' : ''}${la.toFixed(2)}°</td><td class="${hit ? 't-bad' : 'muted'}">${hit ? `<b>${solar ? 'Solar' : 'Lunar'} eclipse</b> near ${near}` : la > 0 ? 'Moon passes above — no eclipse' : 'Moon passes below — no eclipse'}</td></tr>`);
    const lg = $('#e-log', box); lg.prepend(row); while (lg.children.length > 30) lg.lastChild.remove();
  }
  function draw() {
    const C = 200; const toXY = (lon, r) => [C + r * Math.cos(lon * Math.PI / 180), C - r * Math.sin(lon * Math.PI / 180)];
    let s = `<circle cx="${C}" cy="${C}" r="175" fill="none" stroke="rgba(242,184,75,.3)"/><text x="${C}" y="18" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">ecliptic (Sun's apparent path)</text>`;
    // moon orbit, solid half above ecliptic (from Rahu to Ketu), dashed below
    const pts = (from, to) => { let d = ''; for (let a = from; a <= to; a += 4) { const [x, y] = toXY(node + a, 90); d += (a === from ? 'M' : 'L') + x + ' ' + y; } return d; };
    s += `<path d="${pts(0, 180)}" fill="none" stroke="#dfe6f5" stroke-width="2"/><path d="${pts(180, 360)}" fill="none" stroke="#dfe6f5" stroke-width="1.5" stroke-dasharray="4 5" opacity=".6"/>`;
    const [r1, r2] = toXY(node, 175), [k1, k2] = toXY(node + 180, 175);
    s += `<line x1="${r1}" y1="${r2}" x2="${k1}" y2="${k2}" stroke="rgba(183,156,240,.6)" stroke-dasharray="6 4"/>`;
    const [rx, ry] = toXY(node, 118), [kx, ky] = toXY(node + 180, 118);
    s += `<text x="${rx}" y="${ry + 6}" text-anchor="middle" font-size="18" fill="#b79cf0">☊</text><text x="${kx}" y="${ky + 6}" text-anchor="middle" font-size="18" fill="#c9a37a">☋</text>`;
    s += `<circle cx="${C}" cy="${C}" r="12" fill="#5b8def"/>`;
    const [sx, sy] = toXY(sun, 175); s += `<line x1="${C}" y1="${C}" x2="${sx}" y2="${sy}" stroke="rgba(242,184,75,.3)"/><circle cx="${sx}" cy="${sy}" r="14" fill="#f2b84b"/>`;
    const [mx, my] = toXY(moonL, 90); const la = lat();
    s += `<circle cx="${mx}" cy="${my}" r="8" fill="${la >= 0 ? '#dfe6f5' : '#8f97b5'}"/>`;
    s += `<text x="14" y="390" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">solid: Moon north of ecliptic · dashed: south</text>`;
    $('#e-top', box).innerHTML = s;
    // side view: exaggerated latitude
    const yy = 100 - la * 14; const el2 = norm(moonL - sun);
    let g = `<line x1="20" y1="100" x2="380" y2="100" stroke="rgba(242,184,75,.45)"/><text x="380" y="92" text-anchor="end" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">ecliptic plane</text>`;
    g += `<rect x="20" y="${100 - 1.5 * 14}" width="360" height="${3 * 14}" fill="rgba(232,112,95,.09)"/><text x="24" y="${100 - 1.5 * 14 - 4}" font-size="10" fill="#f3b2a7" font-family="Hanken Grotesk">eclipse zone (±1.5°)</text>`;
    g += `<circle cx="40" cy="100" r="16" fill="#f2b84b"/><circle cx="330" cy="100" r="12" fill="#5b8def"/>`;
    const mxs = 330 - 150 * Math.cos(el2 * Math.PI / 180); g += `<circle cx="${mxs}" cy="${yy}" r="7" fill="#dfe6f5"/>`;
    g += `<text x="200" y="190" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">side view (latitude exaggerated ×14): Moon ${la >= 0 ? 'above' : 'below'} by ${Math.abs(la).toFixed(2)}°</text>`;
    $('#e-side', box).innerHTML = g;
    const t = tithiOf(sun, moonL);
    $('#e-read', box).innerHTML = `<div><small>Day</small><b>${Math.round(day)}</b></div><div><small>Tithi</small><b>${t.paksha.slice(0, 1)} ${t.name}</b></div><div><small>Sun − Rahu</small><b>${Math.round(norm(sun - node))}°</b></div>`;
  }
  function step(days) {
    const n = Math.max(1, Math.ceil(days / 0.25)); const dd = days / n;
    for (let i = 0; i < n; i++) {
      day += dd; sun = norm(sun + 0.9856 * dd); moonL = norm(moonL + 13.176 * dd); node = norm(node - 0.05295 * dd);
      const e = norm(moonL - sun);
      if (prevE > 300 && e < 60) log('New Moon', lat());
      if (prevE < 180 && e >= 180) log('Full Moon', lat());
      prevE = e;
    }
  }
  const L = addLoop((dt) => { step(dt / 1000 * +sp.value); draw(); }, box);
  $('#e-ctl', box).appendChild(playButton(L));
  const jump = el(`<button class="btn ghost" type="button">Jump to next eclipse season</button>`); jump.onclick = () => { let guard = 0; while (guard++ < 800) { step(0.5); const d = norm(sun - node); if (d < 12 || d > 348 || Math.abs(d - 180) < 12) break; } draw(); };
  $('#e-ctl', box).appendChild(jump);
  if (REDUCED) step(170); draw();

  // annular vs total
  const lab2 = el(`<div class="lab"><p class="lab-title">Total or annular? It depends on the Moon's distance</p><div class="split even"><svg viewBox="0 0 300 200" class="stage" id="a-svg" role="img" aria-label="Sun and Moon discs"></svg><div><div class="range-row"><span>Perigee</span><input type="range" id="a-d" min="356500" max="406700" value="384400" step="100" aria-label="Moon distance in km"><span>Apogee</span></div><div class="readout" id="a-read"></div>
    <p class="small muted">Total solar eclipse: Moon near perigee looks larger than the Sun and covers it completely (at most about 7½ minutes). Annular: Moon near apogee looks smaller, leaving a bright ring. Partial: only part of the disc is covered, seen from the penumbra. A lunar eclipse happens at Purnima when Earth's shadow falls on the Moon (up to about 1 h 40 m of totality).</p></div></div></div>`);
  b.appendChild(lab2);
  const ad = $('#a-d', lab2); const upd = () => {
    const d = +ad.value; const mAng = 2 * Math.atan(1737.4 / d) * 180 / Math.PI, sAng = 0.533; const R = 70, mr = R * mAng / sAng;
    $('#a-svg', lab2).innerHTML = `<circle cx="150" cy="100" r="${R + 14}" fill="#f2b84b" opacity=".15"/><circle cx="150" cy="100" r="${R}" fill="#f2b84b"/><circle cx="150" cy="100" r="${mr}" fill="#121938"/>`;
    $('#a-read', lab2).innerHTML = `<div><small>Moon distance</small><b>${d.toLocaleString()} km</b></div><div><small>Moon / Sun size</small><b>${(mAng / sAng).toFixed(3)}</b></div><div><small>Type</small><b class="${mAng >= sAng ? 't-bad' : 't-gold'}">${mAng >= sAng ? 'Total' : 'Annular'}</b></div>`;
  };
  ad.oninput = upd; upd();
}

function seasons(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 440 300" class="stage" id="s-svg" role="img" aria-label="Earth's orbit and tilt"></svg><div><div class="readout" id="s-read"></div>
    <div class="range-row"><span>Latitude</span><input type="range" id="s-lat" min="0" max="60" value="13" aria-label="Latitude"><output id="s-lo">13°N</output></div></div></div>
    <div class="range-row"><span>Date</span><input type="range" id="s-d" min="0" max="364" value="171" aria-label="Day of year"><output id="s-do"></output></div><div class="controls" id="s-ctl"></div></div>`);
  b.appendChild(box);
  const dIn = $('#s-d', box), latIn = $('#s-lat', box);
  function draw() {
    const doy = +dIn.value; const date = new Date(2026, 0, 1 + doy);
    const dec = 23.44 * Math.sin(2 * Math.PI * (doy - 79) / 365.25);
    // orbit: June solstice at left (Earth left of Sun, north pole tilted toward Sun on right)
    const ang = Math.PI + 2 * Math.PI * (doy - 171) / 365.25; const C = [220, 150], A = 175, B = 85;
    const ex = C[0] + A * Math.cos(ang), ey = C[1] + B * Math.sin(-ang + 0) * -1;
    let s = `<ellipse cx="${C[0]}" cy="${C[1]}" rx="${A}" ry="${B}" fill="none" stroke="rgba(236,229,210,.2)" stroke-dasharray="3 5"/>`;
    const mark = (d, label) => { const a = Math.PI + 2 * Math.PI * (d - 171) / 365.25; const x = C[0] + A * Math.cos(a), y = C[1] - B * Math.sin(a) * -1; return `<circle cx="${x}" cy="${y}" r="3" fill="#e9b44c"/><text x="${x}" y="${y + (y > C[1] ? 22 : -12)}" text-anchor="middle" font-size="10" fill="#e9b44c" font-family="Hanken Grotesk">${label}</text>`; };
    s += mark(171, 'Jun 21 summer solstice') + mark(355, 'Dec 22 winter solstice') + mark(79, 'Mar 20 vernal equinox') + mark(265, 'Sep 23 autumnal equinox');
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="24" fill="#f2b84b"/>`;
    const r = 16; const toSun = Math.atan2(C[1] - ey, C[0] - ex);
    const g1 = [ex + r * Math.cos(toSun - Math.PI / 2), ey + r * Math.sin(toSun - Math.PI / 2)], g2 = [ex + r * Math.cos(toSun + Math.PI / 2), ey + r * Math.sin(toSun + Math.PI / 2)];
    s += `<circle cx="${ex}" cy="${ey}" r="${r}" fill="#1d3d7a"/><path d="M${g1[0]} ${g1[1]} A${r} ${r} 0 0 1 ${g2[0]} ${g2[1]}Z" fill="#5b8def"/>`;
    const tilt = 23.44 * Math.PI / 180; const ax = Math.sin(tilt) * 26, ay = Math.cos(tilt) * 26;
    s += `<line x1="${ex - ax}" y1="${ey + ay}" x2="${ex + ax}" y2="${ey - ay}" stroke="#ece5d2" stroke-width="1.5"/><text x="${ex + ax + 2}" y="${ey - ay - 2}" font-size="10" fill="#ece5d2" font-family="Hanken Grotesk">N</text>`;
    $('#s-svg', box).innerHTML = s;
    const phi = +latIn.value * Math.PI / 180, dr = dec * Math.PI / 180; const ch = -Math.tan(phi) * Math.tan(dr); const H = Math.acos(Math.max(-1, Math.min(1, ch))) * 180 / Math.PI; const dayLen = 2 * H / 15;
    const uttar = dec >= 0 ? (doy > 171 ? 'Dakshinayana' : 'Uttarayana') : (doy > 300 || doy < 79 ? (doy >= 355 || doy < 79 ? 'Uttarayana' : 'Dakshinayana') : 'Dakshinayana');
    const ayana = (doy >= 355 || doy < 171) ? 'Uttarayana (Sun moving north)' : 'Dakshinayana (Sun moving south)'; void uttar;
    const season = doy < 79 || doy >= 355 ? 'Winter (north)' : doy < 171 ? 'Spring' : doy < 265 ? 'Summer' : 'Autumn';
    $('#s-read', box).innerHTML = `<div><small>Sun's declination</small><b>${dec >= 0 ? '+' : ''}${dec.toFixed(1)}°</b></div><div><small>Ayana (tropical)</small><b>${ayana}</b></div><div><small>Season</small><b>${season}</b></div><div><small>Day length at ${latIn.value}°N</small><b>${hms(dayLen * 60, false)}</b></div>`;
    $('#s-do', box).textContent = date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); $('#s-lo', box).textContent = latIn.value + '°N';
  }
  dIn.oninput = draw; latIn.oninput = draw;
  const L = addLoop((dt) => { dIn.value = (+dIn.value + dt / 1000 * 20) % 365; draw(); }, box); L.running = false;
  $('#s-ctl', box).appendChild(playButton(L, ['Pause', 'Play the year'])); draw();
  b.appendChild(el(`<div class="split even"><div class="prose small"><p><b>Main reason for seasons:</b> the tilt (obliquity) of Earth's axis, not its distance from the Sun. The axis keeps pointing to the pole star, so for half the year the northern hemisphere leans toward the Sun.</p>
    <p><b>Solstices:</b> about 21 June (summer, Sun over the Tropic of Cancer, 23°27'N) and 22 December (winter, over the Tropic of Capricorn). <b>Equinoxes:</b> about 20 March and 23 September — day and night roughly equal everywhere.</p>
    <p><b>In Jyotish terms:</b> Uttarayana is the Sun's passage through Makara to Mithuna; Dakshinayana through Karka to Dhanu. Makara Sankranti (~14 January) is the Sun entering Capricorn; Karka Sankranti (~16 July) begins Dakshinayana. The ~23-day gap from the astronomical solstice is the ayanamsha.</p></div>
    <div class="tbl-wrap"><table><thead><tr><th>Ritu</th><th>Lunar months</th><th>Season</th></tr></thead><tbody><tr><td>Vasanta</td><td>Chaitra, Vaishakha</td><td>Spring</td></tr><tr><td>Grishma</td><td>Jyeshtha, Ashadha</td><td>Summer</td></tr><tr><td>Varsha</td><td>Shravana, Bhadrapada</td><td>Monsoon</td></tr><tr><td>Sharad</td><td>Ashvina, Kartika</td><td>Autumn</td></tr><tr><td>Hemanta</td><td>Margashira, Pushya</td><td>Pre-winter</td></tr><tr><td>Shishira</td><td>Magha, Phalguna</td><td>Winter</td></tr></tbody></table></div></div>`));
}

function precession(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 400 400" class="stage" id="p-svg" role="img" aria-label="Sayana and Nirayana zodiacs"></svg>
    <div><div class="readout" id="p-read"></div><div class="range-row"><span>Year</span><input type="range" id="p-y" min="-3000" max="4000" value="2026" aria-label="Year"><output id="p-yo"></output></div>
    <div class="lab plain"><p class="lab-title">Convert a longitude</p><div class="controls"><label class="field">Sayana (tropical) longitude °<input type="number" id="p-in" value="300" min="0" max="360" step="0.01" style="width:110px"></label></div><p id="p-out"></p></div></div></div></div>`);
  b.appendChild(box);
  const yIn = $('#p-y', box);
  function draw() {
    const y = +yIn.value; const ay = 23.853 + (y - 2000) * 50.29 / 3600; const C = 200;
    let s = '';
    const ring = (r1, r2, rot, fill, lab) => { let g = ''; for (let i = 0; i < 12; i++) { const a0 = (180 - (i * 30 + rot)) * Math.PI / 180, a1 = (180 - ((i + 1) * 30 + rot)) * Math.PI / 180; const p = (a, r) => [C + r * Math.cos(a), C - r * Math.sin(a)]; const [x1, y1] = p(a0, r1), [x2, y2] = p(a1, r1), [x3, y3] = p(a1, r2), [x4, y4] = p(a0, r2); g += `<path d="M${x1} ${y1} A${r1} ${r1} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r2} ${r2} 0 0 1 ${x4} ${y4}Z" fill="${fill}" fill-opacity="${i % 2 ? .25 : .4}" stroke="#121938"/>`; const [tx, ty] = p((a0 + a1) / 2, (r1 + r2) / 2); g += `<text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="${lab ? 13 : 10}" fill="#ece5d2" font-family="${lab ? 'Tiro Devanagari Sanskrit' : 'Hanken Grotesk'}">${lab ? SIGNS[i].d : SIGNS[i].n.slice(0, 3)}</text>`; } return g; };
    s += ring(190, 150, 0, '#e9b44c', true);
    s += ring(146, 112, -ay, '#8fb2ee', false);
    const chitra = 180; const ca = (180 - chitra) * Math.PI / 180; s += `<circle cx="${C + 197 * Math.cos(ca)}" cy="${C - 197 * Math.sin(ca)}" r="4" fill="#fff"/><text x="${C + 170 * Math.cos(ca) - 4}" y="${C - 170 * Math.sin(ca) - 26}" font-size="10" fill="#fff" text-anchor="end" font-family="Hanken Grotesk">Chitra (Spica)</text>`;
    const va = (180 + ay) * Math.PI / 180; s += `<line x1="${C}" y1="${C}" x2="${C + 150 * Math.cos(va)}" y2="${C - 150 * Math.sin(va)}" stroke="#8fb2ee" stroke-width="2"/><line x1="${C}" y1="${C}" x2="${C - 190}" y2="${C}" stroke="#e9b44c" stroke-width="2"/>`;
    s += `<text x="${C}" y="${C - 6}" text-anchor="middle" font-size="12" fill="#ece5d2" font-family="Hanken Grotesk">gap = ayanamsha</text><text x="${C}" y="${C + 14}" text-anchor="middle" font-size="18" fill="#e9b44c" font-family="Tiro Devanagari Sanskrit">${dms(ay)}</text>`;
    $('#p-svg', box).innerHTML = s;
    $('#p-yo', box).textContent = y < 0 ? `${-y} BCE` : `${y} CE`;
    $('#p-read', box).innerHTML = `<div><small>Ayanamsha (Lahiri model)</small><b>${dms(ay)}</b></div><div><small>Vernal equinox lies in</small><b>Nirayana ${SIGNS[signOf(-ay)].n} ${dms(degIn(-ay))}</b></div>`;
    const sy = +$('#p-in', box).value; const ny = norm(sy - ay);
    $('#p-out', box).innerHTML = `Nirayana = Sayana − Ayanamsha = ${sy}° − ${dms(ay)} = <b>${dms(ny)} = ${fmtLon(ny)}</b><br><span class="small muted">Reverse: Sayana = Nirayana + Ayanamsha = ${dms(ny)} + ${dms(ay)} = ${dms(norm(ny + ay))}</span>`;
  }
  yIn.oninput = draw; $('#p-in', box).oninput = draw; draw();
  b.appendChild(el(`<div class="prose small"><ul>
    <li><b>Cause:</b> the Sun's and Moon's pull on Earth's equatorial bulge makes the axis wobble like a top, one cycle in about 25,800–26,000 years. The equinox regresses (moves westward) about <b>50.29" a year</b>, about 1° in 72 years.</li>
    <li><b>Sayana (tropical, movable) zodiac:</b> starts at the vernal equinox; used in Western astrology. <b>Nirayana (sidereal, fixed) zodiac:</b> starts at a point fixed to the stars — 180° from Chitra (Spica); used in Jyotish.</li>
    <li><b>Ayanamsha</b> is the angular gap between them (about 24°12' in 2026). Common values: Lahiri (official in India), Raman, KP (Krishnamurti).</li>
    <li>Varahamihira first noted the shift in Pancha Siddhantika. Example from the notes: someone born in early February is Aquarius in Western astrology but Capricorn (Makara) in Vedic.</li></ul>
    <p class="callout warn"><b>Nirayana = Sayana − Ayanamsha</b> and <b>Sayana = Nirayana + Ayanamsha</b>. One slide in the class notes says to add ayanamsha to the Sayana value; that is reversed. Worked example for 2026 (Lahiri ≈ 24°13'): Sayana 300°00' − 24°13' = 275°47' = <b>Capricorn 5°47'</b> Nirayana (270°–300° is Capricorn).</p></div>`));
}

function sphere(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 420 360" class="stage" id="sp-svg" role="img" aria-label="Celestial sphere"></svg><div><div class="controls" id="sp-ctl"></div><div class="detail" id="sp-d"></div></div></div></div>`);
  b.appendChild(box);
  const T = {
    sphere: ['Celestial sphere', 'Imaginary sphere of infinite radius centred on Earth, on which all heavenly bodies appear projected. Its poles and equator are extensions of Earth\'s.'],
    equator: ['Celestial equator', 'Earth\'s equator projected on the sky. Declination is measured north or south of it (like latitude); right ascension is measured eastward along it from the vernal equinox (like longitude), in hours.'],
    ecliptic: ['Ecliptic (Ravi marga)', 'The Sun\'s apparent yearly path — really Earth\'s orbit seen from Earth. It is tilted 23°26\' to the celestial equator: the obliquity of the ecliptic. Celestial longitude and latitude are measured along and from it.'],
    zodiac: ['Zodiac (Rashi chakra)', 'A belt 9° either side of the ecliptic (18° wide, 360° around) within which the Moon and planets (except Pluto) move. 12 rashis of 30°; 27 nakshatras of 13°20\'; 108 padas of 3°20\' — 9 padas in each rashi.'],
    equinox: ['Equinoxes', 'The two points where ecliptic and celestial equator cross. The vernal equinox (≈20 March) is the first point of Aries in the Sayana system; it moves back 50.29" a year.'],
    radec: ['Right ascension and declination', 'Equatorial coordinates of a star: RA (0–24h east from the vernal equinox) and Dec (±90° from the celestial equator). The horizontal system uses altitude (0–90° above the horizon, its complement is zenith distance) and azimuth (from north, eastward). Zenith is overhead, nadir below.'],
  };
  const show = (k) => { $('#sp-d', box).innerHTML = `<h3>${T[k][0]}</h3><p>${T[k][1]}</p>`; draw(k); };
  $('#sp-ctl', box).appendChild(segmented(Object.keys(T).map((k) => [k, T[k][0].split(' (')[0]]), 'ecliptic', show));
  function draw(k) {
    const C = [210, 180], R = 140; const hi = (x) => (x === k ? 1 : .35);
    const ellipse = (tilt, col, w, op, dash = '') => `<ellipse cx="${C[0]}" cy="${C[1]}" rx="${R}" ry="${R * .28}" transform="rotate(${tilt} ${C[0]} ${C[1]})" fill="none" stroke="${col}" stroke-width="${w}" opacity="${op}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
    let s = `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="rgba(143,178,238,.05)" stroke="#8fb2ee" stroke-width="${k === 'sphere' ? 2 : 1}" opacity="${hi('sphere') + .3}"/>`;
    s += `<line x1="${C[0]}" y1="${C[1] - R - 15}" x2="${C[0]}" y2="${C[1] + R + 15}" stroke="#8fb2ee" stroke-dasharray="3 4" opacity=".6"/><text x="${C[0] + 6}" y="${C[1] - R - 4}" font-size="11" fill="#8fb2ee" font-family="Hanken Grotesk">NCP</text>`;
    if (k === 'zodiac') { s += `<ellipse cx="${C[0]}" cy="${C[1]}" rx="${R}" ry="${R * .28 + 18}" transform="rotate(-23.4 ${C[0]} ${C[1]})" fill="rgba(233,180,76,.18)" stroke="none"/><ellipse cx="${C[0]}" cy="${C[1]}" rx="${R}" ry="${Math.max(2, R * .28 - 18)}" transform="rotate(-23.4 ${C[0]} ${C[1]})" fill="#121938" opacity=".6"/>`; }
    s += ellipse(0, '#8fb2ee', k === 'equator' ? 2.5 : 1.5, hi('equator') + .3);
    s += ellipse(-23.4, '#e9b44c', k === 'ecliptic' || k === 'zodiac' ? 2.5 : 1.5, hi('ecliptic') + .4);
    s += `<text x="${C[0] + R + 4}" y="${C[1] + 4}" font-size="11" fill="#8fb2ee" font-family="Hanken Grotesk">equator</text><text x="${C[0] + R * .86}" y="${C[1] - R * .55}" font-size="11" fill="#e9b44c" font-family="Hanken Grotesk">ecliptic</text>`;
    s += `<path d="M${C[0] + 60} ${C[1]} A60 60 0 0 0 ${C[0] + 55} ${C[1] - 24}" fill="none" stroke="#ece5d2"/><text x="${C[0] + 68}" y="${C[1] - 8}" font-size="11" fill="#ece5d2" font-family="Hanken Grotesk">23°26'</text>`;
    s += `<circle cx="${C[0] - R}" cy="${C[1]}" r="${k === 'equinox' ? 6 : 4}" fill="#7fcf9f"/><text x="${C[0] - R - 8}" y="${C[1] + 20}" font-size="11" fill="#7fcf9f" text-anchor="middle" font-family="Hanken Grotesk">♈ equinox</text><circle cx="${C[0] + R}" cy="${C[1]}" r="${k === 'equinox' ? 6 : 4}" fill="#7fcf9f"/>`;
    if (k === 'radec') { const sx = C[0] + 50, sy = C[1] - 85; s += `<circle cx="${sx}" cy="${sy}" r="5" fill="#fff"/><text x="${sx + 8}" y="${sy}" font-size="11" fill="#fff" font-family="Hanken Grotesk">star</text><path d="M${sx} ${sy} Q ${sx + 4} ${C[1] - 30} ${sx + 2} ${C[1] + 36}" fill="none" stroke="#e8705f" stroke-width="2"/><text x="${sx + 10}" y="${C[1] - 20}" font-size="11" fill="#e8705f" font-family="Hanken Grotesk">Dec</text><path d="M${C[0] - R} ${C[1]} Q ${C[0] - 60} ${C[1] + 44} ${sx + 2} ${C[1] + 37}" fill="none" stroke="#b79cf0" stroke-width="2"/><text x="${C[0] - 70}" y="${C[1] + 60}" font-size="11" fill="#b79cf0" font-family="Hanken Grotesk">RA</text>`; }
    s += `<circle cx="${C[0]}" cy="${C[1]}" r="10" fill="#5b8def"/>`;
    $('#sp-svg', box).innerHTML = s;
  }
  show('ecliptic');
  b.appendChild(el(`<div class="split even"><div class="prose small"><h3 class="lab-title">On Earth: latitude, longitude, time</h3><ul>
    <li><b>Latitude</b> (akshamsha): angle north or south of the equator, 0–90°. Parallels; Tropic of Cancer 23°27'N, Capricorn 23°27'S.</li>
    <li><b>Longitude</b> (rekhamsha): angle east or west of the prime meridian through Greenwich, 0–180°. Meridians run pole to pole.</li>
    <li><b>Why longitude matters in astrology:</b> it fixes local time — 1° = 4 minutes — and so the lagna. Latitude changes sunrise times and the rising period of signs.</li>
    <li><b>Declination:</b> latitude of a body measured from the celestial equator; the Sun's ranges ±23°26' over the year.</li></ul></div>
    <div class="prose small"><h3 class="lab-title">Time zones and the date line</h3><ul>
    <li><b>GMT</b> is mean solar time at Greenwich (0°). East of it is ahead (+), west is behind (−); 15° = 1 hour.</li>
    <li><b>IST</b> is the mean time of the 82°30'E meridian (near Mirzapur / Allahabad), 5 h 30 m ahead of GMT. Traditional Indian prime meridian: Ujjain.</li>
    <li><b>Zonal standard time:</b> a country adopts the mean time of one meridian for the whole zone.</li>
    <li><b>International Date Line:</b> roughly the 180° meridian; crossing it eastward you go back a day, westward you lose a day. It zigzags to avoid splitting countries.</li>
    <li><b>Lunisolar year:</b> 12 lunar months (≈354 days) kept in step with the solar year (≈365.24 days) by adding an Adhika masa about every 32½ months. A lunar month with no Sankranti is Adhika; one with two Sankrantis is Kshaya.</li></ul></div></div>`));
}

function lagnaRise(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 440 440" class="stage" id="lr-svg" role="img" aria-label="Zodiac turning over the horizon"></svg>
    <div><div class="readout" id="lr-read"></div>
    <div class="range-row"><span>Time</span><input type="range" id="lr-t" min="0" max="1439" step="2" value="360" aria-label="Time of day"><output id="lr-to"></output></div>
    <div class="range-row"><span>Sun in</span><input type="range" id="lr-s" min="0" max="11" step="1" value="7" aria-label="Sun's sign"><output id="lr-so"></output></div>
    <div class="controls" id="lr-ctl"></div>
    <p class="small muted">Model: sunrise at 06:00 and every sign taking two hours. In reality signs of short ascension (Capricorn to Gemini, in India) rise faster than those of long ascension, and sunrise shifts through the year — that is why real charts use tables of houses.</p></div></div></div>`);
  b.appendChild(box);
  const tIn = $('#lr-t', box), sIn = $('#lr-s', box);
  function draw() {
    const t = +tIn.value, sun = +sIn.value * 30 + 15; const lag = norm(sun + (t - 360) / 4);
    const C = 220, R = 190, r2 = 150; const ang = (l) => (180 + (l - lag)) * Math.PI / 180; const P = (l, r) => [C + r * Math.cos(ang(l)), C - r * Math.sin(ang(l))];
    let s = `<defs><linearGradient id="lr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a7a"/><stop offset=".5" stop-color="#1c2552"/><stop offset=".5" stop-color="#0d1129"/><stop offset="1" stop-color="#0a0d20"/></linearGradient></defs>`;
    s += `<circle cx="${C}" cy="${C}" r="${R + 22}" fill="url(#lr-sky)"/>`;
    for (let i = 0; i < 12; i++) {
      const l0 = i * 30, l1 = l0 + 30; const [x1, y1] = P(l0, R), [x2, y2] = P(l1, R), [x3, y3] = P(l1, r2), [x4, y4] = P(l0, r2);
      const house = ((i - signOf(lag) + 12) % 12) + 1; const above = house >= 7;
      s += `<path d="M${x1} ${y1} A${R} ${R} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r2} ${r2} 0 0 1 ${x4} ${y4}Z" fill="${i === signOf(lag) ? 'rgba(233,180,76,.55)' : above ? 'rgba(143,178,238,.22)' : 'rgba(255,255,255,.05)'}" stroke="#0d1129" stroke-width="2"/>`;
      const [tx, ty] = P(l0 + 15, (R + r2) / 2); const [hx, hy] = P(l0 + 15, r2 - 18);
      s += `<text x="${tx}" y="${ty + 6}" text-anchor="middle" font-size="17" fill="#f3dca0" font-family="Tiro Devanagari Sanskrit">${SIGNS[i].d}</text><text x="${hx}" y="${hy + 4}" text-anchor="middle" font-size="11" fill="${above ? '#cfe0ff' : '#7d84a8'}" font-family="Hanken Grotesk">${house}</text>`;
    }
    s += `<line x1="0" y1="${C}" x2="440" y2="${C}" stroke="#7fcf9f" stroke-width="1.5" stroke-dasharray="6 5"/><text x="10" y="${C - 8}" font-size="11" fill="#7fcf9f" font-family="Hanken Grotesk">East — lagna rises here</text><text x="430" y="${C - 8}" font-size="11" fill="#7fcf9f" text-anchor="end" font-family="Hanken Grotesk">West — 7th cusp</text>`;
    s += `<text x="${C}" y="20" font-size="11" fill="#cfe0ff" text-anchor="middle" font-family="Hanken Grotesk">above the horizon: houses 7–12</text><text x="${C}" y="432" font-size="11" fill="#7d84a8" text-anchor="middle" font-family="Hanken Grotesk">below: houses 1–6</text>`;
    const [sx, sy] = P(sun, r2 - 40); s += `<circle cx="${sx}" cy="${sy}" r="13" fill="#f2b84b" stroke="#fff3c4" stroke-width="2"/><text x="${sx}" y="${sy + 4}" text-anchor="middle" font-size="12" fill="#121938">☉</text>`;
    const [ax, ay] = P(lag, R + 12); s += `<circle cx="${ax}" cy="${ay}" r="6" fill="#e9b44c"/><text x="${C}" y="${C + 6}" text-anchor="middle" font-size="22" fill="#ece5d2" font-family="Tiro Devanagari Sanskrit">${SIGNS[signOf(lag)].n}</text><text x="${C}" y="${C + 26}" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">rising</text>`;
    $('#lr-svg', box).innerHTML = s;
    const sh = ((signOf(sun) - signOf(lag) + 12) % 12) + 1;
    const up = Array.from({ length: 6 }, (_, k) => SIGNS[(signOf(lag) + 6 + k) % 12].n.slice(0, 3)).join(', ');
    $('#lr-read', box).innerHTML = `<div><small>Lagna</small><b>${fmtLon(lag)}</b></div><div><small>Sun's house</small><b>${ord(sh)}</b></div><div><small>Day or night</small><b>${sh >= 7 ? 'Day (Sun above horizon)' : 'Night (Sun below)'}</b></div><div style="grid-column:1/-1"><small>Signs above the horizon</small><b>${up}</b></div>`;
    $('#lr-to', box).textContent = clock(t).slice(0, 5); $('#lr-so', box).textContent = SIGNS[+sIn.value].n;
  }
  tIn.oninput = draw; sIn.oninput = draw;
  const L = addLoop((dt) => { tIn.value = (+tIn.value + dt / 1000 * 40) % 1440; draw(); }, box); L.running = false;
  $('#lr-ctl', box).appendChild(playButton(L, ['Pause', 'Play 24 hours'])); draw();
}

function motion(b) {
  b.appendChild(el(`<div class="split even"><div class="tbl-wrap"><table><thead><tr><th>Motion</th><th>Meaning</th></tr></thead><tbody>
    <tr><td>Vakra</td><td>Retrograde — appears to move backwards</td></tr><tr><td>Anuvakra</td><td>Retrograde back into the previous sign</td></tr><tr><td>Vikala / Stambhana</td><td>Stationary, about to turn retrograde or direct</td></tr>
    <tr><td>Mandatara</td><td>Very slow — less than mean motion</td></tr><tr><td>Manda</td><td>Slow</td></tr><tr><td>Sama</td><td>Normal, mean speed</td></tr><tr><td>Chara</td><td>Fast — more than mean motion</td></tr><tr><td>Atichara</td><td>Very fast; may jump into the next sign ahead of time and return (Jupiter's atichara is famous)</td></tr></tbody></table></div>
    <div><div class="tbl-wrap"><table><thead><tr><th>Planet</th><th class="c">Combust within</th><th>Note</th></tr></thead><tbody>
    <tr><td>Moon</td><td class="c">12°</td><td>Amavasya Moon is combust</td></tr><tr><td>Mars</td><td class="c">17°</td><td></td></tr><tr><td>Mercury</td><td class="c">14° (12° if retrograde)</td><td>Often combust; least affected</td></tr><tr><td>Jupiter</td><td class="c">11°</td><td></td></tr><tr><td>Venus</td><td class="c">10° (8° if retrograde)</td><td></td></tr><tr><td>Saturn</td><td class="c">15°</td><td></td></tr><tr><td>Rahu, Ketu</td><td class="c">never</td><td>Shadow points have no light to lose</td></tr></tbody></table></div>
    <p class="small"><b>Combustion (asta):</b> a planet so close to the Sun in longitude that it is lost in his glare; it loses strength (Mushita avastha). <b>Occultation:</b> one body passing in front of another and hiding it, e.g. the Moon covering a planet or star — an eclipse is a special case. A planet behind the Sun is at superior conjunction.</p></div></div>
    <div class="callout tip small">True/False practice (Dec 2023): retrograde planets' longitudes <b>decrease</b>; Rahu/Ketu do <b>not</b> become combust; the Sun and Moon are <b>180°</b> apart on Purnima; solar eclipses occur only on new-Moon days (true); vernal equinox and the first point of (tropical) Aries are the same (true); the Sun enters Uttarayana around 22 <b>December</b>, not June.</div>`));
}

function upagraha(b) {
  const box = el(`<div class="lab"><p class="lab-title">Sun-based upagrahas (BPHS)</p><div class="controls"><label class="field">Sun's sign${signSelect(3)}</label><label class="field">Degrees<input type="number" id="u-d" min="0" max="29" value="23"></label><label class="field">Minutes<input type="number" id="u-m" min="0" max="59" value="0"></label></div>
    <div class="split even"><ol class="steps" id="u-steps"></ol><svg viewBox="0 0 320 320" class="stage" id="u-svg" role="img" aria-label="Upagrahas on the zodiac"></svg></div>
    <p class="small muted">Rule chain: Dhuma = Sun + 133°20' (4s 13°20'). Vyatipata (Pata) = 360° − Dhuma. Parivesha (Paridhi) = Vyatipata + 180°. Indrachapa (Kodanda) = 360° − Parivesha. Upaketu (Shikhi) = Indrachapa + 16°40'. Check: Upaketu + 30° = Sun. Dhuma and Parivesha are great flaws; Vyatipata and Indrachapa lesser; Upaketu is malefic without flaw.</p></div>`);
  b.appendChild(box);
  const upd = () => {
    const sun = +$('select', box).value * 30 + (+$('#u-d', box).value || 0) + (+$('#u-m', box).value || 0) / 60;
    const dh = norm(sun + 133 + 1 / 3), vy = norm(360 - dh), pa = norm(vy + 180), ic = norm(360 - pa), uk = norm(ic + 16 + 2 / 3);
    const rows = [['Sun', sun, `Sun = ${dms(sun)} (${fmtLon(sun)})`], ['Dhuma', dh, `Dhuma = ${dms(sun)} + 133°20' = ${dms(dh)}`], ['Vyatipata', vy, `Vyatipata = 360° − ${dms(dh)} = ${dms(vy)}`], ['Parivesha', pa, `Parivesha = ${dms(vy)} + 180° = ${dms(pa)}`], ['Indrachapa', ic, `Indrachapa = 360° − ${dms(pa)} = ${dms(ic)}`], ['Upaketu', uk, `Upaketu = ${dms(ic)} + 16°40' = ${dms(uk)}`]];
    $('#u-steps', box).innerHTML = rows.map(([n, l, t]) => `<li>${t} → <b>${fmtLon(l)}</b>${n === 'Upaketu' ? ` <span class="small muted">(+30° = ${fmtLon(uk + 30)} ✓)</span>` : ''}</li>`).join('');
    let s = `<circle cx="160" cy="160" r="130" fill="none" stroke="rgba(233,180,76,.4)" stroke-width="16"/>`;
    for (let i = 0; i < 12; i++) { const a = (180 - i * 30) * Math.PI / 180, am = (180 - i * 30 - 15) * Math.PI / 180; s += `<line x1="${160 + 122 * Math.cos(a)}" y1="${160 - 122 * Math.sin(a)}" x2="${160 + 138 * Math.cos(a)}" y2="${160 - 138 * Math.sin(a)}" stroke="#121938" stroke-width="2"/><text x="${160 + 130 * Math.cos(am)}" y="${160 - 130 * Math.sin(am) + 4}" font-size="10" text-anchor="middle" fill="#121938" font-family="Tiro Devanagari Sanskrit">${SIGNS[i].d}</text>`; }
    const cols = ['#f2b84b', '#e8705f', '#b79cf0', '#e8705f', '#8fb2ee', '#7fcf9f'];
    rows.forEach(([n, l], i) => { const a = (180 - l) * Math.PI / 180, r = 100 - i * 11; s += `<line x1="160" y1="160" x2="${160 + 116 * Math.cos(a)}" y2="${160 - 116 * Math.sin(a)}" stroke="${cols[i]}" opacity=".5"/><circle cx="${160 + r * Math.cos(a)}" cy="${160 - r * Math.sin(a)}" r="5" fill="${cols[i]}"/><text x="${160 + (r - 14) * Math.cos(a)}" y="${160 - (r - 14) * Math.sin(a) + 4}" font-size="10" text-anchor="middle" fill="${cols[i]}" font-family="Hanken Grotesk">${n.slice(0, 5)}</text>`; });
    $('#u-svg', box).innerHTML = s;
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();

  const lab = el(`<div class="lab"><p class="lab-title">Time-based upagrahas: Gulika, Kaala, Mrityu, Ardhaprahara, Yamaghantaka</p>
    <p class="lab-hint">Divide day (or night) into 8 equal parts. By day, count lords from the weekday lord; by night, from the 5th lord from it. The 8th part has no lord. The upagraha's longitude is the lagna rising at the start of its part.</p>
    <div class="controls"><label class="field">Weekday<select id="g-w">${WEEKDAYS.map((w, i) => `<option value="${i}">${w}</option>`).join('')}</select></label><label class="field">Sunrise<input type="time" id="g-sr" value="06:12"></label><label class="field">Sunset<input type="time" id="g-ss" value="18:02"></label><label class="field">Next sunrise<input type="time" id="g-nr" value="06:12"></label></div>
    <div class="split even"><div class="tbl-wrap"><table><thead><tr><th>Day part</th><th>Time</th><th>Lord</th></tr></thead><tbody id="g-day"></tbody></table></div><div class="tbl-wrap"><table><thead><tr><th>Night part</th><th>Time</th><th>Lord</th></tr></thead><tbody id="g-night"></tbody></table></div></div>
    <p class="small muted">Saturn's part = Gulika (Mandi), Sun's = Kaala, Mars' = Mrityu, Mercury's = Ardhaprahara, Jupiter's = Yamaghantaka.</p></div>`);
  b.appendChild(lab);
  const NAMES = { Saturn: 'Gulika', Sun: 'Kaala', Mars: 'Mrityu', Mercury: 'Ardhaprahara', Jupiter: 'Yamaghantaka' };
  const gu = () => {
    const w = +$('#g-w', lab).value, sr = parseClock($('#g-sr', lab).value), ss = parseClock($('#g-ss', lab).value); let nr = parseClock($('#g-nr', lab).value) + 1440;
    const day = (ss - sr) / 8, night = (nr - ss) / 8;
    const fill = (start, len, first) => Array.from({ length: 8 }, (_, i) => { const lord = i === 7 ? null : WEEK_LORD[(first + i) % 7]; return `<tr class="${lord === 'Saturn' ? 't-bad' : ''}"><td>${i + 1}</td><td>${clock(start + i * len).slice(0, 5)} – ${clock(start + (i + 1) * len).slice(0, 5)}</td><td>${lord ? `${lord}${NAMES[lord] ? ` <span class="pill ${lord === 'Saturn' ? 'bad' : 'gold'}">${NAMES[lord]}</span>` : ''}` : '<span class="muted">no lord</span>'}</td></tr>`; }).join('');
    $('#g-day', lab).innerHTML = fill(sr, day, w); $('#g-night', lab).innerHTML = fill(ss, night, (w + 4) % 7);
  };
  $$('input,select', lab).forEach((x) => x.addEventListener('input', gu)); gu();
}

function hora(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 360 360" class="stage" id="h-svg" role="img" aria-label="Heptagram of weekdays"></svg>
    <div><div class="controls"><label class="field">Weekday<select id="h-w">${WEEKDAYS.map((w, i) => `<option value="${i}">${w}</option>`).join('')}</select></label></div><div class="readout" id="h-read"></div><div class="controls" id="h-ctl"></div>
    <p class="small">The 7 planets in order of decreasing orbital period (Chaldean order): Saturn (30 y), Jupiter (12 y), Mars (687 d), Sun (365 d), Venus (225 d), Mercury (88 d), Moon (27.3 d). Each hora (1 hour) is ruled in this order, so each hora lord is the <b>6th from the previous one</b> in weekday order (Sun → Venus → Mercury → Moon → Saturn → Jupiter → Mars …). After 24 horas (24 = 3×7 + 3) the next day starts 3 steps ahead in Chaldean order — following the star lines — which is why the weekdays run Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn.</p></div></div>
    <div class="tbl-wrap"><table><thead><tr><th>Hora</th>${Array.from({ length: 12 }, (_, i) => `<th class="c">${i + 1}</th>`).join('')}</tr></thead><tbody id="h-tbl"></tbody></table></div></div>`);
  b.appendChild(box);
  let step = 0; const C = 180, R = 130;
  const pos = (i) => { const a = (-90 + i * 360 / 7) * Math.PI / 180; return [C + R * Math.cos(a), C + R * Math.sin(a)]; };
  function draw() {
    const w = +$('#h-w', box).value; const start = CHALDEAN.indexOf(WEEK_LORD[w]); const cur = (start + step) % 7;
    let s = '';
    // heptagram: weekday sequence connects every 3rd Chaldean planet
    let d = ''; for (let i = 0; i <= 7; i++) { const p = pos((CHALDEAN.indexOf('Sun') + i * 3) % 7); d += (i ? 'L' : 'M') + p.join(' '); }
    s += `<path d="${d}" fill="none" stroke="rgba(233,180,76,.45)" stroke-width="1.5"/>`;
    s += `<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="rgba(236,229,210,.15)"/>`;
    CHALDEAN.forEach((p, i) => { const [x, y] = pos(i); const on = i === cur; s += `<circle cx="${x}" cy="${y}" r="${on ? 24 : 19}" fill="${on ? PL[p].col : 'rgba(18,25,56,.9)'}" stroke="${PL[p].col}" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" fill="${on ? '#121938' : PL[p].col}">${PL[p].sym}</text><text x="${x}" y="${y + (y > C ? 40 : -28)}" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">${p}${WEEK_LORD.indexOf(p) >= 0 ? ` · ${WEEKDAYS[WEEK_LORD.indexOf(p)].slice(0, 3)}` : ''}</text>`; });
    s += `<text x="${C}" y="${C - 4}" text-anchor="middle" font-size="12" fill="#a9a9c4" font-family="Hanken Grotesk">hora ${step % 24 + 1} of ${WEEKDAYS[(w + Math.floor(step / 24)) % 7]}</text><text x="${C}" y="${C + 18}" text-anchor="middle" font-size="18" fill="#ece5d2" font-family="Tiro Devanagari Sanskrit">${CHALDEAN[cur]}</text>`;
    $('#h-svg', box).innerHTML = s;
    $('#h-read', box).innerHTML = `<div><small>Day lord repeats</small><b>Horas 1, 8, 15, 22</b></div><div><small>So, per day / night</small><b>2 and 2 times</b></div>`;
    const row = (off) => Array.from({ length: 12 }, (_, i) => `<td class="c" style="color:${PL[CHALDEAN[(start + off + i) % 7]].col}">${PL[CHALDEAN[(start + off + i) % 7]].a}</td>`).join('');
    $('#h-tbl', box).innerHTML = `<tr><td>Day (from sunrise)</td>${row(0)}</tr><tr><td>Night (from sunset)</td>${row(12)}</tr>`;
  }
  $('#h-w', box).onchange = () => { step = 0; draw(); };
  let acc = 0; const L = addLoop((dt) => { acc += dt; if (acc > 450) { acc = 0; step = (step + 1) % 25; draw(); } }, box); L.running = false;
  $('#h-ctl', box).appendChild(playButton(L, ['Pause', 'Step through 24 horas']));
  const nx = el(`<button class="btn ghost" type="button">Next hora</button>`); nx.onclick = () => { step = (step + 1) % 25; draw(); }; $('#h-ctl', box).appendChild(nx);
  draw();
}

function panchanga(b) {
  b.appendChild(el(`<div class="facts">
    <div><span class="k">1 · Vara</span><h4>Weekday</h4><p>Sunrise to next sunrise; named after the lord of its first hora.</p></div>
    <div><span class="k">2 · Tithi</span><h4>Lunar day</h4><p>Each 12° of Moon − Sun. 30 per lunar month. Kshaya tithi: begins and ends between two sunrises; Vriddhi tithi: spans two sunrises.</p></div>
    <div><span class="k">3 · Nakshatra</span><h4>Moon's asterism</h4><p>Moon's longitude ÷ 13°20'. 27 nakshatras, 4 padas of 3°20' each. Abhijit (28th) spans 276°40'–280°53'20" in Capricorn.</p></div>
    <div><span class="k">4 · Yoga</span><h4>Luni-solar sum</h4><p>(Sun + Moon) ÷ 13°20'. 27 yogas, Vishkumbha to Vaidhriti; about 27 occur per lunar month.</p></div>
    <div><span class="k">5 · Karana</span><h4>Half tithi</h4><p>Each 6° of Moon − Sun; 60 a month. 7 movable (Bava … Vishti, repeat 8 times) and 4 fixed (Shakuni, Chatushpada, Naga, Kimstughna) that occur once a month.</p></div></div>
    <div class="prose small"><p><b>Importance:</b> Panchanga is the basis of Muhurta — choosing good times for marriage, travel, house-warming, rituals and festivals. It gives the calendar (masa, paksha, ritu, ayana), festival dates, eclipses, sunrise and sunset, and Rahu kala / Gulika kala. The Hindu year (samvatsara) begins at the new Moon of Chaitra; a lunar month is named after the nakshatra of its Purnima.</p>
    <p>Calculate all five for any Sun and Moon positions in <a href="#/math/panchanga">Mathematical astrology → Panchanga calculator</a>.</p></div>`));
}

function historyAstro(b) {
  b.appendChild(el(`<div class="split even"><div class="prose small"><p><b>Astronomy</b> studies celestial objects and everything beyond Earth's atmosphere. <b>Cosmology</b> studies the universe as a whole. Branches: observational (records data) and theoretical (mathematical models, from Kepler onward).</p>
    <p><b>Big Bang:</b> the universe began about 13.8 billion years ago from a single tiny, dense, hot point; matter cooled into particles, gas clouds, stars and galaxies. Galaxies are spiral, elliptical or irregular; ours is the Milky Way.</p>
    <p><b>Pancha Siddhantas</b> (Varahamihira's Pancha Siddhantika): Paitamaha, Vasishtha, Romaka, Paulisha, Surya. The Surya Siddhanta is said to be revealed by the Sun to Maya.</p></div>
    <div class="timeline">
      <div class="tl-item"><span class="when">580–500 BCE</span><h4>Pythagoras</h4><p>Earth is a sphere.</p></div>
      <div class="tl-item"><span class="when">384–322 BCE</span><h4>Aristotle</h4><p>Geocentric theory; Aristarchus later proposed heliocentric.</p></div>
      <div class="tl-item"><span class="when">85–165 CE</span><h4>Ptolemy</h4><p>Mathematical geocentric model.</p></div>
      <div class="tl-item"><span class="when">476–550 CE</span><h4>Aryabhata</h4><p>Aryabhatiya: Earth rotates, eclipses explained scientifically, value of π.</p></div>
      <div class="tl-item"><span class="when">1114–1185</span><h4>Bhaskara II</h4><p>Siddhanta Shiromani; head of the Ujjain observatory.</p></div>
      <div class="tl-item"><span class="when">1473–1543</span><h4>Copernicus</h4><p>Heliocentric model. Then Galileo (telescope, phases of Venus), Kepler (laws of planetary motion), Newton (gravity).</p></div></div></div>`));
}

App.register('astronomy', (root) => buildPage(root, { key: 'astronomy', deva: 'खगोल', title: 'Astronomy relevant to Astrology', lead: 'Paper I, Part 2. Every diagram the examiners ask you to draw — retrogression, eclipses, phases, seasons, precession — running live so you can see why it happens.', sections: SECTIONS }));
})();
