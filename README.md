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
| `home.css`, `home.js` | Home page: rabbit and scroll story, service constellation, four-systems demo, work rail. |
| `creative/higgsfield-prompts.md` | Prompts for optional cinematic assets. None are used on the site yet. |

## Things to know

- **Portfolio:** entries are the `WORK` list in `tools/build.py`. Remove one and rerun the script to take it off the site. Screenshots are in `assets/work/`.
- **Rabbit:** the logo exists only as `assets/rabbit.png`. The home page lights and moves that picture in a shader; it is not 3D geometry, and the ring cannot be rotated separately from the rabbit.
- **Contact form:** composes an email in the visitor's mail app (`mailto:`). Nothing is sent from the page, so no form backend is needed on static hosting.
- **Dark only:** the light theme of the earlier version is switched off in this version.
- **Fallbacks:** without WebGL or with reduced motion, the home story becomes a normal page with the logo as a picture; page transitions, cursor and loader are skipped.
- **Earlier versions:** `main` is the live v1; branch `v2-night-shift` holds the unpublished "Night Shift" version.
