# Surface & Wall — Laminates & Wallpaper Studio

A responsive, zero-dependency, vanilla HTML/CSS/JavaScript web storefront and interactive specification tool built for **Surface & Wall**, an architectural wallpaper and high-pressure laminate studio based in Mumbai, India.

---

## Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Design System & Visual Identity](#design-system--visual-identity)
4. [Project Structure](#project-structure)
5. [Technical Architecture](#technical-architecture)
6. [Setup & Local Development](#setup--local-development)
7. [Customization Guide](#customization-guide)
8. [Accessibility & Performance](#accessibility--performance)

---

## Overview

**Surface & Wall** bridges the gap between physical showroom browsing and digital interior specification. Homeowners, interior designers, and contractors can browse curated wallpapers and $8 \times 4\text{ ft}$ laminate sheets, preview textures inside simulated architectural rooms, calculate material roll/sheet requirements with wastage buffers, and dispatch itemized quote requests directly via **WhatsApp** or **Email**.

---

## Key Features

### 1. Filterable Material Catalog
* **Primary Category Tabs:** Switch seamlessly between **All Surfaces**, **Wallpapers**, and **Laminations**.
* **Dynamic Finish Sub-Filters:** Automatically updates available finish tags based on the selected category (`Textured`, `3D/Mural`, `Geometric`, `Floral`, `Matte`, `High-Gloss Acrylic`, `Woodgrain`, `Marble`).
* **Real-Time Pill Search:** Instant client-side filtering by product name, SKU code (e.g., `WP-104`, `LM-602`), material category, or style.
* **Quote List Management:** One-click `"Select for Quote"` toggles on every card, synchronized with a live badge counter in both desktop and mobile navigation bars.

### 2. Interactive "View in Room" Visualizer Modal
* Clicking **View in Room** on any catalog card opens a full-screen accessible modal (`role="dialog"`, `aria-modal="true"`).
* **Three Architectural Room Scenes:**
  1. **Living Room Wall:** Tiled wallpaper repeat behind a contemporary sofa, side table, and ambient wall shading.
  2. **Bedroom Headboard:** Full-height accent wall behind an upholstered bed frame and pendant lighting.
  3. **Cabinet / Wardrobe:** Scaled cover-fit preview mapped onto a 4-door wardrobe front elevation with recessed plinths and vertical pulls.
* Automatically selects the most relevant default room scene based on material category (`living` for wallpapers, `cabinet` for laminates).
* Supports `Escape` key dismissal, backdrop click dismissal, and direct quote selection from inside the modal footer.

### 3. Roll & Sheet Coverage Calculator
* **Material Format Presets:**
  * **Wallpaper Roll:** Defaults to standard European roll dimensions ($0.53\text{ m} \times 10.05\text{ m} \approx 57\text{ sq.ft}$) at ₹3,200/roll.
  * **Laminate Sheet:** Defaults to standard full-size $8\text{ ft} \times 4\text{ ft}$ ($32\text{ sq.ft} / 2.97\text{ sq.m}$) sheets at ₹2,400/sheet.
* **Unit Conversion Toggle:** Live conversion between **Feet (`ft` / `sq.ft`)** and **Meters (`m` / `sq.m`)** using exact conversion factors ($1\text{ ft} = 0.3048\text{ m}$ and $1\text{ sq.ft} = 0.092903\text{ sq.m}$).
* **Smart Area Math:**
  $$\text{Net Area} = \max(0, (\text{Width} \times \text{Height}) - \text{Openings Deduction})$$
  $$\text{Buffered Area} = \text{Net Area} \times (1 + \text{Wastage Buffer})$$
  $$\text{Units Needed} = \left\lceil \frac{\text{Buffered Area}}{\text{Coverage per Unit}} \right\rceil$$
* **Wastage Buffers:** Presets for `10%` (Standard Straight Match), `12%` (Offset / Drop Match), and `15%` (Large Mural / Complex Cuts).
* **Smooth Numeric Tweening:** Uses `requestAnimationFrame` with cubic ease-out interpolation when updating estimated total costs.
* **One-Click Quote Attachment:** Attaches the calculated breakdown directly into the Inquiry Builder form below.

### 4. Storefront Trust & Multi-Channel Inquiry Builder
* **Recent Installations Gallery:** Showcases completed residential and modular kitchen projects with a `4.9 ★ (180+ Completed Spaces)` trust badge.
* **Showroom Details & QR Code:** Displays studio address, operating hours, direct contact desk, a Google Maps link, and a crisp vector QR code for showroom directions.
* **Automated Quote Payload Generation:** Compiles customer name, phone number, selected SKU list with unit rates, attached coverage estimates, and custom project notes into a formatted message ready for:
  * **WhatsApp (`wa.me` deep link)**
  * **Email (`mailto:` URI)**

---

## Design System & Visual Identity

The interface uses a warm, tactile **Pantone Swatch Palette** paired with clean editorial card elevations and fluid spring/cubic-bezier motion.

### Color Tokens (`styles.css`)
| Token | Hex Value | Pantone / Role |
| :--- | :--- | :--- |
| `--color-canvas` | `#F5E5D1` | Pantone 12-0815 TCX **Vanilla Custard** (Primary Background) |
| `--color-surface-soft` | `#EFE0CB` | Secondary Canvas / Footer / Segmented Controls |
| `--color-surface-card` | `#FBF3E8` | Elevated Cards, Modals & Search Pill |
| `--color-surface-strong` | `#E8D4BC` | Media Placeholders & Swatch Backgrounds |
| `--color-primary` | `#D57A86` | Pantone 16-1615 TCX **Flamingo Plume** (Primary CTAs & Badges) |
| `--color-primary-active` | `#C16471` | Hover / Active Accent State |
| `--color-ink` | `#6E352C` | Pantone 18-1541 TCX **Brandy Brown** (Primary Headings & Ink) |
| `--color-body` | `#7C473E` | Secondary Body Copy |
| `--color-muted` | `#93645B` | Labels, Metadata & Captions |
| `--color-hairline` | `#DEC8B0` | Structural 1px Borders |

### Typography & Spacing
* **Font Family:** `'Inter'` (loaded via Google Fonts, weights `400`, `500`, `600`, `700`) with system sans-serif fallbacks.
* **Layout Grid:** Max container width of `1280px` with responsive breakpoints at `1128px`, `900px`, `860px`, `820px`, `743px`, `560px`, and `520px`.
* **Motion Curves:**
  * `--ease-fluid`: `cubic-bezier(0.22, 1, 0.36, 1)` for card lifts, preloader expansion, and scroll reveals.
  * `--ease-spring`: `cubic-bezier(0.34, 1.45, 0.64, 1)` for quote counter badge pops.

---

## Project Structure

```text
surface-and-wall/
├── index.html          # Semantic HTML5 markup, SVG room overlays, modal & forms
├── styles.css          # Design tokens, responsive grids, animations & component styles
├── script.js           # Catalog state, room visualizer, calculator engine & inquiry builder
├── README.md           # Project documentation
└── assets/             # Local brand, showroom & product swatch imagery
    ├── brand/
    │   ├── brand.png
    │   ├── living-hero.jpeg
    │   ├── bedroom-hero.jpeg
    │   └── Modern Straight-Line Modular Kitchen with Full Front Cabinets.jpeg
    ├── wallpaper/
    │   ├── download (5).jpeg
    │   ├── download (6).jpeg
    │   ├── download (7).jpeg
    │   ├── download (8).jpeg
    │   ├── download (9).jpeg
    │   └── download (11).jpeg
    └── lamination/
        ├── download (10).jpeg
        ├── download (12).jpeg
        ├── download (13).jpeg
        ├── download (14).jpeg
        ├── Green Abstract Geometric Waves Wallpaper R9320.jpeg
        └── Nori Matt White Metro Tiles _ Quorn Stone.jpeg
```

---

## Technical Architecture

* **Zero Build Step / Vanilla Stack:** Built purely with standard HTML5, CSS3 Custom Properties, and ES6+ JavaScript wrapped in an IIFE (`'use strict'`). No bundlers, preprocessors, or external JS frameworks are required.
* **Centralized State Object (`script.js`):**
  ```javascript
  const state = {
    activeCategory: 'all',
    activeSubfilter: 'All Finishes',
    searchQuery: '',
    selectedSkus: new Set(),
    activeModalItem: null,
    calc: { /* dimensions, unit, preset, wastage, coverage, price */ },
    attachedEstimate: null
  };
  ```
* **Graceful Image Fallbacks:**
  * Every catalog item includes a `fallbackTone` hex color and an `onerror` handler that injects an inline SVG swatch card displaying the SKU code if an image asset fails to load.
  * Brand logo and hero/project banners include CSS gradient or inline SVG fallbacks (`onerror`).

---

## Setup & Local Development

Because the site uses static files with no server-side runtime dependencies, you can run it locally in seconds:

1. **Clone or download** the repository to your local machine.
2. **Ensure the `assets/` folder** is placed in the root directory alongside `index.html`.
3. **Launch via any local static server** (or open `index.html` directly in a modern browser):
   ```bash
   # Using Python 3
   python3 -m http.server 8080

   # Or using Node.js (npx serve)
   npx serve .
   ```
4. Open `http://localhost:8080` in your browser.

---

## Customization Guide

### Adding or Editing Catalog Items
Open `script.js` and modify the `CATALOG_ITEMS` array at the top of the file:

```javascript
{
  sku: 'WP-610',
  name: 'Sandstone Linen Texture',
  category: 'wallpaper',           // 'wallpaper' | 'laminate'
  style: 'Textured',               // Must match a tag in SUBCATEGORIES
  dimensions: '0.53m × 10.05m Roll (57 sq.ft)',
  price: 3500,                     // Numeric price in INR
  unitLabel: 'roll',               // 'roll' | 'sheet'
  image: 'assets/wallpaper/sandstone.jpeg',
  fallbackTone: '#E8D4BC'
}
```

### Updating WhatsApp & Email Destinations
In `script.js`, update the `STORE_CONFIG` object:

```javascript
const STORE_CONFIG = {
  whatsappNumber: '7208266424',        // Country code + phone number (digits only)
  emailAddress: 'dhanushstn266@gmail.com'
};
```

### Updating Showroom Address & Map Link
In `index.html`, update the showroom address block inside `#visit` (`.store-info-card`) and the `href` attribute on the **"Open in Google Maps ↗"** button and footer link.

---

## Accessibility & Performance

* **Reduced Motion Support:** `@media (prefers-reduced-motion: reduce)` in `styles.css` and `window.matchMedia('(prefers-reduced-motion: reduce)')` in `script.js` disable the preloader animation, scroll reveal transitions, smooth scrolling, and calculator number tweening for motion-sensitive users.
* **Semantic ARIA Landmarks & Live Regions:**
  * Filter tabs use `role="tablist"`, `role="tab"`, and `aria-selected`.
  * The catalog grid and calculator summary card use `aria-live="polite"` to announce dynamic updates.
  * The room visualizer modal implements `role="dialog"`, `aria-modal="true"`, and keyboard `Escape` handling.
* **Lazy Loading:** Below-the-fold catalog swatches and installation photos utilize native `loading="lazy"` attributes, while `IntersectionObserver` handles hardware-accelerated (`opacity`, `transform`) scroll reveals.
