/* Practice questions with answers, keyed by section id (page-section). */
const PRACTICE = {
  /* ---------------- General Astrology ---------------- */
  'general-intro': [
    ['How does Dr B. V. Raman define astrology?', '"The philosophy of discovering and analysing the past impulses and future actions of both individuals and nations."'],
    ['Distinguish Shruti from Smriti.', 'Shruti — "that which is heard": revealed, apaurusheya, eternal (Vedas with Samhitas, Brahmanas, Aranyakas, Upanishads). Smriti — "that which is remembered": composed by sages to apply Shruti to life (Dharma Shastras, Puranas, Itihasas, Darshanas, Agamas).'],
    ['Name the four Vedas and the four Upavedas.', 'Vedas: Rig, Yajur, Sama, Atharva. Upavedas: Ayurveda, Dhanurveda, Gandharva Veda, Sthapatya Veda.'],
    ['True or false: Jyotish takes its philosophy from Smriti.', 'False. Philosophy comes from Shruti; application comes from Smriti.'],
  ],
  'general-vedangas': [
    ['List the six Vedangas with their body analogy.', 'Shiksha — mouth; Vyakarana — skeleton; Chandas — feet; Nirukta — ears; Kalpa — hands; Jyotisha — eyes.'],
    ['Why is Jyotisha called the eyes of the Veda?', 'It alone perceives time: it fixes tithi, nakshatra, month and muhurta so that Kalpa rituals are done at the right moment.'],
    ['Fill in: Nirukta refers to ______.', 'Etymology — the meaning of difficult Vedic words.'],
    ['True or false: Jyotish is the face of the Vedanga.', 'False — Jyotisha is the eyes.'],
  ],
  'general-branches': [
    ['What are the Skandatrayas?', 'Siddhanta (astronomy and calculation), Samhita (mundane, collective) and Hora (natal, individual).'],
    ['Which branch does Muhurta belong to?', 'Samhita.'],
    ['What is Shakuna?', 'Omenology: interpreting omens and signs in nature (birds, animals, sounds, first sight) at the time of a query or undertaking.'],
    ['Give five differences between Vedic and Western astrology.', 'Sidereal vs tropical zodiac; ayanamsha correction vs none; Moon sign/lagna vs Sun sign; nine grahas incl. Rahu-Ketu vs outer planets; dasha timing vs progressions; nakshatras and vargas used only in Vedic.'],
  ],
  'general-karma': [
    ['Explain Sanchita, Prarabdha, Kriyamana and Agami karma.', 'Sanchita: total store from past births. Prarabdha: the part chosen to fructify in this life (birth, body, major events). Kriyamana: actions being done now with free will. Agami: the part of Kriyamana reserved for future births, added to Sanchita.'],
    ['Give the archer analogy.', 'Quiver = Sanchita; arrow already shot = Prarabdha; arrow on the bow being aimed = Kriyamana; arrows to be shot later = Agami.'],
    ['What are the three degrees of Prarabdha and how do remedies act on each?', 'Dridha (fixed) — remedies only give strength to bear it. Dridha-Adridha (semi-fixed) — remedies modify timing and intensity. Adridha (flexible) — remedies and effort are highly effective.'],
    ['What is Trividha karma?', 'Karma done by mind (Manasa — subtlest, most potent), speech (Vachika) and body (Kayika).'],
  ],
  'general-bodies': [
    ['Which body carries resultant karma from life to life?', 'Sukshma (subtle / astral) sharira.'],
    ['Match each body with its karma.', 'Sthula — Prarabdha (experienced); Sukshma — Kriyamana (activated); Karana — Sanchita and Agami (stored).'],
    ['True or false: Annamaya kosha is the physical body.', 'True — Annamaya (food sheath) is the Sthula sharira.'],
  ],
  'general-fate': [
    ['Is astrology against free will?', 'No. The chart shows Prarabdha (circumstances); free will (Kriyamana) chooses the response. Astrology gives foresight to act in good periods and take care in bad ones — like a weather forecast.'],
    ['Give three contrasts between fate and free will.', 'Fate: result of past karma / largely fixed / decides circumstances. Free will: present action / partly flexible / decides response.'],
    ['Give an example of free will acting within fate.', 'A chart shows a difficult Saturn period for health (fate). Choosing diet, exercise and timely treatment (free will) reduces the intensity — a Dridha-Adridha result.'],
  ],
  'general-avatars': [
    ['Match the nine grahas with the avatars of Vishnu.', 'Sun — Rama; Moon — Krishna; Mars — Narasimha; Mercury — Buddha; Jupiter — Vamana; Venus — Parashurama; Saturn — Kurma; Rahu — Varaha; Ketu — Matsya. Kalki has no graha.'],
    ['In the planetary cabinet, who is the Senapati and who is the Yuvaraja?', 'Mars is the commander (Senapati); Mercury is the prince (Yuvaraja).'],
    ['Fill in: Varaha avatar is represented by ______.', 'Rahu.'],
  ],
  'general-purushartha': [
    ['Which signs are Moksha signs?', 'Cancer, Scorpio, Pisces (4, 8, 12).'],
    ['Which houses are Artha houses?', '2nd, 6th and 10th.'],
    ['The 7th house belongs to which Purushartha?', 'Kama (with the 3rd and 11th).'],
    ['Name the Dharma signs.', 'Aries, Leo, Sagittarius.'],
  ],
  'general-astrologer': [
    ['State five qualities of a good astrologer.', 'Sound knowledge of Siddhanta, Hora, Samhita; accuracy in computation; power of synthesis (viveka); ethical conduct; compassionate communication (also: calmness, remedial orientation, humility, knowledge of karma and free will, Desha-Kala-Patra).'],
    ['Explain Desha-Kala-Patra with an example.', 'Place, time and person. Strong Mars in the 10th: in a defence region → army career; in a village → land and farming (Desha). Results come in Mars dasha, not in childhood (Kala). An engineering graduate becomes an engineer; a medical student a surgeon (Patra).'],
    ['What is hita-vakya?', 'Speech that benefits the native — predictions conveyed with discretion and guidance, not fear.'],
  ],
  'general-history': [
    ['List Varahamihira\'s works branch-wise.', 'Hora: Brihat Jataka, Laghu Jataka. Samhita: Brihat Samhita. Ganita: Pancha Siddhantika. Muhurta: Yoga Yatra, Vivaha Patala.'],
    ['What are the two techniques for dating historical events?', 'Precession of the equinoxes (≈50.29"/year, used as a clock) and records of eclipses and planetary positions (e.g. in the Ramayana and Mahabharata).'],
    ['Who is called the father of Vedic astrology and why?', 'Sage Parashara — Brihat Parashara Hora Shastra organised bhavas, aspects, vargas, yogas and the Vimshottari dasha.'],
    ['Name the Pancha Siddhantas.', 'Paitamaha, Vasishtha, Romaka, Paulisha, Surya.'],
  ],
  'general-books': [
    ['Authors: Phaladeepika, Saravali, Jataka Parijata, Uttara Kalamrita, Sarvartha Chintamani.', 'Mantreshwara; Kalyana Varma; Vaidyanatha Dikshita; Kalidasa; Venkatesha Sharma.'],
    ['Which texts are standard for Prashna (horary)?', 'Shatpanchashika (Prithuyashas) and Prashna Marga (Narayanan Nambuthiri).'],
    ['Which text deals with annual horoscopy?', 'Tajika Neelakanthi by Neelakantha (Varshaphala).'],
    ['Who wrote Muhurta Chintamani?', 'Rama Daivajna.'],
  ],
  'general-science': [
    ['Is astrology a science, an art or both?', 'Both. Its astronomical and mathematical base is scientific (measurable positions, cycles); interpretation — synthesis, Desha-Kala-Patra, communication — is an art.'],
    ['Name five uses of astrology.', 'Personality insight, career guidance, marriage matching and timing, muhurta, medical astrology, mundane prediction, agriculture, counselling and spiritual growth.'],
    ['How does astrology map the psyche?', 'Sun — ego and will; Moon — mind and emotion; Mercury — intellect; 4th house — emotional security; 12th house, Moon and Ketu — the subconscious.'],
  ],

  /* ---------------- Astronomy ---------------- */
  'astronomy-solar': [
    ['Distinguish inferior and superior planets.', 'Inferior: Mercury and Venus, orbiting between Earth and Sun; never far from the Sun; retrograde near inferior conjunction. Superior: Mars, Jupiter, Saturn, beyond Earth; can be in opposition; retrograde around opposition.'],
    ['Which is the smallest planet and which has the most satellites?', 'Mercury is smallest; Saturn has the most satellites.'],
    ['Why is Venus hotter than Mercury?', 'Its thick carbon-dioxide atmosphere traps heat (runaway greenhouse effect).'],
  ],
  'astronomy-retro': [
    ['Why do outer planets become retrograde?', 'Faster Earth overtakes them on the inner orbit around opposition, so the line of sight swings backward against the stars.'],
    ['When does an inner planet become retrograde?', 'Near inferior conjunction, when it passes between Earth and Sun and overtakes Earth.'],
    ['Why are the Sun and Moon never retrograde?', 'The apparent Sun is Earth\'s own orbit seen from Earth; the Moon truly orbits Earth — neither involves one moving body overtaking another.'],
    ['Which grahas are always retrograde?', 'Rahu and Ketu (mean motion about 19°20\' a year backward).'],
  ],
  'astronomy-moon': [
    ['Moon − Sun = 200°. Which tithi?', '200 ÷ 12 = 16.67 → tithi 17 → Krishna Dwitiya.'],
    ['What is the angular range of Shukla Ashtami?', '84° to 96°.'],
    ['Distinguish the synodic and sidereal month.', 'Synodic (new Moon to new Moon) ≈ 29.53 days; sidereal (back to the same star) ≈ 27.32 days.'],
  ],
  'astronomy-eclipse': [
    ['Why is there no eclipse on every Amavasya and Purnima?', 'The Moon\'s orbit is inclined about 5° to the ecliptic; usually the new or full Moon passes above or below the Sun-Earth line. Eclipses happen only when it occurs near Rahu or Ketu.'],
    ['State the conditions for a solar eclipse.', 'Amavasya; Moon near a node (latitude near 0°); Moon between Sun and Earth.'],
    ['Distinguish total and annular solar eclipses.', 'Total: Moon near perigee looks bigger than the Sun and covers it (max ~7½ min). Annular: Moon near apogee looks smaller, leaving a ring of light.'],
  ],
  'astronomy-seasons': [
    ['What is the main reason for seasons?', 'The 23°26\' tilt of Earth\'s axis, which stays pointed in one direction as Earth orbits.'],
    ['Give the dates of the solstices and equinoxes.', 'Summer solstice ≈ 21 June; winter ≈ 22 December; vernal equinox ≈ 20 March; autumnal ≈ 23 September.'],
    ['Define Uttarayana and Dakshinayana in Jyotish terms.', 'Uttarayana: Sun from Makara to Mithuna (from Makara Sankranti ≈ 14 Jan). Dakshinayana: Sun from Karka to Dhanu (from Karka Sankranti ≈ 16 July).'],
    ['Name the six ritus in order.', 'Vasanta, Grishma, Varsha, Sharad, Hemanta, Shishira.'],
  ],
  'astronomy-precession': [
    ['What is the rate and cycle of precession?', 'About 50.29" per year; 1° in ~72 years; full cycle ~25,800 years.'],
    ['Sayana longitude 100°, ayanamsha 24°. Find the Nirayana longitude.', '100° − 24° = 76° = Gemini 16°.'],
    ['Where does Nirayana Aries begin?', 'At the point 180° opposite the star Chitra (Spica).'],
    ['Nirayana 275°47\', ayanamsha 24°13\'. Find the Sayana longitude.', '275°47\' + 24°13\' = 300°00\'.'],
  ],
  'astronomy-sphere': [
    ['What is the obliquity of the ecliptic?', 'The angle between the ecliptic and the celestial equator, about 23°26\'.'],
    ['How wide is the zodiac, and how many nakshatra padas are in one sign?', '18° wide (9° each side of the ecliptic); 9 padas per sign (108 ÷ 12).'],
    ['Distinguish declination from celestial latitude.', 'Declination is measured from the celestial equator; celestial latitude from the ecliptic.'],
    ['Why is the IST meridian at 82°30\'E?', '82°30\' × 4 min = 330 min = 5 h 30 m, so IST = GMT + 5:30.'],
  ],
  'astronomy-lagna': [
    ['About how long does each sign take to rise?', 'Two hours on average (24 h ÷ 12); actual rising times vary with latitude — signs of short and long ascension.'],
    ['Birth at sunrise: where is the Sun?', 'On the ascendant, in the 1st house (it moves into the 12th just after sunrise).'],
    ['Birth at midnight: where is the Sun?', 'Near the 4th house cusp (IC), below the horizon.'],
  ],
  'astronomy-motion': [
    ['Give the combustion orbs of Mars and Venus.', 'Mars 17°; Venus 10° (8° when retrograde).'],
    ['Distinguish Vakra and Anuvakra.', 'Vakra: retrograde motion. Anuvakra: retrograde motion that takes the planet back into the previous sign.'],
    ['What is Atichara?', 'Very fast motion — a planet races into the next sign early (Jupiter\'s atichara is the classic case).'],
    ['Which grahas never become combust?', 'Rahu and Ketu.'],
  ],
  'astronomy-upagraha': [
    ['Sun at 40° (Taurus 10°). Find all five upagrahas.', 'Dhuma 173°20\' (Virgo 23°20\'); Vyatipata 186°40\' (Libra 6°40\'); Parivesha 6°40\' (Aries 6°40\'); Indrachapa 353°20\' (Pisces 23°20\'); Upaketu 10° (Aries 10°) = Sun − 30° ✓.'],
    ['Gulika is the portion of which planet?', 'Saturn.'],
    ['Which upagrahas are great flaws?', 'Dhuma and Parivesha. Vyatipata and Indrachapa are lesser flaws; Upaketu is malefic without flaw.'],
  ],
  'astronomy-hora': [
    ['Who rules the 1st hora of Thursday and the 2nd hora of Sunday?', 'Jupiter; Venus.'],
    ['Who rules the 5th hora of Monday?', 'Sun (Moon, Saturn, Jupiter, Mars, Sun).'],
    ['Why does Monday follow Sunday?', '24 horas = 3 × 7 + 3, so the next day starts 3 steps on in Chaldean order: after the Sun come Venus, Mercury, Moon → the Moon.'],
  ],
  'astronomy-panchanga': [
    ['Name the five limbs of the Panchanga.', 'Vara, tithi, nakshatra, yoga, karana.'],
    ['Distinguish Kshaya and Vriddhi tithi.', 'Kshaya: begins and ends between two sunrises, so it touches no sunrise. Vriddhi: spans two sunrises.'],
    ['Name the four fixed karanas.', 'Shakuni, Chatushpada, Naga, Kimstughna.'],
  ],
  'astronomy-history': [
    ['Who proposed the modern heliocentric model?', 'Nicolaus Copernicus (1473–1543); Aristarchus proposed it in ancient Greece.'],
    ['State two contributions of Aryabhata.', 'Earth rotates on its axis; scientific explanation of eclipses (also an accurate π and year length).'],
  ],

  /* ---------------- Mathematical ---------------- */
  'math-time': [
    ['Convert 7 h 12 m into ghatis.', '7.2 h × 2.5 = 18 ghatis.'],
    ['Convert 12 ghatis 30 vighatis into hours.', '12 × 24 = 288 min; 30 × 24 s = 12 min → 300 min = 5 h.'],
    ['How many ghatis are there in a day, and how long is one?', '60 ghatis; 24 minutes each.'],
  ],
  'math-lmt': [
    ['IST 12:00:00. LMT at Kolkata (88°22\'E)?', 'Difference 5°52\' east → 5°52\' × 4 = 23 m 28 s → add → 12:23:28.'],
    ['IST 10:00:00. LMT at Mumbai (72°51\'E)?', 'Difference 9°39\' west → 38 m 36 s → subtract → 09:21:24.'],
    ['IST 06:00:00. LMT at Chennai (80°17\'E)?', 'Difference 2°13\' west → 8 m 52 s → subtract → 05:51:08.'],
    ['IST 15:30. What is GMT?', '15:30 − 5:30 = 10:00.'],
  ],
  'math-sidereal': [
    ['How long is a sidereal day, and why is it shorter than a solar day?', '≈ 23 h 56 m 4 s. In one rotation Earth also moves ~1° along its orbit, so it must turn ~1° (≈ 4 min) more to face the Sun again.'],
    ['Define standard time.', 'The local mean time of a chosen standard meridian, used across a whole zone (IST: 82°30\'E).'],
    ['Why are charts cast in LMT, not IST?', 'The lagna depends on the actual local rotation at the birthplace, which runs ahead of or behind the standard meridian by 4 min per degree.'],
  ],
  'math-nakshatra': [
    ['Moon at 100°. Nakshatra and pada?', '100 ÷ 13°20\' = 7.5 → 8th nakshatra Pushya; 100° − 93°20\' = 6°40\' = 2 padas done → pada 3.'],
    ['Moon at 232°. Nakshatra and pada?', '232 ÷ 13°20\' = 17.4 → Jyeshtha; 232° − 226°40\' = 5°20\' → pada 2.'],
    ['Which nakshatras fall in Aries?', 'Ashwini (4 padas), Bharani (4) and Krittika pada 1.'],
  ],
  'math-panchanga': [
    ['Sun 10°, Moon 130°. Tithi, yoga, karana?', 'Moon − Sun = 120° → 120/12 = 10 → tithi 11 Shukla Ekadashi. Sun + Moon = 140° → 140/13°20\' = 10.5 → 11th yoga Vriddhi. 120/6 = 20 → karana 21 = Vanija.'],
    ['Sun 300°, Moon 290°. Tithi and karana?', 'Moon − Sun = 350° → tithi 30 Amavasya; 350/6 = 58.3 → karana 59 = Chatushpada.'],
    ['How is the karana number found?', '(Moon − Sun) ÷ 6°, quotient + 1. Karana 1 is Kimstughna; 2–57 cycle Bava…Vishti; 58–60 are Shakuni, Chatushpada, Naga.'],
  ],
  'math-dasha': [
    ['Moon at Aries 0°00\'. Dasha balance?', 'Ashwini, lord Ketu: (13°20\' − 0°) × 7 ÷ 13°20\' = full 7 years of Ketu.'],
    ['Moon at Gemini 21°15\' (notes example). Dasha balance?', 'Punarvasu (80°–93°20\'), lord Jupiter. Pending = 93°20\' − 81°15\' = 12°05\' = 725\'. Balance = 725 × 16 ÷ 800 = 14.5 y = 14 y 6 m of Jupiter.'],
    ['Moon at Leo 20°. Dasha balance?', '140° is in Purva Phalguni (133°20\'–146°40\'), lord Venus. Balance = (nakshatra end − Moon) × years ÷ 13°20\' = (146°40\' − 140°) × 20 ÷ 13°20\' = 6°40\' × 20 ÷ 13°20\' = 10 years of Venus.'],
    ['Length of Mercury antardasha in Saturn mahadasha?', '19 × 17 ÷ 120 = 2.692 y = 2 y 8 m 9 d.'],
    ['Which mahadasha follows Rahu?', 'Jupiter (Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury).'],
  ],
  'math-vargas': [
    ['Mars at Aries 25°. D9 sign?', 'Movable sign, navamsha 8 (23°20\'–26°40\') → 8th from Aries = Scorpio.'],
    ['Jupiter at Taurus 8°. D30 sign?', 'Even sign, 5°–12° belongs to Mercury → Virgo.'],
    ['Sun at Gemini 14°. D10 sign?', 'Odd sign, part 5 (12°–15°) → 5th from Gemini = Libra.'],
    ['Moon at Cancer 20°. D7 sign?', 'Even sign, part 5 → count 5 from the 7th (Capricorn) → Taurus.'],
    ['Venus at Leo 18°. D3 sign?', '2nd drekkana → 5th from Leo = Sagittarius.'],
  ],
  'math-hora': [
    ['Tuesday, sunrise 06:00, sunset 18:00. Lord of the 3rd day hora?', 'Each hora = 1 h. Mars, Sun, Venus → Venus (08:00–09:00).'],
    ['Dinamana 11 h 40 m. Express in ghatis.', '11.667 × 2.5 = 29.17 → 29 ghatis 10 vighatis.'],
    ['How long is each night hora when ratrimana is 13 h?', '13 h ÷ 12 = 65 min.'],
  ],
  'math-bhava': [
    ['Asc Taurus 15°, MC Aquarius 5°. Find the 2nd and 3rd bhava madhyas (Shripati).', 'IC = Leo 5° (125°). Arc Asc→IC = 80°; ÷ 6 = 13°20\'. 2nd madhya = 45° + 26°40\' = Gemini 11°40\'; 3rd = 45° + 53°20\' = Cancer 8°20\'. 1st sandhi = Taurus 28°20\'.'],
    ['Distinguish bhava madhya and bhava sandhi.', 'Madhya is the cusp (most powerful point); sandhi is the junction between two bhavas, where a planet is weak.'],
    ['Why can a planet\'s bhava differ from its rashi house?', 'Unequal Shripati houses: if a planet lies beyond the sandhi it belongs to the next (or previous) bhava.'],
  ],
  'math-reasoning': [
    ['Birth at noon. Sun\'s house?', '10th (near the MC).'],
    ['Birth at sunset. Sun\'s house?', '7th.'],
    ['Moon in the 7th sign from the Sun. Which tithi?', 'Around Purnima (Moon − Sun ≈ 180°).'],
    ['Rahu in Leo. Where is Ketu?', 'Aquarius — always 180° away.'],
  ],

  /* ---------------- Predictive ---------------- */
  'predictive-rashi': [
    ['List the Shirshodaya signs.', 'Gemini, Leo, Virgo, Libra, Scorpio, Aquarius. (Pisces is Ubhayodaya; the rest Prishtodaya.)'],
    ['Name the dual (Dwiswabhava) signs.', 'Gemini, Virgo, Sagittarius, Pisces.'],
    ['What is the varna of the watery signs?', 'Brahmin.'],
    ['Which body part does Capricorn rule in the Kalapurusha?', 'Knees.'],
  ],
  'predictive-bhava': [
    ['Name the karakas of the 7th and 9th houses.', '7th: Venus. 9th: Jupiter (fortune), Sun (father).'],
    ['Which are the Upachaya houses?', '3, 6, 10, 11.'],
    ['Using bhavat bhavam, which house also shows mother? Which shows loss of mother\'s significations?', '4th from the 4th = 7th; 12th from the 4th = 3rd.'],
    ['Which house represents the left ear and left shoulder?', '11th.'],
  ],
  'predictive-graha': [
    ['Give the exaltation points of all seven planets.', 'Sun Aries 10°, Moon Taurus 3°, Mars Capricorn 28°, Mercury Virgo 15°, Jupiter Cancer 5°, Venus Pisces 27°, Saturn Libra 20°.'],
    ['Give the moolatrikona of Mars and Saturn.', 'Mars: Aries 0°–12°. Saturn: Aquarius 0°–20°.'],
    ['Name five karakatwas of Saturn.', 'Longevity, sorrow and delay, discipline, servants and labour, chronic disease (also old age, karma).'],
    ['Which planets get dig bala in the 10th house?', 'Sun and Mars.'],
  ],
  'predictive-maitri': [
    ['Natural friends, neutrals and enemies of the Sun?', 'Friends: Moon, Mars, Jupiter. Neutral: Mercury. Enemies: Venus, Saturn.'],
    ['How do Sun and Mercury regard each other naturally?', 'Sun treats Mercury as neutral; Mercury treats the Sun as a friend.'],
    ['Jupiter in the 1st, Venus in the 4th. Jupiter\'s compound relation to Venus?', 'Natural enemy + temporary friend (4th) = Sama (neutral).'],
    ['Mars in the 1st, Saturn in the 7th. Mars\'s compound relation to Saturn?', 'Natural neutral + temporary enemy (7th) = Shatru (enemy).'],
  ],
  'predictive-aspects': [
    ['Saturn in the 4th house. Which houses does it aspect?', '6th (3rd aspect), 10th (7th), 1st (10th).'],
    ['Jupiter in the 9th. Which houses does it aspect?', '1st (5th aspect), 3rd (7th), 5th (9th).'],
    ['Mars in the 10th. Which houses does it aspect?', '1st (4th aspect), 4th (7th), 5th (8th).'],
  ],
  'predictive-lagna': [
    ['Yogakaraka for Cancer and for Capricorn lagnas?', 'Mars (5th + 10th) for Cancer; Venus (5th + 10th) for Capricorn.'],
    ['Badhakesh for Leo lagna?', 'Fixed sign → 9th house Aries → Mars (but Mars is yogakaraka, so it does not act as badhakesh).'],
    ['Maraka for Aries lagna?', 'Venus — lord of both the 2nd (Taurus) and 7th (Libra).'],
    ['Give an example of Kendradhipatya dosha.', 'Gemini lagna: Jupiter owns the 7th and 10th, both kendras, and loses its beneficence.'],
  ],
  'predictive-avastha': [
    ['Planet at Taurus 20°. Baladi avastha?', 'Even sign, order reversed; 18°–24° → Kumara.'],
    ['Jupiter at Leo 3°. Baladi avastha?', 'Odd sign, 0°–6° → Bala.'],
    ['What is the Deeptadi state of a combust planet?', 'Mushita — failure and loss of money.'],
    ['When is a planet in Jagrat avastha?', 'In its own or exaltation sign — gives full results.'],
  ],
  'predictive-yogas': [
    ['Define Gajakesari yoga.', 'Jupiter in a kendra (1, 4, 7, 10) from the Moon, not combust, debilitated or afflicted.'],
    ['Cancer lagna: where must Saturn be for Sasa yoga?', 'Libra (4th, exalted) or Capricorn (7th, own). Aquarius is the 8th — not a kendra.'],
    ['How is Kemadruma yoga cancelled?', 'By a planet in a kendra from lagna or Moon, or a strong Jupiter aspecting the lagna.'],
    ['Name the three Viparita Raja yogas.', 'Harsha (dusthana lord in the 6th), Sarala (in the 8th), Vimala (in the 12th).'],
    ['Define Chandra-Mangala yoga.', 'Moon and Mars conjoined or in mutual 7th aspect — wealth, often by bold means.'],
  ],
  'predictive-analyzer': [
    ['What is a vargottama planet?', 'One in the same sign in the D1 and the D9 — gains strength.'],
    ['Which houses are Apoklima?', '3, 6, 9, 12.'],
    ['How do you find the planets aspecting the lagna?', 'Count each planet\'s aspect houses (7th for all; 4/8 Mars, 5/9 Jupiter, 3/10 Saturn) and see which land on the 1st.'],
  ],
};
window.PRACTICE = PRACTICE;
