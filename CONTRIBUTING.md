# Adding a component

One component is one `.html` file in `components/<category>/<slug>.html`. The folder is the category; the filename is the slug. Categories are listed in `kit.json`.

After adding or editing, run:

```bash
node scripts/build.mjs
```

That regenerates `navigator/registry.js` and `CREDITS.md`, and lints every component. Commit all three. Browsing machines never need Node; only the machine where you author components does.

## File layout

```html
<!--
@title Stat strip
@description One sentence: what it is and when to use it.
@tags kpi, numbers, summary
@preview fill
@height 360
@added 2026-10-31
@source Material Design 3 | https://m3.material.io | inspired-by
@license MIT
-->
<style>
  .c-stat-strip { ... }
  .c-stat-strip .item { ... }
</style>

<section class="c-stat-strip"> ... </section>

<script>
(() => {
  document.querySelectorAll('.c-stat-strip').forEach((root) => { ... });
})();
</script>
```

### Metadata

| Field | Required | Meaning |
|---|---|---|
| `@title` | yes | Display name |
| `@description` | yes | One sentence: what it is and when to use it |
| `@added` | yes | `YYYY-MM-DD`, drives "Newest" |
| `@group` | in categories that define groups | Sub-section inside the category, one of the `groups` listed for it in `kit.json` (Decks has: Openers and structure, Storyline, Exhibits, Frameworks, Pitch, Keynote, Workshop, Full decks, Deck tools) |
| `@tags` | no | Comma-separated search terms |
| `@preview` | no | `fill` (default, full-width block), `center` (centred on a padded ground) or `slide` (16:9) |
| `@height` | no | Minimum preview height in px. The preview grows to fit content |
| `@replay` | no | `true` shows a replay button (for motion) |
| `@featured` | no | `true` puts it on the home page first |
| `@source` | no | `Name \| URL \| relation`, repeatable. Relation is `inspired-by`, `adapted-from` or `ported-from` |
| `@license` | if code was reused | License of the reused code. Defaults to the repo license (MIT) |
| `@author` | no | Defaults to the kit author |

### Credits are mandatory and honest

- **inspired-by**: the idea or look came from the source, the code is written from scratch. Most components.
- **adapted-from**: code was taken and changed. The source license must allow it, and `@license` must name it.
- **ported-from**: code was taken mostly as is. Same license rule.
- No `@source` means the component is original.

Never copy code from a source whose license does not allow redistribution in a public repo. When in doubt, write it from scratch and use `inspired-by`.

When code is adapted or ported, the upstream license text must be in `LICENSES/` (for example `LICENSES/diagram-design-MIT.txt`), the `@source` must point at the upstream repo, and for Apache-2.0 code the file must say in a comment that it was changed.

## Rules the build enforces

1. **Root class.** The outermost element carries `class="c-<slug>"`.
2. **Scoped CSS.** Every selector includes `.c-<slug>`. `@keyframes` names start with `c-<slug>`. No `:root`, `body` or bare element selectors, so pasting never leaks.
3. **No en or em dashes** anywhere in the file. Use a comma, colon or full stop.
4. **IIFE scripts.** JavaScript is wrapped in `(() => { ... })();`, finds its roots with `document.querySelectorAll('.c-<slug>')` and initialises each one. No globals, no libraries, no network.
5. **Initialise once.** Every script skips roots it already set up: `if (root.dataset.okInit) return; root.dataset.okInit = '1';`. Pasting a component twice runs its script twice, and without the guard every handler binds twice (a toggle flips back, a menu opens and closes).
6. **No document-wide at-rules.** `@page` must be a named page starting with `c-<slug>`, assigned with `page: c-<slug>` on the root inside `@media print`, with `!important` sizes so a host's own `@page` cannot override it. No `@import`.
7. **Readable themes.** In every theme, `--ds-ink`, `--ds-text` and `--ds-muted` reach 4.5:1 on `bg`, `surface`, `panel`, `raised` and every `*-fill`, and `--ds-on-action` on `--ds-action`.

8. **Hover is for pointers that hover.** Every `:hover` sits in `@media (hover: hover)`, or it sticks after a tap. Keep `:focus-visible` and selected states outside it. A hover that does something on tap (shows a tooltip, pauses movement) stays unguarded, with a `/* touch: ... */` comment inside the rule.
9. **Overlays keep their scroll.** A positioned layer that scrolls has `overscroll-behavior: contain`.

## Rules for the design system

- **Tokens only.** Colours, fonts, radii, shadows, spacing and durations come from `--ds-*` variables (see `design-system/tokens.css` and `design-system/themes/house.css`). The build warns on hardcoded hex or rgb colours in CSS. `color-mix(in srgb, var(--ds-x) 20%, transparent)` is the way to get a tint.
- **Text on colour.** `*-line` and `--ds-series-*` are mid-tones: no text token is guaranteed to read on them in every theme. A small label that needs colour uses the pair: `*-fill` ground, `*-line` hairline border, `--ds-ink` text. Use `*-line` as a text colour only at 24px and up.
- **Colour means a category.** `info` for data and results, `neutral` for system and given, `note` for annotation and positive, `highlight` for the one step that matters, `danger` for errors and negative change. Never colour something just to make it louder.
- **Mono only for code, paths and literal data.** Headings and labels use the sans.
- **One display element per component**: a title or one big number, not both.
- **Icons paint a 1.5px line** (`--ds-stroke`) at the size they are shown. `stroke-width` scales with the drawing: a 24px icon shown at 20px needs 1.8. An icon beside a label sits 2px closer to the button's edge than the text does.
- **Nested corners are concentric**: outer radius = inner radius + the padding between them. A menu is `--ds-radius-lg` with `--ds-space-1` padding and `--ds-radius-sm` items.
- **Air over density.** Generous padding; hierarchy by nesting containers, not heavier borders.
- **Slides** (`@preview slide`): the root is `width: 100%; aspect-ratio: 16 / 9; container-type: inline-size;` and sizes everything in `cqi` units, so a slide scales to any width.
- **Motion** reads `--ds-dur-*` and `--ds-ease*`, and respects `prefers-reduced-motion` (the tokens drop to 0ms; JS animations check `matchMedia('(prefers-reduced-motion: reduce)')`).
- **Email** (`components/email/`): table-based layout, styles inline on elements (`style="color: var(--ds-ink)"`), widths in px, max 600px wide. Use `var(--ds-*)` freely: the navigator replaces every variable with the selected theme's value when copying, because email clients ignore CSS variables. No JavaScript in the email markup.
- **Social** (`components/social/`): `@preview center`, root `width: min(540px, 100%); aspect-ratio: 4 / 5; container-type: inline-size;`, sizes in `cqi`, so it exports at 1080x1350 by scaling.
- **Fonts**: `--ds-font-sans`, `--ds-font-display`, `--ds-font-serif` (editorial quotes), `--ds-font-hand` (hand annotations only), `--ds-font-mono`.
- **Responsive.** Works from 360px wide upward. Test the mobile viewport in the navigator.
- **Accessible.** Real buttons, labels on inputs, `aria-*` where a widget needs it, visible focus via `outline: 2px solid transparent; box-shadow: var(--ds-focus);`. Never `outline: none` with a shadow: high-contrast mode drops shadows and paints the outline instead. Inside a parent that clips, use `var(--ds-focus-inset)` with `outline-offset: -2px`.
- **Realistic placeholder copy**, never lorem ipsum.

## App screens share app-kit

The three apps in `components/apps/` stay one-block copies, but their common parts (frame, buttons, forms, tables, dialogs, menus, toasts, tabs, search palette, router) come from one source: `design-system/app-kit.css` and `design-system/app-kit.js`.

- **Edit the source, never the copy.** The build writes it into every component that has the markers `/* app-kit:css */ ... /* app-kit:css end */` and `/* app-kit:js */ ... /* app-kit:js end */`. `--check` and `--lint` fail when a copy is stale.
- In `app-kit.css`, `&` stands for the root class and `&key-` for the keyframe prefix. No commas inside `:is()`: the lint splits selectors on commas.
- A page is `{ title, parent, render(id), mount(id) }` in `createApp(root, { pages })`. `render` returns markup with one `h1`. After a page change focus goes to that `h1`, unless `mount` focuses a field itself.
- Buttons and forms carry `data-act="name"`, handled in `actions`. Escape every value from data with `esc()`.
- Put errors next to the field: return `{ fieldName: 'What to do' }` from a dialog's `onOk`. Prefer Undo in a toast over a confirmation; confirm only what cannot be undone.
- Never offer Undo for work that has already left (a sent email, a started job). `confirm()` has a red button, so use `dialog({ ok })` for anything that is not destructive.
- A toast with Undo or its own icon stays until it is dismissed; a plain one leaves after 6 seconds.
- Use the `disabled` option of `btn()` and `iconBtn()`, not the attribute: it sets `aria-disabled`, so the button keeps keyboard focus.
- Clear a form (`form.reset()`) before `render()` when it was submitted. `render()` keeps text that was typed and not sent.
- Say the result of every filter or search with `say()` or `sayLater()`. A column with `hide: true` needs its value in an `only-sm` line or on a detail page.
- Offsets with no logical property multiply by `var(--x)`, which is -1 in right-to-left.
- A class added in one app must not reuse an app-kit name (`.legend`, `.top`, `.tag` and so on).
- Text inputs are 16px and controls 44px under 700px. Check 1280, 390 and 320px, both house themes, keyboard only, and the component pasted twice.

## Adding a brand theme

Copy `design-system/themes/house.css` to `design-system/themes/<brand>.css`, change values (never names), run the build. Or use **Theme builder** in the navigator, which exports the file for you.
