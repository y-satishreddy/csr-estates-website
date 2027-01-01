# CSR Estates Website

Corporate website for **CSR Estates** showcasing sustainable residential and commercial real estate developments, company vision and mission, core values, and an interactive property enquiry contact experience.

**Live Demo:** https://y-satishreddy.github.io/csr-estates-website/

## Screenshots

### Desktop Hero
![Desktop Hero](screenshots/desktop-hero.png)

### Desktop Overview
![Desktop Overview](screenshots/desktop-overview.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)

## Pages & Key Features

- **`index.html` (Home Page):**
  - Fixed responsive navigation bar with animated mobile hamburger drawer (`assets/index.js`)
  - Full-width hero image carousel built with Swiper 10 and custom SVG pagination indicators (`carouselActiveImage.svg`, `carouselIndicator.svg`)
  - Sustainability commitment overview banner
  - **Vision & Mission** section paired with interior workspace imagery (`Vission_mission.png`)
  - **Core Values** showcase highlighting *Sustainability*, *Relationship*, *Inclusive & Ethical*, and *Innovation* with custom SVG icons
  - **Projects** overview section and corporate footer (CIN: `U70102TG1996PLC022903`)
- **`contact.html` (Contact & Property Enquiry):**
  - Direct contact details (`+91 40 2311 8484`) and interactive enquiry form
  - Real-time client-side JavaScript validation for full name, email address, 10-digit Indian phone number (`6–9` prefix), apartment configuration checkboxes, and URL-blocked message field
- **`privacy.html` (Privacy Policy):**
  - Company privacy policy and data usage disclosures
- **`animation.html` (Scroll-Zoom Prototype):**
  - Standalone scroll-driven background zoom experiment powered by Skrollr

## Tech Stack & Libraries

- **HTML5 & CSS3** (`assets/style.css`)
- **Tailwind CSS** (Play CDN)
- **Swiper v10** (CDN for hero slider)
- **Adobe Typekit** (`azd0btf.css`)
- **Skrollr v0.6.30** (CDN on `animation.html`)
- **Vanilla JavaScript** (`assets/index.js`)

## Project Structure

```text
csr-estates-website/
├── index.html
├── contact.html
├── privacy.html
├── animation.html
├── assets/
│   ├── index.js
│   ├── style.css
│   └── Home/
│       ├── Main_logo.svg
│       ├── Vission_mission.png
│       ├── accessibility.svg
│       ├── carouselActiveImage.svg
│       ├── carouselIndicator.svg
│       ├── Cover/
│       ├── Projects/
│       └── Values/
├── screenshots/
│   ├── desktop-hero.png
│   ├── desktop-overview.png
│   └── mobile-view.png
├── versions/
│   └── github-csr-dev/
└── README.md
```

### Version History (`versions/`)

- `versions/github-csr-dev/`: Earlier GitHub development snapshot of `index.html`, `contact.html`, `privacy.html`, and `assets/` prior to fixing local path references (`./contact.html`, `./privacy.html`), encoding polish, and adding `animation.html`.

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/y-satishreddy/csr-estates-website.git
   cd csr-estates-website
   ```
2. Serve the root directory with any static HTTP server (e.g., Python):
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.
