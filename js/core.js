/* =========================================================
   Praveena — core data, astro maths, chart drawing, router
   Knowledge drawn from ICAS Jyotish Praveena notes.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';

/* ---------------- data ---------------- */
const SIGNS = [
  { n: 'Aries', s: 'Mesha', d: 'मेष', sym: '♈', lord: 'Mars', el: 'Fire', mod: 'Movable', sex: 'Odd / Male', rise: 'Prishtodaya', varna: 'Kshatriya', dir: 'East', body: 'Head', guna: 'Rajasik', limbs: 'Chatushpada (quadruped)', strong: 'Night', traits: 'Ambitious, energetic, independent, impulsive; leader who starts things.' },
  { n: 'Taurus', s: 'Vrishabha', d: 'वृषभ', sym: '♉', lord: 'Venus', el: 'Earth', mod: 'Fixed', sex: 'Even / Female', rise: 'Prishtodaya', varna: 'Vaishya', dir: 'South', body: 'Face, throat, neck', guna: 'Tamasik', limbs: 'Chatushpada (quadruped)', strong: 'Night', traits: 'Patient, steady, sensual, fond of comfort and wealth; can be stubborn.' },
  { n: 'Gemini', s: 'Mithuna', d: 'मिथुन', sym: '♊', lord: 'Mercury', el: 'Air', mod: 'Dual', sex: 'Odd / Male', rise: 'Shirshodaya', varna: 'Shudra', dir: 'West', body: 'Shoulders, arms, hands', guna: 'Satvik', limbs: 'Nara (biped)', strong: 'Day', traits: 'Communicative, curious, witty, versatile; restless mind.' },
  { n: 'Cancer', s: 'Karka / Kataka', d: 'कर्क', sym: '♋', lord: 'Moon', el: 'Water', mod: 'Movable', sex: 'Even / Female', rise: 'Prishtodaya', varna: 'Brahmin', dir: 'North', body: 'Chest, heart, breasts', guna: 'Rajasik', limbs: 'Jalachara (aquatic)', strong: 'Night', traits: 'Emotional, nurturing, home-loving, sensitive; moody.' },
  { n: 'Leo', s: 'Simha', d: 'सिंह', sym: '♌', lord: 'Sun', el: 'Fire', mod: 'Fixed', sex: 'Odd / Male', rise: 'Shirshodaya', varna: 'Kshatriya', dir: 'East', body: 'Stomach, upper belly', guna: 'Tamasik', limbs: 'Chatushpada (quadruped)', strong: 'Day', traits: 'Royal, proud, generous, authoritative, dignified; seeks recognition.' },
  { n: 'Virgo', s: 'Kanya', d: 'कन्या', sym: '♍', lord: 'Mercury', el: 'Earth', mod: 'Dual', sex: 'Even / Female', rise: 'Shirshodaya', varna: 'Vaishya', dir: 'South', body: 'Waist, intestines', guna: 'Satvik', limbs: 'Nara (biped)', strong: 'Day', traits: 'Analytical, discriminating, service-minded, methodical; critical.' },
  { n: 'Libra', s: 'Tula', d: 'तुला', sym: '♎', lord: 'Venus', el: 'Air', mod: 'Movable', sex: 'Odd / Male', rise: 'Shirshodaya', varna: 'Shudra', dir: 'West', body: 'Lower abdomen, kidneys', guna: 'Rajasik', limbs: 'Nara (biped)', strong: 'Day', traits: 'Balanced, fair, diplomatic, artistic; trade and partnership.' },
  { n: 'Scorpio', s: 'Vrischika', d: 'वृश्चिक', sym: '♏', lord: 'Mars', el: 'Water', mod: 'Fixed', sex: 'Even / Female', rise: 'Shirshodaya', varna: 'Brahmin', dir: 'North', body: 'Private parts', guna: 'Tamasik', limbs: 'Keeta (insect)', strong: 'Day', traits: 'Intense, secretive, determined, research-minded; sharp tongue.' },
  { n: 'Sagittarius', s: 'Dhanus', d: 'धनु', sym: '♐', lord: 'Jupiter', el: 'Fire', mod: 'Dual', sex: 'Odd / Male', rise: 'Prishtodaya', varna: 'Kshatriya', dir: 'East', body: 'Thighs, hips', guna: 'Satvik', limbs: 'Nara (1st half) / Chatushpada (2nd half)', strong: 'Night', traits: 'Righteous, optimistic, philosophical, fond of travel and teaching.' },
  { n: 'Capricorn', s: 'Makara', d: 'मकर', sym: '♑', lord: 'Saturn', el: 'Earth', mod: 'Movable', sex: 'Even / Female', rise: 'Prishtodaya', varna: 'Vaishya', dir: 'South', body: 'Knees', guna: 'Rajasik', limbs: 'Chatushpada (1st half) / Jalachara (2nd half)', strong: 'Night', traits: 'Practical, disciplined, ambitious, hard-working; slow but sure.' },
  { n: 'Aquarius', s: 'Kumbha', d: 'कुम्भ', sym: '♒', lord: 'Saturn (co-ruler Rahu)', el: 'Air', mod: 'Fixed', sex: 'Odd / Male', rise: 'Shirshodaya', varna: 'Shudra', dir: 'West', body: 'Calves, ankles', guna: 'Tamasik', limbs: 'Nara (biped)', strong: 'Day', traits: 'Humanitarian, philosophical, unconventional, research-minded, reserved.' },
  { n: 'Pisces', s: 'Meena', d: 'मीन', sym: '♓', lord: 'Jupiter (co-ruler Ketu)', el: 'Water', mod: 'Dual', sex: 'Even / Female', rise: 'Ubhayodaya', varna: 'Brahmin', dir: 'North', body: 'Feet', guna: 'Satvik', limbs: 'Jalachara (aquatic)', strong: 'Both', traits: 'Compassionate, intuitive, spiritual, imaginative; can be escapist.' },
];
const SIGN_LORD = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];

const PL = {
  Sun: { a: 'Su', s: 'Surya', sym: '☉', col: '#f2b84b', ex: [0, 10], deb: [6, 10], mt: [4, 0, 20], own: [4], nat: 'Mild malefic', cab: 'King (Raja)', av: 'Rama', guna: 'Satvik', tat: 'Fire', sex: 'Male', varna: 'Kshatriya', dir: 'East', gem: 'Ruby', metal: 'Gold', dasha: 6, comb: null, dig: 10, kar: 'Soul, father, government, authority, health, bones, eyes (right), willpower, royalty, east.' },
  Moon: { a: 'Mo', s: 'Chandra', sym: '☽', col: '#dfe6f5', ex: [1, 3], deb: [7, 3], mt: [1, 4, 30], own: [3], nat: 'Benefic when waxing', cab: 'Queen (Rani)', av: 'Krishna', guna: 'Satvik', tat: 'Water', sex: 'Female', varna: 'Vaishya', dir: 'North-west', gem: 'Pearl', metal: 'Silver', dasha: 10, comb: 12, dig: 4, kar: 'Mind, mother, emotions, liquids, travel, public, left eye, breasts, taste. Janma rashi & nakshatra.' },
  Mars: { a: 'Ma', s: 'Mangala / Kuja', sym: '♂', col: '#ef6b5a', ex: [9, 28], deb: [3, 28], mt: [0, 0, 12], own: [0, 7], nat: 'Malefic', cab: 'Commander (Senapati)', av: 'Narasimha', guna: 'Tamasik', tat: 'Fire', sex: 'Male', varna: 'Kshatriya', dir: 'South', gem: 'Red coral', metal: 'Copper', dasha: 7, comb: 17, dig: 10, kar: 'Courage, younger siblings, land, police & army, surgery, engineering, energy, blood, accidents.' },
  Mercury: { a: 'Me', s: 'Budha', sym: '☿', col: '#7fcf9f', ex: [5, 15], deb: [11, 15], mt: [5, 16, 20], own: [2, 5], nat: 'Benefic (malefic when with malefics)', cab: 'Prince (Yuvaraja)', av: 'Buddha', guna: 'Rajasik', tat: 'Earth', sex: 'Neuter', varna: 'Vaishya', dir: 'North', gem: 'Emerald', metal: 'Bronze', dasha: 17, comb: 14, dig: 1, kar: 'Speech, intellect, business, writing, maths, maternal uncle, skin, nerves, education.' },
  Jupiter: { a: 'Ju', s: 'Guru / Brihaspati', sym: '♃', col: '#f5d37a', ex: [3, 5], deb: [9, 5], mt: [8, 0, 10], own: [8, 11], nat: 'Benefic', cab: 'Minister (Mantri)', av: 'Vamana', guna: 'Satvik', tat: 'Ether', sex: 'Male', varna: 'Brahmin', dir: 'North-east', gem: 'Yellow sapphire', metal: 'Gold', dasha: 16, comb: 11, dig: 1, kar: 'Wisdom, children (Putrakaraka), guru, dharma, wealth, husband (female chart), liver, fat, expansion.' },
  Venus: { a: 'Ve', s: 'Shukra', sym: '♀', col: '#f3a9d0', ex: [11, 27], deb: [5, 27], mt: [6, 0, 15], own: [1, 6], nat: 'Benefic', cab: 'Minister (Mantri)', av: 'Parashurama', guna: 'Rajasik', tat: 'Water', sex: 'Female', varna: 'Brahmin', dir: 'South-east', gem: 'Diamond', metal: 'Silver', dasha: 20, comb: 10, dig: 4, kar: 'Spouse, marriage, love, arts, luxury, vehicles, beauty, semen, comforts.' },
  Saturn: { a: 'Sa', s: 'Shani', sym: '♄', col: '#9db1ff', ex: [6, 20], deb: [0, 20], mt: [10, 0, 20], own: [9, 10], nat: 'Malefic', cab: 'Servant (Bhritya)', av: 'Kurma', guna: 'Tamasik', tat: 'Air', sex: 'Neuter', varna: 'Shudra', dir: 'West', gem: 'Blue sapphire', metal: 'Iron', dasha: 19, comb: 15, dig: 7, kar: 'Longevity, sorrow, delay, discipline, servants, labour, old age, chronic disease, karma.' },
  Rahu: { a: 'Ra', s: 'Rahu', sym: '☊', col: '#b79cf0', ex: null, deb: null, mt: null, own: [], nat: 'Malefic', cab: 'Army (Sena)', av: 'Varaha', guna: 'Tamasik', tat: 'Air', sex: 'Neuter', varna: 'Avarna', dir: 'South-west', gem: 'Hessonite (Gomed)', metal: 'Lead', dasha: 18, comb: null, dig: null, kar: 'Obsession, foreign lands, paternal grandfather, illusion, poison, sudden events, technology.' },
  Ketu: { a: 'Ke', s: 'Ketu', sym: '☋', col: '#c9a37a', ex: null, deb: null, mt: null, own: [], nat: 'Malefic', cab: 'Army (Sena)', av: 'Matsya', guna: 'Tamasik', tat: 'Fire', sex: 'Neuter', varna: 'Avarna', dir: '—', gem: "Cat's eye", metal: '—', dasha: 7, comb: null, dig: null, kar: 'Moksha (Mokshakaraka), detachment, spirituality, grandparents (maternal), technical skills, sudden loss.' },
};
const PORDER = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
const NATREL = {
  Sun: { F: ['Moon', 'Mars', 'Jupiter'], N: ['Mercury'], E: ['Venus', 'Saturn'] },
  Moon: { F: ['Sun', 'Mercury'], N: ['Mars', 'Jupiter', 'Venus', 'Saturn'], E: [] },
  Mars: { F: ['Sun', 'Moon', 'Jupiter'], N: ['Venus', 'Saturn'], E: ['Mercury'] },
  Mercury: { F: ['Sun', 'Venus'], N: ['Mars', 'Jupiter', 'Saturn'], E: ['Moon'] },
  Jupiter: { F: ['Sun', 'Moon', 'Mars'], N: ['Saturn'], E: ['Mercury', 'Venus'] },
  Venus: { F: ['Mercury', 'Saturn'], N: ['Mars', 'Jupiter'], E: ['Sun', 'Moon'] },
  Saturn: { F: ['Mercury', 'Venus'], N: ['Jupiter'], E: ['Sun', 'Moon', 'Mars'] },
};
function natRel(a, b) { const r = NATREL[a]; if (!r) return null; if (r.F.includes(b)) return 'F'; if (r.E.includes(b)) return 'E'; return 'N'; }

const NAK = [
  ['Ashwini', 'Ketu', 'Ashwini Kumaras'], ['Bharani', 'Venus', 'Yama'], ['Krittika', 'Sun', 'Agni'], ['Rohini', 'Moon', 'Brahma'], ['Mrigashira', 'Mars', 'Soma'], ['Ardra', 'Rahu', 'Rudra'], ['Punarvasu', 'Jupiter', 'Aditi'], ['Pushya', 'Saturn', 'Brihaspati'], ['Ashlesha', 'Mercury', 'Sarpas'],
  ['Magha', 'Ketu', 'Pitris'], ['Purva Phalguni', 'Venus', 'Bhaga'], ['Uttara Phalguni', 'Sun', 'Aryaman'], ['Hasta', 'Moon', 'Savitr'], ['Chitra', 'Mars', 'Tvashtr'], ['Swati', 'Rahu', 'Vayu'], ['Vishakha', 'Jupiter', 'Indra-Agni'], ['Anuradha', 'Saturn', 'Mitra'], ['Jyeshtha', 'Mercury', 'Indra'],
  ['Moola', 'Ketu', 'Nirriti'], ['Purva Ashadha', 'Venus', 'Apas'], ['Uttara Ashadha', 'Sun', 'Vishvedevas'], ['Shravana', 'Moon', 'Vishnu'], ['Dhanishta', 'Mars', 'Vasus'], ['Shatabhisha', 'Rahu', 'Varuna'], ['Purva Bhadrapada', 'Jupiter', 'Aja Ekapada'], ['Uttara Bhadrapada', 'Saturn', 'Ahir Budhnya'], ['Revati', 'Mercury', 'Pushan'],
].map(([n, lord, deity]) => ({ n, lord, deity }));
const DASHA_ORDER = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
const TITHI = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
const YOGAS = ['Vishkumbha', 'Preeti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shoola', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'];
const KARANA_MOV = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEK_LORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
const CHALDEAN = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];

/* ---------------- maths helpers ---------------- */
const norm = (x) => ((x % 360) + 360) % 360;
const signOf = (l) => Math.floor(norm(l) / 30);
const degIn = (l) => norm(l) % 30;
const NAKSPAN = 40 / 3;
function dms(d, withSec = false) {
  const neg = d < 0; d = Math.abs(d);
  let D = Math.floor(d), m = (d - D) * 60, M = Math.floor(m), S = Math.round((m - M) * 60);
  if (!withSec) { M = Math.round(m); if (M === 60) { D++; M = 0; } return `${neg ? '-' : ''}${D}°${String(M).padStart(2, '0')}'`; }
  if (S === 60) { M++; S = 0; } if (M === 60) { D++; M = 0; }
  return `${neg ? '-' : ''}${D}°${String(M).padStart(2, '0')}'${String(S).padStart(2, '0')}"`;
}
const fmtLon = (l, sec) => `${SIGNS[signOf(l)].n} ${dms(degIn(l), sec)}`;
const fmtSLon = (l) => `${signOf(l)}s ${dms(degIn(l))}`;
function hms(mins, withSec = true) { // minutes -> h:mm:ss
  const neg = mins < 0; mins = Math.abs(mins);
  let tot = Math.round(mins * 60); const h = Math.floor(tot / 3600); tot -= h * 3600; const m = Math.floor(tot / 60); const s = tot - m * 60;
  return `${neg ? '-' : ''}${h}h ${String(m).padStart(2, '0')}m${withSec ? ' ' + String(s).padStart(2, '0') + 's' : ''}`;
}
function clock(mins) { // minutes since midnight -> hh:mm:ss
  mins = ((mins % 1440) + 1440) % 1440; let tot = Math.round(mins * 60);
  const h = Math.floor(tot / 3600); tot -= h * 3600; const m = Math.floor(tot / 60); const s = tot - m * 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
function parseClock(str) { const [h, m, s] = String(str).split(':').map(Number); return (h || 0) * 60 + (m || 0) + (s || 0) / 60; }

function nakOf(l) { const n = norm(l) / NAKSPAN; const i = Math.floor(n); const f = n - i; return { i, ...NAK[i], pada: Math.floor(f * 4) + 1, frac: f, start: i * NAKSPAN }; }
function tithiOf(sun, moon) {
  const d = norm(moon - sun); const t = Math.floor(d / 12) + 1;
  const paksha = t <= 15 ? 'Shukla' : 'Krishna';
  const name = t === 15 ? 'Purnima' : t === 30 ? 'Amavasya' : TITHI[(t - 1) % 15];
  return { t, d, paksha, name, inPaksha: ((t - 1) % 15) + 1, left: 12 - (d % 12) };
}
function yogaOf(sun, moon) { const s = norm(sun + moon); const i = Math.floor(s / NAKSPAN); return { i, name: YOGAS[i], sum: sun + moon, s }; }
function karanaOf(sun, moon) {
  const d = norm(moon - sun); const k = Math.floor(d / 6) + 1;
  const name = k === 1 ? 'Kimstughna' : k >= 58 ? ['Shakuni', 'Chatushpada', 'Naga'][k - 58] : KARANA_MOV[(k - 2) % 7];
  return { k, name, fixed: k === 1 || k >= 58 };
}
const isOdd = (s) => s % 2 === 0; // Aries (0) is odd
const modOf = (s) => ['Movable', 'Fixed', 'Dual'][s % 3];

/* ---------------- divisional charts ---------------- */
const VARGAS = {
  D1: { name: 'Rashi', use: 'Whole life', f: (l) => signOf(l), how: () => 'Sign as in the birth chart.' },
  D2: { name: 'Hora', use: 'Wealth', f: (l) => { const s = signOf(l), d = degIn(l); return isOdd(s) ? (d < 15 ? 4 : 3) : (d < 15 ? 3 : 4); }, how: (l) => { const s = signOf(l), d = degIn(l); return `${isOdd(s) ? 'Odd' : 'Even'} sign, ${d < 15 ? 'first' : 'second'} 15° → ${(isOdd(s) === (d < 15)) ? "Sun's hora (Leo)" : "Moon's hora (Cancer)"}`; } },
  D3: { name: 'Drekkana', use: 'Siblings', f: (l) => (signOf(l) + [0, 4, 8][Math.floor(degIn(l) / 10)]) % 12, how: (l) => { const p = Math.floor(degIn(l) / 10); return `Drekkana ${p + 1} of 3 (10° each) → ${['same sign', '5th sign', '9th sign'][p]} from ${SIGNS[signOf(l)].n}`; } },
  D4: { name: 'Chaturthamsha', use: 'Property, fortune', f: (l) => (signOf(l) + [0, 3, 6, 9][Math.floor(degIn(l) / 7.5)]) % 12, how: (l) => { const p = Math.floor(degIn(l) / 7.5); return `Part ${p + 1} of 4 (7°30') → ${['same', '4th', '7th', '10th'][p]} sign from ${SIGNS[signOf(l)].n}`; } },
  D7: { name: 'Saptamsha', use: 'Progeny', f: (l) => { const s = signOf(l), p = Math.floor(degIn(l) / (30 / 7)); return (s + (isOdd(s) ? 0 : 6) + p) % 12; }, how: (l) => { const s = signOf(l), p = Math.floor(degIn(l) / (30 / 7)); return `Part ${p + 1} of 7 (4°17'08") in ${isOdd(s) ? 'odd sign → count from the same sign' : 'even sign → count from the 7th sign'}`; } },
  D9: { name: 'Navamsha', use: 'Spouse, strength of planets', f: (l) => Math.floor(norm(l) / (10 / 3)) % 12, how: (l) => { const s = signOf(l), p = Math.floor(degIn(l) / (10 / 3)); const start = ['same sign', '9th sign', '5th sign'][s % 3]; return `Navamsha ${p + 1} of 9 (3°20') in a ${modOf(s).toLowerCase()} sign → count ${p + 1} from the ${start}`; } },
  D10: { name: 'Dashamsha', use: 'Career, honour', f: (l) => { const s = signOf(l), p = Math.floor(degIn(l) / 3); return (s + (isOdd(s) ? 0 : 8) + p) % 12; }, how: (l) => { const s = signOf(l), p = Math.floor(degIn(l) / 3); return `Part ${p + 1} of 10 (3°) in ${isOdd(s) ? 'odd sign → count from the same sign' : 'even sign → count from the 9th sign'}`; } },
  D12: { name: 'Dwadashamsha', use: 'Parents', f: (l) => (signOf(l) + Math.floor(degIn(l) / 2.5)) % 12, how: (l) => `Part ${Math.floor(degIn(l) / 2.5) + 1} of 12 (2°30') → count from the same sign` },
  D16: { name: 'Shodashamsha', use: 'Vehicles, comforts', f: (l) => { const s = signOf(l); return ([0, 4, 8][s % 3] + Math.floor(degIn(l) / (30 / 16))) % 12; }, how: (l) => { const s = signOf(l); return `Part ${Math.floor(degIn(l) / (30 / 16)) + 1} of 16 (1°52'30") — ${modOf(s).toLowerCase()} sign counts from ${['Aries', 'Leo', 'Sagittarius'][s % 3]}`; } },
  D30: { name: 'Trimshamsha', use: 'Misfortunes (arishta)', f: (l) => { const s = signOf(l), d = degIn(l); if (isOdd(s)) return d < 5 ? 0 : d < 10 ? 10 : d < 18 ? 8 : d < 25 ? 2 : 6; return d < 5 ? 1 : d < 12 ? 5 : d < 20 ? 11 : d < 25 ? 9 : 7; }, how: (l) => { const s = signOf(l), d = degIn(l); const odd = isOdd(s); const r = odd ? (d < 5 ? '0–5° Mars' : d < 10 ? '5–10° Saturn' : d < 18 ? '10–18° Jupiter' : d < 25 ? '18–25° Mercury' : '25–30° Venus') : (d < 5 ? '0–5° Venus' : d < 12 ? '5–12° Mercury' : d < 20 ? '12–20° Jupiter' : d < 25 ? '20–25° Saturn' : '25–30° Mars'); return `${odd ? 'Odd' : 'Even'} sign, ${r} → that planet's ${odd ? 'odd' : 'even'} sign`; } },
  D40: { name: 'Khavedamsha', use: 'Auspicious / inauspicious effects', f: (l) => { const s = signOf(l); return ((isOdd(s) ? 0 : 6) + Math.floor(degIn(l) / 0.75)) % 12; }, how: (l) => `Part ${Math.floor(degIn(l) / 0.75) + 1} of 40 (0°45') counted from ${isOdd(signOf(l)) ? 'Aries (odd sign)' : 'Libra (even sign)'}` },
  D60: { name: 'Shashtiamsha', use: 'Past karma, overall', f: (l) => (signOf(l) + Math.floor(degIn(l) * 2)) % 12, how: (l) => `Part ${Math.floor(degIn(l) * 2) + 1} of 60 (0°30') → count from the same sign` },
};


/* ---------------- varga rules as written in the ICAS notes ---------------- */
Object.assign(VARGAS, {
  D20: { name: 'Vimshamsha', use: 'Spiritual and religious life', f: (l) => { const s = signOf(l); return ([0, 8, 4][s % 3] + Math.floor(degIn(l) / 1.5)) % 12; }, how: (l) => { const s = signOf(l); return `Part ${Math.floor(degIn(l) / 1.5) + 1} of 20 (1°30′) — ${modOf(s).toLowerCase()} sign counts from ${['Aries', 'Sagittarius', 'Leo'][s % 3]}`; } },
  D24: { name: 'Chaturvimshamsha', use: 'Education and learning', f: (l) => { const s = signOf(l); return ((isOdd(s) ? 4 : 3) + Math.floor(degIn(l) / 1.25)) % 12; }, how: (l) => { const s = signOf(l); return `Part ${Math.floor(degIn(l) / 1.25) + 1} of 24 (1°15′) — ${isOdd(s) ? 'odd sign counts from Leo' : 'even sign counts from Cancer'}`; } },
  D27: { name: 'Saptavimshamsha', use: 'General strength and weakness', f: (l) => { const s = signOf(l); return ([0, 3, 6, 9][s % 4] + Math.floor(degIn(l) / (30 / 27))) % 12; }, how: (l) => { const s = signOf(l); return `Part ${Math.floor(degIn(l) / (30 / 27)) + 1} of 27 (1°06′40″) — ${['fire', 'earth', 'air', 'water'][s % 4]} sign counts from ${['Aries', 'Cancer', 'Libra', 'Capricorn'][s % 4]}`; } },
  D45: { name: 'Akshavedamsha', use: 'Character and conduct', f: (l) => { const s = signOf(l); return ([0, 4, 8][s % 3] + Math.floor(degIn(l) / (2 / 3))) % 12; }, how: (l) => { const s = signOf(l); return `Part ${Math.floor(degIn(l) / (2 / 3)) + 1} of 45 (0°40′) — ${modOf(s).toLowerCase()} sign counts from ${['Aries', 'Leo', 'Sagittarius'][s % 3]}`; } },
});
VARGAS.D4.use = 'Property and financial stability';
VARGAS.D40.use = 'Auspiciousness';
VARGAS.D60.how = (l) => `Part = degrees × 2 + 1 = ${Math.floor(degIn(l) * 2) + 1} → count that many signs from the same sign`;
/* keep the natural order D1 … D60 */
const VORDER = ['D1', 'D2', 'D3', 'D4', 'D7', 'D9', 'D10', 'D12', 'D16', 'D20', 'D24', 'D27', 'D30', 'D40', 'D45', 'D60'];
{ const tmp = {}; VORDER.forEach((k) => { tmp[k] = VARGAS[k]; }); Object.keys(VARGAS).forEach((k) => delete VARGAS[k]); Object.assign(VARGAS, tmp); }

/* simple wording, from the notes */
const VSIMPLE = {
  D2: ['Split each sign into 2 halves of 15°.', 'Odd sign: 1st half goes to the Sun (Leo), 2nd half to the Moon (Cancer).', 'Even sign: 1st half goes to the Moon (Cancer), 2nd half to the Sun (Leo).', 'Used for wealth.'],
  D3: ['Split each sign into 3 parts of 10°.', '1st part: same sign.', '2nd part: 5th sign from it.', '3rd part: 9th sign from it.', 'Used for siblings.'],
  D4: ['Split each sign into 4 parts of 7°30′.', '1st part: same sign.', '2nd part: 4th sign.', '3rd part: 7th sign.', '4th part: 10th sign.', 'Used for property and financial stability.'],
  D7: ['Split each sign into 7 parts of 4°17′.', 'Odd sign: count the parts from the same sign.', 'Even sign: count from the 7th sign.', 'Used for children.'],
  D9: ['Split each sign into 9 parts of 3°20′ (one nakshatra pada each).', 'Movable sign: count from the same sign.', 'Fixed sign: count from the 9th sign.', 'Dual sign: count from the 5th sign.', 'Notes shortcut: M 1, F 9, D 5.', 'Used for marriage and the strength of planets.'],
  D10: ['Split each sign into 10 parts of 3°.', 'Odd sign: count from the same sign.', 'Even sign: count from the 9th sign.', 'Used for career and honours.'],
  D12: ['Split each sign into 12 parts of 2°30′.', 'Every sign: count from the same sign.', 'Used for parents.'],
  D16: ['Split each sign into 16 parts of 1°52′30″.', 'Movable sign: count from Aries.', 'Fixed sign: count from Leo.', 'Dual sign: count from Sagittarius.', 'Used for vehicles and happiness.'],
  D20: ['Split each sign into 20 parts of 1°30′.', 'Movable sign: count from Aries.', 'Fixed sign: count from Sagittarius.', 'Dual sign: count from Leo.', 'Used for spiritual and religious life.'],
  D24: ['Split each sign into 24 parts of 1°15′.', 'Odd sign: count from Leo.', 'Even sign: count from Cancer.', 'Used for education.'],
  D27: ['Split each sign into 27 parts of 1°06′40″.', 'Fire sign: count from Aries.', 'Earth sign: count from Cancer.', 'Air sign: count from Libra.', 'Water sign: count from Capricorn.', 'Used for general strength and weakness.'],
  D30: ['Unequal parts, owned by five planets.', 'Odd sign: Mars 0–5° (Aries), Saturn 5–10° (Aquarius), Jupiter 10–18° (Sagittarius), Mercury 18–25° (Gemini), Venus 25–30° (Libra).', 'Even sign: Venus 0–5° (Taurus), Mercury 5–12° (Virgo), Jupiter 12–20° (Pisces), Saturn 20–25° (Capricorn), Mars 25–30° (Scorpio).', 'Used for misfortunes (arishta).'],
  D40: ['Split each sign into 40 parts of 0°45′.', 'Odd sign: count from Aries.', 'Even sign: count from Libra.', 'Used for auspiciousness.'],
  D45: ['Split each sign into 45 parts of 0°40′.', 'Movable sign: count from Aries.', 'Fixed sign: count from Leo.', 'Dual sign: count from Sagittarius.', 'Used for character and conduct.'],
  D60: ['Split each sign into 60 parts of 0°30′.', 'Part number = degrees × 2 + 1.', 'Count that many signs from the same sign.', 'Used for all aspects of life.'],
};
const VEXAMPLE_ROWS = (v) => {
  if (['D9', 'D16', 'D20', 'D45'].includes(v)) return [[0, 'Aries — movable'], [1, 'Taurus — fixed'], [2, 'Gemini — dual']];
  if (v === 'D27') return [[0, 'Aries — fire'], [1, 'Taurus — earth'], [2, 'Gemini — air'], [3, 'Cancer — water']];
  if (['D3', 'D4', 'D12', 'D60'].includes(v)) return [[0, 'Aries'], [5, 'Virgo']];
  return [[0, 'Aries — odd'], [1, 'Taurus — even']];
};
/* the degree ranges of each part of sign s */
function vparts(v, s) {
  if (v === 'D30') { const r = isOdd(s) ? [0, 5, 10, 18, 25, 30] : [0, 5, 12, 20, 25, 30]; return r.slice(0, 5).map((a, i) => [a, r[i + 1]]); }
  const N = +v.slice(1); return Array.from({ length: N }, (_, i) => [i * 30 / N, (i + 1) * 30 / N]);
}
/* South Indian chart showing where every part of sign s goes; opts.pick = highlighted part index */
/* ---- the rule for one sign, in the notes' own words ---- */
const V_MOD = ['D9', 'D16', 'D20', 'D45'], V_OE = ['D2', 'D7', 'D10', 'D24', 'D30', 'D40'], V_ABS = ['D16', 'D20', 'D24', 'D27', 'D40', 'D45'];
function vargaPlan(v, s) {
  const parts = vparts(v, s);
  const tag = V_MOD.includes(v) ? ['Chara', 'Sthira', 'Dviswabhava'][s % 3] : V_OE.includes(v) ? (isOdd(s) ? 'Odd' : 'Even') : v === 'D27' ? ['Fire', 'Earth', 'Air', 'Water'][s % 4] : 'Any sign';
  const tagLong = V_MOD.includes(v) ? ['Chara (movable)', 'Sthira (fixed)', 'Dviswabhava (dual)'][s % 3] : tag === 'Any sign' ? 'every sign' : `${tag} sign`;
  const steps = parts.map(([a, b], i) => { const t = VARGAS[v].f(s * 30 + (a + b) / 2);
    const lab = v === 'D2' ? (t === 4 ? 'Sun' : 'Moon') : v === 'D3' ? ['Same', '5th', '9th'][i] : v === 'D4' ? ['Same', '4th', '7th', '10th'][i] : v === 'D30' ? SIGN_LORD[t] : `Part ${i + 1}`;
    return { i, a, b, t, lab }; });
  const start = steps[0].t, rel = ((start - s + 12) % 12) + 1;
  const counting = !['D2', 'D3', 'D4', 'D30'].includes(v);
  const rule = v === 'D2' ? (isOdd(s) ? ['1st half → Sun (Leo)', '2nd half → Moon (Cancer)'] : ['1st half → Moon (Cancer)', '2nd half → Sun (Leo)'])
    : v === 'D3' ? ['Same sign, then the 5th,', 'then the 9th'] : v === 'D4' ? ['Same sign, then the 4th,', 'the 7th and the 10th']
    : v === 'D30' ? (isOdd(s) ? ['Mars, Saturn, Jupiter,', 'Mercury, Venus (5-5-8-7-5°)'] : ['Venus, Mercury, Jupiter,', 'Saturn, Mars (5-7-8-5-5°)'])
    : [tag === 'Any sign' ? 'Start from the same sign' : `${tag} → start ${V_ABS.includes(v) ? `from ${SIGNS[start].n}` : rel === 1 ? 'from the same sign' : `from the ${ord(rel)} sign`}`, 'then count one sign per part'];
  return { parts, tag, tagLong, steps, start, rel, counting, rule, N: parts.length };
}
/* South Indian chart for one sign's rule; animated by the shared varga animator */
function vargaGridSVG(v, s, opts = {}) {
  const P = vargaPlan(v, s); const cen = (sg) => { const [x, y] = SOUTH_POS[sg]; return [x * 100 + 50, y * 100 + 50]; };
  let g = `<defs><marker id="va${v}${s}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e9b44c"/></marker></defs>`;
  for (let sg = 0; sg < 12; sg++) {
    const [x, y] = SOUTH_POS[sg]; const X = x * 100, Y = y * 100; const src = sg === s, st = P.counting && sg === P.start;
    g += `<rect x="${X}" y="${Y}" width="100" height="100" fill="rgba(18,25,56,.6)" stroke="rgba(233,180,76,.45)"/>`;
    g += `<rect class="vfill" data-s="${sg}" x="${X + 2}" y="${Y + 2}" width="96" height="96" rx="5" fill="${PL[SIGN_LORD[sg]].col}" fill-opacity="0"/>`;
    if (st) g += `<rect x="${X + 6}" y="${Y + 6}" width="88" height="88" rx="6" fill="none" stroke="#e9b44c" stroke-width="3"/><text x="${X + 50}" y="${Y + 92}" text-anchor="middle" font-size="12" font-weight="700" fill="#e9b44c" font-family="Hanken Grotesk">START</text>`;
    if (src) g += `<rect x="${X + 3}" y="${Y + 3}" width="94" height="94" fill="none" stroke="#ece5d2" stroke-width="3" stroke-dasharray="8 5"/><text x="${X + 50}" y="${Y + (st ? 76 : 92)}" text-anchor="middle" font-size="12" font-weight="700" fill="#ece5d2" font-family="Hanken Grotesk">${P.tag}</text>`;
    g += `<text x="${X + 7}" y="${Y + 17}" font-size="13" fill="${src ? '#fff' : '#b9bdd8'}" font-weight="${src ? 700 : 400}" font-family="Hanken Grotesk">${SIGNS[sg].n.slice(0, 3)}</text>`;
    g += `<text class="vlab" data-s="${sg}" x="${X + 50}" y="${Y + 56}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="Hanken Grotesk"></text>`;
  }
  if (P.counting && P.start !== s) { const [x1, y1] = cen(s), [x2, y2] = cen(P.start); const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy); const mx = (x1 + x2) / 2 - dy * 0.18, my = (y1 + y2) / 2 + dx * 0.18;
    g += `<path d="M${x1 + dx / len * 30} ${y1 + dy / len * 30} Q${mx} ${my} ${x2 - dx / len * 34} ${y2 - dy / len * 34}" fill="none" stroke="#e9b44c" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#va${v}${s})"/>`; }
  g += `<rect x="100" y="100" width="200" height="200" fill="rgba(11,15,36,.78)" stroke="rgba(233,180,76,.45)"/>`;
  g += `<text x="200" y="126" text-anchor="middle" font-size="18" fill="#e9b44c" font-family="Tiro Devanagari Sanskrit">${v} ${VARGAS[v].name}</text>`;
  g += `<text x="200" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Hanken Grotesk">${SIGNS[s].n}: ${P.tagLong}</text>`;
  g += P.rule.map((r, i) => `<text x="200" y="${168 + i * 16}" text-anchor="middle" font-size="12" fill="#cfd3ea" font-family="Hanken Grotesk">${r}</text>`).join('');
  const bx = 112, bw = 176; P.parts.forEach(([a, b], i) => { const t = P.steps[i].t; g += `<rect class="vbar" data-i="${i}" x="${bx + a / 30 * bw}" y="208" width="${Math.max(0.6, (b - a) / 30 * bw - (P.N > 30 ? 0.2 : 1))}" height="22" rx="${P.N > 20 ? 0 : 2}" fill="${PL[SIGN_LORD[t]].col}" fill-opacity=".3"/>`; });
  g += `<text x="${bx}" y="244" font-size="10" fill="#a9a9c4" font-family="Hanken Grotesk">0°</text><text x="${bx + bw}" y="244" text-anchor="end" font-size="10" fill="#a9a9c4" font-family="Hanken Grotesk">30°</text>`;
  g += `<text class="vcap" x="200" y="266" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Hanken Grotesk"></text><text class="vcap2" x="200" y="284" text-anchor="middle" font-size="11" fill="#a9a9c4" font-family="Hanken Grotesk"></text>`;
  const attrs = `data-v="${v}" data-s="${s}" data-ms="${opts.ms || (P.N > 12 ? 140 : 650)}"${opts.pick !== undefined ? ` data-paused="1" data-pick="${opts.pick}"` : ''}`;
  return `<svg class="vanim" ${attrs} viewBox="0 0 400 400" role="img" aria-label="${v} rule for ${SIGNS[s].n}">${g}</svg>`;
}
/* one shared animator: walks every visible varga chart through its parts */
function vargaRender(svg, k) {
  const P = svg._plan || (svg._plan = vargaPlan(svg.dataset.v, +svg.dataset.s)); const N = P.N; const fin = k >= N;
  const seen = new Set(), labels = {};
  P.steps.forEach((st, i) => { if (i < k || fin) { seen.add(st.t); if (!P.counting) labels[st.t] = st.lab; } });
  if (fin && P.counting) labels[P.start] = 'Part 1';
  const curT = fin ? null : P.steps[k].t; if (!fin) labels[curT] = P.steps[k].lab;
  svg.querySelectorAll('.vfill').forEach((r) => { const sg = +r.dataset.s; const cur = sg === curT; r.setAttribute('fill', cur ? '#e9b44c' : PL[SIGN_LORD[sg]].col); r.setAttribute('fill-opacity', cur ? .92 : seen.has(sg) ? (fin && !P.counting ? .5 : .22) : 0); });
  svg.querySelectorAll('.vlab').forEach((t) => { const sg = +t.dataset.s; t.textContent = labels[sg] || ''; t.setAttribute('fill', sg === curT ? '#121938' : '#fff'); t.setAttribute('font-size', (labels[sg] || '').length > 6 ? 14 : 17); });
  svg.querySelectorAll('.vbar').forEach((r) => { const i = +r.dataset.i; r.setAttribute('fill-opacity', i === k ? .95 : (i < k || fin) ? .55 : .2); r.setAttribute('height', i === k ? 28 : 22); r.setAttribute('y', i === k ? 205 : 208); });
  const cap = svg.querySelector('.vcap'), cap2 = svg.querySelector('.vcap2');
  if (fin) { cap.textContent = P.counting ? `All ${N} parts counted` : 'All parts placed'; cap2.textContent = P.counting && N > 12 ? `${Math.ceil(N / 12)} rounds of the zodiac` : ''; }
  else { const st = P.steps[k]; cap.textContent = `${P.counting ? `Part ${k + 1}` : st.lab} → ${SIGNS[st.t].n}`; cap2.textContent = `${dms(st.a)} to ${dms(st.b)}${P.counting && N > 12 ? ` · round ${Math.floor(k / 12) + 1}` : ''}`; }
}
if (typeof document !== 'undefined' && document.querySelectorAll) setInterval(() => {
  const now = performance.now();
  document.querySelectorAll('svg.vanim').forEach((svg) => {
    const vis = svg.getBoundingClientRect().height > 0;
    if (!vis) { svg._t0 = null; return; }
    if (svg.dataset.paused === '1') { const k = +svg.dataset.pick; if (svg._k !== k) { svg._k = k; vargaRender(svg, k); } return; }
    if (!svg._t0) svg._t0 = now;
    const P = svg._plan || (svg._plan = vargaPlan(svg.dataset.v, +svg.dataset.s)); const ms = +svg.dataset.ms;
    const k = REDUCED ? P.N : Math.min(P.N, Math.floor((now - svg._t0) / ms) % (P.N + Math.ceil(2200 / ms)));
    if (svg._k !== k) { svg._k = k; vargaRender(svg, k); }
  });
}, 60);

/* ---------------- exam charts (from past papers) ---------------- */
const P = (sign, d, m) => sign * 30 + d + m / 60;
const SG = Object.fromEntries(SIGNS.map((s, i) => [s.n, i]));
function mkChart(id, title, src, lag, pl, extra = {}) {
  pl.Ketu = norm(pl.Rahu + 180);
  return { id, title, src, lagna: lag, pl, ...extra };
}
const EXAM_CHARTS = [
  mkChart('jun24', 'June 2024 — Q1 (Shimoga, 1 Sep 2022, 23:47)', 'JUN 2024 P-II', P(SG.Taurus, 15, 22), { Sun: P(SG.Leo, 16, 34), Moon: P(SG.Libra, 21, 12), Mars: P(SG.Taurus, 14, 14), Mercury: P(SG.Virgo, 13, 5), Jupiter: P(SG.Pisces, 14, 4), Venus: P(SG.Leo, 3, 4), Saturn: P(SG.Capricorn, 27, 51), Rahu: P(SG.Aries, 22, 51) }, { dob: '2022-09-01' }),
  mkChart('jun26', 'June 2026 — Q2 (Hyderabad, 15 Aug 2001, 10:00)', 'JUN 2026 P-II', P(SG.Virgo, 24, 52), { Sun: P(SG.Cancer, 28, 32), Moon: P(SG.Gemini, 4, 7), Mars: P(SG.Scorpio, 25, 43), Mercury: P(SG.Leo, 7, 57), Jupiter: P(SG.Gemini, 13, 3), Venus: P(SG.Gemini, 21, 58), Saturn: P(SG.Taurus, 19, 29), Rahu: P(SG.Gemini, 11, 31) }, { dob: '2001-08-15' }),
  mkChart('jun26b', 'June 2026 — Q8 (dignities & Moon yogas)', 'JUN 2026 P-II', P(SG.Gemini, 20, 58), { Sun: P(SG.Aquarius, 6, 17), Moon: P(SG.Virgo, 6, 48), Mars: P(SG.Libra, 24, 26), Mercury: P(SG.Capricorn, 22, 52), Jupiter: P(SG.Sagittarius, 12, 26), Venus: P(SG.Capricorn, 6, 35), Saturn: P(SG.Libra, 22, 44), Rahu: P(SG.Taurus, 18, 44) }, { retro: ['Jupiter'] }),
  mkChart('dec25', 'Dec 2025 — Q1', 'DEC 2025 P-II', P(6, 2, 52), { Sun: P(5, 25, 25), Moon: P(11, 3, 53), Mars: P(6, 15, 18), Mercury: P(6, 5, 51), Jupiter: P(2, 28, 51), Venus: P(4, 26, 7), Saturn: P(11, 3, 10), Rahu: P(10, 22, 34) }, { retro: ['Saturn'] }),
  mkChart('jun25', 'June 2025 — Q5', 'JUN 2025 P-II', P(1, 24, 37), { Sun: P(1, 16, 34), Moon: P(3, 21, 33), Mars: P(3, 26, 51), Mercury: P(1, 18, 52), Jupiter: P(2, 3, 47), Venus: P(0, 0, 44), Saturn: P(11, 6, 16), Rahu: P(10, 29, 46) }),
  mkChart('dec24', 'Dec 2024 — Q1', 'DEC 2024 P-II', P(10, 2, 23), { Sun: P(6, 10, 13), Moon: P(4, 14, 8), Mars: P(3, 2, 54), Mercury: P(6, 26, 34), Jupiter: P(1, 26, 35), Venus: P(7, 17, 19), Saturn: P(10, 18, 48), Rahu: P(11, 10, 46) }),
  mkChart('dec23', 'Dec 2023 — Q3', 'DEC 2023 P-II', P(SG.Gemini, 23, 4), { Sun: P(SG.Taurus, 26, 8), Moon: P(SG.Pisces, 4, 38), Mars: P(SG.Cancer, 11, 17), Mercury: P(SG.Taurus, 5, 53), Jupiter: P(SG.Aries, 11, 25), Venus: P(SG.Cancer, 11, 17), Saturn: P(SG.Aquarius, 13, 0), Rahu: P(SG.Aries, 7, 29) }),
  mkChart('jun23a', 'June 2023 — Q2', 'JUN 2023 P-II', P(SG.Cancer, 5, 22), { Sun: P(SG.Pisces, 17, 11), Moon: P(SG.Aquarius, 2, 36), Mars: P(SG.Taurus, 6, 35), Mercury: P(SG.Aquarius, 22, 37), Jupiter: P(SG.Sagittarius, 0, 5), Venus: P(SG.Aquarius, 12, 31), Saturn: P(SG.Sagittarius, 25, 43), Rahu: P(SG.Gemini, 28, 39) }),
  mkChart('jun23b', 'June 2023 — Q8 (Cancer lagna)', 'JUN 2023 P-II', P(SG.Cancer, 12, 43), { Sun: P(SG.Leo, 18, 9), Moon: P(SG.Cancer, 16, 58), Mars: P(SG.Cancer, 20, 36), Mercury: P(SG.Virgo, 6, 46), Jupiter: P(SG.Scorpio, 9, 31), Venus: P(SG.Leo, 1, 52), Saturn: P(SG.Libra, 7, 21), Rahu: P(SG.Taurus, 27, 9) }, { retro: ['Mercury', 'Venus'] }),
];

/* ---------------- chart analysis ---------------- */
const houseOf = (chart, l) => ((signOf(l) - signOf(chart.lagna) + 12) % 12) + 1;
const lordOfHouse = (chart, h) => SIGN_LORD[(signOf(chart.lagna) + h - 1) % 12];
function housesOwned(lagSign, planet) { const out = []; for (let h = 1; h <= 12; h++) if (SIGN_LORD[(lagSign + h - 1) % 12] === planet) out.push(h); return out; }
function dignity(planet, lon, chart) {
  const p = PL[planet], s = signOf(lon), d = degIn(lon);
  if (!p.ex) return { k: 'node', t: `in ${SIGNS[s].n} (lord ${SIGN_LORD[s]})` };
  if (p.mt[0] === s && d >= p.mt[1] && d < p.mt[2]) return { k: 'mt', t: 'Moolatrikona' };
  // Moon (Taurus) and Mercury (Virgo) share exaltation and MT sign: exalted only before the MT range; after it Mercury is in own sign
  if (p.ex[0] === s && p.mt[0] === s && d >= p.mt[2]) return { k: 'own', t: 'Own sign' };
  if (p.ex[0] === s) return { k: 'ex', t: Math.floor(d) === p.ex[1] ? 'Exalted (deep exaltation point)' : 'Exalted' };
  if (p.deb[0] === s) return { k: 'deb', t: 'Debilitated' };
  if (p.own.includes(s)) return { k: 'own', t: 'Own sign' };
  const lord = SIGN_LORD[s];
  const nat = natRel(planet, lord);
  let comp = { F: 'Friend', N: 'Neutral', E: 'Enemy' }[nat], k = nat === 'F' ? 'fr' : nat === 'E' ? 'en' : 'ne';
  if (chart && chart.pl[lord] !== undefined) {
    const dist = ((signOf(chart.pl[lord]) - s + 12) % 12) + 1;
    const temp = [2, 3, 4, 10, 11, 12].includes(dist) ? 'F' : 'E';
    const table = { FF: ['Great friend (Adhimitra)', 'fr'], FE: ['Neutral (Sama)', 'ne'], NF: ['Friend (Mitra)', 'fr'], NE: ['Enemy (Shatru)', 'en'], EF: ['Neutral (Sama)', 'ne'], EE: ['Great enemy (Adhishatru)', 'en'] };
    [comp, k] = table[nat + temp];
    return { k, t: `${comp} — in ${lord}'s sign`, nat, temp };
  }
  return { k, t: `${comp} — in ${lord}'s sign`, nat };
}
const BADHAKA = { 0: 11, 3: 11, 6: 11, 9: 11, 1: 9, 4: 9, 7: 9, 10: 9, 2: 7, 5: 7, 8: 7, 11: 7 };
const FUNC_TABLE = { // from ICAS notes — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn
  0: ['FB', 'FN', 'FB', 'FM', 'FB', 'FM Mr', 'FM Bd'], 1: ['FN', 'FM', 'FM Mr', 'FB Mr', 'FM', 'FM', 'YK'], 2: ['FM', 'FN Mr', 'FM', 'FB', 'FN Mr Bd', 'FB', 'FB'],
  3: ['FN Mr', 'FB', 'YK', 'FM', 'FM', 'FM Bd', 'FM Mr'], 4: ['FB', 'FN', 'YK', 'FM Mr', 'FB', 'FM', 'FM Mr'], 5: ['FN', 'FM', 'FM', 'FB', 'FN Mr Bd', 'FB', 'FM'],
  6: ['FM Bd', 'FN', 'FM Mr', 'FB', 'FM', 'FB', 'YK'], 7: ['FN', 'FB Bd', 'FM', 'FM', 'FB Mr', 'FM Mr', 'FM'], 8: ['FB', 'FN', 'FB', 'FN Mr Bd', 'FB', 'FM', 'FM Mr'],
  9: ['FN', 'FN Mr', 'FM Bd', 'FB', 'FM', 'YK', 'FB'], 10: ['FN Mr', 'FM', 'FM', 'FB', 'FM Mr', 'YK', 'FB'], 11: ['FM', 'FB', 'FB Mr', 'FN Mr Bd', 'FB', 'FM', 'FM'],
};
const YOGAKARAKA = { 1: 'Saturn', 3: 'Mars', 4: 'Mars', 6: 'Saturn', 9: 'Venus', 10: 'Venus' };
function lagnaFacts(ls) {
  const bh = BADHAKA[ls];
  return {
    lord: SIGN_LORD[ls], yk: YOGAKARAKA[ls] || null,
    badhakaHouse: bh, badhakaSign: (ls + bh - 1) % 12, badhakaLord: SIGN_LORD[(ls + bh - 1) % 12],
    marakas: [SIGN_LORD[(ls + 1) % 12], SIGN_LORD[(ls + 6) % 12]],
    eighth: SIGN_LORD[(ls + 7) % 12],
  };
}
const ASPECTS = { Sun: [7], Moon: [7], Mercury: [7], Venus: [7], Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10], Rahu: [5, 7, 9], Ketu: [5, 7, 9] };
const NAT_BENEFIC = ['Jupiter', 'Venus', 'Mercury', 'Moon'];

function detectYogas(c) {
  const out = []; const H = (p) => houseOf(c, c.pl[p]); const S = (p) => signOf(c.pl[p]);
  const fromSign = (a, b) => ((b - a + 12) % 12) + 1;
  const seven = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  const pm = { Mars: 'Ruchaka', Mercury: 'Bhadra', Jupiter: 'Hamsa', Venus: 'Malavya', Saturn: 'Sasa' };
  for (const [p, y] of Object.entries(pm)) {
    const s = S(p), ok = PL[p].own.includes(s) || PL[p].ex[0] === s;
    if (ok && [1, 4, 7, 10].includes(H(p))) out.push({ n: `${y} yoga`, good: true, why: `${p} in ${SIGNS[s].n} (${PL[p].ex[0] === s ? 'exalted' : 'own sign'}) in house ${H(p)}, a kendra.` });
  }
  const m = S('Moon');
  const in2 = seven.filter((p) => p !== 'Sun' && p !== 'Moon' && fromSign(m, S(p)) === 2);
  const in12 = seven.filter((p) => p !== 'Sun' && p !== 'Moon' && fromSign(m, S(p)) === 12);
  if (in2.length && in12.length) out.push({ n: 'Durudhara yoga', good: true, why: `${in2.join(', ')} in 2nd and ${in12.join(', ')} in 12th from Moon.` });
  else if (in2.length) out.push({ n: 'Sunapha yoga', good: true, why: `${in2.join(', ')} in 2nd from Moon (Sun excluded).` });
  else if (in12.length) out.push({ n: 'Anapha yoga', good: true, why: `${in12.join(', ')} in 12th from Moon (Sun excluded).` });
  else {
    const kendraPl = seven.filter((p) => p !== 'Moon').some((p) => [1, 4, 7, 10].includes(H(p)) || [1, 4, 7, 10].includes(fromSign(m, S(p))));
    out.push({ n: 'Kemadruma yoga', good: false, why: `No planet (other than Sun) in 2nd or 12th from Moon.${kendraPl ? ' Cancelled: a planet occupies a kendra from lagna or Moon.' : ''}` });
  }
  const s = S('Sun');
  const v2 = seven.filter((p) => p !== 'Sun' && p !== 'Moon' && fromSign(s, S(p)) === 2);
  const v12 = seven.filter((p) => p !== 'Sun' && p !== 'Moon' && fromSign(s, S(p)) === 12);
  const kind = (arr) => { const b = arr.filter((p) => NAT_BENEFIC.includes(p)), m = arr.filter((p) => !NAT_BENEFIC.includes(p)); return { good: m.length === 0, t: b.length && m.length ? `mixed — benefic: ${b.join(', ')}; malefic: ${m.join(', ')}` : b.length ? `benefic: ${b.join(', ')}` : `malefic: ${m.join(', ')}` }; };
  if (v2.length && v12.length) { const k = kind([...v2, ...v12]); out.push({ n: `Ubhayachari yoga (${k.t})`, good: k.good, why: `${v2.join(', ')} in 2nd and ${v12.join(', ')} in 12th from Sun. Any planet except the Moon forms it (BPHS); Rahu and Ketu excluded (Saravali). Benefics give good results, malefics adverse.` }); }
  else if (v2.length) { const k = kind(v2); out.push({ n: `Vesi yoga (${k.t})`, good: k.good, why: `${v2.join(', ')} in 2nd from Sun (Moon, Rahu, Ketu excluded). ${k.good ? 'Benefic Vesi: good results.' : 'A malefic in the 2nd gives the adverse kind.'}` }); }
  else if (v12.length) {
    const ben = v12.filter((p) => NAT_BENEFIC.includes(p));
    if (ben.length) out.push({ n: `Vosi (Vasi) yoga (benefic: ${ben.join(', ')})`, good: true, why: `${ben.join(', ')} in 12th from Sun. ICAS notes: Vosi needs a benefic planet (not Moon, Rahu, Ketu) in the 12th from the Sun.` });
    else out.push({ n: 'No Vosi yoga (notes)', good: false, why: `Only ${v12.join(', ')} in 12th from Sun. The notes require a benefic for Vosi; BPHS would count this as an adverse (malefic) Vasi.` });
  }
  const jm = fromSign(m, S('Jupiter'));
  if ([1, 4, 7, 10].includes(jm)) out.push({ n: 'Gajakesari yoga', good: true, why: `Jupiter is ${ord(jm)} from Moon (kendra).` });
  if ([6, 8, 12].includes(fromSign(S('Jupiter'), m))) out.push({ n: 'Shakata yoga', good: false, why: `Moon is ${ord(fromSign(S('Jupiter'), m))} from Jupiter.` });
  const mm = fromSign(m, S('Mars'));
  if (mm === 1 || mm === 7) out.push({ n: 'Chandra-Mangala yoga', good: true, why: mm === 1 ? 'Moon and Mars conjoined.' : 'Moon and Mars in mutual 7th aspect.' });
  if (S('Sun') === S('Mercury')) out.push({ n: 'Budha-Aditya yoga', good: true, why: `Sun and Mercury together in ${SIGNS[s].n}.` });
  const adhi = ['Mercury', 'Jupiter', 'Venus'].filter((p) => [6, 7, 8].includes(fromSign(m, S(p))));
  if (adhi.length) out.push({ n: 'Chandradhi (Adhi) yoga', good: true, why: `${adhi.join(', ')} in 6th/7th/8th from Moon (${adhi.length === 3 ? 'full' : adhi.length === 2 ? 'moderate' : 'ordinary'} strength).` });
  const amala = ['Mercury', 'Jupiter', 'Venus'].filter((p) => H(p) === 10 || fromSign(m, S(p)) === 10);
  if (amala.length) out.push({ n: 'Amala yoga', good: true, why: `${amala.join(', ')} in 10th from lagna or Moon.` });
  const ls = signOf(c.lagna);
  for (const dh of [6, 8, 12]) {
    const lord = SIGN_LORD[(ls + dh - 1) % 12]; const h = H(lord);
    if ([6, 8, 12].includes(h)) out.push({ n: { 6: 'Harsha', 8: 'Sarala', 12: 'Vimala' }[h] + ' yoga (Viparita Raja)', good: true, why: `${dh}th lord ${lord} sits in the ${h}th house.` });
  }
  const l6 = SIGN_LORD[(ls + 5) % 12], l10 = SIGN_LORD[(ls + 9) % 12];
  if (PL[l6].deb[0] === S(l6) && PL[l10].ex[0] === S(l10)) out.push({ n: 'Jaya yoga', good: true, why: '6th lord debilitated and 10th lord exalted.' });
  const occ = (sign) => seven.concat(['Rahu', 'Ketu']).filter((p) => S(p) === sign);
  const prev = (ls + 11) % 12, next = (ls + 1) % 12;
  const benP = occ(prev).filter((p) => NAT_BENEFIC.includes(p)), benN = occ(next).filter((p) => NAT_BENEFIC.includes(p));
  const malP = occ(prev).filter((p) => !NAT_BENEFIC.includes(p)), malN = occ(next).filter((p) => !NAT_BENEFIC.includes(p));
  if (benP.length && benN.length) out.push({ n: 'Shubha Kartari (on lagna)', good: true, why: `Benefics on both sides of lagna: ${benP.join(', ')} | ${benN.join(', ')}.` });
  if (malP.length && malN.length) out.push({ n: 'Papa Kartari (on lagna)', good: false, why: `Malefics on both sides of lagna: ${malP.join(', ')} | ${malN.join(', ')}.` });
  return out;
}
const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

/* ---------------- chart drawing ---------------- */
const SOUTH_POS = { 11: [0, 0], 0: [1, 0], 1: [2, 0], 2: [3, 0], 10: [0, 1], 3: [3, 1], 9: [0, 2], 4: [3, 2], 8: [0, 3], 7: [1, 3], 6: [2, 3], 5: [3, 3] };
function chartSVG(lagSign, bySign, opts = {}) {
  return (opts.style || App.chartStyle) === 'north' ? northSVG(lagSign, bySign, opts) : southSVG(lagSign, bySign, opts);
}
function southSVG(lagSign, bySign, opts = {}) {
  const W = 400, c = W / 4; let g = '';
  for (let s = 0; s < 12; s++) {
    const [x, y] = SOUTH_POS[s]; const X = x * c, Y = y * c; const house = ((s - lagSign + 12) % 12) + 1;
    const hi = (opts.highlight && opts.highlight.includes(s)) || (opts.highlightHouse && opts.highlightHouse.includes(house));
    g += `<g class="${opts.clickable ? 'hot' : ''}" data-sign="${s}" data-house="${house}"><rect class="hl" x="${X}" y="${Y}" width="${c}" height="${c}" fill="${hi ? 'rgba(233,180,76,.22)' : 'rgba(18,25,56,.55)'}" stroke="rgba(233,180,76,.45)" stroke-width="1"/>`;
    g += `<text x="${X + (s === lagSign ? 26 : 6)}" y="${Y + 15}" font-size="10" fill="#a9a9c4" class="svg-label">${SIGNS[s].n.slice(0, 3)}</text>`;
    if (opts.houseNums !== false) g += `<text x="${X + 6}" y="${Y + c - 7}" font-size="10" fill="${hi ? '#e9b44c' : '#7d84a8'}" class="svg-label">H${house}</text>`;
    if (s === lagSign) g += `<line x1="${X}" y1="${Y + 22}" x2="${X + 22}" y2="${Y}" stroke="#e9b44c" stroke-width="2"/><text x="${X + c - 6}" y="${Y + c - 7}" font-size="10" text-anchor="end" fill="#e9b44c" class="svg-label">Asc</text>`;
    const items = bySign[s] || [];
    items.forEach((t, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      g += `<text x="${X + 22 + col * 42}" y="${Y + 40 + row * 19}" font-size="14" font-weight="600" fill="${t.col || '#ece5d2'}" class="svg-label">${t.t}</text>`;
    });
    g += `</g>`;
  }
  const label = opts.center || '';
  g += `<rect x="${c}" y="${c}" width="${2 * c}" height="${2 * c}" fill="rgba(18,25,56,.35)" stroke="rgba(233,180,76,.45)"/>`;
  g += `<text x="200" y="196" text-anchor="middle" font-size="22" fill="#e9b44c" font-family="Tiro Devanagari Sanskrit, serif">${label}</text>`;
  if (opts.sub) g += `<text x="200" y="220" text-anchor="middle" font-size="11" fill="#a9a9c4" class="svg-label">${opts.sub}</text>`;
  return `<svg viewBox="0 0 400 400" role="img" aria-label="${opts.aria || 'South Indian chart'}">${g}</svg>`;
}
const NORTH_HOUSES = [
  [[200, 0], [300, 100], [200, 200], [100, 100]], [[0, 0], [200, 0], [100, 100]], [[0, 0], [100, 100], [0, 200]], [[0, 200], [100, 100], [200, 200], [100, 300]],
  [[0, 200], [100, 300], [0, 400]], [[0, 400], [100, 300], [200, 400]], [[200, 400], [100, 300], [200, 200], [300, 300]], [[200, 400], [300, 300], [400, 400]],
  [[400, 400], [300, 300], [400, 200]], [[400, 200], [300, 300], [200, 200], [300, 100]], [[400, 200], [300, 100], [400, 0]], [[400, 0], [300, 100], [200, 0]],
];
function houseCenter(lagSign, h, style) {
  if ((style || App.chartStyle) === 'north') { const p = NORTH_HOUSES[h - 1]; return [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length]; }
  const [x, y] = SOUTH_POS[(lagSign + h - 1) % 12]; return [x * 100 + 50, y * 100 + 50];
}
function northSVG(lagSign, bySign, opts = {}) {
  let g = `<rect x="0" y="0" width="400" height="400" fill="rgba(18,25,56,.55)" stroke="rgba(233,180,76,.5)"/>`;
  NORTH_HOUSES.forEach((poly, h) => {
    const s = (lagSign + h) % 12; const hi = opts.highlightHouse ? opts.highlightHouse.includes(h + 1) : (opts.highlight && opts.highlight.includes(s));
    const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length, cy = poly.reduce((a, p) => a + p[1], 0) / poly.length;
    g += `<g class="${opts.clickable ? 'hot' : ''}" data-sign="${s}" data-house="${h + 1}"><polygon class="hl" points="${poly.map((p) => p.join(',')).join(' ')}" fill="${hi ? 'rgba(233,180,76,.22)' : 'transparent'}" stroke="rgba(233,180,76,.5)"/>`;
    const tri = poly.length === 3;
    const ny = tri ? cy + (cy < 200 ? -14 : 14) * 0 : cy - 26;
    g += `<text x="${cx}" y="${tri ? cy - 12 : cy - 30}" text-anchor="middle" font-size="11" fill="${h === 0 ? '#e9b44c' : '#a9a9c4'}" class="svg-label">${s + 1}</text>`;
    const items = bySign[s] || [];
    items.forEach((t, i) => {
      const per = tri ? 2 : 3; const col = i % per, row = Math.floor(i / per);
      const x = cx + (col - (Math.min(items.length, per) - 1) / 2) * 26; const y = (tri ? cy + 4 : cy - 6) + row * 16;
      g += `<text x="${x}" y="${y}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${t.col || '#ece5d2'}" class="svg-label">${t.t}</text>`;
    });
    g += `</g>`; void ny;
  });
  if (opts.center) g += `<text x="200" y="398" text-anchor="middle" font-size="0">${opts.center}</text>`;
  return `<svg viewBox="0 0 400 400" role="img" aria-label="${opts.aria || 'North Indian chart'}">${g}</svg>`;
}
function placements(chart, varga = 'D1', opt = {}) {
  const f = VARGAS[varga].f; const by = {};
  for (const p of PORDER) { const s = f(chart.pl[p]); (by[s] = by[s] || []).push({ t: PL[p].a + ((chart.retro || []).includes(p) ? '℞' : ''), col: opt.color ? PL[p].col : undefined }); }
  return { lag: f(chart.lagna), by };
}

/* ---------------- approximate live sky (sidereal, Lahiri) ---------------- */
function julian(date) { return date.getTime() / 86400000 + 2440587.5; }
function lahiri(date) { const y = date.getUTCFullYear() + (date.getUTCMonth()) / 12; return 23.853 + (y - 2000) * (50.29 / 3600); }
function skyAt(date) {
  const d = julian(date) - 2451545.0, r = Math.PI / 180;
  const Ls = norm(280.460 + 0.9856474 * d), g = norm(357.528 + 0.9856003 * d);
  const sunT = norm(Ls + 1.915 * Math.sin(g * r) + 0.020 * Math.sin(2 * g * r));
  const Lm = norm(218.316 + 13.176396 * d), Mm = norm(134.963 + 13.064993 * d), D = norm(Lm - Ls), F = norm(93.272 + 13.229350 * d);
  const moonT = norm(Lm + 6.289 * Math.sin(Mm * r) - 1.274 * Math.sin((2 * D - Mm) * r) + 0.658 * Math.sin(2 * D * r) - 0.186 * Math.sin(g * r) - 0.059 * Math.sin((2 * D - 2 * Mm) * r) - 0.057 * Math.sin((2 * D - g - Mm) * r) + 0.053 * Math.sin((2 * D + Mm) * r) + 0.046 * Math.sin((2 * D - g) * r) + 0.041 * Math.sin((Mm - g) * r) - 0.035 * Math.sin(D * r) - 0.031 * Math.sin((Mm + g) * r) - 0.015 * Math.sin((2 * F - 2 * D) * r) + 0.011 * Math.sin((Mm - 4 * D) * r));
  const node = norm(125.04452 - 0.0529538083 * d);
  const ay = lahiri(date);
  return { sun: norm(sunT - ay), moon: norm(moonT - ay), rahu: norm(node - ay), ayanamsa: ay, moonLat: 5.128 * Math.sin(norm(moonT - node) * r) };
}

/* ---------------- progress ---------------- */
const Progress = {
  key: 'praveena.studied',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch { return {}; } },
  set(id, v) { const s = this.get(); if (v) s[id] = 1; else delete s[id]; localStorage.setItem(this.key, JSON.stringify(s)); },
  has(id) { return !!this.get()[id]; },
};

/* ---------------- page builder ---------------- */
function buildPage(root, { key, deva, title, lead, sections }) {
  root.innerHTML = '';
  const head = el(`<header class="chapter"><div class="deva" aria-hidden="true">${deva}</div><h1>${title}</h1><p class="lead">${lead}</p><ul class="toc"></ul></header>`);
  root.appendChild(head);
  const toc = $('.toc', head);
  for (const s of sections) {
    const id = `${key}-${s.id}`;
    toc.appendChild(el(`<li><a href="#/${key}/${s.id}" class="${Progress.has(id) ? 'done' : ''}" data-toc="${id}">${s.short || s.title}</a></li>`));
    const sec = el(`<section class="topic" id="${id}"><div class="topic-head"><div><h2>${s.title}</h2>${s.sub ? `<p class="sub">${s.sub}</p>` : ''}${s.exam ? `<div class="exam-tag">${s.exam.map((e) => `<span>${e}</span>`).join('')}</div>` : ''}</div><button class="studied" aria-pressed="${Progress.has(id)}"><span class="box">${Progress.has(id) ? '✓' : ''}</span>Studied</button></div><div class="topic-body"></div></section>`);
    const btn = $('.studied', sec);
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('aria-pressed') !== 'true'; Progress.set(id, v); btn.setAttribute('aria-pressed', v); $('.box', btn).textContent = v ? '✓' : '';
      const t = $(`[data-toc="${id}"]`, toc); if (t) t.classList.toggle('done', v);
    });
    root.appendChild(sec);
    try { s.render($('.topic-body', sec)); } catch (e) { console.error(s.id, e); $('.topic-body', sec).innerHTML = `<p class="t-bad">This widget failed to load: ${e.message}</p>`; }
    const pr = (window.PRACTICE || {})[id];
    if (pr) sec.appendChild(practiceBlock(pr));
  }
}
function practiceBlock(list) {
  const box = el(`<div class="practice"><div class="practice-head"><p class="lab-title">Practice: ${list.length} questions</p><button class="btn ghost" type="button">Show all answers</button></div><ol class="pq">${list.map(([q, a]) => `<li><p>${q}</p><details><summary>Answer</summary><div class="ans">${a}</div></details></li>`).join('')}</ol></div>`);
  const btn = $('button', box);
  btn.addEventListener('click', () => { const open = btn.textContent.startsWith('Show'); $$('details', box).forEach((d) => d.open = open); btn.textContent = open ? 'Hide all answers' : 'Show all answers'; });
  return box;
}
function segmented(options, value, onChange) {
  const wrap = el(`<div class="seg" role="group"></div>`);
  options.forEach(([v, label]) => {
    const b = el(`<button type="button" aria-pressed="${v === value}">${label}</button>`);
    b.addEventListener('click', () => { $$('button', wrap).forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); onChange(v); });
    wrap.appendChild(b);
  });
  return wrap;
}
function signSelect(val) { return `<select>${SIGNS.map((s, i) => `<option value="${i}" ${i === val ? 'selected' : ''}>${s.n}</option>`).join('')}</select>`; }
function chartPicker(onPick, selected) {
  const s = el(`<label class="field">Load a chart from a past paper<select>${EXAM_CHARTS.map((c) => `<option value="${c.id}" ${c.id === selected ? 'selected' : ''}>${c.title}</option>`).join('')}</select></label>`);
  $('select', s).addEventListener('change', (e) => onPick(EXAM_CHARTS.find((c) => c.id === e.target.value)));
  return s;
}
/* editable chart form: returns element; calls onChange(chart) */
function chartForm(chart, onChange) {
  const rows = ['Lagna', ...PORDER.filter((p) => p !== 'Ketu')];
  const f = el(`<div class="tbl-wrap"><table><thead><tr><th>Point</th><th>Sign</th><th class="c">Deg</th><th class="c">Min</th></tr></thead><tbody></tbody></table></div>`);
  const tb = $('tbody', f);
  const fill = (c) => {
    tb.innerHTML = '';
    rows.forEach((r) => {
      const l = r === 'Lagna' ? c.lagna : c.pl[r]; const d = degIn(l); let D = Math.floor(d), M = Math.round((d - D) * 60); if (M === 60) { D++; M = 0; }
      const tr = el(`<tr data-k="${r}"><td>${r === 'Lagna' ? '<b class="t-gold">Lagna</b>' : `<span style="color:${PL[r].col}">${PL[r].sym}</span> ${r}`}</td><td class="field">${signSelect(signOf(l))}</td><td class="field c"><input type="number" min="0" max="29" value="${D}" aria-label="${r} degrees"></td><td class="field c"><input type="number" min="0" max="59" value="${M}" aria-label="${r} minutes"></td></tr>`);
      tb.appendChild(tr);
    });
  };
  fill(chart);
  f.addEventListener('input', () => {
    const c = { id: 'custom', title: 'Custom chart', pl: {}, retro: chart.retro || [] };
    $$('tr[data-k]', tb).forEach((tr) => {
      const k = tr.dataset.k, s = +$('select', tr).value, ins = $$('input', tr); const l = s * 30 + Math.min(29, +ins[0].value || 0) + Math.min(59, +ins[1].value || 0) / 60;
      if (k === 'Lagna') c.lagna = l; else c.pl[k] = l;
    });
    c.pl.Ketu = norm(c.pl.Rahu + 180); chart = c; onChange(c);
  });
  f.load = (c) => { chart = c; fill(c); };
  return f;
}

/* ---------------- starfield ---------------- */
function starfield() {
  const cv = $('#stars'), ctx = cv.getContext('2d'); let stars = [];
  const size = () => { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; stars = Array.from({ length: Math.round(innerWidth * innerHeight / 5200) }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.1 + .2, p: Math.random() * 6.28, s: .3 + Math.random() * .9 })); };
  size(); addEventListener('resize', size);
  const draw = (t) => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const s of stars) { const a = REDUCED ? .5 : .35 + .35 * Math.sin(s.p + t / 1000 * s.s); ctx.globalAlpha = a; ctx.fillStyle = s.r > 1 ? '#f3dca0' : '#dfe6f5'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * devicePixelRatio, 0, 6.283); ctx.fill(); }
    if (!REDUCED) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------------- animation loop registry (stops off-screen) ---------------- */
const Loops = new Set();
function addLoop(fn, node) {
  const L = { fn, node, visible: true, running: !REDUCED };
  const io = new IntersectionObserver(([e]) => { L.visible = e.isIntersecting; }, { threshold: 0 });
  io.observe(node); L.io = io; Loops.add(L); return L;
}
let lastT = performance.now();
function tick(t) {
  const dt = Math.min(64, t - lastT); lastT = t;
  for (const L of Loops) { if (!document.body.contains(L.node)) { L.io.disconnect(); Loops.delete(L); continue; } if (L.visible && L.running) L.fn(dt, t); }
  requestAnimationFrame(tick);
}
function playButton(L, labels = ['Pause', 'Play']) {
  const b = el(`<button class="btn ghost" type="button">${L.running ? labels[0] : labels[1]}</button>`);
  b.addEventListener('click', () => { L.running = !L.running; b.textContent = L.running ? labels[0] : labels[1]; });
  return b;
}

/* ---------------- router ---------------- */
const App = {
  pages: {}, chartStyle: localStorage.getItem('praveena.chart') || 'south',
  register(key, fn) { this.pages[key] = fn; },
  start() {
    starfield(); requestAnimationFrame(tick);
    const tb = $('#theme-btn');
    const setLabel = () => tb.setAttribute('aria-label', document.documentElement.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    tb.addEventListener('click', () => { const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = t; localStorage.setItem('praveena.theme', t); setLabel(); });
    setLabel();
    const bar = $('#readbar');
    addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; }, { passive: true });
    addEventListener('hashchange', () => this.route());
    this.route();
  },
  current: null,
  route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const key = parts[0] || '', sub = parts[1];
    $$('.nav').forEach((a) => a.classList.toggle('active', a.dataset.route === key));
    const main = $('#app');
    if (this.current !== key) {
      if (this.cleanup) { try { this.cleanup(); } catch (e) { console.error(e); } this.cleanup = null; }
      this.current = key; (this.pages[key] || this.pages[''])(main);
      if (!sub) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
    }
    if (sub) { const t = document.getElementById(`${key}-${sub}`); if (t) setTimeout(() => t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }), 30); }
  },
};
