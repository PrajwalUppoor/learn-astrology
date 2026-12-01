/* The 27 nakshatras — from the ICAS predictive notes (meaning, symbol, deity, nature, body, syllables, traits, padas) */
const NAKX = [
  ['The horsemen', "Horse's head", 'Ashwini Kumaras', 'Kshipra (swift)', 'Upper foot', 'Chu Che Cho La', 'Active and always busy, keeps the home neat.\nCheerful, carefree and intelligent.\nLearned, religious and ambitious.', ['Unsteady mind', 'Religious, imbibes good qualities', 'Good counsellor, likes astrology', 'Truthful, clever, wealthy']],
  ['The bearer', 'Yoni', 'Yama', 'Ugra (fierce)', 'Lower foot', 'Li Lu Le Lo', 'Respects parents; healthy and talented.\nKeeps their word, career-minded.\nLeads groups, has changing moods.', ['Wins over opponents', 'Intelligent, respected', 'Good stamina, haughty', 'Strong, easily provoked']],
  ['To cut', 'Knife or spear', 'Agni', 'Mishra (mixed)', 'Head', 'A I U E', 'A commander and fighter with a glow of power.\nClever in trade, honoured by government.\nEducated, famous and a clever speaker.', ['Kind to animals, knowledgeable', 'Loses self-control easily', 'Lazy, short temper', 'Pensive, humble']],
  ['The radiant one', 'Cart', 'Brahma (Prajapati)', 'Sthira (fixed)', 'Forehead', 'O Va Vi Vu', 'Fond of fine dress, handsome and well-spoken.\nAffectionate to the spouse.\nFamous, wealthy and charitable.', ['Good appearance, roams', 'Speaks well, honest', 'Loves songs, happy', 'Grateful, known to many']],
  ["The deer's head", "Deer's head", 'Soma', 'Mridu (soft)', 'Eyebrows', 'Ve Vo Ka Ke', 'Quick to learn, with a creative nature.\nLikes music, drama and travel.\nSincere, and expects sincerity back.', ['Short temper, rich', 'Mild temper, envious', 'Jovial, intelligent', 'Clever, passionate']],
  ['The moist one', 'Teardrop', 'Rudra', 'Tikshna (sharp)', 'Eyes', 'Ku Gha Ng Chha', 'Strong and brave; stays cool in hardship.\nOften works with travel or foreign places.\nProne to anger and litigation.', ['Good heart, intelligent', 'Tactful, talkative', 'Poor health, anger', 'Loses temper']],
  ['Return of the light', 'Bow and quiver', 'Aditi', 'Chara (movable)', 'Nose', 'Ke Ko Ha Hi', 'Renewal and restoration.\nGood-natured, cultured and helpful.\nMeets both failure and success; truthful.', ['Pleasure-loving, quick temper', 'Religious, nice manners', 'Long life, roams', 'Does good acts, speaks well']],
  ['The nourisher', "Cow's udder", 'Brihaspati', 'Kshipra (swift)', 'Face', 'Hu He Ho Da', 'Nourishment and inner growth.\nHealthy, intelligent and popular.\nLearned, charitable, meditative.', ['Intelligent, charitable', 'Preaches, rich', 'Clever, loved by kin', 'Easily provoked']],
  ['The embrace', 'Serpent', 'Nagas', 'Tikshna (sharp)', 'Ears', 'Di Du De Do', 'A born wanderer, adventurous and fearless.\nLoves music and art; protects parents.\nForms a gandanta at the end of Cancer.', ['Rich, jovial', 'Respects religion', 'Slow in action', 'Wanting in health']],
  ['The mighty', 'Throne', 'Pitris (ancestors)', 'Ugra (fierce)', 'Lips and chin', 'Ma Mi Mu Me', 'Proud, famous and law-abiding.\nMagnetic appearance, charitable, likes pilgrimage.\nOften fails at reckless independent business.', ['Eats well, knows people', 'Wastes money', 'Strong, grasping', 'Sweet speech']],
  ['The first reddish one', 'Front legs of a bed', 'Bhaga', 'Ugra (fierce)', 'Right hand', 'Mo Ta Ti Tu', 'Union, rest and pleasure.\nAttractive, with a sweet voice.\nLearned, wealthy, good at crafts.', ['Merchant, courageous', 'Lover of plants', 'Respected, amiable', 'Sad appearance']],
  ['The latter reddish one', 'Back legs of a bed', 'Aryaman', 'Sthira (fixed)', 'Left hand', 'Te To Pa Pi', 'Strong, kind-hearted and patient.\nAmbitious and popular; leads a princely life.\nKeeps family traditions.', ['Pleasing talk, rich', 'Unsteady mind', 'Faithful, knowledgeable', 'Ungrateful']],
  ['The hand', 'Hand or fist', 'Savitr', 'Kshipra (swift)', 'Fingers', 'Pu Sha Na Tha', 'Skilled, tactful and clever.\nA natural diplomat with business sense.\nWealth comes later in life.', ['Short tempered', 'Likes dance and song', 'Business-minded', 'Liked by mother, good status']],
  ['The bright one', 'Bright jewel', 'Vishwakarma', 'Mridu (soft)', 'Neck', 'Pe Po Ra Ri', 'Looks younger than their age.\nIntelligent and sharp in politics.\nTalented in learning; gains through trade.', ['Strong, roams', 'Likes comforts', 'Courageous, famous', 'Brave, overcomes enemies']],
  ['The independent one', 'Shoot of a plant', 'Vayu', 'Chara (movable)', 'Chest', 'Ru Re Ro Ta', 'Beautiful, jolly and hard-working.\nStrong drive for financial success.\nSoft-spoken; a natural trader.', ['Good speaker, courageous', 'Truthful', 'Famous, harsh', 'Likes beautiful things']],
  ['Branching out', 'Triumphal arch', 'Indragni', 'Mishra (mixed)', 'Breasts', 'Ti Tu Te To', 'Religious and philosophical.\nA convincing speaker who trusts God.\nCan be quarrelsome and unstable.', ['Envious in business', 'Boasts', 'Happy', 'Good brain, artistic']],
  ['Following Radha', 'Lotus', 'Mitra', 'Mridu (soft)', 'Stomach', 'Na Ni Nu Ne', 'Honourable, enthusiastic, skilled in many arts.\nTravels abroad and keeps promises.\nFaces obstacles but acquires property.', ['Truthful, scriptural', 'Esteemed, lucky', 'Educated, humorous', 'Timid']],
  ['The eldest', 'Umbrella or earring', 'Indra', 'Tikshna (sharp)', 'Reproductive organs', 'No Ya Yi Yu', 'Brave, rich, a fearless orator.\nQuick to anger; organises well.\nForms a gandanta at the end of Scorpio.', ['Arrogant, humorous', 'Likes songs, clean', 'Bad temper', 'Fights']],
  ['The root', 'Bunch of roots', 'Nirriti', 'Tikshna (sharp)', 'Hips and thighs', 'Ye Yo Bha Bhi', 'Goes to the root of things.\nPhilosophical, independent and wise.\nSlow, steady and financially successful.', ['Arrogant', 'Educated, strong', 'Passionate', 'Well built, conquers']],
  ['The first unconquered', 'Elephant tusk or fan', 'Apah (waters)', 'Ugra (fierce)', 'Back', 'Bhu Dha Pha Dha', 'Proud and convincing; sways the masses.\nCharitable and truthful.\nHappy in married life.', ['Esteemed, brave', 'Sickly', 'Rich, clean', 'Brave, truthful']],
  ['The latter unconquered', 'Elephant tusk or small bed', 'Vishvedevas', 'Sthira (fixed)', 'Waist', 'Bhe Bho Ja Ji', 'Intense and driven.\nReaches the summit of power with others\' support.\nPersistent when interested, lazy when not.', ['Charitable, broad-minded', 'Tactful, arrogant', 'Boasting', 'Business, wealthy']],
  ['To hear', 'Ear or three footprints', 'Vishnu', 'Chara (movable)', 'Genitals', 'Khi Khu Khe Kho', 'Learned in scriptures, analytical.\nEconomical and popular.\nGood family and a comfortable life.', ['Clever, virtuous', 'Does not spend', 'Rich, passionate', 'Charitable']],
  ['The wealthiest', 'Drum or flute', 'Vasus', 'Chara (movable)', 'Anus', 'Ga Gi Gu Ge', 'Practical, rich and bold.\nFond of arts and music.\nThinks before spending; rises at work.', ['Unscrupulous', 'Quarrels', 'Truthful, proud', 'Rich, harsh']],
  ['A hundred physicians', 'Empty circle', 'Varuna', 'Chara (movable)', 'Right thigh', 'Go Sa Si Su', 'Principled and straightforward.\nSuited to science or research.\nChangeable and fond of roaming.', ['Liberal, happy', 'Easily provoked', 'Noble acts, rich', 'Clever worker']],
  ['The first blessed feet', 'Swords or front legs of a cot', 'Aja Ekapada', 'Ugra (fierce)', 'Left thigh', 'Se So Da Di', 'Sacrifices for a higher cause.\nIntelligent risk-taker and fine orator.\nDutiful and wealthy.', ['Healthy, likes spouse', 'Pious, strong-willed', 'Honoured, composes songs', 'Truthful, miserly']],
  ['The latter blessed feet', 'Twins or back legs of a cot', 'Ahir Budhnya', 'Sthira (fixed)', 'Knee', 'Du Tha Jha Na', 'Virtuous, loving and disciplined.\nMakes a fortune away from the birthplace.\nMarital bliss and good children.', ['Popular, unsteady mind', 'Clever, good qualities', 'Respects religion', 'Likes songs']],
  ['The prosperous', 'Fish or drum', 'Pushan', 'Mridu (soft)', 'Ankles', 'De Do Cha Chi', 'Amicable, sharp and God-fearing.\nEarns by just means; good with relatives.\nForms a gandanta at the end of Pisces.', ['Joyous, clever', 'Short temper, debts', 'Bad manners', 'Truthful, wins']],
].map(([meaning, symbol, deity, nature, body, syl, traits, padas], i) => ({ ...NAK[i], i, meaning, symbol, deity2: deity, nature, body, syl, traits, padas }));
window.NAKX = NAKX;

/* Predictive page: nakshatra explorer */
window.renderNakExplorer = (b) => {
  const box = el(`<div class="lab"><div class="split"><svg viewBox="0 0 360 360" class="stage" id="nx-svg" role="group" aria-label="The 27 nakshatras"></svg><div class="detail" id="nx-d"></div></div>
    <div class="controls" id="nx-ctl"></div></div>`);
  b.appendChild(box);
  let cur = 0, natureFilter = '';
  const C = 180; const P = (a, r) => [C + r * Math.cos(a * Math.PI / 180), C - r * Math.sin(a * Math.PI / 180)];
  const draw = () => {
    let s = '';
    NAKX.forEach((n, i) => {
      const a0 = 90 - i * NAKSPAN, a1 = a0 - NAKSPAN; const [x1, y1] = P(a0, 172), [x2, y2] = P(a1, 172), [x3, y3] = P(a1, 118), [x4, y4] = P(a0, 118);
      const dim = natureFilter && !n.nature.startsWith(natureFilter); const on = i === cur;
      s += `<g class="hot ${on ? 'on' : ''}" data-i="${i}" tabindex="0"><path class="hl" d="M${x1} ${y1} A172 172 0 0 1 ${x2} ${y2} L${x3} ${y3} A118 118 0 0 0 ${x4} ${y4}Z" fill="${PL[n.lord].col}" fill-opacity="${on ? .9 : dim ? .05 : .28}" stroke="#121938" stroke-width="1.5"/>`;
      const [tx, ty] = P(a0 - NAKSPAN / 2, 145); s += `<text x="${tx}" y="${ty + 3}" text-anchor="middle" font-size="8" fill="${on ? '#121938' : dim ? '#555b7e' : '#ece5d2'}" font-weight="${on ? 700 : 400}" font-family="Hanken Grotesk">${n.n.split(' ').map((w) => w.slice(0, 4)).join(' ')}</text></g>`;
    });
    for (let i = 0; i < 12; i++) { const [x1, y1] = P(90 - i * 30, 118), [x2, y2] = P(90 - i * 30, 104); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e9b44c"/>`; const [tx, ty] = P(90 - i * 30 - 15, 94); s += `<text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="11" fill="#e9b44c" font-family="Tiro Devanagari Sanskrit">${SIGNS[i].d}</text>`; }
    const n = NAKX[cur]; s += `<text x="${C}" y="${C - 4}" text-anchor="middle" font-size="17" fill="#ece5d2" font-family="Tiro Devanagari Sanskrit">${n.n}</text><text x="${C}" y="${C + 16}" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk">${n.symbol}</text>`;
    $('#nx-svg', box).innerHTML = s;
    $$('#nx-svg .hot', box).forEach((g) => { g.onclick = () => { cur = +g.dataset.i; draw(); }; g.onkeydown = (e) => { if (e.key === 'Enter') { cur = +g.dataset.i; draw(); } }; });
    $('#nx-d', box).innerHTML = `<div class="sk">${n.i + 1} of 27 — ${n.meaning}</div><h3>${n.n}</h3><dl>
      <dt>Span</dt><dd>${fmtLon(n.i * NAKSPAN)} – ${fmtLon((n.i + 1) * NAKSPAN - 1e-6)}</dd><dt>Lord · dasha</dt><dd>${n.lord} · ${PL[n.lord].dasha} years</dd><dt>Deity</dt><dd>${n.deity2}</dd><dt>Symbol</dt><dd>${n.symbol}</dd><dt>Nature</dt><dd>${n.nature}</dd><dt>Body part</dt><dd>${n.body}</dd><dt>Pada syllables</dt><dd>${n.syl}</dd></dl>
      <p style="white-space:pre-line;margin:12px 0 6px">${n.traits}</p><ol class="small" style="padding-left:1.2em;margin:0">${n.padas.map((p, k) => `<li>Pada ${k + 1}: ${p}</li>`).join('')}</ol>`;
  };
  $('#nx-ctl', box).appendChild(segmented([['', 'All natures'], ['Kshipra', 'Kshipra'], ['Mridu', 'Mridu'], ['Sthira', 'Sthira'], ['Chara', 'Chara'], ['Ugra', 'Ugra'], ['Tikshna', 'Tikshna'], ['Mishra', 'Mishra']], '', (v) => { natureFilter = v; draw(); }));
  draw();
  b.appendChild(el(`<div class="facts">
    <div><span class="k">Span</span><p>27 × 13°20′ — about the Moon's travel in a day. 4 padas of 3°20′; 9 padas in every sign.</p></div>
    <div><span class="k">Gandanta</span><p>Where a water sign ends and a fire sign begins, the sign and nakshatra end together: end of Cancer (Ashlesha), Scorpio (Jyeshtha) and Pisces (Revati). Sensitive points. (The notes also mention Sagittarius, but its end falls inside Uttara Ashadha.)</p></div>
    <div><span class="k">Abhijit</span><p>The 28th nakshatra, 276°40′–280°53′20″ (last pada of Uttara Ashadha + first 1/15 of Shravana). Most auspicious; used in muhurta.</p></div>
    <div><span class="k">Janma nakshatra</span><p>The Moon's nakshatra at birth. Used in marriage matching and pujas; children were named with its pada syllable.</p></div></div>`));
};
