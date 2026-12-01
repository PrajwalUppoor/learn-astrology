/* Past papers, flashcards and quiz */
const TOPIC_LINKS = {
  'Karma theory': '#/general/karma', 'Three bodies': '#/general/bodies', 'Fate & free will': '#/general/fate', 'Vedangas': '#/general/vedangas', 'Skandhas & branches': '#/general/branches', 'Shruti & Smriti': '#/general/intro',
  'Qualities of an astrologer': '#/general/astrologer', 'Desh-Kaal-Patra': '#/general/astrologer', 'Books & authors': '#/general/books', 'Avatars & cabinet': '#/general/avatars', 'Purushartha signs': '#/general/purushartha',
  'History & Varahamihira': '#/general/history', 'Dating techniques': '#/general/history', 'Uses, science & psychology': '#/general/science', 'Vedic vs Western': '#/general/branches', 'Shakuna': '#/general/branches',
  'Retrograde motion': '#/astronomy/retro', 'Eclipses': '#/astronomy/eclipse', 'Precession & ayanamsha': '#/astronomy/precession', 'Moon phases & tithi': '#/astronomy/moon', 'Seasons & ayanas': '#/astronomy/seasons',
  'Coordinates & time zones': '#/astronomy/sphere', 'Upagrahas': '#/astronomy/upagraha', 'Motion & combustion': '#/astronomy/motion', 'Solar system': '#/astronomy/solar', 'Hora & weekdays': '#/astronomy/hora', 'Panchanga': '#/astronomy/panchanga',
  'Vimshottari dasha': '#/math/dasha', 'Divisional charts': '#/math/vargas', 'LMT': '#/math/lmt', 'Panchanga calculation': '#/math/panchanga', 'Ghati conversion': '#/math/time', 'Sidereal & standard time': '#/math/sidereal',
  'Shripati bhava': '#/math/bhava', 'Nakshatra & pada': '#/math/nakshatra', 'Hora table': '#/math/hora', 'Chart reasoning': '#/math/reasoning',
  'Yogas': '#/predictive/yogas', 'Pancha Mahapurusha': '#/predictive/yogas', 'Yogakaraka, badhaka, maraka': '#/predictive/lagna', 'Bhava significations': '#/predictive/bhava', 'Dignities': '#/predictive/graha',
  'Planet karakatwas': '#/predictive/graha', 'Relationships': '#/predictive/maitri', 'Aspects': '#/predictive/aspects', 'Rashi characteristics': '#/predictive/rashi', 'Chart analysis': '#/predictive/analyzer', 'Kendradhipati dosha': '#/predictive/lagna', 'Avasthas & combustion': '#/predictive/avastha',
};
const Q = (n, t, topic, a) => ({ n, t, topic, a });
const PAPERS = [
  { id: 'JUN23P1', y: 'Jun 2023', p: 'I', q: [
    Q('1', 'Is astrology against free will? What is the role of karma in astrology?', ['Fate & free will', 'Karma theory']),
    Q('2', 'Short notes: six Vedangas; Skandatrayas; qualities of an astrologer; free will.', ['Vedangas', 'Skandhas & branches', 'Qualities of an astrologer', 'Fate & free will']),
    Q('3', 'Short notes: Shruti and Smriti; Shakuna; Dridha karma; destiny.', ['Shruti & Smriti', 'Shakuna', 'Karma theory', 'Fate & free will']),
    Q('4', 'Concept of Desha, Kaal, Paatra and its use in prediction, with examples.', ['Desh-Kaal-Patra']),
    Q('5', 'True/False (10): Annamaya kosha, maths skills, Phaladeepika, Chhanda, Shatpanchashika, moksha & Sanchita, Jyotish as face, law of karma, Gola-Ganita, Prashna in Skandatrayas.', ['Vedangas', 'Books & authors', 'Karma theory', 'Skandhas & branches'], 'T, F, F (Mantreshwara), T, T, T, F (eyes), T, F (Siddhanta), F'),
    Q('6', 'Short notes (any 3): zonal standard time and IST; inner and outer planets; International Date Line; zodiac.', ['Coordinates & time zones', 'Solar system']),
    Q('7', 'Explain retrogression with a diagram.', ['Retrograde motion']),
    Q('8', 'Precession of the equinox; how it differs in Western and Vedic astrology.', ['Precession & ayanamsha', 'Vedic vs Western']),
    Q('9', 'Explain the solar eclipse with a diagram.', ['Eclipses']),
    Q('10', 'Explain with a diagram the phases of the Moon.', ['Moon phases & tithi']),
  ] },
  { id: 'JUN23P2', y: 'Jun 2023', p: 'II', q: [
    Q('1', 'Sidereal time at 2:00 pm on 15 May 2023 for Kolkata, Bangalore, Mumbai, Ujjain, Amritsar.', ['Sidereal & standard time', 'LMT']),
    Q('2', 'Prepare D9 and D30 for: Lagna Cancer 5:22, Sun Pisces 17:11, Moon Aquarius 2:36, Mars Taurus 6:35, Mer Aquarius 22:37, Jup Sag 0:05, Ven Aquarius 12:31, Sat Sag 25:43, Rahu Gemini 28:39.', ['Divisional charts']),
    Q('3', 'Vimshottari balance at birth for that chart; nakshatras of all planets.', ['Vimshottari dasha', 'Nakshatra & pada']),
    Q('4', 'Short notes: Rashi and Bhava chart; ghati and vighati; Janma rashi and nakshatra; fixed and movable karanas.', ['Shripati bhava', 'Ghati conversion', 'Panchanga calculation']),
    Q('5', 'From Q2: tithi, yoga, nakshatra, karana, Sun in D9, Sun in D60, dasha lord at birth, Saturn in D30, lagna in D10, lagna lord in D12.', ['Panchanga calculation', 'Divisional charts']),
    Q('6', 'How is a planet yogakaraka? Yogakaraka for all 12 lagnas; which planets cannot be and why.', ['Yogakaraka, badhaka, maraka']),
    Q('7', 'Pancha Mahapurusha yoga with examples.', ['Pancha Mahapurusha', 'Yogas']),
    Q('8', 'Cancer lagna chart: airy signs, debilitated planet, yogakaraka, trishadaya lord, Jupiter\'s aspects, Putrakaraka, Balyavastha, Moon yogas, badhakadhipati, planet both exalted and own.', ['Chart analysis', 'Avasthas & combustion']),
    Q('9', 'Short notes: Kendradhipatya dosha; Gajakesari; Viparita Raja yoga and cancellation; Budhaditya.', ['Kendradhipati dosha', 'Yogas']),
    Q('10', 'Maraka planets for all 12 ascendants.', ['Yogakaraka, badhaka, maraka']),
  ] },
  { id: 'DEC23P1', y: 'Dec 2023', p: 'I', q: [
    Q('1', '"An astrologer is a versatile scientist… an illuminating guide." Agree? Enumerate qualities of a good astrologer.', ['Qualities of an astrologer']),
    Q('2', 'Define with examples: Sanchita, Prarabdha, Dridha, Adridha, Dridha-Adridha karma.', ['Karma theory']),
    Q('3', 'How is Vedic astrology different from Western astrology?', ['Vedic vs Western']),
    Q('4', '10 avatars of Vishnu and their planets; two techniques of dating historical events.', ['Avatars & cabinet', 'Dating techniques']),
    Q('5', 'Why do you believe in destiny? Two examples.', ['Fate & free will']),
    Q('6', 'True/False (10): zodiac belt, Rahu-Ketu combust, retrograde longitudes, vernal equinox, upagrahas, Kshaya masa, Purnima 90°, solar eclipse on new Moon, interior planets rising, Uttarayana on 22 June.', ['Motion & combustion', 'Coordinates & time zones', 'Eclipses'], 'T, F, F, T, T, T, F (180°), T, F, F (22 Dec)'),
    Q('7', 'Define (any 5): celestial sphere, ecliptic, zodiac, asteroid, meteors, terrestrial longitude, right ascension.', ['Coordinates & time zones', 'Solar system']),
    Q('8', 'What is the solar system? Explain with a diagram.', ['Solar system']),
    Q('9', 'Why do planets become retrograde? Why is the Moon never retrograde?', ['Retrograde motion']),
    Q('10', 'Explain the importance of Panchanga.', ['Panchanga']),
  ] },
  { id: 'DEC23P2', y: 'Dec 2023', p: 'II', q: [
    Q('1', 'Wednesday, sunrise 6:18, sunset 17:58, next sunrise 6:17: dinamana, ratrimana, length of each hora, start/end and lord of every hora.', ['Hora table']),
    Q('2', 'Explain: standard time, local time, GMT, sidereal time.', ['Sidereal & standard time']),
    Q('3', 'Navamsha and Dashamsha for: Lagna Gemini 23:04, Sun Taurus 26:08, Moon Pisces 4:38, Mars Cancer 11:17, Mer Taurus 5:53, Jup Aries 11:25, Ven Cancer 11:17, Sat Aquarius 13:00, Rahu Aries 7:29.', ['Divisional charts']),
    Q('4', 'Janma rashi and nakshatra; dasha balance; mahadasha and antardasha in June 2025; tithi at birth.', ['Vimshottari dasha', 'Panchanga calculation']),
    Q('5', 'Fill in (10): Rahu-ruled nakshatra in Gemini; precession rate; Shukla Chaturdashi range; ayana with Sun in Virgo; lagna with lord debilitated in 12th; …; 2 ghatis after 6:30; Venus Cancer 11°17\' in D30; yoga for Sun 1s10°15\' Moon 5s10°10\'; 5th hora of Monday.', ['Chart reasoning', 'Hora table', 'Divisional charts', 'Panchanga calculation'], 'Ardra; ~50.29"; 156°–168°; Dakshinayana; Libra; (f) wording unclear, not answered; 7:18 am; Virgo; Siddhi; Sun'),
    Q('6', 'Exaltation/debilitation of 3 planets; natural relationships of Sun and Mercury; aspects of Mars, Jupiter, Saturn; Gajakesari.', ['Dignities', 'Relationships', 'Aspects', 'Yogas']),
    Q('7', 'What is a karaka? Basic karakatwas of the 12 houses.', ['Bhava significations']),
    Q('8', 'True/False on Sunapha, Anapha, Kemadruma, Vesi, Vasi, Ubhayachari, Durudhara, Chandra-Mangala, Ruchaka.', ['Yogas'], 'F (Vesi), F (Vasi), T, (d) not covered in the notes, F (Sunapha), F (Anapha), T, T, F (Gajakesari), T'),
    Q('9', 'Rulers of all 12 signs; three significations of each sign.', ['Rashi characteristics']),
    Q('10', 'Five karakatwas each of Mars and Jupiter.', ['Planet karakatwas']),
  ] },
  { id: 'JUN24P1', y: 'Jun 2024', p: 'I', q: [
    Q('1', 'Fill in (10): Dridha karma; Uttara Kalamrita; total karma; Shiksha; moksha sthanas; Mantreshwara; Muhurta; Varaha; Venus avatar; Varahamihira\'s Siddhanta.', ['Karma theory', 'Books & authors', 'Vedangas', 'Avatars & cabinet', 'Purushartha signs'], 'fixed karma; Kalidasa; Sanchita; Vedangas; 4,8,12; Phaladeepika; Samhita; Rahu; Parashurama; Pancha Siddhantika'),
    Q('2', 'Explain: Sukshma and Sthula sharira; Sanchita and Prarabdha; Shakuna.', ['Three bodies', 'Karma theory', 'Shakuna']),
    Q('3', 'Qualities of a good astrologer.', ['Qualities of an astrologer']),
    Q('4', 'Is astrology a science, an art, or both?', ['Uses, science & psychology']),
    Q('5', 'A married person remained childless. His mistake? Choices? Role of free will (karma theory).', ['Karma theory', 'Fate & free will']),
    Q('6', 'Annular solar eclipse with diagram.', ['Eclipses']),
    Q('7', 'Longitude of Paridhi when the Sun is at 113°.', ['Upagrahas'], 'Dhuma 246°20\', Pata 113°40\', Paridhi 293°40\' = Capricorn 23°40\''),
    Q('8', 'Explain: Rahu and Ketu; longitude and latitude; equinox and solstice; sidereal and tropical zodiac.', ['Eclipses', 'Coordinates & time zones', 'Seasons & ayanas', 'Precession & ayanamsha']),
    Q('9', 'Different types of planetary movement.', ['Motion & combustion']),
    Q('10', 'Precession of the equinox and ayanamsha.', ['Precession & ayanamsha']),
  ] },
  { id: 'JUN24P2', y: 'Jun 2024', p: 'II', q: [
    Q('1', 'Vimshottari balance and MD/AD in June 2024 for: DOB 1 Sep 2022, Shimoga, 23:47; Lagna Taurus 15:22, Sun Leo 16:34, Moon Libra 21:12, Mars Taurus 14:14, Mer Virgo 13:05, Jup Pisces 14:04, Ven Leo 3:04, Sat Capricorn 27:51, Rahu Aries 22:51.', ['Vimshottari dasha']),
    Q('2', 'D9 and D30 for that chart.', ['Divisional charts']),
    Q('3', 'Bhava chart by Shripati Paddhati for that chart.', ['Shripati bhava']),
    Q('4', 'Sun Taurus 28:05, Moon Capricorn 25:36: nakshatra, tithi, yoga, karana.', ['Panchanga calculation']),
    Q('5', 'LMT at New Delhi, Mumbai, Bangalore, Chennai, Kolkata when IST is 3:21 pm.', ['LMT']),
    Q('6', 'Fill in (10): YK for Aquarius; lagna lord = 8th lord; Scorpio marakas; runa and shatru; 3rd house body; Saturn digbala; Malavya for Aries; kendra+trikona lord; planet 12th from Moon; Gemini badhakesh.', ['Yogakaraka, badhaka, maraka', 'Bhava significations', 'Pancha Mahapurusha', 'Yogas'], 'Venus; Aries & Libra; Jupiter & Venus; 6th; neck, shoulders, arms; 7th; Venus in Libra (7th); yogakaraka; Anapha; Jupiter'),
    Q('7', 'General results of Sun mahadasha for the Q1 native.', ['Vimshottari dasha', 'Planet karakatwas']),
    Q('8', 'Q1 chart: badhakesh and position; planets in apoklima; vargottama planets; marakas and positions; yogakaraka.', ['Chart analysis']),
    Q('9', 'Kendradhipatya dosha with an example chart.', ['Kendradhipati dosha']),
    Q('10', 'Pancha Mahapurusha yogas with examples.', ['Pancha Mahapurusha', 'Yogas']),
  ] },
  { id: 'DEC24P1', y: 'Dec 2024', p: 'I', q: [
    Q('1', 'Fill in (10): Kama signs; Kalyan Varma; everlasting happiness karma; karma ending in death; Mars avatar; Nirukta; celestial astrology; Dakshinayana sign; amshas of a nakshatra; Uttara Kalamrita.', ['Purushartha signs', 'Books & authors', 'Karma theory', 'Avatars & cabinet', 'Vedangas'], 'Gemini, Libra, Aquarius; Saravali; Shreyas (probable, wording unclear); Prarabdha; Narasimha; etymology; Siddhanta / astronomy (probable); Cancer; 4 padas; Kalidasa'),
    Q('2', 'Significance of place, time and person (with example); five qualities of a good astrologer.', ['Desh-Kaal-Patra', 'Qualities of an astrologer']),
    Q('3', 'Sanchita, Agami and Prarabdha karma in detail.', ['Karma theory']),
    Q('4', 'Sthula, Sukshma, Karana bodies; free will with example.', ['Three bodies', 'Fate & free will']),
    Q('5', 'Six Vedangas; utility of astrology; two dating techniques; importance of time; Shruti and Smriti.', ['Vedangas', 'Uses, science & psychology', 'Dating techniques', 'Shruti & Smriti']),
    Q('6', 'Fill in (10): never-combust planet; Rahu-Ketu distance; summer solstice; Amavasya distance; eclipse type; 365.24 days; trines; obliquity; zodiac width; origin of "Hora".', ['Motion & combustion', 'Seasons & ayanas', 'Eclipses', 'Coordinates & time zones', 'Hora & weekdays'], 'Rahu/Ketu; 180°; 21 June; 0°; solar; solar (tropical) year; 120°; 23°27\'; 18°; Ahoratra'),
    Q('7', 'Sun 349°26\', Moon 205°26\', 3 Apr 2024: nakshatra and pada of Sun and Moon; tithi; paksha.', ['Nakshatra & pada', 'Panchanga calculation'], 'Sun Revati 1; Moon Vishakha 2; 216° → tithi 19, Krishna Chaturthi; Krishna paksha'),
    Q('8', 'Retrograde motion of planets.', ['Retrograde motion']),
    Q('9', 'Change of seasons in detail.', ['Seasons & ayanas']),
    Q('10', 'Lunisolar year; IST; International Date Line; coordinates of a place.', ['Coordinates & time zones']),
  ] },
  { id: 'DEC24P2', y: 'Dec 2024', p: 'II', q: [
    Q('1', 'Navamsha and Dashamsha for: Lagna 10s2:23, Sun 6s10:13, Moon 4s14:08, Mars 3s2:54, Mer 6s26:34, Jup 1s26:35, Ven 7s17:19, Sat 10s18:48, Rahu 11s10:46.', ['Divisional charts']),
    Q('2', 'For that chart: planets in trines, kendras, dusthanas, moolatrikona; houses Jupiter aspects; planets aspecting lagna.', ['Chart analysis', 'Aspects']),
    Q('3', 'Number of drekkanas and saptamshas in the zodiac; Saptamsha and Drekkana charts.', ['Divisional charts'], '36 drekkanas, 84 saptamshas'),
    Q('4', 'Calculation of tithi; Shadvarga; standard time zone; solar year.', ['Panchanga calculation', 'Divisional charts', 'Sidereal & standard time']),
    Q('5', 'Method for the dasha at birth; Vimshottari MD for Moon at 232° and 341°.', ['Vimshottari dasha'], '232° = Jyeshtha, Mercury MD; 341° = Uttara Bhadrapada, Saturn MD'),
    Q('6', 'Briefly: Anapha yoga; Kendradhipati dosha; karaka of 5th; Trishadaya bhava.', ['Yogas', 'Kendradhipati dosha', 'Bhava significations']),
    Q('7', 'Fill in (10): Jupiter debilitation degree; Mars exaltation sign; YK for Libra; maraka houses; Capricorn element; Moon\'s deepest exaltation; Gajakesari planets; solar yogas; Jupiter debilitation sign; Mercury MT.', ['Dignities', 'Yogakaraka, badhaka, maraka', 'Yogas', 'Rashi characteristics'], '5°; Capricorn; Saturn; 2 & 7; earth; 3° Taurus; Jupiter & Moon; Vesi & Vasi; Capricorn; Virgo'),
    Q('8', 'States of planets; combustion of planets.', ['Avasthas & combustion']),
    Q('9', 'Viparita Raja yoga: same results as other raja yogas?', ['Yogas']),
    Q('10', 'Friendship of grahas; Panchadha maitri.', ['Relationships']),
  ] },
  { id: 'JUN25P1', y: 'Jun 2025', p: 'I', q: [
    Q('1', 'Short notes: qualifications of an astrologer; effectiveness of remedial measures; astrology and psychology.', ['Qualities of an astrologer', 'Karma theory', 'Uses, science & psychology']),
    Q('2', 'Three pillars of karma theory; physical, astral and causal bodies.', ['Karma theory', 'Three bodies']),
    Q('3', 'Fate and free will; relevance and uses of astrology in various fields.', ['Fate & free will', 'Uses, science & psychology']),
    Q('4', 'Branches: Samhita, Siddhanta, Hora, Prashna, Shakuna.', ['Skandhas & branches', 'Shakuna']),
    Q('5', 'Historicity of Varahamihira and his contribution.', ['History & Varahamihira']),
    Q('6', 'Why no eclipse every new and full Moon? Diagram.', ['Eclipses']),
    Q('7', 'Sayana and Nirayana systems with the precession of the equinox.', ['Precession & ayanamsha']),
    Q('8', 'Short notes: combustion and occultation; atichara motion; inferior and superior planets.', ['Motion & combustion', 'Solar system']),
    Q('9', 'Vyatipata, Paridhi, Indrachapa when the Sun is at 1s17°52\'.', ['Upagrahas']),
    Q('10', 'Retrograde movement with a diagram.', ['Retrograde motion']),
  ] },
  { id: 'JUN25P2', y: 'Jun 2025', p: 'II', q: [
    Q('1', 'Cast the horoscope for 1 Jun 2025, 10:30 am, Mumbai (printed as 19N09, 72E87; Mumbai is about 72°51′E) from the ephemeris.', ['LMT', 'Sidereal & standard time']),
    Q('2', 'Tithi, karana, yoga, nakshatra: Sun 11s11:43, Moon 9s18:06.', ['Panchanga calculation']),
    Q('3', 'Dasha balance and Vimshottari sequence for Q1.', ['Vimshottari dasha']),
    Q('4', 'LMT at Mumbai and Guwahati when IST is 6 am.', ['LMT']),
    Q('5', 'Navamsha and Dashamsha for: Lagna 1s24:37, Sun 1s16:34, Moon 3s21:33, Mars 3s26:51, Mer 1s18:52, Ven 0s0:44, Jup 2s3:47, Sat 11s6:16, Rahu 10s29:46.', ['Divisional charts']),
    Q('6', 'Each bhava and its karakatwa.', ['Bhava significations']),
    Q('7', 'Importance of kendras and trikonas.', ['Bhava significations']),
    Q('8', 'Moolatrikona; Artha trikona.', ['Dignities', 'Purushartha signs']),
    Q('9', 'Yoga in the Parashari system: Anapha, Ubhayachari, Shakata, Kemadruma.', ['Yogas']),
    Q('10', 'Lagna rashi and janma rashi for Q5; characteristics of the native.', ['Rashi characteristics']),
  ] },
  { id: 'DEC25P1', y: 'Dec 2025', p: 'I', q: [
    Q('1', 'Karma theory and its relation to Jyotish.', ['Karma theory']),
    Q('2', 'Physical, subtle and causal body; free will with example.', ['Three bodies', 'Fate & free will']),
    Q('3', 'Usefulness of astrology; six Vedangas.', ['Uses, science & psychology', 'Vedangas']),
    Q('4', 'Fill in (10): Hora; Sarvartha Chintamani; Kama signs; present actions; Moksha signs; Jataka Parijata; Varahamihira\'s book; Kalyan Varma\'s book; Dharma signs; disease house.', ['Skandhas & branches', 'Books & authors', 'Purushartha signs', 'Karma theory', 'Bhava significations'], 'natal (individual); Venkatesha Sharma; Gemini, Libra, Aquarius; Kriyamana; Cancer, Scorpio, Pisces; Vaidyanatha; Brihat Jataka; Saravali; Aries, Leo, Sagittarius; 6th'),
    Q('5', 'Desh, Kaal, Patra with examples; five qualities of a good astrologer.', ['Desh-Kaal-Patra', 'Qualities of an astrologer']),
    Q('6', 'Fill in (10): cause of seasons; one constellation; summer solstice; Amavasya; Dakshinayana sign; never-retrograde planets; smallest planet; Rahu-Ketu; Kark Sankranti ayana; pada.', ['Seasons & ayanas', 'Motion & combustion', 'Solar system', 'Moon phases & tithi'], 'axial tilt; 13°20\'; 21 June; 0°; Cancer; Sun & Moon; Mercury; 180°; Dakshinayana; 3°20\''),
    Q('7', 'Phases of the Moon with diagram; formation of seasons with diagram.', ['Moon phases & tithi', 'Seasons & ayanas']),
    Q('8', 'What is Panchanga? Its parts.', ['Panchanga']),
    Q('9', 'Precession of equinox; five differences between Vedic and Western astrology.', ['Precession & ayanamsha', 'Vedic vs Western']),
    Q('10', 'Retrogression with a diagram.', ['Retrograde motion']),
  ] },
  { id: 'DEC25P2', y: 'Dec 2025', p: 'II', q: [
    Q('1', 'Lagna 6s2:52, Sun 5s25:25, Moon 11s3:53, … sunrise 6:12, sunset 6:02 pm: Indrachapa, Pata, Upaketu, Dhuma; tithi, nakshatra, yoga, karana, Gulika kala on Sunday.', ['Upagrahas', 'Panchanga calculation']),
    Q('2', 'Define: sidereal time, standard time, time zone, ayana.', ['Sidereal & standard time']),
    Q('3', 'Navamsha (D9) and Trimshamsha (D30) for Q1.', ['Divisional charts']),
    Q('4', 'LMT correction at 4 pm IST for Nagpur, Amritsar, Guwahati, Mumbai.', ['LMT']),
    Q('5', 'Fill in (10): hora repeats; rashi span; D40 parts; birth time of Q1; minutes per degree; paksha for Sun Aries Moon Sagittarius; once-a-month karana; Saptami range; yogas per month; Abhijit span.', ['Hora & weekdays', 'Divisional charts', 'Chart reasoning', 'Panchanga calculation'], '2 & 2; 30°; 40 × 0°45\'; morning; 4; Krishna; Shakuni/Chatushpada/Naga/Kimstughna; 72°–84°; 27; 276°40\'–280°53\'20"'),
    Q('6', 'Short notes (any 4): Sunapha; Neecha Bhanga Raja yoga; 11th house; marakas; aspects.', ['Yogas', 'Bhava significations', 'Yogakaraka, badhaka, maraka', 'Aspects']),
    Q('7', 'Aquarius and Leo as lagna: characteristics.', ['Rashi characteristics']),
    Q('8', 'Any three: odd and even signs; Graha maitri; exaltation of all planets; 6th, 8th, 12th houses.', ['Rashi characteristics', 'Relationships', 'Dignities', 'Bhava significations']),
    Q('9', 'Pancha Mahapurusha yogas in detail with examples.', ['Pancha Mahapurusha', 'Yogas']),
    Q('10', 'Karakatwas of Saturn, Jupiter and Mercury.', ['Planet karakatwas']),
  ] },
  { id: 'JUN26P1', y: 'Jun 2026', p: 'I', q: [
    Q('1', 'Shruti and Smriti; the Vedangas; Shakuna.', ['Shruti & Smriti', 'Vedangas', 'Shakuna']),
    Q('2', 'Fate and free will with example; types of karma.', ['Fate & free will', 'Karma theory']),
    Q('3', 'Desh, Kaal and Patra; Skandatrayas; Prarabdha.', ['Desh-Kaal-Patra', 'Skandhas & branches', 'Karma theory']),
    Q('4', 'Fill in (10): Venus avatar; Phaladeepika; Moksha signs; body carrying karma; spouse house; annual horoscope; karmic planets; Kalyan Varma; Aquarius co-ruler; profession house.', ['Avatars & cabinet', 'Books & authors', 'Purushartha signs', 'Three bodies', 'Bhava significations'], 'Parashurama; Mantreshwara; Cancer, Scorpio, Pisces; Sukshma; 7th; Varshaphala; Saturn, Rahu, Ketu; Saravali; Rahu; 10th'),
    Q('5', 'Varahamihira; astrological dating techniques.', ['History & Varahamihira', 'Dating techniques']),
    Q('6', 'Fill in (10): Poorna tithis; pada; summer solstice; Purnima; Moon axial tilt; never retrograde; most satellites; Rahu-Ketu; Makar Sankranti; planets between Sun and Earth.', ['Moon phases & tithi', 'Seasons & ayanas', 'Motion & combustion', 'Solar system'], '5, 10, 15; 3°20\'; 21 June; 180°; ~6.7°; Sun & Moon; Saturn; 180°; Capricorn; inferior'),
    Q('7', 'Retrogression of inner planets with diagram.', ['Retrograde motion']),
    Q('8', 'Hora and the names of the days of the week.', ['Hora & weekdays']),
    Q('9', 'Latitude; declination; importance of longitude in astrology.', ['Coordinates & time zones']),
    Q('10', 'Dhuma, Pata, Indrachapa and Shikhi when the Sun is at 75°.', ['Upagrahas'], 'Dhuma 208°20\', Pata 151°40\', Indrachapa 28°20\', Shikhi 45°'),
  ] },
  { id: 'JUN26P2', y: 'Jun 2026', p: 'II', q: [
    Q('1', 'Sun\'s house at 6 am with sunrise 7 am; Moon on Purnima with Sun in Taurus; Rahu if Ketu in Gemini; Sun from Moon in Shukla paksha; lagna with gandanta Moon in Cancer in 12th; dasha balance for Moon Cancer 10°15\'.', ['Chart reasoning', 'Vimshottari dasha'], '1st; Scorpio; Sagittarius; 7th–12th; Leo; Saturn 9y 1m 22d'),
    Q('2', 'Divisional charts; Navamsha and Saptamsha for 15.08.2001, 10:00, Hyderabad.', ['Divisional charts']),
    Q('3', 'Define: sidereal time, standard time, time zone, luni-solar year.', ['Sidereal & standard time']),
    Q('4', 'Convert 11h30m and 17h15m to ghatis; 30 gh 48 pal and 27 gh 27 pal to hours.', ['Ghati conversion'], '28gh 45; 43gh 7½; 12h 19m 12s; 10h 58m 48s'),
    Q('5', 'Ayanamsha and its importance; Shadvargas.', ['Precession & ayanamsha', 'Divisional charts']),
    Q('6', 'Fill in (10): Mars exaltation; short travels; Aquarius YK; Capricorn badhaka; government job karaka; Sasa yoga; 6th house; Moon yogas; left shoulder; Ketu relations.', ['Dignities', 'Bhava significations', 'Yogakaraka, badhaka, maraka', 'Pancha Mahapurusha', 'Planet karakatwas'], '28° Capricorn; 3rd; Venus; 11th; Sun; Sasa; enemies & disease; Sunapha & Anapha; 11th; maternal grandparents'),
    Q('7', 'Debilitation and its effects; Chandra-Mangala yoga.', ['Dignities', 'Yogas']),
    Q('8', 'Gemini lagna chart: exalted, own, friend, enemy, debilitated planets; Moon yogas.', ['Chart analysis']),
    Q('9', 'Moolatrikona of all planets; primary marakas for all ascendants.', ['Dignities', 'Yogakaraka, badhaka, maraka']),
    Q('10', 'Significations of the 2nd, 5th, 8th and 10th bhavas.', ['Bhava significations']),
  ] },
];
window.PAPERS = PAPERS; window.TOPIC_LINKS = TOPIC_LINKS;

const FLASH = [
  ['Uttara Kalamrita was written by', 'Kalidasa'], ['Phaladeepika was written by', 'Mantreshwara'], ['Saravali was written by', 'Kalyana Varma'], ['Jataka Parijata was written by', 'Vaidyanatha Dikshita'], ['Sarvartha Chintamani was written by', 'Venkatesha Sharma'], ['Shatpanchashika (Prashna) was written by', 'Prithuyashas, son of Varahamihira'], ["Varahamihira's Siddhanta work", 'Pancha Siddhantika'], ['Muhurta Chintamani', 'Rama Daivajna'], ['Prashna Marga', 'Narayanan Nambuthiri (Kerala, 1649)'], ['Tajika Neelakanthi (annual charts)', 'Neelakantha, court of Akbar'],
  ['The total accumulated karma', 'Sanchita'], ['Karma that has begun to fructify; its end brings death', 'Prarabdha'], ['Actions being done in this life', 'Kriyamana'], ['Karma reserved for future births', 'Agami'], ['Dridha karma means', 'Fixed karma — cannot be changed'], ['Body that carries resultant karma between lives', 'Sukshma (subtle / astral) sharira'], ['Karma "signifying everlasting happiness" (probable answer)', 'Shreyas karma (wisdom-oriented)'],
  ['Moksha signs / houses', 'Cancer, Scorpio, Pisces / 4, 8, 12'], ['Dharma signs', 'Aries, Leo, Sagittarius (1, 5, 9)'], ['Artha signs', 'Taurus, Virgo, Capricorn (2, 6, 10)'], ['Kama signs', 'Gemini, Libra, Aquarius (3, 7, 11)'],
  ['Venus represents which avatar?', 'Parashurama'], ['Mars represents which avatar?', 'Narasimha'], ['Varaha avatar is represented by', 'Rahu'], ['Saturn represents which avatar?', 'Kurma'], ['Ketu represents which avatar?', 'Matsya'], ['Jupiter represents which avatar?', 'Vamana'],
  ['Jyotisha is which limb of the Veda?', 'The eyes'], ['Nirukta refers to', 'Etymology (the ears)'], ['Shiksha is', 'Phonetics — one of the six Vedangas (the mouth)'], ['Muhurta is part of which branch?', 'Samhita'], ['Hora deals with', 'Natal (individual) astrology'], ['Gola-Ganita belongs to', 'Siddhanta (astronomy), not mundane'], ['Casting the annual horoscope', 'Varshaphala (Tajika system)'], ['Karmic planets', 'Saturn, Rahu and Ketu'], ['Co-ruler of Aquarius', 'Rahu'],
  ['Rahu and Ketu are always ___ apart', '180°'], ['Sun and Moon on Amavasya / Purnima', '0° / 180° apart'], ['One nakshatra spans', "13°20' (4 padas)"], ['One nakshatra pada spans', "3°20'"], ['Summer solstice date', 'About 21 June'], ['Main reason for seasons', "Tilt of Earth's axis (23°26')"], ['Zodiac belt width', "18° (9° either side of the ecliptic)"], ['Angle between ecliptic and celestial equator', "About 23°27' (obliquity)"],
  ['Planets that never retrograde', 'Sun and Moon'], ['Planets always retrograde', 'Rahu and Ketu'], ['Planets that never become combust', 'Rahu and Ketu'], ['Smallest planet', 'Mercury'], ['Planet with most satellites', 'Saturn — 274 confirmed by 2025 (the notes’ figures of 63 and 60 are out of date)'], ['Planets between Sun and Earth are called', 'Inferior planets'], ['On Makara Sankranti the Sun enters', 'Capricorn'], ['During Dakshinayana the Sun enters', 'Cancer (Karka)'], ['Karka Sankranti begins which ayana?', 'Dakshinayana'], ['Poorna tithis', 'Panchami, Dashami, Purnima/Amavasya (5, 10, 15)'],
  ["The word 'Hora' comes from", "Ahoratra (day-and-night), dropping 'A' and 'tra'"], ['Precession rate', 'About 50.29" per year (1° in ~72 years)'], ["Moon's axial tilt", 'About 6.7° to its orbit (orbit inclined ~5° to the ecliptic)'],
  ['Shukla Chaturdashi: Moon − Sun', '156° to 168°'], ['Saptami tithi range', '72°–84° (Shukla), 252°–264° (Krishna)'], ['Karanas that occur once a month', 'Shakuni, Chatushpada, Naga, Kimstughna (fixed)'], ['Yogas in a lunar month', '27'], ['Abhijit nakshatra span', "276°40' to 280°53'20\" (Capricorn 6°40'–10°53')"], ['Hora of the day lord repeats', '2 times by day, 2 by night (horas 1, 8, 15, 22)'], ['5th hora on Monday', 'Sun'], ['Local time changes per degree of longitude', '4 minutes'], ['Khavedamsha (D40) divides a sign into', "40 parts of 0°45'"], ['Venus at Cancer 11°17\' in D30', 'Virgo (even sign, 5–12° = Mercury)'],
  ['Yogakaraka for Taurus / Libra', 'Saturn'], ['Yogakaraka for Cancer / Leo', 'Mars'], ['Yogakaraka for Capricorn / Aquarius', 'Venus'], ['Lagnas whose lord also owns the 8th', 'Aries (Mars) and Libra (Venus)'], ['Marakas for Scorpio lagna', 'Jupiter (2nd) and Venus (7th)'], ['Badhakesh for Gemini (Mithuna) lagna', 'Jupiter (7th lord)'], ['Badhaka house for Capricorn lagna', '11th (Scorpio, Mars)'], ['Badhaka house for movable / fixed / dual lagnas', '11th / 9th / 7th'],
  ['Runa (debt) and Shatru (enemy) are seen from', '6th house'], ['Short travels', '3rd house'], ['Left shoulder is represented by', '11th house'], ['3rd house body parts', 'Neck, shoulders, arms, right ear'], ['Saturn gets dig bala in', '7th house'], ['Karaka for government job', 'Sun'], ['Ketu represents which relations?', 'Grandparents (maternal)'], ['Karaka for the 5th house', 'Jupiter (Putrakaraka)'], ['House of disease', '6th'],
  ['Mars exaltation', "28° Capricorn"], ['Moon deepest exaltation', '3° Taurus'], ['Jupiter debilitation', '5° Capricorn'], ['Mercury moolatrikona', 'Virgo (16°–20°)'], ['Capricorn is which element?', 'Earth'], ['Malavya yoga for Aries lagna', 'Venus in Libra (7th house)'], ['Saturn in a kendra in own or exaltation sign', 'Sasa yoga'], ['Gajakesari yoga is formed by', 'Jupiter in a kendra from the Moon'], ['Yogas formed by the Sun', 'Vesi, Vasi, Ubhayachari'], ['Yogas formed by the Moon', 'Sunapha, Anapha, Durudhara, Kemadruma'], ['Planet in 12th from Moon makes', 'Anapha yoga'], ['A lord of both kendra and trikona is', 'Yogakaraka'],
  ['Annamaya kosha is the physical body — true or false?', 'True'], ['Prashna is part of the Skandatrayas — true or false?', 'False: Siddhanta, Samhita, Hora'], ['Interior planets rise in the west when retrograde — true or false?', 'False: all bodies rise in the east (Earth\'s rotation)'], ['A lunar month with two Sankrantis is', 'Kshaya masa (with none: Adhika masa)'],
];

const PAGE_SECTIONS = [
  { id: 'strategy', title: 'How the paper is set', short: 'Exam pattern', sub: 'Both papers: 3 hours, 50 marks, 5 questions of 10 marks each.', render: strategy },
  { id: 'bank', title: 'Every question, 2023 to 2026', short: 'Question bank', sub: 'Filter by year, paper or topic. Each question links to the page that teaches it; short answers are given for fill-in and true/false items.', render: bank },
  { id: 'flash', title: 'Flashcards', short: 'Flashcards', sub: 'The fill-in-the-blank facts that keep coming back. Tap or press Space to flip; arrow keys to move.', render: flash },
  { id: 'quiz', title: 'Quick quiz', short: 'Quiz', sub: 'Ten fresh multiple-choice questions each round, drawn from the tables on this site.', render: quiz },
];
App.sectionCounts = App.sectionCounts || {}; App.sectionCounts.papers = PAGE_SECTIONS.length;

function strategy(b) {
  b.appendChild(el(`<div class="split even"><div class="prose"><ul>
    <li>Answer <b>five</b> questions. <b>Q1 and Q6 are compulsory</b> — the first question of each part.</li>
    <li>Choose three more, with at least one from each part.</li>
    <li><b>Paper I:</b> Part 1 General Astrology (Q1–5), Part 2 Astronomy (Q6–10). <b>Paper II:</b> Part 1 Mathematical (Q1–5), Part 2 Predictive (Q6–10).</li>
    <li>Q6 is very often ten fill-in-the-blanks or true/false items: the flashcards below cover nearly all of them.</li></ul></div>
    <div class="callout tip"><b>Safe picks for Paper I Part 2:</b> retrograde motion has been asked in 8 papers and precession in 6, so prepare both diagrams.<br><b>Safe picks for Paper II Part 1:</b> one divisional-chart question and one dasha question appear almost every time. Practise D9 and D30 until they take under 15 minutes.</div></div>`));
}

function bank(b) {
  const topics = [...new Set(PAPERS.flatMap((p) => p.q.flatMap((q) => q.topic)))].sort();
  const box = el(`<div><div class="controls"><label class="field">Paper<select id="qb-p"><option value="">Both</option><option>I</option><option>II</option></select></label><label class="field">Year<select id="qb-y"><option value="">All</option>${[...new Set(PAPERS.map((p) => p.y))].map((y) => `<option>${y}</option>`).join('')}</select></label><label class="field">Topic<select id="qb-t"><option value="">All topics</option>${topics.map((t) => `<option>${t}</option>`).join('')}</select></label><label class="field">Search<input type="search" id="qb-s" placeholder="e.g. navamsha"></label><span class="small muted" id="qb-n"></span></div><ul class="qlist" id="qb-l"></ul></div>`);
  b.appendChild(box);
  const upd = () => {
    const P = $('#qb-p', box).value, Y = $('#qb-y', box).value, T = $('#qb-t', box).value, S = $('#qb-s', box).value.toLowerCase(); let n = 0;
    $('#qb-l', box).innerHTML = PAPERS.filter((p) => (!P || p.p === P) && (!Y || p.y === Y)).flatMap((p) => p.q.filter((q) => (!T || q.topic.includes(T)) && (!S || q.t.toLowerCase().includes(S))).map((q) => { n++; return `<li class="qitem"><div class="src"><b>Q${q.n}</b>${p.y}<br>Paper ${p.p}</div><div><p>${q.t}</p><div>${q.topic.map((t) => `<a class="pill gold go" href="${TOPIC_LINKS[t] || '#/papers'}">${t}</a>`).join(' ')}</div>${q.a ? `<details><summary>Short answer</summary>${q.a}</details>` : ''}</div></li>`; })).join('') || '<li class="muted">No questions match. Clear a filter to see more.</li>';
    $('#qb-n', box).textContent = `${n} questions`;
  };
  $$('input,select', box).forEach((x) => x.addEventListener('input', upd)); upd();
}

function flash(b) {
  const box = el(`<div><div class="flash-wrap"><div class="flash" id="fc" tabindex="0" role="button" aria-label="Flashcard, press to flip"><div class="front"><span class="q" id="fc-q"></span><small>tap to reveal</small></div><div class="back"><span class="a" id="fc-a"></span><small id="fc-q2"></small></div></div></div>
    <div class="controls" style="justify-content:center"><button class="btn ghost" id="fc-p" type="button">Previous</button><span class="small muted" id="fc-n"></span><button class="btn ghost" id="fc-sh" type="button">Shuffle</button><button class="btn" id="fc-nx" type="button">Next card</button></div></div>`);
  b.appendChild(box);
  let deck = [...FLASH], i = 0; const card = $('#fc', box);
  const show = () => { card.classList.remove('flipped'); const [q, a] = deck[i]; setTimeout(() => { $('#fc-q', box).textContent = q; $('#fc-a', box).textContent = a; $('#fc-q2', box).textContent = q; }, card.classList.contains('flipped') ? 300 : 0); $('#fc-n', box).textContent = `${i + 1} / ${deck.length}`; };
  card.onclick = () => card.classList.toggle('flipped');
  card.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); card.classList.toggle('flipped'); } if (e.key === 'ArrowRight') { i = (i + 1) % deck.length; show(); } if (e.key === 'ArrowLeft') { i = (i - 1 + deck.length) % deck.length; show(); } };
  $('#fc-nx', box).onclick = () => { i = (i + 1) % deck.length; show(); }; $('#fc-p', box).onclick = () => { i = (i - 1 + deck.length) % deck.length; show(); };
  $('#fc-sh', box).onclick = () => { deck.sort(() => Math.random() - .5); i = 0; show(); };
  show();
}

function quiz(b) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const opts = (right, pool) => { const s = new Set([right]); while (s.size < 4) s.add(pick(pool)); return [...s].sort(() => Math.random() - .5); };
  const sevens = PORDER.slice(0, 7); const signNames = SIGNS.map((s) => s.n);
  const GEN = [
    () => { const p = pick(sevens); return [`In which sign is ${p} exalted?`, SIGNS[PL[p].ex[0]].n, signNames]; },
    () => { const p = pick(sevens); return [`In which sign is ${p} debilitated?`, SIGNS[PL[p].deb[0]].n, signNames]; },
    () => { const n = pick(NAK); return [`Who rules the nakshatra ${n.n}?`, n.lord, PORDER]; },
    () => { const p = pick(PORDER); return [`How many years is ${p}'s Vimshottari dasha?`, String(PL[p].dasha), ['6', '7', '10', '16', '17', '18', '19', '20']]; },
    () => { const p = pick(PORDER); return [`Which avatar does ${p} represent?`, PL[p].av, PORDER.map((x) => PL[x].av)]; },
    () => { const i = pick([1, 3, 4, 6, 9, 10]); return [`Yogakaraka for ${SIGNS[i].n} lagna?`, YOGAKARAKA[i], sevens]; },
    () => { const i = Math.floor(Math.random() * 12); return [`Badhakesh for ${SIGNS[i].n} lagna?`, lagnaFacts(i).badhakaLord, sevens]; },
    () => { const i = Math.floor(Math.random() * 12); return [`Who rules ${SIGNS[i].n}?`, SIGN_LORD[i], sevens]; },
    () => { const i = Math.floor(Math.random() * 12); return [`${SIGNS[i].n} belongs to which element?`, SIGNS[i].el, ['Fire', 'Earth', 'Air', 'Water']]; },
    () => { const bk = pick(window.BOOKS || [['Saravali', 'Kalyana Varma']]); return [`Who wrote ${bk[0]}?`, bk[1], (window.BOOKS || []).map((x) => x[1])]; },
    () => { const p = pick(['Mars', 'Jupiter', 'Saturn']); return [`Which special aspects does ${p} have (besides the 7th)?`, ASPECTS[p].filter((x) => x !== 7).map(ord).join(' & '), ['4th & 8th', '5th & 9th', '3rd & 10th', '2nd & 12th', '6th & 8th']]; },
    () => { const p = pick(sevens); return [`Moolatrikona sign of ${p}?`, SIGNS[PL[p].mt[0]].n, signNames]; },
  ];
  const box = el(`<div class="lab"><div id="qz-body"></div><div class="controls"><span id="qz-s" class="small muted"></span><button class="btn ghost" id="qz-new" type="button">New round</button></div></div>`);
  b.appendChild(box);
  let n = 0, right = 0, qs = [];
  const ask = () => {
    if (n >= 10) { $('#qz-body', box).innerHTML = `<h3 style="font-family:var(--display);font-weight:400;font-size:1.6rem">${right} / 10</h3><p class="muted">${right >= 8 ? 'Exam-ready on these facts.' : right >= 5 ? 'Close. Review the misses in the Predictive and Astronomy tables.' : 'Spend ten minutes with the flashcards, then try again.'}</p>`; return; }
    const [q, a, pool] = qs[n]; const o = opts(a, pool);
    $('#qz-body', box).innerHTML = `<p class="small muted">Question ${n + 1} of 10</p><p style="font:400 1.35rem/1.35 var(--display);margin:4px 0">${q}</p><div class="quiz-opts">${o.map((x) => `<button type="button">${x}</button>`).join('')}</div>`;
    $$('.quiz-opts button', box).forEach((bt) => bt.onclick = () => { $$('.quiz-opts button', box).forEach((x) => { x.disabled = true; if (x.textContent === a) x.classList.add('right'); }); if (bt.textContent === a) right++; else bt.classList.add('wrong'); n++; $('#qz-s', box).textContent = `Score ${right} / ${n}`; setTimeout(ask, 1100); });
  };
  const start = () => { n = 0; right = 0; qs = Array.from({ length: 10 }, () => pick(GEN)()); $('#qz-s', box).textContent = ''; ask(); };
  $('#qz-new', box).onclick = start; start();
}

App.register('papers', (root) => buildPage(root, { key: 'papers', deva: 'प्रश्न', title: 'Papers and practice', lead: 'All 14 Jyotish Praveena papers from June 2023 to June 2026, tagged by topic and linked to the lessons, plus flashcards and a quiz for the last week before the exam.', sections: PAGE_SECTIONS }));
