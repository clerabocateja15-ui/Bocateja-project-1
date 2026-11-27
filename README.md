# Clera Julianne Bocateja — Personal Portfolio

A modern, responsive personal portfolio website for **Clera Julianne Bocateja**,
a 2nd Year Bachelor of Science in Information Technology (BSIT) student at
**Kabankalan Catholic College Inc.**

## Live Preview

This site is built for **GitHub Pages** — once pushed to a repository named
`bocateja-project-1`, enable Pages in the repo settings (Settings → Pages →
Deploy from branch → `main` / root) and it will be served at:

```
https://<your-username>.github.io/bocateja-project-1/
```

## Features

- Hero section with name, tagline, intro, and call-to-action buttons
- About Me with full personal introduction
- Skills grid (8 student-level skills, no fake percentages)
- Projects showcase (portfolio site, student info system, calculator)
- Education section with school details and address
- Goals list (5 academic/professional goals)
- Contact section with a demonstration form (front-end only)
- Fully responsive: desktop, tablet, and mobile layouts
- Mobile navigation (hamburger menu), smooth scrolling, scroll-reveal animations
- Back-to-top button and footer with dynamic year
- No frameworks — pure **HTML5, CSS3, and vanilla JavaScript**

## Design

- **Colors:** Cobalt blue, lime green, off-white, graphite black
- **Style:** Modern grid layout, oversized typography, geometric shapes,
  asymmetric arrangements, bold project cards, subtle animations
- Honors `prefers-reduced-motion` for accessibility

## Folder Structure

```
bocateja-project-1/
├── index.html          # Main page — all sections & content
├── README.md           # This file
├── assets/
│   ├── favicon.svg     # Browser tab icon
│   └── profile-placeholder.svg  # Profile image placeholder
├── css/
│   └── style.css       # Design system, layout, responsive styles
└── js/
    └── script.js       # Mobile nav, scroll animations, form demo
```

## Running Locally

No build step or server required — it's static HTML/CSS/JS.

**Option 1 — open directly:**
Double-click `index.html`.

**Option 2 — local server** (recommended, avoids some browser file restrictions):

```bash
# with Python
python -m http.server 8000

# or with PHP (XAMPP)
php -S localhost:8000
```

Then visit `http://localhost:8000`.

## Notes

- The profile image is a **placeholder SVG** — replace
  `assets/profile-placeholder.svg` with a real photo (or point the `<img>` in
  `index.html` at a new file).
- The contact form is a **demonstration only**; it validates input and shows a
  confirmation message without sending anything. To make it functional, connect
  it to a form service (e.g., Formspree) or a backend endpoint.
- No real email, phone, or social links are published — per project requirements.

## Author

**Clera Julianne Bocateja** — BSIT, 2nd Year College
Kabankalan Catholic College Inc., Guanzon St., Brgy. 1, Kabankalan City,
Negros Occidental
