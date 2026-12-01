/*
 * Answer key, typed separately from the site's own tables.
 * Source: the ICAS Praveena notes (General, Astronomy, Mathematical and Predictive),
 * cross-checked with BPHS where the notes are silent. Where the notes contradict
 * themselves, the note below the entry says which reading is used.
 * The tests compare everything the site shows against this file, never against itself.
 */
const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const SIGN_SANSKRIT = ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrischika', 'Dhanus', 'Makara', 'Kumbha', 'Meena'];
const SIGN_LORD = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
const MODALITY = ['Movable', 'Fixed', 'Dual']; // Aries movable, Taurus fixed, Gemini dual, repeating
const ELEMENT = ['Fire', 'Earth', 'Air', 'Water']; // repeating from Aries
// notes (Predictive): Prishtodaya = Aries, Taurus, Cancer, Sagittarius, Capricorn; Pisces = Ubhayodaya; rest Shirshodaya
const RISING = { Aries: 'Prishtodaya', Taurus: 'Prishtodaya', Cancer: 'Prishtodaya', Sagittarius: 'Prishtodaya', Capricorn: 'Prishtodaya', Pisces: 'Ubhayodaya',
  Gemini: 'Shirshodaya', Leo: 'Shirshodaya', Virgo: 'Shirshodaya', Libra: 'Shirshodaya', Scorpio: 'Shirshodaya', Aquarius: 'Shirshodaya' };

const SEVEN = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
// notes dignity table (Predictive): exaltation sign and deep point, debilitation = 7th from it, moolatrikona range
const PLANETS = {
  Sun:     { ex: ['Aries', 10],     deb: ['Libra', 10],     mt: ['Leo', 0, 20],       own: ['Leo'],                     dasha: 6,  comb: null,  combR: null, dig: 10 },
  Moon:    { ex: ['Taurus', 3],     deb: ['Scorpio', 3],    mt: ['Taurus', 4, 30],    own: ['Cancer'],                  dasha: 10, comb: 12,    combR: null, dig: 4 },
  Mars:    { ex: ['Capricorn', 28], deb: ['Cancer', 28],    mt: ['Aries', 0, 12],     own: ['Aries', 'Scorpio'],        dasha: 7,  comb: 17,    combR: null, dig: 10 },
  Mercury: { ex: ['Virgo', 15],     deb: ['Pisces', 15],    mt: ['Virgo', 16, 20],    own: ['Gemini', 'Virgo'],         dasha: 17, comb: 14,    combR: 12,   dig: 1 },
  Jupiter: { ex: ['Cancer', 5],     deb: ['Capricorn', 5],  mt: ['Sagittarius', 0, 10], own: ['Sagittarius', 'Pisces'], dasha: 16, comb: 11,    combR: null, dig: 1 },
  Venus:   { ex: ['Pisces', 27],    deb: ['Virgo', 27],     mt: ['Libra', 0, 15],     own: ['Taurus', 'Libra'],         dasha: 20, comb: 10,    combR: 8,    dig: 4 },
  Saturn:  { ex: ['Libra', 20],     deb: ['Aries', 20],     mt: ['Aquarius', 0, 20],  own: ['Capricorn', 'Aquarius'],   dasha: 19, comb: 15,    combR: null, dig: 7 },
  Rahu:    { dasha: 18 },
  Ketu:    { dasha: 7 },
};
// attributes from BPHS ch. 3, as taught in the notes: avatar, cabinet role, gem, guna, gender, direction, varna, tattva
const ATTR = {
  Sun:     ['Rama', 'King', 'Ruby', 'Satvik', 'Male', 'East', 'Kshatriya', 'Fire'],
  Moon:    ['Krishna', 'Queen', 'Pearl', 'Satvik', 'Female', 'North-west', 'Vaishya', 'Water'],
  Mars:    ['Narasimha', 'Commander', 'Red coral', 'Tamasik', 'Male', 'South', 'Kshatriya', 'Fire'],
  Mercury: ['Buddha', 'Prince', 'Emerald', 'Rajasik', 'Neuter', 'North', 'Vaishya', 'Earth'],
  Jupiter: ['Vamana', 'Minister', 'Yellow sapphire', 'Satvik', 'Male', 'North-east', 'Brahmin', 'Ether'],
  Venus:   ['Parashurama', 'Minister', 'Diamond', 'Rajasik', 'Female', 'South-east', 'Brahmin', 'Water'],
  Saturn:  ['Kurma', 'Servant', 'Blue sapphire', 'Tamasik', 'Neuter', 'West', 'Shudra', 'Air'],
  Rahu:    ['Varaha', 'Army', 'Hessonite', 'Tamasik', null, 'South-west', null, null],
  Ketu:    ['Matsya', 'Army', "Cat's eye", 'Tamasik', null, null, null, null],
};
// classical texts and their authors
const BOOKS = {
  'Brihat Parashara Hora Shastra': 'Parashara', 'Brihat Jataka': 'Varahamihira', 'Brihat Samhita': 'Varahamihira', 'Pancha Siddhantika': 'Varahamihira',
  'Laghu Jataka': 'Varahamihira', 'Horasara': 'Prithuyashas', 'Shatpanchashika': 'Prithuyashas', 'Phaladeepika': 'Mantreshwara', 'Jataka Parijata': 'Vaidyanatha',
  'Saravali': 'Kalyana Varma', 'Sarvartha Chintamani': 'Venkatesha', 'Uttara Kalamrita': 'Kalidasa', 'Chamatkara Chintamani': 'Narayana Bhatt',
  'Aryabhatiya': 'Aryabhata', 'Brahmasphuta Siddhanta': 'Brahmagupta', 'Siddhanta Shiromani': 'Bhaskara', 'Yavana Jataka': 'Sphujidhvaja',
  'Muhurta Chintamani': 'Rama Daivajna', 'Prashna Marga': 'Narayan|Nambi|Nambuthiri', 'Tajika Neelakanthi': 'Neelakantha', 'Grahalaghava': 'Ganesha Daivajna',
  'Vedanga Jyotisha': 'Lagadha', 'Hindu Predictive Astrology': 'Raman', 'Jaimini Sutras': 'Jaimini', 'Bhavartha Ratnakara': 'Ramanuja', 'Jataka Tattva': 'Mahadeva',
};
// graha drishti: every planet the 7th; Mars + 4th, 8th; Jupiter + 5th, 9th; Saturn + 3rd, 10th; nodes as Jupiter (notes)
const ASPECTS = { Sun: [7], Moon: [7], Mercury: [7], Venus: [7], Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10], Rahu: [5, 7, 9], Ketu: [5, 7, 9] };
// natural relationship (Prakritika maitri), as summarised in the notes
const FRIENDS = {
  Sun:     { F: ['Moon', 'Mars', 'Jupiter'],  N: ['Mercury'],                            E: ['Venus', 'Saturn'] },
  Moon:    { F: ['Sun', 'Mercury'],           N: ['Mars', 'Jupiter', 'Venus', 'Saturn'], E: [] },
  Mars:    { F: ['Sun', 'Moon', 'Jupiter'],   N: ['Venus', 'Saturn'],                    E: ['Mercury'] },
  Mercury: { F: ['Sun', 'Venus'],             N: ['Mars', 'Jupiter', 'Saturn'],          E: ['Moon'] },
  Jupiter: { F: ['Sun', 'Moon', 'Mars'],      N: ['Saturn'],                             E: ['Mercury', 'Venus'] },
  Venus:   { F: ['Mercury', 'Saturn'],        N: ['Mars', 'Jupiter'],                    E: ['Sun', 'Moon'] },
  Saturn:  { F: ['Mercury', 'Venus'],         N: ['Jupiter'],                            E: ['Sun', 'Moon', 'Mars'] },
};
const DASHA_ORDER = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
const CHALDEAN = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];
const WEEK_LORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];

const NAKSHATRAS = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Moola', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];
const NAK_DEITY = ['Ashwini', 'Yama', 'Agni', 'Brahma|Prajapati', 'Soma|Chandra', 'Rudra', 'Aditi', 'Brihaspati', 'Sarpa|Naga', 'Pitri', 'Bhaga', 'Aryam', 'Savit|Surya', 'Tvasht|Vishwakarma', 'Vayu', 'Indragni|Indra-Agni', 'Mitra', 'Indra', 'Nirriti|Nirruti', 'Apa', 'Vishvedeva|Vishwadeva', 'Vishnu', 'Vasu', 'Varuna', 'Aja Ekapada|Ajaikapada', 'Ahir Budhn', 'Pushan|Pusha'];
// nakshatra temperament groups, with the synonyms used in different texts
const NAK_NATURE = {
  'Dhruva|Sthira': ['Rohini', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada'],
  'Chara|Chala': ['Punarvasu', 'Swati', 'Shravana', 'Dhanishta', 'Shatabhisha'],
  'Ugra|Krura': ['Bharani', 'Magha', 'Purva Phalguni', 'Purva Ashadha', 'Purva Bhadrapada'],
  'Mishra|Sadharana': ['Krittika', 'Vishakha'],
  'Kshipra|Laghu': ['Ashwini', 'Pushya', 'Hasta'],
  'Mridu|Maitra': ['Mrigashira', 'Chitra', 'Anuradha', 'Revati'],
  'Tikshna|Daruna': ['Ardra', 'Ashlesha', 'Jyeshtha', 'Moola'],
};
const TITHIS = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
const YOGAS27 = ['Vishkumbha', 'Preeti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shoola', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'];
const KARANA_MOVABLE = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti'];
const KARANA_FIXED = { 1: 'Kimstughna', 58: 'Shakuni', 59: 'Chatushpada', 60: 'Naga' };

const HOUSE_GROUPS = { Kendra: [1, 4, 7, 10], Trikona: [1, 5, 9], Panaphara: [2, 5, 8, 11], Apoklima: [3, 6, 9, 12], Dusthana: [6, 8, 12], Upachaya: [3, 6, 10, 11], Trishadaya: [3, 6, 11], Maraka: [2, 7] };
// primary karaka of each house (the notes add secondary karakas; only the primary one is required here)
const HOUSE_KARAKA = ['Sun', 'Jupiter', 'Mars', 'Moon', 'Jupiter', 'Mars', 'Venus', 'Saturn', 'Jupiter', 'Sun', 'Jupiter', 'Saturn'];
// badhaka house: movable lagna 11th, fixed 9th, dual 7th (notes)
const BADHAKA_HOUSE = ['Movable', 'Fixed', 'Dual'].map((m) => ({ Movable: 11, Fixed: 9, Dual: 7 }[m]));
// yogakaraka = owns both a kendra and a trikona (other than the 1st). Notes: Saturn for Taurus and Libra (one slide's "Virgo" is a typo)
const YOGAKARAKA = { Taurus: 'Saturn', Cancer: 'Mars', Leo: 'Mars', Libra: 'Saturn', Capricorn: 'Venus', Aquarius: 'Venus' };

// Summary of Functional Nature, copied from the Predictive notes (rows: lagna; columns: Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn)
const FUNC_NOTES = {
  Aries:       'FB | FN | FB | FM | FB | FM, Mr | FM, Bd',
  Taurus:      'FN | FM | FM, Mr | FB, Mr | FM | FM | YK',
  Gemini:      'FM | FN, Mr | FM | FB | FN, Mr, Bd | FB | FB',
  Cancer:      'FN, Mr | FB | YK | FM | FM | FM, Bd | FM, Mr',
  Leo:         'FB | FN | YK | FM, Mr | FB | FM | FM, Mr',
  Virgo:       'FN | FM | FM | FB | FN, Mr, Bd | FB | FM',
  Libra:       'FM, Bd | FN | FM, Mr | FB | FM | FB | YK',
  Scorpio:     'FN | FB, Bd | FM | FM | FB, Mr | FM, Mr | FM',
  Sagittarius: 'FB | FN | FB | FN, Mr, Bd | FB | FM | FM, Mr',
  Capricorn:   'FN | FN, Mr | FM, Bd | FB | FM | YK | FB',
  Aquarius:    'FN, Mr | FM | FM | FB | FM, Mr | YK | FB',
  Pisces:      'FM | FB | FB, Mr | FN, Mr, Bd | FB | FM | FM',
};

/* ---- divisional chart rules, written independently from the notes' summary table ---- */
const odd = (s) => s % 2 === 0; // Aries (index 0) is odd
const VARGA_RULES = {
  D2: (s, d) => (odd(s) ? (d < 15 ? 4 : 3) : (d < 15 ? 3 : 4)), // odd: Sun (Leo) then Moon (Cancer); even reversed
  D3: (s, d) => s + [0, 4, 8][Math.floor(d / 10)], // same, 5th, 9th
  D4: (s, d) => s + [0, 3, 6, 9][Math.floor(d / 7.5)], // same, 4th, 7th, 10th
  D7: (s, d) => (odd(s) ? s : s + 6) + Math.floor(d / (30 / 7)), // odd from itself, even from the 7th
  D9: (s, d) => s + [0, 8, 4][s % 3] + Math.floor(d / (10 / 3)), // movable itself, fixed 9th, dual 5th
  D10: (s, d) => (odd(s) ? s : s + 8) + Math.floor(d / 3), // odd itself, even 9th
  D12: (s, d) => s + Math.floor(d / 2.5),
  D16: (s, d) => [0, 4, 8][s % 3] + Math.floor(d / (30 / 16)), // movable Aries, fixed Leo, dual Sagittarius
  D20: (s, d) => [0, 8, 4][s % 3] + Math.floor(d / 1.5), // movable Aries, fixed Sagittarius, dual Leo
  D24: (s, d) => (odd(s) ? 4 : 3) + Math.floor(d / 1.25), // odd Leo, even Cancer
  D27: (s, d) => [0, 3, 6, 9][s % 4] + Math.floor(d / (30 / 27)), // fire Aries, earth Cancer, air Libra, water Capricorn
  D30: (s, d) => { // odd: Mars 5 Aries, Saturn 5 Aquarius, Jupiter 8 Sagittarius, Mercury 7 Gemini, Venus 5 Libra; even reversed
    const o = [[5, 0], [10, 10], [18, 8], [25, 2], [30, 6]], e = [[5, 1], [12, 5], [20, 11], [25, 9], [30, 7]];
    return (odd(s) ? o : e).find(([end]) => d < end)[1];
  },
  D40: (s, d) => (odd(s) ? 0 : 6) + Math.floor(d / 0.75), // odd Aries, even Libra
  D45: (s, d) => [0, 4, 8][s % 3] + Math.floor(d / (2 / 3)), // movable Aries, fixed Leo, dual Sagittarius
  D60: (s, d) => s + Math.floor(d * 2), // part = degrees × 2 + 1, counted from the same sign
};
const VARGA_PARTS = { D2: 2, D3: 3, D4: 4, D7: 7, D9: 9, D10: 10, D12: 12, D16: 16, D20: 20, D24: 24, D27: 27, D30: 5, D40: 40, D45: 45, D60: 60 };

module.exports = { SIGNS, SIGN_SANSKRIT, SIGN_LORD, MODALITY, ELEMENT, RISING, SEVEN, PLANETS, ATTR, BOOKS, ASPECTS, FRIENDS, DASHA_ORDER, CHALDEAN, WEEK_LORD,
  NAKSHATRAS, NAK_DEITY, NAK_NATURE, TITHIS, YOGAS27, KARANA_MOVABLE, KARANA_FIXED, HOUSE_GROUPS, HOUSE_KARAKA, BADHAKA_HOUSE, YOGAKARAKA, FUNC_NOTES, VARGA_RULES, VARGA_PARTS };
