---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["solutions.html","process.html","about.html","contact.html","legal.html"]
---

# Surface: addmagic home (index.html) and the site pages it anchors

Mode: Persuade. Scope: multi-page site rebuilt inside the brand kit v3 world (home, solutions, process, about, contact, legal). Brand kit only is kept from v1; copy, sections and diagrams are rebuilt.

Audience: the person who "does the marketing" at a 10 to 200 person company in Germany or Europe. Job: hand repetitive campaign, lead, creative and reporting work to systems inside the tools they already pay for. Action: write to addmagic with their tools and their most repetitive task (mailto, no form backend). Proof on hand: the real tool list, the four-phase process, the founder's agency-side background, the UG registration. No customers, testimonials, metrics or logos exist; every scenario on the site is labelled as an illustration.

Constraints from the user (19.10.2026): must not look like every AI startup site (centred headline, three cards, glowing blobs); must not be loud or gimmicky; calm and credible for German SME marketing leads. Hard rules: no invented numbers or claims outside a labelled illustration; no eyebrows; no em dashes; native-sounding German (Sie).

Undecided: public email (hello@addmagic.de placeholder), domain, LinkedIn URL, VAT ID, booking tool. GO-LIVE GATE (finish review 19.10.2026): every primary action on the site is a mailto to hello@addmagic.de, which does not resolve yet; the site must not be pushed live until Julian confirms a working inbox or supplies the address to use.

## Direction contract

THESIS: The home page is one night's shift: what addmagic runs between 22:00 and 07:30 while the marketing team sleeps, ending in the handover to a human. It refuses the hero-plus-feature-cards arrangement; the page is a timeline you scroll through, not a list of promises.

OWN-WORLD: Brand kit v3 as pinned: Midnight ground stepping to Deep Ink and Raised, hairline strokes, Outfit 600 tight-tracked headlines, DM Sans body, pills for actions, the rabbit as the one lit object. The night-to-dawn progression is the only new material: as the visitor scrolls, the ground lightens one step and a low cyan-to-rose horizon band rises; in light theme the same band runs lavender to white. Gradient appears on the wordmark, the primary button and one headline fragment per page; glow only on the rabbit and the primary button. Monospace only for timestamps.

STORY: The visitor understands within seconds that addmagic builds automations inside their existing tools, believes it because they watch a concrete, labelled example night run entry by entry with a human deciding at the end, and acts by writing about their most repetitive task.

FIRST VIEWPORT: Left, an 88px vertical time rail (built at 88px rather than the 72px first drafted: the 34px rabbit cursor plus its glow needs clearance inside the rail) that runs the whole page: a sticky clock reading 22:00 at the top, hour ticks below, the rabbit cursor at the current entry. Main field: the headline "Less manual. More magic." at display size (More magic. gradient-clipped) top-left of the field, one-line hook under it, then the primary pill "Start with your most repetitive task" with a ghost "Watch one night run" beside it. Right third: the rabbit rising at up to 520px with its radial glow. Bottom of the viewport: the first ledger line, "22:00 Your team goes home. Illustration: an example night." so the timeline visibly begins inside the first screen.

FORM: The Night Shift, position 5 on the ordered list of seven grounded structures (second hand, re-roll 1). seed:daaa1b44368a6c5f

SIGNATURE INTERACTION AND MOTION: the dawn. Scroll progress drives one CSS variable that lightens the ground and raises the horizon band; the rail clock advances to the hour of the entry in view and the rabbit cursor slides along the rail with an exponential ease-out. Entries are visible by default and settle from 70% opacity; no per-section identical entrance. The rabbit itself does not float or breathe and has no pointer parallax; its only motion is the cursor's slide on the rail. Reduced motion freezes the dawn at its final state and removes the cursor slide.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
