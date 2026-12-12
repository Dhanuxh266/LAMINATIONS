Surface & Wall — Laminates & Wallpaper Studio
A mobile-first, zero-framework web application for a Laminations & Wallpaper storefront, built with clean, separated index.html, styles.css, and script.js files and ready for VS Code, GitHub, and Vercel deployment.   
assets.zip
+ 1

Overview & Purpose
Surface & Wall presents curated non-woven murals, embossed wallpapers, zero-fingerprint matte laminates, high-gloss acrylics, woodgrains, and stone/marble finishes. Shoppers can browse and filter surfaces, preview patterns and finishes across sample room scenes, calculate roll or sheet coverage with wastage buffers, and generate pre-filled WhatsApp or email quote inquiries.   
assets.zip

Visual Direction & Color Palette
The visual architecture adapts the layout structure, spacing discipline, and component geometry of assets/DESIGN.md while applying a warm three-tone Pantone palette:   
assets.zip
+ 2

Role	Color Name & Pantone Reference	Hex Token	Usage
Primary Canvas	
Vanilla Custard (12-0815 TCX) 
WhatsApp Image 2026-12-12 at 1.06.57 PM.jpeg

#F5E5D1	Default page floor, modal surface backdrop, and warm editorial grounding
Card & Surface Tones	
Warm Cream / Custard Tints 
WhatsApp Image 2026-12-12 at 1.06.57 PM.jpeg

#FBF3E8 / #EFE0CB / #E8D4BC	Cards, elevated summary panels, search pill, and image/swatch placeholders
Primary Accent	
Flamingo Plume (16-1615 TCX) 
WhatsApp Image 2026-12-12 at 1.06.57 PM.jpeg

#D57A86 (#C16471 active)	Primary CTAs, search orb, quote badge counter, and selected quote buttons
Ink & Borders	
Brandy Brown (18-1541 TCX) 
WhatsApp Image 2026-12-12 at 1.06.57 PM.jpeg

#6E352C (#7C473E body, #93645B muted)	Headlines, body text, category underlines, secondary button outlines, and hairlines
Typography: Uses Inter as a clean web substitute for Airbnb Cereal VF / Circular, with system sans-serif fallbacks and modest display hierarchy so photography and surface textures carry visual weight.

Shape & Elevation: Uses soft radii (8px buttons/inputs, 14px cards, 9999px pills/badges) and a single soft shadow elevation tier (--shadow-float) rather than heavy drop shadows.


assets/DESIGN.md
Motion & Smooth Interactions
Preloader: A textless rounded-rectangle card pauses briefly (450ms) and expands smoothly (580ms) into the viewport (~1.45s total), and is bypassed automatically when prefers-reduced-motion: reduce is enabled.   
assets.zip
+ 1

Scroll & Header Motion: Sticky 80px navigation header shifts to a subtle frosted elevation on scroll, while sections and showcase cards reveal smoothly via IntersectionObserver using cubic-bezier(0.22, 1, 0.36, 1) easing.   
assets/DESIGN.md

Catalog & Calculator Feedback: Catalog cards animate in with staggered delays on filter/search updates, quote badges pop with a spring keyframe (badgePop), modals fade/rise with backdrop blur, and calculator material totals tween smoothly via requestAnimationFrame.   
assets.zip
+ 1

Core Functional Sections (Phase 1 MVP)
Navigation & Mobile Sheet

Single-line top bar (80px height) with brand mark/name on the left and quick links (Wallpapers, Laminations, Calculator, Visit / Contact) plus a live Quote item counter on desktop.   
assets.zip
+ 1

Collapses below 860px into a mobile quote pill and expandable navigation sheet.   
assets.zip
+ 1

Hero Section

Pairs a concise headline, subcopy, and primary/secondary CTAs (Explore Catalog, Calculate Estimate, and Quick Studio Inquiry) with a focal interior photograph (assets/brand/living-hero.jpeg) and CSS gradient fallback.   
assets.zip
+ 1

Filterable Catalog & "View in Room" Modal

Primary category tabs (All Surfaces, Wallpapers, Laminations), dynamic finish pills (Textured, 3D/Mural, Geometric, Floral, Matte, High-Gloss Acrylic, Woodgrain, Marble), and live search by SKU, name, style, or category.

Cards display product/surface imagery with SVG swatch fallbacks, SKU codes, finish badges, dimensions, per-roll or per-sheet pricing, Select for Quote toggles, and View in Room triggers.

The View in Room modal lets shoppers test surfaces across Living Room Wall, Bedroom Headboard, and Cabinet / Wardrobe scenes and toggle quote selection directly inside the modal.


assets.zip
Roll & Sheet Coverage Calculator

Supports Wallpaper Roll (57 sq.ft) and Laminate Sheet (8×4 ft) presets, Feet (ft) / Meters (m) unit conversion, width/height inputs, door/window deductions, 10% / 12% / 15% pattern-repeat/wastage buffers, custom coverage/unit rates, and Attach Estimate to Inquiry.


assets.zip
Storefront Trust, Location & Inquiry Builder

Showcases completed installation cards, a studio rating summary, showroom address/hours/contact details, a Google Maps link, and an inline SVG QR code placeholder.

Dynamically compiles selected SKUs, attached coverage estimates, name, phone/WhatsApp, and project notes into pre-formatted wa.me and mailto: links.


assets.zip
Project & Asset Structure
Plaintext
.
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── DESIGN.md
    ├── brand/
    │   ├── bedroom-hero.jpeg
    │   ├── brand-logo.png
    │   ├── brand.png
    │   ├── living-hero.jpeg
    │   └── Modern Straight-Line Modular Kitchen with Full Front Cabinets.jpeg
    ├── lamination/
    │   ├── download (10).jpeg
    │   ├── download (12).jpeg
    │   ├── download (13).jpeg
    │   ├── download (14).jpeg
    │   ├── Green Abstract Geometric Waves Wallpaper R9320.jpeg
    │   └── Nori Matt White Metro Tiles _ Quorn Stone.jpeg
    └── wallpaper/
        ├── download (5).jpeg
        ├── download (6).jpeg
        ├── download (7).jpeg
        ├── download (8).jpeg
        ├── download (9).jpeg
        └── download (11).jpeg
```[cite: 1, 2]

---

## Local Development & Vercel Deployment

1. **Open in VS Code:** Place `index.html`, `styles.css`, `script.js`, and the `assets/` folder in your project root, then open with Live Server or serve locally (for example, `npx serve` or `python3 -m http.server`)[cite: 1].
2. **Customize Store Details:** Update `STORE_CONFIG.whatsappNumber` and `STORE_CONFIG.emailAddress` in `script.js`, along with showroom copy and SKUs as needed[cite: 1].
3. **Deploy to GitHub & Vercel:** Push the repository to GitHub and import it into Vercel as a static site (no build step required)[cite: 1].
