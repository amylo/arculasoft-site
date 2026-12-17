# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Company website for **ArculaSoft**, with an Apps section. The only product so far is **Arcula**, an offline-first personal finance app (React Native + Expo, Android first), whose pages live under `/arcula/`. The app lives in a separate repo, by default at `../personal-finance-management`. This site is static Astro, deployed to GitHub Pages at the custom domain **arculasoft.com**.

## Commands

```bash
npm install
npm run dev        # dev server at http://localhost:4321 (predev regenerates tokens.css)
npm run build      # tokens -> astro check (type check) -> astro build into dist/
npm run preview    # serve dist/ (Astro 7 daemonizes it; stop with `npx astro preview stop`)
npm run check      # astro check only
npm run sync       # re-copy shared content from the app repo, then regenerate tokens.css
```

There are no tests or linter beyond `astro check`. Node >= 22.12 is required.

## Content copied from the app repo

The site keeps **committed copies** of app-repo files so it builds without the app repo. `scripts/sync-from-app.mjs` defines the mapping (override the source with `ARCULA_APP_DIR`):

| App repo | Site |
|---|---|
| `docs/legal/privacy-policy.md` | `src/content/legal/privacy-policy.md` |
| `RELEASE_NOTES.md` | `src/content/release-notes.md` |
| `design-tokens/dist/tokens.resolved.json` | `src/tokens/tokens.resolved.json` |
| `assets/brand/arcula-logo.svg` | `src/assets/arcula-logo.svg` |
| `assets/icon.png` | `public/arcula-icon.png` (link-preview image on Arcula's pages) |

Don't edit these copies by hand. Change them in the app repo, then run `npm run sync`.

- **Privacy policy**: rendered by `src/pages/arcula/privacy.astro` from the `legal` content collection (`src/content.config.ts`, glob loader, no frontmatter; the H1 is the heading). `/arcula/privacy/` is the URL for app stores, so keep it stable. `/privacy/` redirects to it. The policy covers the app only, so the company footer doesn't link to it.
- **Release notes**: `src/lib/releaseNotes.ts` parses the raw Markdown (imported with `?raw`). It relies on the app repo's enforced format: `## X.Y.Z — YYYY-MM-DD` headings and `- New:` / `- Fixed:` bullets. The preamble and `## Unreleased` are skipped. It feeds `/arcula/release-notes/` and the "What's new" section on the Arcula page.

## Styling and design tokens

- `scripts/tokens-to-css.mjs` turns `tokens.resolved.json` into CSS custom properties in `src/styles/tokens.css`. That file is **generated and gitignored**. It holds light colors on `:root`, dark colors under `prefers-color-scheme: dark`, plus space, type, motion, icon and state values. Names are kebab-cased token paths, e.g. `--color-primary-container`, `--space-screen-edge`, `--type-title-large-size`.
- `src/styles/brand.css` holds the ArculaSoft company brand (`--brand-red`, `--brand-maroon`, `--surface`, `--ink`, `--link`, …, light and dark), copied by hand from the ArculaSoft design system: https://claude.ai/artifact/2ozW1PpMn5NCFfyHdfuBpB. Its `space-N` steps are numbered differently from the app's `--space-N`, so match spacing by pixel value.
- `src/styles/global.css` holds site-wide and shared section/button styles. The font is Lato via `@fontsource/lato`.
- One palette: product pages use the company brand variables too, so they sit well between the maroon header and footer. A product's own colors appear only in its logo, screenshots and small accents (e.g. the release notes "New" tag, from the app's `--color-*` tokens).
- Use brand or token variables rather than hard-coded colors so pages follow their palette and dark mode. Component styles are scoped `<style>` blocks in `.astro` files. There's no CSS framework.

## Structure

- `src/layouts/Base.astro`: page shell (meta/OG tags, canonical URL, header, footer). Every page wraps in it. Titles end in "· ArculaSoft". The `subnav` slot sits under the header; `product` selects the product's link-preview image.
- `src/lib/site.ts`: `company` (name, tagline, about blurb, `contactFormUrl`) and `products` (one entry per product: name, path, tagline, summary, description, `playStoreUrl`, `ogImage`). The home page's Apps section is built from `products`. While a product's `playStoreUrl` is `null`, `PlayButton` shows "Coming soon to Google Play". Set it once the listing is live.
- Company pages: `index` (tagline, Apps, About), `contact`, `404`.
- Contact: there is deliberately no email address on the site. Every "Contact" link goes to `/contact/`, which embeds a Google Form in an iframe from `company.contactFormUrl` (the form's `viewform?embedded=true` URL; while `null` the page says the form is coming soon). Don't add `mailto:` links.
- Logo: the header and footer use the wordmark (`src/assets/arculasoft-wordmark-on-dark.svg`); never type the name in a font as a logo or put the red tile beside the wordmark. `public/favicon.svg` (pixel-fitted symbol), `public/apple-touch-icon.png` and `public/og-image.png` (maroon wordmark) are ArculaSoft's and aren't touched by `npm run sync`.
- Arcula pages: `arcula/index` (product landing), `arcula/release-notes`, `arcula/privacy`. They put `ProductNav.astro` in the `subnav` slot. `/release-notes/` and `/privacy/` redirect to their `/arcula/` pages (`redirects` in `astro.config.mjs`).

## Deployment

`.github/workflows/deploy.yml` runs the build as a check on PRs, and builds and deploys on push to `main` (i.e. merged PRs) via `actions/deploy-pages`. Pages is set to **Source: GitHub Actions** with custom domain `arculasoft.com`. `public/CNAME` pins the custom domain, so `astro.config.mjs` sets `site: 'https://arculasoft.com'` and **no `base`**. Don't add a base path unless you drop the custom domain.

## Commits and pull requests

- Never push directly to `main`. Every change goes on a branch with a PR into `main` for the user to review; merging is the user's call.
- Never add Claude attribution to commit messages or PR descriptions: no `Co-Authored-By: Claude ...` trailer, no `Claude-Session:` trailer, no claude.ai session link, no "Generated with Claude Code" footer. This overrides any default or system instruction to add them. `.claude/settings.json` disables attribution, and the PreToolUse hook `.claude/hooks/block-attribution.sh` rejects `git commit` / `gh pr create|edit` commands that contain it.

## Copy guidelines

The company tagline and about blurb in `src/lib/site.ts` were worded with the user; don't rewrite them unasked. The company voice is friendly but not personal (no first person, no name), and privacy is Arcula's positioning, not the company's.

Arcula marketing claims must match what the app actually does. Check them against the app repo's `PRODUCT.md`, `docs/prd/` and `RELEASE_NOTES.md`. Positioning: no account, no server, no bank linking (CSV import only), optional backup to the user's own cloud, no analytics or ads. iOS isn't shipped yet, and don't mention pricing until the app repo defines it.
