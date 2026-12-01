/* Second set of practice questions — merged into PRACTICE per topic */
(() => {
const MORE = {
  'general-intro': [
    ['What are the four parts of each Veda?', 'Samhitas, Brahmanas, Aranyakas and Upanishads.'],
    ['Why is Jyotisha called daiva-chakshu?', 'It is the "divine eye": it reveals the quality of time and the working of karma, and lets rituals be timed correctly.'],
    ['Give three differences between "astrology" and "Jyotish".', 'Worldwide general term vs Indian Vedic system; mainly predictive vs predictive, philosophical and spiritual; may or may not use astronomy vs strongly based on astronomy (it is a Vedanga).'],
  ],
  'general-vedangas': [
    ['Which Vedanga ensures correct pronunciation, and which limb is it?', 'Shiksha — the mouth.'],
    ['Which Vedanga gives rhythm and metre to hymns?', 'Chandas — the feet.'],
    ['Without which Vedanga would Kalpa rituals lack proper timing?', 'Jyotisha.'],
    ['Which Vedanga is the skeleton, and what does it do?', 'Vyakarana (grammar) — gives structure to language and prevents distortion of meaning.'],
  ],
  'general-branches': [
    ['What is Prashna?', 'Horary astrology: a chart cast for the moment a question is asked, judged for the answer.'],
    ['Which system specialises in annual predictions?', 'Tajika (Varshaphala), popularised by Neelakantha.'],
    ['Name two features of the Jaimini system.', 'Chara karakas and rashi (sign) aspects; it also uses chara dasha.'],
    ['Gola and Ganita belong to which skandha?', 'Siddhanta.'],
  ],
  'general-karma': [
    ['Distinguish Akarma and Vikarma.', 'Akarma: detached, selfless action — non-binding, liberation-oriented. Vikarma: unrighteous, ego-driven action — intensely binding, brings suffering.'],
    ['Distinguish Shreyas and Preyas karma.', 'Shreyas: wisdom and long-term welfare, disciplined, purifying. Preyas: immediate pleasure, short-term, binding.'],
    ['Can Sanchita karma be destroyed?', 'Yes, by spiritual knowledge (jnana); but Prarabdha already in motion must still be experienced.'],
    ['Where is karma stored, activated and experienced?', 'Stored in the causal body, activated through the subtle body, experienced through the physical body.'],
  ],
  'general-bodies': [
    ['Name the five koshas.', 'Annamaya, Pranamaya, Manomaya, Vijnanamaya, Anandamaya.'],
    ['Which body stores Sanchita karma?', 'Karana (causal) sharira.'],
    ['When does liberation occur according to the doctrine of three bodies?', 'When the ignorance (avidya) held in the causal body is dissolved by knowledge.'],
  ],
  'general-fate': [
    ['Define Daiva.', 'The inevitable result of past actions that have matured for experience now — the lawful working of karma, not chance.'],
    ['Define Purushartha (free will).', 'The capacity to act with intention, discrimination and moral responsibility while operating within the framework of karma.'],
    ['Why do two people with similar charts live very differently?', 'Different Desha-Kala-Patra (place, time, capacity) and different free-will choices (Kriyamana) shape how the same potential manifests.'],
  ],
  'general-avatars': [
    ['Which planets represent Buddha, Kurma and Matsya avatars?', 'Mercury — Buddha; Saturn — Kurma; Ketu — Matsya.'],
    ['Which planets are the ministers of the planetary court?', 'Jupiter and Venus.'],
    ['Which grahas form the army?', 'Rahu and Ketu.'],
  ],
  'general-purushartha': [
    ['Name the Kama signs.', 'Gemini, Libra, Aquarius (houses 3, 7, 11).'],
    ['Name the Artha signs.', 'Taurus, Virgo, Capricorn (houses 2, 6, 10).'],
    ['What element are the Moksha signs?', 'Water — Cancer, Scorpio, Pisces.'],
  ],
  'general-astrologer': [
    ['Why is accuracy in computation essential?', 'Errors in time, place, planetary positions or vargas invalidate every interpretation built on them.'],
    ['What does Viveka mean for an astrologer?', 'Discriminative synthesis — correlating rashi, bhava, graha, drishti and dasha rather than judging by one yoga.'],
    ['"Astrological knowledge without ethical responsibility can cause more harm than benefit." Give three points.', 'Fear-based predictions harm the native; predictions must be hita-vakya (beneficial) and discreet; the astrologer must be truthful, free from greed, and guide with remedies, not exploitation.'],
  ],
  'general-history': [
    ['Who wrote Brahmasphuta Siddhanta and what is it known for?', 'Brahmagupta (c. 628 CE) — first systematic rules for zero and negative numbers.'],
    ['Who wrote Siddhanta Shiromani?', 'Bhaskaracharya II (also Lilavati).'],
    ['Who founded The Astrological Magazine and when?', 'Prof. B. Suryanarayana Rao, in 1895.'],
    ['What is Shripati remembered for?', 'The Shripati bhava system of unequal houses, in Jataka Paddhati (11th century).'],
  ],
  'general-books': [
    ['Who wrote Jataka Tattva?', 'Mahadeva.'],
    ['Who wrote Grahalaghava, and what is special about it?', 'Ganesha Daivajna (1520 CE) — computes planetary positions without sine tables.'],
    ['Who wrote Yavana Jataka?', 'Sphujidhvaja.'],
    ['Who wrote Chamatkara Chintamani?', 'Narayana Bhatta.'],
  ],
  'general-science': [
    ['Name three points of common ground between astrology and modern science.', 'Observation of celestial bodies; mathematical calculation of motion; recognition of cycles (and the Moon\'s effect on tides).'],
    ['What is the main limitation of astrology as a science?', 'It is not a closed laboratory system — variables are many and consciousness is non-material — so it sits with holistic sciences like psychology.'],
    ['What does "Yatha pinde tatha brahmande" mean?', 'As in the body, so in the universe — the human being is a microcosm of the cosmos.'],
  ],

  'astronomy-solar': [
    ['List the planets in order from the Sun.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'],
    ['Where is the asteroid belt?', 'Between Mars and Jupiter.'],
    ['How long does sunlight take to reach Earth?', 'About 8.2 minutes.'],
    ['Which planet rotates backward and has a day longer than its year?', 'Venus (rotation −243 days, year 225 days).'],
  ],
  'astronomy-retro': [
    ['Does a retrograde planet really move backward?', 'No — the backward motion is apparent, caused by Earth overtaking (or being overtaken by) the planet.'],
    ['When is Mars brightest?', 'At opposition, when it is closest to Earth — which is also when it is retrograde.'],
    ['What happens to a planet\'s longitude while retrograde?', 'It decreases.'],
  ],
  'astronomy-moon': [
    ['Moon − Sun = 90°. Phase and tithi?', 'First quarter (half lit); 90 ÷ 12 = 7.5 → tithi 8, Shukla Ashtami.'],
    ['Why do we see phases?', 'The Moon only reflects sunlight; as it orbits, we see different amounts of its lit half.'],
    ['What angular range is Krishna Panchami?', 'Tithi 20: 228° to 240°.'],
  ],
  'astronomy-eclipse': [
    ['Distinguish umbra and penumbra.', 'Umbra: the dark full shadow (total eclipse). Penumbra: the partial shadow around it (partial eclipse).'],
    ['State the conditions for a lunar eclipse.', 'Purnima; Moon near Rahu or Ketu; Earth between Sun and Moon so its shadow falls on the Moon.'],
    ['Why is a total solar eclipse so short?', 'The Moon\'s umbral shadow on Earth is small and sweeps quickly across the surface — at most about 7½ minutes at a place.'],
  ],
  'astronomy-seasons': [
    ['When are day and night equal everywhere?', 'At the equinoxes, about 20 March and 23 September.'],
    ['When is the Sun overhead at the Tropic of Cancer?', 'About 21 June (summer solstice).'],
    ['Which signs does the Sun pass through in Uttarayana?', 'Makara (Capricorn) to Mithuna (Gemini).'],
  ],
  'astronomy-precession': [
    ['What causes the precession of the equinoxes?', 'The Sun\'s and Moon\'s pull on Earth\'s equatorial bulge makes the axis wobble like a top.'],
    ['Who first noted the shift of the equinox in India?', 'Varahamihira, in Pancha Siddhantika.'],
    ['Name three ayanamshas.', 'Lahiri (official in India), Raman, Krishnamurti (KP).'],
    ['Born in early February — tropical and sidereal Sun sign?', 'Tropical Aquarius; sidereal Capricorn.'],
  ],
  'astronomy-sphere': [
    ['Define the celestial sphere.', 'An imaginary sphere of infinite radius centred on Earth, on which all heavenly bodies appear projected.'],
    ['Define right ascension.', 'The angle measured eastward along the celestial equator from the vernal equinox, in hours (0–24 h).'],
    ['Define zenith and nadir.', 'Zenith: the point directly overhead. Nadir: the point directly below.'],
    ['What is the International Date Line?', 'Roughly the 180° meridian; crossing it eastward you repeat a day, westward you skip one.'],
  ],
  'astronomy-lagna': [
    ['Why can two births at the same instant have different lagnas?', 'Different longitude and latitude change local time and the horizon, so a different sign is rising.'],
    ['True or false: signs of short ascension rise faster than two hours.', 'True — they take less than two hours; signs of long ascension take more.'],
    ['Birth two hours after sunrise: Sun\'s house?', 'The 11th (12 − 1).'],
  ],
  'astronomy-motion': [
    ['Define Stambhana (Vikala).', 'The stationary state when a planet turns from direct to retrograde or back.'],
    ['Combustion orbs of Jupiter and Saturn?', 'Jupiter 11°, Saturn 15°.'],
    ['Define occultation.', 'One body passing in front of another and hiding it, e.g. the Moon covering a planet or star.'],
  ],
  'astronomy-upagraha': [
    ['Sun at Aries 0°. Find Dhuma, Indrachapa and Upaketu.', 'Dhuma 133°20\' (Leo 13°20\'); Indrachapa 313°20\' (Aquarius 13°20\'); Upaketu 330° (Pisces 0°) = Sun − 30°.'],
    ['In which branch are upagrahas especially important?', 'Prashna (horary).'],
    ['What is another name for Gulika?', 'Mandi.'],
  ],
  'astronomy-hora': [
    ['Who rules the 1st hora of Saturday?', 'Saturn.'],
    ['Who rules the 2nd hora of Wednesday?', 'The Moon (Mercury, then Moon in Chaldean order).'],
    ['Who rules the first night hora on Saturday?', 'Mercury — the 5th lord from Saturn in weekday order (Sat, Sun, Mon, Tue, Wed).'],
  ],
  'astronomy-panchanga': [
    ['Which tithis are Rikta, and who rules them?', '4, 9, 14 — Saturn.'],
    ['After what is a lunar month named?', 'The nakshatra in which its Purnima falls.'],
    ['When does the Hindu year (samvatsara) begin?', 'At the new Moon of Chaitra (Chaitra Shukla Pratipada).'],
  ],
  'astronomy-history': [
    ['What did Galileo observe?', 'Sunspots, craters on the Moon, the moons of Jupiter, the rings of Saturn and the phases of Venus.'],
    ['What did Kepler contribute?', 'Three laws of planetary motion — planets move in ellipses.'],
  ],

  'math-time': [
    ['Convert 5 h 18 m into ghatis.', '5.3 × 2.5 = 13.25 → 13 ghatis 15 vighatis.'],
    ['Convert 25 ghatis 40 vighatis into hours.', '25 × 24 = 600 min; 40 × 24 s = 16 min → 616 min = 10 h 16 m.'],
    ['Sunrise 06:00; birth 15 ghatis later. Time of birth?', '15 × 24 min = 6 h → 12:00 noon.'],
  ],
  'math-lmt': [
    ['IST 18:00. LMT at Guwahati (91°45\'E)?', '9°15\' east → 37 m 00 s → add → 18:37:00.'],
    ['IST 09:00. LMT at Amritsar (74°52\'E)?', '7°38\' west → 30 m 32 s → subtract → 08:29:28.'],
    ['LMT at Bangalore (77°36\'E) is 13:00. What is IST?', '4°54\' west → 19 m 36 s; IST = LMT + 19 m 36 s = 13:19:36.'],
    ['LMT at Agra (78°00\'E) is 08:00. What is GMT?', '78 × 4 = 5 h 12 m → GMT 02:48.'],
  ],
  'math-sidereal': [
    ['Define a time zone.', 'A region that keeps one standard time, usually about 15° (1 hour) wide; east of Greenwich is +, west is −.'],
    ['Define the luni-solar year.', 'A year of lunar months kept in step with the solar year by adding an Adhika masa about every 32½ months.'],
    ['Give the lengths of the tropical and sidereal years.', 'Tropical 365.2422 days; sidereal 365.2564 days.'],
  ],
  'math-nakshatra': [
    ['Moon at 300°. Nakshatra and pada?', '300 ÷ 13°20\' = 22.5 → Dhanishta; 300° − 293°20\' = 6°40\' → pada 3.'],
    ['Moon at Virgo 6°48\'. Nakshatra and pada?', '156°48\' is in Uttara Phalguni (146°40\'–160°); 10°08\' into it → pada 4.'],
    ['Which nakshatras fall in Gemini?', 'Mrigashira padas 3–4, Ardra (all 4), Punarvasu padas 1–3.'],
  ],
  'math-panchanga': [
    ['Sun 350°, Moon 20°. Tithi, yoga, karana?', 'Moon − Sun = 30° → tithi 3, Shukla Tritiya. Sun + Moon = 370° − 360° = 10° → yoga 1, Vishkumbha. 30 ÷ 6 = 5 → karana 6 = Gara.'],
    ['What range of Sun + Moon gives Siddhi yoga?', 'The 16th yoga: 200° to 213°20\'.'],
    ['How many yogas and karanas are there?', '27 yogas; 60 karanas a month made of 11 kinds (7 movable, 4 fixed).'],
  ],
  'math-dasha': [
    ['Moon at Scorpio 0° (210°). Dasha balance?', 'Vishakha (200°–213°20\'), lord Jupiter. (213°20\' − 210°) × 16 ÷ 13°20\' = 3°20\' × 16 ÷ 13°20\' = 4 years of Jupiter.'],
    ['Moon at Pisces 4°38\' (334°38\'). Dasha balance?', 'Uttara Bhadrapada (333°20\'–346°40\'), lord Saturn. Pending = 12°02\' = 722\'. 722 × 19 ÷ 800 = 17.1475 y = 17 y 1 m 23 d.'],
    ['Length of the Sun antardasha in Venus mahadasha?', '20 × 6 ÷ 120 = 1 year.'],
    ['Length of the Mars antardasha in Moon mahadasha?', '10 × 7 ÷ 120 = 0.5833 y = 7 months.'],
  ],
  'math-vargas': [
    ['Saturn at Capricorn 27°51\'. D9 sign?', 'Movable sign, 9th navamsha (26°40\'–30°) → 9th from Capricorn = Virgo.'],
    ['Rahu at Aries 22°51\'. D9 sign?', 'Movable, 7th navamsha (20°–23°20\') → 7th from Aries = Libra.'],
    ['Mars at Taurus 14°14\'. D30 sign?', 'Even sign, 12°–20° belongs to Jupiter → Pisces.'],
    ['Mercury at Virgo 13°05\'. D10 sign?', 'Even sign, 5th part (12°–15°) → count 5 from the 9th (Taurus) → Virgo.'],
    ['Moon at Libra 21°12\'. D3 sign?', '3rd drekkana → 9th from Libra = Gemini.'],
  ],
  'math-hora': [
    ['Friday: lords of the 1st and 3rd horas?', 'Venus, then Mercury, then Moon → 1st Venus, 3rd Moon.'],
    ['Saturday: who rules the first night hora?', 'Mercury (5th from Saturn in weekday order).'],
    ['Monday daytime: which eighth part is Gulika?', 'The 6th (Moon, Mars, Mercury, Jupiter, Venus, Saturn).'],
  ],
  'math-bhava': [
    ['Asc 100°, MC 10°. Find the 2nd and 3rd bhava madhyas.', 'IC = 190°; arc Asc → IC = 90°; ÷ 6 = 15°. 2nd madhya = 130° (Leo 10°); 3rd = 160° (Virgo 10°).'],
    ['In the Shripati method, what is the 10th cusp?', 'The Midheaven (MC), where the ecliptic crosses the meridian.'],
    ['When do Shripati houses become equal 30° houses?', 'When each quadrant between the angles is exactly 90° (e.g. at the equator at certain times).'],
  ],
  'math-reasoning': [
    ['Moon is in the 8th sign from the Sun. Which paksha?', 'Krishna — Moon − Sun is about 210°–240°.'],
    ['Sunrise 06:00, birth 09:00. Sun\'s house?', 'The 11th.'],
    ['Ketu in Libra. Where is Rahu?', 'Aries.'],
  ],

  'predictive-rashi': [
    ['Name the biped (Nara) signs.', 'Gemini, Virgo, Libra, Aquarius and the first half of Sagittarius.'],
    ['Which sign is Keeta (insect)?', 'Scorpio.'],
    ['Which direction do the fiery signs represent?', 'East.'],
    ['List the odd (male) signs.', 'Aries, Gemini, Leo, Libra, Sagittarius, Aquarius.'],
  ],
  'predictive-bhava': [
    ['Which are the Panaphara houses?', '2, 5, 8, 11.'],
    ['Karaka for the 4th house (mother)?', 'The Moon.'],
    ['Which houses show elder and younger siblings?', 'Elder: 11th. Younger: 3rd.'],
    ['Which house shows longevity and which shows gains?', 'Longevity: 8th (also 3rd). Gains: 11th.'],
  ],
  'predictive-graha': [
    ['Name the natural benefics and malefics.', 'Benefics: Jupiter, Venus, waxing Moon, unafflicted Mercury. Malefics: Sun (mild), Mars, Saturn, Rahu, Ketu, waning Moon.'],
    ['Gems of Saturn and Jupiter?', 'Saturn: blue sapphire. Jupiter: yellow sapphire.'],
    ['Five karakatwas of Mercury.', 'Speech, intellect, business, writing and mathematics, maternal uncle (also skin, nerves, education).'],
    ['Which planet is Putrakaraka?', 'Jupiter.'],
  ],
  'predictive-nakshatra': [
    ['Which nakshatras form gandanta?', 'Ashlesha (end of Cancer), Jyeshtha (end of Scorpio) and Revati (end of Pisces) — where a water sign meets a fire sign.'],
    ['Name the deity and symbol of Magha.', 'Pitris (ancestors); a throne.'],
    ['Which nakshatras are Sthira (fixed)?', 'Rohini, Uttara Phalguni, Uttara Ashadha, Uttara Bhadrapada.'],
    ['Which nakshatras are Ugra (fierce)?', 'Bharani, Magha, Purva Phalguni, Purva Ashadha, Purva Bhadrapada.'],
    ['What are the pada syllables of Ashwini?', 'Chu, Che, Cho, La.'],
    ['What is Abhijit, and where does it fall?', 'The 28th nakshatra, 276°40′–280°53′20″ (Capricorn 6°40′–10°53′20″); the most auspicious, used in muhurta.'],
  ],
  'predictive-maitri': [
    ['Natural friends and enemies of Saturn?', 'Friends: Mercury, Venus. Neutral: Jupiter. Enemies: Sun, Moon, Mars.'],
    ['Which planet has no natural enemies?', 'The Moon.'],
    ['A planet in the 5th from another — temporary friend or enemy?', 'Enemy (temporary friends are only in 2, 3, 4, 10, 11, 12).'],
  ],
  'predictive-aspects': [
    ['Rahu in the 2nd house. Which houses does it aspect?', '6th (5th aspect), 8th (7th), 10th (9th).'],
    ['Which aspect is full for every planet?', 'The 7th.'],
    ['What strength do ordinary planets give to the 4th and 8th?', 'Three-quarters (¾).'],
  ],
  'predictive-lagna': [
    ['Yogakaraka for Taurus, Leo and Aquarius lagnas?', 'Saturn (Taurus), Mars (Leo), Venus (Aquarius).'],
    ['Badhakesh for Pisces lagna?', 'Dual sign → 7th house Virgo → Mercury.'],
    ['Marakas for Leo lagna?', 'Mercury (2nd, Virgo) and Saturn (7th, Aquarius).'],
    ['For Sagittarius lagna Mars owns the 5th and 12th. Benefic or malefic?', 'Functional benefic — a trikona lord overrides the 12th lordship.'],
  ],
  'predictive-avastha': [
    ['Mars at Aries 15°. Baladi avastha?', 'Odd sign, 12°–18° → Yuva (full results).'],
    ['Deeptadi avastha of a planet in a friend\'s sign?', 'Mudita — wealth and happiness.'],
    ['Saturn in Aries. Jagradadi avastha?', 'Sushupti (deep sleep) — it is debilitated.'],
  ],
  'predictive-yogas': [
    ['State the conditions for Ruchaka yoga.', 'Mars in Aries, Scorpio (own) or Capricorn (exalted), in a kendra from lagna.'],
    ['In which signs can Hamsa yoga form?', 'Sagittarius, Pisces (own) or Cancer (exalted), in a kendra.'],
    ['Define Amala yoga.', 'A benefic in the 10th from lagna or Moon.'],
    ['Define Budha-Aditya yoga.', 'Sun and Mercury together; best in Gemini, Leo or Virgo when Mercury is not deeply combust.'],
  ],
  'predictive-analyzer': [
    ['Give an example of a vargottama position.', 'Taurus 15°22\' — Taurus in D1 and Taurus in D9.'],
    ['In the June 2026 Q8 chart, which planet is combust?', 'Mercury (Capricorn 22°52\') is about 13°25\' from the Sun (Aquarius 6°17\') — within its 14° orb.'],
    ['How do you list planets in kendras?', 'Count houses from the lagna and pick those in the 1st, 4th, 7th and 10th.'],
  ],
};
for (const [k, list] of Object.entries(MORE)) { (window.PRACTICE[k] = window.PRACTICE[k] || []).push(...list); }
})();
