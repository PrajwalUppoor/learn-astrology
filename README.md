# Praveena — Jyotish study lab

An interactive study site for the ICAS Jyotish Praveena exams (Paper I: General Astrology and Astronomy; Paper II: Mathematical and Predictive Astrology).

- Live simulators: retrograde motion, eclipses, Moon phases, seasons, precession, rising lagna, hora star
- Calculators that show their working: LMT, ghatis, panchanga, Vimshottari dasha, divisional charts, Shripati bhavas
- Chart analyser, lagna lab and yoga gallery, preloaded with charts from past papers
- 300+ practice questions, a formula sheet, flashcards, quiz, recall drills and concept reels with background music

## Run locally

It is a static site with no build step. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Content tests

Everything the site teaches is checked against an answer key taken from the ICAS notes (`tests/answer-key.js`), never against the site's own tables:

```
npm test        # or: node tests/run.js
```

- `01-tables`: signs, planets, dignities, friendships, nakshatras, panchanga names, houses, lagna tables, books
- `02-rules`: every divisional chart, nakshatra, tithi, yoga, karana, dasha balance, dignity and hora rule, recomputed at thousands of points
- `03-worked-examples`: every number printed in the notes and past papers
- `04-text-claims`: scans all page text, practice questions, flashcards, formulas and reels for factual claims (lords, exaltation, moolatrikona, nakshatra lords, dasha years, combustion, aspects, lagna facts) and checks each one
- `05-integrity`: reels (lagna, sign, planet, nakshatra, varga, yoga charts), yoga example charts, exam charts, links, duplicates

The tests need only Node.js and also run on GitHub on every push. When the notes and a classical text disagree, the answer key follows the notes and says so in a comment.

## Deploy on Render

Create a **Static Site** from this repository (or use the included `render.yaml` blueprint). Build command: none. Publish directory: `.`

Background music in Reels is streamed from a public, unofficial JioSaavn API; songs belong to their artists and labels.
