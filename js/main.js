/* =================================================================
   main.js — Mamaji Ki Dukan
   Shared header/footer, scroll reveal, catalogue filter, lightbox,
   Show more/less toggles, mobile drawer.
   ================================================================= */

(function () {
  'use strict';

  const PAGE = document.body.getAttribute('data-page') || 'home';

  const NAV_LINKS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'product-detail', label: 'Product Detail', href: 'product-detail.html' },
    { id: 'about-us', label: 'About Us', href: 'about-us.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
    { id: 'inquiry-services-page', label: 'Inquiry Services Page', href: 'inquiry-services-page.html' }
  ];

  const MOON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  function getSavedTheme() {
    try {
      return localStorage.getItem('mkd-theme') === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function updateThemeButtons(theme) {
    const isDark = theme === 'dark';
    document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.innerHTML = (isDark ? SUN_ICON + '<span>Light Theme</span>' : MOON_ICON + '<span>Dark Theme</span>');
    });
    document.querySelectorAll('.js-theme-icon-toggle').forEach(function (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      btn.innerHTML = isDark ? SUN_ICON : MOON_ICON;
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('mkd-theme', theme);
    } catch (e) {}
    updateThemeButtons(theme);
  }

  /* ── Render Header & Mobile Drawer ────────────────────────────── */
  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const navHtml = NAV_LINKS.map(function (item) {
      const cls = item.id === PAGE ? ' class="active"' : '';
      return '<a href="' + item.href + '"' + cls + '>' + item.label + '</a>';
    }).join('');

    header.innerHTML =
      '<div class="header-inner">' +
        '<a href="index.html" class="brand-wordmark">' +
          SITE_CONFIG.wordmarkLines.join('<br>') +
        '</a>' +
        '<nav class="site-nav" aria-label="Site">' + navHtml + '</nav>' +
        '<div class="header-actions">' +
          '<button type="button" class="theme-toggle js-theme-toggle" id="theme-toggle" aria-label="Toggle dark theme" aria-pressed="false"></button>' +
          '<a href="contact.html" class="header-cta">Request Quote</a>' +
          '<button type="button" class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    const drawer = document.createElement('div');
    drawer.className = 'mobile-drawer';
    drawer.id = 'mobile-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Site navigation');
    drawer.innerHTML =
      '<div class="mobile-drawer-top">' +
        '<a href="index.html" class="brand-wordmark">' + SITE_CONFIG.wordmarkLines.join('<br>') + '</a>' +
        '<button type="button" class="mobile-drawer-close" id="mobile-drawer-close" aria-label="Close menu">&times;</button>' +
      '</div>' +
      '<nav class="mobile-drawer-links">' + navHtml + '</nav>' +
      '<div class="mobile-drawer-actions">' +
        '<button type="button" class="theme-toggle js-theme-toggle" id="drawer-theme-toggle" aria-label="Toggle dark theme" aria-pressed="false"></button>' +
        '<a href="contact.html" class="btn-outline-navy">Request Quote</a>' +
      '</div>';
    document.body.appendChild(drawer);

    updateThemeButtons(getSavedTheme());
    document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    });

    const toggleBtn = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('mobile-drawer-close');

    toggleBtn.addEventListener('click', function () {
      drawer.classList.add('open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    });

    function closeDrawer() {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
  }

  /* ── Render Global Footer ─────────────────────────────────────── */
  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const socialSvgs = {
      Facebook: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>',
      Instagram: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
      YouTube: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
      X: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
      LinkedIn: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
      TikTok: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>'
    };

    const socialClass = {
      Facebook: 'social-fb',
      Instagram: 'social-ig',
      YouTube: 'social-yt',
      X: 'social-x',
      LinkedIn: 'social-li',
      TikTok: 'social-tt'
    };

    const socialHtml = SITE_CONFIG.socialLinks.map(function (s) {
      return '<li><a href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + s.name + '" class="footer-social-link ' + socialClass[s.name] + '">' + socialSvgs[s.name] + '</a></li>';
    }).join('');

    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-top-grid wix-reveal">' +
          '<div>' +
            '<h2 class="footer-wordmark">' + SITE_CONFIG.footerWordmarkLines.join('<br>') + '</h2>' +
          '</div>' +
          '<div>' +
            '<div class="footer-block">' +
              '<h6 class="footer-heading">LOCATION</h6>' +
              '<p>' + SITE_CONFIG.addressLine1 + '<br>' + SITE_CONFIG.addressLine2 + '</p>' +
            '</div>' +
            '<div class="footer-block">' +
              '<h6 class="footer-heading">OPERATIONS</h6>' +
              '<p>' + SITE_CONFIG.operationsHours + '<br>' + SITE_CONFIG.operationsDays + '</p>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<div class="footer-block">' +
              '<h6 class="footer-heading">CONNECT</h6>' +
              '<p>Phone: <a href="tel:' + SITE_CONFIG.phoneIntl + '">' + SITE_CONFIG.phoneDisplay + '</a><br>Email: <a href="mailto:' + SITE_CONFIG.email + '">' + SITE_CONFIG.email + '</a></p>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h6 class="footer-heading">STAY IN TOUCH</h6>' +
            '<ul class="footer-social-list">' + socialHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<hr class="footer-divider">' +
        '<div class="footer-bottom">' +
          '<span>&copy; 2026 Mamaji Ki Dukan. All rights reserved.</span>' +
          '<span>Bulk Order Friendly | On-time Delivery</span>' +
        '</div>' +
      '</div>';
  }

  /* ── Wix-style Blur-to-Sharp Scroll Reveal ─────────────────────── */
  function initScrollReveal() {
    const els = document.querySelectorAll('.wix-reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  }

  /* ── Catalogue Filter (Interactive Enhancement) ───────────────── */
  function initCatalogueFilters() {
    const grid = document.getElementById('catalogue-grid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.catalogue-card'));
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    let activeCategory = null;
    let activeMaterial = null;

    function applyFilter() {
      cards.forEach(function (card) {
        const cat = card.getAttribute('data-category');
        const mat = card.getAttribute('data-material');
        const matchCat = !activeCategory || cat === activeCategory;
        const matchMat = !activeMaterial || mat === activeMaterial;
        card.style.display = (matchCat && matchMat) ? 'block' : 'none';
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const type = btn.getAttribute('data-filter-type');
        const val = btn.getAttribute('data-filter-val');

        if (type === 'category') {
          activeCategory = (activeCategory === val) ? null : val;
        } else if (type === 'material') {
          activeMaterial = (activeMaterial === val) ? null : val;
        }

        filterBtns.forEach(function (b) {
          const bType = b.getAttribute('data-filter-type');
          const bVal = b.getAttribute('data-filter-val');
          const isActive = (bType === 'category' && bVal === activeCategory) ||
                           (bType === 'material' && bVal === activeMaterial);
          b.classList.toggle('active', isActive);
        });

        applyFilter();
      });
    });
  }

  /* ── Gallery / Spec Visual Lightbox ───────────────────────────── */
  let lightboxItems = [];
  let lightboxCurrentIdx = 0;

  function initLightbox() {
    lightboxItems = Array.from(document.querySelectorAll('.showcase-item, [data-lightbox-img]'));
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!modal || !modalImg) return;

    function openAt(idx) {
      if (!lightboxItems.length) return;
      lightboxCurrentIdx = (idx + lightboxItems.length) % lightboxItems.length;
      const el = lightboxItems[lightboxCurrentIdx];
      const customSrc = el.getAttribute('data-lightbox-img');
      const img = el.querySelector('img');
      modalImg.src = customSrc || (img ? img.src : '');
      modalImg.alt = (img && img.alt) ? img.alt : 'Furniture showcase item';
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    lightboxItems.forEach(function (item, i) {
      if (item.dataset.lbBound) return;
      item.dataset.lbBound = '1';
      item.addEventListener('click', function () {
        const latestIdx = lightboxItems.indexOf(item);
        openAt(latestIdx >= 0 ? latestIdx : i);
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const latestIdx = lightboxItems.indexOf(item);
          openAt(latestIdx >= 0 ? latestIdx : i);
        }
      });
    });

    if (modal.dataset.bound) return;
    modal.dataset.bound = '1';

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { openAt(lightboxCurrentIdx - 1); });
    nextBtn.addEventListener('click', function () { openAt(lightboxCurrentIdx + 1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') openAt(lightboxCurrentIdx - 1);
      if (e.key === 'ArrowRight') openAt(lightboxCurrentIdx + 1);
    });
  }

  /* ── Product Detail: Complete Sofa Specs & Interactive Switcher ─── */
  function initProductDetail() {
    if (PAGE !== 'product-detail' || typeof SOFA_CATALOGUE === 'undefined') return;

    const pillsContainer = document.getElementById('sofa-selector-pills');
    const heroImgWrap = document.getElementById('pd-hero-img-wrap');
    const heroImg = document.getElementById('pd-hero-img');
    const thumbStrip = document.getElementById('pd-thumb-strip');
    const heroMeta = document.getElementById('pd-hero-meta');
    const heroTitle = document.getElementById('pd-hero-title');
    const heroSub = document.getElementById('pd-hero-sub');
    const heroDesc = document.getElementById('pd-hero-desc');
    const swatchRow = document.getElementById('pd-swatch-row');
    const heroWaBtn = document.getElementById('pd-hero-wa');
    const specMaterial = document.getElementById('spec-material-text');
    const specDimensions = document.getElementById('spec-dimensions-text');
    const specColours = document.getElementById('spec-colours-text');
    const specWhy = document.getElementById('spec-why-text');
    const visualsGrid = document.getElementById('pd-visuals-grid');
    const allSofasGrid = document.getElementById('all-sofas-grid');
    const compareBody = document.getElementById('sofa-compare-body');
    const relatedGrid = document.getElementById('pd-related-grid');

    function waUrlFor(name) {
      return SITE_CONFIG.whatsappUrl + '&text=' + encodeURIComponent('Hi, I want specifications and a quote for: ' + name + '.');
    }

    function renderAllSofasExcluding(activeId) {
      if (!allSofasGrid) return;
      const others = SOFA_CATALOGUE.filter(function (s) { return s.id !== activeId; });
      allSofasGrid.innerHTML = others.map(function (s) {
        return '<article class="sofa-spec-sheet-card wix-reveal is-visible" id="sofa-' + s.id + '">' +
          '<button type="button" class="sofa-spec-img-btn" data-lightbox-img="' + s.images[0] + '" aria-label="Zoom ' + s.name + '">' +
            '<img src="' + s.images[0] + '" alt="' + s.name + '" loading="lazy">' +
          '</button>' +
          '<div>' +
            '<div class="sofa-spec-header">' +
              '<div>' +
                '<div class="sofa-spec-ref">' + s.num + ' · REF. ' + s.ref + '</div>' +
                '<h3 class="sofa-spec-name">' + s.name + '</h3>' +
              '</div>' +
              '<span class="sofa-spec-cat-tag">' + s.category + '</span>' +
            '</div>' +
            '<dl class="sofa-spec-kv-grid">' +
              '<div class="sofa-spec-kv"><dt>Configuration</dt><dd>' + s.configuration + '</dd></div>' +
              '<div class="sofa-spec-kv"><dt>Frame &amp; Build</dt><dd>' + s.frameBuild + '</dd></div>' +
              '<div class="sofa-spec-kv"><dt>Upholstery &amp; Cushioning</dt><dd>' + s.upholstery + '</dd></div>' +
              '<div class="sofa-spec-kv"><dt>Colours &amp; Wood Trim</dt><dd>' + s.coloursText + '</dd></div>' +
              '<div class="sofa-spec-kv"><dt>Dimensions &amp; Sizing</dt><dd>' + s.dimensions + '</dd></div>' +
              '<div class="sofa-spec-kv"><dt>Ideal For</dt><dd>' + s.idealFor + '</dd></div>' +
            '</dl>' +
            '<div class="sofa-spec-footer">' +
              '<button type="button" class="btn-navy js-inspect-sofa" data-sofa-id="' + s.id + '">Inspect Top View</button>' +
              '<a href="' + waUrlFor(s.name) + '" target="_blank" rel="noopener" class="btn-outline-navy">WhatsApp About This Sofa</a>' +
              '<a href="contact.html" class="btn-outline-navy">Request Bulk Quote</a>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');

      allSofasGrid.querySelectorAll('.js-inspect-sofa').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectSofa(btn.getAttribute('data-sofa-id'), true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      return others;
    }

    function renderUniqueRelated(activeSofa, shownAboveSrcs) {
      if (!relatedGrid) return;
      const picked = [];
      const seenSrc = new Set(shownAboveSrcs);

      // Prefer complementary secondary angles that are NOT shown in Hero or All Sofas
      SOFA_CATALOGUE.forEach(function (s) {
        if (s.id === activeSofa.id || picked.length >= 3) return;
        const candidateSrc = s.altImage || s.images[0];
        if (!seenSrc.has(candidateSrc)) {
          seenSrc.add(candidateSrc);
          picked.push({ sofa: s, imgSrc: candidateSrc });
        }
      });

      // Fallback if < 3 unique secondary images remain (never duplicate any visible image on page)
      if (picked.length < 3) {
        const extraPool = [
          { id: 'milano-blue-3plus2', name: 'Blue Comfort Sofa', img: 'images/blue-sofa-set-2.jpg', desc: 'Soft blue upholstery with generous seating for relaxed family evenings and everyday comfort.' },
          { id: 'elegance-beige-2seater', name: 'Beige Lounge Sofa', img: 'images/beige-sofa-2.jpg', desc: 'A warm beige finish that blends easily with modern living rooms and welcoming spaces.' },
          { id: 'royal-corner-sofa', name: 'Corner Sofa Set', img: 'images/corner-sofa-detail.jpg', desc: 'A spacious corner layout made for hosting guests, movie nights, and comfortable daily use.' },
          { id: 'executive-office-sofa', name: 'Office Visitor Seating', img: 'images/hero-desk.jpg', desc: 'Minimal visitor & reception seating coordinated cleanly with walnut executive desks.' }
        ];
        extraPool.forEach(function (item) {
          if (picked.length >= 3 || seenSrc.has(item.img)) return;
          if (!picked.some(function (p) { return p.sofa.id === item.id; })) {
            seenSrc.add(item.img);
            picked.push({ sofa: { id: item.id, name: item.name, shortRelatedDesc: item.desc }, imgSrc: item.img });
          }
        });
      }

      relatedGrid.innerHTML = picked.map(function (entry) {
        return '<a href="product-detail.html?sofa=' + encodeURIComponent(entry.sofa.id) + '" class="pd-related-card wix-reveal is-visible">' +
          '<img src="' + entry.imgSrc + '" alt="' + entry.sofa.name + '" loading="lazy">' +
          '<h4>' + entry.sofa.name + '</h4>' +
          '<p>' + entry.sofa.shortRelatedDesc + '</p>' +
        '</a>';
      }).join('');
    }

    function selectSofa(sofaId, pushUrl) {
      const sofa = SOFA_CATALOGUE.find(function (s) { return s.id === sofaId; }) || SOFA_CATALOGUE[0];

      if (pushUrl && window.history && window.history.replaceState) {
        const nextUrl = 'product-detail.html?sofa=' + encodeURIComponent(sofa.id);
        window.history.replaceState(null, '', nextUrl);
      }

      if (pillsContainer) {
        pillsContainer.querySelectorAll('.sofa-pill').forEach(function (btn) {
          btn.classList.toggle('active', btn.getAttribute('data-sofa-id') === sofa.id);
        });
      }

      if (heroImg) {
        heroImg.onload = function () {
          if (heroImgWrap) {
            heroImgWrap.classList.toggle('is-landscape', heroImg.naturalWidth > heroImg.naturalHeight);
          }
        };
        if (heroImgWrap) {
          const wide = ['milano-blue-3plus2', 'elegance-beige-2seater', 'milano-blue-2seater', 'royal-corner-sofa'].indexOf(sofa.id) !== -1;
          heroImgWrap.classList.toggle('is-landscape', wide);
        }
        heroImg.src = sofa.images[0];
        heroImg.alt = sofa.name;
      }

      if (thumbStrip) {
        if (sofa.images.length > 1) {
          thumbStrip.innerHTML = sofa.images.map(function (src, idx) {
            return '<button type="button" class="pd-thumb-btn' + (idx === 0 ? ' active' : '') + '" data-src="' + src + '" aria-label="View angle ' + (idx + 1) + '">Angle 0' + (idx + 1) + '</button>';
          }).join('');
          thumbStrip.style.display = 'flex';
          thumbStrip.querySelectorAll('.pd-thumb-btn').forEach(function (tBtn) {
            tBtn.addEventListener('click', function () {
              heroImg.src = tBtn.getAttribute('data-src');
              thumbStrip.querySelectorAll('.pd-thumb-btn').forEach(function (b) { b.classList.remove('active'); });
              tBtn.classList.add('active');
            });
          });
        } else {
          thumbStrip.innerHTML = '';
          thumbStrip.style.display = 'none';
        }
      }

      if (heroMeta) heroMeta.textContent = sofa.num + ' · REF. ' + sofa.ref + ' · ' + sofa.category;
      if (heroTitle) heroTitle.textContent = sofa.name;
      if (heroSub) heroSub.textContent = sofa.subtitle;
      if (heroDesc) heroDesc.textContent = sofa.overview;

      if (swatchRow) {
        swatchRow.innerHTML = sofa.colourSwatches.map(function (c) {
          return '<span class="pd-swatch-chip"><span class="pd-swatch-dot" style="background:' + c.hex + '"></span>' + c.name + '</span>';
        }).join('');
      }

      if (heroWaBtn) heroWaBtn.href = waUrlFor(sofa.name);

      if (specMaterial) specMaterial.textContent = sofa.specOverrides.material;
      if (specDimensions) specDimensions.textContent = sofa.specOverrides.dimensions;
      if (specColours) specColours.textContent = sofa.specOverrides.colours;
      if (specWhy) specWhy.textContent = sofa.specOverrides.whyMamaji;

      const others = renderAllSofasExcluding(sofa.id) || [];
      const shownAbove = sofa.images.slice().concat(others.map(function (o) { return o.images[0]; }));
      renderUniqueRelated(sofa, shownAbove);
      initLightbox();
    }

    if (pillsContainer) {
      pillsContainer.innerHTML = SOFA_CATALOGUE.map(function (s) {
        return '<button type="button" class="sofa-pill" data-sofa-id="' + s.id + '">' + s.name + '</button>';
      }).join('');
      pillsContainer.querySelectorAll('.sofa-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectSofa(btn.getAttribute('data-sofa-id'), true);
        });
      });
    }

    if (visualsGrid && typeof SOFA_SPEC_VISUALS !== 'undefined') {
      visualsGrid.innerHTML = SOFA_SPEC_VISUALS.map(function (v) {
        return '<div class="pd-visual-card wix-reveal is-visible" role="button" tabindex="0" data-lightbox-img="' + v.image + '">' +
          '<img src="' + v.image + '" alt="' + v.alt + '" loading="lazy">' +
          '<div class="pd-visual-body">' +
            '<h4>' + v.title + '</h4>' +
            '<p>' + v.subtitle + '</p>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    if (compareBody) {
      compareBody.innerHTML = SOFA_CATALOGUE.map(function (s) {
        return '<tr>' +
          '<td><strong>' + s.name + '</strong><br><span style="color:var(--shade-3);font-size:12px;">' + s.ref + '</span></td>' +
          '<td>' + s.configuration + '</td>' +
          '<td>' + s.coloursText + '</td>' +
          '<td>Custom sizes on request</td>' +
          '<td>' + s.idealFor + '</td>' +
        '</tr>';
      }).join('');
    }

    const params = new URLSearchParams(window.location.search);
    const initialSofa = params.get('sofa') || 'liv-modular-sofa';
    selectSofa(initialSofa, false);
  }

  /* ── Home: Interactive Hero Furniture Hotspots (Desk / Chair / Sofa) ─ */
  function initHeroHotspots() {
    const frame = document.getElementById('hero-frame');
    const stage = document.getElementById('hero-visual-stage') || frame;
    const heroBg = document.getElementById('hero-bg');
    const card = document.getElementById('hero-inspect-card');
    if (!frame || !heroBg || !card) return;

    const SPOTS = {
      desk: {
        num: '01',
        ref: 'REF. 01 / 2026 · OFFICE',
        title: 'Modern Walnut Office Desk',
        desc: 'Solid walnut-grain executive desk with pedestal drawers for cabins and study spaces.',
        primaryText: 'View in Catalogue',
        primaryHref: '#catalogue',
        catalogueId: 'modern-office-desk'
      },
      chair: {
        num: '03',
        ref: 'REF. 03 / 2026 · OFFICE CHAIRS',
        title: 'Slate Grey Executive Chair',
        desc: 'Padded seat & back chair pairing smoothly with office cabins, desks and coaching classrooms.',
        primaryText: 'View in Catalogue',
        primaryHref: '#catalogue',
        catalogueId: 'slate-grey-chair'
      },
      sofa: {
        num: '07',
        ref: 'REF. MKD-S07 · OFFICE & LOUNGE',
        title: 'Visitor & Reception Seating',
        desc: 'Clean commercial-grade waiting sofa crafted for clinics, offices and reception rooms.',
        primaryText: 'Explore Sofa Specs →',
        primaryHref: 'product-detail.html?sofa=executive-office-sofa',
        catalogueId: 'modular-walnut-sofa'
      }
    };

    const pins = Array.from(frame.querySelectorAll('.hero-pin'));
    const chips = Array.from(frame.querySelectorAll('.hero-chip-btn'));
    const inspectBadge = document.getElementById('hero-inspect-badge');
    const inspectRef = document.getElementById('hero-inspect-ref');
    const inspectTitle = document.getElementById('hero-inspect-title');
    const inspectDesc = document.getElementById('hero-inspect-desc');
    const inspectPrimary = document.getElementById('hero-inspect-primary');
    const closeBtn = document.getElementById('hero-inspect-close');

    function positionPins() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const natW = heroBg.naturalWidth || 1204;
      const natH = heroBg.naturalHeight || 903;
      const scale = Math.max(rect.width / natW, rect.height / natH);
      const renderedW = natW * scale;
      const renderedH = natH * scale;
      const offsetX = (rect.width - renderedW) / 2;
      const offsetY = rect.height - renderedH; // center bottom anchor

      pins.forEach(function (pin) {
        const nx = parseFloat(pin.getAttribute('data-nx'));
        const ny = parseFloat(pin.getAttribute('data-ny'));
        const x = offsetX + nx * renderedW;
        const y = offsetY + ny * renderedH;
        pin.style.left = Math.max(20, Math.min(rect.width - 20, x)) + 'px';
        pin.style.top = Math.max(20, Math.min(rect.height - 20, y)) + 'px';
      });
    }

    let currentSpot = null;

    function openSpot(key) {
      const data = SPOTS[key];
      if (!data) return;
      if (currentSpot === key && card.classList.contains('open')) {
        closeSpot();
        return;
      }
      currentSpot = key;
      if (inspectBadge) inspectBadge.textContent = data.num;
      inspectRef.textContent = data.ref;
      inspectTitle.textContent = data.title;
      inspectDesc.textContent = data.desc;
      inspectPrimary.textContent = data.primaryText;
      inspectPrimary.href = data.primaryHref;
      inspectPrimary.setAttribute('data-highlight-id', data.catalogueId);
      card.classList.add('open');

      pins.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-spot') === key); });
      chips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-spot') === key); });
    }

    function closeSpot() {
      currentSpot = null;
      card.classList.remove('open');
      pins.forEach(function (p) { p.classList.remove('active'); });
      chips.forEach(function (c) { c.classList.remove('active'); });
    }

    pins.forEach(function (p) {
      p.addEventListener('click', function () { openSpot(p.getAttribute('data-spot')); });
    });
    chips.forEach(function (c) {
      c.addEventListener('click', function () { openSpot(c.getAttribute('data-spot')); });
    });
    if (closeBtn) closeBtn.addEventListener('click', closeSpot);

    if (inspectPrimary) {
      inspectPrimary.addEventListener('click', function (e) {
        const href = inspectPrimary.getAttribute('href');
        const cid = inspectPrimary.getAttribute('data-highlight-id');
        if (href === '#catalogue' && cid) {
          e.preventDefault();
          document.querySelectorAll('.catalogue-card').forEach(function (el) { el.style.display = 'block'; el.classList.remove('is-highlighted'); });
          document.querySelectorAll('.filter-btn').forEach(function (f) { f.classList.remove('active'); });
          const targetCard = document.querySelector('.catalogue-card[data-catalogue-id="' + cid + '"]');
          if (targetCard) {
            targetCard.classList.add('is-highlighted');
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
    }

    if (heroBg.complete) {
      positionPins();
    } else {
      heroBg.addEventListener('load', positionPins);
    }

    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(positionPins, 80);
    });
  }

  /* ── Home: Interactive Catalogue Quick-View Modal ──────────────── */
  function initCatalogueQuickView() {
    const modal = document.getElementById('quickview-modal');
    if (!modal || typeof CATALOGUE_ITEMS === 'undefined') return;

    const qImg = document.getElementById('quickview-img');
    const qMeta = document.getElementById('quickview-meta');
    const qTitle = document.getElementById('quickview-title');
    const qDesc = document.getElementById('quickview-desc');
    const qMat = document.getElementById('quickview-material');
    const qDim = document.getElementById('quickview-dimensions');
    const qIdeal = document.getElementById('quickview-ideal');
    const qWa = document.getElementById('quickview-wa');
    const qSofa = document.getElementById('quickview-sofa-link');
    const closeBtn = document.getElementById('quickview-close');

    function openItem(id) {
      const item = CATALOGUE_ITEMS[id];
      if (!item) return;
      qImg.src = item.image;
      qImg.alt = item.name;
      qMeta.textContent = item.num + ' · ' + item.ref + ' · ' + item.category;
      qTitle.textContent = item.name;
      qDesc.textContent = item.description;
      qMat.textContent = item.material;
      qDim.textContent = item.dimensions;
      qIdeal.textContent = item.idealFor;
      qWa.href = SITE_CONFIG.whatsappUrl + '&text=' + encodeURIComponent('Hi, I am interested in ' + item.name + ' (' + item.ref + '). Please share details.');

      if (item.sofaDetailId) {
        qSofa.style.display = 'inline-flex';
        qSofa.href = 'product-detail.html?sofa=' + encodeURIComponent(item.sofaDetailId);
      } else {
        qSofa.style.display = 'none';
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.catalogue-card[data-catalogue-id]').forEach(function (card) {
      card.addEventListener('click', function () {
        openItem(card.getAttribute('data-catalogue-id'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  /* ── Video Playback & Reduced Motion Controls ─────────────────── */
  function initVideoControls() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('.video-card').forEach(function (card) {
      const video = card.querySelector('video');
      const btn = card.querySelector('.js-video-toggle');
      if (!video || !btn) return;

      if (reduced) {
        video.pause();
        btn.textContent = 'Play';
      }

      btn.addEventListener('click', function () {
        if (video.paused) {
          video.play().catch(function () {});
          btn.textContent = 'Pause';
        } else {
          video.pause();
          btn.textContent = 'Play';
        }
      });
    });
  }

  /* ── Show More / Show Less Service Card Toggles ───────────────── */
  function initShowMoreToggles() {
    document.querySelectorAll('.show-more-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const desc = btn.previousElementSibling;
        if (!desc) return;
        const expanded = desc.classList.toggle('expanded');
        btn.textContent = expanded ? 'Show less' : 'Show more';
      });
    });
  }

  /* ── Textura-Style Session Preloader Curtain ──────────────────── */
  function initPreloader() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let alreadyVisited = false;
    try {
      alreadyVisited = sessionStorage.getItem('mkd-loaded') === '1';
      sessionStorage.setItem('mkd-loaded', '1');
    } catch (e) {}
    if (alreadyVisited) return;

    const pre = document.createElement('div');
    pre.className = 'tx-preloader';
    pre.id = 'tx-preloader';
    pre.setAttribute('aria-hidden', 'true');
    pre.innerHTML =
      '<div class="tx-preloader-mark">MAMAJI KI DUKAN · AGAR</div>' +
      '<div class="tx-preloader-count" id="tx-preloader-count">00%</div>' +
      '<div class="tx-preloader-bar"><div class="tx-preloader-bar-fill" id="tx-preloader-bar-fill"></div></div>';
    document.body.appendChild(pre);

    const countEl = document.getElementById('tx-preloader-count');
    const barEl = document.getElementById('tx-preloader-bar-fill');
    const start = performance.now();
    const duration = 420;

    function finish() {
      pre.classList.add('is-exit');
      setTimeout(function () {
        if (pre.parentNode) pre.parentNode.removeChild(pre);
      }, 720);
    }

    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const val = Math.round(p * 100);
      if (countEl) countEl.textContent = (val < 10 ? '0' : '') + val + '%';
      if (barEl) barEl.style.width = val + '%';
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(finish, 80);
      }
    }

    requestAnimationFrame(step);
    setTimeout(finish, 1200);
  }

  /* ── Top Scroll Progress Hairline & Floating Ergonomic Dock ───── */
  function initScrollProgressAndDock() {
    const progress = document.createElement('div');
    progress.className = 'tx-scroll-progress';
    progress.id = 'tx-scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);

    const dockWrap = document.createElement('div');
    dockWrap.className = 'tx-dock-wrap';
    dockWrap.id = 'tx-dock-wrap';

    const navHtml = NAV_LINKS.map(function (item) {
      const cls = item.id === PAGE ? ' class="active"' : '';
      return '<a href="' + item.href + '"' + cls + '><span>' + item.label + '</span><span>&#8594;</span></a>';
    }).join('');

    const ctaHref = PAGE === 'contact' ? SITE_CONFIG.whatsappUrl : 'contact.html';
    const ctaText = PAGE === 'contact' ? 'WhatsApp Us' : 'Request Quote';
    const ctaAttrs = PAGE === 'contact' ? ' target="_blank" rel="noopener"' : '';

    dockWrap.innerHTML =
      '<div class="tx-dock-card" id="tx-dock-card" role="dialog" aria-label="Quick navigation and contact">' +
        '<div class="tx-dock-card-title">Quick Navigation · Agar Showroom</div>' +
        '<nav class="tx-dock-links" aria-label="Dock navigation">' + navHtml + '</nav>' +
        '<div class="tx-dock-quick-contact">' +
          '<a href="tel:' + SITE_CONFIG.phoneHref + '">Call Showroom</a>' +
          '<a href="' + SITE_CONFIG.whatsappUrl + '" target="_blank" rel="noopener" class="wa">WhatsApp</a>' +
        '</div>' +
      '</div>' +
      '<div class="tx-dock">' +
        '<button type="button" class="tx-dock-icon-btn js-theme-icon-toggle" id="tx-dock-theme" aria-label="Toggle dark theme" aria-pressed="false"></button>' +
        '<a href="' + ctaHref + '"' + ctaAttrs + ' class="tx-dock-cta">' + ctaText + '</a>' +
        '<button type="button" class="tx-dock-icon-btn" id="tx-dock-menu-btn" aria-label="Quick menu" aria-expanded="false">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>' +
        '</button>' +
      '</div>';

    document.body.appendChild(dockWrap);
    updateThemeButtons(getSavedTheme());

    const dockThemeBtn = document.getElementById('tx-dock-theme');
    const dockMenuBtn = document.getElementById('tx-dock-menu-btn');
    const dockCard = document.getElementById('tx-dock-card');

    if (dockThemeBtn) {
      dockThemeBtn.addEventListener('click', function () {
        applyTheme(getSavedTheme() === 'dark' ? 'light' : 'dark');
      });
    }

    function closeDockCard() {
      if (!dockCard || !dockMenuBtn) return;
      dockCard.classList.remove('open');
      dockMenuBtn.setAttribute('aria-expanded', 'false');
    }

    if (dockMenuBtn && dockCard) {
      dockMenuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = dockCard.classList.toggle('open');
        dockMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (dockCard.classList.contains('open') && !dockWrap.contains(e.target)) {
          closeDockCard();
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDockCard();
      });
    }

    const footer = document.getElementById('site-footer');
    let ticking = false;

    function updateProgress() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

      if (footer) {
        const fRect = footer.getBoundingClientRect();
        const nearFooter = fRect.top < window.innerHeight - 40;
        dockWrap.classList.toggle('is-footer-hidden', nearFooter);
        if (nearFooter) closeDockCard();
      }
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    }, { passive: true });
    updateProgress();
  }

  /* ── Split Hero Title Reveal & Scroll-Scrubbed Word Opacity ───── */
  function initSplitAndScrubText() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.tx-hero-split').forEach(function (el) {
      if (reduced) {
        el.classList.add('is-revealed');
        return;
      }
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w, idx) {
        const delay = (idx * 55) + 'ms';
        return '<span class="tx-word-clip"><span class="tx-word" style="transition-delay:' + delay + '">' + w + '</span></span>';
      }).join(' ');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          el.classList.add('is-revealed');
        });
      });
    });

    const scrubEls = Array.from(document.querySelectorAll('.tx-scrub')).filter(function (el) {
      return el.children.length === 0 && el.textContent.trim().length > 0;
    });
    if (!scrubEls.length) return;

    const scrubData = scrubEls.map(function (el) {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w) {
        return '<span class="tx-scrub-word">' + w + '</span>';
      }).join(' ');
      return {
        el: el,
        spans: Array.from(el.querySelectorAll('.tx-scrub-word'))
      };
    });

    if (reduced) {
      scrubData.forEach(function (item) {
        item.spans.forEach(function (s) { s.classList.add('is-lit'); });
      });
      return;
    }

    let scrubTicking = false;
    function updateScrub() {
      scrubTicking = false;
      const vh = window.innerHeight || 800;
      const atBottom = (window.scrollY + vh) >= (document.documentElement.scrollHeight - 40);

      scrubData.forEach(function (item) {
        const rect = item.el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;

        let progress;
        if (atBottom) {
          progress = 1;
        } else {
          const startY = vh * 0.9;
          const endY = vh * 0.36;
          progress = (startY - rect.top) / Math.max(1, startY - endY);
        }
        progress = Math.max(0.08, Math.min(1, progress));
        const litCount = Math.ceil(progress * item.spans.length);

        item.spans.forEach(function (sp, idx) {
          sp.classList.toggle('is-lit', idx < litCount);
        });
      });
    }

    window.addEventListener('scroll', function () {
      if (!scrubTicking) {
        scrubTicking = true;
        requestAnimationFrame(updateScrub);
      }
    }, { passive: true });
    updateScrub();
  }

  /* ── Desktop Cipher Scramble Micro-Interaction on Primary CTAs ── */
  function initTextScramble() {
    const fineHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fineHover || reduced) return;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    document.querySelectorAll('.js-scramble').forEach(function (el) {
      const original = el.textContent;
      if (!original || el.children.length > 0) return;

      el.addEventListener('mouseenter', function () {
        if (el.dataset.scrambling === '1') return;
        el.dataset.scrambling = '1';
        let frame = 0;
        const total = 10;

        const timer = setInterval(function () {
          frame += 1;
          const lockTo = Math.floor((frame / total) * original.length);
          el.textContent = original.split('').map(function (ch, idx) {
            if (idx < lockTo || !/[A-Za-z]/.test(ch)) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          }).join('');

          if (frame >= total) {
            clearInterval(timer);
            el.textContent = original;
            el.dataset.scrambling = '';
          }
        }, 28);
      });
    });
  }

  /* ── Hero Parallax & Micro-Scale on Desktop Scroll ─────────────── */
  function initHeroScrollDepth() {
    const heroBg = document.getElementById('hero-bg');
    const heroSection = document.querySelector('.hero-section');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!heroBg || !heroSection || reduced) return;

    let heroTick = false;
    function updateHero() {
      heroTick = false;
      if (window.innerWidth <= 768) {
        heroBg.style.setProperty('--hero-parallax', '0px');
        heroBg.style.setProperty('--hero-scale', '1');
        return;
      }
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const ratio = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      heroBg.style.setProperty('--hero-parallax', (ratio * 26).toFixed(1) + 'px');
      heroBg.style.setProperty('--hero-scale', (1 + ratio * 0.065).toFixed(4));
    }

    window.addEventListener('scroll', function () {
      if (!heroTick) {
        heroTick = true;
        requestAnimationFrame(updateHero);
      }
    }, { passive: true });
    window.addEventListener('resize', updateHero);
    updateHero();
  }

  /* ── Sticky 3-Step Craft & Space Stage (#furnish-stage) ───────── */
  function initStickyStage() {
    const section = document.getElementById('furnish-stage');
    if (!section) return;

    const btns = Array.from(section.querySelectorAll('.tx-step-btn'));
    const slides = Array.from(section.querySelectorAll('.tx-stage-slide'));
    const railFill = document.getElementById('tx-stage-rail-fill');
    if (!btns.length || !slides.length) return;

    let activeIdx = 0;
    let manualLockUntil = 0;

    function setStep(idx) {
      if (idx === activeIdx && btns[idx].classList.contains('active')) return;
      activeIdx = Math.max(0, Math.min(btns.length - 1, idx));

      btns.forEach(function (b, i) {
        const on = i === activeIdx;
        b.classList.toggle('active', on);
        if (on) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });

      slides.forEach(function (s, i) {
        s.classList.toggle('active', i === activeIdx);
      });

      if (railFill) {
        railFill.style.transform = 'translateY(' + (activeIdx * 100) + '%)';
      }
    }

    btns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        manualLockUntil = Date.now() + 1400;
        setStep(idx);
      });
    });

    let stageTick = false;
    function onScrollStage() {
      stageTick = false;
      if (window.innerWidth <= 900 || Date.now() < manualLockUntil) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight * 0.85) return;

      const mid = window.innerHeight * 0.45;
      let closestIdx = 0;
      let closestDist = Infinity;
      btns.forEach(function (btn, idx) {
        const bRect = btn.getBoundingClientRect();
        const center = bRect.top + bRect.height / 2;
        const d = Math.abs(center - mid);
        if (d < closestDist) {
          closestDist = d;
          closestIdx = idx;
        }
      });
      setStep(closestIdx);
    }

    window.addEventListener('scroll', function () {
      if (!stageTick) {
        stageTick = true;
        requestAnimationFrame(onScrollStage);
      }
    }, { passive: true });
    setStep(0);
  }

  /* ── Collections Directory Row Filters ────────────────────────── */
  function initWorksDirectory() {
    const list = document.getElementById('tx-works-list');
    if (!list) return;

    list.querySelectorAll('.tx-work-row[data-work-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-work-filter');
        const filterBtn = document.querySelector('.filter-btn[data-filter-type="category"][data-filter-val="' + cat + '"]');
        if (filterBtn) {
          if (!filterBtn.classList.contains('active')) {
            filterBtn.click();
          }
          const catSec = document.getElementById('catalogue');
          if (catSec) catSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ── Init ─────────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    renderHeader();
    renderFooter();
    initScrollProgressAndDock();
    initSplitAndScrubText();
    initTextScramble();
    initHeroScrollDepth();
    initHeroHotspots();
    initCatalogueQuickView();
    initStickyStage();
    initWorksDirectory();
    initProductDetail();
    initScrollReveal();
    initCatalogueFilters();
    initLightbox();
    initVideoControls();
    initShowMoreToggles();
  });
})();
