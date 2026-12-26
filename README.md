# Skylar Kapital: website

Static single-page site for [skylarkapital.com](https://www.skylarkapital.com). No build step: `index.html`, `styles.css`, `script.js`.

## Sections

Opening · About · Figures · Family Office · Families and partners · Strategies & Funds (Public Equity, Private Equity, Real Assets, Advisory, Impact) · Global Network · Contacts · Footer

## Good to know

- **Opening.** Scrolling moves the camera into the crest panel above the door until the panel becomes the page. The photo carries the crest at rest, and `assets/img/crest.svg` takes over on the same spot as the camera moves in, so it stays sharp; `--cx`, `--cy` and `--cw` in `.hero` say where the panel sits in the photo, so change them if the photo changes.
- **Motion** uses CSS scroll-driven animations. Browsers without them get the opening from a few lines in `script.js`, and `prefers-reduced-motion` turns movement off.
- **City times** come from the visitor's browser (`data-tz` on each city).
- **Logo.** `crest.svg` and `logo.svg` are traced from the supplied logo files.
- **Photographs** are in `assets/img/` as WebP in several widths. Files ending in `-m-` are portrait crops for phones.
- **Fonts** (self-hosted, SIL Open Font License): Libre Caslon Display, Hanken Grotesk, and a small subset of Noto Serif SC holding only the characters used in the Chinese headings.
- `assets/city-*.jpg`, `assets/contact-*.jpg`, `assets/ocean.jpg` and `assets/skylarlogo.png` belong to the previous design and are no longer used.

## Running

```bash
python3 -m http.server 8000
```

then open http://localhost:8000
