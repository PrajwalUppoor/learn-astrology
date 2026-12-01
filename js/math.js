/* Mathematical Astrology — Paper II, Part 1 */
(() => {
const CITIES = [
  ['New Delhi', 77, 13, 28.61], ['Mumbai', 72, 51, 19.08], ['Bangalore', 77, 36, 12.97], ['Chennai', 80, 17, 13.08], ['Kolkata', 88, 22, 22.57], ['Hyderabad', 78, 28, 17.39],
  ['Nagpur', 79, 5, 21.15], ['Amritsar', 74, 52, 31.63], ['Guwahati', 91, 45, 26.14], ['Shimoga', 75, 34, 13.93], ['Ujjain', 75, 46, 23.18], ['Agra', 78, 0, 27.18], ['Agartala', 91, 28, 23.83], ['Imphal', 93, 57, 24.82],
  ['Pune', 73, 52, 18.52], ['Ahmedabad', 72, 35, 23.02], ['Jaipur', 75, 49, 26.91], ['Lucknow', 80, 56, 26.85], ['Patna', 85, 8, 25.59], ['Varanasi', 83, 0, 25.32], ['Thiruvananthapuram', 76, 57, 8.52], ['Mysore', 76, 39, 12.30],
];
const SECTIONS = [
  { id: 'time', title: 'Hindu units of time and ghati conversion', short: 'Ghati ↔ hours', sub: '1 day = 60 ghatis, 1 ghati = 60 vighatis (palas) = 24 minutes. 1 hour = 2½ ghatis.', exam: ['Jun 26 Q4, Dec 23 Q5g, Jun 23 Q4'], render: time },
  { id: 'lmt', title: 'Local Mean Time, IST and GMT', short: 'LMT calculator', sub: 'Earth turns 1° every 4 minutes. A place east of 82°30\' runs ahead of IST; west of it runs behind.', exam: ['Asked in 5 papers: Jun 25, Jun 24, Dec 25, Jun 23, Dec 24'], render: lmt },
  { id: 'sidereal', title: 'Sidereal time, standard time and zones', short: 'Sidereal time', sub: 'A sidereal day is about 3 m 56 s shorter than a solar day — the gap that makes the table of ascendants work.', exam: ['Jun 26 Q3, Dec 25 Q2, Dec 23 Q2'], render: sidereal },
  { id: 'nakshatra', title: 'Finding the nakshatra and pada', short: 'Nakshatra & pada', sub: 'Divide the absolute longitude by 13°20\'. The quotient counts completed nakshatras; the remainder gives the pada.', exam: ['Dec 24 Q7, Jun 23 Q3'], render: nakshatra },
  { id: 'panchanga', title: 'Panchanga calculator: tithi, yoga, karana', short: 'Panchanga', sub: 'Enter the Sun and Moon. Each answer shows the working the examiner expects.', exam: ['Jun 25 Q2, Jun 24 Q4, Dec 24 Q7, Dec 25 Q1'], render: panchangaCalc },
  { id: 'dasha', title: 'Vimshottari dasha: balance, mahadasha, antardasha', short: 'Vimshottari dasha', sub: '120-year cycle ruled by the lord of the Moon\'s nakshatra. The unrun part of that nakshatra gives the balance at birth.', exam: ['Asked in 7 papers'], render: dasha },
  { id: 'vrules', title: 'Every varga rule on a South Indian chart', short: 'Varga rules D2–D60', sub: 'All 15 divisional charts from the notes. The dashed box is the sign being divided; each number shows where that part goes. Move the slider to follow one degree.', exam: ['Asked in every Paper II'], render: vrules },
  { id: 'vargas', title: 'Divisional charts (vargas)', short: 'Varga builder', sub: 'Pick a chart from a past paper or type your own. D9 and D30 are the most asked; D10, D7, D3 follow.', exam: ['Asked in every Paper II'], render: vargas },
  { id: 'hora', title: 'Dinamana, ratrimana and the horas of a day', short: 'Hora table', sub: 'The December 2023 Question 1, as a calculator.', exam: ['Dec 23 Q1, Dec 25 Q5a'], render: horaTable },
  { id: 'bhava', title: 'Bhava chart by Shripati Paddhati', short: 'Shripati bhavas', sub: 'Unequal houses: each quadrant between the four angles is split into thirds (bhava madhyas), with sandhis half-way between.', exam: ['Jun 24 Q3, Jun 23 Q4'], render: bhava },
  { id: 'reasoning', title: 'Quick chart reasoning', short: 'Reasoning drills', sub: 'Short logic questions from June 2026 Q1: where is the Sun at a given hour, where must the Moon be on Purnima, and so on.', exam: ['Jun 26 Q1A'], render: reasoning },
];
App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.math = SECTIONS.length;

const lonIn = (id, sign, d, m) => `<span class="controls" style="margin:0;gap:8px" id="${id}"><label class="field">Sign${signSelect(sign)}</label><label class="field">Deg<input type="number" min="0" max="29" value="${d}"></label><label class="field">Min<input type="number" min="0" max="59" value="${m}"></label></span>`;
const readLon = (root) => { const s = +$('select', root).value, [d, m] = $$('input', root).map((x) => +x.value || 0); return s * 30 + Math.min(29, d) + Math.min(59, m) / 60; };

function time(b) {
  b.appendChild(el(`<div class="split even"><div><svg viewBox="0 0 420 230" class="stage" role="img" aria-label="Time unit ladder"><g font-family="Hanken Grotesk">
    ${[['1 Ahoratra (day)', '24 hours', 400], ['1 Ghati (Nadi, Danda)', '24 minutes', 300], ['1 Vighati (Pala, Vinadi)', '24 seconds', 200], ['1 Vipala', '0.4 second', 110]].map(([a, c, w], i) => `<rect x="${(420 - w) / 2}" y="${10 + i * 54}" width="${w}" height="40" rx="8" fill="rgba(233,180,76,${.08 + i * .06})" stroke="rgba(233,180,76,.5)"/><text x="210" y="${28 + i * 54}" text-anchor="middle" font-size="13" fill="#ece5d2">${a}</text><text x="210" y="${43 + i * 54}" text-anchor="middle" font-size="11" fill="#e9b44c">${c}</text>${i < 3 ? `<text x="${(420 + w) / 2 + 6}" y="${58 + i * 54}" font-size="11" fill="#a9a9c4">× 1/60</text>` : ''}`).join('')}</g></svg>
    <p class="small muted">1 hour = 2.5 ghatis. 1 minute = 2.5 vighatis. 1 second = 2.5 vipalas. A Hindu day runs sunrise to sunrise: dinamana (sunrise→sunset) + ratrimana = 60 ghatis.</p></div>
    <div class="lab"><p class="lab-title">Converter</p>
    <div class="controls"><label class="field">Hours<input type="number" id="t-h" value="11" min="0"></label><label class="field">Minutes<input type="number" id="t-m" value="30" min="0" max="59"></label></div><p id="t-o1" class="formula"></p>
    <div class="controls"><label class="field">Ghatis<input type="number" id="t-g" value="30" min="0"></label><label class="field">Vighatis / palas<input type="number" id="t-v" value="48" min="0" max="59"></label></div><p id="t-o2" class="formula"></p>
    <div class="controls"><label class="field">Sunrise<input type="time" id="t-sr" value="06:30"></label><label class="field">Born after (ghatis)<input type="number" id="t-ag" value="2" step="0.25" min="0"></label></div><p id="t-o3" class="formula"></p></div></div>`));
  const f = () => {
    const h = +$('#t-h', b).value || 0, m = +$('#t-m', b).value || 0; const tot = (h * 60 + m) * 2.5 / 60; const G = Math.floor(tot + 1e-9), V = Math.round((tot - G) * 60);
    $('#t-o1', b).innerHTML = `${h}h ${m}m × 2.5 = ${h * 2.5} + ${(m * 2.5).toFixed(1)}/60 → <b>${G} ghatis ${V} vighatis</b>`;
    const g = +$('#t-g', b).value || 0, v = +$('#t-v', b).value || 0; const mins = g * 24 + v * 0.4;
    $('#t-o2', b).innerHTML = `${g} × 24 min + ${v} × 24 s = ${g * 24} min + ${(v * 24)} s → <b>${hms(mins)}</b>`;
    const sr = parseClock($('#t-sr', b).value), ag = +$('#t-ag', b).value || 0;
    $('#t-o3', b).innerHTML = `${ag} ghatis = ${ag * 24} min after sunrise → born at <b>${clock(sr + ag * 24).slice(0, 5)}</b>`;
  };
  $$('input', b).forEach((x) => x.addEventListener('input', f)); f();
  b.appendChild(el(`<div class="tbl-wrap"><table><thead><tr><th>Yuga</th><th>Human years</th><th>Ratio</th></tr></thead><tbody><tr><td>Satya (Krita)</td><td>17,28,000</td><td>4</td></tr><tr><td>Treta</td><td>12,96,000</td><td>3</td></tr><tr><td>Dwapara</td><td>8,64,000</td><td>2</td></tr><tr><td>Kali</td><td>4,32,000</td><td>1</td></tr><tr><td>Maha yuga</td><td>43,20,000</td><td>10</td></tr><tr><td colspan="3" class="small muted">71 maha yugas = 1 manvantara. 1000 maha yugas = 1 kalpa (4.32 billion years) = one day of Brahma; with the night, 8.64 billion years. 100 Brahma years = life of the universe.</td></tr></tbody></table></div>`));
}

function lmt(b) {
  const box = el(`<div class="lab"><div class="controls"><label class="field">Standard time (IST)<input type="time" id="l-t" value="15:21" step="1"></label>
    <label class="field">Place<select id="l-c">${CITIES.map((c, i) => `<option value="${i}">${c[0]} — ${c[1]}°${String(c[2]).padStart(2, '0')}'E</option>`).join('')}<option value="x">Custom longitude…</option></select></label>
    <label class="field" id="l-cx" hidden>Longitude °E<input type="number" id="l-ld" value="82" step="1" style="width:70px"></label><label class="field" id="l-cx2" hidden>Min<input type="number" id="l-lm" value="30" style="width:70px"></label></div>
    <div class="split"><div><svg viewBox="0 0 420 150" class="stage" id="l-svg" role="img" aria-label="Longitude line"></svg><ol class="steps" id="l-steps"></ol></div><div class="readout" id="l-read" style="grid-template-columns:1fr"></div></div>
    <p class="lab-title" style="margin-top:14px">All cities at once</p><div class="tbl-wrap"><table><thead><tr><th>Place</th><th>Longitude</th><th>Difference from 82°30'</th><th>Correction</th><th>LMT</th></tr></thead><tbody id="l-all"></tbody></table></div></div>`);
  b.appendChild(box);
  const calc = (lon, ist) => { const diff = lon - 82.5; const corr = diff * 4; return { diff, corr, lmt: ist + corr, gmt: ist - 330 }; };
  const upd = () => {
    const cv = $('#l-c', box).value; const custom = cv === 'x'; $('#l-cx', box).hidden = !custom; $('#l-cx2', box).hidden = !custom;
    const lon = custom ? (+$('#l-ld', box).value || 0) + (+$('#l-lm', box).value || 0) / 60 : CITIES[cv][1] + CITIES[cv][2] / 60; const name = custom ? 'the place' : CITIES[cv][0];
    const ist = parseClock($('#l-t', box).value); const r = calc(lon, ist); const east = r.diff > 0;
    $('#l-steps', box).innerHTML = `<li>Longitude of ${name} = ${dms(lon)}E; Indian standard meridian = 82°30'E.</li><li>Difference = ${dms(Math.abs(r.diff))} — ${name} is <b>${east ? 'east' : 'west'}</b> of the standard meridian.</li><li>Time difference = ${dms(Math.abs(r.diff))} × 4 min = <b>${hms(Math.abs(r.corr))}</b> (1° = 4 min, 1' = 4 s).</li><li>${east ? 'East: add' : 'West: subtract'} → LMT = ${clock(ist)} ${east ? '+' : '−'} ${hms(Math.abs(r.corr))} = <b>${clock(r.lmt)}</b></li>`;
    $('#l-read', box).innerHTML = `<div><small>Local Mean Time at ${name}</small><b>${clock(r.lmt)}</b></div><div><small>GMT (IST − 5h 30m)</small><b>${clock(r.gmt)}</b></div><div><small>LMT − GMT = longitude × 4 min</small><b>${hms(lon * 4)}</b></div>`;
    const x = (L) => 20 + (L - 66) / (98 - 66) * 380;
    $('#l-svg', box).innerHTML = `<line x1="20" y1="80" x2="400" y2="80" stroke="rgba(236,229,210,.3)"/>${[68, 72, 76, 80, 84, 88, 92, 96].map((L) => `<line x1="${x(L)}" y1="75" x2="${x(L)}" y2="85" stroke="rgba(236,229,210,.4)"/><text x="${x(L)}" y="102" text-anchor="middle" font-size="10" fill="#a9a9c4" font-family="Hanken Grotesk">${L}°</text>`).join('')}
      <line x1="${x(82.5)}" y1="30" x2="${x(82.5)}" y2="120" stroke="#e9b44c" stroke-width="2"/><text x="${x(82.5)}" y="24" text-anchor="middle" font-size="11" fill="#e9b44c" font-family="Hanken Grotesk">IST 82°30'</text>
      <line x1="${x(82.5)}" y1="60" x2="${x(lon)}" y2="60" stroke="${east ? '#7fcf9f' : '#e8705f'}" stroke-width="4" stroke-linecap="round"/><circle cx="${x(lon)}" cy="80" r="7" fill="${east ? '#7fcf9f' : '#e8705f'}"/><text x="${x(lon)}" y="138" text-anchor="middle" font-size="11" fill="#ece5d2" font-family="Hanken Grotesk">${name}</text><text x="${(x(lon) + x(82.5)) / 2}" y="52" text-anchor="middle" font-size="11" fill="${east ? '#7fcf9f' : '#e8705f'}" font-family="Hanken Grotesk">${east ? '+' : '−'}${hms(Math.abs(r.corr))}</text>`;
    $('#l-all', box).innerHTML = CITIES.map((c) => { const L = c[1] + c[2] / 60; const q = calc(L, ist); return `<tr><td>${c[0]}</td><td>${c[1]}°${String(c[2]).padStart(2, '0')}'</td><td>${dms(Math.abs(q.diff))} ${q.diff > 0 ? 'E' : 'W'}</td><td class="${q.diff > 0 ? 't-good' : 't-bad'}">${q.diff > 0 ? '+' : '−'}${hms(Math.abs(q.corr))}</td><td>${clock(q.lmt)}</td></tr>`; }).join('');
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();
  b.appendChild(el(`<p class="small muted">Longitudes are the values used in the ICAS notes where given (Mumbai 72°51', Bangalore 77°36', Delhi 77°13', Agartala 91°28', Imphal 93°57'); others are standard atlas values. If a question paper prints a longitude, use the printed value.</p>`));
}

function sidereal(b) {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 420 260" class="stage" id="sd-svg" role="img" aria-label="Sidereal vs solar day"></svg>
    <div class="prose small"><p>In one rotation relative to the stars (<b>sidereal day ≈ 23 h 56 m 4 s</b>) Earth has also moved about 1° along its orbit, so it must turn about 1° more (≈ 4 minutes) to face the Sun again (<b>solar day = 24 h</b>). Hence a star rises about 3 m 56 s earlier each night, and the sidereal time at noon grows by about 4 minutes a day — the progression built into the table of ascendants.</p>
    <p>Vedic astrology measures against the background stars (sidereal); a tropical (solar) year is 365.2422 days, a sidereal year about 365.2564 days.</p></div></div><div class="controls" id="sd-ctl"></div></div>`);
  b.appendChild(box);
  let t = 0;
  const draw = () => {
    const C = [210, 130], R = 95; const ang = t * 2 * Math.PI / 6; const E = [C[0] + R * Math.cos(ang * .08), C[1] - R * Math.sin(ang * .08)]; const spin = ang;
    let s = `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="rgba(236,229,210,.18)" stroke-dasharray="3 5"/><circle cx="${C[0]}" cy="${C[1]}" r="18" fill="#f2b84b"/>`;
    s += `<line x1="${E[0]}" y1="${E[1]}" x2="${E[0] + 140}" y2="${E[1] - 0}" stroke="rgba(255,255,255,.35)" stroke-dasharray="4 4"/><text x="410" y="${E[1] - 4}" text-anchor="end" font-size="10" fill="#fff" font-family="Hanken Grotesk">to a distant star</text>`;
    s += `<line x1="${E[0]}" y1="${E[1]}" x2="${C[0]}" y2="${C[1]}" stroke="rgba(242,184,75,.45)"/>`;
    s += `<circle cx="${E[0]}" cy="${E[1]}" r="14" fill="#1d3d7a" stroke="#5b8def"/><line x1="${E[0]}" y1="${E[1]}" x2="${E[0] + 14 * Math.cos(spin)}" y2="${E[1] - 14 * Math.sin(spin)}" stroke="#e9b44c" stroke-width="3"/>`;
    s += `<text x="14" y="246" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">gold hand = a meridian on Earth. It points at the star before it points at the Sun.</text>`;
    $('#sd-svg', box).innerHTML = s;
  };
  const L = addLoop((dt) => { t += dt / 1000; draw(); }, box); $('#sd-ctl', box).appendChild(playButton(L)); draw();
  b.appendChild(el(`<div class="facts">
    <div><span class="k">Local mean time</span><p>Mean solar time of the birthplace's own meridian. Charts are cast in LMT.</p></div>
    <div><span class="k">Standard time</span><p>The LMT of a country's chosen standard meridian, used everywhere in that zone. India: 82°30'E = GMT + 5h 30m.</p></div>
    <div><span class="k">Time zone</span><p>A region keeping the same standard time, usually 15° (1 hour) wide; east of Greenwich is +, west is −.</p></div>
    <div><span class="k">GMT</span><p>Mean solar time at Greenwich, 0° longitude; the base for world time.</p></div>
    <div><span class="k">Sidereal time</span><p>Time measured by Earth's rotation relative to the stars; at a given moment it equals the right ascension on the meridian. Used to find the lagna from tables of houses.</p></div>
    <div><span class="k">Luni-solar year</span><p>Lunar months (≈354 days a year) kept in line with the solar year by an Adhika masa about every 32½ months.</p></div>
    <div><span class="k">Solar year</span><p>Time for the Sun to return to the same point: tropical (equinox to equinox) 365.2422 d; sidereal (star to star) 365.2564 d.</p></div>
    <div><span class="k">Ayana</span><p>Half-year of the Sun's north or south movement: Uttarayana and Dakshinayana.</p></div></div>`));
}

function nakshatra(b) {
  const box = el(`<div class="lab"><div class="controls">${lonIn('nk-in', 4, 25, 0)}<label class="field">Or absolute °<input type="number" id="nk-abs" min="0" max="360" step="0.01" placeholder="e.g. 232"></label></div>
    <div class="split"><div><div class="readout" id="nk-read"></div><ol class="steps" id="nk-steps"></ol></div><svg viewBox="0 0 360 360" class="stage" id="nk-svg" role="img" aria-label="Nakshatra wheel"></svg></div></div>`);
  b.appendChild(box);
  const upd = () => {
    const abs = $('#nk-abs', box).value; const l = abs !== '' ? norm(+abs) : readLon($('#nk-in', box)); const n = nakOf(l); const q = norm(l) / NAKSPAN;
    $('#nk-read', box).innerHTML = `<div><small>Nakshatra (${n.i + 1} of 27)</small><b>${n.n}</b></div><div><small>Pada</small><b>${n.pada}</b></div><div><small>Lord / deity</small><b>${n.lord} / ${n.deity}</b></div><div><small>Navamsha of this pada</small><b>${SIGNS[VARGAS.D9.f(l)].n}</b></div>`;
    $('#nk-steps', box).innerHTML = `<li>Absolute longitude = ${fmtSLon(l)} = <b>${dms(l)}</b></li><li>${dms(l)} ÷ 13°20' = <b>${q.toFixed(4)}</b></li><li>Quotient ${Math.floor(q)} nakshatras completed → running the <b>${ord(n.i + 1)}</b>: ${n.n}.</li><li>Remainder ${n.frac.toFixed(3)} → ${n.frac < .25 ? 'below 0.25: pada 1' : n.frac < .5 ? '0.25–0.50: pada 2' : n.frac < .75 ? '0.50–0.75: pada 3' : 'above 0.75: pada 4'}. Spans ${dms(n.start)}–${dms(n.start + NAKSPAN)}.</li>`;
    let s = ''; const C = 180;
    for (let i = 0; i < 27; i++) { const a0 = (90 - i * NAKSPAN) * Math.PI / 180, a1 = (90 - (i + 1) * NAKSPAN) * Math.PI / 180; const P = (a, r) => [C + r * Math.cos(a), C - r * Math.sin(a)]; const [x1, y1] = P(a0, 170), [x2, y2] = P(a1, 170), [x3, y3] = P(a1, 112), [x4, y4] = P(a0, 112); const on = i === n.i; const col = PL[NAK[i].lord].col;
      s += `<path d="M${x1} ${y1} A170 170 0 0 1 ${x2} ${y2} L${x3} ${y3} A112 112 0 0 0 ${x4} ${y4}Z" fill="${col}" fill-opacity="${on ? .85 : .16}" stroke="#121938"/>`; const [tx, ty] = P((a0 + a1) / 2, 141); s += `<text x="${tx}" y="${ty + 3}" text-anchor="middle" font-size="8" fill="${on ? '#121938' : '#ece5d2'}" font-family="Hanken Grotesk" font-weight="${on ? 700 : 400}">${NAK[i].n.split(' ').map((w) => w.slice(0, 4)).join(' ')}</text>`; }
    for (let i = 0; i < 12; i++) { const a = (90 - i * 30) * Math.PI / 180; s += `<line x1="${C + 100 * Math.cos(a)}" y1="${C - 100 * Math.sin(a)}" x2="${C + 112 * Math.cos(a)}" y2="${C - 112 * Math.sin(a)}" stroke="#e9b44c"/>`; const am = (90 - i * 30 - 15) * Math.PI / 180; s += `<text x="${C + 92 * Math.cos(am)}" y="${C - 92 * Math.sin(am) + 4}" text-anchor="middle" font-size="11" fill="#e9b44c" font-family="Tiro Devanagari Sanskrit">${SIGNS[i].d}</text>`; }
    const pa = (90 - l) * Math.PI / 180; s += `<line x1="${C}" y1="${C}" x2="${C + 172 * Math.cos(pa)}" y2="${C - 172 * Math.sin(pa)}" stroke="#fff" stroke-width="2"/><circle cx="${C}" cy="${C}" r="4" fill="#fff"/>`;
    s += `<text x="${C}" y="${C + 4}" text-anchor="middle" font-size="0">.</text>`;
    $('#nk-svg', box).innerHTML = s;
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', (e) => { if (e.target.id !== 'nk-abs') $('#nk-abs', box).value = ''; upd(); })); upd();
  b.appendChild(el(`<div class="tbl-wrap" style="max-height:300px"><table><thead><tr><th>#</th><th>Nakshatra</th><th>Span</th><th>Lord</th><th>Deity</th></tr></thead><tbody>${NAK.map((n, i) => `<tr><td>${i + 1}</td><td>${n.n}</td><td>${fmtLon(i * NAKSPAN)} – ${fmtLon((i + 1) * NAKSPAN - 1e-6).replace(/29°60'/, '30°00\'')}</td><td style="color:${PL[n.lord].col}">${n.lord}</td><td>${n.deity}</td></tr>`).join('')}</tbody></table></div>`));
}

function panchangaCalc(b) {
  const box = el(`<div class="lab"><div class="controls"><div><p class="lab-title" style="font-size:1rem">Sun</p>${lonIn('pc-s', 1, 28, 5)}</div><div><p class="lab-title" style="font-size:1rem">Moon</p>${lonIn('pc-m', 9, 25, 36)}</div></div>
    <div class="readout" id="pc-read"></div><div class="split even"><div><p class="lab-title" style="font-size:1rem">Tithi and karana</p><ol class="steps" id="pc-t"></ol></div><div><p class="lab-title" style="font-size:1rem">Nakshatra and yoga</p><ol class="steps" id="pc-y"></ol></div></div></div>`);
  b.appendChild(box);
  const presets = [['Jun 2024 Q4', [1, 28, 5], [9, 25, 36]], ['Jun 2025 Q2', [11, 11, 43], [9, 18, 6]], ['Dec 2024 Q7', [11, 19, 26], [6, 25, 26]], ['Dec 2023 Q5i', [1, 10, 15], [5, 10, 10]]];
  const pre = el(`<div class="controls"><span class="small muted">Load a paper's values:</span></div>`);
  presets.forEach(([n, s, m]) => { const bt = el(`<button class="btn ghost" type="button">${n}</button>`); bt.onclick = () => { const set = (id, v) => { $('select', $(id, box)).value = v[0]; $$('input', $(id, box)).forEach((x, i) => x.value = v[i + 1]); }; set('#pc-s', s); set('#pc-m', m); upd(); }; pre.appendChild(bt); });
  box.prepend(pre);
  const upd = () => {
    const S = readLon($('#pc-s', box)), M = readLon($('#pc-m', box)); const t = tithiOf(S, M), k = karanaOf(S, M), n = nakOf(M), y = yogaOf(S, M);
    $('#pc-read', box).innerHTML = `<div><small>Tithi</small><b>${t.paksha} ${t.name}</b></div><div><small>Paksha</small><b>${t.paksha}</b></div><div><small>Nakshatra</small><b>${n.n} (${n.pada})</b></div><div><small>Yoga</small><b>${y.name}</b></div><div><small>Karana</small><b>${k.name}</b></div>`;
    $('#pc-t', box).innerHTML = `<li>Sun = ${dms(S)}, Moon = ${dms(M)}.</li><li>Moon − Sun = ${dms(M)} − ${dms(S)} ${M < S ? '+ 360°' : ''} = <b>${dms(t.d)}</b></li><li>Tithi: ${dms(t.d)} ÷ 12° = ${(t.d / 12).toFixed(3)} → quotient ${Math.floor(t.d / 12)} + 1 = <b>tithi ${t.t}</b> = ${t.paksha} paksha ${t.name}${t.t <= 15 ? ' (≤ 15 → Shukla)' : ' (> 15 → Krishna)'}.</li><li>Karana: ${dms(t.d)} ÷ 6° = ${(t.d / 6).toFixed(3)} → <b>karana ${k.k}</b> = ${k.name}. (1st is Kimstughna; 2–57 cycle Bava, Balava, Kaulava, Taitila, Gara, Vanija, Vishti; 58–60 Shakuni, Chatushpada, Naga.)</li>`;
    $('#pc-y', box).innerHTML = `<li>Nakshatra: Moon ${dms(M)} ÷ 13°20' = ${(M / NAKSPAN).toFixed(3)} → <b>${n.n}</b>, pada ${n.pada}, lord ${n.lord}.</li><li>Yoga: Sun + Moon = ${dms(S + M)}${S + M >= 360 ? ` − 360° = ${dms(y.s)}` : ''}.</li><li>${dms(y.s)} ÷ 13°20' = ${(y.s / NAKSPAN).toFixed(3)} → quotient ${y.i} + 1 = <b>yoga ${y.i + 1}: ${y.name}</b>.</li>`;
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();
}

function dasha(b) {
  const box = el(`<div class="lab"><div class="controls">${lonIn('ds-m', 6, 21, 12)}<label class="field">Or absolute °<input type="number" id="ds-abs" min="0" max="360" step="0.01" placeholder="e.g. 341"></label><label class="field">Date of birth<input type="date" id="ds-dob" value="2022-09-01"></label><label class="field">Dasha running on<input type="date" id="ds-q" value="2024-06-15"></label></div>
    <div class="controls" id="ds-pre"><span class="small muted">From papers:</span></div>
    <div class="readout" id="ds-read"></div><svg viewBox="0 0 800 92" class="stage" id="ds-bar" role="img" aria-label="Dasha timeline"></svg>
    <div class="split even"><div><p class="lab-title" style="font-size:1rem">Working</p><ol class="steps" id="ds-steps"></ol></div><div><p class="lab-title" style="font-size:1rem">Mahadashas from birth</p><div class="tbl-wrap"><table><thead><tr><th>Lord</th><th>Years</th><th>From</th><th>To</th></tr></thead><tbody id="ds-md"></tbody></table></div></div></div>
    <p class="lab-title" style="font-size:1rem" id="ds-adh"></p><div class="tbl-wrap"><table><thead><tr><th>Antardasha</th><th>Length</th><th>From</th><th>To</th></tr></thead><tbody id="ds-ad"></tbody></table></div></div>`);
  b.appendChild(box);
  const presets = [['Notes example (Gem 21°15\', 24 Dec 2018)', 81.25, '2018-12-24', '2033-01-01'], ['Jun 2024 (Moon Lib 21°12\')', 201.2, '2022-09-01', '2024-06-15'], ['Jun 2026 (Moon Cnc 10°15\')', 100.25, '', ''], ['Dec 2024 (232°)', 232, '', ''], ['Dec 2024 (341°)', 341, '', ''], ['Dec 2023 (Moon Pis 4°38\')', 334 + 38 / 60, '', '2025-06-15'], ['Jun 2026 Q2 (Moon Gem 4°07\')', 64 + 7 / 60, '2001-08-15', '2026-06-15']];
  presets.forEach(([n, v, d, q]) => { const bt = el(`<button class="btn ghost" type="button">${n}</button>`); bt.onclick = () => { $('#ds-abs', box).value = v; if (d) $('#ds-dob', box).value = d; if (q) $('#ds-q', box).value = q; upd(); }; $('#ds-pre', box).appendChild(bt); });
  // Notes convention: a dasha year = 12 months of 30 days (360 days); dates are advanced by years, months and days.
  const parts = (y) => { const Y = Math.floor(y + 1e-9); const mf = (y - Y) * 12; const M = Math.floor(mf + 1e-9); const D = Math.round((mf - M) * 30); return [Y, M, D]; };
  const ymd = (y) => { const [Y, M, D] = parts(y); return `${Y}y ${M}m ${D}d`; };
  const addY = (d, y) => { const neg = y < 0; const [Y, M, D] = parts(Math.abs(y)); const k = neg ? -1 : 1; const r = new Date(d.getTime()); r.setUTCFullYear(r.getUTCFullYear() + k * Y); r.setUTCMonth(r.getUTCMonth() + k * M); r.setUTCDate(r.getUTCDate() + k * D); return r; };
  const dayBefore = (d) => new Date(d.getTime() - 86400000);
  const fd = (d) => d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const YD = 365.25 * 86400000;
  const upd = () => {
    const abs = $('#ds-abs', box).value; const l = abs !== '' ? norm(+abs) : readLon($('#ds-m', box)); const n = nakOf(l); const lord = n.lord; const Y = PL[lord].dasha;
    const nEnd = n.start + NAKSPAN, done = norm(l) - n.start, left = nEnd - norm(l), bal = left * Y / NAKSPAN;
    const dob = new Date(($('#ds-dob', box).value || '2000-01-01') + 'T00:00:00Z'); const q = new Date(($('#ds-q', box).value || new Date().toISOString().slice(0, 10)) + 'T00:00:00Z');
    const i0 = DASHA_ORDER.indexOf(lord); const mds = [];
    const end0 = addY(dob, bal); mds.push({ L: lord, start: dob, theo: addY(end0, -Y), end: end0, y: Y });
    for (let k = 1; k < 10; k++) { const L = DASHA_ORDER[(i0 + k) % 9]; const st = mds[k - 1].end; mds.push({ L, start: st, theo: st, end: addY(st, PL[L].dasha), y: PL[L].dasha }); }
    const cur = mds.find((m) => q >= m.start && q < m.end) || mds[0];
    const ads = []; let cum = 0; const ci = DASHA_ORDER.indexOf(cur.L);
    for (let k = 0; k < 9; k++) { const A = DASHA_ORDER[(ci + k) % 9]; const len = cur.y * PL[A].dasha / 120; const as = addY(cur.theo, cum); cum += len; ads.push({ A, as, ae: addY(cur.theo, cum), len }); }
    const curA = ads.find((a) => q >= a.as && q < a.ae);
    $('#ds-read', box).innerHTML = `<div><small>Moon's nakshatra</small><b>${n.n} (${n.pada})</b></div><div><small>Dasha at birth</small><b>${lord} — ${Y} y</b></div><div><small>Balance at birth</small><b>${ymd(bal)}</b></div><div><small>On ${fd(q)}</small><b>${cur.L} / ${curA ? curA.A : '—'}</b></div>`;
    const mins = (x) => Math.round(x * 60);
    $('#ds-steps', box).innerHTML = `<li>Moon = ${fmtLon(l)} = ${dms(l)} → ${n.n} (${ord(n.i + 1)} nakshatra, ${dms(n.start)} to ${dms(nEnd)}), lord <b>${lord}</b> = ${Y} years.</li><li>Pending transit = nakshatra end − Moon = ${dms(nEnd)} − ${dms(l)} = <b>${dms(left)}</b> = ${mins(left)}′ (traversed ${dms(done)}).</li><li>Balance = (nakshatra end − Moon) × dasha years ÷ 13°20′ = ${mins(left)}′ × ${Y} ÷ 800′ = <b>${bal.toFixed(4)} years</b>.</li><li>Convert as in the notes (12 months of 30 days): ${bal.toFixed(4)} y → <b>${ymd(bal)}</b>. Add it to the date of birth: the ${lord} dasha runs until ${fd(dayBefore(end0))}, and the next dasha begins on ${fd(end0)}.</li><li>Antardasha = MD years × AD years ÷ 120, starting with the MD lord. Order: Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17 = 120.</li>`;
    $('#ds-md', box).innerHTML = mds.slice(0, 9).map((m, k) => `<tr class="${m === cur ? 't-gold' : ''}"><td style="color:${PL[m.L].col}">${m.L}</td><td>${k === 0 ? ymd(bal) + ' (bal.)' : m.y}</td><td>${fd(m.start)}</td><td>${fd(dayBefore(m.end))}</td></tr>`).join('');
    $('#ds-adh', box).textContent = `Antardashas in ${cur.L} mahadasha`;
    $('#ds-ad', box).innerHTML = ads.map((a) => `<tr class="${a === curA ? 't-gold' : ''}"><td style="color:${PL[a.A].col}">${cur.L} / ${a.A}</td><td>${ymd(a.len)}</td><td>${fd(a.as)}</td><td>${fd(dayBefore(a.ae))}</td></tr>`).join('');
    // bar
    const t0 = dob.getTime(), span = 120 * YD; const X = (d) => 10 + Math.max(0, Math.min(1, (d.getTime() - t0) / span)) * 780; let s = '';
    mds.forEach((m) => { const x1 = X(m.start < dob ? dob : m.start), x2 = X(m.end); if (x2 <= x1) return; s += `<rect class="ds-seg" x="${x1}" y="20" width="0" data-w="${x2 - x1}" height="34" fill="${PL[m.L].col}" opacity="${m === cur ? .95 : .55}" stroke="#121938"/>${x2 - x1 > 34 ? `<text x="${(x1 + x2) / 2}" y="42" text-anchor="middle" font-size="12" font-weight="600" fill="#121938" font-family="Hanken Grotesk">${PL[m.L].a}</text>` : ''}`; });
    const qx = X(q); s += `<line x1="${qx}" y1="10" x2="${qx}" y2="64" stroke="#fff" stroke-width="2"/><text x="${qx}" y="80" text-anchor="middle" font-size="11" fill="#fff" font-family="Hanken Grotesk">${fd(q)}</text><text x="10" y="80" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">birth</text><text x="790" y="80" text-anchor="end" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">+120 years</text>`;
    $('#ds-bar', box).innerHTML = s;
    $$('.ds-seg', box).forEach((r, i) => { if (REDUCED) { r.setAttribute('width', r.dataset.w); return; } r.animate ? setTimeout(() => r.setAttribute('width', r.dataset.w), i * 60) : r.setAttribute('width', r.dataset.w); });
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', (e) => { if (e.target.closest('#ds-m')) $('#ds-abs', box).value = ''; upd(); })); upd();
}

function vargas(b) {
  let chart = EXAM_CHARTS[0]; let sel = ['D1', 'D9', 'D30'];
  const box = el(`<div class="lab"><div class="controls" id="vg-top"></div>
    <div class="controls" id="vg-pick"></div>
    <div class="charts" id="vg-charts"></div><details style="margin-top:12px"><summary class="small t-gold" style="cursor:pointer">Edit planet positions</summary><div id="vg-form" style="max-width:520px"></div></details>
    <p class="lab-title" style="margin-top:16px">How each point was placed</p><div class="controls" id="vg-how-ctl"></div><div class="tbl-wrap"><table><thead><tr><th>Point</th><th>D1 position</th><th>Rule applied</th><th>Result</th></tr></thead><tbody id="vg-how"></tbody></table></div>
    <div class="tbl-wrap"><table><thead><tr><th>Point</th>${Object.keys(VARGAS).map((k) => `<th class="c">${k}</th>`).join('')}</tr></thead><tbody id="vg-all"></tbody></table></div></div>`);
  b.appendChild(box);
  let howV = 'D9';
  const form = chartForm(chart, (c) => { chart = c; render(); }); $('#vg-form', box).appendChild(form);
  $('#vg-top', box).appendChild(chartPicker((c) => { chart = c; form.load(c); render(); }, chart.id));
  $('#vg-top', box).appendChild(segmented([['south', 'South Indian'], ['north', 'North Indian']], App.chartStyle, (v) => { App.chartStyle = v; localStorage.setItem('praveena.chart', v); render(); }));
  const pick = $('#vg-pick', box);
  Object.keys(VARGAS).forEach((k) => { const bt = el(`<button class="btn ${sel.includes(k) ? '' : 'ghost'}" type="button" aria-pressed="${sel.includes(k)}">${k} ${VARGAS[k].name}</button>`); bt.onclick = () => { sel = sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k]; bt.classList.toggle('ghost', !sel.includes(k)); bt.setAttribute('aria-pressed', sel.includes(k)); render(); }; pick.appendChild(bt); });
  $('#vg-how-ctl', box).appendChild(segmented(Object.keys(VARGAS).filter((k) => k !== 'D1').map((k) => [k, k]), howV, (v) => { howV = v; render(); }));
  function render() {
    $('#vg-charts', box).innerHTML = sel.map((v) => { const p = placements(chart, v, { color: true }); return `<figure class="chartbox">${chartSVG(p.lag, p.by, { center: v, sub: VARGAS[v].name, aria: `${v} chart` })}<figcaption>${v} ${VARGAS[v].name}<small>${VARGAS[v].use} · lagna in ${SIGNS[p.lag].n}</small></figcaption></figure>`; }).join('');
    const pts = [['Lagna', chart.lagna], ...PORDER.map((p) => [p, chart.pl[p]])];
    $('#vg-how', box).innerHTML = pts.map(([n, l]) => `<tr><td>${n}</td><td>${fmtLon(l)}</td><td class="small">${VARGAS[howV].how(l)}</td><td><b>${SIGNS[VARGAS[howV].f(l)].n}</b>${howV === 'D9' && VARGAS.D9.f(l) === signOf(l) ? ' <span class="pill good">Vargottama</span>' : ''}</td></tr>`).join('');
    $('#vg-all', box).innerHTML = pts.map(([n, l]) => `<tr><td>${n}</td>${Object.keys(VARGAS).map((k) => `<td class="c small">${SIGNS[VARGAS[k].f(l)].n.slice(0, 3)}</td>`).join('')}</tr>`).join('');
  }
  render();
  b.appendChild(el(`<div class="facts">
    <div><span class="k">Shadvarga (6)</span><p>D1 Rashi, D2 Hora, D3 Drekkana, D9 Navamsha, D12 Dwadashamsha, D30 Trimshamsha.</p></div>
    <div><span class="k">Saptavarga (7)</span><p>Shadvarga + D7 Saptamsha.</p></div>
    <div><span class="k">Dashavarga (10)</span><p>Saptavarga + D10, D16, D60.</p></div>
    <div><span class="k">Shodashavarga (16)</span><p>Dashavarga + D4, D20, D24, D27, D40, D45.</p></div>
    <div><span class="k">Counts</span><p>36 drekkanas and 84 saptamshas in the zodiac (12 × 3, 12 × 7). D40: 40 parts of 0°45'.</p></div></div>`));
}

function vrules(b) {
  const keys = Object.keys(VARGAS).filter((k) => k !== 'D1'); let v = 'D2', row = 0, deg = 7.5, playing = null;
  const box = el(`<div class="lab"><div class="controls" id="vr-v"></div><div class="controls" id="vr-row"></div>
    <div class="split"><div id="vr-svg" style="max-width:460px"></div><div><ol class="steps" id="vr-rules"></ol>
    <div class="range-row"><span>Degree in the sign</span><input type="range" id="vr-d" min="0" max="29.99" step="0.01" value="7.5" aria-label="Degree within the sign"><output id="vr-do"></output></div>
    <div class="readout" id="vr-read"></div><div class="controls"><button class="btn ghost" id="vr-play" type="button">Step through every part</button></div></div></div></div>`);
  b.appendChild(box);
  const dIn = $('#vr-d', box);
  const rowsBar = () => { const rows = VEXAMPLE_ROWS(v); if (row >= rows.length) row = 0; const host = $('#vr-row', box); host.innerHTML = '<span class="small muted">Example sign:</span>'; host.appendChild(segmented(rows.map(([s, lab], i) => [String(i), lab]), String(row), (x) => { row = +x; draw(); })); };
  function draw() {
    const rows = VEXAMPLE_ROWS(v); const [s, lab] = rows[row]; const parts = vparts(v, s); deg = +dIn.value;
    const pi = Math.max(0, parts.findIndex(([a, b2]) => deg >= a && deg < b2)); const l = s * 30 + deg; const t = VARGAS[v].f(l);
    $('#vr-svg', box).innerHTML = vargaGridSVG(v, s, { label: lab, pick: pi });
    $('#vr-rules', box).innerHTML = VSIMPLE[v].map((x) => `<li>${x}</li>`).join('');
    $('#vr-do', box).textContent = dms(deg);
    $('#vr-read', box).innerHTML = `<div><small>Position</small><b>${fmtLon(l)}</b></div><div><small>Part</small><b>${pi + 1} of ${parts.length} (${dms(parts[pi][0])}–${dms(parts[pi][1])})</b></div><div><small>Goes to</small><b>${SIGNS[t].n}</b></div><div style="grid-column:1/-1"><small>Rule applied</small>${VARGAS[v].how(l)}</div>`;
  }
  $('#vr-v', box).appendChild(segmented(keys.map((k) => [k, k]), v, (k) => { v = k; rowsBar(); draw(); }));
  dIn.oninput = draw;
  $('#vr-play', box).onclick = (e) => {
    if (playing) { clearInterval(playing); playing = null; e.target.textContent = 'Step through every part'; return; }
    e.target.textContent = 'Stop'; const parts = vparts(v, VEXAMPLE_ROWS(v)[row][0]); let i = 0;
    playing = setInterval(() => { if (!document.body.contains(box)) { clearInterval(playing); return; } const [a, b2] = parts[i % parts.length]; dIn.value = (a + b2) / 2; draw(); i++; }, parts.length > 20 ? 260 : 700);
  };
  rowsBar(); draw();
}

function horaTable(b) {
  const box = el(`<div class="lab"><div class="controls"><label class="field">Weekday<select id="ht-w">${WEEKDAYS.map((w, i) => `<option value="${i}" ${i === 3 ? 'selected' : ''}>${w}</option>`).join('')}</select></label><label class="field">Sunrise<input type="time" id="ht-sr" value="06:18"></label><label class="field">Sunset<input type="time" id="ht-ss" value="17:58"></label><label class="field">Next sunrise<input type="time" id="ht-nr" value="06:17"></label></div>
    <div class="readout" id="ht-read"></div><div class="split even"><div class="tbl-wrap"><table><thead><tr><th>Day hora</th><th>From – to</th><th>Lord</th></tr></thead><tbody id="ht-d"></tbody></table></div><div class="tbl-wrap"><table><thead><tr><th>Night hora</th><th>From – to</th><th>Lord</th></tr></thead><tbody id="ht-n"></tbody></table></div></div></div>`);
  b.appendChild(box);
  const upd = () => {
    const w = +$('#ht-w', box).value, sr = parseClock($('#ht-sr', box).value), ss = parseClock($('#ht-ss', box).value), nr = parseClock($('#ht-nr', box).value) + 1440;
    const dm = ss - sr, rm = nr - ss; const st = CHALDEAN.indexOf(WEEK_LORD[w]);
    const g = (m) => { const G = m / 24; const gi = Math.floor(G); return `${gi} gh ${Math.round((G - gi) * 60)} vig`; };
    $('#ht-read', box).innerHTML = `<div><small>Dinamana</small><b>${hms(dm, false)}</b><small>${g(dm)}</small></div><div><small>Ratrimana</small><b>${hms(rm, false)}</b><small>${g(rm)}</small></div><div><small>Each day hora</small><b>${hms(dm / 12)}</b></div><div><small>Each night hora</small><b>${hms(rm / 12)}</b></div>`;
    const rows = (s0, len, off) => Array.from({ length: 12 }, (_, i) => { const L = CHALDEAN[(st + off + i) % 7]; return `<tr><td>${i + 1}</td><td>${clock(s0 + i * len).slice(0, 5)} – ${clock(s0 + (i + 1) * len).slice(0, 5)}</td><td style="color:${PL[L].col}">${L}</td></tr>`; }).join('');
    $('#ht-d', box).innerHTML = rows(sr, dm / 12, 0); $('#ht-n', box).innerHTML = rows(ss, rm / 12, 12);
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();
  b.appendChild(el(`<p class="callout tip small">Shortcut: list the Chaldean order starting from the day lord. For Monday: Moon, Saturn, Jupiter, Mars, <b>Sun</b> — so the 5th hora of Monday belongs to the Sun (Dec 2023 Q5j). The day lord rules horas 1, 8, 15 and 22: twice by day and twice by night.</p>`));
}

function bhava(b) {
  let chart = EXAM_CHARTS[0];
  const box = el(`<div class="lab"><div class="controls" id="bh-top"></div>
    <div class="controls"><div><p class="lab-title" style="font-size:1rem">Ascendant (1st cusp)</p>${lonIn('bh-a', 1, 15, 22)}</div><div><p class="lab-title" style="font-size:1rem">Midheaven (10th cusp)</p>${lonIn('bh-m', 10, 0, 0)}</div>
    <label class="field">Birth latitude °N<input type="number" id="bh-lat" value="13.93" step="0.01" style="width:90px"></label><button class="btn ghost" id="bh-est" type="button">Estimate MC from lagna + latitude</button></div>
    <div class="split"><svg viewBox="0 0 400 400" class="stage" id="bh-svg" role="img" aria-label="Shripati bhava wheel"></svg><div><ol class="steps" id="bh-steps"></ol></div></div>
    <div class="tbl-wrap"><table><thead><tr><th>Bhava</th><th>Arambha (start sandhi)</th><th>Madhya (cusp)</th><th>Virama (end sandhi)</th><th>Planets</th></tr></thead><tbody id="bh-t"></tbody></table></div></div>`);
  b.appendChild(box);
  $('#bh-top', box).appendChild(chartPicker((c) => { chart = c; setLon('#bh-a', c.lagna); estimate(); }, chart.id));
  const setLon = (id, l) => { $('select', $(id, box)).value = signOf(l); const d = degIn(l); let D = Math.floor(d), M = Math.round((d - D) * 60); if (M === 60) { D++; M = 0; } const ins = $$('input', $(id, box)); ins[0].value = D; ins[1].value = M; };
  const estimate = () => {
    const ay = 24.13; const asc = norm(readLon($('#bh-a', box)) + ay); const phi = +$('#bh-lat', box).value * Math.PI / 180; const eps = 23.44 * Math.PI / 180; const r = Math.PI / 180;
    let best = 0, err = 1e9; for (let R = 0; R < 360; R += 0.05) { const ra = R * r; const a = norm(Math.atan2(Math.cos(ra), -(Math.sin(ra) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / r); const e = Math.abs(norm(a - asc + 180) - 180); if (e < err) { err = e; best = R; } }
    const mc = norm(Math.atan2(Math.sin(best * r), Math.cos(best * r) * Math.cos(eps)) / r - ay); setLon('#bh-m', mc); upd();
  };
  $('#bh-est', box).onclick = estimate;
  function upd() {
    const A = readLon($('#bh-a', box)), M = readLon($('#bh-m', box)); const I = norm(M + 180), D = norm(A + 180);
    const quads = [[A, I], [I, D], [D, M], [M, A]]; const mad = []; const six = [];
    quads.forEach(([s, e]) => { const arc = norm(e - s); six.push(arc / 6); mad.push(s, norm(s + arc / 3), norm(s + 2 * arc / 3)); });
    const sand = mad.map((m, i) => { const nx = mad[(i + 1) % 12]; return norm(m + norm(nx - m) / 2); });
    const start = (i) => sand[(i + 11) % 12];
    const inB = (l, i) => { const s = start(i), e = sand[i]; return norm(l - s) < norm(e - s); };
    const occ = (i) => PORDER.filter((p) => inB(chart.pl[p], i)).map((p) => `<span style="color:${PL[p].col}">${PL[p].a}</span>`).join(' ');
    $('#bh-t', box).innerHTML = mad.map((m, i) => `<tr><td>${i + 1}</td><td>${fmtLon(start(i))}</td><td><b>${fmtLon(m)}</b></td><td>${fmtLon(sand[i])}</td><td>${occ(i)}</td></tr>`).join('');
    $('#bh-steps', box).innerHTML = `<li>Four angles: 1st = Asc ${fmtLon(A)}, 10th = MC ${fmtLon(M)}, 4th = MC + 180° = ${fmtLon(I)}, 7th = Asc + 180° = ${fmtLon(D)}.</li>
      <li>Arc 1st→4th = ${dms(norm(I - A))}; ÷ 6 = <b>${dms(six[0], true)}</b>. Bhava madhyas 2 and 3 are at +2/6 and +4/6; sandhis at the odd sixths.</li>
      <li>Arc 4th→7th = ${dms(norm(D - I))}; ÷ 6 = <b>${dms(six[1], true)}</b> (houses 5, 6).</li>
      <li>Arc 7th→10th = ${dms(norm(M - D))} (÷ 6 = ${dms(six[2], true)}) and 10th→1st = ${dms(norm(A - M))} (÷ 6 = ${dms(six[3], true)}) mirror the first two.</li>
      <li>A planet belongs to the bhava whose sandhis enclose it — it may differ from its rashi house. Planets here are from: <i>${chart.title}</i>.</li>`;
    // wheel
    const C = 200; const P = (l, r) => { const a = (180 + (l - A)) * Math.PI / 180; return [C + r * Math.cos(a), C - r * Math.sin(a)]; };
    let s = `<circle cx="${C}" cy="${C}" r="180" fill="rgba(18,25,56,.5)" stroke="rgba(233,180,76,.4)"/><circle cx="${C}" cy="${C}" r="70" fill="none" stroke="rgba(236,229,210,.15)"/>`;
    sand.forEach((x) => { const [x1, y1] = P(x, 70), [x2, y2] = P(x, 180); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(236,229,210,.35)" stroke-dasharray="3 3"/>`; });
    mad.forEach((x, i) => { const [x2, y2] = P(x, 180); const ang = [0, 3, 6, 9].includes(i); s += `<line x1="${C}" y1="${C}" x2="${x2}" y2="${y2}" stroke="${ang ? '#e9b44c' : 'rgba(233,180,76,.35)'}" stroke-width="${ang ? 2 : 1}"/>`; const [tx, ty] = P(x, 160); s += `<text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="12" fill="#e9b44c" font-family="Hanken Grotesk">${i + 1}</text>`; });
    PORDER.forEach((p, k) => { const [x, y] = P(chart.pl[p], 112 + (k % 3) * 16); s += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${PL[p].col}" font-family="Hanken Grotesk">${PL[p].a}</text>`; });
    s += `<text x="${C}" y="${C + 4}" text-anchor="middle" font-size="12" fill="#a9a9c4" font-family="Hanken Grotesk">Asc on the left</text>`;
    $('#bh-svg', box).innerHTML = s;
  }
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); estimate();
  b.appendChild(el(`<p class="small muted">The exam gives only the lagna, so the MC must come from the table of houses (or this estimate, which uses the latitude and a 2026 ayanamsha of about 24°08'). The Rashi chart puts whole signs in houses; the Bhava (Chalit) chart uses these unequal Shripati cusps.</p>`));
}

function reasoning(b) {
  const box = el(`<div class="lab"><p class="lab-title">Where is the Sun at the moment of birth?</p><p class="lab-hint">At sunrise the Sun is on the ascendant. Every ~2 hours it moves back one house: 10th at noon, 7th at sunset, 4th at midnight.</p>
    <div class="range-row"><span>Birth time</span><input type="range" id="rs-t" min="0" max="1439" value="360" step="5" aria-label="Birth time"><output id="rs-o"></output></div><div class="controls"><label class="field">Sunrise<input type="time" id="rs-sr" value="07:00"></label></div>
    <div class="split even"><div id="rs-chart"></div><div class="detail" id="rs-d"></div></div></div>`);
  b.appendChild(box);
  const upd = () => {
    const t = +$('#rs-t', box).value, sr = parseClock($('#rs-sr', box).value); const h = ((t - sr) / 60 + 24) % 24; const house = 12 - Math.floor(h / 2);
    $('#rs-o', box).textContent = clock(t).slice(0, 5);
    $('#rs-chart', box).innerHTML = chartSVG(0, { [(house - 1) % 12]: [{ t: '☉ Su', col: '#f2b84b' }] }, { highlightHouse: [house] });
    $('#rs-d', box).innerHTML = `<h3>House ${house}</h3><p>Born ${h.toFixed(1)} hours after sunrise, so the Sun has moved about ${Math.floor(h / 2)} house${Math.floor(h / 2) === 1 ? '' : 's'} back from the ascendant.</p><p class="small muted">${house === 1 ? 'Just before sunrise the Sun is below the eastern horizon, inside the 1st house (June 2026 Q1a: birth 6 am, sunrise 7 am → Sun in the 1st house).' : house >= 7 ? 'Daytime birth: the Sun is above the horizon, in houses 7 to 12.' : 'Night birth: the Sun is below the horizon, in houses 1 to 6.'}</p>`;
  };
  $$('input', box).forEach((x) => x.addEventListener('input', upd)); upd();
  b.appendChild(el(`<div class="facts">
    <div><span class="k">Full Moon, Sun in Taurus</span><h4>Moon in Scorpio</h4><p>Purnima = 180° apart, so the 7th sign from the Sun.</p></div>
    <div><span class="k">Ketu in Gemini</span><h4>Rahu in Sagittarius</h4><p>The nodes are always exactly 180° apart.</p></div>
    <div><span class="k">Shukla paksha birth</span><h4>Moon in 1st–7th from Sun</h4><p>So the Sun is in the 7th to 12th (or same) house from the Moon.</p></div>
    <div><span class="k">Moon gandanta in Cancer, in the 12th</span><h4>Leo ascendant</h4><p>Gandanta = end of a water sign (Ashlesha 4th pada). If Cancer is the 12th house, lagna is Leo.</p></div>
    <div><span class="k">Lagna lord debilitated in the 12th</span><h4>Libra ascendant</h4><p>Venus debilitates in Virgo, the 12th from Libra. No other lagna works (Dec 2023 Q5e).</p></div>
    <div><span class="k">Sun in Virgo 10°</span><h4>Dakshinayana</h4><p>Sun between Karka and Dhanu.</p></div></div>`));
}

App.register('math', (root) => buildPage(root, { key: 'math', deva: 'गणित', title: 'Mathematical Astrology', lead: 'Paper II, Part 1. Calculators that show their working, step by step, so you can copy the method into the answer sheet. Charts from past papers are preloaded.', sections: SECTIONS }));
})();
