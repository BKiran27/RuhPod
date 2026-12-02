# RUH POD & Lush at Jenny’s — Self-Contained Corporate Website

A mobile-first, responsive, single-page corporate website built as a self-contained `index.html` (inline critical CSS + inline deferred JavaScript) and hosted on GitHub Pages at **https://bkiran27.github.io/RuhPod/**.

## Contact & Credentials
- **Founder:** D. Jenifer Grace
- **RUH POD Email:** `Ruhpodgifts@gmail.com`
- **Lush at Jenny’s Bulk Email:** `lushatjennybulk@gmail.com`
- **Phone & WhatsApp:** `+91 94812 41290`
- **FSSAI Lic. No.:** `21226187003910`

## Repository Contents
- `index.html` — Complete self-contained 12-section website with WCAG 2.1 AA contrast, semantic HTML5, JSON-LD (`Organization` + 4 `Product` schemas), responsive `<picture>` WebP/JPEG `srcset` images, keyboard-accessible 7-day audio timeline, and validated corporate enquiry form.
- `assets/images/` — Responsive `800w` and `1600w` WebP + JPEG photography sets for every edition and section, plus `ruh-pod-logo.svg`.
- `assets/ruh-pod-corporate-catalogue.pdf` — RUH POD Corporate Brochure PDF.
- `assets/lush-at-jennys-brochure.pdf` — Lush at Jenny’s 2-Page Corporate Brochure PDF.

## Configuration Notes (Inside `index.html`)
- **Daily Audio Files:** Update `audioUrl` inside `DAYS_DATA` (search `REPLACE WITH REAL AUDIO FILE URLs`) when MP3 recordings are ready.
- **Form Endpoint:** Set `FORM_SUBMISSION_ENDPOINT` (search `SET FORM SUBMISSION ENDPOINT HERE`) to connect a backend/Formspree webhook alongside direct Email & WhatsApp dispatch.
