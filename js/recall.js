/* Recall lab — drills that make you produce the answer, with instant feedback */
(() => {
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const SEVEN = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
const randLon = () => rnd(360 * 60) / 60;

/* score keeper shared by drills */
function scorer(box, key) {
  const st = JSON.parse(localStorage.getItem('praveena.drill.' + key) || '{"r":0,"t":0,"best":0}'); let streak = 0;
  const out = el(`<div class="score"><span>Right <b class="r"></b> of <b class="t"></b></span><span>Streak <b class="s">0</b></span><span>Best streak <b class="b"></b></span></div>`);
  const paint = () => { $('.r', out).textContent = st.r; $('.t', out).textContent = st.t; $('.s', out).textContent = streak; $('.b', out).textContent = st.best; };
  paint(); box.appendChild(out);
  return (ok) => { st.t++; if (ok) { st.r++; streak++; st.best = Math.max(st.best, streak); } else streak = 0; localStorage.setItem('praveena.drill.' + key, JSON.stringify(st)); paint(); };
}
function optionChips(container, options, answer, onDone, label = (x) => x) {
  container.innerHTML = '';
  options.forEach((o) => {
    const b = el(`<button type="button">${label(o)}</button>`);
    b.onclick = () => { $$('button', container).forEach((x) => { x.disabled = true; if (x.dataset.v === String(answer)) x.classList.add('right'); }); const ok = String(o) === String(answer); if (!ok) b.classList.add('wrong'); onDone(ok); };
    b.dataset.v = String(o); container.appendChild(b);
  });
}
const distinct = (answer, pool, n = 4) => { const s = new Set([answer]); const p = shuffle(pool); for (const x of p) { if (s.size >= n) break; s.add(x); } return shuffle([...s]); };

const SECTIONS = [
  { id: 'dignity', title: 'Place the planets: dignity drill', short: 'Dignity drill', sub: 'Drag each planet onto its sign, or tap a planet and then tap a sign. Switch between exaltation, debilitation, moolatrikona and own signs.', render: dignityDrill },
  { id: 'varga', title: 'Varga drill', short: 'Varga drill', sub: 'A random position appears. Work out its sign in the chosen divisional chart, then check the rule.', render: vargaDrill },
  { id: 'nak', title: 'Nakshatra and pada drill', short: 'Nakshatra drill', sub: 'Name the nakshatra, then the pada, for a random longitude.', render: nakDrill },
  { id: 'tithi', title: 'Tithi from the sky', short: 'Tithi drill', sub: 'Read the Moon\'s phase and the two longitudes, then name the tithi.', render: tithiDrill },
  { id: 'aspect', title: 'Aspect drill', short: 'Aspect drill', sub: 'Tap every house the planet aspects, then press Check.', render: aspectDrill },
  { id: 'lagna', title: 'Lagna lord drill', short: 'Lagna drill', sub: 'Random ascendant, random question: yogakaraka, badhakesh, maraka, lagna lord or 8th lord.', render: lagnaDrill },
  { id: 'lmt', title: 'LMT speed drill', short: 'LMT drill', sub: 'Type the local mean time. Within one minute counts as right.', render: lmtDrill },
  { id: 'hora', title: 'Hora drill', short: 'Hora drill', sub: 'Who rules this hora? Count in Chaldean order from the day lord.', render: horaDrill },
  { id: 'rapid', title: 'Rapid recall: every practice question', short: 'Rapid recall', sub: 'Questions from all four subjects in random order. Answer in your head, reveal, and mark yourself honestly — your weak topics are listed below.', render: rapid },
];
App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.recall = SECTIONS.length;

function dignityDrill(b) {
  const box = el(`<div class="lab"><div class="controls" id="dg-mode"></div><div class="drill"><div><div id="dg-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;aspect-ratio:1;max-width:420px"></div></div>
    <div><p class="prompt" id="dg-p"></p><div class="chips" id="dg-tok" style="gap:12px"></div><div class="feedback" id="dg-f"></div><div id="dg-s"></div><button class="btn ghost" id="dg-reset" type="button">Start again</button></div></div></div>`);
  b.appendChild(box);
  let mode = 'ex', sel = null; const score = scorer($('#dg-s', box), 'dignity');
  const target = (p) => mode === 'ex' ? [PL[p].ex[0]] : mode === 'deb' ? [PL[p].deb[0]] : mode === 'mt' ? [PL[p].mt[0]] : PL[p].own;
  const detail = (p) => mode === 'ex' ? `${SIGNS[PL[p].ex[0]].n} ${PL[p].ex[1]}°` : mode === 'deb' ? `${SIGNS[PL[p].deb[0]].n} ${PL[p].deb[1]}°` : mode === 'mt' ? `${SIGNS[PL[p].mt[0]].n} ${PL[p].mt[1]}°–${PL[p].mt[2]}°` : PL[p].own.map((i) => SIGNS[i].n).join(' and ');
  const grid = $('#dg-grid', box);
  function build() {
    grid.innerHTML = ''; $('#dg-f', box).textContent = ''; sel = null;
    const order = [11, 0, 1, 2, 10, -1, -1, 3, 9, -1, -1, 4, 8, 7, 6, 5];
    order.forEach((s) => {
      if (s < 0) { grid.appendChild(el(`<div></div>`)); return; }
      const c = el(`<button type="button" class="dg-cell" data-sign="${s}" style="border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:4px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;cursor:pointer;min-height:0"><span class="small muted">${SIGNS[s].n}</span><span class="dg-in" style="display:flex;flex-wrap:wrap;gap:3px"></span></button>`);
      c.onclick = () => { if (sel) place(sel, s); };
      grid.appendChild(c);
    });
    const tok = $('#dg-tok', box); tok.innerHTML = '';
    SEVEN.forEach((p) => {
      const t = el(`<span class="token" tabindex="0" role="button" aria-label="${p}" style="background:${PL[p].col}" data-p="${p}">${PL[p].a}</span>`);
      t.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(t); } };
      t.addEventListener('pointerdown', (e) => startDrag(e, t));
      tok.appendChild(t);
    });
    $('#dg-p', box).textContent = { ex: 'Put each planet in its sign of exaltation.', deb: 'Put each planet in its sign of debilitation.', mt: 'Put each planet in its moolatrikona sign.', own: 'Put each planet in one of its own signs.' }[mode];
  }
  const select = (t) => { if (t.classList.contains('placed')) return; $$('.token', box).forEach((x) => x.classList.remove('sel')); t.classList.add('sel'); sel = t.dataset.p; };
  function place(p, s) {
    const t = $(`.token[data-p="${p}"]`, box); const ok = target(p).includes(s); score(ok);
    const f = $('#dg-f', box);
    if (ok) {
      t.classList.add('placed'); t.classList.remove('sel'); sel = null;
      $(`.dg-cell[data-sign="${s}"] .dg-in`, box).appendChild(el(`<span class="token" style="width:28px;height:28px;font-size:.75rem;background:${PL[p].col}">${PL[p].a}</span>`));
      f.className = 'feedback ok'; f.textContent = `Right: ${p} — ${detail(p)}.`;
      if ($$('#dg-tok .token:not(.placed)', box).length === 0) f.textContent += ' All seven placed!';
    } else { f.className = 'feedback no'; f.textContent = `Not ${SIGNS[s].n}. ${p}'s ${({ ex: 'exaltation', deb: 'debilitation', mt: 'moolatrikona', own: 'own sign' })[mode]} is ${detail(p)}. Try again.`; }
  }
  function startDrag(e, t) {
    if (t.classList.contains('placed')) return; e.preventDefault();
    const sx = e.clientX, sy = e.clientY; let ghost = null;
    const move = (ev) => {
      if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) { ghost = t.cloneNode(true); ghost.classList.add('dragging'); document.body.appendChild(ghost); }
      if (ghost) { ghost.style.left = ev.clientX - 22 + 'px'; ghost.style.top = ev.clientY - 22 + 'px'; }
    };
    const up = (ev) => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      if (ghost) { ghost.remove(); const cell = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.dg-cell'); if (cell) place(t.dataset.p, +cell.dataset.sign); }
      else select(t);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  }
  $('#dg-mode', box).appendChild(segmented([['ex', 'Exaltation'], ['deb', 'Debilitation'], ['mt', 'Moolatrikona'], ['own', 'Own signs']], 'ex', (m) => { mode = m; build(); }));
  $('#dg-reset', box).onclick = build; build();
}

function vargaDrill(b) {
  const box = el(`<div class="lab"><div class="controls" id="vd-mode"></div><div class="drill"><div><p class="prompt" id="vd-p"></p><div class="chips" id="vd-o" style="display:grid;grid-template-columns:repeat(4,1fr)"></div></div><div><div class="feedback" id="vd-f"></div><div id="vd-s"></div><button class="btn solid" id="vd-n" type="button">Next position</button></div></div></div>`);
  b.appendChild(box);
  let v = 'D9'; const score = scorer($('#vd-s', box), 'varga');
  const next = () => {
    const p = pick(['Lagna', ...SEVEN]); const l = randLon(); const ans = VARGAS[v].f(l);
    $('#vd-p', box).innerHTML = `${p === 'Lagna' ? 'Lagna' : `<span style="color:${PL[p].col}">${PL[p].sym}</span> ${p}`} at <b>${fmtLon(l)}</b>. Which sign in the <b>${v} ${VARGAS[v].name}</b>?`;
    $('#vd-f', box).textContent = '';
    optionChips($('#vd-o', box), SIGNS.map((_, i) => i), ans, (ok) => { score(ok); const f = $('#vd-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'It is'} <b>${SIGNS[ans].n}</b>. ${VARGAS[v].how(l)}.`; }, (i) => SIGNS[i].n);
  };
  $('#vd-mode', box).appendChild(segmented(['D9', 'D30', 'D10', 'D7', 'D3', 'D2', 'D12'].map((k) => [k, `${k} ${VARGAS[k].name}`]), v, (k) => { v = k; next(); }));
  $('#vd-n', box).onclick = next; next();
}

function nakDrill(b) {
  const box = el(`<div class="lab"><div class="drill"><div><p class="prompt" id="nd-p"></p><p class="small muted">1. Nakshatra</p><div class="chips" id="nd-o"></div><p class="small muted">2. Pada</p><div class="chips" id="nd-pa"></div></div><div><div class="feedback" id="nd-f"></div><div id="nd-s"></div><button class="btn solid" id="nd-n" type="button">Next longitude</button></div></div></div>`);
  b.appendChild(box);
  const score = scorer($('#nd-s', box), 'nak');
  const next = () => {
    const l = randLon(); const n = nakOf(l); $('#nd-f', box).textContent = ''; $('#nd-pa', box).innerHTML = '';
    $('#nd-p', box).innerHTML = `Moon at <b>${fmtLon(l)}</b> <span class="muted small">(${dms(l)} absolute)</span>`;
    const near = [NAK[(n.i + 26) % 27].n, NAK[(n.i + 1) % 27].n, NAK[(n.i + 2) % 27].n];
    optionChips($('#nd-o', box), distinct(n.n, near), n.n, (ok) => {
      const f = $('#nd-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'It is'} <b>${n.n}</b> (${dms(n.start)}–${dms(n.start + NAKSPAN)}), lord ${n.lord}. Now the pada.`;
      optionChips($('#nd-pa', box), [1, 2, 3, 4], n.pada, (ok2) => { score(ok && ok2); f.className = 'feedback ' + (ok && ok2 ? 'ok' : 'no'); f.innerHTML += ` Pada <b>${n.pada}</b>: ${dms(norm(l) - n.start)} into the nakshatra, each pada 3°20'.`; }, (x) => `Pada ${x}`);
    });
  };
  $('#nd-n', box).onclick = next; next();
}

function tithiDrill(b) {
  const box = el(`<div class="lab"><div class="drill"><div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 200 200" style="width:150px" id="td-m" role="img" aria-label="Moon phase"></svg><div><p class="prompt" id="td-p"></p></div></div><div><div class="chips" id="td-o"></div><div class="feedback" id="td-f"></div><div id="td-s"></div><button class="btn solid" id="td-n" type="button">Next sky</button></div></div></div>`);
  b.appendChild(box);
  const score = scorer($('#td-s', box), 'tithi');
  const name = (t) => `${t <= 15 ? 'Shukla' : 'Krishna'} ${t === 15 ? 'Purnima' : t === 30 ? 'Amavasya' : TITHI[(t - 1) % 15]}`;
  const next = () => {
    const sun = randLon(), moon = norm(sun + rnd(360) + Math.random()); const t = tithiOf(sun, moon); $('#td-f', box).textContent = '';
    $('#td-m', box).innerHTML = `<circle cx="100" cy="100" r="80" fill="#262b48"/><path d="${moonPhasePath(100, 100, 80, t.d)}" fill="#e8e4d6"/>`;
    $('#td-p', box).innerHTML = `Sun <b>${fmtLon(sun)}</b><br>Moon <b>${fmtLon(moon)}</b>`;
    const opts = distinct(t.t, [((t.t + 28) % 30) + 1, (t.t % 30) + 1, ((t.t + 14) % 30) + 1, ((t.t + 1) % 30) + 1]);
    optionChips($('#td-o', box), opts, t.t, (ok) => { score(ok); const f = $('#td-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'It is'} <b>${name(t.t)}</b>. Moon − Sun = ${dms(t.d)}; ÷ 12° = ${(t.d / 12).toFixed(2)} → tithi ${t.t}.`; }, name);
  };
  $('#td-n', box).onclick = next; next();
}
function moonPhasePath(cx, cy, r, e) {
  e = norm(e); const k = Math.cos(e * Math.PI / 180); const rx = Math.abs(k) * r;
  if (e <= 180) return `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${rx} ${r} 0 0 ${e < 90 ? 0 : 1} ${cx} ${cy - r}Z`;
  return `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} A${rx} ${r} 0 0 ${e > 270 ? 1 : 0} ${cx} ${cy - r}Z`;
}

function aspectDrill(b) {
  const box = el(`<div class="lab"><div class="drill"><div id="ad-ch"></div><div><p class="prompt" id="ad-p"></p><div class="controls"><button class="btn solid" id="ad-c" type="button">Check</button><button class="btn ghost" id="ad-n" type="button">Next planet</button></div><div class="feedback" id="ad-f"></div><div id="ad-s"></div></div></div></div>`);
  b.appendChild(box);
  const score = scorer($('#ad-s', box), 'aspect'); let p, h, chosen, done;
  const draw = () => {
    $('#ad-ch', box).innerHTML = chartSVG(0, { [h - 1]: [{ t: PL[p].a, col: PL[p].col }] }, { clickable: true, highlightHouse: [...chosen] });
    $$('#ad-ch .hot', box).forEach((g) => g.onclick = () => { if (done) return; const x = +g.dataset.house; if (x === h) return; chosen.has(x) ? chosen.delete(x) : chosen.add(x); draw(); });
  };
  const next = () => { p = pick(['Sun', 'Moon', 'Mars', 'Jupiter', 'Saturn', 'Venus', 'Rahu']); h = rnd(12) + 1; chosen = new Set(); done = false; $('#ad-f', box).textContent = ''; $('#ad-p', box).innerHTML = `<span style="color:${PL[p].col}">${PL[p].sym}</span> ${p} sits in the <b>${ord(h)} house</b>. Tap every house it aspects.`; draw(); };
  $('#ad-c', box).onclick = () => {
    if (done) return; done = true; const ans = ASPECTS[p].map((n) => ((h + n - 2) % 12) + 1); const ok = ans.length === chosen.size && ans.every((x) => chosen.has(x)); score(ok);
    const f = $('#ad-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'Answer'}: houses <b>${ans.join(', ')}</b> — ${ASPECTS[p].map(ord).join(', ')} aspect${ASPECTS[p].length > 1 ? 's' : ''} of ${p}.`;
    $('#ad-ch', box).innerHTML = chartSVG(0, { [h - 1]: [{ t: PL[p].a, col: PL[p].col }] }, { highlightHouse: ans });
  };
  $('#ad-n', box).onclick = next; next();
}

function lagnaDrill(b) {
  const box = el(`<div class="lab"><div class="drill"><div><p class="prompt" id="ld-p"></p><div class="chips" id="ld-o"></div></div><div><div class="feedback" id="ld-f"></div><div id="ld-s"></div><button class="btn solid" id="ld-n" type="button">Next question</button></div></div></div>`);
  b.appendChild(box);
  const score = scorer($('#ld-s', box), 'lagna');
  const next = () => {
    let ls, q, ans, why;
    for (;;) {
      ls = rnd(12); const f = lagnaFacts(ls); q = pick(['yk', 'bd', 'mr', 'll', 'l8']);
      if (q === 'yk' && !f.yk) continue;
      ans = { yk: f.yk, bd: f.badhakaLord, mr: f.marakas[rnd(2)], ll: f.lord, l8: f.eighth }[q];
      why = { yk: `owns a kendra and a trikona (${housesOwned(ls, f.yk).join(' and ')})`, bd: `lord of the ${ord(f.badhakaHouse)} house, ${SIGNS[f.badhakaSign].n} — ${['movable', 'fixed', 'dual'][ls % 3]} lagna`, mr: `marakas are the 2nd lord (${f.marakas[0]}) and 7th lord (${f.marakas[1]}); either is accepted`, ll: `${SIGNS[ls].n} is ruled by ${f.lord}`, l8: `the 8th sign is ${SIGNS[(ls + 7) % 12].n}` }[q];
      break;
    }
    const accept = q === 'mr' ? lagnaFacts(ls).marakas : [ans];
    $('#ld-p', box).innerHTML = `${SIGNS[ls].n} lagna: who is the <b>${{ yk: 'yogakaraka', bd: 'badhakesh', mr: 'maraka (either one)', ll: 'lagna lord', l8: '8th lord' }[q]}</b>?`;
    $('#ld-f', box).textContent = '';
    const c = $('#ld-o', box); c.innerHTML = '';
    SEVEN.forEach((p) => { const bt = el(`<button type="button">${PL[p].sym} ${p}</button>`); bt.onclick = () => { $$('button', c).forEach((x) => { x.disabled = true; }); const ok = accept.includes(p); score(ok); bt.classList.add(ok ? 'right' : 'wrong'); $$('button', c).forEach((x) => { if (accept.some((a) => x.textContent.endsWith(a))) x.classList.add('right'); }); const f = $('#ld-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'Answer'}: <b>${accept.join(' / ')}</b> — ${why}.`; }; c.appendChild(bt); });
  };
  $('#ld-n', box).onclick = next; next();
}

const LCITIES = [['New Delhi', 77, 13], ['Mumbai', 72, 51], ['Bangalore', 77, 36], ['Chennai', 80, 17], ['Kolkata', 88, 22], ['Hyderabad', 78, 28], ['Nagpur', 79, 5], ['Amritsar', 74, 52], ['Guwahati', 91, 45], ['Shimoga', 75, 34], ['Ujjain', 75, 46], ['Imphal', 93, 57]];
function lmtDrill(b) {
  const box = el(`<div class="lab"><div class="drill"><div><p class="prompt" id="lm-p"></p><div class="controls"><label class="field">Your LMT<input type="time" id="lm-in" step="1"></label><button class="btn solid" id="lm-c" type="button">Check</button></div></div><div><div class="feedback" id="lm-f"></div><div id="lm-s"></div><button class="btn ghost" id="lm-n" type="button">Next city</button></div></div></div>`);
  b.appendChild(box);
  const score = scorer($('#lm-s', box), 'lmt'); let cur, done;
  const next = () => { const c = pick(LCITIES); const ist = 300 + rnd(14 * 60); cur = { c, ist, lon: c[1] + c[2] / 60 }; done = false; $('#lm-f', box).textContent = ''; $('#lm-in', box).value = ''; $('#lm-p', box).innerHTML = `IST <b>${clock(ist).slice(0, 5)}</b> at <b>${c[0]}</b> (${c[1]}°${String(c[2]).padStart(2, '0')}'E). What is the LMT?`; $('#lm-in', box).focus({ preventScroll: true }); };
  const check = () => {
    if (done) return; const v = $('#lm-in', box).value; if (!v) { $('#lm-f', box).textContent = 'Type a time first.'; return; } done = true;
    const ans = cur.ist + (cur.lon - 82.5) * 4; const ok = Math.abs(parseClock(v) - ans) <= 1; score(ok); const d = cur.lon - 82.5;
    const f = $('#lm-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'Answer'}: <b>${clock(ans)}</b>. ${dms(Math.abs(d))} ${d > 0 ? 'east' : 'west'} of 82°30' × 4 min = ${hms(Math.abs(d * 4))} → ${d > 0 ? 'add' : 'subtract'}.`;
  };
  $('#lm-c', box).onclick = check; $('#lm-in', box).onkeydown = (e) => { if (e.key === 'Enter') check(); }; $('#lm-n', box).onclick = next; next();
}

function horaDrill(b) {
  const box = el(`<div class="lab"><div class="drill"><div><p class="prompt" id="hd-p"></p><div class="chips" id="hd-o"></div></div><div><div class="feedback" id="hd-f"></div><div id="hd-s"></div><button class="btn solid" id="hd-n" type="button">Next hora</button></div></div></div>`);
  b.appendChild(box);
  const score = scorer($('#hd-s', box), 'hora');
  const next = () => {
    const w = rnd(7), n = rnd(24) + 1; const st = CHALDEAN.indexOf(WEEK_LORD[w]); const ans = CHALDEAN[(st + n - 1) % 7];
    $('#hd-p', box).innerHTML = `${WEEKDAYS[w]}: who rules the <b>${ord(n)} hora</b> ${n <= 12 ? '(day)' : `(night, ${ord(n - 12)} after sunset)`}?`; $('#hd-f', box).textContent = '';
    optionChips($('#hd-o', box), SEVEN, ans, (ok) => { score(ok); const seq = Array.from({ length: n }, (_, i) => PL[CHALDEAN[(st + i) % 7]].a).join(' → '); const f = $('#hd-f', box); f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = `${ok ? 'Right' : 'Answer'}: <b>${ans}</b>. ${seq}`; }, (p) => `${PL[p].sym} ${p}`);
  };
  $('#hd-n', box).onclick = next; next();
}

function rapid(b) {
  const all = Object.entries(window.PRACTICE || {}).flatMap(([k, list]) => list.map(([q, a]) => ({ k, q, a })));
  const KEY = 'praveena.rapid'; const st = JSON.parse(localStorage.getItem(KEY) || '{}');
  const box = el(`<div class="lab"><div class="controls" id="rp-f"></div><div class="drill"><div><p class="small muted" id="rp-topic"></p><p class="prompt" id="rp-q"></p><div class="ans" id="rp-a" hidden style="padding:10px 14px;border-left:3px solid var(--tulsi);background:rgba(127,207,159,.08);border-radius:0 10px 10px 0"></div>
    <div class="controls" id="rp-btns"><button class="btn solid" id="rp-show" type="button">Reveal answer</button></div></div>
    <div><p class="lab-title" style="font-size:1rem">Your weakest topics</p><ol class="weak small" id="rp-weak"></ol><p class="small muted" id="rp-tot"></p><button class="btn ghost" id="rp-clear" type="button">Reset my record</button></div></div></div>`);
  b.appendChild(box);
  let subj = '', cur;
  const label = (k) => { const [page, id] = k.split('-'); const sec = { general: 'General', astronomy: 'Astronomy', math: 'Mathematical', predictive: 'Predictive' }[page]; return `${sec}: ${id}`; };
  const weak = () => {
    const rows = Object.entries(st).map(([k, v]) => [k, v.m / Math.max(1, v.k + v.m), v]).filter((r) => r[2].m > 0).sort((a, b2) => b2[1] - a[1]).slice(0, 6);
    $('#rp-weak', box).innerHTML = rows.length ? rows.map(([k, r, v]) => `<li><a href="#/${k.replace('-', '/')}">${label(k)}</a> — missed ${v.m} of ${v.k + v.m}</li>`).join('') : '<li class="muted">Nothing missed yet. Keep going.</li>';
    const tot = Object.values(st).reduce((a, v) => a + v.k + v.m, 0); $('#rp-tot', box).textContent = `${tot} answered so far, from a bank of ${all.length} questions.`;
  };
  const next = () => {
    const pool = all.filter((x) => !subj || x.k.startsWith(subj)); const w = pool.map((x) => 1 + 3 * ((st[x.k] || {}).m || 0) / Math.max(1, ((st[x.k] || {}).k || 0) + ((st[x.k] || {}).m || 0)));
    let r = Math.random() * w.reduce((a, c) => a + c, 0); cur = pool.find((x, i) => (r -= w[i]) <= 0) || pool[0];
    $('#rp-topic', box).textContent = label(cur.k); $('#rp-q', box).innerHTML = cur.q; $('#rp-a', box).hidden = true; $('#rp-a', box).innerHTML = cur.a;
    $('#rp-btns', box).innerHTML = '<button class="btn solid" type="button">Reveal answer</button>';
    $('#rp-btns button', box).onclick = () => {
      $('#rp-a', box).hidden = false;
      $('#rp-btns', box).innerHTML = '<button class="btn" type="button" data-v="k">I knew it</button><button class="btn ghost" type="button" data-v="m">I missed it</button>';
      $$('#rp-btns button', box).forEach((bt) => bt.onclick = () => { const s = st[cur.k] || { k: 0, m: 0 }; s[bt.dataset.v]++; st[cur.k] = s; localStorage.setItem(KEY, JSON.stringify(st)); weak(); next(); });
    };
  };
  $('#rp-f', box).appendChild(segmented([['', 'All subjects'], ['general', 'General'], ['astronomy', 'Astronomy'], ['math', 'Mathematical'], ['predictive', 'Predictive']], '', (v) => { subj = v; next(); }));
  $('#rp-clear', box).onclick = () => { for (const k of Object.keys(st)) delete st[k]; localStorage.removeItem(KEY); weak(); };
  weak(); next();
}

App.register('recall', (root) => buildPage(root, { key: 'recall', deva: 'स्मरण', title: 'Recall lab', lead: 'Reading is not remembering. These drills make you produce the answer — place, pick, type — and tell you at once why it is right or wrong. Scores are saved on this device.', sections: SECTIONS }));
})();
