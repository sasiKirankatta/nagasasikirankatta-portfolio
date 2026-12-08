# Naga Sasi Kiran — Developer Portfolio

A responsive, dynamic single-page portfolio built with plain HTML, CSS, and JavaScript. No build tools or framework required.

## Run locally

Open `index.html` in a browser, or serve the folder with a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize before publishing

1. Open `script.js` and replace the `CONFIG` values:
   - `email`
   - `github`
   - `linkedin`
   - `resume` (optional; add your PDF at `assets/resume.pdf` and link it from the page if desired)
2. Review the experience dates and wording in `index.html`.
3. Confirm all project descriptions and technologies are accurate and approved for public sharing.
4. Add your resume PDF as `assets/resume.pdf`.
5. Add links to public repositories / demos only where available.

## Included interactions

- Responsive mobile navigation
- Dark / light theme toggle (saved in local browser storage)
- Rotating role text
- Scroll reveal animations
- Project category filters
- Project detail modal
- Copy-email interaction
- Reduced-motion accessibility support

## Deploy

The folder can be deployed as a static site to GitHub Pages, Vercel, or Netlify. No server-side code is required.
