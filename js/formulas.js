/* Formula sheet — every formula in one place, with a worked example */
const FORMULAS = [
  { g: 'time', t: 'Hindu units of time', f: '1 day = 60 ghatis · 1 ghati = 60 vighatis (palas) = 24 min · 1 vighati = 60 vipalas = 24 s', ex: '1 hour = 2½ ghatis; 1 minute = 2½ vighatis; 1 second = 2½ vipalas.', tag: 'Jun 26 Q4' },
  { g: 'time', t: 'Hours ↔ ghatis', f: 'Ghatis = hours × 2.5 &nbsp;&nbsp; Hours = ghatis ÷ 2.5 (or ghatis × 24 min + vighatis × 24 s)', ex: '11 h 30 m × 2.5 = 28.75 = 28 gh 45 vig. &nbsp; 30 gh 48 pal = 720 min + 19 m 12 s = 12 h 19 m 12 s.', tag: 'Jun 26 Q4' },
  { g: 'time', t: 'Arc and time', f: '360° = 24 h · 15° = 1 h · 1° = 4 min · 1′ = 4 s', ex: 'A place 9°39′ west of the standard meridian is 9°39′ × 4 = 38 m 36 s behind.', tag: 'Dec 25 Q5e' },
  { g: 'time', t: 'Local Mean Time', f: 'LMT = IST ± (longitude − 82°30′) × 4 min &nbsp; (+ if east of 82°30′, − if west)', ex: 'Mumbai 72°51′, IST 10:00 → 9°39′ west → −38 m 36 s → LMT 09:21:24.', tag: 'Asked in 5 papers' },
  { g: 'time', t: 'GMT and IST', f: 'IST = GMT + 5 h 30 m (82°30′ × 4 min = 330 min) · LMT = GMT + longitude × 4 min (east)', ex: 'Delhi 77°13′E: LMT = GMT + 5 h 08 m 52 s.', tag: 'Dec 24 Q10' },
  { g: 'time', t: 'Sidereal day', f: 'Sidereal day ≈ 23 h 56 m 4 s = solar day − 3 m 56 s', ex: 'Sidereal time at noon grows about 4 minutes every day — built into the table of ascendants.', tag: 'Jun 26 Q3' },
  { g: 'time', t: 'Sunrise correction (notes)', f: 'Centre-of-disc sunrise = upper-limb sunrise + 3 m 30 s (refraction + half the Sun\'s diameter)', ex: 'Ephemeris 05:34:00 → corrected 05:37:30.', tag: 'Notes' },
  { g: 'time', t: 'Dinamana, ratrimana, horas', f: 'Dinamana = sunset − sunrise · Ratrimana = next sunrise − sunset · day hora = dinamana ÷ 12 · night hora = ratrimana ÷ 12', ex: 'Sunrise 06:18, sunset 17:58 → dinamana 11 h 40 m → each day hora 58 m 20 s.', tag: 'Dec 23 Q1' },
  { g: 'time', t: 'Hora lords', f: 'Hora 1 = day lord; then Chaldean order Saturn → Jupiter → Mars → Sun → Venus → Mercury → Moon (= 6th lord in weekday order)', ex: 'Monday: Moon, Saturn, Jupiter, Mars, Sun → 5th hora = Sun. Day lord rules horas 1, 8, 15, 22.', tag: 'Dec 23 Q5j, Dec 25 Q5a' },
  { g: 'time', t: 'Gulika and time upagrahas', f: 'Day ÷ 8 parts, lords from the weekday lord (night: from the 5th lord); 8th part lordless. Saturn\'s part = Gulika, Sun = Kaala, Mars = Mrityu, Mercury = Ardhaprahara, Jupiter = Yamaghantaka', ex: 'Sunday day 06:12–18:02 → part = 1 h 28 m 45 s; Saturn is 7th → Gulika 15:04:30–16:33:15.', tag: 'Dec 25 Q1b' },

  { g: 'panchanga', t: 'Tithi', f: 'Tithi = ⌊(Moon − Sun) ÷ 12°⌋ + 1 &nbsp; (add 360° if Moon < Sun) · 1–15 Shukla, 16–30 Krishna', ex: 'Moon − Sun = 216° → 18 + 1 = 19 → Krishna Chaturthi.', tag: 'Jun 25 Q2, Dec 24 Q7' },
  { g: 'panchanga', t: 'Karana', f: 'Karana = ⌊(Moon − Sun) ÷ 6°⌋ + 1 · 1 = Kimstughna · 2–57: Bava, Balava, Kaulava, Taitila, Gara, Vanija, Vishti repeating · 58 Shakuni, 59 Chatushpada, 60 Naga', ex: '237.5° ÷ 6 = 39.6 → karana 40 → (40 − 2) mod 7 = 3 → Taitila.', tag: 'Jun 24 Q4' },
  { g: 'panchanga', t: 'Yoga', f: 'Yoga = ⌊(Sun + Moon) ÷ 13°20′⌋ + 1 &nbsp; (expunge 360° first)', ex: 'Sun 40°15′ + Moon 160°10′ = 200°25′ ÷ 13°20′ = 15.03 → 16th yoga Siddhi.', tag: 'Dec 23 Q5i' },
  { g: 'panchanga', t: 'Nakshatra and pada', f: 'Nakshatra = ⌊longitude ÷ 13°20′⌋ + 1 · pada = ⌊remainder ÷ 3°20′⌋ + 1 (remainder fraction <.25, <.5, <.75, else 4)', ex: '145° ÷ 13°20′ = 10.875 → 11th Purva Phalguni, pada 4.', tag: 'Dec 24 Q7' },
  { g: 'panchanga', t: 'Zodiac arithmetic', f: '1 sign = 30° · 1 nakshatra = 13°20′ · 1 pada = 3°20′ · 27 × 4 = 108 padas · 9 padas per sign · 1 tithi = 12° · 1 karana = 6°', ex: '"5s 15°20′" = 5 signs complete + 15°20′ = 165°20′ = Virgo 15°20′.', tag: 'Basics' },
  { g: 'panchanga', t: 'Tithi angle ranges', f: 'Tithi n spans (n − 1) × 12° to n × 12° of Moon − Sun', ex: 'Saptami 72°–84° (Shukla) / 252°–264° (Krishna); Shukla Chaturdashi 156°–168°.', tag: 'Dec 25 Q5h, Dec 23 Q5c' },
  { g: 'panchanga', t: 'Abhijit', f: 'Abhijit = 276°40′ to 280°53′20″ (last pada of Uttara Ashadha + first 1/15 of Shravana)', ex: 'Capricorn 6°40′ to 10°53′20″.', tag: 'Dec 25 Q5j' },

  { g: 'dasha', t: 'Vimshottari order and years', f: 'Ketu 7 · Venus 20 · Sun 6 · Moon 10 · Mars 7 · Rahu 18 · Jupiter 16 · Saturn 19 · Mercury 17 = 120 years', ex: 'Nakshatra lords repeat this order from Ashwini (Ketu) to Revati (Mercury).', tag: 'Every Paper II' },
  { g: 'dasha', t: 'Balance at birth', f: 'Balance = (nakshatra end point − Moon\'s position) × dasha years of the nakshatra lord ÷ 13°20′ &nbsp; (= pending transit ÷ 800′ × years)', ex: 'Notes: Moon Gemini 21°15′ (81°15′) in Punarvasu, ends 93°20′ → pending 12°05′ = 725′ → 725 ÷ 800 × 16 = 14.5 y = 14 y 6 m (Jupiter). &nbsp; Moon Cancer 10°15′: (106°40′ − 100°15′) × 19 ÷ 13°20′ = 9.144 y.', tag: 'Jun 26 Q1B, every Paper II' },
  { g: 'dasha', t: 'Years → years, months, days', f: 'Dasha year = 360 days: months = fraction × 12 · days = remaining fraction × 30 · add Y/M/D to the birth date', ex: '9.144 y → 9 y; 0.144 × 12 = 1.725 → 1 m; 0.725 × 30 = 22 d. Notes: Jupiter 14 y 6 m from 24-12-2018 → 23-06-2033.', tag: 'Dasha questions' },
  { g: 'dasha', t: 'Antardasha (bhukti)', f: 'AD length = MD years × AD years ÷ 120 · first AD = MD lord itself · ×360 for days', ex: 'Notes: Ketu/Ketu = 7 × 7 ÷ 120 = 0.40833 y × 360 = 147 days = 4 m 27 d. Saturn/Mercury = 19 × 17 ÷ 120 = 2 y 8 m 9 d.', tag: 'Jun 24 Q1, Dec 23 Q4' },
  { g: 'dasha', t: 'Pratyantardasha', f: 'PD length = MD × AD × PD ÷ 120²  (years)', ex: 'Sun MD, Sun AD, Sun PD = 6 × 6 × 6 ÷ 14400 = 0.015 y ≈ 5.4 days.', tag: 'Optional' },

  { g: 'varga', t: 'D9 Navamsha', f: '9 parts of 3°20′ · movable sign: count from itself · fixed: from the 9th · dual: from the 5th · shortcut: ⌊longitude ÷ 3°20′⌋ mod 12', ex: 'Taurus 15°22′ = 5th navamsha, fixed → count 5 from Capricorn → Taurus (vargottama).', tag: 'Every Paper II' },
  { g: 'varga', t: 'D30 Trimshamsha', f: 'Odd: 0–5 Mars (Aries), 5–10 Saturn (Aquarius), 10–18 Jupiter (Sagittarius), 18–25 Mercury (Gemini), 25–30 Venus (Libra) · Even: 0–5 Venus (Taurus), 5–12 Mercury (Virgo), 12–20 Jupiter (Pisces), 20–25 Saturn (Capricorn), 25–30 Mars (Scorpio)', ex: 'Venus Cancer 11°17′ → even, 5–12 → Virgo.', tag: 'Jun 24, Dec 25, Jun 23' },
  { g: 'varga', t: 'D10 Dashamsha', f: '10 parts of 3° · odd sign: from itself · even sign: from the 9th', ex: 'Gemini 14° → part 5 → Libra.', tag: 'Dec 24, Jun 25, Dec 23' },
  { g: 'varga', t: 'D7 Saptamsha', f: '7 parts of 4°17′08″ · odd: from itself · even: from the 7th', ex: 'Cancer 20° → part 5 from Capricorn → Taurus.', tag: 'Jun 26 Q2, Dec 24 Q3' },
  { g: 'varga', t: 'D3 Drekkana', f: '0–10°: same sign · 10–20°: 5th · 20–30°: 9th', ex: 'Leo 18° → Sagittarius.', tag: 'Dec 24 Q3' },
  { g: 'varga', t: 'D2 Hora', f: 'Odd sign: 0–15 Sun (Leo), 15–30 Moon (Cancer) · even sign: reverse', ex: 'Taurus 10° → Moon\'s hora (Cancer).', tag: 'Shadvarga' },
  { g: 'varga', t: 'D12, D4, D16, D40, D60', f: 'D12: 2°30′ parts from itself · D4: 7°30′ → 1st, 4th, 7th, 10th · D16: 1°52′30″ from Aries / Leo / Sagittarius (movable / fixed / dual) · D40: 0°45′ from Aries (odd) / Libra (even) · D60: 0°30′ from itself', ex: 'D40 Khavedamsha divides a sign into 40 parts of 0°45′.', tag: 'Dec 25 Q5c' },
  { g: 'varga', t: 'D20, D24, D27, D45 (notes)', f: 'D20 (1°30′): movable from Aries · fixed from Sagittarius · dual from Leo<br>D24 (1°15′): odd from Leo · even from Cancer<br>D27 (1°06′40″): fire from Aries · earth from Cancer · air from Libra · water from Capricorn<br>D45 (0°40′): movable from Aries · fixed from Leo · dual from Sagittarius', ex: 'Notes: Moon Libra 24°14′ → D20 part 17 from Aries = Leo; Mars Pisces 6°07′ → D24 part 5 from Cancer = Scorpio.', tag: 'Notes summary table' },
  { g: 'varga', t: 'Varga groups', f: 'Shadvarga D1 D2 D3 D9 D12 D30 · Saptavarga + D7 · Dashavarga + D10 D16 D60 · Shodashavarga + D4 D20 D24 D27 D40 D45', ex: '36 drekkanas and 84 saptamshas in the zodiac.', tag: 'Jun 26 Q5, Dec 24 Q4' },

  { g: 'bhava', t: 'Shripati bhavas', f: '4th = MC + 180° · 7th = Asc + 180° · each quadrant ÷ 6: madhyas at 2/6 and 4/6, sandhis at the odd sixths', ex: 'Asc 2s13°37′, IC 5s08°53′: arc 85°16′ ÷ 6 = 14°12′40″ → 2nd madhya 3s12°02′20″.', tag: 'Jun 24 Q3' },
  { g: 'bhava', t: 'Bhavat bhavam', f: 'Nth from the Nth = house (2N − 1) · loss of a house = the 12th from it', ex: '4th from 4th = 7th (mother); 12th from 2nd = 1st (loss of wealth).', tag: 'Predictive' },
  { g: 'bhava', t: 'Sun\'s house by time of birth', f: 'House ≈ 12 − ⌊hours after sunrise ÷ 2⌋', ex: 'Noon → 10th; sunset → 7th; 1 hour before sunrise → 1st.', tag: 'Jun 26 Q1A' },

  { g: 'astro', t: 'Ayanamsha', f: 'Nirayana = Sayana − Ayanamsha · Sayana = Nirayana + Ayanamsha · precession ≈ 50.29″ / year (1° in ~72 years)', ex: '2026, Lahiri ≈ 24°13′: Sayana 300° → Nirayana 275°47′ = Capricorn 5°47′.', tag: 'Asked in 6 papers' },
  { g: 'astro', t: 'Sun-based upagrahas', f: 'Dhuma = Sun + 133°20′ · Vyatipata = 360° − Dhuma · Parivesha = Vyatipata + 180° · Indrachapa = 360° − Parivesha · Upaketu = Indrachapa + 16°40′ (= Sun − 30°)', ex: 'Sun 113° → Dhuma 246°20′, Pata 113°40′, Paridhi 293°40′ (Capricorn 23°40′).', tag: 'Jun 24 Q7, Jun 26 Q10' },
  { g: 'astro', t: 'Upagraha lordship (notes)', f: 'Sun → Kaala · Moon → Paridhi · Mars → Dhuma · Mercury → Ardhaprahara · Jupiter → Yamaghantaka · Venus → Indrachapa · Saturn → Gulika (Mandi) · Rahu → Pata · Ketu → Upaketu', ex: 'Dhuma = Sun + 4s 13°20′ — that is the span of 10 nakshatras.', tag: 'Notes' },
  { g: 'astro', t: 'Moon\'s phase', f: 'Elongation e = Moon − Sun · illuminated ≈ (1 − cos e) ÷ 2 · Amavasya 0°, Purnima 180°', ex: 'e = 90° → half lit (first quarter, Shukla Ashtami).', tag: 'Jun 26 Q6d' },
  { g: 'astro', t: 'Eclipse condition', f: 'Moon\'s latitude ≈ 5°9′ × sin(Moon − Rahu) must be near 0 at Amavasya (solar) or Purnima (lunar)', ex: 'Why not every month: the 5° tilt usually puts the Moon above or below the Sun-Earth line.', tag: 'Jun 25 Q6' },
  { g: 'astro', t: 'Nodes and combustion', f: 'Ketu = Rahu + 180° · combust within: Moon 12°, Mars 17°, Mercury 14° (12° R), Jupiter 11°, Venus 10° (8° R), Saturn 15°', ex: 'Rahu Aries 22°51′ → Ketu Libra 22°51′.', tag: 'Dec 24 Q6, Dec 24 P2 Q8' },
  { g: 'astro', t: 'Key constants', f: 'Obliquity 23°26′ · zodiac 18° wide · synodic month 29.53 d · sidereal month 27.32 d · tropical year 365.2422 d · sidereal year 365.2564 d', ex: 'Tropics at 23°27′ N and S.', tag: 'Fill-ins' },

  { g: 'pred', t: 'Aspects', f: 'All planets: 7th · Mars + 4th, 8th · Jupiter (and Rahu, Ketu) + 5th, 9th · Saturn + 3rd, 10th', ex: 'Saturn in 4th aspects 6th, 10th, 1st.', tag: 'Dec 23 Q6c' },
  { g: 'pred', t: 'Panchadha maitri', f: 'Temporary friend if in 2, 3, 4, 10, 11, 12 from the planet · compound: F+F Adhimitra · N+F Mitra · F+E or E+F Sama · N+E Shatru · E+E Adhishatru', ex: 'Jupiter → Venus natural enemy, Venus 4th → temp friend → Sama.', tag: 'Dec 24 Q10' },
  { g: 'pred', t: 'Functional lords', f: 'Yogakaraka = owns a kendra and a trikona · Badhaka house: 11th movable, 9th fixed, 7th dual lagna · Marakas = 2nd and 7th lords', ex: 'Saturn: YK for Taurus & Libra · Mars: Cancer & Leo · Venus: Capricorn & Aquarius.', tag: 'Every Paper II' },
  { g: 'pred', t: 'House groups', f: 'Kendra 1 4 7 10 · Trikona 1 5 9 · Panaphara 2 5 8 11 · Apoklima 3 6 9 12 · Dusthana 6 8 12 · Upachaya 3 6 10 11 · Trishadaya 3 6 11 · Maraka 2 7', ex: 'Moksha 4 8 12 · Artha 2 6 10 · Kama 3 7 11 · Dharma 1 5 9.', tag: 'Predictive' },
  { g: 'pred', t: 'Baladi avastha', f: '6° bands — odd sign: Bala, Kumara, Yuva, Vriddha, Mrita · even sign: reverse', ex: 'Taurus 20° (even) → Kumara.', tag: 'Jun 23 Q8g' },
  { g: 'pred', t: 'Exaltation points', f: 'Sun Ar 10 · Moon Ta 3 · Mars Cp 28 · Mercury Vi 15 · Jupiter Cn 5 · Venus Pi 27 · Saturn Li 20 · debilitation = opposite sign, same degree', ex: 'Jupiter debilitated at Capricorn 5°.', tag: 'Every Paper II' },
  { g: 'pred', t: 'Moon and Sun yogas', f: 'From Moon (no Sun): 2nd Sunapha · 12th Anapha · both Durudhara · neither Kemadruma · from Sun (no Moon, Rahu, Ketu): 2nd Vesi · 12th Vosi (benefic, per notes) · both Ubhayachari', ex: 'Jupiter in a kendra from the Moon → Gajakesari.', tag: 'Dec 23 Q8' },
];
window.FORMULAS = FORMULAS;
/* one line per rule, so formulas never run together */
const flines = (txt, re) => txt.split(re).map((x) => x.trim()).filter(Boolean).map((x) => `<li>${x.charAt(0).toUpperCase() + x.slice(1)}</li>`).join('');
(() => {
  const GROUPS = [['time', 'Time, place and horas', 'Ghatis, arc to time, LMT, sidereal time, horas and Gulika.'], ['panchanga', 'Panchanga', 'Tithi, karana, yoga, nakshatra and their angle ranges.'], ['dasha', 'Vimshottari dasha', 'Order, balance, antardasha and pratyantardasha.'], ['varga', 'Divisional charts', 'The placement rule for every varga in the syllabus.'], ['bhava', 'Houses', 'Shripati cusps, bhavat bhavam and the Sun by time of day.'], ['astro', 'Astronomy', 'Ayanamsha, upagrahas, phases, eclipses, combustion and constants.'], ['pred', 'Predictive rules', 'Aspects, relationships, functional lords, house groups and yogas.']];
  const SECTIONS = GROUPS.map(([id, title, sub]) => ({ id, title, sub, short: title, render: (b) => {
    const list = FORMULAS.filter((f) => f.g === id);
    b.appendChild(el(`<div class="fgrid">${list.map((f) => `<article class="fcard" data-search="${(f.t + ' ' + f.f + ' ' + f.ex).toLowerCase().replace(/"/g, '')}"><header><h3>${f.t}</h3><span class="pill gold">${f.tag}</span></header><ul class="fbox">${flines(f.f, /\s*(?:·|<br>|(?:&nbsp;\s*)+)\s*/)}</ul><div class="fex"><b>Example</b><ul>${flines(f.ex, /\s*(?:;|(?:&nbsp;\s*)+)\s*/)}</ul></div></article>`).join('')}</div>`));
  } }));
  App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.formulas = SECTIONS.length;
  App.register('formulas', (root) => {
    buildPage(root, { key: 'formulas', deva: 'सूत्र', title: 'Formula sheet', lead: `All ${FORMULAS.length} formulas and placement rules from the four subjects, each with a worked example. Search, or print it for last-minute revision.`, sections: SECTIONS });
    const bar = el(`<div class="controls fsearch"><label class="field" style="flex:1 1 260px">Search formulas<input type="search" placeholder="e.g. karana, navamsha, LMT"></label><button class="btn" type="button">Print / save as PDF</button><span class="small muted"></span></div>`);
    $('.chapter', root).appendChild(bar);
    const inp = $('input', bar), count = $('span', bar);
    inp.addEventListener('input', () => { const q = inp.value.trim().toLowerCase(); let n = 0; $$('.fcard', root).forEach((c) => { const ok = !q || c.dataset.search.includes(q); c.hidden = !ok; if (ok) n++; }); $$('.topic', root).forEach((s) => { s.hidden = !$$('.fcard', s).some((c) => !c.hidden); }); count.textContent = q ? `${n} match${n === 1 ? '' : 'es'}` : ''; });
    $('button', bar).onclick = () => print();
  });
})();
