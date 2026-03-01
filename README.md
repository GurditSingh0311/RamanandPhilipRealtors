# Raman & Philip Static Website

Production-ready modular static website for the Halifax real estate team "Raman & Philip".

## Structure

- `index.html`
- `buyers.html`
- `sellers.html`
- `search.html`
- `about.html`
- `contact.html`
- `privacy.html`
- `script.js`
- `assets/img/`
- `partials/`
- `components/`
- `styles/`

## Run locally (VS Code Live Server)

1. Open this folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) if needed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Live Server opens a local URL (usually `http://127.0.0.1:5500`).

Use Live Server (not `file://`) so the client-side include system can fetch partials correctly.

## Modular Includes

`script.js` injects shared partials with `fetch`:

- `#site-header` -> `/partials/header.html`
- `#site-footer` -> `/partials/footer.html`
- `#site-cta-band` -> `/partials/cta-band.html` (only on pages that include this placeholder)

## Notes

- Tailwind is loaded via CDN on each page.
- Contact form is front-end only and shows an inline success message.
- Image files in `assets/img/` are placeholders and can be replaced anytime.
