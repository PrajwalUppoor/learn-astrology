/* General Astrology — Paper I, Part 1 */
(() => {
const VEDANGAS = [
  { k: 'shiksha', n: 'Shiksha', d: 'शिक्षा', limb: 'Mouth', fn: 'Phonetics and pronunciation', t: 'Ensures every sound and syllable is pronounced correctly. Essential because the Vedas were passed down orally; without Shiksha they cannot be recited properly.' },
  { k: 'vyakarana', n: 'Vyakarana', d: 'व्याकरण', limb: 'Skeleton', fn: 'Grammar', t: 'Gives structure and form to language. Holds words and sentences together meaningfully and prevents distortion of meaning.' },
  { k: 'chandas', n: 'Chandas', d: 'छन्दस्', limb: 'Feet', fn: 'Prosody and metre', t: 'Gives rhythm and movement to Vedic hymns. Enables memorisation and correct chanting, maintaining the flow of recitation.' },
  { k: 'nirukta', n: 'Nirukta', d: 'निरुक्त', limb: 'Ears', fn: 'Etymology', t: 'Explains difficult and symbolic words so Vedic expressions are interpreted correctly. Prevents misunderstanding of mantras.' },
  { k: 'kalpa', n: 'Kalpa', d: 'कल्प', limb: 'Hands', fn: 'Ritual science', t: 'Puts Vedic knowledge into practical action. Guides rituals and duties, translating theory into practice.' },
  { k: 'jyotisha', n: 'Jyotisha', d: 'ज्योतिष', limb: 'Eyes', fn: 'Time and astronomy', t: 'The eyes of the Vedas: it alone gives the power to perceive time. Calculates tithi, nakshatra, months and years so rituals happen at the right moment. Without Jyotisha, Kalpa rituals lack proper timing.' },
];

const SECTIONS = [
  { id: 'intro', title: 'What Jyotish is', short: 'Jyotish & Vedas', sub: 'Astrology is the worldwide, mainly predictive term. Jyotish is the Vedic science of time that joins astronomy, karma and dharma.', exam: ['Shruti & Smriti — Jun 26, Dec 24, Jun 23'], render: intro },
  { id: 'vedangas', title: 'The six Vedangas: limbs of the Veda', short: 'Six Vedangas', sub: 'Touch a limb of the figure to see which Vedanga it stands for. Jyotisha is the eyes.', exam: ['Asked in 5 papers'], render: vedangas },
  { id: 'branches', title: 'Branches and systems of Jyotish', short: 'Skandhas & systems', sub: 'Skandha-traya is the three-fold division; Skandha-pancha adds Prashna and Shakuna.', exam: ['Skandatrayas — Jun 26, Jun 25, Jun 23', 'Vedic vs Western — Dec 25, Dec 23'], render: branches },
  { id: 'karma', title: 'Karma Siddhanta: how karma flows', short: 'Karma theory', sub: 'The archer analogy, animated. Select any stage to read about it.', exam: ['Asked in every Paper I'], render: karma },
  { id: 'bodies', title: 'Three bodies: Sthula, Sukshma, Karana', short: 'Three bodies', sub: 'Karma is stored in the causal body, activated through the subtle body and experienced through the physical body.', exam: ['Jun 25, Dec 25, Dec 24, Jun 24'], render: bodies },
  { id: 'fate', title: 'Fate (Daiva) and free will (Purushartha)', short: 'Fate & free will', sub: 'Fate decides what must be experienced; free will decides how you respond to it.', exam: ['Jun 26, Jun 25, Dec 25, Dec 24, Jun 24, Jun 23, Dec 23'], render: fate },
  { id: 'avatars', title: 'Grahas as avatars and as a royal court', short: 'Avatars & cabinet', sub: 'From Brihat Parashara Hora Shastra, chapters 2 and 3.', exam: ['Fill-in-the-blank favourite'], render: avatars },
  { id: 'purushartha', title: 'Dharma, Artha, Kama, Moksha signs', short: 'Purushartha signs', sub: 'Each aim of life owns a fiery-earthy-airy-watery trine of signs (and the matching houses).', exam: ['Fill-in-the-blank favourite'], render: purushartha },
  { id: 'astrologer', title: 'The qualities of a good astrologer', short: 'Qualities & Desh-Kaal-Patra', sub: 'Ten qualities from the classical standard, and the Desha-Kala-Patra principle tried on a real example.', exam: ['Asked in 7 papers'], render: astrologer },
  { id: 'history', title: 'History: periods, sages and dating', short: 'History & dating', sub: 'Five periods of evolution, the 18 pravartakas and the two dating techniques.', exam: ['Varahamihira — Jun 26, Jun 25', 'Dating techniques — Jun 26, Dec 24, Dec 23'], render: history },
  { id: 'books', title: 'Classical texts and their authors', short: 'Books & authors', sub: 'Match each grantha to its author. Every Paper I has a few of these as fill-in-the-blanks.', exam: ['Every Paper I'], render: books },
  { id: 'science', title: 'Uses of astrology, science and psychology', short: 'Uses, science, psychology', sub: 'Why astrology is relevant, where it touches modern science, and how it maps the mind.', exam: ['Jun 25, Dec 25, Dec 24'], render: science },
];
App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.general = SECTIONS.length;

function intro(b) {
  b.appendChild(el(`<div class="split even">
    <div class="prose">
      <p>Dr B. V. Raman defined astrology as <em>"the philosophy of discovering and analyzing the past impulses and future actions of both individuals and nations."</em> In short: the study of the impact of celestial bodies on terrestrial life, read through the lens of time (Kala).</p>
      <div class="tbl-wrap"><table><thead><tr><th>Astrology</th><th>Jyotish</th></tr></thead><tbody>
        <tr><td>General term used worldwide (Greek <i>astron + logia</i>, study of the stars; the notes say Latin)</td><td>Indian Vedic system, "science of light"</td></tr>
        <tr><td>Mainly predictive</td><td>Predictive, philosophical and spiritual</td></tr>
        <tr><td>Focuses on events and forecasts</td><td>Focuses on karma, time and life purpose</td></tr>
        <tr><td>May or may not include astronomy</td><td>Strongly based on astronomy</td></tr>
        <tr><td>Often treated as a belief system</td><td>A Vedanga: auxiliary limb of the Veda</td></tr>
      </tbody></table></div>
    </div>
    <div>
      <div class="facts" style="grid-template-columns:1fr 1fr">
        <div><span class="k">Shruti — "that which is heard"</span><h4>Revealed, eternal</h4><p>Apaurusheya (not of human authorship), nitya, the highest authority. The four Vedas with Samhitas, Brahmanas, Aranyakas and Upanishads, plus the Vedangas and Upavedas.</p></div>
        <div><span class="k">Smriti — "that which is remembered"</span><h4>Composed by sages</h4><p>Based on Shruti and applies it to life: Dharma Shastras (Manu, Yajnavalkya), Puranas, Itihasa (Ramayana, Mahabharata incl. Gita), Darshanas, Agamas.</p></div>
      </div>
      <p class="callout tip">Jyotish takes its <b>philosophy from Shruti</b> and its <b>application from Smriti</b>. "Where Shruti reveals, Smriti interprets."</p>
      <div class="facts">
        <div><span class="k">Rig Veda</span><p>Hymns of praise (suktas) to cosmic forces; foundation of the others.</p></div>
        <div><span class="k">Yajur Veda</span><p>Rituals and sacrificial procedure.</p></div>
        <div><span class="k">Sama Veda</span><p>Musical chanting; the vibrational aspect of mantras.</p></div>
        <div><span class="k">Atharva Veda</span><p>Daily life, healing, social concerns.</p></div>
      </div>
      <p class="small muted">Four Upavedas: Ayurveda, Dhanurveda, Gandharva Veda, Sthapatya Veda.</p>
    </div></div>`));
}

function vedangas(b) {
  const box = el(`<div class="lab"><div class="split">
    <svg viewBox="0 0 300 420" class="stage" id="vg-fig" role="group" aria-label="The Veda as a body">
      <g fill="none" stroke="rgba(233,180,76,.5)" stroke-width="2">
        <ellipse cx="150" cy="70" rx="44" ry="52"/>
        <path d="M150 122 L150 270"/><path d="M106 150 Q150 135 194 150 L210 260 Q150 285 90 260 Z" fill="rgba(233,180,76,.05)"/>
        <path d="M106 150 L60 250 L44 300"/><path d="M194 150 L240 250 L256 300"/>
        <path d="M112 268 L100 380"/><path d="M188 268 L200 380"/>
      </g>
      <g class="hot" data-k="jyotisha" tabindex="0"><rect class="hl" x="112" y="48" width="76" height="28" rx="12" fill="transparent"/><ellipse cx="132" cy="62" rx="9" ry="6" fill="#e9b44c"/><ellipse cx="168" cy="62" rx="9" ry="6" fill="#e9b44c"/><circle cx="132" cy="62" r="3" fill="#121938"/><circle cx="168" cy="62" r="3" fill="#121938"/></g>
      <g class="hot" data-k="nirukta" tabindex="0"><rect class="hl" x="94" y="50" width="20" height="40" rx="8" fill="transparent"/><rect class="hl" x="186" y="50" width="20" height="40" rx="8" fill="transparent"/><path d="M103 56 q-10 14 0 28" stroke="#8fb2ee" stroke-width="4" fill="none"/><path d="M197 56 q10 14 0 28" stroke="#8fb2ee" stroke-width="4" fill="none"/></g>
      <g class="hot" data-k="shiksha" tabindex="0"><rect class="hl" x="126" y="88" width="48" height="26" rx="10" fill="transparent"/><path d="M134 98 Q150 112 166 98" stroke="#e8705f" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g class="hot" data-k="vyakarana" tabindex="0"><rect class="hl" x="132" y="140" width="36" height="128" rx="10" fill="transparent"/><g stroke="#ece5d2" stroke-width="3">${Array.from({ length: 8 }, (_, i) => `<line x1="140" y1="${150 + i * 15}" x2="160" y2="${150 + i * 15}"/>`).join('')}</g></g>
      <g class="hot" data-k="kalpa" tabindex="0"><rect class="hl" x="24" y="282" width="44" height="40" rx="12" fill="transparent"/><rect class="hl" x="232" y="282" width="44" height="40" rx="12" fill="transparent"/><circle cx="44" cy="302" r="12" fill="#7fcf9f"/><circle cx="256" cy="302" r="12" fill="#7fcf9f"/></g>
      <g class="hot" data-k="chandas" tabindex="0"><rect class="hl" x="76" y="370" width="148" height="34" rx="12" fill="transparent"/><ellipse cx="96" cy="386" rx="20" ry="9" fill="#b79cf0"/><ellipse cx="204" cy="386" rx="20" ry="9" fill="#b79cf0"/></g>
    </svg>
    <div class="detail" id="vg-detail"></div>
  </div>
  <div class="tbl-wrap"><table><thead><tr><th>Vedanga</th><th>Body analogy</th><th>Function</th></tr></thead><tbody>
  ${VEDANGAS.map((v) => `<tr><td>${v.n} <span class="muted">${v.d}</span></td><td>${v.limb}</td><td>${v.fn}</td></tr>`).join('')}</tbody></table></div></div>`);
  b.appendChild(box);
  const show = (k) => {
    const v = VEDANGAS.find((x) => x.k === k);
    $$('#vg-fig .hot', box).forEach((g) => g.classList.toggle('on', g.dataset.k === k));
    $('#vg-detail', box).innerHTML = `<div class="sk">${v.d}</div><h3>${v.n}</h3><p class="muted">${v.limb} of the Veda — ${v.fn.toLowerCase()}</p><p>${v.t}</p>`;
  };
  $$('#vg-fig .hot', box).forEach((g) => { g.addEventListener('click', () => show(g.dataset.k)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(g.dataset.k); } }); });
  show('jyotisha');
}

function branches(b) {
  b.appendChild(el(`<div class="split even">
    <div>
      <svg viewBox="0 0 460 300" class="stage" role="img" aria-label="Skandha tree">
        <g font-family="Hanken Grotesk" fill="#ece5d2" text-anchor="middle">
          <rect x="165" y="10" width="130" height="40" rx="10" fill="rgba(233,180,76,.16)" stroke="#e9b44c"/><text x="230" y="36" font-size="16" font-family="Tiro Devanagari Sanskrit">Jyotisha</text>
          <path d="M230 50 V80 M70 80 H390 M70 80 V100 M230 80 V100 M390 80 V100" stroke="#e9b44c" fill="none"/>
          <rect x="10" y="100" width="120" height="58" rx="10" fill="rgba(143,178,238,.12)" stroke="#8fb2ee"/><text x="70" y="124" font-size="15">Siddhanta</text><text x="70" y="144" font-size="11" fill="#a9a9c4">astronomy, Ganita</text>
          <rect x="170" y="100" width="120" height="58" rx="10" fill="rgba(127,207,159,.12)" stroke="#7fcf9f"/><text x="230" y="124" font-size="15">Samhita</text><text x="230" y="144" font-size="11" fill="#a9a9c4">mundane, collective</text>
          <rect x="330" y="100" width="120" height="58" rx="10" fill="rgba(232,112,95,.12)" stroke="#e8705f"/><text x="390" y="124" font-size="15">Hora</text><text x="390" y="144" font-size="11" fill="#a9a9c4">natal, individual</text>
          <text x="230" y="190" font-size="12" fill="#e9b44c">Skandha-traya (three branches)  +  two more = Skandha-pancha</text>
          <path d="M150 200 V220 M310 200 V220" stroke="#e9b44c" stroke-dasharray="3 3"/>
          <rect x="85" y="222" width="130" height="58" rx="10" fill="rgba(183,156,240,.12)" stroke="#b79cf0"/><text x="150" y="246" font-size="15">Prashna</text><text x="150" y="266" font-size="11" fill="#a9a9c4">chart for moment of query</text>
          <rect x="245" y="222" width="130" height="58" rx="10" fill="rgba(183,156,240,.12)" stroke="#b79cf0"/><text x="310" y="246" font-size="15">Shakuna</text><text x="310" y="266" font-size="11" fill="#a9a9c4">omens and signs</text>
        </g></svg>
      <p class="small muted">Muhurta (electional astrology) is part of Samhita. Gola (spherical astronomy) and Ganita (calculation) are part of Siddhanta. Prashna is <b>not</b> one of the three Skandhas (a True/False question in June 2023).</p>
    </div>
    <div>
      <div class="facts" style="grid-template-columns:1fr">
        <div><span class="k">Shakuna (omenology)</span><p>Interprets omens and signs seen in nature at the time of a query or undertaking: bird calls, animals crossing, sneezes, sounds, the first sight on setting out. Garga was the great expert on nimitta (omens).</p></div>
      </div>
      <div class="tbl-wrap"><table><thead><tr><th>System</th><th>Focus</th></tr></thead><tbody>
        <tr><td>Parashari</td><td>Bhava-based natal astrology; Vimshottari dasha, yogas, vargas (BPHS)</td></tr>
        <tr><td>Jaimini</td><td>Rashi-oriented; chara karakas, rashi drishti, chara dasha</td></tr>
        <tr><td>Prashna</td><td>Horary: chart cast for the moment of enquiry</td></tr>
        <tr><td>Tajika</td><td>Annual horoscopy (Varshaphala, solar return), popularised by Neelakantha</td></tr>
        <tr><td>Naadi</td><td>Palm-leaf tradition of fixed combinations and karmic patterns</td></tr>
      </tbody></table></div>
    </div></div>`));
  b.appendChild(el(`<div class="lab plain"><p class="lab-title">Vedic (sidereal) vs Western (tropical) astrology</p><div class="tbl-wrap"><table><thead><tr><th>Point</th><th>Vedic / Jyotish</th><th>Western</th></tr></thead><tbody>
    <tr><td>Zodiac</td><td>Sidereal (Nirayana), fixed to the stars; Aries begins 180° from Chitra</td><td>Tropical (Sayana), begins at the vernal equinox</td></tr>
    <tr><td>Precession</td><td>Corrected using ayanamsha (Lahiri ≈ 24°)</td><td>Ignored; signs drift from constellations ~50.29" a year</td></tr>
    <tr><td>Key factor</td><td>Moon sign (Janma rashi), lagna and nakshatra</td><td>Sun sign</td></tr>
    <tr><td>Planets used</td><td>Nine grahas incl. Rahu and Ketu</td><td>Includes Uranus, Neptune, Pluto</td></tr>
    <tr><td>Timing</td><td>Dasha systems (Vimshottari) and transits</td><td>Progressions and transits</td></tr>
    <tr><td>Extras</td><td>Nakshatras, divisional charts (vargas), yogas, remedies</td><td>Aspects by exact degree orbs, psychological emphasis</td></tr>
    <tr><td>Aim</td><td>Karma, time and dharma; spiritual guidance</td><td>Personality analysis and events</td></tr>
  </tbody></table></div></div>`));
}

function karma(b) {
  const NODES = {
    sanchita: { n: 'Sanchita', d: 'सञ्चित', t: 'The total accumulated store of karma from countless past births ("collected"). Lives in the causal body. A portion is chosen at birth as Prarabdha; the rest waits. Can be burnt by jnana (knowledge). For moksha, Sanchita must be exhausted.', arrow: 'All the arrows in the quiver.' },
    prarabdha: { n: 'Prarabdha', d: 'प्रारब्ध', t: 'The portion of Sanchita that has begun to fructify in this life: birth, family, body and major events. Shown by the horoscope, experienced through the physical body. When Prarabdha is exhausted, the body dies.', arrow: 'The arrow already shot — it cannot be called back.' },
    kriyamana: { n: 'Kriyamana', d: 'क्रियमाण', t: 'Actions being done now with conscious intention: the field of free will (Purushartha). Results come later in this life or in future lives. Works through the subtle body.', arrow: 'The arrow now on the bow, still being aimed.' },
    agami: { n: 'Agami', d: 'आगामी', t: 'The part of Kriyamana whose fruit is reserved for future births. It adds to Sanchita and keeps the cycle of samsara going.', arrow: 'Arrows that will be shot in future.' },
  };
  const box = el(`<div class="lab"><div class="split wide-left">
    <svg viewBox="0 0 560 330" class="stage" id="k-svg" role="group" aria-label="Flow of karma">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e9b44c"/></marker></defs>
      <path id="kp1" d="M150 110 C 230 60, 300 60, 380 95" fill="none" stroke="rgba(233,180,76,.6)" stroke-width="2" marker-end="url(#ah)"/>
      <path id="kp2" d="M440 150 C 470 200, 460 240, 410 260" fill="none" stroke="rgba(233,180,76,.6)" stroke-width="2" marker-end="url(#ah)"/>
      <path id="kp3" d="M300 270 C 250 280, 230 280, 200 270" fill="none" stroke="rgba(233,180,76,.6)" stroke-width="2" marker-end="url(#ah)"/>
      <path id="kp4" d="M110 240 C 80 210, 80 180, 95 160" fill="none" stroke="rgba(233,180,76,.6)" stroke-width="2" marker-end="url(#ah)"/>
      <text x="265" y="56" fill="#a9a9c4" font-size="11" text-anchor="middle" font-family="Hanken Grotesk">a portion chosen at birth</text>
      <text x="505" y="215" fill="#a9a9c4" font-size="11" text-anchor="middle" font-family="Hanken Grotesk">response by</text><text x="505" y="229" fill="#a9a9c4" font-size="11" text-anchor="middle" font-family="Hanken Grotesk">free will</text>
      <text x="250" y="305" fill="#a9a9c4" font-size="11" text-anchor="middle" font-family="Hanken Grotesk">fruit kept for future births</text>
      <text x="40" y="205" fill="#a9a9c4" font-size="11" text-anchor="middle" font-family="Hanken Grotesk">added</text><text x="40" y="219" fill="#a9a9c4" font-size="11" text-anchor="middle" font-family="Hanken Grotesk">to store</text>
      ${[['sanchita', 100, 115, '#e9b44c', 'the store'], ['prarabdha', 430, 110, '#e8705f', 'this life'], ['kriyamana', 360, 262, '#7fcf9f', 'acting now'], ['agami', 150, 262, '#8fb2ee', 'future']].map(([k, x, y, c, s]) => `
      <g class="hot" data-k="${k}" tabindex="0"><circle class="hl" cx="${x}" cy="${y}" r="52" fill="rgba(18,25,56,.8)" stroke="${c}" stroke-width="2"/>
      <text x="${x}" y="${y - 4}" text-anchor="middle" font-size="17" fill="${c}" font-family="Tiro Devanagari Sanskrit">${NODES[k].n}</text>
      <text x="${x}" y="${y + 16}" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">${s}</text></g>`).join('')}
      <g id="k-dots"></g>
    </svg>
    <div class="detail" id="k-detail"></div></div>
    <div class="controls" id="k-ctl"></div>
  </div>`);
  b.appendChild(box);
  const show = (k) => { const v = NODES[k]; $$('#k-svg .hot', box).forEach((g) => g.classList.toggle('on', g.dataset.k === k)); $('#k-detail', box).innerHTML = `<div class="sk">${v.d}</div><h3>${v.n} karma</h3><p>${v.t}</p><p class="callout">Archer analogy: ${v.arrow}</p>`; };
  $$('#k-svg .hot', box).forEach((g) => { g.addEventListener('click', () => show(g.dataset.k)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter') show(g.dataset.k); }); });
  show('sanchita');
  // dots travelling the cycle
  const paths = ['#kp1', '#kp2', '#kp3', '#kp4'].map((s) => $(s, box)); const lens = paths.map((p) => p.getTotalLength());
  const dots = $('#k-dots', box); const N = 6; let tt = 0;
  for (let i = 0; i < N; i++) dots.appendChild(document.createElementNS(NS, 'circle')).setAttribute('r', 4);
  const place = () => { $$('circle', dots).forEach((c, i) => { const u = ((tt / 6000 + i / N) % 1) * 4; const pi = Math.floor(u), f = u - pi; const p = paths[pi].getPointAtLength(f * lens[pi]); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('fill', ['#e9b44c', '#e8705f', '#7fcf9f', '#8fb2ee'][pi]); }); };
  const L = addLoop((dt) => { tt += dt; place(); }, box); place();
  $('#k-ctl', box).appendChild(playButton(L));

  b.appendChild(el(`<div class="split even">
    <div class="prose"><h3 class="lab-title">Three ways to classify karma</h3>
      <ul><li><b>By time:</b> Sanchita (accumulated), Prarabdha (fructifying), Kriyamana (being done now), Agami (future-bound).</li>
      <li><b>By ethical nature:</b> Akarma (detached, non-binding action, liberation-oriented) vs Vikarma (unrighteous, ego-driven, intensely binding). "The difference lies not in the action but in the consciousness behind it."</li>
      <li><b>By orientation:</b> Shreyas (wisdom, long-term welfare, purifying) vs Preyas (immediate pleasure, short-term, binding).</li></ul>
      <p><b>Trividha karma</b>: karma is done by mind (Manasa — subtlest and most potent), speech (Vachika — satya, hita, mita) and body (Kayika — most visible).</p>
      <p><b>Law of karma</b>: "As you sow, so shall you reap." Every action produces a consequence; intention (bhava) shapes the result. Puṇya from good acts, papa from harmful ones. Karma means accountability, not passivity.</p></div>
    <div class="lab"><p class="lab-title">Three degrees of Prarabdha and how much remedies help</p><p class="lab-hint">Move the slider from fixed to flexible.</p>
      <input type="range" min="0" max="2" step="1" value="1" id="k-deg" aria-label="Degree of Prarabdha">
      <div class="readout" id="k-read"></div><div class="bar" style="height:10px"><i id="k-bar"></i></div><p class="small muted">Effectiveness of remedial measures and personal effort</p></div>
  </div>`));
  const deg = [
    ['Dridha (fixed)', 'Absolutely fixed: place, time and family of birth, gender, certain irreversible events.', 'Remedies cannot change the event but give mental strength and acceptance — supportive, not corrective.', 12],
    ['Dridha-Adridha (semi-fixed)', 'The event is destined, but its timing, intensity and manner can be modified.', 'Mantra, charity (dana) and disciplined effort reduce suffering and improve outcomes — modifiers of destiny.', 55],
    ['Adridha (flexible)', 'Largely modifiable: education, skills, finances and relationships.', 'Remedies and effort are highly effective because the result depends mostly on present choices.', 92],
  ];
  const r = $('#k-deg', b), upd = () => { const d = deg[+r.value]; $('#k-read', b).innerHTML = `<div><small>Degree</small><b>${d[0]}</b></div><div style="grid-column:1/-1"><small>What it covers</small>${d[1]}</div><div style="grid-column:1/-1"><small>Remedies</small>${d[2]}</div>`; $('#k-bar', b).style.width = d[3] + '%'; };
  r.addEventListener('input', upd); upd();
}

function bodies(b) {
  const B = [
    { k: 'karana', n: 'Karana Sharira', e: 'Causal body', d: 'कारण शरीर', r: 150, c: '#8fb2ee', t: 'Seed-level body carrying latent tendencies and ignorance (avidya). Stores Sanchita and Agami karma. Liberation comes when the ignorance here is dissolved by knowledge.', kosha: 'Anandamaya kosha' },
    { k: 'sukshma', n: 'Sukshma Sharira', e: 'Subtle / astral body', d: 'सूक्ष्म शरीर', r: 108, c: '#b79cf0', t: 'Mind, intellect, emotions, prana and senses. Activates karma and carries the Kriyamana karma; it is the carrier of resultant karma from life to life.', kosha: 'Pranamaya, Manomaya and Vijnanamaya koshas' },
    { k: 'sthula', n: 'Sthula Sharira', e: 'Physical / gross body', d: 'स्थूल शरीर', r: 62, c: '#e9b44c', t: 'The visible body made of the five elements. Prarabdha karma is experienced through it; it ends when Prarabdha is exhausted.', kosha: 'Annamaya kosha (food sheath)' },
  ];
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 320 320" class="stage" id="b-svg" role="group" aria-label="Three bodies">
    ${B.map((x) => `<g class="hot" data-k="${x.k}" tabindex="0"><circle class="hl" cx="160" cy="160" r="${x.r}" fill="rgba(18,25,56,.5)" stroke="${x.c}" stroke-width="2"/><text x="160" y="${160 - x.r + 22}" text-anchor="middle" font-size="13" fill="${x.c}" font-family="Hanken Grotesk">${x.e.split(' /')[0]}</text></g>`).join('')}
    <text x="160" y="166" text-anchor="middle" font-size="12" fill="#ece5d2" font-family="Hanken Grotesk">Atman</text></svg>
    <div class="detail" id="b-detail"></div></div>
    <div class="tbl-wrap"><table><thead><tr><th>Body</th><th>Nature</th><th>Karma association</th></tr></thead><tbody>
    <tr><td>Sthula (physical)</td><td>Gross, visible</td><td>Prarabdha — experienced</td></tr><tr><td>Sukshma (astral / subtle)</td><td>Mental, emotional</td><td>Kriyamana — activated</td></tr><tr><td>Karana (causal)</td><td>Seed-level</td><td>Sanchita & Agami — stored</td></tr></tbody></table></div></div>`);
  b.appendChild(box);
  const show = (k) => { const x = B.find((y) => y.k === k); $$('#b-svg .hot', box).forEach((g) => g.classList.toggle('on', g.dataset.k === k)); $('#b-detail', box).innerHTML = `<div class="sk">${x.d}</div><h3>${x.n}</h3><p class="muted">${x.e}</p><p>${x.t}</p><p class="small"><b>Koshas:</b> ${x.kosha}</p>`; };
  $$('#b-svg .hot', box).forEach((g) => g.addEventListener('click', (e) => { e.stopPropagation(); show(g.dataset.k); }));
  show('sthula');
}

function fate(b) {
  b.appendChild(el(`<div class="split even"><div class="tbl-wrap"><table><thead><tr><th>Fate (Daiva)</th><th>Free will (Purushartha)</th></tr></thead><tbody>
    <tr><td>Result of past karma</td><td>Action in the present</td></tr><tr><td>Based on Prarabdha</td><td>Based on Kriyamana</td></tr><tr><td>Largely fixed</td><td>Partially flexible</td></tr><tr><td>Determines circumstances</td><td>Determines response</td></tr><tr><td>Cannot be avoided</td><td>Ethically controllable</td></tr></tbody></table></div>
    <div class="prose"><p>Hindu philosophy rejects both absolute determinism and unlimited freedom. Liberation comes through <b>right effort within the bounds of destiny</b>.</p><p>Fate is graded (Dridha, Dridha-Adridha, Adridha), so it is not uniformly rigid. Free will cannot override Dridha karma but works meaningfully in the other two zones and decides whether suffering leads to bitterness or growth.</p><p>Astrology is <b>not against free will</b>: it gives foresight, so actions can be aligned with favourable periods and caution taken in adverse ones — like a weather forecast that lets you carry an umbrella.</p></div></div>`));
  const lab = el(`<div class="lab"><p class="lab-title">Practice: answer the June 2024 karma question</p><p class="lab-hint">"A married person remained childless throughout his life. Was it his own mistake? What choices did he have? What is the role of free will?" Reveal one step at a time.</p><ol class="steps" id="f-steps"></ol><button class="btn" id="f-next">Show next step</button></div>`);
  b.appendChild(lab);
  const steps = [
    '<b>Not a "mistake" of this life alone.</b> Childlessness that lasts a whole life points to Prarabdha karma — results of past actions now fructifying, seen in the horoscope through the 5th house, its lord and Jupiter (Putrakaraka).',
    '<b>Judge its degree.</b> If Dridha (fixed), the event will happen whatever is done. If Dridha-Adridha, timing and intensity can change. If Adridha, effort and remedies largely decide the result.',
    '<b>Choices he had (free will / Kriyamana):</b> medical treatment, adoption, remedies (Santana Gopala mantra, worship of Jupiter, charity to children), service to children and society, and acceptance with equanimity.',
    '<b>Role of free will:</b> it cannot rewrite fixed Prarabdha, but it decides his response. Adopting or serving children turns the experience into growth and creates good Agami karma for the future.',
    '<b>Conclude:</b> fate set the circumstance; free will set the response. Astrology reveals the degree of fixity so the person chooses wisely instead of blaming himself.',
  ];
  let i = 0; $('#f-next', lab).addEventListener('click', () => { if (i < steps.length) $('#f-steps', lab).appendChild(el(`<li>${steps[i++]}</li>`)); if (i === steps.length) $('#f-next', lab).disabled = true; });
}

function avatars(b) {
  const box = el(`<div><div class="facts" id="av"></div><p class="small muted">Kalki, the tenth avatar, is yet to come and belongs to no graha. Sun = Rama, Moon = Krishna. A common fill-in-the-blank: "Varaha is represented by Rahu"; "Venus represents Parashurama"; "Mars symbolises Narasimha".</p>
  <div class="lab plain"><p class="lab-title">The planetary cabinet (BPHS ch. 3)</p>
  <svg viewBox="0 0 640 210" class="stage" role="img" aria-label="Planetary cabinet"><g font-family="Hanken Grotesk" text-anchor="middle">
    ${[['Sun', 'King', 230, 40], ['Moon', 'Queen', 410, 40], ['Mercury', 'Prince', 140, 110], ['Mars', 'Commander', 320, 110], ['Jupiter', 'Minister', 500, 110], ['Venus', 'Minister', 590, 110], ['Saturn', 'Servant', 230, 180], ['Rahu', 'Army', 410, 180], ['Ketu', 'Army', 500, 180]].map(([p, r, x, y]) => `<circle cx="${x - 58}" cy="${y - 5}" r="14" fill="${PL[p].col}" opacity=".9"/><text x="${x - 58}" y="${y}" font-size="13" fill="#121938" font-weight="700">${PL[p].sym}</text><text x="${x}" y="${y - 6}" font-size="14" fill="#ece5d2">${p}</text><text x="${x}" y="${y + 11}" font-size="12" fill="#e9b44c">${r}</text>`).join('')}
  </g></svg></div></div>`);
  b.appendChild(box);
  $('#av', box).innerHTML = PORDER.map((p) => `<div><span class="k" style="color:${PL[p].col}">${PL[p].sym} ${p} — ${PL[p].s}</span><h4>${PL[p].av}</h4><p>${{ Sun: 'Ideal kingship, dharma', Moon: 'Mind, love, complete being', Mars: 'Valour, protection', Mercury: 'Intellect, discernment', Jupiter: 'Wisdom, expansion', Venus: 'Fierce discipline', Saturn: 'Tortoise — endurance', Rahu: 'Boar — raising from the depths', Ketu: 'Fish — deliverance' }[p]}</p></div>`).join('');
}

function purushartha(b) {
  const G = [['Dharma', '#e9b44c', [0, 4, 8], 'Righteous duty. Fiery signs; houses 1, 5, 9.'], ['Artha', '#7fcf9f', [1, 5, 9], 'Wealth and material security. Earthy signs; houses 2, 6, 10.'], ['Kama', '#e8705f', [2, 6, 10], 'Desire and relationships. Airy signs; houses 3, 7, 11.'], ['Moksha', '#8fb2ee', [3, 7, 11], 'Liberation. Watery signs; houses 4, 8, 12.']];
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 360 360" class="stage" id="pu-svg" role="img" aria-label="Purushartha wheel"></svg><div><div class="controls" id="pu-ctl"></div><div class="detail" id="pu-d"></div></div></div></div>`);
  b.appendChild(box);
  const draw = (sel) => {
    let s = ''; const cx = 180, cy = 180;
    for (let i = 0; i < 12; i++) {
      const g = G.find((x) => x[2].includes(i)); const a0 = (90 + i * 30) * Math.PI / 180, a1 = (90 + (i + 1) * 30) * Math.PI / 180;
      const p = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]; const [x1, y1] = p(a0, 165), [x2, y2] = p(a1, 165), [x3, y3] = p(a1, 70), [x4, y4] = p(a0, 70);
      const on = !sel || g[0] === sel; const [tx, ty] = p((a0 + a1) / 2, 118);
      s += `<path d="M${x1} ${y1} A165 165 0 0 1 ${x2} ${y2} L${x3} ${y3} A70 70 0 0 0 ${x4} ${y4}Z" fill="${g[1]}" fill-opacity="${on ? .55 : .08}" stroke="#121938" stroke-width="2"/>`;
      s += `<text x="${tx}" y="${ty - 2}" text-anchor="middle" font-size="12.5" fill="${on ? '#121938' : '#a9a9c4'}" font-weight="600" font-family="Hanken Grotesk">${SIGNS[i].n}</text><text x="${tx}" y="${ty + 13}" text-anchor="middle" font-size="10.5" fill="${on ? '#121938' : '#a9a9c4'}" font-family="Hanken Grotesk">${i + 1}</text>`;
    }
    s += `<text x="180" y="186" text-anchor="middle" font-size="20" fill="#ece5d2" font-family="Tiro Devanagari Sanskrit">${sel || 'Purushartha'}</text>`;
    $('#pu-svg', box).innerHTML = s;
    const g = G.find((x) => x[0] === sel);
    $('#pu-d', box).innerHTML = g ? `<h3 style="color:${g[1]}">${g[0]}</h3><p>${g[3]}</p><p><b>Signs:</b> ${g[2].map((i) => SIGNS[i].n).join(', ')}</p><p class="small muted">The same groups apply to houses counted from lagna, e.g. the 4th, 8th and 12th houses are Moksha sthanas.</p>` : '<p class="muted">Pick an aim of life to highlight its trine.</p>';
  };
  $('#pu-ctl', box).appendChild(segmented([['', 'All'], ...G.map((g) => [g[0], g[0]])], '', draw)); draw('');
}

function astrologer(b) {
  const Q = [['Sound knowledge of Jyotisha Shastra', 'Mastery of Siddhanta, Hora and Samhita.'], ['Accuracy in computation', 'Correct time, place, planetary positions and vargas — errors invalidate interpretation.'], ['Power of synthesis (Viveka)', 'Correlate rashi, bhava, graha, drishti and dasha rather than rely on one yoga.'], ['Knowledge of karma and free will', 'Balance Prarabdha with Purushartha; avoid fatalism.'], ['Ethical conduct', 'Truthful (satya-vadi), self-controlled (jitendriya), free from greed.'], ['Calmness and emotional balance', 'Steady mind for unbiased judgment.'], ['Compassionate communication', 'Hita-vakya: beneficial speech; avoid needless disclosure of negatives.'], ['Remedial orientation', 'Guide mantra, dana and right conduct.'], ['Humility and reverence', 'Jyotisha is daiva-chakshu, the divine eye; respect the guru-parampara.'], ['Knowledge of Desha-Kala-Patra', 'Judge place, time and person before predicting.']];
  b.appendChild(el(`<ol class="steps" style="columns:2;column-gap:30px">${Q.map(([q, d]) => `<li style="break-inside:avoid"><b>${q}</b><br><span class="muted small">${d}</span></li>`).join('')}</ol>`));
  const lab = el(`<div class="lab"><p class="lab-title">Try Desha-Kala-Patra on one planet</p><p class="lab-hint">The same yoga — a strong Mars in the 10th house — read for different places, times and people.</p>
    <div class="controls"><label class="field">Desha (place)<select id="d1"><option value="0">Industrial / defence region</option><option value="1">Rural farming village</option><option value="2">Large modern city</option></select></label>
    <label class="field">Kala (time / age)<select id="d2"><option value="0">Childhood</option><option value="1" selected>Adult, running Mars dasha</option><option value="2">Old age</option></select></label>
    <label class="field">Patra (person)<select id="d3"><option value="0">Engineering graduate</option><option value="1">Little formal education</option><option value="2">Medical student</option></select></label></div>
    <div class="detail" id="dk"></div></div>`);
  b.appendChild(lab);
  const D = [['work in the defence services, police or heavy engineering', 'own land, do farming or deal in property and cattle', 'run a technical business, real estate or a sports venture'], ['shows as courage, sports and leadership among friends — career results wait for adulthood', 'gives career rise, command and property now, because the dasha activates the yoga', 'shows as authority, land holdings and respect earned earlier rather than a new career']];
  const Pp = ['an engineer, technical officer or project head', 'a contractor, skilled mechanic or supervisor', 'a surgeon'];
  const upd = () => { const a = +$('#d1', lab).value, k = +$('#d2', lab).value, p = +$('#d3', lab).value; $('#dk', lab).innerHTML = `<p>In this <b>place</b> the native may ${D[0][a]}. In this <b>period</b> Mars ${D[1][k]}. Given the <b>person's</b> background, the result is likely as ${Pp[p]}.</p><p class="small muted">Lesson: the chart shows potential; Desha-Kala-Patra decides how it manifests. Ignoring it gives exaggerated or unrealistic predictions.</p>`; };
  $$('select', lab).forEach((s) => s.addEventListener('change', upd)); upd();
}

function history(b) {
  b.appendChild(el(`<div class="split even"><div>
    <h3 class="lab-title">Five periods in the evolution of Jyotisha</h3>
    <div class="timeline">
      <div class="tl-item"><span class="when">Apaurusheya Vedic period</span><h4>Time-reckoning for ritual</h4><p>Built on the 27 nakshatras; no birth charts. Lagadha's Vedanga Jyotisha (~1000 BCE) describes the motions of Sun and Moon.</p></div>
      <div class="tl-item"><span class="when">Puranic period</span><h4>Navagraha doctrine systematised</h4><p>Eclipses, omens and comets read for kingdoms.</p></div>
      <div class="tl-item"><span class="when">Parashara period</span><h4>Horoscopy formalised</h4><p>Bhavas, dashas, vargas and yogas — Brihat Parashara Hora Shastra. Parashara is the father of Vedic astrology.</p></div>
      <div class="tl-item"><span class="when">6th century CE</span><h4>Varahamihira period</h4><p>Encyclopaedic synthesis of Hora, Samhita, Ganita and Muhurta.</p></div>
      <div class="tl-item"><span class="when">7th–19th century CE</span><h4>Teachers' (Acharya) period</h4><p>Commentaries and specialised classics refine every branch.</p></div>
    </div></div>
    <div><div class="lab plain"><p class="lab-title">Varahamihira (c. 505–587 CE)</p><p class="small">Astronomer, mathematician and astrologer of Ujjain; one of the Navaratnas of King Vikramaditya's court. First to state the shift of the equinox (about 50.3" a year) in Pancha Siddhantika.</p>
      <ul class="small"><li><b>Brihat Jataka</b> and <b>Laghu Jataka</b> — Hora (natal)</li><li><b>Brihat Samhita</b> — Samhita: eclipses, rainfall, agriculture, architecture, gems, perfumes</li><li><b>Pancha Siddhantika</b> — Ganita: digest of five Siddhantas (Paitamaha, Vasishtha, Romaka, Paulisha, Surya)</li><li><b>Yoga Yatra</b>, <b>Vivaha Patala</b> — Muhurta</li><li>Improved Aryabhata's sine tables. His son <b>Prithuyashas</b> wrote <b>Shatpanchashika</b> (Prashna) and <b>Horasara</b>.</li></ul></div>
    <div class="lab plain"><p class="lab-title">Two techniques for dating historical events</p><ol class="small"><li><b>Precession of the equinoxes (Ayana-chalana):</b> the equinox moves about 50.29" a year (1° in ~72 years, full cycle ~25,800 years) against the fixed nakshatras, so a recorded equinox or solstice star dates the text.</li><li><b>Eclipse and planetary-position records:</b> recorded eclipses, planetary positions and the Moon's nakshatra (e.g. in the Ramayana and Mahabharata) give fixed points to compute and cross-check.</li></ol></div></div></div>`));
  const PRAV = ['Surya', 'Pitamaha', 'Vyasa', 'Vasishtha', 'Atri', 'Parashara', 'Kashyapa', 'Narada', 'Garga', 'Marichi', 'Manu', 'Angiras', 'Lomasha', 'Paulisha', 'Chyavana', 'Yavana', 'Bhrigu', 'Shaunaka'];
  const NOTE = ['Surya Siddhanta', 'Pitamaha Siddhanta; yugas', '18 Puranas & Mahabharata', 'Vasishtha Siddhanta; muhurta', 'Eclipse prediction', 'BPHS — natal framework', 'Kashyapa Samhita; mundane', 'Narada Samhita; listed the 18', 'Garga Samhita; omens', 'Siddhantic laws', 'Timing social ceremonies', 'Ritual and purification', 'Lomasha Siddhanta', 'Paulisha Siddhanta', 'Medical astrology', 'Yavana Jataka', 'Bhrigu Samhita', 'Shaunaka Hora'];
  b.appendChild(el(`<div class="lab plain"><p class="lab-title">The 18 Pravartakas of Jyotisha</p><div class="facts">${PRAV.map((p, i) => `<div><span class="k">${i + 1}</span><h4>${p}</h4><p>${NOTE[i]}</p></div>`).join('')}</div></div>`));
}

const BOOKS = [
  ['Brihat Parashara Hora Shastra', 'Parashara'], ['Brihat Jataka', 'Varahamihira'], ['Brihat Samhita', 'Varahamihira'], ['Pancha Siddhantika', 'Varahamihira'], ['Shatpanchashika', 'Prithuyashas'], ['Horasara', 'Prithuyashas'],
  ['Phaladeepika', 'Mantreshwara'], ['Jataka Parijata', 'Vaidyanatha Dikshita'], ['Saravali', 'Kalyana Varma'], ['Sarvartha Chintamani', 'Venkatesha Sharma'], ['Tajika Neelakanthi', 'Neelakantha'], ['Uttara Kalamrita', 'Kalidasa'],
  ['Chamatkara Chintamani', 'Narayana Bhatta'], ['Brahmasphuta Siddhanta', 'Brahmagupta'], ['Siddhanta Shiromani', 'Bhaskaracharya II'], ['Aryabhatiya', 'Aryabhata I'], ['Yavana Jataka', 'Sphujidhvaja'], ['Muhurta Chintamani', 'Rama Daivajna'],
  ['Prashna Marga', 'Narayanan Nambuthiri'], ['Bhavartha Ratnakara', 'Ramanuja'], ['Jataka Tattva', 'Mahadeva'], ['Grahalaghava', 'Ganesha Daivajna'], ['Jataka Bharanam', 'Dhundhiraja'], ['Jataka Paddhati', 'Shripati'],
  ['Hindu Predictive Astrology', 'Dr B. V. Raman'], ['Vedanga Jyotisha', 'Lagadha'],
];
window.BOOKS = BOOKS;
function books(b) {
  b.appendChild(el(`<div class="tbl-wrap" style="max-height:340px"><table><thead><tr><th>Text (grantha)</th><th>Author</th></tr></thead><tbody>${BOOKS.map(([t, a]) => `<tr><td>${t}</td><td>${a}</td></tr>`).join('')}</tbody></table></div>`));
  const lab = el(`<div class="lab"><p class="lab-title">Match game</p><p class="lab-hint">Pick a book, then its author. Six pairs per round.</p><div class="match" id="mg"></div><div class="controls"><span id="mg-s" class="muted small"></span><button class="btn ghost" id="mg-new">New round</button></div></div>`);
  b.appendChild(lab);
  const round = () => {
    const pairs = [...BOOKS].sort(() => Math.random() - .5).filter((p, i, arr) => arr.findIndex((q) => q[1] === p[1]) === i).slice(0, 6);
    const left = pairs.map((p) => ({ t: p[0], id: p[0] })), right = [...pairs].sort(() => Math.random() - .5).map((p) => ({ t: p[1], id: p[0] }));
    const mg = $('#mg', lab); mg.innerHTML = ''; let sel = null, done = 0, miss = 0;
    const colL = el('<div style="display:grid;gap:8px"></div>'), colR = el('<div style="display:grid;gap:8px"></div>'); mg.append(colL, colR);
    const score = () => { $('#mg-s', lab).textContent = `${done}/6 matched, ${miss} miss${miss === 1 ? '' : 'es'}`; };
    left.forEach((x) => { const bt = el(`<button type="button">${x.t}</button>`); bt.dataset.id = x.id; bt.onclick = () => { if (bt.classList.contains('ok')) return; $$('button', colL).forEach((y) => y.classList.remove('sel')); bt.classList.add('sel'); sel = bt; }; colL.appendChild(bt); });
    right.forEach((x) => { const bt = el(`<button type="button">${x.t}</button>`); bt.onclick = () => { if (!sel || bt.classList.contains('ok')) return; if (sel.dataset.id === x.id) { sel.classList.replace('sel', 'ok'); bt.classList.add('ok'); done++; sel = null; } else { miss++; bt.classList.remove('no'); void bt.offsetWidth; bt.classList.add('no'); } score(); }; colR.appendChild(bt); });
    score();
  };
  $('#mg-new', lab).onclick = round; round();
}

function science(b) {
  b.appendChild(el(`<div class="split even"><div class="prose"><h3 class="lab-title">Uses and relevance</h3><ul>
    <li><b>Personal insight:</b> temperament, strengths, weaknesses, life priorities.</li><li><b>Career and education:</b> suitable paths and favourable periods.</li>
    <li><b>Marriage and family:</b> guna milan (matching) and marriage timing.</li><li><b>Muhurta:</b> auspicious timing for marriage, business, construction, travel.</li>
    <li><b>Health (medical astrology):</b> vulnerable organs, preventive care, treatment timing.</li><li><b>Mundane:</b> politics, economic cycles, natural events.</li>
    <li><b>Agriculture:</b> sowing and harvest by lunar cycles.</li><li><b>Counselling and spiritual growth:</b> remedies, reassurance, periods for sadhana.</li></ul>
    <h3 class="lab-title">Rationale</h3><p>Rooted in karma and samsara: the chart is a "karmic balance sheet". Planets are delivery agents of karma, not physical causes; the dasha is the referee of time. "Yatha pinde tatha brahmande" — the human is a microcosm of the universe.</p></div>
    <div><div class="tbl-wrap"><table><thead><tr><th>Modern science</th><th>Astrology</th></tr></thead><tbody><tr><td>Studies matter</td><td>Studies consciousness</td></tr><tr><td>External observation</td><td>Internal and cosmic correlation</td></tr><tr><td>Physical causation</td><td>Karmic causation</td></tr><tr><td>Quantitative</td><td>Qualitative and symbolic</td></tr></tbody></table></div>
    <p class="small muted">Common ground: observation of the sky, mathematics of planetary motion, cycles (day, season, lunar phase ≈ dasha), Moon and tides. Limitation: not a closed laboratory system, so it sits with holistic sciences like psychology and sociology.</p>
    <h3 class="lab-title">Astrology as a map of the psyche</h3><div class="facts" style="grid-template-columns:1fr 1fr 1fr">${[['Sun', 'Ego, identity, will'], ['Moon', 'Mind, emotion, memory'], ['Mercury', 'Intellect, communication'], ['Venus', 'Affection, aesthetics'], ['Mars', 'Drive, aggression'], ['Jupiter', 'Wisdom, optimism'], ['Saturn', 'Fear, discipline'], ['Rahu', 'Obsession'], ['Ketu', 'Detachment']].map(([p, m]) => `<div><span class="k" style="color:${PL[p].col}">${PL[p].sym} ${p}</span><p>${m}</p></div>`).join('')}</div>
    <p class="small muted">Houses map to life areas: 1st self-image, 4th emotional security, 12th the subconscious. Moon, 12th house and Ketu show unconscious patterns (samskaras).</p></div></div>`));
}

App.register('general', (root) => buildPage(root, { key: 'general', deva: 'ज्योतिष', title: 'General Astrology', lead: 'Paper I, Part 1. The philosophy under the calculations: why Jyotish is a Vedanga, how karma flows into a horoscope, and what makes a good astrologer.', sections: SECTIONS }));
})();
