/* Worked examples: every number the notes and past papers print, recomputed by the site. */
module.exports = (t, S) => {
  const eq = t.eq;
  const L = (s, d, m = 0) => s * 30 + d + m / 60;
  const SN = (i) => S.SIGNS[i].n;
  with (S) {
  /* ---- Worked examples from the notes and past papers ---- */
  {
const L = (s, d, m = 0) => s * 30 + d + m / 60;
const SN = (i) => SIGNS[i].n;
const bal = (lon) => { const k = nakOf(lon); return (k.start + NAKSPAN - norm(lon)) * PL[k.lord].dasha / NAKSPAN; };
const ymd = (y) => { const Y = Math.floor(y + 1e-9), mf = (y - Y) * 12, M = Math.floor(mf + 1e-9), D = Math.round((mf - M) * 30); return `${Y}y ${M}m ${D}d`; };
const lmt = (ist, d, m) => ist + ((d + m / 60) - 82.5) * 4;

// --- dasha
eq('notes example Gemini 21°15′ → Jupiter 14.5y', bal(L(2, 21, 15)).toFixed(2), '14.50');
eq('Moon Cancer 10°15′ balance', ymd(bal(L(3, 10, 15))), '9y 1m 22d');
eq('Moon Aries 0 → Ketu 7', bal(0).toFixed(3) + ' ' + nakOf(0).lord, '7.000 Ketu');
eq('Moon Leo 20 → Venus 10', bal(L(4, 20)).toFixed(3) + ' ' + nakOf(L(4, 20)).lord, '10.000 Venus');
eq('Sat/Mer AD', ymd(19 * 17 / 120), '2y 8m 9d');
eq('Ketu/Ketu (notes 4m27d)', ymd(7 * 7 / 120), '0y 4m 27d');
eq('232° lord', nakOf(232).n + ' ' + nakOf(232).lord, 'Jyeshtha Mercury');
eq('341° lord', nakOf(341).n + ' ' + nakOf(341).lord, 'Uttara Bhadrapada Saturn');
eq('Jun24 Moon Libra 21°12′ lord', nakOf(L(6, 21, 12)).n + ' ' + nakOf(L(6, 21, 12)).lord, 'Vishakha Jupiter');
// --- nakshatra
eq('100° nak/pada', nakOf(100).n + ' ' + nakOf(100).pada, 'Pushya 3');
eq('232° pada', nakOf(232).pada, 2);
eq('145° nak/pada', nakOf(145).n + ' ' + nakOf(145).pada, 'Purva Phalguni 4');
eq('Dec24 Sun', nakOf(L(11, 19, 26)).n + ' ' + nakOf(L(11, 19, 26)).pada, 'Revati 1');
eq('Dec24 Moon', nakOf(L(6, 25, 26)).n + ' ' + nakOf(L(6, 25, 26)).pada, 'Vishakha 2');
// --- panchanga
let t = tithiOf(10, 130); eq('Sun10 Moon130 tithi', t.paksha + ' ' + t.name, 'Shukla Ekadashi');
eq('Sun10 Moon130 yoga', yogaOf(10, 130).name, 'Vriddhi');
eq('Sun10 Moon130 karana', karanaOf(10, 130).name, 'Vanija');
t = tithiOf(300, 290); eq('Sun300 Moon290 tithi', t.name, 'Amavasya'); eq('Sun300 Moon290 karana', karanaOf(300, 290).name, 'Chatushpada');
t = tithiOf(0, 200); eq('elong 200', t.paksha + ' ' + t.name, 'Krishna Dwitiya');
t = tithiOf(L(11, 19, 26), L(6, 25, 26)); eq('Dec24 tithi', t.paksha + ' ' + t.name, 'Krishna Chaturthi');
eq('Dec23 yoga', yogaOf(L(1, 10, 15), L(5, 10, 10)).name, 'Siddhi');
eq('karana for 237.5°', karanaOf(0, 237.5).name, 'Taitila');
eq('Shukla Ashtami range start', tithiOf(0, 84.01).name, 'Ashtami'); eq('Shukla Ashtami range end', tithiOf(0, 95.99).name, 'Ashtami');
eq('Saptami 72-84', tithiOf(0, 72.01).name + tithiOf(0, 83.99).name, 'SaptamiSaptami');
eq('Chaturdashi 156-168', tithiOf(0, 156.01).name + tithiOf(0, 167.99).name, 'ChaturdashiChaturdashi');
// --- vargas
const vg = (v, l) => SN(VARGAS[v].f(l));
eq('Mars Aries 25 D9', vg('D9', L(0, 25)), 'Scorpio');
eq('Jup Taurus 8 D30', vg('D30', L(1, 8)), 'Virgo');
eq('Sun Gemini 14 D10', vg('D10', L(2, 14)), 'Libra');
eq('Moon Cancer 20 D7', vg('D7', L(3, 20)), 'Taurus');
eq('Venus Leo 18 D3', vg('D3', L(4, 18)), 'Sagittarius');
eq('Venus Cancer 11°17 D30', vg('D30', L(3, 11, 17)), 'Virgo');
eq('Taurus 15°22 D9 vargottama', vg('D9', L(1, 15, 22)), 'Taurus');
eq('Taurus 10 D2', vg('D2', L(1, 10)), 'Cancer');
// notes D4 example: Sun in 15-22°30 → 7th; check rule generically
eq('D4 Aries 16 → Libra', vg('D4', L(0, 16)), 'Libra');
// notes D10 example: Jupiter 6th amsha of even sign, count 6 from 9th → if Jupiter in Scorpio(7): 9th=Cancer.. notes text says 9th from Jupiter is Taurus → Jupiter in Virgo? Taurus is 9th from Virgo. 6th from Taurus = Libra; notes say Sagittarius (typo-prone). Check rule only:
eq('D10 Virgo 16 (even, part 6 from 9th=Taurus)', vg('D10', L(5, 16)), 'Libra');
// --- LMT
eq('Kolkata 12:00', clock(lmt(720, 88, 22)), '12:23:28');
eq('Mumbai 10:00', clock(lmt(600, 72, 51)), '09:21:24');
eq('Chennai 06:00', clock(lmt(360, 80, 17)), '05:51:08');
eq('Delhi GMT offset', hms(L(0, 77, 13) * 4), '5h 08m 52s');
// --- time
eq('11h30 → ghatis', (11.5 * 2.5).toFixed(2), '28.75');
eq('17h15 → ghatis', (17.25 * 2.5).toFixed(3), '43.125');
eq('30gh48pal', hms(30 * 24 + 48 * 0.4), '12h 19m 12s');
eq('27gh27pal', hms(27 * 24 + 27 * 0.4), '10h 58m 48s');
eq('12gh30vig', hms(12 * 24 + 30 * 0.4), '5h 00m 00s');
eq('7h12 → 18 gh', (7.2 * 2.5).toFixed(1), '18.0');
eq('Dinamana 11h40 → gh', (11 + 40 / 60) * 2.5 >= 29.16 && (11 + 40 / 60) * 2.5 < 29.17, true);
eq('2 ghatis after 6:30', clock(390 + 48).slice(0, 5), '07:18');
eq('day hora 11h40/12', hms(700 / 12), '0h 58m 20s');
// gulika: Sunday 06:12–18:02
const part = (1082 - 372) / 8; eq('Gulika start', clock(372 + 6 * part), '15:04:30'); eq('Gulika end', clock(372 + 7 * part), '16:33:15');
// --- hora
const horaLord = (w, nn) => CHALDEAN[(CHALDEAN.indexOf(WEEK_LORD[w]) + nn - 1) % 7];
eq('Mon 5th hora', horaLord(1, 5), 'Sun'); eq('Thu 1st', horaLord(4, 1), 'Jupiter'); eq('Sun 2nd', horaLord(0, 2), 'Venus'); eq('Tue 3rd', horaLord(2, 3), 'Venus');
eq('day lord repeats at 8,15,22', [8, 15, 22].map((x) => horaLord(3, x)).join(), 'Mercury,Mercury,Mercury');
// --- upagrahas
const up = (s) => { const dh = norm(s + 133 + 1 / 3), vy = norm(360 - dh), pa = norm(vy + 180), ic = norm(360 - pa), uk = norm(ic + 16 + 2 / 3); return [dh, vy, pa, ic, uk].map((x) => dms(x)); };
eq('Sun 113 chain', up(113).join(' '), "246°20' 113°40' 293°40' 66°20' 83°00'");
eq('Sun 75 chain', up(75).join(' '), "208°20' 151°40' 331°40' 28°20' 45°00'");
eq('Sun 40 chain', up(40).join(' '), "173°20' 186°40' 6°40' 353°20' 10°00'");
eq('Upaketu = Sun − 30 (Sun 200)', up(200)[4], "170°00'");
// --- ayanamsha
eq('300 − 24°13′', fmtLon(300 - (24 + 13 / 60)), "Capricorn 5°47'");
eq('100 − 24', fmtLon(76), "Gemini 16°00'");
// --- shripati example (Asc Taurus 15, MC Aquarius 5)
const A = 45, M = 305, I = norm(M + 180), arc = norm(I - A);
eq('Shripati 2nd madhya', fmtLon(A + arc / 3), "Gemini 11°40'"); eq('Shripati 3rd madhya', fmtLon(A + 2 * arc / 3), "Cancer 8°20'"); eq('Shripati 1st sandhi', fmtLon(A + arc / 6), "Taurus 28°20'");
// notes Shripati: Asc 2s13°37', IC 5s08°53'
const nA = L(2, 13, 37), nI = L(5, 8, 53); eq('notes 1/6', dms(norm(nI - nA) / 6, true), `14°12'40"`); eq('notes 2nd madhya', fmtSLon(nA + norm(nI - nA) / 3), "3s 12°02'");
// --- predictive
const asp = (p, h) => ASPECTS[p].map((k) => ((h + k - 2) % 12) + 1).join(',');
eq('Saturn in 4th', asp('Saturn', 4), '6,10,1'); eq('Jupiter in 9th', asp('Jupiter', 9), '1,3,5'); eq('Mars in 10th', asp('Mars', 10), '1,4,5');
eq('YK Cancer/Capricorn/Libra/Taurus', [3, 9, 6, 1].map((i) => lagnaFacts(i).yk).join(), 'Mars,Venus,Saturn,Saturn');
eq('Badhaka Leo / Capricorn / Gemini', [4, 9, 2].map((i) => lagnaFacts(i).badhakaLord).join(), 'Mars,Mars,Jupiter');
eq('Marakas Aries / Scorpio', lagnaFacts(0).marakas.join() + '|' + lagnaFacts(7).marakas.join(), 'Venus,Venus|Jupiter,Venus');
eq('Lagna lord = 8th lord', SIGNS.map((s, i) => i).filter((i) => lagnaFacts(i).lord === lagnaFacts(i).eighth).map(SN).join(), 'Aries,Libra');
eq('Lagna lord debilitated in 12th', SIGNS.map((s, i) => i).filter((i) => ((PL[SIGN_LORD[i]].deb[0] - i + 12) % 12) + 1 === 12).map(SN).join(), 'Libra');
eq('Natural Sun→Mer, Mer→Sun', natRel('Sun', 'Mercury') + natRel('Mercury', 'Sun'), 'NF');
const baladi = (s, d) => { const i = Math.min(4, Math.floor(d / 6)); const nm = ['Bala', 'Kumara', 'Yuva', 'Vriddha', 'Mrita']; return isOdd(s) ? nm[i] : nm[4 - i]; };
eq('Taurus 20 Baladi', baladi(1, 20), 'Kumara'); eq('Leo 3 Baladi', baladi(4, 3), 'Bala');
// --- reasoning
eq('Sun Taurus full moon → Moon', SN((1 + 6) % 12), 'Scorpio');
// --- dignity edge cases
eq('Mercury Virgo 25 own', dignity('Mercury', L(5, 25)).t, 'Own sign');
  }
  /* ---- More paper questions ---- */
  {
const bal = (l) => { const k = nakOf(l); return (k.start + NAKSPAN - norm(l)) * PL[k.lord].dasha / NAKSPAN; };
const ymd = (y) => { const Y = Math.floor(y + 1e-9), mf = (y - Y) * 12, M = Math.floor(mf + 1e-9); return `${Y}y ${M}m ${Math.round((mf - M) * 30)}d`; };
eq('Scorpio 0 bal', bal(210).toFixed(3) + nakOf(210).lord, '4.000Jupiter');
eq('Pisces 4°38 bal', ymd(bal(L(11, 4, 38))) + ' ' + nakOf(L(11, 4, 38)).lord, '17y 1m 23d Saturn');
eq('Venus/Sun', 20 * 6 / 120, 1); eq('Moon/Mars', ymd(10 * 7 / 120), '0y 7m 0d');
eq('300 nak', nakOf(300).n + nakOf(300).pada, 'Dhanishta3'); eq('Virgo 6°48', nakOf(L(5, 6, 48)).n + nakOf(L(5, 6, 48)).pada, 'Uttara Phalguni4');
eq('Sun350 Moon20', tithiOf(350, 20).name + yogaOf(350, 20).name + karanaOf(350, 20).name, 'TritiyaVishkumbhaGara');
eq('Moon−Sun 90', tithiOf(0, 90).paksha + tithiOf(0, 90).name, 'ShuklaAshtami');
eq('Krishna Panchami range', tithiOf(0, 228.1).name + tithiOf(0, 239.9).name + tithiOf(0, 228.1).paksha, 'PanchamiPanchamiKrishna');
const vg = (v, l) => SIGNS[VARGAS[v].f(l)].n;
eq('Sat Cap 27°51 D9', vg('D9', L(9, 27, 51)), 'Virgo'); eq('Rahu Ari 22°51 D9', vg('D9', L(0, 22, 51)), 'Libra');
eq('Mars Tau 14°14 D30', vg('D30', L(1, 14, 14)), 'Pisces'); eq('Mer Vir 13°05 D10', vg('D10', L(5, 13, 5)), 'Virgo'); eq('Moon Lib 21°12 D3', vg('D3', L(6, 21, 12)), 'Gemini');
const lmt = (ist, d, m) => clock(ist + (d + m / 60 - 82.5) * 4);
eq('Guwahati 18:00', lmt(1080, 91, 45), '18:37:00'); eq('Amritsar 09:00', lmt(540, 74, 52), '08:29:28');
eq('Bangalore LMT13→IST', clock(780 - (77 + 36 / 60 - 82.5) * 4), '13:19:36'); eq('Agra GMT', clock(480 - 78 * 4), '02:48:00');
eq('5h18 gh', (5.3 * 2.5).toFixed(2), '13.25'); eq('25gh40', hms(25 * 24 + 40 * 0.4), '10h 16m 00s');
const hl = (w, k) => CHALDEAN[(CHALDEAN.indexOf(WEEK_LORD[w]) + k - 1) % 7];
eq('Fri 1,3', hl(5, 1) + hl(5, 3), 'VenusMoon'); eq('Sat night 1', hl(6, 13), 'Mercury'); eq('Wed 2', hl(3, 2), 'Moon'); eq('Sat 1', hl(6, 1), 'Saturn');
const up = (s) => { const dh = norm(s + 133 + 1 / 3), ic = norm(360 - norm(norm(360 - dh) + 180)); return [dms(dh), dms(ic), dms(norm(ic + 16 + 2 / 3))].join(' '); };
eq('Sun 0 upagrahas', up(0), "133°20' 313°20' 330°00'");
const asp = (p, h) => ASPECTS[p].map((k) => ((h + k - 2) % 12) + 1).join(',');
eq('Rahu in 2nd', asp('Rahu', 2), '6,8,10');
eq('YK Taurus Leo Aquarius', [1, 4, 10].map((i) => lagnaFacts(i).yk).join(), 'Saturn,Mars,Venus');
eq('Badhaka Pisces', lagnaFacts(11).badhakaLord, 'Mercury'); eq('Marakas Leo', lagnaFacts(4).marakas.join(), 'Mercury,Saturn');
eq('Sag Mars func (notes table)', FUNC_TABLE[8][2], 'FB');
eq('Saturn rel', NATREL.Saturn.F.join() + '|' + NATREL.Saturn.E.join(), 'Mercury,Venus|Sun,Moon,Mars'); eq('Moon enemies', NATREL.Moon.E.length, 0);
const comb = Math.abs(norm(L(9, 22, 52) - L(10, 6, 17) + 180) - 180); eq('Jun26 Mercury combust', comb < 14 && comb > 13.4, true);
  }
  /* ---- Varga examples printed in the notes ---- */
  {
const vg = (v, l) => SIGNS[VARGAS[v].f(l)].n;
const Sun = L(8, 16, 36), Moon = L(6, 24, 14), Mars = L(11, 6, 7);
// examples printed in the notes
eq('D20 Moon (notes: Leo)', vg('D20', Moon), 'Leo');
eq('D24 Mars (notes: Scorpio)', vg('D24', Mars), 'Scorpio');
eq('D27 Sun (notes: Gemini)', vg('D27', Sun), 'Gemini');
eq('D27 Moon (notes: Cancer)', vg('D27', Moon), 'Cancer');
eq('D45 Sun (notes: Sagittarius)', vg('D45', Sun), 'Sagittarius');
eq('D60 Sun (notes: 34th amsha, Virgo)', vg('D60', Sun), 'Virgo');
eq('D60 Moon (notes: 49th amsha, Libra)', vg('D60', Moon), 'Libra');
eq('D30 Sun (notes: Sagittarius)', vg('D30', Sun), 'Sagittarius');
eq('D30 Moon (notes: Gemini)', vg('D30', Moon), 'Gemini');
eq('D30 Mars (notes: Virgo)', vg('D30', Mars), 'Virgo');
eq('D7 Sun 4th amsha (notes: Pisces)', vg('D7', Sun), 'Pisces'); eq('D7 Moon (notes: Pisces)', vg('D7', Moon), 'Pisces');
eq('D10 Sun (notes: Taurus)', vg('D10', Sun), 'Taurus'); eq('D10 Moon (notes: Gemini)', vg('D10', Moon), 'Gemini'); eq('D10 Mars (notes: Capricorn)', vg('D10', Mars), 'Capricorn');
eq('D12 Sun 7th amsha (notes: Gemini)', vg('D12', Sun), 'Gemini');
eq('D3 Sun (notes: Aries)', vg('D3', Sun), 'Aries'); eq('D3 Moon (notes: Gemini)', vg('D3', Moon), 'Gemini'); eq('D3 Mars same (Pisces)', vg('D3', Mars), 'Pisces');
eq('D4 Sun 15-22°30 → 7th (notes: Gemini)', vg('D4', Sun), 'Gemini'); eq('D4 Moon → 10th (notes: Cancer)', vg('D4', Moon), 'Cancer');
// order and coverage
eq('varga list', Object.keys(VARGAS).join(' '), 'D1 D2 D3 D4 D7 D9 D10 D12 D16 D20 D24 D27 D30 D40 D45 D60');
eq('every varga has simple rules', Object.keys(VARGAS).filter((k) => k !== 'D1' && !VSIMPLE[k]).length, 0);
// D2 as the user stated: odd 1st half Sun(Leo), 2nd Moon(Cancer); even reverse
eq('D2 odd', vg('D2', L(0, 5)) + '/' + vg('D2', L(0, 20)), 'Leo/Cancer'); eq('D2 even', vg('D2', L(1, 5)) + '/' + vg('D2', L(1, 20)), 'Cancer/Leo');
  }
  }
};
