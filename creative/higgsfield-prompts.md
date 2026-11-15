# addmagic: Higgsfield prompt library

Prompts for cinematic assets around the official rabbit and orbital ring. Nothing here is on the site yet: the site runs on the real logo file with real-time effects. Add a generated clip only where it clearly beats what the browser already renders.

## Rules

1. **The logo is the reference, never the output.** Attach `assets/rabbit.png` as the image reference (start frame for video). Do not generate a new rabbit and call it the logo. If a result changes the silhouette, the ear shape, the eye or the ring, discard it.
2. **Stills first, then video.** Approve a still, then animate exactly that still.
3. **Palette only:** Midnight #07070D background, Electric Blue #307BFF, Arc Cyan #32B7FF, Ultraviolet #934BFF, Magic Pink #EC4CFF. No other hues, no white backgrounds.
4. **Generated video is not 3D.** It cannot be rotated or relit on the page. Use it as a background or an intro, not as an interactive object.

**Negative block (append to every prompt):** no text, no letters, no logos other than the reference, no extra animals, no faces, no people, no lens flare streaks, no smoke, no particles explosion, no sci-fi HUD, no stock-footage look, no colour outside blue, cyan, violet and pink, no change to the rabbit's shape.

**Delivery:** WebM (VP9) plus MP4 (H.264), muted, `playsinline`, under 2.5 MB per clip, poster frame as WebP. Never autoplay when `prefers-reduced-motion` is set. Never play a clip while a WebGL section is on screen.

---

## 1. Official rabbit reveal

Video, 5 s, 16:9 and 9:16. Start frame: black. End frame: `assets/rabbit.png` centred on Midnight. Placement: optional first-visit intro before the hero (the page then cross-fades to the live rabbit in the same position).

> A dark midnight studio, almost black (#07070D). A thin line of cyan light draws an ellipse in the lower third of the frame, like a ring of neon being switched on. From inside the ring, soft blue and violet light rises and resolves into exactly the rabbit from the reference image: same silhouette, same two ears, same eye, same ring around its base. The glow settles to a calm, steady neon. Locked-off camera, no camera shake, shallow haze only at the edges. The final frame matches the reference image exactly.

## 2. Orbital ring close-up

Video, 6 s loop, 16:9. Reference: crop of the ring from `assets/rabbit.png`. Placement: background of the contact call to action, or section divider.

> Extreme macro of the glowing ring from the reference image: a smooth band of light, magenta on the outer edge blending through violet to cyan on the inner edge. A brighter point of light travels slowly once around the band and returns to where it started. Deep midnight background, very soft bloom, slow continuous motion, seamless loop: the last frame is identical to the first.

## 3. AI workflow transformation

Video, 8 s, 16:9. Placement: service page for AI Integration & Automation, above the four flows. Start and end stills generated first.

> Start: six small frosted glass tiles float scattered and tilted in dark space, each lit from within in dim blue, joined by a few loose, tangled threads of light. Over the shot the tiles drift into two neat columns, three on the left and three on the right, and the threads straighten into clean curved lines that meet at one glowing node in the centre. Pulses of cyan light travel from the left tiles through the centre to the right tiles. Calm, precise motion, like a diagram assembling itself. Midnight background, blue to pink gradient light only.

## 4. Liquid transitions

Video, 3 s each, 1:1, alpha not required (screen blend on Midnight). Five clips, one per discipline. Placement: service page headers.

> A single drop of luminous liquid, cyan to violet to pink, floats in the centre of a midnight frame. It stretches and reforms smoothly into **[SHAPE]**, holds for one second with a slow shimmer across its surface, like liquid glass lit from inside. No splashes, no droplets flying off.

Shapes: `three spheres joined by thin bridges` (automation) · `a rounded window pane` (web) · `a ring with a short handle` (SEO) · `three rising rounded bars` (marketing) · `a four-pointed spark` (branding). These match the shapes in the live constellation.

## 5. Background motion loops

Video, 10 s loop, 16:9, very low contrast. Placement: behind large headlines on inner pages, at 30 to 40 percent opacity.

> Slow, wide ribbons of soft light drift across a midnight background, deep blue fading to violet and a little pink, like light seen through dark water. Extremely slow movement, no sharp edges, no bright centre, nothing that draws the eye. Seamless loop.

## 6. Portfolio visual concepts

Still, 16:10. One per case study, used as an alternative cover. Reference: the project's real screenshot in `assets/work/`.

> A laptop-less, device-less presentation: the screenshot from the reference image floats as a thin glass panel in dark midnight space, tilted about 12 degrees, lit by a soft cyan edge light on the left and a pink edge light on the right. A faint elliptical ring of light sits on the floor beneath it. The screenshot content is unchanged and fully legible.

Check that no text inside the screenshot was altered before use.

## 7. Service page cinematography

Video, 6 s, 21:9. One per discipline, slow camera move only. Placement: wide band at the top of each service page.

> A slow dolly across **[SCENE]** in a dark studio, lit only by blue, violet and pink practical light. Macro lens, shallow depth of field, calm and precise. No people, no screens with readable text.

Scenes: `a row of small glass nodes linked by fine light fibres` (automation) · `layers of translucent glass sheets stacked like a page layout` (web) · `a field of faint points with one path of brighter points leading through it` (SEO) · `a sequence of identical glass cards, each lit a moment after the last` (marketing) · `a single sculpted glass form on a dark plinth, slowly turning` (branding).
