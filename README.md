# addmagic website

Static site (HTML, CSS, vanilla JS, hand-written WebGL), German and English, hosted on GitHub Pages. No build step is needed to serve it.

```bash
python3 -m http.server 8742      # preview at http://localhost:8742
python3 tools/build.py           # regenerate the experience pages after editing copy or projects
```

## Structure

| File | What it is |
|---|---|
| `tools/build.py` | Copy (EN/DE), services, portfolio entries and page templates. Writes `index.html`, `services.html`, `service-*.html`, `work.html`, `case-*.html`, `insights.html` and `i18n.js`, and keeps header, menu and footer identical on the hand-written pages. |
| `about.html`, `process.html`, `solutions.html`, `contact.html`, `legal.html` | Hand-written pages. Their texts are in `app.js`. |
| `app.js` | Language switch and dictionary for the hand-written pages. Merges `i18n.js`. |
| `fx.css`, `fx.js` | Experience layer on every page: loader, page transitions, menu overlay, cursor, kinetic headlines, accordions, work previews, contact form. |
| `home.css`, `home.js` | Home page: service constellation, four-systems demo, work rail, story fallbacks. |
| `src/rabbit3d.js`, `rabbit3d.min.js` | The 3D rabbit and scroll story on the home stage. |
| `creative/higgsfield-prompts.md` | Prompts for optional cinematic assets. None are used on the site yet. |

## Things to know

- **Portfolio:** entries are the `WORK` list in `tools/build.py`. Remove one and rerun the script to take it off the site. Screenshots are in `assets/work/`.
- **3D rabbit:** `assets/models/rabbit.glb` is a 3D reconstruction of the logo (Higgsfield: logo redrawn as a solid sculpture, then Hunyuan3D), split into `Rabbit` and `Ring` with `tools/split_rabbit.py` in Blender so the ring spins on its own. It is an interpretation, not the logo file. The scene is `src/rabbit3d.js`, bundled with Three.js into `rabbit3d.min.js` (the esbuild command is at the top of the source). `lab/rabbit3d.html` compares the candidate models.
- **Logo picture:** `assets/rabbit.png` stays the official logo, used in the header, menu, loop demo and as the fallback when 3D cannot run (`index.html?flat` shows that fallback).
- **Contact form:** composes an email in the visitor's mail app (`mailto:`). Nothing is sent from the page, so no form backend is needed on static hosting.
- **Light with dark islands:** the page is light; elements with class `dark` (rabbit stage after the first scroll, loop demo, close, footer, menu) re-scope the colour tokens to the dark palette.
- **Fallbacks:** without WebGL or with reduced motion, the home story becomes a normal page with the logo as a picture; page transitions, cursor and loader are skipped.
- **Earlier versions:** `main` is the live v1; branch `v2-night-shift` holds the unpublished "Night Shift" version.
