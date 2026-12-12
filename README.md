# Surface & Wall — Laminates & Wallpaper Studio

A responsive, editorial storefront web application built with vanilla HTML, CSS, and JavaScript for **Surface & Wall**, an architectural surface studio specializing in textured wallpapers and high-pressure laminates (HPL).

Live Demo: [laminations.vercel.app](https://laminations.vercel.app/)

---

## Key Features

- **Filterable Material Catalog**
  - Browse curated wallpapers and laminates with primary category tabs (`All Surfaces`, `Wallpapers`, `Laminations`) and dynamic finish-style sub-filters (`Textured`, `3D/Mural`, `Geometric`, `Floral`, `Matte`, `High-Gloss Acrylic`, `Woodgrain`, `Marble`).
  - Instant live search across SKU codes, pattern names, styles, and categories.
  - Graceful inline SVG swatch fallbacks if any product image fails to load.
- **Interactive "View in Room" Visualizer Modal**
  - Preview any catalog wallpaper or laminate inside three architectural room scenes (`Living Room Wall`, `Bedroom Headboard`, and `Cabinet / Wardrobe`).
  - Automatically defaults laminates to the wardrobe elevation and wallpapers to the living room wall.
  - Add or remove items from the quote list directly from the visualizer.
- **Roll & Sheet Coverage Calculator**
  - Switch between **Wallpaper** (default `0.53m × 10.05m` European roll / `57 sq.ft`) and **Laminate** (default `8 × 4 ft` sheet / `32 sq.ft`) presets.
  - Toggle seamlessly between **Feet (`ft`)** and **Meters (`m`)** with automatic unit conversion.
  - Accounts for door/window area deductions, pattern repeat/cutting wastage buffers (`10%`, `12%`, `15%`), and real-time cost estimation with smooth number tweening.
  - One-click **Attach Estimate to Inquiry** transfers the computed requirement straight into the quote form.
- **Quote Cart & WhatsApp / Email Inquiry Builder**
  - Select multiple SKUs across the catalog with live badge counters in the floating navigation bar.
  - Generates a pre-formatted inquiry message containing client contact details, selected SKUs with unit rates, attached coverage calculations, and project notes—ready to send via **WhatsApp** or **Email (`mailto:`)**.
- **Showroom Trust & QR Code Integration**
  - Displays recent studio installations, showroom address (`Hindustan Naka, M.G. Road, Kandivali West, Mumbai`), operating hours, Google Maps link, and a dynamically generated crisp SVG QR code for instant mobile navigation.

---

## Design System & Aesthetic

The interface is styled around a warm, tactile Pantone swatch palette paired with **Montserrat** typography:

| Token | Pantone Reference | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--color-canvas` | Pantone 12-0815 TCX *Vanilla Custard* | `#F5E5D1` | Primary page background & input surfaces |
| `--color-surface-card` | Warm Cream | `#FBF3E8` | Elevated cards, floating nav, modal surfaces |
| `--color-primary` | Pantone 16-1615 TCX *Flamingo Plume* | `#D57A86` | Primary CTAs, quote count badges, active highlights |
| `--color-ink` | Pantone 18-1541 TCX *Brandy Brown* | `#6E352C` | Primary typography, borders, QR code modules |

- **Motion & Accessibility:** Includes an opening card-expansion preloader, `IntersectionObserver` scroll-reveal animations, and full support for `@media (prefers-reduced-motion: reduce)`.

---

## Project Structure

```text
├── index.html          # Semantic markup, Open Graph meta tags, room visualizer SVG scenes
├── styles.css          # Pantone CSS custom properties, responsive grids, fluid animations
├── script.js           # Catalog state, room modal logic, coverage calculator, QR & inquiry builder
└── assets/
    ├── brand/          # Brand mark, favicons, hero & completed project photography
    ├── wallpaper/      # Wallpaper SKU swatches
    └── lamination/     # Laminate SKU swatches
```

---

## Getting Started

Because this project uses zero build tools or external bundlers, you can run it locally with any static file server:

1. **Clone or download the repository:**
   ```bash
   git clone <repository-url>
   cd surface-and-wall
   ```

2. **Serve the directory locally** (for example, using VS Code Live Server, Python, or Node `serve`):
   ```bash
   # Using Python 3
   python3 -m http.server 8080

   # Or using npx serve
   npx serve .
   ```

3. Open `http://localhost:8080` in your browser.

---

## Configuration

Storefront contact details, WhatsApp routing, and catalog SKUs can be customized directly in `script.js`:

- **Storefront Contact & Map Pin (`STORE_CONFIG` in `script.js`):**
  ```javascript
  const STORE_CONFIG = {
    whatsappNumber: '7208266424',
    emailAddress: 'dhanushstn266@gmail.com',
    mapsUrl: 'https://www.google.com/maps/...'
  };
  ```
- **Catalog Items (`CATALOG_ITEMS` in `script.js`):** Add, edit, or reorder wallpaper and laminate entries by updating the `CATALOG_ITEMS` array with `sku`, `name`, `category`, `style`, `dimensions`, `price`, `unitLabel`, `image`, and `fallbackTone`.

---

## External Dependencies

- [Google Fonts — Montserrat](https://fonts.google.com/specimen/Montserrat) (`400`, `500`, `600`, `700`)
- [qrcode-generator v1.4.4](https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js) (loaded via jsDelivr CDN to render the showroom Google Maps QR code)

---

## License

© 2026 Surface & Wall Studio. All rights reserved.