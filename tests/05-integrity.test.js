/* Generated content (reels, yoga charts, exam charts) and the links between pages. */
const fs = require('fs'); const path = require('path');
module.exports = (t, S, K) => {
  const ROOT = path.join(__dirname, '..');
  const R = S.__reelData();
  const decks = ['concepts', 'rules', 'forms', 'nak', 'yogas', 'simple', 'vargas'];
  const all = decks.flatMap((d) => R[d].map((r) => ({ ...r, deck: d })));
  const sIdx = (x) => K.SIGNS.indexOf(x);

  // ---- every reel is complete and has no broken text
  for (const r of all) {
    const txt = `${r.title} ${r.line} ${r.q} ${r.a}`;
    t.ok(`reel "${r.title}": has title, text, question and answer`, r.title && r.line && r.q && r.a);
    t.ok(`reel "${r.title}": no broken text`, !/undefined|NaN|\[object|null\b/.test(txt), txt.match(/.{0,30}(undefined|NaN|\[object|null\b).{0,30}/)?.[0]);
    let html = ''; try { html = r.viz(); } catch (e) { html = 'ERROR ' + e.message; }
    t.ok(`reel "${r.title}": picture builds`, typeof html === 'string' && !/^ERROR/.test(html), html.slice(0, 80));
    t.ok(`reel "${r.title}": picture has no broken values`, !/undefined|NaN/.test(html), html.match(/.{0,40}(undefined|NaN).{0,40}/)?.[0]);
  }
  t.ok('more than 280 reels', all.length > 280, `${all.length}`);

  // read the South Indian reel chart back: which sign holds each label, and which lagna is drawn
  const POS = Array.from({ length: 12 }, (_, i) => S.SOUTH_POS[i]);
  const readGrid = (html) => {
    const lag = (html.match(/>(\w+) lagna</) || [])[1]; const cells = {};
    for (const m of html.matchAll(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle" font-size="[\d.]+" font-weight="700"[^>]*>([^<]+)<\/text>/g)) {
      const cx = Math.round((+m[1] - 45) / 70), cy = Math.round((+m[2] - 56) / 70); const sg = POS.findIndex(([x, y]) => x === cx && y === cy);
      if (sg >= 0) (cells[m[3]] = cells[m[3]] || []).push(sg);
    }
    return { lag: lag ? sIdx(lag) : null, cells };
  };

  // ---- lagna reels: lord, yogakaraka, badhaka, marakas and the drawn lagna
  K.SIGNS.forEach((n, i) => {
    const r = R.rules.find((x) => x.title === `${n} lagna`); t.ok(`${n} lagna reel exists`, !!r); if (!r) return;
    t.ok(`${n} lagna reel: lagna lord`, r.line.includes(`Lagna lord: ${K.SIGN_LORD[i]}`), r.line.split('\n')[0]);
    t.ok(`${n} lagna reel: yogakaraka`, r.line.includes(`Yogakaraka (YK): ${K.YOGAKARAKA[n] || 'none'}`), r.line);
    const bh = K.BADHAKA_HOUSE[i % 3]; t.ok(`${n} lagna reel: badhaka`, r.line.includes(`${bh}th house, ${K.SIGN_LORD[(i + bh - 1) % 12]}`), r.line);
    const mr = [...new Set([K.SIGN_LORD[(i + 1) % 12], K.SIGN_LORD[(i + 6) % 12]])].join(' and '); t.ok(`${n} lagna reel: marakas`, r.line.includes(`Marakas (Mr): ${mr}`), r.line);
    const fb = K.SEVEN.filter((p, k) => /^(FB|YK)/.test(K.FUNC_NOTES[n].split('|')[k].trim())).join(', '); t.ok(`${n} lagna reel: functional benefics (notes table)`, r.line.includes(`Functional benefics: ${fb || 'none'}`), r.line);
    t.eq(`${n} lagna reel: chart drawn for ${n}`, readGrid(r.viz()).lag, i);
  });
  // ---- sign reels
  K.SIGNS.forEach((n, i) => {
    const r = R.rules.find((x) => x.title.startsWith(`${n} (`)); if (!r) return t.ok(`${n} sign reel exists`, false);
    t.ok(`${n} sign reel: lord`, r.line.startsWith(`Lord: ${K.SIGN_LORD[i]}`), r.line.split('\n')[0]);
    t.ok(`${n} sign reel: element and type`, r.line.includes(`${K.ELEMENT[i % 4]}, ${K.MODALITY[i % 3].toLowerCase()}`), r.line.split('\n')[1]);
  });
  // ---- planet reels
  for (const p of [...K.SEVEN, 'Rahu', 'Ketu']) {
    const r = R.rules.find((x) => x.title.startsWith(`${p} (`)); if (!r) { t.ok(`${p} planet reel exists`, false); continue; }
    t.ok(`${p} reel: dasha years`, r.line.includes(`Dasha: ${K.PLANETS[p].dasha} years`), r.line);
    if (K.FRIENDS[p]) for (const k of ['F', 'E']) {
      const m = r.line.match(new RegExp(`${k === 'F' ? 'Friends' : 'Enemies'}: ([^\\n]+)`)); const got = m ? m[1].split(', ').filter((x) => x !== 'none').sort().join() : '';
      t.eq(`${p} reel: ${k === 'F' ? 'friends' : 'enemies'}`, got, [...K.FRIENDS[p][k]].sort().join());
    }
    t.eq(`${p} reel: aspect answer`, r.a, K.ASPECTS[p].map((x) => x + (x === 3 ? 'rd' : 'th')).join(', ') + '.');
  }
  // ---- nakshatra reels: span and lord
  K.NAKSHATRAS.forEach((n, i) => {
    const r = R.nak.find((x) => x.line.includes(`${i + 1}. ${n}`) || x.title === n) || R.rules.find((x) => x.title.startsWith(n)); if (!r) return;
    const txt = `${r.title}\n${r.line}`; const lord = K.DASHA_ORDER[i % 9];
    if (/Lord:/.test(txt)) t.ok(`${n} reel: lord`, txt.includes(`Lord: ${lord}`), txt.match(/Lord:[^\n]*/)[0]);
    if (/\(\d+-year dasha\)/.test(txt)) t.ok(`${n} reel: dasha years`, txt.includes(`(${K.PLANETS[lord].dasha}-year dasha)`), txt.match(/\(\d+-year dasha\)/)[0]);
  });
  // ---- varga reels: the quiz answer follows the notes' rule
  for (const r of R.vargas) {
    const v = r.title.split(' ')[0], m = r.q.match(/^(\w+) 17°30′ in the (D\d+)\?$/); if (!m) { t.ok(`${v} reel question format`, false, r.q); continue; }
    const s = sIdx(m[1]); const want = K.SIGNS[((K.VARGA_RULES[v](s, 17.5) % 12) + 12) % 12];
    t.ok(`${v} reel: answer`, r.a.startsWith(want), `${r.q} → ${r.a}; notes: ${want}`);
  }
  // ---- yoga reels drawn on a chart: Pancha Mahapurusha planets in own/exaltation sign in a kendra
  for (const [y, p, ab] of [['Ruchaka', 'Mars', 'Ma'], ['Bhadra', 'Mercury', 'Me'], ['Hamsa', 'Jupiter', 'Ju'], ['Malavya', 'Venus', 'Ve'], ['Sasa', 'Saturn', 'Sa']]) {
    for (const r of all.filter((x) => x.title.startsWith(`${y} yoga`) || x.title.startsWith(`${y} (`))) {
      const html = r.viz(); let sign, lag;
      if (/>(\w+) lagna</.test(html)) { const g = readGrid(html); sign = (g.cells[ab] || [])[0]; lag = g.lag; }
      else { const ex = (S.YOGA_DEFS.find((d) => d.n.startsWith(y)) || {}).ex; if (!ex) continue; sign = ex.pl[p]; lag = ex.lag; }
      t.ok(`${r.deck} reel "${r.title}": ${p} drawn in a sign`, sign !== undefined, html.slice(0, 60)); if (sign === undefined) continue;
      const dign = K.PLANETS[p].own.includes(K.SIGNS[sign]) || K.PLANETS[p].ex[0] === K.SIGNS[sign]; const house = ((sign - lag + 12) % 12) + 1;
      t.ok(`${r.deck} reel "${r.title}": ${p} in own or exaltation sign`, dign, `${p} drawn in ${K.SIGNS[sign]}`);
      t.ok(`${r.deck} reel "${r.title}": ${p} in a kendra`, [1, 4, 7, 10].includes(house), `house ${house} from ${K.SIGNS[lag]}`);
    }
  }
  // ---- every yoga example chart really forms its yoga
  for (const y of S.YOGA_DEFS) {
    const pl = {}; Object.entries(y.ex.pl).forEach(([p, s]) => { pl[p] = s * 30 + 12; });
    const c = { lagna: y.ex.lag * 30 + 5, pl }; const key = y.n.split(/[ (/]/)[0];
    const H = (p) => ((y.ex.pl[p] - y.ex.lag + 12) % 12) + 1;
    if (key === 'Neecha') { // debilitated planet, with its debilitation-sign lord in a kendra
      const deb = Object.keys(y.ex.pl).find((p) => K.PLANETS[p] && K.PLANETS[p].deb && K.PLANETS[p].deb[0] === K.SIGNS[y.ex.pl[p]]);
      const lord = deb && K.SIGN_LORD[y.ex.pl[deb]];
      t.ok('Neecha Bhanga example: a debilitated planet whose sign lord is in a kendra', deb && y.ex.pl[lord] !== undefined && [1, 4, 7, 10].includes(H(lord)), JSON.stringify(y.ex));
    } else if (key === 'Mahabhagya') { // lagna, Sun and Moon all in odd signs (male, day)
      t.ok('Mahabhagya example: lagna, Sun and Moon in odd signs', [y.ex.lag, y.ex.pl.Sun, y.ex.pl.Moon].every((s) => s % 2 === 0), JSON.stringify(y.ex));
    } else {
      let found = []; try { found = S.detectYogas(c).map((x) => x.n); } catch (e) { found = ['ERROR ' + e.message]; }
      t.ok(`${y.n}: example chart forms the yoga`, found.some((f) => f.includes(key)), `detector found: ${found.join('; ') || 'nothing'}`);
    }
  }
  // ---- exam charts copied from the papers are sane
  for (const c of S.EXAM_CHARTS) {
    t.ok(`${c.id}: lagna within 0–360°`, c.lagna >= 0 && c.lagna < 360);
    t.ok(`${c.id}: all nine planets present`, ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'].every((p) => c.pl[p] >= 0 && c.pl[p] < 360));
    const nodes = Math.abs(((c.pl.Rahu - c.pl.Ketu + 720) % 360) - 180); t.ok(`${c.id}: Rahu and Ketu 180° apart`, nodes < 0.02, `${nodes.toFixed(3)}° off`);
    const mer = Math.abs(((c.pl.Mercury - c.pl.Sun + 540) % 360) - 180), ven = Math.abs(((c.pl.Venus - c.pl.Sun + 540) % 360) - 180);
    t.ok(`${c.id}: Mercury within 28° of the Sun`, mer <= 28.5, `${mer.toFixed(1)}°`); t.ok(`${c.id}: Venus within 48° of the Sun`, ven <= 48, `${ven.toFixed(1)}°`);
  }

  // ---- pages, sections and links
  const PAGE_FILES = { general: 'general.js', astronomy: 'astronomy.js', math: 'math.js', predictive: 'predictive.js', papers: 'papers.js', recall: 'recall.js', notes: 'notes.js' };
  const sections = {};
  for (const [page, f] of Object.entries(PAGE_FILES)) sections[page] = [...fs.readFileSync(path.join(ROOT, 'js', f), 'utf8').matchAll(/\{ id: '([\w-]+)', title:/g)].map((m) => m[1]);
  sections.formulas = [...new Set(S.FORMULAS.map((f) => f.g))];
  for (const [page, ids] of Object.entries(sections)) t.ok(`${page}: has sections`, ids.length > 0);
  for (const key of Object.keys(S.PRACTICE)) { const [page, ...rest] = key.split('-'); t.ok(`practice "${key}" belongs to a real section`, (sections[page] || []).includes(rest.join('-'))); }
  for (const [topic, href] of Object.entries(S.TOPIC_LINKS)) { const m = href.match(/^#\/(\w+)\/([\w-]+)$/); t.ok(`topic link "${topic}" points to a real section`, m && (sections[m[1]] || []).includes(m[2]), href); }
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const m of html.matchAll(/href="#\/(\w*)"/g)) t.ok(`menu link #/${m[1]} has a page`, m[1] in S.App.pages);
  for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter((x) => x.endsWith('.js'))) {
    for (const m of fs.readFileSync(path.join(ROOT, 'js', f), 'utf8').matchAll(/href="#\/(\w+)\/([\w-]+)"/g)) if (sections[m[1]]) t.ok(`${f}: link #/${m[1]}/${m[2]} points to a real section`, sections[m[1]].includes(m[2]));
  }

  // ---- practice, flashcards, papers, formulas
  const seenQ = new Map();
  for (const [key, list] of Object.entries(S.PRACTICE)) list.forEach(([q, a], i) => {
    t.ok(`practice ${key} #${i + 1}: question and answer present`, q && a && q.length > 8 && String(a).length > 0, q);
    const k = q.toLowerCase().replace(/\W+/g, ' ').trim(); if (seenQ.has(k) && seenQ.get(k).a !== a) t.ok(`practice: same question, two answers: "${q}"`, false, `${seenQ.get(k).where}: ${seenQ.get(k).a}\n      ${key}: ${a}`); seenQ.set(k, { a, where: key });
  });
  t.ok('at least 300 practice questions', Object.values(S.PRACTICE).flat().length >= 300, `${Object.values(S.PRACTICE).flat().length}`);
  const fq = new Map(); for (const [q, a] of S.FLASH) { t.ok(`flashcard "${q}": answer present`, q && a); if (fq.has(q) && fq.get(q) !== a) t.ok(`flashcard "${q}" has two answers`, false, `${fq.get(q)} / ${a}`); fq.set(q, a); }
  t.eq('14 past papers', S.PAPERS.length, 14);
  t.eq('paper ids unique', new Set(S.PAPERS.map((p) => p.id)).size, S.PAPERS.length);
  for (const p of S.PAPERS) for (const q of p.q) {
    t.ok(`${p.id} Q${q.n}: has text and topics`, q.t && q.topic && q.topic.length);
    for (const tp of q.topic || []) t.ok(`${p.id} Q${q.n}: topic "${tp}" has a page link`, tp in S.TOPIC_LINKS);
  }
  for (const f of S.FORMULAS) {
    t.ok(`formula "${f.t}": rule, example and source present`, f.f && f.ex && f.tag && f.g);
    t.ok(`formula "${f.t}": no broken text`, !/undefined|NaN/.test(f.f + f.ex));
  }
};
