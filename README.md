# daulet-portfolio

Russian and English personal portfolio with two themes and three case studies. Desktop and phone previews are captures of the actual demo builds.

[Live demo](https://naiman-dev.github.io/daulet-portfolio/) · [Mobile capture](mobile.webp)

![Desktop preview](desktop.webp)

## Run

Use Node 26 and npm (npm.cmd on Windows).

    npm ci
    npm run dev
    npm test
    npm run build
    node flow.mjs
    npm run preview

The Playwright flow requires installed Google Chrome and a production build.

## Architecture

React, TypeScript, Vite, Lucide, Fontsource and local CSS. main.tsx composes hash routes with shared primitives in ui.tsx. Relative assets support Pages subdirectories and refreshes. No remote database, payment or authentication. Use fictional data. Clear site storage to remove saved state. Edit contacts.tsx for public profiles.

## Deployment

Enable GitHub Pages with GitHub Actions. Push main or run Pages manually to build, test and publish dist. Change the canonical host in metadata, sitemap and robots for a fork.
