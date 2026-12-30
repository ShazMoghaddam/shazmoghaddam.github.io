# Changelog

All notable changes to [shazmoghaddam.github.io](https://shazmoghaddam.github.io) are listed here, newest first.

The site uses date versions (`vYYYY.MM`), with `.1`, `.2` and so on for a second or later release in the same month. Changes merged since the last release sit under **Unreleased** until the next one is cut, and each release's notes on GitHub are taken from its section here.

## [Unreleased]

## [v2026.12.6] - 2026-12-30

Orbs joins the Playground, now two rows of two with bigger pictures, and the footer postmark sits still at a new angle ([#73](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/73), [#74](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/74)).

### Added
- Playground: Orbs joins as the fourth piece, morphing through five shapes, with a link to its Studio and to its code. In all five languages ([#74](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/74)).

### Changed
- Playground: two rows of two instead of three across, with bigger pictures in a laptop's shape and smaller descriptions. The tiles grow with the height of the screen, and phones keep one card per row ([#74](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/74)).
- Footer: the "Made with intention" postmark now tilts 15 degrees the other way, so London reads downwards. It no longer presses onto the page; it is simply there ([#74](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/74)).
- README: a new screenshot of the site, with the home page large in dark and light mode, each with its own clock shape, and the Playground with its four pieces, an open project and the new footer around them ([#73](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/73), [#74](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/74)).

## [v2026.12.5] - 2026-12-29

The Playground replaces the Shop button, and the footer gains a small "Made with intention" postmark ([#68](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/68) to [#71](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/71)).

### Added
- Footer: a small, worn "Made with intention" postmark in black ink inside the colour triangle, with London in the middle and one star. It replaces the plain text along the diagonal, presses onto the page once as the footer scrolls into view, and stays still when reduced motion is on. The lettering is real text, translated in all five languages ([#68](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/68), [#69](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/69)).
- Playground: a button in the top bar opens a full-screen panel with Split-Flap World Clock, Animated Weekdays and Animated Months running live in three matching cards, each with a link to try it and to its code. The three load only when the panel opens, and stop when it closes or the tab is left. In all five languages ([#70](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/70), [#71](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/71)).

### Changed
- README: the footer description matches, and the Playground is listed ([#68](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/68), [#69](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/69), [#70](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/70)).

### Removed
- The Shop button in the top bar, and Gumroad from About, Available on and the structured data. The Playground takes the button's place ([#70](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/70)).

## [v2026.12.4] - 2026-12-25

Hi-Fi Arcade opens What I've Built, sharing the site shows a new social card, and Skills & Tools is cut down to what matters most ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).

### Added
- What I've Built: Hi-Fi Arcade, four retro games inside 70s hardware, as number 01 in all five languages, with links to play it and see the code. The label above the section now reads Selected Games & Apps, and the README lists it too ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).

### Changed
- Social preview: a stronger name in a weight between the two earlier cards, a larger job line and address that read better on a phone, and a smaller yellow corner lined up with the text. The image's version tag is bumped so apps fetch the new card ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).
- Stats: projects now read 70+ and digital products 30+, and the chart behind them includes December's work. The About text matches in every language ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).
- Skills & Tools: 65 entries down to 36, grouped and led by data science, machine learning, AI and Python ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).
- Available on and Built with: both strips lead with the most relevant names. Built with adds TensorFlow, SciPy, Streamlit, HTML5 Canvas, Electron, World Bank and OECD, and keeps its scrolling speed ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).
- README: the screenshots that changed are refreshed ([#66](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/66)).

## [v2026.12.3] - 2026-12-17

Global Aviation in Charts joins Selected Work, and the Download CV button now gives the rebuilt December CV ([#64](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/64)).

### Added
- Selected Work: Global Aviation in Charts, thirty years of global aviation from open data with scenarios to 2045, as project 03 in all five languages, with links to the code and the live report. Wall Street in Charts, VoltEdge and VoltScope move down one. The README lists it too ([#64](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/64)).

### Changed
- Download CV: the latest data science CV, rebuilt with plain headings that screening software can read, experience before projects, and new work including Global Aviation in Charts, the open-source packages and download figures. The link's version tag is bumped so browsers fetch the new file ([#64](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/64)).

## [v2026.12.2] - 2026-12-16

A plainer, shorter About in five languages, "Made with intention" along the footer's diagonal, steadier phones in landscape and on iPhone, and a refreshed README, social card and checks ([#51](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/51) to [#62](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/62)).

### Added
- Checks workflow: on every pull request it tests the JavaScript, makes sure every language has every string, and that the translation bundle is up to date. Its badge is at the top of the README ([#62](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/62)).
- Dependabot for the workflow's GitHub Actions, and a SECURITY.md ([#62](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/62)).

### Changed
- About: rewritten shorter and plainer, about 40% fewer words. The project counts read 60+ and growing, educational apps and dev.to are mentioned, and research and planning come through as the starting point of the work ([#52](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/52)).
- What I do: shorter previews that fit on a phone without being cut off, tighter descriptions, Photography covering landscapes, cities, people, classic cars, motorbikes and galleries, and Design now before Photography ([#52](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/52)).
- Contact: a warmer closing line inviting people to bring an idea and work it out together ([#52](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/52)).
- Footer: "Made with intention" now runs along the diagonal, just inside the colour triangle, tilted to match the cut at every screen size, and smaller than first shipped. The heart is gone, and the tag no longer follows the page down the left edge ([#51](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/51), [#52](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/52), [#53](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/53), [#56](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/56)).
- Projects: "Moghaddam Labs" in the intro is set in Playfair Display italic, like the section headings ([#51](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/51)).
- iPhone and iPad: the top bar and the clock line scroll with the page instead of staying pinned, and the theme switch has no flash. Desktop is unchanged ([#61](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/61)).
- Social preview: a new card in the site's style, with the hero line, London and the address at full strength, and the two-tone diagonal corner ([#62](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/62)).
- README: refreshed screenshots, how the site behaves on phones and tablets, and growing counts written as milestones (180+, 20+) ([#62](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/62)).

### Fixed
- Phones in landscape: text no longer grows by itself, so "Made with intention" and the footer lines keep their designed size, and the page no longer jumps when you switch between dark and light ([#52](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/52)).
- The footer clips the tilted tag, so the page can't end up wider than the screen, and the dimming indicator stays in its corner while you scroll ([#52](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/52)).
- iPhone and iPad: Safari's top and bottom bars follow every theme switch without a refresh. Rotating to landscape and back can still leave Safari's old colour until a refresh, which is Safari's own behaviour ([#61](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/61)).
- Translations: the new About, What I do and Contact copy is in French, German, Spanish and Dutch, and German and Dutch use the informal "you" throughout ([#53](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/53)).

## [v2026.12.1] - 2026-12-10

A cleaner, calmer site: Mathling joins What I've Shipped, the footer gets its new two-tone look, the certificates become postage stamps, and a custom cursor arrives ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44) to [#49](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/49)).

### Added
- What I've Shipped: Mathling, maths practice for Key Stage 2, Years 3 to 6, that explains every mistake, fourth after Hunchy, with links to GitHub and the live app. Translated into French, German, Spanish and Dutch ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44)).
- A custom cursor: one white arrow with a slim dark edge, drawn in SVG so it stays sharp, with a PNG fallback, now 26 px. It replaces only the everyday arrow: the hand over links, buttons and accordions, and the grab hand on the certificates, stay as they were. Mouse and trackpad only ([#45](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/45), [#47](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/47), [#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- Stats timeline: Mathling ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44)).

### Changed
- Certifications: each card now has a postage-stamp edge, with small, even perforations on a faint paper tint and square corners. The 3D tilt on hover is unchanged, and keyboard focus shows a thin outline inside the edge ([#49](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/49)).
- Footer: the page background now fills about two thirds, dark or light with the theme, with a bold colour triangle in the bottom-right third: yellow in dark mode, hot pink in light mode ([#46](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/46)).
- Footer: a solid line across the top, the same one that divides the sections ([#47](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/47)).
- Footer: the copyright year updates itself each year, in all five languages, and the © is now the same size as the rest of the line ([#47](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/47), [#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- Dimming indicator: switches to black over the footer's colour triangle, so it reads on yellow in dark mode and pink in light mode ([#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- Projects, What I've Shipped and What I've Built: no lines between rows ([#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- Stats: 30 digital products, with Mathling ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44)).
- Bezel Charts: 20+ chart types, now listing pies, radar charts and pictograms, and about 38 kB gzipped for the full set ([#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- Hunchy: 70+ original jokes ([#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- Available on and Built with scroll about 25% more slowly (45 s to 60 s a loop, and 130 s to 173 s for the wider row) ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44)).
- Every new and changed line is in French, German, Spanish and Dutch ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44), [#47](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/47), [#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- README: Mathling added; ClinIQ, SalaryAxis and Orbs removed; new counts, features and screenshots of the site in dark and light mode, in line with the site ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44), [#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).

### Removed
- Projects: ClinIQ and SalaryAxis, to keep the section to selected work. Both stay on GitHub and in the stats timeline ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44)).
- What I've Shipped: Orbs. The Orbs animation in Get in Touch stays ([#48](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/48)).
- What I've Built: Animated Month Wallpaper, Animated Weekday Wallpaper and Split Flap World Clock. They stay on Google Play and in the stats ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44)).
- Footer: the <<< >>> arrows around the copyright line, and the dashed line above it ([#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44), [#46](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/46)).

### Fixed
- What I've Built: Bingo Maths restored. It was removed by mistake in [#44](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/44) alongside the wallpapers ([#45](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/45)).

## [v2026.12] - 2026-12-02

Bezel Film and Wall Street in Charts join the site, the stats move to 60+ projects, and the CV, skills and translations are brought up to date ([#37](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/37) to [#42](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/42)).

### Added
- Projects: Wall Street in Charts, six Wall Street giants from SEC filings 2015 to 2025 with Monte Carlo scenarios to 2035, third after LedgerLet and PerilMap, with links to GitHub and the live report ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- What I've Shipped: Bezel Film, short narrated films made in code (21 styles, any coding agent, every social format), at the top, with links to GitHub and npm ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- What I've Shipped: Hunchy, the free quiz for any get-together, with links to GitHub and the live game ([#37](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/37)).
- What I've Shipped: View on npm links for Orbs (`@shazmoghaddam/orbs`) and Bezel (`bezel-tiles`) ([#38](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/38)), ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Skills & Tools: forecasting and Monte Carlo scenarios, financial data (SEC EDGAR, FRED), ffmpeg and headless rendering, offline text-to-speech, and motion and video in code ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Built with: ffmpeg, Kokoro, SEC EDGAR, FRED, Eurostat and Natural Earth ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Stats timeline: Hunchy, Energy & the Economy, Bezel Film, World in Charts, Wall Street in Charts, more digital products and five articles ([#37](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/37)), ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).

### Changed
- Stats: 60+ projects, 29 digital products and 15+ publications ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Stats chart: each quarter's stack grows with the square root of its count, so a busy quarter stays tallest without dwarfing the rest ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Hero: the highlight behind "things people actually use." is tilted 3 degrees with hand-drawn marker edges, the words kept level ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Available on and Built with words are about 12% larger (16 px to 18 px) ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Bezel Charts, Hunchy, Bezel and Orbs descriptions brought up to date: eighteen chart types, 2,300+ questions and 200 jokes, the dual clock and six watch faces, and Orbs v1.7.0 ([#38](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/38)), ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Get in Touch: the Orbs animation updated from v1.0.3 to v1.7.0 ([#38](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/38)).
- About: sixty-plus projects, with four packages on npm and one on PyPI. The Projects intro now reads "Selected work", since Wall Street in Charts sits on my own GitHub ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Meta, Open Graph and Twitter descriptions match the hero: Python Developer, Data Scientist, AI & ML ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Download CV: the December 2026 Data Scientist CV ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- Every new and changed line is translated into French, German, Spanish and Dutch, with new names on the never-translate glossary ([#37](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/37)), ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)), ([#42](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/42)).
- README: projects, open-source work and descriptions in line with the site.

### Removed
- Projects: House Prices & the Economy, Energy & the Economy and Jobs & the Economy, to keep the section to selected work. All three stay on GitHub and in the stats timeline ([#37](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/37)), ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).
- What I've Shipped: Strata, replaced by Bezel Film. It still counts in the stats ([#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40)).

### Fixed
- A stray file committed by mistake in [#40](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/40) removed ([#41](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/41)).

## [v2026.11] - 2026-11-11

PerilMap joins the projects, Bezel Charts arrives on npm, and Moghaddam Labs is named on the site (#31 to #35).

### Added
- Projects: PerilMap, the climate risk checker for London homes, with links to the live site and GitHub ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Moghaddam Labs: named in About as the label the commercial products are published under, founded in 2022, and linked in a line under the Projects heading ([#35](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/35)).
- What I've Shipped: a View on npm link and an npm tag for Bezel Charts ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Skills: TensorFlow, Next.js, Vercel, geospatial (rasterio and MapLibre), and publishing to npm and PyPI. GCP now names Cloud Run ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Available on: npm and Vercel. Built with: Next.js, rasterio, MapLibre and the Environment Agency as a data source ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Stats timeline: PerilMap, House Prices & the Economy and AI & the Economy ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)), ([#34](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/34)).

### Changed
- Projects are ordered by how strong they are, not by date: LedgerLet, PerilMap, VoltEdge, VoltScope, Jobs & the Economy, ClinIQ, SalaryAxis, House Prices & the Economy ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Bezel Charts rewritten for sixteen charts, npm and PyPI, data from JavaScript, click events and about 26 kB gzipped ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- What I've Shipped: World Map removed, leaving the four strongest pieces of open-source work ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Stats bar: the numbers are 10% smaller, and in light mode Apps and Certifications light up in a vivid orange and raspberry instead of brown and burgundy, with every highlight showing more strongly. Dark mode is unchanged ([#34](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/34)).
- Downloadable CV replaced with the November 2026 data scientist CV ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)).
- Every new and changed string is translated into French, German, Spanish and Dutch, and Moghaddam Labs, PerilMap and the new tools are on the never-translate glossary ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)), ([#35](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/35)).
- README: projects in the same order as the site, PerilMap and Moghaddam Labs added, Bezel Charts updated, signature footer ([#33](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/33)), ([#35](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/35)).

### Fixed
- Writing: the lines linking each article card to the "Published on Medium" hub now redraw when a card changes size, so they stay attached after switching language or when a web font loads late ([#31](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/31)).
- Writing: lines now stop just short of each card's border, matching the gap at the hub ([#31](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/31)).

## [v2026.10] - 2026-10-31

The first tagged release, and the first month built through pull requests (#1 to #30).

### Added
- Projects: LedgerLet ([#1](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/1)), House Prices & the Economy ([#27](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/27)) and Jobs & the Economy ([#30](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/30)).
- What I've Shipped: Bezel Charts ([#22](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/22)), later with its Python package and a View on PyPI link ([#30](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/30)), and Bezel ([#14](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/14)).
- Digital Products: Strata Symbol Kit ([#9](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/9)).
- Stats bar: a backdrop chart drawn from real, dated project data, one bar per quarter since 2022, that highlights what each number counts on hover, focus or tap ([#17](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/17)).
- Writing: on touch screens the first tap lights a card's path to the hub and a second tap opens the article ([#5](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/5)).
- Available on: DEV, Reddit, GitHub Pages, jsDelivr and PyPI.
- Built with and Skills: JavaScript, pytest, SQLite, Alembic, Jupyter, Tableau, Web Components, SVG, Node.js, fontTools, Shapely, Bezel Charts and Matplotlib, among others.
- Footer: the open data sources behind the projects (ONS, GOV.UK, Data.gov) ([#13](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/13)).
- README screenshots and a sixth certification.

### Changed
- The whole site is translated into French, German, Spanish and Dutch, with new and changed strings translated by hand ([#2](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/2)).
- Section order: all work first (Projects, What I've Built, What I've Shipped), then Skills & Tools, About, Certifications, Writing and Contact ([#3](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/3)).
- About and What I Do rewritten to lead with deployed, tested B2B platforms, with the Design card linked to work I've built ([#9](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/9), [#12](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/12)).
- Stats: 50+ projects and 25 digital products, numbers reordered, KNOK digits made smaller with plus signs ([#14](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/14), [#18](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/18), [#23](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/23)).
- Test counts updated to match the CV: LedgerLet 600+, VoltEdge 911 ([#10](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/10), [#28](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/28)).
- VoltEdge, VoltScope, ClinIQ and SalaryAxis now link to the Moghaddam-Labs GitHub organization ([#29](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/29)).
- Downloadable CV updated three times, with a version tag on the link so browsers fetch the latest copy ([#6](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/6), [#24](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/24), [#26](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/26)).
- Licence: the site and repo are now all rights reserved ([#25](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/25)).

### Fixed
- Phones: the time strip no longer covers the open language menu, and landscape phones keep the vertical side rail ([#4](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/4)).
- The footer's rights line is set in the source translation files, so rebuilding translations no longer reverts it ([#27](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/27)).

### Removed
- KNOK Matrix from What I've Shipped, replaced by Bezel Charts ([#22](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/22)).
- The orbiting dots on the stats bar ([#9](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/pull/9)), TensorFlow from Skills, and Power BI from the CV.

## Before v2026.10

The site went live in January 2026 and was updated through direct uploads until early October 2026, before changes moved to pull requests. That history is in the [commit log](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/commits/main).

[Unreleased]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/compare/v2026.12.6...HEAD
[v2026.12.6]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12.6
[v2026.12.5]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12.5
[v2026.12.4]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12.4
[v2026.12.3]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12.3
[v2026.12.2]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12.2
[v2026.12.1]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12.1
[v2026.12]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.12
[v2026.11]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.11
[v2026.10]: https://github.com/ShazMoghaddam/shazmoghaddam.github.io/releases/tag/v2026.10

---

Shaz Moghaddam · [shazmoghaddam.github.io](https://shazmoghaddam.github.io) · London
