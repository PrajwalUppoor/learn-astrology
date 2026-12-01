/* ---------------- My notes: a personal notebook plus support tools ---------------- */
(() => {
  const KEY = 'praveena.notes';
  const TAGS = [['general', 'General'], ['astronomy', 'Astronomy'], ['math', 'Mathematical'], ['predictive', 'Predictive'], ['exam', 'Exam tips']];
  const PLS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
  const SYMS = ['°', '′', '″', '→', '×', '÷', '±', '≈', '½', ...PLS.map((p) => PL[p].sym), ...SIGNS.map((s) => s.sym)].map((x) => x + '︎');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch (e) { /* storage full or blocked */ } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const when = (t) => new Date(t).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  let notes = load(), cur = null, nbApi = null;
  const curNote = () => notes.find((n) => n.id === cur);

  /* any tool can drop text or a chart into the open note */
  function sendToNote(text, chart) {
    if (!nbApi) return;
    let n = curNote(); if (!n) n = nbApi.create();
    if (text) n.body = (n.body ? n.body.replace(/\s*$/, '') + '\n\n' : '') + text;
    if (chart) n.chart = chart;
    n.updated = Date.now(); save(); nbApi.open(n.id, true);
    const t = $('#notes-notebook'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const sendBtn = (label = 'Add to my note') => `<button class="btn ghost nb-send" type="button">${label}</button>`;

  /* light formatting: # heading, - point, **bold** */
  function rich(body) {
    let out = '', list = false;
    esc(body).split('\n').forEach((line) => {
      const l = line.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      if (/^\s*[-•]\s+/.test(l)) { if (!list) { out += '<ul>'; list = true; } out += `<li>${l.replace(/^\s*[-•]\s+/, '')}</li>`; return; }
      if (list) { out += '</ul>'; list = false; }
      if (/^#\s+/.test(l)) out += `<h4>${l.replace(/^#\s+/, '')}</h4>`;
      else if (l.trim()) out += `<p>${l}</p>`;
    });
    return out + (list ? '</ul>' : '');
  }
  const chartOf = (c) => { const by = {}; Object.entries(c.pl || {}).forEach(([p, s]) => { (by[s] = by[s] || []).push({ t: `${PL[p].sym} ${PL[p].a}`, col: PL[p].col }); }); return by; };

  /* ---------- 1. notebook ---------- */
  function notebook(b) {
    const box = el(`<div class="lab nb"><aside class="nb-side">
      <div class="controls"><button class="btn" id="nb-new" type="button">New note</button></div>
      <label class="field">Search notes<input type="search" id="nb-q" placeholder="e.g. navamsha"></label>
      <label class="field">Subject<select id="nb-f"><option value="">All subjects</option>${TAGS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>
      <ul class="nb-list" id="nb-list"></ul>
      <div class="controls nb-io"><button class="btn ghost" id="nb-exp" type="button">Download all</button><button class="btn ghost" id="nb-back" type="button">Backup</button><label class="btn ghost nb-imp">Restore<input type="file" id="nb-in" accept=".json" hidden></label></div>
    </aside><div class="nb-main" id="nb-main"></div></div>`);
    b.appendChild(box);
    const list = $('#nb-list', box), main = $('#nb-main', box);
    let preview = false, tmr = null;

    function drawList() {
      const q = $('#nb-q', box).value.trim().toLowerCase(), f = $('#nb-f', box).value;
      const show = notes.filter((n) => (!f || n.tag === f) && (!q || (n.title + ' ' + n.body).toLowerCase().includes(q))).sort((a, c) => c.updated - a.updated);
      list.innerHTML = show.length ? show.map((n) => `<li><button type="button" data-id="${n.id}" aria-pressed="${n.id === cur}"><b>${esc(n.title || 'Untitled note')}</b><small>${(TAGS.find((t) => t[0] === n.tag) || ['', ''])[1]} · ${when(n.updated)}</small></button></li>`).join('')
        : `<li class="small muted">${notes.length ? 'No notes match.' : 'No notes yet. Start one, or send a result from the tools below.'}</li>`;
      $$('button', list).forEach((x) => x.onclick = () => open(x.dataset.id));
    }
    function create() { const n = { id: uid(), title: '', tag: 'general', body: '', chart: null, updated: Date.now() }; notes.push(n); save(); cur = n.id; preview = false; return n; }
    function open(id, keepView) {
      cur = id; if (!keepView) preview = false; const n = curNote(); drawList();
      if (!n) { main.innerHTML = `<div class="nb-empty"><p>Write your own summaries, mnemonics and doubts here. They stay in this browser.</p><p class="small muted">Tip: start a line with <b># </b> for a heading, <b>- </b> for a point, and wrap words in <b>**</b> to make them bold.</p><button class="btn" type="button">Start a note</button></div>`; $('button', main).onclick = () => { create(); open(cur); }; return; }
      main.innerHTML = `<div class="nb-head"><input class="nb-title" id="nb-t" placeholder="Note title" value="${esc(n.title)}" aria-label="Note title">
        <select id="nb-tag" aria-label="Subject">${TAGS.map(([v, l]) => `<option value="${v}" ${v === n.tag ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="nb-tools"><div class="nb-syms" role="group" aria-label="Insert symbol">${SYMS.map((s) => `<button type="button" title="Insert ${s}">${s}</button>`).join('')}</div>
        <div class="controls"><button class="btn ghost" id="nb-h" type="button">Heading</button><button class="btn ghost" id="nb-li" type="button">Point</button><button class="btn ghost" id="nb-b" type="button">Bold</button><button class="btn ghost" id="nb-pv" type="button" aria-pressed="${preview}">${preview ? 'Edit' : 'Preview'}</button></div></div>
        ${preview ? `<div class="nb-preview">${rich(n.body) || '<p class="muted">Nothing written yet.</p>'}</div>` : `<textarea id="nb-body" class="nb-body" placeholder="Write here…" aria-label="Note text">${esc(n.body)}</textarea>`}
        ${n.chart ? `<figure class="nb-chart">${chartSVG(n.chart.lag, chartOf(n.chart), { center: n.chart.name || 'My chart' })}<figcaption><button class="btn ghost" id="nb-rmc" type="button">Remove chart</button></figcaption></figure>` : ''}
        <div class="nb-foot"><span class="small muted" id="nb-st">Saved ${when(n.updated)}</span><button class="btn ghost danger" id="nb-del" type="button">Delete note</button></div>`;
      const ta = $('#nb-body', main);
      const touch = () => { n.updated = Date.now(); clearTimeout(tmr); $('#nb-st', main).textContent = 'Saving…'; tmr = setTimeout(() => { save(); $('#nb-st', main).textContent = `Saved ${when(n.updated)}`; drawList(); }, 400); };
      $('#nb-t', main).oninput = (e) => { n.title = e.target.value; touch(); };
      $('#nb-tag', main).onchange = (e) => { n.tag = e.target.value; touch(); };
      if (ta) ta.oninput = () => { n.body = ta.value; touch(); };
      const insert = (before, after = '', lineStart = false) => {
        if (!ta) return; let s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
        if (lineStart) { const ls = v.lastIndexOf('\n', s - 1) + 1; ta.value = v.slice(0, ls) + before + v.slice(ls); s = e = s + before.length; }
        else { ta.value = v.slice(0, s) + before + v.slice(s, e) + after + v.slice(e); s += before.length; e += before.length; }
        ta.focus(); ta.setSelectionRange(s, e); ta.oninput();
      };
      $$('.nb-syms button', main).forEach((x) => x.onclick = () => insert(x.textContent));
      $('#nb-h', main).onclick = () => insert('# ', '', true); $('#nb-li', main).onclick = () => insert('- ', '', true); $('#nb-b', main).onclick = () => insert('**', '**');
      [$('#nb-h', main), $('#nb-li', main), $('#nb-b', main)].forEach((x) => x.disabled = preview);
      $$('.nb-syms button', main).forEach((x) => x.disabled = preview);
      $('#nb-pv', main).onclick = () => { preview = !preview; open(n.id, true); };
      const rc = $('#nb-rmc', main); if (rc) rc.onclick = () => { n.chart = null; n.updated = Date.now(); save(); open(n.id, true); };
      $('#nb-del', main).onclick = () => { if (!confirm(`Delete "${n.title || 'Untitled note'}"? This cannot be undone.`)) return; notes = notes.filter((x) => x.id !== n.id); save(); cur = (notes[0] || {}).id || null; open(cur); };
    }
    const download = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
    $('#nb-new', box).onclick = () => { create(); open(cur); $('#nb-t', main).focus(); };
    $('#nb-q', box).oninput = drawList; $('#nb-f', box).onchange = drawList;
    $('#nb-exp', box).onclick = () => download('praveena-notes.md', notes.map((n) => {
      const pl = n.chart ? `\n\nChart: Lagna ${SIGNS[n.chart.lag].n}; ${Object.entries(n.chart.pl).map(([p, s]) => `${p} ${SIGNS[s].n}`).join(', ')}` : '';
      return `# ${n.title || 'Untitled note'}\n_${(TAGS.find((t) => t[0] === n.tag) || ['', ''])[1]}, ${when(n.updated)}_\n\n${n.body}${pl}`;
    }).join('\n\n---\n\n'), 'text/markdown');
    $('#nb-back', box).onclick = () => download('praveena-notes-backup.json', JSON.stringify(notes, null, 1), 'application/json');
    $('#nb-in', box).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const got = JSON.parse(await f.text()); if (!Array.isArray(got)) throw new Error('not a list');
        let added = 0; got.forEach((n) => { if (n && n.id && !notes.some((x) => x.id === n.id)) { notes.push({ title: '', tag: 'general', body: '', chart: null, updated: Date.now(), ...n }); added++; } });
        save(); open(cur || (notes[0] || {}).id || null); alert(`Restored ${added} note${added === 1 ? '' : 's'}.`);
      } catch (err) { alert('That file is not a Praveena notes backup. Choose the .json file made by Backup.'); }
      e.target.value = '';
    };
    nbApi = { create, open };
    open((notes.slice().sort((a, c) => c.updated - a.updated)[0] || {}).id || null);
  }

  /* ---------- 2. chart sketch pad ---------- */
  function chartPad(b) {
    const st = { lag: 0, pl: {}, name: '' }; let pick = 'Sun';
    const box = el(`<div class="lab"><p class="lab-hint">Choose the lagna, pick a planet, then tap a sign to place it. Tap the same sign again to take it out.</p>
      <div class="split"><div id="cp-svg" style="max-width:440px"></div><div>
      <label class="field">Chart name<input id="cp-n" placeholder="e.g. Dec 2025 Q7 chart"></label>
      <label class="field">Lagna${signSelect(0)}</label>
      <p class="small muted" style="margin:12px 0 6px">Planet to place</p><div id="cp-pl"></div>
      <p class="small" id="cp-sum"></p>
      <div class="controls">${sendBtn('Attach to my note')}<button class="btn ghost" id="cp-clr" type="button">Clear planets</button></div></div></div></div>`);
    b.appendChild(box);
    $('#cp-pl', box).appendChild(segmented(PLS.map((p) => [p, `${PL[p].sym} ${PL[p].a}`]), pick, (p) => pick = p));
    function draw() {
      $('#cp-svg', box).innerHTML = chartSVG(st.lag, chartOf(st), { clickable: true, center: st.name || 'Sketch' });
      $$('#cp-svg [data-sign]', box).forEach((g) => g.onclick = () => { const s = +g.dataset.sign; if (st.pl[pick] === s) delete st.pl[pick]; else st.pl[pick] = s; draw(); });
      const e = Object.entries(st.pl); $('#cp-sum', box).textContent = e.length ? `Lagna ${SIGNS[st.lag].n}. ${e.map(([p, s]) => `${p} in ${SIGNS[s].n} (H${((s - st.lag + 12) % 12) + 1})`).join(', ')}.` : 'No planets placed yet.';
    }
    $('select', box).onchange = (e) => { st.lag = +e.target.value; draw(); };
    $('#cp-n', box).oninput = (e) => { st.name = e.target.value.slice(0, 22); draw(); };
    $('#cp-clr', box).onclick = () => { st.pl = {}; draw(); };
    $('.nb-send', box).onclick = () => sendToNote('', { lag: st.lag, pl: { ...st.pl }, name: st.name });
    draw();
  }

  /* ---------- 3. longitude lookup ---------- */
  const parseDMS = (str) => { const m = String(str).match(/\d+(?:\.\d+)?/g); if (!m) return NaN; const [d, mi = 0, s = 0] = m.map(Number); return d + mi / 60 + s / 3600; };
  function ymd(years) { const d = Math.round(years * 360); return `${Math.floor(d / 360)}y ${Math.floor((d % 360) / 30)}m ${d % 30}d`; } // notes: 360-day year
  function lookup(b) {
    const box = el(`<div class="lab"><div class="controls"><label class="field">Sign${signSelect(2)}</label><label class="field">Degrees in the sign<input id="lk-d" value="21 15" placeholder="e.g. 21 15 or 21°15′" inputmode="decimal"></label></div>
      <div class="readout" id="lk-r"></div><p class="lab-title" style="font-size:1rem;margin-top:10px">Divisional charts</p><div class="lk-v" id="lk-v"></div><div class="controls">${sendBtn()}</div></div>`);
    b.appendChild(box);
    let text = '';
    function draw() {
      const s = +$('select', box).value, d = parseDMS($('#lk-d', box).value);
      if (!(d >= 0 && d < 30)) { $('#lk-r', box).innerHTML = '<div class="t-bad">Enter degrees from 0 to 29°59′, like 21 15 or 21°15′.</div>'; $('#lk-v', box).innerHTML = ''; text = ''; return; }
      const l = s * 30 + d, n = nakOf(l), lord = n.lord, yrs = PL[lord].dasha, left = (n.start + NAKSPAN - l);
      const bal = left * yrs / NAKSPAN;
      const rows = [['Longitude', `${dms(l, true)} from Aries`], ['Sign and lord', `${SIGNS[s].n} (${SIGNS[s].lord})`], ['Nakshatra', `${n.n} pada ${n.pada}`], ['Nakshatra lord', lord],
        ['Dasha balance (if Moon)', `${ymd(bal)} of ${lord}`], ['Working', `(${dms(n.start + NAKSPAN)} − ${dms(l)}) × ${yrs} ÷ 13°20′ = ${bal.toFixed(4)} y`]];
      $('#lk-r', box).innerHTML = rows.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('');
      const vs = Object.keys(VARGAS).filter((k) => k !== 'D1');
      $('#lk-v', box).innerHTML = vs.map((v) => `<span><small>${v}</small>${SIGNS[VARGAS[v].f(l)].n}</span>`).join('');
      text = `# ${SIGNS[s].n} ${dms(d)}\n${rows.map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n- Vargas: ${vs.map((v) => `${v} ${SIGNS[VARGAS[v].f(l)].n}`).join(', ')}`;
    }
    $('select', box).onchange = draw; $('#lk-d', box).oninput = draw;
    $('.nb-send', box).onclick = () => text && sendToNote(text);
    draw();
  }

  /* ---------- 4. degree and time calculator ---------- */
  function calc(b) {
    const box = el(`<div class="calc-grid">
      <div class="lab plain"><p class="lab-title">Add or subtract angles</p><div class="controls"><label class="field">First<input id="ca-a" value="300 0"></label>
        <label class="field">Operation<select id="ca-op"><option value="-">−</option><option value="+">+</option></select></label><label class="field">Second<input id="ca-b" value="24 13"></label></div>
        <div class="readout" id="ca-r"></div><div class="controls">${sendBtn()}</div></div>
      <div class="lab plain"><p class="lab-title">Hours and ghatis</p><div class="controls"><label class="field">Hours (h m s)<input id="cg-h" value="11 30"></label></div>
        <div class="readout" id="cg-r"></div><div class="controls">${sendBtn()}</div></div>
      <div class="lab plain"><p class="lab-title">Arc and time</p><div class="controls"><label class="field">Arc (° ′ ″)<input id="ct-a" value="9 39"></label></div>
        <div class="readout" id="ct-r"></div><div class="controls">${sendBtn()}</div></div>
    </div>`);
    b.appendChild(box);
    const txt = {};
    const out = (id, rows, t) => { $(id, box).innerHTML = rows.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join(''); txt[id] = t; };
    const bad = (id, msg) => { $(id, box).innerHTML = `<div class="t-bad">${msg}</div>`; txt[id] = ''; };
    function angles() {
      const a = parseDMS($('#ca-a', box).value), c = parseDMS($('#ca-b', box).value), op = $('#ca-op', box).value;
      if (isNaN(a) || isNaN(c)) return bad('#ca-r', 'Type each angle as degrees and minutes, like 300 0 or 24°13′.');
      const r = norm(op === '+' ? a + c : a - c);
      out('#ca-r', [['Result', dms(r, true)], ['As a sign', fmtLon(r, true)]], `- ${dms(a, true)} ${op === '+' ? '+' : '−'} ${dms(c, true)} = ${dms(r, true)} = ${fmtLon(r, true)}`);
    }
    function ghati() {
      const h = parseDMS($('#cg-h', box).value); if (isNaN(h)) return bad('#cg-r', 'Type hours as h m s, like 11 30 or 6 45 20.');
      const g = h * 2.5, G = Math.floor(g), vr = (g - G) * 60, V = Math.floor(vr + 1e-9), P = Math.round((vr - V) * 60);
      out('#cg-r', [['Ghatis', g.toFixed(4)], ['Ghati · vighati · vipala', `${G} gh ${V} vig ${P} vip`]], `- ${hms(h * 60)} = ${G} ghatis ${V} vighatis ${P} vipalas (hours × 2.5)`);
    }
    function arc() {
      const a = parseDMS($('#ct-a', box).value); if (isNaN(a)) return bad('#ct-r', 'Type the arc as degrees and minutes, like 9 39.');
      out('#ct-r', [['Time (× 4 min per degree)', hms(a * 4)], ['Arc', dms(a, true)]], `- ${dms(a, true)} × 4 min = ${hms(a * 4)}`);
    }
    $$('#ca-a,#ca-b,#ca-op', box).forEach((x) => x.oninput = angles); $('#cg-h', box).oninput = ghati; $('#ct-a', box).oninput = arc;
    const ids = ['#ca-r', '#cg-r', '#ct-r']; $$('.nb-send', box).forEach((x, i) => x.onclick = () => txt[ids[i]] && sendToNote(txt[ids[i]]));
    angles(); ghati(); arc();
  }

  /* ---------- 5. study timer ---------- */
  function timer(b) {
    const TK = 'praveena.focus'; const today = new Date().toDateString();
    let log = {}; try { log = JSON.parse(localStorage.getItem(TK)) || {}; } catch (e) { log = {}; }
    if (log.day !== today) log = { day: today, n: 0 };
    let mode = 'focus', left = 25 * 60, run = null;
    const box = el(`<div class="lab"><div class="split"><div class="tm-face"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" fill="none" style="stroke:var(--line-soft)" stroke-width="10"/><circle id="tm-ring" cx="100" cy="100" r="86" fill="none" style="stroke:var(--turmeric)" stroke-width="10" stroke-linecap="round" stroke-dasharray="540.4" transform="rotate(-90 100 100)"/></svg><div><b id="tm-t">25:00</b><small id="tm-m">Focus</small></div></div>
      <div><p class="lab-hint">Study for 25 minutes, then rest for 5. Each finished focus block is counted for today.</p><div id="tm-sel"></div>
      <div class="controls"><button class="btn" id="tm-go" type="button">Start</button><button class="btn ghost" id="tm-rs" type="button">Reset</button></div>
      <p class="small" id="tm-c"></p></div></div></div>`);
    b.appendChild(box);
    const len = () => (mode === 'focus' ? 25 : mode === 'short' ? 5 : 15) * 60;
    function draw() {
      $('#tm-t', box).textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
      $('#tm-m', box).textContent = mode === 'focus' ? 'Focus' : 'Break'; $('#tm-ring', box).setAttribute('stroke-dashoffset', 540.4 * (1 - left / len()));
      $('#tm-c', box).textContent = `Focus blocks today: ${log.n} (${log.n * 25} minutes)`; $('#tm-go', box).textContent = run ? 'Pause' : 'Start';
    }
    const stop = () => { clearInterval(run); run = null; };
    const setMode = (m) => { mode = m; stop(); left = len(); draw(); };
    $('#tm-sel', box).appendChild(segmented([['focus', 'Focus 25'], ['short', 'Break 5'], ['long', 'Break 15']], mode, setMode));
    $('#tm-go', box).onclick = () => {
      if (run) { stop(); draw(); return; }
      run = setInterval(() => {
        if (!document.body.contains(box)) return stop();
        left--; if (left <= 0) {
          stop(); if (mode === 'focus') { log.n++; try { localStorage.setItem(TK, JSON.stringify(log)); } catch (e) { /* ignore */ } }
          try { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(.2, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + 1.2); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 1.2); } catch (e) { /* no audio */ }
          left = len();
        }
        draw();
      }, 1000); draw();
    };
    $('#tm-rs', box).onclick = () => { stop(); left = len(); draw(); };
    draw();
  }

  const SECTIONS = [
    { id: 'notebook', title: 'My notebook', short: 'Notebook', sub: 'Your own notes, saved in this browser. Search them, sort by subject, attach a chart, and download or back them up.', render: notebook },
    { id: 'chartpad', title: 'Chart sketch pad', short: 'Chart pad', sub: 'Copy a chart from a question paper onto a South Indian chart and attach it to the open note.', render: chartPad },
    { id: 'lookup', title: 'Longitude lookup', short: 'Lookup', sub: 'Type any position to get its nakshatra, pada, dasha balance and every divisional sign.', render: lookup },
    { id: 'calc', title: 'Degree and time calculator', short: 'Calculator', sub: 'Quick checks for exam working: angles, ghatis and arc-to-time.', render: calc },
    { id: 'timer', title: 'Study timer', short: 'Timer', sub: 'A simple focus timer for revision sessions.', render: timer },
  ];
  App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.notes = SECTIONS.length;
  App.register('notes', (root) => {
    buildPage(root, { key: 'notes', deva: 'टिप्पणी', title: 'My notes', lead: 'A place for your own notes, with tools that send their results straight into the open note.', sections: SECTIONS });
  });
})();
