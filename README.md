# RUH POD — Wise, the simple.

Luxury corporate gifting and seven-day, five-sensory experiential wellness brand founded by **D. Jenifer Grace**, alongside sister culinary house **Lush at Jenny's**.

Live URL: https://bkiran27.github.io/RuhPod/

## Project Structure

- `index.html` — Semantic 13-section editorial site, structured JSON-LD data, edition detail modal, and 7-step Corporate Proposal Builder.
- `assets/css/styles.css` — Mobile-first luxury design system (`#123D32` Deep Forest Green, `#092A23` Dark Forest, `#C8A96B` Champagne Gold, `#F8F5ED` Warm Ivory, `#EDE5D8` Soft Beige, `#292923` Charcoal; `Cormorant Garamond` + `Inter`).
- `assets/js/main.js` — Interactive 5-Sensory Core Box explorer, keyboard-accessible 7-Day Experience timeline & audio player, customisation quick-selector, edition modal, mobile drawer, and 7-step Corporate Proposal Builder.
- `robots.txt` & `sitemap.xml` — Search indexing configuration for GitHub Pages.
- `assets/images/` — Responsive WebP and JPG (`800w` / `1600w`) product photography plus `ruh-pod-logo.svg`.
- `assets/ruh-pod-corporate-catalogue.pdf` & `assets/lush-at-jennys-brochure.pdf` — Downloadable corporate brochures.

## Configuration Notes for Maintainers

- **7-Day Guided Audio Tracks:** Populate `DAYS_DATA[i].audioUrl` in `assets/js/main.js` with recorded founder audio file URLs (e.g., `assets/audio/day-01.mp3`) to enable direct browser playback alongside the physical box QR cards.
- **Proposal Submission Backend:** By default, the 7-step Corporate Proposal Builder prepares a structured summary for direct WhatsApp (`+91 94812 41290`), Email (`Ruhpodgifts@gmail.com` / `lushatjennybulk@gmail.com`), or Clipboard copy. To also POST enquiries to a backend or Formspree endpoint, set `window.RUH_POD_PROPOSAL_ENDPOINT = "https://..."` before `assets/js/main.js` executes.

## Business & Legal Details

- **RUH POD Corporate Enquiries:** `Ruhpodgifts@gmail.com` | `+91 94812 41290`
- **Lush at Jenny's Bulk Enquiries:** `lushatjennybulk@gmail.com`
- **FSSAI Lic. No.:** `21226187003910`
