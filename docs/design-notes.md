# Ustaad Ji Non-Veg Tiffin — Design Notes & Poster Analysis

**Reference Poster:** `assets/reference/ustaad-ji-poster.jpg` (778 × 1024 px)

---

## 1. Color Sampling & Design Tokens

Exact pixel sampling from the reference poster compared against the starting tokens:

| Role | Starting Token | Sampled Poster Value | Final Website Token | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Background (Deep Emerald)** | `#063D2E` | `#04382B` (top center) / `#084736` (mid glow) | `#04382B` / `#084736` | Poster is slightly deeper emerald with a subtle radial emerald glow (`#084736`) behind the hero emblem. |
| **Secondary Dark (Dark Forest)** | `#032C22` | `#02261D` / `#2C4937` (corner mandala) | `#02261D` | Used for sticky header, deep footer, and subtle vignette depth. |
| **Primary Accent (Royal Gold)** | `#D6A84B` | `#D4A449` / `#B58348` | `#D4A449` | Warm antique gold used for borders, icons, day titles, and secondary accents. |
| **Highlight Accent (Metallic Gold)** | `#F0CE83` | `#EFCF78` | `#EFCF78` | Bright metallic gold highlight for 3D-style heading gradients, focus rings, and prices. |
| **Light Surface (Warm Cream)** | `#FFF1D4` | `#EDDFC2` (menu card) | `#F4E9D2` / `#EDDFC2` | Menu and subscription cards use warm parchment cream with subtle gold borders. `#FFF1D4` is retained for high-contrast cream text on emerald. |
| **Dark Surface / Text (Dark Brown)** | `#392218` | `#412112` (bottom plan cards) | `#3A1E11` / `#2B150C` | Rich roasted espresso-brown for text on cream cards and dark accent surfaces. |

---

## 2. Typography & Google Fonts Selection

- **Display / Brand Wordmark (`USTAAD JI`)**: The poster uses a bold, sculpted, high-contrast serif/slab-serif with beveled metallic gold treatment.
  - **Chosen Google Font**: `Cinzel` (weights 600, 700, 800) — captures the regal, engraved, monumental proportions of `USTAAD JI` and `WEEK 1 / WEEK 2` headers.
- **Editorial / Section Headings**: Classic serif with warm curves for `Bringing Authentic Homemade Punjabi Flavours...` and day names.
  - **Chosen Google Font**: `Playfair Display` (weights 600, 700, italic) — pairs naturally with `Cinzel` for editorial warmth without feeling generic.
- **Body & UI Copy**: Clean, highly legible humanist sans-serif for menu items, quantities, and plan details.
  - **Chosen Google Font**: `Plus Jakarta Sans` (weights 400, 500, 600, 700) — crisp at `16px+` on mobile and desktop, matching the clean condensed-sans feel of the poster's dish descriptions.

---

## 3. Ornament Language (Inline SVG & CSS)

No poster image is embedded as a background. Instead, the poster's ornamental motifs are recreated as lightweight, reusable inline SVG and CSS components (`src/components/ui/Ornament.jsx`):
1. **Top Flourish / Crown Scroll**: Symmetrical gold paisley-scrollwork crest above `USTAAD JI` (zero stars or sparkles).
2. **Corner Mandala / Paisley Filigree**: Subtle low-opacity (`8–12%`) radial paisley-and-arch corner patterns in metallic gold over deep emerald.
3. **Mughal / Punjabi Arch Frame**: Pointed-arch gold frame (`border` + inner hairline) for the Hero photography showcase.
4. **Menu Header Banner**: Gold-trimmed pill/ribbon header for `WEEK 1` and `WEEK 2` with flanking diamond-paisley endcaps (no star/sparkle shapes).
5. **Section Dividers**: Hairline gold rule with a central paisley/diamond medallion.

---

## 4. Pricing, Currency & Delivery Presentation

- **Currency**: `$` (Canadian Dollar symbol, prefix, bold metallic gold numerals: `$350`, `$370`, `$400`, `$20`, `$1`).
- **Plan Card Anatomy**: Plan title (`5-DAY MENU`), day range in parentheses (`Monday to Friday`), large gold price (`$350`), `/ Month` (poster uses `PER MONTH`), and a clear WhatsApp CTA (`Enquire Now`).
- **Additional Charges**: Presented cleanly below the plans: `Delivery Charge: $20 Extra` and `Extra Roti: $1 Each`.
- **Delivery Time**: `Delivery Time: 6:00 PM – 8:00 PM` with a clock icon.

---

## 5. Poster vs. Brief Discrepancies

1. **Tagline Duplication**: The poster prints `100% HOMEMADE NON-VEG TIFFIN` twice on consecutive lines; the website renders it once cleanly as a badge/eyebrow.
2. **Sunday Quantity Label**: The poster reads `Aloo Pranthe [4 Pcs]` (with slight print artifacting `4 Pes` / `4 Pos`), while the brief specifies `Aloo Pranthe (4 Pieces)`. Both represent 4 pieces of Aloo Paratha with Pickle & Yogurt (no roti/rice line).
3. **Quantity Brackets**: The poster wraps quantities in square brackets (`[6 Roti + Rice]`, `[4 Roti + Rice]`), while the brief omits brackets (`6 Roti + Rice`, `4 Roti + Rice`). The website displays `6 Roti + Rice` / `4 Roti + Rice` cleanly with a utensil icon.
4. **Monthly Label**: The poster reads `PER MONTH` under each price; the brief specifies `/ Month`.
5. **Masked Delivery Time**: The poster has a blue-masked/overwritten line above `6:00 PM – 8:00 PM`; only the confirmed `6:00 PM – 8:00 PM` window is used.
6. **Menu & Pricing Match**: All 14 days (Week 1 Monday–Sunday, Week 2 Monday–Sunday), all vegetarian sides/meals, Week 2 Saturday's `4 Roti + Rice`, and all prices (`$350`, `$370`, `$400`, `$20 Extra`, `$1 Each`) match between the poster and the brief.
