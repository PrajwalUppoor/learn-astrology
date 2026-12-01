/* Home — live sky wheel computed in the browser */
function zodiacWheel(opts = {}) {
  const R = 200, cx = 210, cy = 210;
  let s = `<svg viewBox="0 0 420 420" class="stage" role="img" aria-label="Sidereal zodiac wheel">`;
  s += `<defs><radialGradient id="wcore" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2a356f"/><stop offset="1" stop-color="#121938"/></radialGradient></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#wcore)" stroke="rgba(233,180,76,.55)"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R - 38}" fill="none" stroke="rgba(233,180,76,.35)"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R - 62}" fill="none" stroke="rgba(236,229,210,.12)"/>`;
  // signs: Aries at left (east) going anticlockwise as in a sky chart
  const pt = (lon, r) => { const a = Math.PI - lon * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  for (let i = 0; i < 12; i++) {
    const [x1, y1] = pt(i * 30, R), [x2, y2] = pt(i * 30, R - 38);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(233,180,76,.45)"/>`;
    const [tx, ty] = pt(i * 30 + 15, R - 19);
    s += `<text x="${tx}" y="${ty + 6}" text-anchor="middle" font-size="17" fill="#e9b44c" font-family="Tiro Devanagari Sanskrit,serif">${SIGNS[i].d}</text>`;
  }
  for (let i = 0; i < 27; i++) {
    const [x1, y1] = pt(i * NAKSPAN, R - 38), [x2, y2] = pt(i * NAKSPAN, R - 62);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(236,229,210,.25)"/>`;
    const [tx, ty] = pt(i * NAKSPAN + NAKSPAN / 2, R - 50);
    s += `<text x="${tx}" y="${ty + 3}" text-anchor="middle" font-size="7.5" fill="#a9a9c4" class="svg-label">${NAK[i].n.split(' ').map((w) => w.slice(0, 4)).join(' ')}</text>`;
  }
  s += `<g id="w-arc"></g><g id="w-bodies"></g>`;
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="#a9a9c4" class="svg-label" id="w-c1"></text>`;
  s += `<text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="22" fill="#ece5d2" font-family="Tiro Devanagari Sanskrit,serif" id="w-c2"></text>`;
  s += `</svg>`;
  return { svg: s, pt };
}

App.register('', (root) => {
  root.innerHTML = '';
  const { svg, pt } = zodiacWheel();
  const hero = el(`<section class="hero">
    <div class="hero-text">
      <h1>Learn Jyotish by watching it move.</h1>
      <p class="lead">Study material for the ICAS Jyotish Praveena exams, built from your class notes and every question paper from June 2023 to June 2026. Each topic has something you can drag, scrub or calculate.</p>
    </div>
      <div class="sky-panel">
        <p class="today-date" id="h-date"></p>
        <div class="readout" id="h-read"></div>
        <div class="range-row"><span>Move through time</span><input type="range" id="h-days" min="-30" max="30" step="0.25" value="0" aria-label="Days from now"><output id="h-out">now</output></div>
        <p class="small muted">Sun, Moon and Rahu are computed in your browser from mean orbital formulas with Lahiri ayanamsha, accurate to about one degree. Drag the slider and watch the Moon pull away from the Sun: every 12° it gains is one tithi.</p>
      </div>
    <div id="h-wheel">${svg}</div>
  </section>`);
  root.appendChild(hero);

  const subjects = [
    ['general', 'ॐ', 'General Astrology', 'Vedangas, karma theory, the three bodies, history and authors, qualities of an astrologer.', 'Paper I, part 1'],
    ['astronomy', '♄', 'Astronomy relevant to Astrology', 'Retrograde motion, eclipses, phases of the Moon, seasons, precession and ayanamsha, upagrahas.', 'Paper I, part 2'],
    ['math', '∡', 'Mathematical Astrology', 'LMT, ghatis, panchanga, Vimshottari dasha, divisional charts, horas, Shripati bhavas.', 'Paper II, part 1'],
    ['predictive', '☽', 'Predictive Astrology', 'Signs, houses, planets, dignities, lagna-wise yogakaraka, badhaka and maraka, and the yogas.', 'Paper II, part 2'],
  ];
  const prog = Progress.get();
  const list = el(`<div class="subjects"></div>`);
  for (const [k, g, t, d, p] of subjects) {
    const total = (App.sectionCounts || {})[k] || 1; const done = Object.keys(prog).filter((x) => x.startsWith(k + '-')).length;
    list.appendChild(el(`<a class="subj" href="#/${k}"><span class="big" aria-hidden="true">${g}</span><div><h3>${t}</h3><p>${d}</p><div class="bar"><i style="width:${Math.round(done / total * 100)}%"></i></div><div class="prog-label">${p} — ${done} of ${total} topics studied</div></div></a>`));
  }
  root.appendChild(list);

  const freq = el(`<section class="topic" style="border-top:0"><div class="topic-head"><div><h2>What the examiners keep asking</h2><p class="sub">Topics counted across all 14 papers (June 2023 to June 2026). Start at the top.</p></div></div><div class="freq"></div></section>`);
  const counts = {};
  (window.PAPERS || []).forEach((pp) => pp.q.forEach((q) => (q.topic || []).forEach((t) => counts[t] = (counts[t] || 0) + 1)));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 14); const max = top.length ? top[0][1] : 1;
  top.forEach(([t, n]) => {
    const link = (window.TOPIC_LINKS || {})[t] || '#/papers';
    $('.freq', freq).appendChild(el(`<div class="freq-row"><a href="${link}">${t}</a><div class="track"><i style="width:${n / max * 100}%"></i></div><span>${n}</span></div>`));
  });
  root.appendChild(freq);

  // ---- sky animation
  const bodies = $('#w-bodies', hero), arc = $('#w-arc', hero), days = $('#h-days', hero);
  let shown = null; let anim = REDUCED ? 1 : 0;
  function draw() {
    const off = +days.value; const date = new Date(Date.now() + off * 86400000);
    const sky = skyAt(date); const k = anim < 1 ? 1 - Math.pow(1 - anim, 3) : 1;
    const sun = sky.sun * k, moon = sun + norm(sky.moon - sky.sun) * k, rahu = sky.rahu * k;
    const [sx, sy] = pt(sun, 118), [mx, my] = pt(moon, 118), [rx, ry] = pt(rahu, 150), [kx, ky] = pt(rahu + 180, 150);
    // arc from Sun to Moon (elongation)
    const el2 = norm(moon - sun); const steps = Math.max(2, Math.round(el2 / 4)); let d = '';
    for (let i = 0; i <= steps; i++) { const [x, y] = pt(sun + el2 * i / steps, 96); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    arc.innerHTML = `<path d="${d}" fill="none" stroke="rgba(233,180,76,.55)" stroke-width="3" stroke-linecap="round"/>`;
    const lit = (1 - Math.cos(el2 * Math.PI / 180)) / 2;
    bodies.innerHTML = `
      <line x1="210" y1="210" x2="${sx}" y2="${sy}" stroke="rgba(242,184,75,.35)"/>
      <line x1="210" y1="210" x2="${mx}" y2="${my}" stroke="rgba(223,230,245,.3)"/>
      <circle cx="${sx}" cy="${sy}" r="13" fill="#f2b84b"/><circle cx="${sx}" cy="${sy}" r="19" fill="none" stroke="rgba(242,184,75,.35)"/>
      <circle cx="${mx}" cy="${my}" r="11" fill="#2a2f4f" stroke="#dfe6f5"/><circle cx="${mx}" cy="${my}" r="${(11 * lit).toFixed(1)}" fill="#dfe6f5" opacity=".95"/>
      <text x="${rx}" y="${ry + 5}" text-anchor="middle" font-size="15" fill="#b79cf0">☊</text>
      <text x="${kx}" y="${ky + 5}" text-anchor="middle" font-size="15" fill="#c9a37a">☋</text>`;
    const t = tithiOf(sky.sun, sky.moon), n = nakOf(sky.moon), y = yogaOf(sky.sun, sky.moon), kr = karanaOf(sky.sun, sky.moon);
    $('#w-c1', hero).textContent = `${t.paksha} paksha, elongation ${Math.round(t.d)}°`;
    $('#w-c2', hero).textContent = t.name;
    $('#h-date', hero).textContent = `${WEEKDAYS[date.getDay()]}, ${date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    $('#h-out', hero).textContent = off === 0 ? 'now' : `${off > 0 ? '+' : ''}${off} d`;
    const key = [t.t, n.i, n.pada, y.i, kr.k].join();
    if (key !== shown || anim < 1) {
      shown = key;
      $('#h-read', hero).innerHTML = `
        <div><small>Tithi (${t.t} of 30)</small><b>${t.paksha} ${t.name}</b></div>
        <div><small>Moon's nakshatra</small><b>${n.n}, pada ${n.pada}</b></div>
        <div><small>Yoga</small><b>${y.name}</b></div>
        <div><small>Karana</small><b>${kr.name}</b></div>
        <div><small>Sun (sidereal)</small><b>${fmtLon(sky.sun)}</b></div>
        <div><small>Moon (sidereal)</small><b>${fmtLon(sky.moon)}</b></div>`;
    }
  }
  days.addEventListener('input', draw);
  const L = addLoop((dt) => { if (anim < 1) { anim = Math.min(1, anim + dt / 1800); draw(); } }, hero);
  L.running = true; draw();
});
