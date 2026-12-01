# Praveena — Jyotish study lab

An interactive study site for the ICAS Jyotish Praveena exams (Paper I: General Astrology and Astronomy; Paper II: Mathematical and Predictive Astrology).

- Live simulators: retrograde motion, eclipses, Moon phases, seasons, precession, rising lagna, hora star
- Calculators that show their working: LMT, ghatis, panchanga, Vimshottari dasha, divisional charts, Shripati bhavas
- Chart analyser, lagna lab and yoga gallery, preloaded with charts from past papers
- 156 practice questions, a formula sheet, flashcards, quiz, recall drills and concept reels with background music

## Run locally

It is a static site with no build step. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy on Render

Create a **Static Site** from this repository (or use the included `render.yaml` blueprint). Build command: none. Publish directory: `.`

Background music in Reels is streamed from a public, unofficial JioSaavn API; songs belong to their artists and labels.
