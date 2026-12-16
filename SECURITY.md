# Security policy

This is a static portfolio site on GitHub Pages, with no server, no accounts and no data collection, so the risks are
small, but they're taken seriously.

## Supported versions

Only the latest version on the `main` branch, which is what's live at
[shazmoghaddam.github.io](https://shazmoghaddam.github.io/), is supported.

## Reporting a vulnerability

Please report it privately, not in a public issue.

1. Open the [Security tab](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/security) and press **Report a vulnerability**, or go straight to [a new advisory](https://github.com/ShazMoghaddam/shazmoghaddam.github.io/security/advisories/new).
2. Describe the problem and the steps that show it.

You'll get a reply within 7 days. Once the problem is confirmed, I'll agree a fix and a disclosure date with you, and
credit you in the advisory and the changelog unless you'd rather stay anonymous.

## Scope

In scope:

- The site in `index.html`, `styles.css`, `main.js`, `world-clock.js`, `orb.js` and `assets/`, for example a link or
  a translated string that could run script in the page.
- The translation build in `i18n/` and the workflows in `.github/workflows/`.

Out of scope:

- GitHub Pages itself. Please report problems there to GitHub.
- The third-party services the site calls for weather and location (Open-Meteo and BigDataCloud). Please report
  problems there to them.
- Projects linked from the site. Each lives in its own repository with its own security policy.

---

Created by **Shaz Moghaddam** · London\
[Website](https://shazmoghaddam.github.io/) · [LinkedIn](https://www.linkedin.com/in/shazmoghaddam/)
