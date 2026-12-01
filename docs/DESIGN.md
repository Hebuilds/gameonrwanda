# Game On Rwanda: design system (v2)

> **Superseded on 1 Dec 2026 by v3, "matchday print".** The site now follows
> breakpoint-club.com: white paper with a fine grain over everything (light and dark),
> square corners, a page that runs almost edge to edge, hairline rules, Anton headlines
> whose last word is outlined, a loader, and scroll-linked motion done with CSS scroll
> timelines. The serif headlines, rounded cards and edge blur described below are gone.
> The colours, dark-mode model, match rule and performance rules below still hold.
> The current rules are in the code: `web/src/styles/index.css` (tokens),
> `web/src/styles/print.css` (grain, intro, hero, cloud, scroll motion) and the loader in
> `web/index.html`.

This file sets the look of the public site. Read it before touching any page.

- **Code tokens:** `web/src/styles/index.css`.
- **The heavier effects** each have an on/off switch in `web/src/data/effects.js`.
- **The sections with two designs** are listed in `web/src/data/variants.js`.

**Where it comes from** (v2, 30 Nov 2026):
- **Overall look:** steep.app.
  - Serif headlines and quiet white space.
  - White, fog and mist surfaces with one warm accent.
  - Floating cards, cards that assemble on scroll, and hover cards with moving line drawings.
- **Navigation, glass and dark mode:** poulo.site.
  - A frosted pill of icons whose labels slide out on hover, with glass dropdowns.
  - A progressive blur at the screen edges.
  - A sun/moon toggle whose new theme grows as a circle.
- **Site structure:** Okapi Sports Network (Road to BAL), plus NBA.com, FIBA and the BAL. See "Structure" below.
- **Colour and content:** the company profile and logo. Black, white and ochre.

v1 used the Caldera reference: Anton everywhere, 40px cards, dotted rules, no shadows. Yves replaced it with this direction on 30 Nov 2026.

## Colour

Steep's roles, filled with our palette. Every token has a light and a dark value. The class names stay the same in both themes (`bg-paper`, `text-ink`…); only the values flip.

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#FFFFFF` | `#0C0B0A` (warm black) | Page ground and floating cards. |
| `fog` | `#FAF9F6` | `#121110` | Alternate section bands. |
| `mist` | `#F2F1ED` | `#1A1816` | Flat neutral cards and input fills. Steep's workhorse card. |
| `stone` | `#E9E7E1` | `#24221F` | Hover and pressed state on mist. |
| `ink` | `#0B0A0A` | `#F3F1EC` | Text and filled buttons. Filled buttons invert in dark mode (a light pill with dark text), as on poulo.site. |
| `accent` | `#B7761B` | same | **The only accent.** Ochre: active states, the 3D ball, dots, chart strokes, the emblem ring. 5.2:1 on the dark ground. |
| `accent-tint` | `#F8E9D2` | `#2A1E0F` | Steep's peach role: at most one callout card per page, and the hover tint. |
| `accent-deep` | `#5A3A10` | `#F0C987` | Text and strokes on `accent-tint` only. |
| `live` | `#D6452B` | `#E8573C` | Only the small "LIVE" dot. |
| `night` | `#0B0A0A` | same (fixed) | **Text on ochre** (it must stay dark in both themes), photo overlays. |
| `chalk` | `#FFFFFF` | same (fixed) | Text on dark glass and on photos. |

- Secondary text is `ink` at 55–70% opacity. Hairlines are `ink` at 10–11%.
- Tailwind's default palette is switched off, so `white` and the like don't exist. Use `paper`, or `chalk` when it must stay white.
- **Never use:** Rwanda flag colours as accents, blue-on-white, violet, or Steep's blue hover tint.

## Dark mode (poulo.site's model, 30 Nov 2026)

- **First visit:** follows the device setting. After the visitor uses the sun/moon toggle, their choice is saved (`localStorage['gor-theme']`).
- **No white flash:** the inline script in `web/index.html` sets `html.dark` and `color-scheme` before the first paint, and updates `theme-color`.
- **Switching:** `lib/theme.js` swaps the theme inside a View Transition. The new theme grows as a circle from the toggle in 0.7s (a `clip-path`, which is cheap on phones).
  - The swap is instant with reduced motion, in lite mode, and in browsers without View Transitions.
  - CSS transitions are off for that one frame (`html.theme-swap`), so hundreds of elements don't each fade.
- **Toggle:** `components/layout/ThemeToggle.jsx`. It is a glass circle in the nav and a labelled row in the mobile sheet.
- **Dark islands:** things that are black in light mode must stay dark in dark mode.
  - **How:** mark them, and inside them the tokens are pinned back to their light values, with `ink` lifted to a charcoal (`#171513`) so the band still reads as a card.
  - `data-tone="dark"` is for bands and big cards. The nav also reads it (in light mode it turns to dark glass over them).
  - `data-ink` is for small cards and art (matchup art, event tiles, ochre cards). The nav ignores it.
  - **Rule:** anything with `bg-ink` that must stay dark, or anything on ochre with ink text, needs one of the two.
- **Shadows:** Tailwind bakes shadow colours in, so each `shadow-*` class has a `html.dark` override (a black drop plus a thin white inset "lip").
- **`dark:` utilities** follow `html.dark` (`@custom-variant dark`), not the media query.

## Type

| Role | Face | Notes |
|---|---|---|
| Headlines and section titles | **Newsreader** (variable, with optical sizes), standing in for Steep's Signifier | Always weight 400. Classes `.headline-xl` (to 92px), `.headline-lg` (64), `.headline-md` (44), `.headline-sm` (26). Tight letter-spacing (−0.028em to −0.01em). One italic phrase per headline is allowed (`<em>`). |
| Body, nav, buttons | **DM Sans** (variable) | 450 for body, 500 for emphasis. No bold paragraphs. |
| Scores, stat numbers, team abbreviations, the matchup "VS" | **Anton** | `.display` classes. Uppercase, +0.02em, never below 26px except inside crests and chips. |
| Micro labels | DM Sans 500, 12px, tracking 0.14em, uppercase | `.eyebrow` |

- Tables and scores use `.tnum`, so numbers line up.
- The Newsreader headline and italic files and the DM Sans body file are preloaded. The build adds the tags (`vite.config.js`), so the serif `<h1>` doesn't swap in late and push the page down.

## Shape

| Element | Radius |
|---|---|
| Content cards and large panels | 24px (`rounded-card`) |
| Floating cards, game cards | 20px (`rounded-float` / `rounded-md`) |
| Small cards | 16px (`rounded-sm`) |
| Images inside cards | 12px (`rounded-img`) |
| Buttons, tags, nav pills | Pill (`rounded-pill`) |

- Dividers are 1px hairlines (`.hairline`; the old `.rule-dotted` class now draws the same hairline).
- The one dotted line kept on purpose is the ochre semi-final cut line in the standings.

## Elevation and glass

- **Content cards stay flat.** Show depth with surface colour: paper, then mist, then accent or ink.
- **Shadows** exist only for:

  | Token | Use |
  |---|---|
  | `shadow-glass` | Glass pills and panels |
  | `shadow-float` | Floating cards (Steep's product cards) |
  | `shadow-pop` | Popovers |
  | `shadow-lift` | Solid nav buttons |
  | `shadow-chip` | Icon tiles and the active nav pill |

- **Glass** (poulo.site's recipe). The values live in `--glass-*` variables, so dark mode and lite mode swap them:

  | Class | Light | Dark | Use |
  |---|---|---|---|
  | `.glass` | White 72%, white border, `blur(22px) saturate(1.8)` | Warm charcoal 62%, `white/12` border | Default |
  | `.glass-strong` | White 86% | Charcoal 88% | Dropdowns and the mobile sheet |
  | `.glass-dark` | Warm black 46%, chalk text | n/a | Light mode only: the nav over a `data-tone="dark"` band |
  | `.glass-faux` | White gradient, white border, soft shadow | Charcoal gradient | **Glass look with no backdrop blur**, for big panels and anything that moves on scroll (the League Centre window, the hero chips) |
  | `.glass-sheet` | Adds to the mobile sheet | n/a | On touch screens it drops the blur: a full-screen blur redrawn while it slides is the classic phone stutter |

- **Rule:** never put a glass element inside another glass element or inside anything with `opacity`, `filter` or `mask`. That stops the inner blur from seeing the page. Put the glass on a sibling layer instead, as the nav pill does.
- **Edge blur:** three stacked, masked backdrop-blur layers at the top of the screen once the page scrolls, plus a softer one at the bottom.
  - Desktop only: phones and lite mode don't render it.
  - Switch: `edgeBlur`.

## Layout

- Maximum width is 1280px (`.wrap`, 20px gutters on phones, 40px from tablet up).
- The gap between sections is 88px, or 56px on phones. Card padding is 32px, or 24px on phones.
- Pages are designed for a 375px width first, then 768, 1024, 1280 and 1440.
- **Floating nav geometry:** `--nav-top` is 12px (8 on phones) and `--nav-h` is 56px (52). `--nav-space` is their sum. Use it for sticky offsets under the nav.
- **Grids with sideways scrollers inside** need `grid-cols-1` on phones. Otherwise the column grows to the scroller's width and the section is cut off on the right.

## Logo

Redrawn on 30 Nov 2026 as vectors, traced from the logo image inside the company profile (page 10). This stands in until the client sends the original vector.

| Piece | Where | Notes |
|---|---|---|
| `Wordmark` (`components/brand/Logo.jsx`) | Nav, footer, season banner | The full GAME ON / arrow / RWANDA lockup. Fills with `currentColor`, so it flips with the theme. The old black rectangle is gone. |
| `Emblem` | Nav brand pill, Enter a team button, favicon, editorial hero | The power-button "O" in a circle. Tones: `ink` (ink disc, white O, ochre ring: in dark mode it inverts to a white disc with a black O), `paper`, `accent` (ochre disc, **night** O in both themes). From 96px up, `withText` runs "GAME ON · RWANDA" and "LOYAL TO THE SOIL" around the ring. |
| Static files in `public/brand/` | Outside React | `wordmark.svg`, `wordmark-light.svg`, `emblem.svg` (favicon), `emblem-512.png`, `apple-touch-icon.png`, `favicon-32.png`. |

Teams still appear as our own monogram crests (BK, EQB, REG, RWA, DGIE, IHS). We never copy the companies' real logos.

## Navigation

- **Header:** floats 12px from the top. The scores strip was removed on 30 Nov 2026. The header itself lets clicks through; only its pills catch them.
- **Left:** a glass brand pill with the emblem and the wordmark.
- **Centre** (from 74rem up; below that it isn't rendered at all): a glass pill of icons for Home · RCL · Events · News · Sport Saves Lives · About.
  - Hover or keyboard focus slides every label out.
  - The current section keeps a pill that slides between items.
  - While the labels are still sliding (0.4s), a hover waits, then opens whatever is under the pointer. This means the wrong menu never opens.
- **Dropdowns** (RCL, Sport Saves Lives, About) are glass panels in Steep's layout:
  - An icon, title and note list.
  - A footnote and a "see all" link.
  - A feature card: the live or next game, the 141 #BackToSchool card, or the emblem.
- **Right:** the sun/moon toggle, a glass **● Live** pill, and **Enter a team** (an ink pill with the ochre emblem, which spins on hover).
- **Dark bands (light mode):** over any element marked `data-tone="dark"`, every nav piece switches to dark glass.
  - One IntersectionObserver (a 2px box at the nav's centre) does this, so nothing runs while scrolling.
  - In dark mode it is off.
- **Phones and tablets:** the brand pill, the toggle, Live and a glass menu button. The menu is a sheet with the same groups and icons, a light/dark row, and the current section's group starts open.

## Structure (from Okapi Sports Network, 29 Nov 2026)

The client asked for this structure.

- **Home** (30 Nov 2026), top to bottom:
  1. Hero.
  2. Live & upcoming.
  3. Events.
  4. Latest games.
  5. Race for the semis.
  6. Highlights.
  7. Footer.

  The company-profile chapters moved off the home page; their components wait in `components/home/` for About and Sport Saves Lives.
- **The match rule** (`lib/spotlight.js`): a game only takes the stage when there is one.

  | When | What the page shows |
  |---|---|
  | A game is live | That game |
  | The next game is within 7 days | That game |
  | Otherwise (an off week) | The next date (or the semi-finals) and the reigning champions |

  - The sample season is frozen, so "now" is the date of the latest game played.
  - The "Match" design option previews each case.
- **Season page** (`/rcl?season=YYYY`), the equivalent of the "Road to BAL" page:
  - A season switch where Road to BAL has West/East.
  - A banner with a result card.
  - Sticky section tabs with scroll spy.
  - Games grouped by date.
  - A FIBA standings table (P W L +/- Pts; 2 points for a win, 1 for a loss) with an ochre stripe on qualifying rows.
  - The road to the final, leaders, and teams.

## Design options (alternative designs)

Five home sections have two designs. Yves compares them on the real site and keeps one of each.

| Section | A | B |
|---|---|---|
| Hero | **League Centre:** serif headline, cards float around it and assemble into the "RCL League Centre" window on scroll (desktop) | **Editorial:** big serif headline beside the halftone poster with the turning emblem, and four counted-up numbers |
| Live & upcoming | Game cards | Scoreboard band with the score by quarter |
| Events | Six photo tiles | Season timeline, 2024 to 2027 |
| Race for the semis | Standings plus leaders | Steep's sticky tabs (Standings · Leaders · Form · Schedule) |
| Highlights | Sideways rail | One big story beside a grid of four |

- **Pick them:** with the "Design options" pill (bottom left), shown with `?review=1` and always in dev.
- **In the address:** `?hero=editorial&live=scoreboard&events=timeline&hub=tabs&highlights=feature`. The pill's "Copy link" builds this.
- **The public version** is the `default` of each entry in `data/variants.js`. Visitors never see the pill.

## Signatures

1. **The glass nav.** poulo.site's expanding icon pill with glass dropdowns.
2. **Light and dark.** The warm black ground and the circle reveal from the toggle.
3. **Serif headlines** with one italic phrase, over quiet white space.
4. **Matchup art.** The effect the client asked for (29 Nov 2026, from Okapi):
   - Two crests face off across "VS" on a split glow (away side ink-grey, home side ochre), over centre-court rings.
   - Built live in `components/league/Matchup.jsx`. It is always dark art (`data-ink`).
   - The glow stays ochre and ink for every game (Yves, 30 Nov 2026).
   - It shows **only when there is a game** (the match rule).
5. **Ochre halftone.** Photos turned black-and-white and screened with ochre dots, like match-day posters.
6. **Steep pieces:**
   - The assembling League Centre hero.
   - The sticky-tab league hub.
   - Pillar cards with moving line drawings (for Sport Saves Lives, later).
7. **Live 3D** (Three.js, each switchable):
   - The 3D basketball in the League Centre hero (desktop only), which drops into the match tile as the cards land.
   - A halftone dot court and a turning trophy wait for the About page.

## Motion

- **Lenis smooth scrolling:** for mouse and trackpad only. Phones and tablets keep native scrolling, which is smoothest there.
- **Reveals:** staggered, a 16px rise plus a fade, 0.08s apart.
  - Motion animates `transform` as one string, so it runs off the main thread (Motion accelerates `transform`, not `x`/`y`).
  - Headlines may blur in from `blur(10px)` (switch: `blurReveal`).
- **Counters:** count up once when they come into view.
- **Cursor light:** cards with `.spot` get a soft ochre light that follows the pointer (`lib/spot.js`). One listener for the page, mouse only.
- `prefers-reduced-motion` turns all motion off; content shows immediately.
- `?fx=off` in the address switches every effect off for that tab (for comparing); `?fx=on` switches them back.

## Performance: no lag on any device

Measured on 30 Nov 2026 by scrolling the home page with puppeteer on the production build:

| Device | Before | After |
|---|---|---|
| Desktop | 60fps, no long tasks | 60fps, no long tasks |
| Phone (4× slower CPU, standing still) | 22% of frames late | 0% of frames late |
| Phone (layout shift) | n/a | 0 |

The rules that got it there:

1. **Lite mode:** set before the first paint by the `index.html` script as `html[data-perf="lite"]`.
   - **When:** touch devices with ≤4 cores or ≤4GB of memory, Save-Data, reduced motion, or reduced transparency.
   - **What:** lighter glass (12px blur, no saturate, a more solid fill). No edge blur, grain, blur-in, hero assemble, 3D, ripples or pulses.
2. **Touch devices** (`html[data-touch]`):
   - No edge blur, and no blur on the sliding menu sheet.
   - No endless pulses (the live dot stays still, the ripple is off).
   - No Lenis.
   - The desktop nav pill is not rendered.
3. **Nothing reads layout on scroll.**
   - Use IntersectionObservers, not scroll listeners. Reading `scrollY` or `getBoundingClientRect` in a scroll handler makes the browser redo layout on every event.
   - Scroll-linked scenes (the hero assemble, the sticky tabs) only mount where they run.
4. **What may animate:** only `transform` and `opacity`. A big panel that moves never has a backdrop blur (`.glass-faux`).
5. **Off-screen sections:** below-the-fold home sections use `.cv-auto` (`content-visibility: auto`). Phones skip rendering them until they come near.
6. **Code splitting:**
   - `three` is its own chunk, fetched only by capable desktops showing the 3D ball.
   - The season and events pages load when visited.
7. **Images:** the poster in the editorial hero has 480/760/1000px versions (`public/img/halftone/hero-*.webp`). Everything else goes through `media.js` with a 720/1600 srcset.

## Imagery

- Basketball stock photos from Unsplash stand in until real RCL photos arrive. Credits are in `web/public/img/stock/CREDITS.md`.
- Every image path goes through `web/src/data/media.js`, so swapping in real photos only touches that file.
