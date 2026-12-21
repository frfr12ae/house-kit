# Instructions for AI coding agents

This repo is a library of copy-paste UI components on one design system. Use it when a user asks for a deck, report, page section, chart, motion graphic or AI interface, and wants it to look like their kit.

## Finding a component

- `navigator/registry.js` holds every component as JSON (`window.OK_REGISTRY.components`): `id`, `title`, `description`, `tags`, `category`, `html`, `css`, `js`, `tokens`, `sources`. Search it instead of opening every file.
- Or list `components/<category>/*.html`. Categories are in `kit.json`.

## Reading a multi-component markdown export

A file that starts with `# House Kit: N components` came from the navigator's selection. Split it on the `<!-- house-kit:begin component id="..." -->` and `<!-- house-kit:end component id="..." -->` lines only, never on headings or fences. Inside a block, the code runs from the first fence line to the last. Add the `house-kit:begin tokens` block to the project once.

## Using a component in a project

1. Copy the component's `<style>`, markup and `<script>` as one block. Keep the `c-<slug>` root class and the scoped selectors.
2. Make sure the `--ds-*` tokens exist. Either the project already loads `design-system/tokens.css` plus a theme from `design-system/themes/`, or you add a `:where(:root) { ... }` block with only the tokens the component lists in its `tokens` field (values from `design-system/themes/house.css` and `design-system/tokens.css`).
3. If the project has its own brand, map the brand onto the `--ds-*` names in a theme file. Never hardcode colours, fonts, radii or durations inside the component.
4. In a framework project (React, Vue, Svelte, Astro), convert to an idiomatic component with the same class names and tokens. Move the IIFE's work into the framework's mount hook.
5. Keep the credit comment, and replace placeholder copy with real content.

## Starting an app from an App screen

`components/apps/*.html` are multi-page apps in one file. Pick by shell: `admin-shell` (sidebar, for records and settings), `analytics-dashboard` (top navigation, for reading numbers), `ai-cockpit` (icon rail and a bottom bar on phones, for agents and daily work). Then:

1. When the app is the whole page, set `--app-h: 100dvh` on the root and add `data-router="hash"` for real addresses, Back and page titles. Leave both off when it is embedded.
2. Replace the data object, then delete the pages you do not need from `pages` and their links in the navigation. Keep `notFound`.
3. Return a promise from `load(page, id)` to get the skeleton and the error page with a retry for free.
4. Save real changes by listening for the `app:<type>` events on the root. The cockpit also sends `cockpit:run` with `{ job }`.

Nothing is stored and there is no sign-in: the sign-in, reset and security pages are interface only.

## Adding a component

Follow [CONTRIBUTING.md](CONTRIBUTING.md) exactly, then run `node scripts/build.mjs` and fix every lint error. Credit any source honestly with `@source`; never copy code whose license does not allow it. Do not use en or em dashes; the lint rejects them.
