# RUH POD — Single-Page Corporate Website

A minimalist, responsive, one-page scrolling corporate website built for **RUH POD** using pure semantic HTML, CSS, and vanilla JavaScript.

## Configured Corporate Contact Details

- **Business Email:** `Ruhpodgifts@gmail.com`
- **Phone / WhatsApp:** `+91 94812 41290` (`919481241290` for WhatsApp links)

## Project Structure

- `index.html` — Single continuous scrolling page with SEO metadata, sticky navigation (persistent mobile Corporate Enquiry CTA), all 8 brief sections, corporate procurement workflow, procurement FAQ, and the 10-field Corporate Enquiry form.
- `styles.css` — Deep green, sage green, warm gold, and warm neutral editorial styling with responsive tablet/mobile layouts.
- `script.js` — Smooth scrolling, active section tracking, automatic asset swap/fallback, pod & corporate solution enquiry pre-fill, interactive 7-day audio preview, catalogue download check, and enquiry form validation/dispatch (`Ruhpodgifts@gmail.com` & WhatsApp `919481241290`).
- `assets/` — Place your supplied brand assets here:
  - `assets/images/ruh-pod-logo.svg` (or update extension in `index.html` to `.png`)
  - `assets/images/hero-pod.jpg`
  - `assets/images/pod-1.jpg`
  - `assets/images/pod-2.jpg`
  - `assets/images/pod-3.jpg`
  - `assets/images/customisation-example.jpg`
  - `assets/ruh-pod-corporate-catalogue.pdf`

## Finalising Approved Brand Content

Bracketed `[...]` slots in `index.html` and `script.js` mark where your exact approved copy should be pasted without inventing products or altering brand language:

1. **About Us & Our Philosophy** (`#about`, `#philosophy`): Exact approved introduction, background, and philosophy statement.
2. **The Pods** (`#pods`): Actual product names, short descriptions, itemised contents, intended experience, and supplied photos (`pod-1.jpg`–`pod-3.jpg`; duplicate `<article class="pod-card">` blocks if you have more editions).
3. **Customisation** (`#customisation`): Actual branding/packaging examples and `customisation-example.jpg`.
4. **Seven-Day Guided Audio** (`#experience`): Exact titles in `index.html` and day descriptions in `dayDetails` inside `script.js`.
