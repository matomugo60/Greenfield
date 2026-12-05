# Greenfield International Academy: website

A multi-page, data-driven school website built with plain HTML5, CSS3, vanilla JavaScript and JSON. Fictional school, demonstration content only.

**Highlights:** page-curtain transitions, a 3D Three.js hero (ring of floating campus photos), 3D tilt cards, GSAP scroll animation with a pinned horizontal programme showcase, dark mode, global search (press `/`), news and event filters, testimonials carousel, FAQ accordion, accessible lightbox, form validation, custom 404.

## Run locally
`fetch()` needs a server, so do not open the files with `file://`.
```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```
or use the VS Code Live Server extension.

## Deploy
Push the folder to GitHub, then Settings, Pages, deploy from `main` and `/ (root)`.

## Structure
`*.html` pages · `css/` (style, components, responsive) · `js/` (data-loader, main, navigation, search, admissions, gallery) · `data/*.json` · `assets/`

## Limits
- Forms are frontend demos: nothing is sent or stored, and validation is for usability, not security.
- Three.js and GSAP load from the cdnjs CDN.
- Programme and news images are crops of the six supplied photos; leadership portraits are initials placeholders. Replace them with licensed photos using the same filenames (see the kit's image guide).
- Dates, fees and policies are sample content until verified.
   
   