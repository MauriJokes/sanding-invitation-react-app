# Design System Brief

**Status:** Direction A ("Navy Gate") **approved by the owner at the end of M1.** Rationale and evidence: `docs/DESIGN_PROPOSAL.md`. Approved Malay/English UI strings: `docs/UI_COPY.md`. Botanical textures: `src/assets/textures/`. Fonts: `design-assets/fonts/`. The throwaway M1 prototype is archived at `design-assets/archive/m1-prototype/` (reference for porting the motion, not shipped).

## 1. Creative direction

Create a premium, elegant, cinematic wedding invitation experience. The design should feel personal and editorial, not like a generic SaaS template.

The owner has previously explored:

- Decorative tile-pattern (azulejo-style) details.
- Gold accents.
- Rich, restrained wedding colours.
- Typography-led layouts.
- Floral and draped/pelamin visual references.
- A refined balance between decorative motifs and whitespace.

Treat these as contextual inspiration, not permission to invent final colour values or artwork. Use the actual moodboard and approved assets when supplied.

## 1a. Reference roles

Owner references live in `design-assets/moodboard/` (see `design-assets/moodboard/NOTES.md`):

- `design-assets/moodboard/theme/` is the source for **theme and decoration**: palette, typography feel, motifs, florals, textures, imagery treatment and mood.
- `design-assets/moodboard/uiux-sample/` is used **only to infer the user journey and overall flow** (screen order, section content, component behaviour). Do not take colours, fonts, imagery or decoration from it.

Apply the `theme/` look to the `uiux-sample/` flow. On appearance `theme/` wins; on flow `uiux-sample/` wins unless `docs/` (for example Sanding-only scope or RSVP rules) requires otherwise.

## 1b. Elements to avoid (owner-approved)

1. Generic template looks: rounded card grids, heavy drop shadows, pill buttons, dashboard-style layout.
2. Tile pattern as a heavy full-bleed background behind text or forms. It must still be clearly present, in the theme palette, as borders, dividers, cover panels and corner ornaments.
3. Metallic or glittery gold gradients, and gold text on busy backgrounds. Use flat antique gold in small amounts.
4. Pure black and pure white. Use deep navy and ivory.
5. Decorative fonts for body text, long script passages, or more than two type families.
6. Clip-art florals, emoji, stock couple photos, and cultural or religious symbols not present in the references.
7. Autoplay audio, scroll hijacking, dizzying parallax and long blocking intros.
8. A cluttered RSVP form: pop-ups, multi-step wizards, or fields beyond name, count and attending/declined.
9. Low-contrast small text (for example gold or burgundy on navy).
10. Lettering from the AI-generated reference photo (palette and mood only).

Exceptions the owner explicitly wants (see §5a): a cover gate/door reveal, subtle ambient motion in corner ornaments, and slow falling particles.

## 1c. Pattern naming

The motif is a **tile pattern** (azulejo-style, blue/gold/ivory), not songket. "Songket Ballroom" is only the venue room name.

## 2. Design process

1. Inspect `design-assets/moodboard/theme/` for theme and decoration, `design-assets/moodboard/uiux-sample/` for journey and flow, plus any logo, typography and colour references.
2. Extract a small set of design principles.
3. Propose two or three coherent visual directions only if materially different options are useful.
4. Recommend one direction and explain the trade-offs briefly.
5. Obtain owner approval before building all pages.
6. Record approved design tokens and component patterns here.

## 3. Approved design tokens

Sampled = measured from `design-assets/moodboard/theme/`; derived = computed from a sampled colour. Do not add colours outside this table without owner approval.

| Token         | Hex       | Origin                     | Use                                          |
| ------------- | --------- | -------------------------- | -------------------------------------------- |
| `navy`        | `#283368` | sampled                    | Primary field (hero, countdown, guestbook)   |
| `navy-deep`   | `#1b2352` | derived (navy ~30% darker) | Nav, gate panels, footer                     |
| `periwinkle`  | `#7e8fb8` | sampled                    | Tile detail                                  |
| `slate`       | `#4b5378` | sampled                    | Input borders                                |
| `ivory`       | `#e9e1d6` | sampled                    | Reading surfaces; text on navy               |
| `tile-ivory`  | `#e7ddd7` | sampled                    | Tile background (inside the tile asset only) |
| `gold`        | `#b8a472` | sampled                    | Hairlines, tile detail                       |
| `gold-bright` | `#cfac69` | sampled                    | Gold text and tassel on navy                 |
| `gold-ink`    | `#645020` | derived (gold darkened)    | Gold-toned text on ivory                     |
| `burgundy`    | `#52222a` | sampled                    | Sparing accent (dress-code swatch, notices)  |
| `sage`        | `#798776` | sampled                    | Decoration only, never text                  |

Verified contrast ratios: ivory on navy 9.19; ivory on navy-deep 11.5; gold-bright on navy 5.53; gold-bright on navy-deep 6.93; navy on ivory 9.19; gold-ink on ivory 5.98; burgundy on ivory 10.0; slate input border on field 6.53. `gold` (#b8a472) on navy is 4.87: use `gold-bright` for text. Sage on ivory is 2.93: decoration only. Never use pure black or white.

**Typography.** Fonts are self-hosted (no third-party font requests, to avoid leaking the invitation URL via referrer). Allura and Cormorant Garamond are SIL OFL; Aston is supplied locally:

- **Allura** (400): hero couple names and footer sign-off.
- **Aston**: couple names in the Details section.
- **Cormorant Garamond** (400/500/600, italic 400/500): everything else. Body 500 at 1.25 rem / line-height 1.5; labels and headings 600, uppercase, letter-spacing .1 to .34 em; helper text italic; lining, tabular numerals for the countdown and count.
- Hero names: `clamp(4.6rem, 22vw, 8.5rem)` on mobile; from 768 px a single line at `clamp(4.5rem, min(10vw, 17vh), 9rem)`.
- The cover and hero ampersands are smaller than the couple's names. In Details, each name is grouped around a smaller italic bin/binti, with the localized connector between the two groups. On phones, names use a wider, softly backed area, and Izyan's family name is sized to encourage a single line while allowing natural wrapping on narrow screens or enlarged text.

**Layout.** 4 px spacing base; content column max-width 42 rem; section padding 4.5 rem vertical, 1.5 rem horizontal; breakpoints 360 / 640 / 768 (nav switch) / 1024; touch targets at least 44 px (inputs and buttons 48 px).

**Shape and elevation.** Square corners (2 px radius), 1 px gold hairlines and double-line frames; no drop shadows, no pill buttons, no card grids. Buttons are outlined (gold on navy) or solid navy (on ivory), uppercase, letter-spaced.

**States.** Focus: 2 px outline, `gold-bright` on navy and `navy` on ivory, 3 px offset. Selected controls show a check mark as well as a fill (never colour alone). Notices use a 3 px burgundy left rule. Disabled stepper buttons at 35% opacity.

**Motion tokens.** Gate: 0.9 s, `cubic-bezier(.65,.05,.25,1)`, 0.25 s delay. Entrance: 0.9 s ease-out rise (16 px), 0.16 s stagger, starting 1.05 s after Buka. Tassel swing: ±14° over 5.2 s; medallions remain still. Rosettes: 36 to 84 s per turn, mixed directions. Particles: 14 to 28 s fall, 3 to 6 s drift.

## 3a. Reusable assets

| Asset                                       | File                                 | Notes                                                                                                                             |
| ------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Tile (120 x 120 viewBox, tiled at 84 px)    | `design-assets/textures/tile.svg`    | Recreated by the agent from the moodboard palette; owner approved the feel                                                        |
| Rosette (animated overlay, 72 x 72 viewBox) | `design-assets/textures/rosette.svg` | Same circle as the tile corner; rendered at 50.4 px centred on the 84 px grid points                                              |
| Tassel                                      | `src/assets/textures/tassel.svg`  | Uses `currentColor`; gold on navy                                                                                                 |
| Medallion                                   | `src/assets/motif/sanding-medallion.png` | Owner-supplied corner artwork, mirrored for the left corner |
| Monogram                                    | `src/assets/monogram/monogram.png`   | Owner-supplied transparent gold artwork; decorative on the cover and a compact home link in navigation                            |

## 4. Layout principles

- Mobile-first.
- Strong editorial hierarchy.
- Generous but purposeful whitespace.
- Avoid repetitive card grids.
- Use full-bleed or layered imagery only when supplied assets support it.
- Keep RSVP controls clear and easy to operate.
- Make event information scannable.
- Keep decorative elements from obscuring content.

## 5. Motion principles

- Motion should communicate state changes or add atmosphere.
- Respect reduced-motion preferences.
- Keep transitions short and purposeful.
- Avoid scroll hijacking.
- Do not make essential content depend on animation completion.
- Do not autoplay audio.

## 5a. Signature motion (approved)

- **Cover and gate:** a slate plaque (monogram, "Walimatul Urus", names, date, **Buka**) surrounded by the supplied botanical artwork, over tiled door panels and a navy geometric field. Leaves and flowers sway gently at staggered speeds, and tile rosettes rotate slowly; all pause in a hidden tab and remain still with reduced motion. On wider screens the navy field forms a centered diamond, with tiles visible at both sides. Pressing Buka fades the arrangement, then slides the panels apart onto the live page. The cover is then removed from rendering. The cover never gates essential information.
- **Details:** the supplied fern artwork forms a full, varied border emerging from the sides, with a few rounded branches and blue flowers. A clear central reading area keeps foliage away from the copy and controls. The foliage and flowers sway at staggered speeds, pause in hidden tabs and remain still with reduced motion. The Doa section remains undecorated.
- **Hero:** a full-width tile band (168 px) at the bottom whose rosettes rotate slowly in mixed directions and speeds; after the gate opens, heading, names, date and the scroll cue rise in sequence and the band rises with them. No pattern sits behind text.
- **Corners:** the supplied decorative medallion artwork sits still in each top corner, with a tassel attached to its lower edge swinging like a pendulum (gold thread on navy). Medallions are slightly larger on mobile; tassels are hidden below 360 px wide.
- **Particles:** gold specks and small tile-derived rosettes drifting down behind content (14 on mobile, 24 on desktop).
- **Still static by design:** the section dividers display all four square tile designs, in varied sequences between sections, framed by navy bands and fine gold edges. Their complete artwork fits in one responsive row, with extra repetitions on wide screens to keep the tiles in proportion. The artwork inside the medallions also remains static.
- **Constraints:** animate `transform` and `opacity` only; pause when the tab is hidden; decoration is `aria-hidden` with `pointer-events: none`; with `prefers-reduced-motion` the gate becomes a short crossfade and the rosettes, tassels and particles stop or switch off; no animation dependency unless CSS cannot do it. Measure on a mid-range phone in M6 and trim rosettes if needed.
- **Accessibility:** Buka is a real button; page content is `inert` until opened; focus moves to the main heading; the site works with animation disabled.
- **Audio:** the music starts when the guest presses **Buka** (their own gesture, per the owner on 2026-11-15) and never otherwise: no autoplay on load, and the browser may still refuse. The play/pause control in the navigation bar always stops it; its icon shows the state, and a failure shows "Muzik tidak tersedia" without affecting the page.

## 5b. Navigation (approved)

Below 768 px: fixed bottom bar with the compact monogram home link at left, four icon-and-label anchors (Butiran, RSVP, Doa, Ucapan), a divider, then icon-only BM/EN and music controls. Safe-area padding, current section marked by a gold line as well as colour, hidden while a text field has focus. From 768 px: sticky top bar with the monogram home link left, anchors centred and controls right. The current section is also underlined on the top bar. A link appears only once its section exists on the page. The music control shows its state by a slash through the note (off) as well as colour.

## 5c. Forms (built in M4)

- The RSVP sits on an ivory reading surface with navy text; the focus outline is navy there (`gold-bright` stays for navy surfaces).
- Inputs have a 1 px `slate` border and a transparent fill (the prototype's lighter field tint was not an approved token, so it was not carried over). An invalid field gets a 2 px `burgundy` border **and** a text message linked with `aria-describedby`; colour is never the only signal.
- Choice buttons (attending / declined) are real radio inputs with a check mark on the selected one. The count is a stepper whose number is shown in lining, tabular numerals: Cormorant's default figures are old-style and make "1" look like a Roman "I".
- Notices and errors use the 3 px `burgundy` left rule; one `role="alert"` region announces submit errors.
- The guestbook uses the same fields on the ivory surface, plus a 24 px checkbox with a 48 px tap row and a text-only character counter (lining numerals), inside a pop-up (see §5e). The telephone field in the RSVP is a country dropdown (Brunei +673 by default, Malaysia +60) beside a `tel` input (numeric keypad) that accepts digits only, with the same styling; the placeholder shows an example national number for the chosen country. The dropdown is a custom listbox, because a native select cannot show images, and it uses vendored SVG flags from `country-flag-icons` (MIT; `src/assets/flags/`) since Windows browsers do not draw flag emoji. Hidden spam-trap field: positioned off-screen, `aria-hidden`, `tabindex=-1`.
- All controls are at least 48 px tall. The submit button shows "Menghantar…" and is disabled while a request is pending.

## 5e. Guestbook slider and pop-up (M6)

- The section sits on `navy` (the RSVP above it is ivory). The heading and a solid `gold-bright` button with `navy-deep` text open the pop-up; there is no intro line.
- A wish is an ivory postcard with a 1 px `gold-bright` border and a second inner `gold` hairline (square 2 px corners like the buttons). A small stamp sits at the top right; the message occupies the left side, with a vertical rule separating the recipient and sender on the right. The card expands for long wishes or names. The card on screen is full strength; its neighbours are faded to half opacity and slightly smaller. Cards are 86% of the width on phones and 34 rem on desktop, running to the screen edges. The track is as tall as the wish on screen so a long wish does not leave a gap under short ones.
- Controls under the slider: square 48 px gold-outlined arrows (disabled at the ends), a one-pixel progress line and a lining-numeral counter such as `01 / 20+` (the plus means older wishes are still to load). There is no Pause/Play button.
- Motion: Embla's slide duration setting is 20; the fade, scale and progress changes respect `prefers-reduced-motion` (no sliding or transitions). Auto-play continues with reduced motion. Auto-play timing is in `src/features/guestbook/slideDelay.ts`.
- The pop-up is an ivory `<dialog>` with a 1 px `gold-bright` border, a `navy-deep` backdrop at 80%, a 48 px close button, and scrolls on small screens. The page behind does not scroll while it is open.

## 5d. Cover plaque

The cover follows §5a and the owner's botanical references. The plaque is slate, with ivory text for readability and gold hairlines. The supplied flower, fern and foliage images frame it, with their bases behind the plaque and the fullest clusters at the top left and bottom right. The other edges remain lighter and more open.

## 5f. Prayer section (owner-approved reference, 2026-11-17)

The former standalone location section is now `#prayer`, between RSVP and the guestbook. Venue actions remain in Details. The prayer uses an ivory reading surface, a restrained double gold hairline frame and diamond divider, gold-ink heading and navy Cormorant body text. Centred, sentence-case paragraphs replace the reference's dense uppercase block for easier reading. There are no flowers or added animations.

The prayer paragraphs use `clamp(1rem,3.4vw,1.1rem)` on mobile and `clamp(1.1rem,3.7vw,1.3rem)` from the `sm` breakpoint.

The opening Bismillah and closing Aamiin are the owner's supplied calligraphy, trimmed to the artwork and imported from `src/assets/words/bismillah-trimmed.png` and `amin-trimmed.png` (the untrimmed originals stay alongside). On mobile the Bismillah is `w-[clamp(6rem,27vw,8.5rem)]` and the Aamiin `w-[clamp(7.5rem,36vw,11.5rem)]`; from the `sm` breakpoint they retain their original sizes of `clamp(8rem,38vw,12rem)` and `clamp(11rem,52vw,16rem)`. Both have `h-auto` and explicit `width`/`height`, so they scale with the viewport and cannot shift layout. The alt text is the `prayerOpening` / `prayerClosing` string. The Details greeting uses `salam-trimmed.png` the same way (`w-[clamp(15rem,70vw,24rem)]`).

## 6. Accessibility

- Semantic HTML.
- Keyboard-operable controls.
- Visible focus indicators.
- Sufficient contrast.
- Form labels and actionable validation messages.
- Accessible names for icon-only controls.
- Reduced-motion support.
- Do not communicate state using colour alone.

## 7. Component consistency

Create shared components only where repeated patterns justify them. Avoid building a large design-system abstraction layer for a small website.

## 8. Approval gate

Met for the M1 direction (see `DESIGN_PROPOSAL.md`). New sections, new colours or new motion beyond this document need owner approval before they are built.
