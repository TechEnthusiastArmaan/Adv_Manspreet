## Advocate Portfolio – Manspreet Singh

A modern, single-page portfolio for an advocate, inspired by the aesthetic of khaitanco.com, with a mandatory Bar Council of India disclaimer shown on entry.

### Features
- Creative hero section with subtle gradients and typography system
- BCI-compliant entry disclaimer modal (stored acknowledgement for 30 days)
- Sections: About, Practice Areas, Experience, Education, Contact
- Responsive and accessible navigation with reduced-motion friendly animations
- Netlify-ready contact form (no backend required)
- SEO meta tags and JSON-LD `LegalService` schema

### Tech
- Pure HTML/CSS/JS (no framework)
- Works on any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, Apache/Nginx

### Local preview
1. Download the folder.
2. Open `index.html` in a browser, or run a local server:
   - Python: `python -m http.server 8080`
   - Node: `npx serve -l 8080`

### Deployment

#### Option 1: Netlify (recommended)
- Drag & drop the entire folder on Netlify Drop (`https://app.netlify.com/drop`).
- The form works automatically because of `data-netlify="true"`.

#### Option 2: GitHub Pages
1. Create a new repo and push files.
2. In GitHub → Settings → Pages → Deploy from branch → `main` → `/root`.
3. Your site will be live at `https://<user>.github.io/<repo>/`.

#### Option 3: Vercel
- `npm i -g vercel`
- `vercel` and accept defaults. It will detect a static site.

#### Option 4: Any static hosting (Apache/Nginx)
- Upload all files as-is to the web root.

### Customization
- Text: Edit copy inside `index.html`.
- Colors/spacing/typography: `styles.css` variables at the top.
- Icons/imagery: SVGs under `assets/`. Replace `profile.svg` with your client’s photo/illustration.
- Contact destinations: Phone/email and form are in `#contact`. The form submits to Netlify if hosted there; otherwise replace with a service like Formspree or a custom backend.

### Compliance
- On first visit, the disclaimer modal prevents interaction until accepted. If declined, visitors are redirected to Google. Acceptance is stored for 30 days in `localStorage`.

### File structure
```
index.html
styles.css
script.js
assets/
  logo.svg
  scales.svg
  icon-*.svg
  profile.svg
  og-image.png (optional)
README.md
```

### Lighthouse tips
- Use compressed SVG/PNG assets.
- Serve via HTTPS and enable caching (static hosts do this automatically).

### License
This template is provided “as is” for legal-services informational websites. Ensure content remains compliant with the Bar Council of India rules.


