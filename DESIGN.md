---
name: addmagic
description: Less manual. More magic. AI-powered marketing automations, built inside the client's tools.
colors:
  midnight: "#07070D"
  deep-ink: "#0D0E19"
  raised: "#171827"
  raised-2: "#1D1E31"
  moonlight: "#F8F9FF"
  muted: "#A7A9C2"
  muted-2: "#7E81A0"
  stroke: "rgba(255,255,255,.09)"
  stroke-2: "rgba(255,255,255,.16)"
  electric-blue: "#307BFF"
  arc-cyan: "#32B7FF"
  ultraviolet: "#934BFF"
  violet-text: "#B38BFF"
  magic-pink: "#EC4CFF"
  signal-green: "#7CFF9B"
  light-ground: "#F5F5FD"
  light-raised-2: "#EEEEFA"
  light-muted: "#565977"
  light-muted-2: "#6F7290"
  light-violet-text: "#6A2ED8"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 6.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
  timestamp:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "6px"
  md: "14px"
  lg: "22px"
  xl: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "18px"
  lg: "28px"
  xl: "48px"
  section: "96px"
  gutter: "24px"
  nav-height: "76px"
  rail: "88px"
  container: "1240px"
components:
  button-primary:
    backgroundColor: "linear-gradient(100deg, color-mix(in srgb, #32B7FF 30%, #0D0E19) 0%, color-mix(in srgb, #575CFF 36%, #0D0E19) 48%, color-mix(in srgb, #E84DFF 30%, #0D0E19) 100%)"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-primary-hover:
    backgroundColor: "linear-gradient(100deg, color-mix(in srgb, #32B7FF 44%, #0D0E19) 0%, color-mix(in srgb, #575CFF 50%, #0D0E19) 48%, color-mix(in srgb, #E84DFF 44%, #0D0E19) 100%)"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-primary-lg:
    backgroundColor: "linear-gradient(100deg, color-mix(in srgb, #32B7FF 30%, #0D0E19) 0%, color-mix(in srgb, #575CFF 36%, #0D0E19) 48%, color-mix(in srgb, #E84DFF 30%, #0D0E19) 100%)"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "19px 30px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-nav:
    backgroundColor: "linear-gradient(100deg, color-mix(in srgb, #32B7FF 30%, #0D0E19) 0%, color-mix(in srgb, #575CFF 36%, #0D0E19) 48%, color-mix(in srgb, #E84DFF 30%, #0D0E19) 100%)"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "11px 18px"
  chip:
    backgroundColor: "color-mix(in srgb, #0D0E19 70%, transparent)"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.pill}"
    padding: "7px 13px"
  tool-chip:
    backgroundColor: "color-mix(in srgb, #0D0E19 60%, transparent)"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  panel:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.lg}"
    padding: "14px 18px"
  close-card:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.xl}"
    padding: "64px 56px"
  note-box:
    backgroundColor: "color-mix(in srgb, #0D0E19 60%, transparent)"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
  copy-button:
    backgroundColor: "transparent"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.pill}"
    padding: "15px 18px"
  lang-toggle-active:
    backgroundColor: "{colors.moonlight}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
---

# Design System: addmagic

## Overview

**Creative North Star: "The Night Shift"**

A dark field that slowly turns to morning. The page ground starts at Midnight and, as the visitor scrolls, mixes toward Raised while a low cyan-to-rose horizon band rises from the bottom edge: the one piece of material that belongs to this site alone. Everything else is the brand kit as pinned: Deep Ink and Raised surfaces separated by hairline strokes, Outfit set tight at 600 for every heading, DM Sans for every readable line, pills for every action, and the neon rabbit as the single lit object. Nothing is centred for effect; copy, ledger lines and panels hang from a left edge and read top to bottom like a log.

The system is quiet and technical. Time is the organising device: monospaced hh:mm stamps open each entry, a vertical rail keeps the clock, and panels carry an "Illustration" tag so no example reads as client data. Colour is rationed by the brand's 80 / 15 / 5 rule, and the energy accent arrives as the signature gradient in exactly four places (the wordmark, at most one clipped headline fragment per composition, the primary pill's ring and the 2px nav underline) and as solid Cyan, Violet and Pink dots and keys everywhere else. Light theme is the same night at daybreak: lavender-white ground, white surfaces, ink text, identical gradient and glows.

Confirmed rejections: no eyebrows or kickers above headlines, no ambient animation (the rabbit does not float, nothing breathes), no three-card feature rows, no fully saturated gradient fills behind text, no system display face.

**Key Characteristics:**
- 80% dark neutrals, 15% white and muted text, 5% gradient and accent; the gradient is a ring, a wordmark and a fragment, never a surface.
- Tonal layering and 1px hairlines (9% at rest, 16% on controls); panels add one soft cast shadow, coloured glow belongs to the rabbit and the primary pill only.
- Outfit 600 at -0.04em for headings; DM Sans 17px / 1.65 for body; monospace reserved for hh:mm timestamps.
- Pills (999px) for actions, chips and tags; 22px panels; 28px for the closing contact card; circles for icon controls and dots.
- One easing, `cubic-bezier(.16,1,.3,1)`, from 0.25s colour shifts to 0.9s settles; the only ambient change is the scroll-driven dawn.
- Two themes, two languages (DE / EN), one token set on `:root` and `:root[data-theme="light"]`.

## Colors

A midnight palette with one three-stop energy gradient, two solid accents for inputs and outputs, a violet text tint and a single green for "ran".

### Primary
- **Signature Gradient** (`linear-gradient(100deg, #32B7FF 0%, #575CFF 48%, #E84DFF 100%)`): the "magic" half of the wordmark (clipped text), the gradient-clipped headline fragment, the 1px ring around the primary and nav pills (padding-box / border-box trick), and the 2px underline under the hovered or current nav link. Never a fill behind a paragraph or a panel.
- **Tint** and **Tint Hover** (the same three stops mixed into Deep Ink at 30 / 36 / 30 %, hover 44 / 50 / 44 %): the only permitted gradient fill, and only inside the primary and nav pills under white text. It reads as a dark, gradient-lit surface, not a saturated bar.
- **Arc Cyan** (#32B7FF): the input side. Dot on `in` chips, the "What moved" key, routing destinations, ask-list icons, the global focus ring and the text caret.
- **Magic Pink** (#EC4CFF): the human side. Dot on `out` chips, "held" status, the "needs you" row (7% pink wash), the numbered-step marker where a person decides, the "Why" key.
- **Ultraviolet** (#934BFF): selection background, the "wait" status dot, the note dot before the Illustration disclaimer, and the hue of every rabbit drop-shadow (rgba(147,75,255,.35 to .55)).
- **Violet Text** (#B38BFF dark, #6A2ED8 light): the readable violet for text on Raised, used for "nurturing" destinations and the "Look at today" key. Ultraviolet itself is never set as running text.
- **Electric Blue** (#307BFF): declared in the brand kit and on `:root`; not used by any rule in the shipped CSS. Reserve it for link or informational states rather than inventing a new blue.

### Secondary
- **Signal Green** (#7CFF9B): status only. The dot on "Ran by addmagic", the check marks in the formats list, the done timestamps in the morning page, and the border of the first decision option.

### Neutral (dark theme)
- **Midnight** (#07070D): page ground at 22:00; the dawn mixes it toward Raised by 07:30.
- **Deep Ink** (#0D0E19): nav glass at 72%, chip fill at 70%, tool chips and note boxes at 60%.
- **Raised** (#171827): every panel, card and the closing contact card; also the end state of the dawn.
- **Raised 2** (#1D1E31): scrollbar thumb; reserved for hover surfaces.
- **Moonlight** (#F8F9FF): primary text, the "add" of the wordmark, active language toggle fill, rail clock, active rail tick.
- **Muted** (#A7A9C2): leads, panel copy, nav links at rest, panel-head labels, principle and prose paragraphs.
- **Muted 2** (#7E81A0): timestamps in panels, phase durations, fact labels, footer note, rail foot, inactive rail ticks.
- **Stroke** (`rgba(255,255,255,.09)`) and **Stroke 2** (`rgba(255,255,255,.16)`): hairlines. Stroke divides entries, rows and panels at rest; Stroke 2 outlines controls, chips, the rail track and the ghost button.

### Neutral (light theme)
- **Light Ground** (#F5F5FD) page, **White** for Deep Ink, Raised and nav glass (76%), **Light Raised 2** (#EEEEFA) for the scrollbar and the dawn band, **Deep Ink** text, **Light Muted** (#565977) and **Light Muted 2** (#6F7290) secondary text, strokes at 9% and 18% ink, panel shadow `0 18px 50px -12px rgba(40,30,120,.18)`.

### Named Rules
**The Four Places Rule.** The signature gradient appears as the wordmark's "magic", as at most one clipped headline fragment per composition, as the ring of the primary and nav pills, and as the 2px nav underline. Any other gradient use is a violation; supporting accents are solid Cyan, Pink, Ultraviolet or Violet Text.

**The Tinted Pill Rule.** A primary action is a dark, gradient-tinted fill with a 1px gradient ring and a white label. It is never a fully saturated gradient fill.

**The In / Out Rule.** Cyan marks what enters a flow and what the system did; Pink marks what leaves it toward a person and every point where a human decides. Green means "ran, done". Do not swap these.

**The No Recolour Rule.** The rabbit is a raster asset with its own baked glow. It is never tinted, cropped, stretched or outlined; it gets a violet drop-shadow and, in the hero only, a blurred radial behind it.

## Typography

**Display Font:** Outfit (with system-ui, sans-serif), self-hosted variable 400 to 700, used at 500 and 600
**Body Font:** DM Sans (with system-ui, sans-serif), self-hosted variable 400 to 700
**Label/Mono Font:** ui-monospace, SFMono-Regular, Menlo, monospace (hh:mm timestamps only)

**Character:** Engineered at the top, plain below. Outfit 600 with tracking pulled to -0.04em sets headlines like a nameplate; DM Sans at 17px with 1.65 leading keeps German copy, which runs a fifth longer, comfortable. Monospace appears only where a clock would.

### Hierarchy
- **Display** (600, `clamp(2.9rem, 6.4vw, 6rem)`, 0.98, -0.04em): the home h1, two stacked lines, the second gradient-clipped. Inner page heads use `clamp(2.6rem, 5.4vw, 4.6rem)` capped at 16ch; phones `clamp(2.6rem, 12.5vw, 3.6rem)`.
- **Headline** (600, `clamp(1.9rem, 3.6vw, 3rem)`, 1.04, -0.04em): section h2. Entry h2 steps down to `clamp(1.6rem, 2.6vw, 2.3rem)`, flow sheets `clamp(1.8rem, 3vw, 2.6rem)`, process steps `clamp(1.7rem, 2.8vw, 2.4rem)`; the closing entry returns to full headline size.
- **Title** (600, 1.4rem, 1.04, -0.025em): phase names; wordmark 1.45rem at -0.03em; principle terms 1.25rem; process phase names and the contact email 1.2rem to `clamp(1.4rem, 2.4vw, 1.9rem)`.
- **Lead** (400, 1.2rem, 1.55, Muted, max 58ch): the paragraph under every h1 and h2. Entry leads 1.06rem at 52ch; hero lead 1.22rem.
- **Body** (400, 1.0625rem, 1.65): default. Prose 1.08rem at 62ch; panel rows and lists 0.94 to 0.98rem; meta lines 0.84 to 0.86rem in Muted or Muted 2.
- **Label** (600, 0.74 to 0.84rem, 0.04 to 0.06em, uppercase): panel heads, the Illustration tag, status lines, fact terms, the "Output" key, the copy hint. Always attached to a panel, row or value; never placed above a headline.
- **Timestamp** (mono 400, 0.86rem, 0.04em, tabular numerals): hh:mm in the ledger; 1.02rem in Moonlight when it opens an entry.

### Named Rules
**The Clock Only Rule.** Monospace is for hh:mm timestamps and nothing else. Labels, keys and codes stay in DM Sans.

**The No Kicker Rule.** No eyebrow, kicker or small-caps line sits above a headline. A section opens with its h2 and a lead; context lives in the rail, the timestamp or the panel head.

**The Uppercase Is Small Rule.** Uppercase appears only between 0.74rem and 0.84rem with 0.04em to 0.06em tracking, at weight 600. Nothing larger is set in caps.

## Layout

One 1240px container with 24px gutters (`min(1240px, 100% - 48px)`, 16px gutters under 600px) under a sticky 76px glass nav (68px under 600px). The home page splits into a sticky 88px time rail on the left (clock, hairline track, hour ticks, rabbit cursor, rotated foot note) and a field padded `clamp(28px, 4.5vw, 72px)` on the left; each ledger entry is a 112px timestamp column plus a main grid of copy (0.95fr) and panel (1.05fr), separated from the next by a Stroke hairline and 48 / 52px of padding. The hero fills the viewport below the nav and ends with the first ledger line so the timeline begins on the first screen.

Inner pages use the same container with a page head (`clamp(56px, 8vw, 110px)` top), then one two-column pattern each: solutions 260px sticky index plus sheets; process 200px phase column plus 720px copy; about and contact 1.1fr / 0.9fr with a sticky card on the right. Sections breathe at 96px (72px on phones); phases run four-up with 48px gaps and a hairline between.

Internal rhythm runs on 8 / 14 / 18 / 28 / 48px. Breakpoints: 1180px (entry copy and panel stack, phases two-up, flow index narrows), 1080px (rail becomes a horizontal sticky strip under the nav, hero stacks with the rabbit first, every two-column pattern goes single, flow index becomes pill links), 860px (nav collapses to a burger drawer, nav pill hides, principles and footer stack), 600px (gutters 16px, buttons full width in the hero, phases one-up, close card 22px radius), 340px (wordmark hides, mark stays).

## Elevation & Depth

Depth is tonal first: Midnight to Deep Ink to Raised, divided by hairlines. Panels and cards sit on one soft, long cast shadow that reads as distance rather than lift; hover never adds a harder shadow, it moves the element 1px to 2px. Coloured light belongs to two things only: the rabbit, which always carries a violet drop-shadow, and the primary pill, which carries a blue-violet shadow. The two contact cards (close card, mail card) add a faint blue radial wash at one corner under their content. The nav and the mobile rail are frosted glass (blur 18px and 14px, saturate 140%).

### Shadow Vocabulary
- **Panel shadow** (`0 18px 50px -12px rgba(0,0,0,.55)`; light `0 18px 50px -12px rgba(40,30,120,.18)`): every panel, the facts card, the mail card, the close card.
- **Primary pill glow** (`0 10px 26px -10px rgba(87,92,255,.5)`, hover `0 16px 32px -10px rgba(87,92,255,.6)`): primary buttons only; the nav pill carries none.
- **Rabbit glow** (`drop-shadow(0 4px 12px rgba(147,75,255,.35))` at nav size, `0 4px 14px .55` on the rail cursor, `0 6px 18px .4` in the facts card, `0 10px 30px .45` in the close card): every rabbit instance except the hero.
- **Hero radial** (`radial-gradient(circle, rgba(87,92,255,.42), rgba(232,77,255,.16) 48%, transparent 72%)`, blur 34px, inset 16%): behind the hero rabbit only; light theme swaps the inner stop to Arc Cyan.
- **Card wash** (`radial-gradient(ellipse at 85% 50%, rgba(87,92,255,.2), transparent 55%)`; mail card at 100% 0% with .22): the two contact cards.
- **Dawn band** (`linear-gradient(180deg, transparent, rgba(50,183,255,.18) 55%, rgba(232,77,255,.24) 100%)`, 52vh, fixed to the bottom): its opacity and rise follow the scroll variable; light theme runs lavender to white.

### Named Rules
**The Two Lights Rule.** Only the rabbit and the primary pill emit coloured light. Neutral surfaces get a hairline and the panel shadow; chips, dots and tags never glow.

**The Dawn Is Not Animation Rule.** The ground and the horizon band change only with scroll position (`--dawn`, 0 to 1). No timer, keyframe or hover drives them; reduced motion sets `--dawn` to 1 and removes every transition.

## Shapes

Four radius families, used by role. Pills (999px) for every action, chip, tag, language toggle, flow-index link on mobile and decision option. 22px for panels, the facts card and the mail card. 28px for the closing contact card on desktop (22px on phones). 14px for inset note boxes (the held notice, the process output line). Circles for the theme toggle, burger, step numbers, rail cursor glow, status dots and the timeline marker. 6px only on the focus ring, 8px on the skip link. Borders are 1px hairlines everywhere; the one dashed border is the "held" notice. The gradient ring is produced by `background: tint padding-box, gradient border-box` on a transparent 1px border. Corners never go sharp.

## Components

### Buttons
Pills with an inline line icon (arrow, down, copy) that nudges 2px up-right on hover.
- **Shape:** full pill, 1px transparent border, 15px 24px padding, DM Sans 600 at 0.98rem, line-height 1; large 19px 30px at 1.06rem (16px 24px at 1rem under 600px, full width in the hero).
- **Primary:** Tint fill, gradient ring, white label, primary pill glow; hover switches to Tint Hover, lifts 2px and widens the glow.
- **Ghost:** transparent, Stroke 2 border, Moonlight (ink in light) label; hover border goes to the text colour and lifts 2px.
- **Nav:** the primary treatment at 11px 18px, 0.9rem, no glow, 1px lift; hidden under 860px.
- **Text link ("more"):** DM Sans 600 in the text colour with a Stroke 2 underline border and an arrow; hover darkens the underline.
- **Focus:** 2px Arc Cyan outline, 3px offset, 6px radius (global).
- **Motion:** transform and shadow 0.45s on the house ease, colours 0.25s.

### Chips
- **Flow chip:** pill, 7px 13px, 0.86rem 500, Moonlight text, Stroke 2 border, Deep Ink at 70%. Variants `in` (Cyan dot) and `out` (Pink dot); chips are laid in a "run" with a Muted 2 arrow icon between inputs and outputs.
- **Tool chip:** pill, 10px 16px, Outfit 500 at 0.98rem in Muted, Stroke border, Deep Ink at 60%; wrapping row, no marquee.
- **Tag:** tiny pill (3px 9px, 0.74rem, 0.05em, uppercase) with a Stroke 2 border; labels every panel "Illustration".
- **Decision option:** pill, 9px 14px, 0.86rem 600 in Muted; the first option takes a Signal Green border and text colour.

### Status line
Inline uppercase label (0.8rem, 600, 0.06em, Muted) led by an 8px dot: Green "Ran by addmagic", Pink `hold` "Held for your review", Ultraviolet `wait`.

### Cards / Containers
- **Panel:** 22px, Raised, 1px Stroke, panel shadow, overflow hidden. Opens with a panel head (14px 18px, uppercase label, Illustration tag pushed right, hairline below) and holds one of the ledger bodies: routing rows, formats list, variant list, summary, handover rows plus decision options. Rows are 14px 18px with hairlines between.
- **Note box:** 14px radius, Stroke border, Deep Ink at 60%, 14px 18px; dashed Stroke 2 with a Pink dot when something is held.
- **Facts card:** 22px, Raised, panel shadow, 8px 24px, sticky at nav plus 24px, 84px rabbit at the top, 120px / 1fr definition rows.
- **Mail card:** 22px, Raised, panel shadow, 30px 28px, blue card wash at the top-right corner, uppercase "Email" label, Outfit 600 address, primary pill plus copy button, fine print below a hairline.
- **Close card:** 28px, Raised, 1px Stroke, panel shadow, 64px 56px, card wash on the right, 150px rabbit with glow; 1fr / auto on desktop, single column from 1080px.

### Inputs / Fields
No form fields exist. The one input-like control is the copy-email button: a pill with Stroke 2 border, 15px 18px, address in 600 and an uppercase "Copy" hint at 0.74rem that reads "Copied" for 1.8s; hover border goes to the text colour and lifts 2px; full width with space-between under 600px.

### Navigation
Sticky glass bar (Deep Ink at 72%, blur 18px, saturate 140%, hairline bottom), 76px tall. Left: 38 x 41 rabbit mark with violet glow and the wordmark in Outfit 600 at 1.45rem ("add" in text colour, "magic" gradient-clipped). Centre: links in Muted at 0.95rem / 500 with a 2px gradient underline that scales in from the left on hover and stays on the current page. Right: a pill language group (DE / EN, 0.76rem 700, pressed state inverted), a 40px circular theme toggle whose sun and moon cross-fade and rotate on the house ease and whose button rotates 25 degrees on hover, the nav pill, and a 42px circular burger under 860px that opens a drawer of 1.15rem links under the bar. Footer repeats the wordmark, a Muted company line, a link row and a Muted 2 note.

### Time rail (signature)
An 88px sticky column the height of the viewport under the nav: a vertical Outfit 600 clock (tabular numerals) at the top, a 1px Stroke 2 track with 9px hour ticks in Muted 2 (13px and Moonlight when passed), a 34 x 37 rabbit cursor with violet glow whose position slides 0.9s on the house ease to the entry in view, and a rotated 0.76rem foot note. Under 1080px it turns into a horizontal glass strip under the nav; the rail is `aria-hidden` and purely a reading aid.

### Ledger entry (signature)
Each home section after the hero: a hairline on top, a 112px column with the timestamp (mono 1.02rem Moonlight) and the service line (0.8rem Muted 2), then copy (h2, lead, chip run, status line) beside a panel. Entries render at 72% opacity and 10px down and settle to full over 0.9s when 20% visible; inner pages use the same settle on `.reveal` blocks. No staggered or repeated entrance beyond that.

### Rabbit (signature asset)
Raster PNG with baked glow, 895 x 967. Appears at 38 x 41 in the nav (32 x 35 on phones), 34 x 37 as the rail cursor, up to 520px in the hero inside its radial (70% / 380px under 1080px, 62% / 230px under 600px), 84px in the facts card and 150px in the close card (110px under 1080px). Alt text is given once (hero); every other instance is decorative with empty alt. It never floats, breathes or follows the pointer.

## Do's and Don'ts

### Do:
- **Do** keep the 80 / 15 / 5 balance: dark neutrals, then text, then the gradient and accents.
- **Do** build a primary action as a dark gradient-tinted pill with a 1px gradient ring and a white label, 15px 24px, with the primary pill glow.
- **Do** limit the gradient to the wordmark, at most one clipped headline fragment per composition, the primary and nav pill ring and the 2px nav underline; use solid Cyan, Pink, Ultraviolet or Violet Text for everything else.
- **Do** set every heading in Outfit 600 at -0.04em (titles -0.025em) and every readable line in DM Sans; use monospace for hh:mm timestamps only.
- **Do** separate surfaces with 1px hairlines (Stroke at rest, Stroke 2 on controls) and give panels the single panel shadow.
- **Do** mark inputs and system steps Cyan, human decisions and outputs toward a person Pink, completed runs Green.
- **Do** label every example panel "Illustration" with the tag and keep the disclaimer note next to the first timestamp.
- **Do** use one easing, `cubic-bezier(.16,1,.3,1)`: 0.25s for colour, 0.45s for lifts, 0.9s for settles and the rail cursor; honour `prefers-reduced-motion` by removing every transition and finishing the dawn.
- **Do** verify every change in both themes and both languages; German runs longer and must still fit the 112px and 260px columns.

### Don't:
- **Don't** fill a button, surface or paragraph background with the saturated gradient, and don't clip more than one headline fragment per composition.
- **Don't** add an eyebrow, kicker or small-caps line above any headline.
- **Don't** add ambient motion: no floating or breathing rabbit, no pulsing dots, no marquee, no pointer parallax. The scroll-driven dawn, the rail cursor slide, the one-time settle and state transitions are the complete motion vocabulary.
- **Don't** give chips, dots, tags or neutral panels a coloured glow; only the rabbit and the primary pill emit light.
- **Don't** introduce a new hue, a new font, a system display face or a glyph icon; icons are inline 24-unit SVG strokes at 1.9 width.
- **Don't** set uppercase above 0.84rem or below 0.04em tracking, or set Ultraviolet as running text (use Violet Text).
- **Don't** recolour, crop, stretch or outline the rabbit; keep its clear space and its single alt text.
- **Don't** use sharp corners or radii between 8px and 14px on anything other than the focus ring and the skip link.
- **Don't** remove the "Illustration" tag from any panel or present an example as real client data.
