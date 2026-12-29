/**
 * Surface & Wall — Laminates & Wallpaper Studio
 * Vanilla JS Storefront: Filterable Catalog, Room Visualizer,
 * Roll/Sheet Coverage Calculator, Smooth Scroll Reveal & Motion,
 * and WhatsApp/Email Inquiry Builder.
 */

(function () {
  'use strict';

  /* ========================================================================
     1. CATALOG DATA (Mapped to verified assets/ paths + graceful fallbacks)
     ======================================================================== */
  
const CATALOG_ITEMS = [
  // WALLPAPERS
  {
    sku: 'WP-104',
    name: 'Kyoto Reed Embossed Weave',
    category: 'wallpaper',
    style: 'Textured',
    dimensions: '0.53m × 10.05m Roll (57 sq.ft)',
    price: 3450,
    unitLabel: 'roll',
    image: 'assets/wallpaper/Kyoto Reed Embossed Weave.jpeg',
    fallbackTone: '#E8D4BC'
  },
  {
    sku: 'WP-218',
    name: 'Olive Grove Botanical Mural',
    category: 'wallpaper',
    style: 'Floral',
    dimensions: '0.53m × 10.05m Roll (57 sq.ft)',
    price: 4200,
    unitLabel: 'roll',
    image: 'assets/wallpaper/Olive Grove Botanical Mural.jpeg',
    fallbackTone: '#EFE0CB'
  },
  {
    sku: 'WP-309',
    name: 'Crimson Fan Relief Acoustic',
    category: 'wallpaper',
    style: '3D/Mural',
    dimensions: '0.70m × 10.0m Roll (75 sq.ft)',
    price: 5600,
    unitLabel: 'roll',
    image: 'assets/wallpaper/Crimson Fan Relief Acoustic.jpeg',
    fallbackTone: '#6E352C'
  },
  {
    sku: 'WP-412',
    name: 'Kolam Heritage Lattice',
    category: 'wallpaper',
    style: 'Geometric',
    dimensions: '0.53m × 10.05m Roll (57 sq.ft)',
    price: 3800,
    unitLabel: 'roll',
    image: 'assets/wallpaper/Kolam Heritage Lattice.jpeg',
    fallbackTone: '#F5E5D1'
  },
  {
    sku: 'WP-425',
    name: 'Jaipur Block Motif Linen',
    category: 'wallpaper',
    style: 'Floral',
    dimensions: '0.53m × 10.05m Roll (57 sq.ft)',
    price: 3650,
    unitLabel: 'roll',
    image: 'assets/wallpaper/Jaipur Block Motif Linen.jpeg',
    fallbackTone: '#D57A86'
  },
  {
    sku: 'WP-501',
    name: 'Carrara Petal Mosaic Vinyl',
    category: 'wallpaper',
    style: '3D/Mural',
    dimensions: '0.53m × 10.05m Roll (57 sq.ft)',
    price: 4400,
    unitLabel: 'roll',
    image: 'assets/wallpaper/Carrara Petal Mosaic Vinyl.jpeg',
    fallbackTone: '#FBF3E8'
  },

  // LAMINATIONS
  {
    sku: 'LM-602',
    name: 'Calacatta Oro Bookmatch HPL',
    category: 'laminate',
    style: 'Marble',
    dimensions: '8 × 4 ft Sheet (1.0mm)',
    price: 2650,
    unitLabel: 'sheet',
    image: 'assets/lamination/white_laminate.jpeg',
    fallbackTone: '#F5E5D1'
  },
  {
    sku: 'LM-615',
    name: 'Smoked Walnut Herringbone',
    category: 'laminate',
    style: 'Woodgrain',
    dimensions: '8 × 4 ft Sheet (1.0mm)',
    price: 2350,
    unitLabel: 'sheet',
    image: 'assets/lamination/wooden_laminate.jpeg',
    fallbackTone: '#6E352C'
  },
  {
    sku: 'LM-704',
    name: 'Nori Zero-Fingerprint Matte',
    category: 'laminate',
    style: 'Matte',
    dimensions: '8 × 4 ft Sheet (1.0mm)',
    price: 2100,
    unitLabel: 'sheet',
    image: 'assets/lamination/metro_white_laminate.jpeg',
    fallbackTone: '#FBF3E8'
  },
  {
    sku: 'LM-719',
    name: 'Aegean Glaze High-Gloss Acrylic',
    category: 'laminate',
    style: 'High-Gloss Acrylic',
    dimensions: '8 × 4 ft Sheet (1.5mm)',
    price: 3900,
    unitLabel: 'sheet',
    image: 'assets/lamination/blue_laminate.jpeg',
    fallbackTone: '#D57A86'
  },
  {
    sku: 'LM-808',
    name: 'Venetian Terrazzo Flecks',
    category: 'laminate',
    style: 'Marble',
    dimensions: '8 × 4 ft Sheet (1.0mm)',
    price: 2450,
    unitLabel: 'sheet',
    image: 'assets/lamination/flower_laminate.jpeg',
    fallbackTone: '#EFE0CB'
  },
  {
    sku: 'LM-821',
    name: 'Sage Fluted Timber Laminate',
    category: 'laminate',
    style: 'Woodgrain',
    dimensions: '8 × 4 ft Sheet (1.2mm)',
    price: 2800,
    unitLabel: 'sheet',
    image: 'assets/lamination/green_laminate.jpeg',
    fallbackTone: '#E8D4BC'
  }
];


  const SUBCATEGORIES = {
    all: ['All Finishes', 'Textured', '3D/Mural', 'Geometric', 'Floral', 'Matte', 'High-Gloss Acrylic', 'Woodgrain', 'Marble'],
    wallpaper: ['All Finishes', 'Textured', '3D/Mural', 'Geometric', 'Floral'],
    laminate: ['All Finishes', 'Matte', 'High-Gloss Acrylic', 'Woodgrain', 'Marble']
  };

  const STORE_CONFIG = {
    whatsappNumber: '7208266424',
    emailAddress: 'dhanushstn266@gmail.com',
    mapsUrl: 'https://www.google.com/maps/place/Hindustan+Naka+%7C+M.G+Road+%7C+Kandivali+West/@19.2076188,72.8284351,18z/data=!3m1!4b1!4m6!3m5!1s0x3be7b7bd30e48405:0x898b1dc61c4ddd95!8m2!3d19.2076172!4d72.829257!16s%2Fg%2F11rhdsnvxg?entry=ttu'
  };

  /* ========================================================================
     2. APPLICATION STATE
     ======================================================================== */
  const state = {
    activeCategory: 'all',
    activeSubfilter: 'All Finishes',
    searchQuery: '',
    selectedSkus: new Set(),
    activeModalItem: null,
    calc: {
      preset: 'wallpaper', // 'wallpaper' | 'laminate'
      unit: 'ft',          // 'ft' | 'm'
      width: 12,
      height: 10,
      deduction: 0,
      wastage: 0.10,
      unitCoverage: 57,
      unitPrice: 3200
    },
    attachedEstimate: null
  };

  /* ========================================================================
     3. PRELOADER SEQUENCE (1.35s snappy reveal, respects reduced-motion)
     ======================================================================== */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      preloader.remove();
      return;
    }

    setTimeout(() => {
      preloader.classList.add('is-expanding');
    }, 450);

    setTimeout(() => {
      preloader.classList.add('is-done');
    }, 1050);

    setTimeout(() => {
      preloader.remove();
    }, 1450);
  }

  /* ========================================================================
     3B. GOOGLE MAPS QR GENERATOR (Brandy Brown #6E352C crisp SVG)
     ======================================================================== */
  function initShowroomQrCode() {
    const container = document.getElementById('showroomQrCode');
    if (!container) return;

    const mapLink =
      document.querySelector('.map-actions a[href*="google.com/maps"]')?.href ||
      STORE_CONFIG.mapsUrl;

    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(mapLink);
        qr.make();

        const count = qr.getModuleCount();
        const rects = [];
        for (let row = 0; row < count; row++) {
          for (let col = 0; col < count; col++) {
            if (qr.isDark(row, col)) {
              rects.push(`<rect x="${col}" y="${row}" width="1" height="1" fill="#6E352C"/>`);
            }
          }
        }

        container.innerHTML = `
          <svg viewBox="0 0 ${count} ${count}" shape-rendering="crispEdges" aria-hidden="true">
            <rect width="${count}" height="${count}" fill="#FFFFFF"/>
            ${rects.join('')}
          </svg>
        `;
        return;
      } catch (err) {
        // Fall through to clean fallback
      }
    }

    container.innerHTML = `
      <a href="${mapLink}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#6E352C;text-align:center;">
        Open Map
      </a>
    `;
  }
  /* ========================================================================
     4. SCROLL REVEAL & SMOOTH NAVIGATION ELEVATION
     ======================================================================== */
  function initSmoothMotion() {
    const topNav = document.getElementById('topNav');

    // Sticky header subtle glass elevation on scroll
     // Auto-hide navigation on scroll down,
// show immediately on scroll up.

let lastScrollY = window.scrollY;
let ticking = false;

const updateNavScroll = () => {
  if (!topNav) return;

  const currentScrollY = window.scrollY;
  const scrollDifference = currentScrollY - lastScrollY;

  // Maintain existing glass navbar effect
  topNav.classList.toggle('is-scrolled', currentScrollY > 18);

  // Always show navbar near the top
  if (currentScrollY < 80) {
    topNav.classList.remove('nav-hidden');
  }

  // Scrolling down: hide navbar
  else if (scrollDifference > 5) {
    topNav.classList.add('nav-hidden');
  }

  // Scrolling up: show navbar immediately
  else if (scrollDifference < -5) {
    topNav.classList.remove('nav-hidden');
  }

  lastScrollY = currentScrollY;
  ticking = false;
};

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateNavScroll);
    ticking = true;
  }
}, { passive: true });

updateNavScroll();

    // IntersectionObserver for smooth section & showcase reveals
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     5. NAVIGATION & MOBILE SHEET
     ======================================================================== */
  function initNavigation() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileSheet = document.getElementById('mobileMenuSheet');
    const mobileBackdrop = document.getElementById('mobileMenuBackdrop');

    const iconBars = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <line x1="3" y1="7" x2="21" y2="7"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="17" x2="21" y2="17"></line>
      </svg>`;
    const iconClose = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>`;

    const setMobileMenuOpen = (isOpen) => {
      if (!mobileSheet || !hamburgerBtn) return;
      mobileSheet.hidden = !isOpen;
      if (mobileBackdrop) mobileBackdrop.hidden = !isOpen;
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      hamburgerBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      hamburgerBtn.innerHTML = isOpen ? iconClose : iconBars;
    };

    hamburgerBtn?.addEventListener('click', () => {
      const currentlyOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileBackdrop?.addEventListener('click', () => setMobileMenuOpen(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    });

    // Category shortcut links in header/footer
    document.querySelectorAll('[data-nav-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.getAttribute('data-nav-filter');
        if (cat) setCategory(cat);
        setMobileMenuOpen(false);
      });
    });

    mobileSheet?.querySelectorAll('a').forEach((anchor) => {
      anchor.addEventListener('click', () => setMobileMenuOpen(false));
    });

    // Navbar search icon jumps straight to catalog search bar & focuses input
    document.getElementById('navSearchTrigger')?.addEventListener('click', () => {
      setMobileMenuOpen(false);
      const searchInput = document.getElementById('catalogSearchInput');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => searchInput?.focus({ preventScroll: true }), 350);
    });

    // Quote pill jumps to Inquiry Builder
    document.getElementById('navQuoteTrigger')?.addEventListener('click', () => {
      setMobileMenuOpen(false);
      document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ========================================================================
     6. FILTERABLE CATALOG & QUOTE SELECTION
     ======================================================================== */
  function formatINR(amount) {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  }

  function createFallbackSVG(tone, sku) {
    return `
      <div class="swatch-fallback" style="background-color: ${tone};">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="52" height="52" rx="8" stroke="#6E352C" stroke-opacity="0.25" stroke-width="1.5"/>
          <path d="M18 48L32 32L44 43L52 35L58 48" stroke="#6E352C" stroke-opacity="0.32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="36" y="25" text-anchor="middle" fill="#6E352C" fill-opacity="0.55" font-size="9" font-family="sans-serif" font-weight="600">${sku}</text>
        </svg>
      </div>
    `;
  }

  function renderSubfilters() {
    const container = document.getElementById('subfilterContainer');
    if (!container) return;

    const list = SUBCATEGORIES[state.activeCategory] || SUBCATEGORIES.all;
    container.innerHTML = list
      .map((label) => {
        const activeClass = state.activeSubfilter === label ? 'is-active' : '';
        return `<button type="button" class="sub-pill ${activeClass}" data-subfilter="${label}">${label}</button>`;
      })
      .join('');

    container.querySelectorAll('.sub-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSubfilter = btn.getAttribute('data-subfilter');
        renderSubfilters();
        renderCatalog();
      });
    });
  }

  function setCategory(category) {
    state.activeCategory = category;
    state.activeSubfilter = 'All Finishes';

    document.querySelectorAll('.category-tab').forEach((tab) => {
      const isMatch = tab.getAttribute('data-category') === category;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    renderSubfilters();
    renderCatalog();
  }

  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();

    return CATALOG_ITEMS.filter((item) => {
      const matchesCat = state.activeCategory === 'all' || item.category === state.activeCategory;
      const matchesSub = state.activeSubfilter === 'All Finishes' || item.style === state.activeSubfilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.style.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCat && matchesSub && matchesQuery;
    });
  }

  function renderCatalog(isFiltering = false) {
    const grid = document.getElementById('catalogGrid');
    const emptyState = document.getElementById('catalogEmpty');
    if (!grid || !emptyState) return;

    grid.classList.toggle('is-filtering', isFiltering);
    const items = getFilteredItems();
    // ...rest of renderCatalog remains unchanged

    if (items.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = items
      .map((item, idx) => {
        const isSelected = state.selectedSkus.has(item.sku);
        return `
          <article class="surface-card" data-sku="${item.sku}" style="--card-idx: ${idx};">
            <div class="surface-card-media">
              <img
                src="${item.image}"
                alt="${item.name} — ${item.style}"
                class="surface-card-img"
                loading="lazy"
                onerror="this.outerHTML = decodeURIComponent('${encodeURIComponent(createFallbackSVG(item.fallbackTone, item.sku))}')"
              />
              <span class="card-finish-badge">${item.style}</span>
              <button type="button" class="card-room-btn" data-preview-sku="${item.sku}">
                View in Room
              </button>
            </div>
            <div class="surface-card-body">
              <div class="card-top-line">
                <h3 class="card-title">${item.name}</h3>
                <span class="card-sku">${item.sku}</span>
              </div>
              <p class="card-dimensions">${item.dimensions}</p>
              <div class="card-bottom-line">
                <div class="card-price">
                  <strong>${formatINR(item.price)}</strong> <span>/ ${item.unitLabel}</span>
                </div>
                <button
                  type="button"
                  class="quote-toggle-btn ${isSelected ? 'is-selected' : ''}"
                  data-quote-sku="${item.sku}"
                  aria-pressed="${isSelected}"
                >
                  ${isSelected ? '✓ Selected' : 'Select for Quote'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    // Bind card buttons
    grid.querySelectorAll('[data-quote-sku]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleQuoteSku(btn.getAttribute('data-quote-sku'));
      });
    });

    grid.querySelectorAll('[data-preview-sku]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openRoomModal(btn.getAttribute('data-preview-sku'));
      });
    });
  }

  function toggleQuoteSku(sku) {
    if (state.selectedSkus.has(sku)) {
      state.selectedSkus.delete(sku);
    } else {
      state.selectedSkus.add(sku);
    }
    renderCatalog();
    syncQuoteUi(true);
  }

  function syncQuoteUi(shouldAnimateBadge = false) {
    const count = state.selectedSkus.size;
    const navBadge = document.getElementById('navQuoteCount');
    const mobileBadge = document.getElementById('mobileQuoteCount');
    const inquiryCount = document.getElementById('inquirySkuCount');
    const clearBtn = document.getElementById('clearSkusBtn');
    const chipsContainer = document.getElementById('selectedSkuChips');

    [navBadge, mobileBadge].forEach((badge) => {
      if (!badge) return;
      badge.textContent = String(count);
      if (shouldAnimateBadge) {
        badge.classList.remove('is-bumped');
        void badge.offsetWidth; // trigger reflow for smooth spring re-pop
        badge.classList.add('is-bumped');
      }
    });

    if (inquiryCount) inquiryCount.textContent = String(count);
    if (clearBtn) clearBtn.hidden = count === 0;

    if (chipsContainer) {
      if (count === 0) {
        chipsContainer.innerHTML =
          '<span class="empty-chip-hint">No catalog items selected yet — click “Select for Quote” on any card above.</span>';
      } else {
        chipsContainer.innerHTML = Array.from(state.selectedSkus)
          .map((sku) => {
            const item = CATALOG_ITEMS.find((entry) => entry.sku === sku);
            const label = item ? `${item.sku} · ${item.name}` : sku;
            return `
              <span class="sku-chip">
                <span>${label}</span>
                <button type="button" class="sku-chip-remove" data-remove-sku="${sku}" aria-label="Remove ${label}">✕</button>
              </span>
            `;
          })
          .join('');

        chipsContainer.querySelectorAll('[data-remove-sku]').forEach((btn) => {
          btn.addEventListener('click', () => {
            toggleQuoteSku(btn.getAttribute('data-remove-sku'));
          });
        });
      }
    }

    if (state.activeModalItem) {
      updateModalQuoteButton(state.activeModalItem.sku);
    }
  }

  function initCatalogControls() {
    document.querySelectorAll('.category-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        setCategory(tab.getAttribute('data-category'));
      });
    });

    const searchInput = document.getElementById('catalogSearchInput');
    searchInput?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
      state.searchQuery = '';
      if (searchInput) searchInput.value = '';
      setCategory('all');
    });

    document.getElementById('clearSkusBtn')?.addEventListener('click', () => {
      state.selectedSkus.clear();
      renderCatalog();
      syncQuoteUi(true);
    });

    renderSubfilters();
    renderCatalog();
  }

  /* ========================================================================
     7. VIEW IN ROOM PREVIEW MODAL
     ======================================================================== */
  function updateModalQuoteButton(sku) {
    const btn = document.getElementById('modalQuoteToggleBtn');
    if (!btn) return;
    const isSelected = state.selectedSkus.has(sku);
    btn.textContent = isSelected ? '✓ Selected for Quote' : 'Select for Quote';
    btn.classList.toggle('btn-secondary', isSelected);
    btn.classList.toggle('btn-primary', !isSelected);
  }

  function openRoomModal(sku) {
    const item = CATALOG_ITEMS.find((entry) => entry.sku === sku);
    const modal = document.getElementById('roomModal');
    if (!item || !modal) return;

    state.activeModalItem = item;
    document.getElementById('roomModalSku').textContent = `${item.sku} · ${item.style}`;
    document.getElementById('roomModalTitle').textContent = item.name;
    document.getElementById('roomModalSpecs').textContent = item.dimensions;
    document.getElementById('roomModalPrice').textContent = `${formatINR(item.price)} / ${item.unitLabel}`;

    const surfaceLayer = document.getElementById('roomSurfaceLayer');
    surfaceLayer.style.backgroundColor = item.fallbackTone;
    surfaceLayer.style.backgroundImage = `url("${item.image}")`;

    const defaultScene = item.category === 'laminate' ? 'cabinet' : 'living';
    setRoomScene(defaultScene);
    updateModalQuoteButton(item.sku);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeRoomModal() {
    const modal = document.getElementById('roomModal');
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    state.activeModalItem = null;
  }

  function setRoomScene(sceneName) {
    const stage = document.getElementById('roomStage');
    if (stage) stage.setAttribute('data-scene', sceneName);

    document.querySelectorAll('.room-mood-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-room') === sceneName);
    });
  }

  function initRoomModal() {
    const modal = document.getElementById('roomModal');
    document.getElementById('closeRoomModalBtn')?.addEventListener('click', closeRoomModal);

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeRoomModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeRoomModal();
      }
    });

    document.querySelectorAll('.room-mood-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setRoomScene(btn.getAttribute('data-room'));
      });
    });

    document.getElementById('modalQuoteToggleBtn')?.addEventListener('click', () => {
      if (state.activeModalItem) {
        toggleQuoteSku(state.activeModalItem.sku);
      }
    });
  }

  /* ========================================================================
     8. ROLL & SHEET COVERAGE CALCULATOR (With Smooth Number Tweening)
     ======================================================================== */
  let calcAnimFrame = null;
  let displayedTotalCost = 9600;

  function animateCostValue(targetCost) {
    const costEl = document.getElementById('calcTotalCost');
    if (!costEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      displayedTotalCost = targetCost;
      costEl.textContent = formatINR(targetCost);
      return;
    }

    if (calcAnimFrame) cancelAnimationFrame(calcAnimFrame);
    const startCost = displayedTotalCost;
    const diff = targetCost - startCost;
    const duration = 260;
    const startTime = performance.now();

    function step(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3); // cubic ease-out
      const current = startCost + diff * eased;
      costEl.textContent = formatINR(current);
      if (elapsed < 1) {
        calcAnimFrame = requestAnimationFrame(step);
      } else {
        displayedTotalCost = targetCost;
        costEl.textContent = formatINR(targetCost);
      }
    }

    calcAnimFrame = requestAnimationFrame(step);
  }

  function applyCalcPreset(preset) {
    state.calc.preset = preset;
    const isSqFt = state.calc.unit === 'ft';

    if (preset === 'wallpaper') {
      state.calc.unitCoverage = isSqFt ? 57 : 5.3;
      state.calc.unitPrice = 3200;
      document.getElementById('calcPresetNote').textContent =
        'Standard European roll: 0.53m × 10.05m (~57 sq.ft gross, ~50 sq.ft net usable after trim).';
    } else {
      state.calc.unitCoverage = isSqFt ? 32 : 2.97;
      state.calc.unitPrice = 2400;
      document.getElementById('calcPresetNote').textContent =
        'Standard full-size laminate sheet: 8 ft × 4 ft (32 sq.ft / 2.97 sq.m per sheet).';
    }

    document.getElementById('unitCoverage').value = state.calc.unitCoverage;
    document.getElementById('unitPrice').value = state.calc.unitPrice;
    updateCalcLabels();
    recalculateCoverage();
  }

  function switchCalcUnit(newUnit) {
    if (state.calc.unit === newUnit) return;
    const factor = newUnit === 'm' ? 0.3048 : 3.28084;
    const areaFactor = newUnit === 'm' ? 0.092903 : 10.7639;

    state.calc.unit = newUnit;
    state.calc.width = Number((state.calc.width * factor).toFixed(2));
    state.calc.height = Number((state.calc.height * factor).toFixed(2));
    state.calc.deduction = Number((state.calc.deduction * areaFactor).toFixed(2));
    state.calc.unitCoverage = Number((state.calc.unitCoverage * areaFactor).toFixed(2));

    document.getElementById('wallWidth').value = state.calc.width;
    document.getElementById('wallHeight').value = state.calc.height;
    document.getElementById('deductionArea').value = state.calc.deduction;
    document.getElementById('unitCoverage').value = state.calc.unitCoverage;

    updateCalcLabels();
    recalculateCoverage();
  }

  function updateCalcLabels() {
    const unitShort = state.calc.unit === 'ft' ? 'ft' : 'm';
    const areaShort = state.calc.unit === 'ft' ? 'sq.ft' : 'sq.m';
    const itemNoun = state.calc.preset === 'wallpaper' ? 'Roll' : 'Sheet';

    document.querySelectorAll('.unit-label').forEach((el) => (el.textContent = unitShort));
    document.querySelectorAll('.area-unit-label').forEach((el) => (el.textContent = areaShort));
    document.getElementById('unitCoverageLabel').textContent = `Coverage per ${itemNoun} (${areaShort})`;
    document.getElementById('unitPriceLabel').textContent = `Price per ${itemNoun} (₹)`;
  }

  function recalculateCoverage() {
    const width = Math.max(0, parseFloat(document.getElementById('wallWidth').value) || 0);
    const height = Math.max(0, parseFloat(document.getElementById('wallHeight').value) || 0);
    const deduction = Math.max(0, parseFloat(document.getElementById('deductionArea').value) || 0);
    const wastage = parseFloat(document.getElementById('wastageBuffer').value) || 0.10;
    const unitCoverage = Math.max(0.1, parseFloat(document.getElementById('unitCoverage').value) || 1);
    const unitPrice = Math.max(0, parseFloat(document.getElementById('unitPrice').value) || 0);

    state.calc.width = width;
    state.calc.height = height;
    state.calc.deduction = deduction;
    state.calc.wastage = wastage;
    state.calc.unitCoverage = unitCoverage;
    state.calc.unitPrice = unitPrice;

    const areaUnit = state.calc.unit === 'ft' ? 'sq.ft' : 'sq.m';
    const grossArea = width * height;
    const netArea = Math.max(0, grossArea - deduction);
    const bufferedArea = netArea * (1 + wastage);
    const unitsNeeded = netArea > 0 ? Math.ceil(bufferedArea / unitCoverage) : 0;
    const totalCost = unitsNeeded * unitPrice;

    const nounPlural = state.calc.preset === 'wallpaper'
      ? (unitsNeeded === 1 ? 'Roll' : 'Rolls')
      : (unitsNeeded === 1 ? 'Sheet' : 'Sheets');
    const nounSingular = state.calc.preset === 'wallpaper' ? 'roll' : 'sheet';

    document.getElementById('calcUnitsNeeded').textContent = String(unitsNeeded);
    document.getElementById('calcUnitNoun').textContent = nounPlural;
    document.getElementById('calcNetArea').textContent = `${netArea.toFixed(1)} ${areaUnit}`;
    document.getElementById('calcWastageLabel').textContent = `${Math.round(wastage * 100)}%`;
    document.getElementById('calcBufferedArea').textContent = `${bufferedArea.toFixed(1)} ${areaUnit}`;
    document.getElementById('calcRateDisplay').textContent = `${formatINR(unitPrice)} / ${nounSingular}`;
    animateCostValue(totalCost);

    return {
      unitsNeeded,
      nounPlural,
      netArea: `${netArea.toFixed(1)} ${areaUnit}`,
      bufferedArea: `${bufferedArea.toFixed(1)} ${areaUnit}`,
      wastagePct: `${Math.round(wastage * 100)}%`,
      totalCost: formatINR(totalCost)
    };
  }

  function initCalculator() {
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        applyCalcPreset(btn.getAttribute('data-preset'));
      });
    });

    document.querySelectorAll('[data-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-unit]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        switchCalcUnit(btn.getAttribute('data-unit'));
      });
    });

    ['wallWidth', 'wallHeight', 'deductionArea', 'wastageBuffer', 'unitCoverage', 'unitPrice'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', recalculateCoverage);
      document.getElementById(id)?.addEventListener('change', recalculateCoverage);
    });

    document.getElementById('attachEstimateBtn')?.addEventListener('click', () => {
      const summary = recalculateCoverage();
      const summaryLine = `${summary.unitsNeeded} ${summary.nounPlural} (Net: ${summary.netArea}, +${summary.wastagePct} buffer = ${summary.bufferedArea}, Est. Material: ${summary.totalCost})`;
      state.attachedEstimate = summaryLine;

      const block = document.getElementById('attachedEstimateBlock');
      const text = document.getElementById('attachedEstimateText');
      const feedback = document.getElementById('calcAttachedFeedback');

      if (block && text) {
        text.textContent = summaryLine;
        block.hidden = false;
      }
      if (feedback) {
        feedback.hidden = false;
        setTimeout(() => {
          feedback.hidden = true;
        }, 3000);
      }

      document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('removeEstimateBtn')?.addEventListener('click', () => {
      state.attachedEstimate = null;
      const block = document.getElementById('attachedEstimateBlock');
      if (block) block.hidden = true;
    });

    recalculateCoverage();
  }

  /* ========================================================================
     9. INQUIRY BUILDER (WhatsApp & Email)
     ======================================================================== */
  function buildInquiryPayload() {
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const notes = document.getElementById('clientNotes').value.trim();
    const errorEl = document.getElementById('inquiryError');

    if (!name || !phone) {
      if (errorEl) {
        errorEl.textContent = 'Please enter your name and phone number so our studio desk can share your quote.';
        errorEl.hidden = false;
      }
      return null;
    }

    if (errorEl) errorEl.hidden = true;

    const skuLines = state.selectedSkus.size > 0
      ? Array.from(state.selectedSkus).map((sku) => {
          const item = CATALOG_ITEMS.find((entry) => entry.sku === sku);
          return item ? `- ${item.sku}: ${item.name} (${formatINR(item.price)}/${item.unitLabel})` : `- ${sku}`;
        }).join('\n')
      : '- General catalog consultation (no specific SKU locked yet)';

    const lines = [
      'Hello Surface & Wall Studio,',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      '',
      'Selected Surfaces:',
      skuLines
    ];

    if (state.attachedEstimate) {
      lines.push('', `Coverage Estimate: ${state.attachedEstimate}`);
    }

    if (notes) {
      lines.push('', `Project Notes: ${notes}`);
    }

    return {
      subject: `Surface & Wall Quote Inquiry — ${name}`,
      body: lines.join('\n')
    };
  }

  function initInquiryBuilder() {
    document.getElementById('sendWhatsappBtn')?.addEventListener('click', () => {
      const payload = buildInquiryPayload();
      if (!payload) return;
      const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(payload.body)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('sendEmailBtn')?.addEventListener('click', () => {
      const payload = buildInquiryPayload();
      if (!payload) return;
      const mailtoUrl = `mailto:${STORE_CONFIG.emailAddress}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.location.href = mailtoUrl;
    });
  }

  /* ========================================================================
     10. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initShowroomQrCode();
    initSmoothMotion();
    initNavigation();
    initCatalogControls();
    initRoomModal();
    initCalculator();
    initInquiryBuilder();
    syncQuoteUi(false);
  });
})();