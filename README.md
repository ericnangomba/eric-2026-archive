# 2026 Archive

A one-page archive of five things I built in 2026, and the person waiting on the other side of each one.

Live: https://eric-2026-archive.netlify.app

## What is here

Five chapters. Each one has the human problem in a line, a real screen from the live product, a small working exhibit of the actual flow, what broke, what I learnt, the stack, and the receipts: commit counts, test counts and dates read out of the repositories on 30 December 2026.

Every figure on the page comes from a repository. Anything I could not check is not on the page.

## How it is built

Plain HTML, CSS and JavaScript. No framework, no build step, no package manager, no dependencies.

```
index.html        the page, all five chapters
styles.css        the design: near-black and gold, self-hosted type
app.js            the exhibits, the plate develop, the receipt counters
assets/fonts/     Instrument Serif, Inter, JetBrains Mono (woff2, self-hosted)
assets/img/       product screens, duotone and colour, 1200x750
```

The page reads with JavaScript off: the plates show in colour and the numbers show their real values. Motion respects `prefers-reduced-motion`.

## Running it

Open `index.html`, or serve the folder:

```
python3 -m http.server 8000
```

## Deploying

Netlify builds from this repository on the default branch. There is no build command and no publish directory beyond the repository root.

## Screens

The product screens are captures of the live public pages, taken on 30 December 2026, cropped to a common frame and treated to sit inside the page. No personal, student, client or tender data appears in any of them.

<!-- deploy preview check -->
