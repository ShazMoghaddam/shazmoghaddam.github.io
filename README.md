# shazmoghaddam.github.io

[![Checks](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/actions/workflows/checks.yml/badge.svg)](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/actions/workflows/checks.yml)

[![Screenshots of Shaz Moghaddam's portfolio site: the home page large in dark and light mode, with the other sections in dark mode around it](assets/readme-screenshots-2026-12.jpg)](https://shazmoghaddam.github.io)

Personal website and portfolio for Shaz Moghaddam, a London-based Python Developer and Data Scientist working across AI and ML, trained at Imperial College London.

Live site: https://shazmoghaddam.github.io

## About

This repository holds the source for my personal site, hosted on GitHub Pages. It's a single-page, responsive portfolio covering my work across data science, Python development, Android apps, educational apps, digital products, photography, and design. My commercial products are published under [Moghaddam Labs](https://github.com/Moghaddam-Labs), which I founded in 2022, and each one goes from research to a tested product for businesses and the people who use it.

## Built with

- HTML5, CSS3, and vanilla JavaScript
- i18next for multi-language support (English, French, German, Spanish, Dutch)
- GitHub Pages

## Features

- Responsive single-page layout with smooth scrolling and light/dark mode
- Stats bar drawn with KNOK Matrix geometric digits, over a faint backdrop chart: a quarterly shipping timeline from 2022 with a running total of projects, on a square-root scale so busy quarters never dwarf the rest, muted grey at rest and picking up each number's colour on hover
- A Playground, opened from the top bar: Split-Flap World Clock, Animated Weekdays and Animated Months running live in a full-screen panel. They load only when it opens and stop when it closes or the tab is left, so the page stays fast
- Two-tone diagonal footer with its own colours for light and dark mode, and a small "Made with intention" postmark in the colour triangle, which presses onto the page once as you reach it (it stays still when reduced motion is on)
- Skills and tools spanning data, frameworks, cloud, and design
- Projects, apps, digital products, certifications, and writing sections
- Interactive Orbs animation in the contact section (click it to change shape)
- Live location, clock, and weather in the header
- Gentle auto-dimming between sunset and sunrise at the visitor's location, with a small indicator in the corner
- A custom arrow cursor, drawn in SVG, for mouse and trackpad
- World clock strip in the hero: live analog clocks for New York, Buenos Aires, London, Berlin, Tehran, and Tokyo, with sun/moon day-night markers. Clock faces switch between circle (Arabic numerals), square (Roman numerals), and hexagon (Persian digits), theme-aware, shown on tablet and larger
- Five-language switcher, with translations generated from a single English source (see below)

### On phones and tablets

- Text keeps its designed size when a phone is turned to landscape, so nothing grows by itself or pushes the page wider than the screen.
- On iPhone and iPad, the top bar (theme switch, location and Playground) and the clock line under it scroll with the page instead of staying pinned, and the theme switch has no flash. This keeps Safari's own top and bottom bars in step with the theme on every switch. Desktop keeps the pinned bar and the flash.
- Safari can still keep the old bar colour after the phone is rotated to landscape and back; a refresh fixes it. This comes from Safari itself, and the site as it was before these changes does the same.

## Multi-language setup

English is the single source of truth. Copy lives in `i18n/locales/en.json`, and the French, German, Spanish, and Dutch versions are generated from it by a build script rather than maintained by hand. Everything stays baked into the page, so the site loads instantly and works offline with no live translation service at view time.

To update any text on the site, edit `i18n/locales/en.json` and run:

```bash
DEEPL_API_KEY=your-key node i18n/build.mjs
```

Only the strings that changed get re-translated, and `i18n.js` regenerates automatically. Full details in [`i18n/README.md`](i18n/README.md).

## Structure

```
index.html          # Main content and structure
.github/            # Checks workflow and Dependabot
styles.css          # Styling
main.js             # Interactions and animations
world-clock.css     # World clock strip styling
world-clock.js      # World clock strip (six-city analog clocks, day/night)
i18n.js             # Generated translation bundle (do not edit by hand)
i18n/               # Translation source, build script, and locale files
```

## Selected projects

- **[LedgerLet](https://github.com/Moghaddam-Labs/ledgerlet)**: Making Tax Digital platform for UK landlords: records, CSV bank import and quarterly submissions to HMRC, live demo on HMRC's sandbox (Python, FastAPI, PostgreSQL, SQLAlchemy, React, TypeScript, Auth0)
- **[PerilMap](https://github.com/Moghaddam-Labs/perilmap)**: live climate risk checker for London homes, with flood risk bands, flood zones on a map, and subsidence and heat explainers, built on Environment Agency data turned into 5 m grids and private by design ([live site](https://perilmap.vercel.app)) (Python, FastAPI, rasterio, Next.js, TypeScript, MapLibre, Google Cloud Run, Vercel)
- **[Global Aviation in Charts](https://github.com/ShazMoghaddam/global-aviation-in-charts)**: thirty years of global aviation from open data, in ten chapters and 40+ charts covering passengers, 33 major airports, airlines, the travel economy and climate, with scenarios to 2035 and 2045 shown as ranges ([live report](https://shazmoghaddam.github.io/global-aviation-in-charts/)) (Python, pandas, World Bank, Eurostat, OECD, Bezel Charts, GitHub Actions)
- **[Wall Street in Charts](https://github.com/ShazMoghaddam/wall-street-in-charts)**: six Wall Street giants told through their SEC filings from 2015 to 2025, with nine findings, 43 charts and Monte Carlo scenarios to 2035 shown as fan charts, every figure worked out in code ([live report](https://shazmoghaddam.github.io/wall-street-in-charts/)) (Python, pandas, SEC EDGAR, FRED, Bezel Charts, GitHub Actions)
- **[VoltEdge](https://github.com/Moghaddam-Labs/voltedge)**: enterprise energy intelligence platform with ML anomaly detection, causal AI root-cause analysis, and CSRD-ready ESG reporting (Python, FastAPI, Plotly Dash, scikit-learn, Claude API)
- **[VoltScope](https://github.com/Moghaddam-Labs/voltscope)**: structured extraction and deterministic validation for UK commercial energy bills, the bill-intelligence module of VoltEdge (Python, FastAPI, Claude API, Pydantic, SQLite)

## Open source and design work

- **[Bezel Film](https://github.com/ShazMoghaddam/bezel-film)**: turns an idea, a README or a dataset into a short narrated film with any coding agent, in 20+ styles from whiteboard to neon, with voiceover, captions, charts, music and every social format, running offline after a one-time setup, on [npm](https://www.npmjs.com/package/bezel-film) (`npx bezel-film init`)
- **[Bezel Charts](https://github.com/ShazMoghaddam/bezel-charts)**: 20+ zero-dependency SVG chart tiles as web components on [npm](https://www.npmjs.com/package/bezel-charts) (`npm i bezel-charts`) and as a Python package on [PyPI](https://pypi.org/project/bezel-charts/) (`pip install bezel-charts`), from sparklines and fan charts to waterfalls, treemaps and matrices, with a Studio that imports CSV, Excel or JSON and exports static SVG for READMEs, about 38 kB gzipped for all 20+ ([live Studio](https://shazmoghaddam.github.io/bezel-charts/site/))
- **[Hunchy](https://github.com/ShazMoghaddam/hunchy)**: a free quiz for any get-together, with 2,300+ sourced questions in 18 subjects, a daily ten, three lives and Hunch-off for up to six players, 70+ original jokes, and offline play as an installable web app ([play it](https://shazmoghaddam.github.io/hunchy/))
- **[Mathling](https://github.com/ShazMoghaddam/mathling)**: free maths practice for Key Stage 2, Years 3 to 6, built to follow the National Curriculum in England, with 210+ skills across nine strands, an explanation for every answer, a grown-up corner for parents and teachers, offline play and charts by Bezel Charts ([open it](https://shazmoghaddam.github.io/mathling/))
- **[Bezel](https://github.com/ShazMoghaddam/bezel)**: open-source clock, calendar and weather tiles as five zero-dependency web components, plus a dual time zone clock and six watch faces, with a Studio to design and share them, automatic dark mode and live weather, on [npm](https://www.npmjs.com/package/bezel-tiles) (`npm i bezel-tiles`), about 25 KB gzipped ([live Studio](https://shazmoghaddam.github.io/bezel/site/))
- **[Strata Symbol Kit](https://github.com/ShazMoghaddam/strata-symbols)**: 180+ layered-line symbols, letters and numbers, with a browser editor and SVG, PNG and sprite export ([live editor](https://shazmoghaddam.github.io/strata-symbols/))
- **[ux-boards](https://github.com/ShazMoghaddam/ux-boards)**: turns one YAML file into UX documentation boards, exported as HTML, PDF and PNG ([live examples](https://shazmoghaddam.github.io/ux-boards/))
- **[World Map](https://github.com/ShazMoghaddam/world-map)**: interactive choropleth of 172 countries across seven data layers, in one dependency-free HTML file ([live demo](https://shazmoghaddam.github.io/world-map))
- **[KNOK Matrix / Mono](https://github.com/ShazMoghaddam/KNOK-Matrix-Mono-font)**: a geometric SVG typographic system and live digital clock
- **[Typography Digits](https://github.com/ShazMoghaddam/typography-digits)**: the digits 0 to 9 built from programming and data science vocabulary as generative word clouds

## Writing

- Programming posts on [Reddit](https://www.reddit.com/user/Aggravating_Pie2373/) and [DEV](https://dev.to/shazmoghaddam)
- Personal essays on [Medium](https://medium.com/@shaz.moghaddam), all linked in the site's Writing section

## Apps and digital products

- **[Hi-Fi Arcade](https://github.com/ShazMoghaddam/hifi-arcade)**: four retro games that live inside a 70s car dashboard, a woodgrain TV and a pocket handheld, with looks you can switch mid-game, shareable score cards and offline play as an installable web app ([play it](https://shazmoghaddam.github.io/hifi-arcade/))

Android apps published on the Google Play Store, plus digital products across Gumroad, Envato, and Lemon Squeezy. Full list on the live site.

## Certifications

- Data Science Online Bootcamp: Imperial College London and HyperionDev (96% average)
- The Data Science Course: Complete Data Science Bootcamp: Udemy
- 100 Days of Code: The Complete Python Pro Bootcamp: Udemy
- iOS & Swift: The Complete iOS App Development Bootcamp: Udemy
- Google Play Store Listing Certificate: Google Play Academy
- 50 Blood Donations Certificate: NHS Blood and Transplant

## Contact

- Email: shaz.moghaddam@gmail.com
- GitHub: [ShazMoghaddam](https://github.com/ShazMoghaddam)
- Reddit: [u/Aggravating_Pie2373](https://www.reddit.com/user/Aggravating_Pie2373/)
- DEV: [shazmoghaddam](https://dev.to/shazmoghaddam)
- Medium: [@shaz.moghaddam](https://medium.com/@shaz.moghaddam)
- LinkedIn: [shazmoghaddam](https://www.linkedin.com/in/shazmoghaddam/)
- Instagram: [@shaz.0098](https://instagram.com/shaz.0098)

## Availability

Open to freelance, contract, and full-time opportunities in data science, Python development, and digital product work, in London or internationally.

## Licence

Copyright (c) 2026 [Shaz Moghaddam](https://shazmoghaddam.github.io), London. All rights reserved. See [LICENSE](LICENSE). To report a security problem, see [SECURITY.md](SECURITY.md). Projects linked from the site live in their own repositories and keep their own licences.

---

Created by **Shaz Moghaddam** · London\
[Website](https://shazmoghaddam.github.io/) · [LinkedIn](https://www.linkedin.com/in/shazmoghaddam/)
