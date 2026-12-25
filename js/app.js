/**
 * Main Storefront Controller — By Shora
 */
(function (window, document) {
  'use strict';

  var ORDERS_KEY = 'byshora_orders_v1';

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function showToast(msg) {
    var el = $('#globalToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  function renderProductCard(p) {
    var lang = window.BYSHORA_I18N.getLang();
    var t = window.BYSHORA_I18N.t;
    var fmt = window.BYSHORA_I18N.formatEGP;
    var title = lang === 'ar' ? p.titleAr : p.titleEn;
    var sub = lang === 'ar' ? p.subtitleAr : p.subtitleEn;
    var hasAlt = Boolean(p.altImage);

    return (
      '<article class="product-card">' +
      '<a href="product.html?id=' + p.id + '" class="card-media' + (hasAlt ? ' has-alt' : '') + '">' +
      '<img class="img-primary" src="' + p.image + '" alt="' + title + '" loading="lazy">' +
      (hasAlt ? '<img class="img-secondary" src="' + p.altImage + '" alt="' + title + '" loading="lazy">' : '') +
      (!p.inStock ? '<span class="badge-soldout">' + t('soldOut') + '</span>' : '') +
      '</a>' +
      '<div class="card-info">' +
      '<a href="product.html?id=' + p.id + '" class="card-title">' + title + '</a>' +
      '<div class="card-meta">' + sub + '</div>' +
      '<div class="card-price">' + fmt(p.price) + '</div>' +
      '</div>' +
      '</article>'
    );
  }

  /* ========================================================================
     Shared Header, Search Overlay, Drawers, Footer & Floating WhatsApp
     ======================================================================== */
  function renderChrome() {
    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var cfg = window.BYSHORA_CONFIG;
    var activeCat = getParam('cat') || '';
    var page = document.body.getAttribute('data-page') || 'home';

    var chromeTop = $('#siteChromeTop');
    if (chromeTop) {
      chromeTop.innerHTML =
        '<div class="announcement-bar">' +
        '<a href="collections.html">' + t('announcement') + '</a>' +
        '</div>' +
        '<header class="site-header">' +
        '<div class="container header-inner">' +
        '<div class="header-left">' +
        '<button type="button" class="icon-btn mobile-menu-btn" id="openMobileMenu" aria-label="Menu">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
        '</button>' +
        '<nav class="desktop-nav" aria-label="Primary">' +
        '<a href="collections.html?cat=men" class="nav-link' + (activeCat === 'men' ? ' active' : '') + '">' + t('navMen') + '</a>' +
        '<a href="collections.html?cat=women" class="nav-link' + (activeCat === 'women' ? ' active' : '') + '">' + t('navWomen') + '</a>' +
        '<a href="collections.html?cat=best" class="nav-link' + (activeCat === 'best' ? ' active' : '') + '">' + t('navBest') + '</a>' +
        '<a href="collections.html" class="nav-link' + (page === 'collections' && !activeCat ? ' active' : '') + '">' + t('navAll') + '</a>' +
        '</nav>' +
        '</div>' +
        '<a href="index.html" class="brand-logo">' +
        (cfg.logoImage
          ? '<img src="' + cfg.logoImage + '" alt="' + cfg.brandNameEn + '" class="brand-logo-img">'
          : '<span class="brand-monogram">' + cfg.monogram + '</span><span class="brand-wordmark"><span class="brand-name">' + cfg.brandNameEn + '</span></span>') +
        '</a>' +
        '<div class="header-actions">' +
        '<button type="button" class="lang-toggle-btn" id="headerLangBtn">' + (lang === 'ar' ? 'English' : 'العربية') + '</button>' +
        '<button type="button" class="icon-btn" id="toggleSearchBtn" aria-label="Search">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
        '</button>' +
        '<button type="button" class="icon-btn" id="openCartDrawerBtn" aria-label="Cart">' +
        '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
        '<span class="cart-badge empty" data-cart-badge>0</span>' +
        '</button>' +
        '</div>' +
        '</div>' +
        '<div class="search-bar-overlay" id="searchOverlay">' +
        '<div class="container">' +
        '<div class="search-form-row">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
        '<input type="search" id="predictiveSearchInput" placeholder="' + t('searchPlaceholder') + '">' +
        '<button type="button" id="closeSearchBtn" aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="search-results-preview" id="searchPreviewGrid"></div>' +
        '</div>' +
        '</div>' +
        '</header>';
    }

    var chromeBottom = $('#siteChromeBottom');
    if (chromeBottom) {
      var waHref = 'https://wa.me/' + encodeURIComponent(cfg.whatsappNumber) + '?text=' + encodeURIComponent(lang === 'ar' ? 'مرحباً، أستفسر عن عطور By Shora' : 'Hello, I would like to ask about By Shora perfumes');
      chromeBottom.innerHTML =
        '<footer class="site-footer">' +
        '<div class="container">' +
        '<div class="footer-grid">' +
        '<div>' +
        (cfg.logoImage ? '<img src="' + cfg.logoImage + '" alt="' + cfg.brandNameEn + '" style="height:54px;width:auto;margin-bottom:10px;">' : '') +
        '<div class="footer-heading">' + t('footerAboutTitle') + '</div>' +
        '<p style="font-size:0.875rem;color:var(--ink-muted);max-width:300px;line-height:1.7;">' + t('footerAboutText') + '</p>' +
        '</div>' +
        '<div>' +
        '<div class="footer-heading">' + t('footerShopTitle') + '</div>' +
        '<ul class="footer-links">' +
        '<li><a href="collections.html?cat=men">' + t('navMen') + '</a></li>' +
        '<li><a href="collections.html?cat=women">' + t('navWomen') + '</a></li>' +
        '<li><a href="collections.html?cat=best">' + t('navBest') + '</a></li>' +
        '<li><a href="collections.html">' + t('navAll') + '</a></li>' +
        '</ul>' +
        '</div>' +
        '<div>' +
        '<div class="footer-heading">' + t('footerHelpTitle') + '</div>' +
        '<ul class="footer-links">' +
        '<li><a href="cart.html">' + t('cartTitle') + '</a></li>' +
        '<li><a href="checkout.html">' + t('checkoutBtn') + '</a></li>' +
        '</ul>' +
        '</div>' +
        '<div>' +
        '<div class="footer-heading">' + t('footerLangTitle') + '</div>' +
        '<select id="footerLangSelect" class="facet-select" style="min-width:150px;">' +
        '<option value="ar"' + (lang === 'ar' ? ' selected' : '') + '>العربية (مصر)</option>' +
        '<option value="en"' + (lang === 'en' ? ' selected' : '') + '>English</option>' +
        '</select>' +
        '<div class="payment-badges" style="margin-top:14px;">' +
        '<span class="pay-tag">COD</span>' +
        '<span class="pay-tag">VISA</span>' +
        '<span class="pay-tag">MASTERCARD</span>' +
        '<span class="pay-tag">MEEZA</span>' +
        '<span class="pay-tag">INSTAPAY</span>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
        '<span>© 2026 ' + cfg.brandNameEn + '</span>' +
        '<span>Egypt • EGP</span>' +
        '</div>' +
        '</div>' +
        '</footer>' +

        /* Mobile Navigation Drawer */
        '<div class="mobile-drawer" id="mobileDrawer">' +
        '<div class="drawer-backdrop" id="mobileBackdrop"></div>' +
        '<div class="mobile-drawer-panel">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
        '<strong>' + cfg.brandNameEn + '</strong>' +
        '<button type="button" id="closeMobileMenu" style="font-size:1.2rem;">✕</button>' +
        '</div>' +
        '<div class="mobile-nav-list">' +
        '<a href="index.html">' + (lang === 'ar' ? 'الرئيسية' : 'Home') + '</a>' +
        '<a href="collections.html">' + t('navAll') + '</a>' +
        '<a href="collections.html?cat=men">' + t('navMen') + '</a>' +
        '<a href="collections.html?cat=women">' + t('navWomen') + '</a>' +
        '<a href="collections.html?cat=best">' + t('navBest') + '</a>' +
        '</div>' +
        '</div>' +
        '</div>' +

        /* Slide-out Cart Drawer */
        '<div class="cart-drawer" id="cartDrawer">' +
        '<div class="drawer-backdrop" id="cartDrawerBackdrop"></div>' +
        '<aside class="cart-drawer-panel" aria-label="Shopping cart">' +
        '<div class="cart-drawer-header">' +
        '<h2>' + t('cartTitle') + '</h2>' +
        '<button type="button" id="closeCartDrawerBtn" style="font-size:1.2rem;">✕</button>' +
        '</div>' +
        '<div class="cart-drawer-body" id="cartDrawerBody"></div>' +
        '<div class="cart-drawer-footer" id="cartDrawerFooter"></div>' +
        '</aside>' +
        '</div>' +

        /* Floating WhatsApp Button */
        '<a href="' + waHref + '" target="_blank" rel="noopener" class="whatsapp-float" id="waFloatBtn" aria-label="WhatsApp">' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.68-1.39 1.29-1.92 1.37-.49.07-1.12.1-1.8-.12-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.98 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.18 0 .41-.07.65.49.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.26.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.69-.17 1.37z"/></svg>' +
        '</a>' +
        '<div class="toast" id="globalToast"></div>';
    }

    wireChromeEvents();
    window.BYSHORA_CART.updateBadges();
  }

  function wireChromeEvents() {
    var langBtn = $('#headerLangBtn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        var next = window.BYSHORA_I18N.getLang() === 'ar' ? 'en' : 'ar';
        window.BYSHORA_I18N.setLang(next);
        initCurrentPage();
      });
    }

    var footerLang = $('#footerLangSelect');
    if (footerLang) {
      footerLang.addEventListener('change', function () {
        window.BYSHORA_I18N.setLang(footerLang.value);
        initCurrentPage();
      });
    }

    var openCart = $('#openCartDrawerBtn');
    if (openCart) openCart.addEventListener('click', window.BYSHORA_CART.openDrawer);
    var closeCart = $('#closeCartDrawerBtn');
    if (closeCart) closeCart.addEventListener('click', window.BYSHORA_CART.closeDrawer);
    var cartBackdrop = $('#cartDrawerBackdrop');
    if (cartBackdrop) cartBackdrop.addEventListener('click', window.BYSHORA_CART.closeDrawer);

    var openMob = $('#openMobileMenu');
    var mobDrawer = $('#mobileDrawer');
    if (openMob && mobDrawer) {
      openMob.addEventListener('click', function () { mobDrawer.classList.add('open'); });
      $('#closeMobileMenu').addEventListener('click', function () { mobDrawer.classList.remove('open'); });
      $('#mobileBackdrop').addEventListener('click', function () { mobDrawer.classList.remove('open'); });
    }

    var searchToggle = $('#toggleSearchBtn');
    var searchOverlay = $('#searchOverlay');
    var searchInput = $('#predictiveSearchInput');
    var searchPreview = $('#searchPreviewGrid');

    if (searchToggle && searchOverlay) {
      searchToggle.addEventListener('click', function () {
        searchOverlay.classList.toggle('open');
        if (searchOverlay.classList.contains('open') && searchInput) {
          searchInput.focus();
        }
      });
      $('#closeSearchBtn').addEventListener('click', function () {
        searchOverlay.classList.remove('open');
      });
      if (searchInput) {
        searchInput.addEventListener('input', function () {
          var q = searchInput.value.trim().toLowerCase();
          if (!q) {
            searchPreview.innerHTML = '';
            return;
          }
          var lang = window.BYSHORA_I18N.getLang();
          var fmt = window.BYSHORA_I18N.formatEGP;
          var matches = window.BYSHORA_PRODUCTS.filter(function (p) {
            var blob = (p.titleAr + ' ' + p.titleEn + ' ' + p.subtitleAr + ' ' + p.subtitleEn + ' ' + p.category).toLowerCase();
            return blob.indexOf(q) !== -1;
          }).slice(0, 4);

          if (window.BYSHORA_META && q.length >= 3) {
            clearTimeout(searchInput._px);
            searchInput._px = setTimeout(function () {
              window.BYSHORA_META.track('Search', { search_string: q });
            }, 600);
          }

          searchPreview.innerHTML = matches.map(function (p) {
            var title = lang === 'ar' ? p.titleAr : p.titleEn;
            return (
              '<a href="product.html?id=' + p.id + '" class="search-mini-card">' +
              '<img src="' + p.image + '" alt="' + title + '">' +
              '<div style="font-size:0.8rem;"><strong>' + title + '</strong><div style="color:var(--ink-subtle);">' + fmt(p.price) + '</div></div>' +
              '</a>'
            );
          }).join('');
        });
      }
    }

    var waBtn = $('#waFloatBtn');
    if (waBtn && window.BYSHORA_META) {
      waBtn.addEventListener('click', function () {
        window.BYSHORA_META.track('Contact', { method: 'whatsapp' });
      });
    }
  }

  /* ========================================================================
     1. Homepage Controller
     ======================================================================== */
  function initHomePage() {
    var t = window.BYSHORA_I18N.t;
    var root = $('#pageRoot');
    if (!root) return;

    var bestSellers = window.BYSHORA_PRODUCTS
      .slice()
      .sort(function (a, b) { return a.bestSellerRank - b.bestSellerRank; })
      .slice(0, 8);

    root.innerHTML =
      '<section class="hero-slideshow" aria-label="Featured Perfumes">' +
      '<div class="hero-slides">' +
      '<div class="hero-slide active">' +
      '<img src="assets/images/perfume-sauvage-elixir.jpg" alt="Sauvage Elixir - By Shora">' +
      '<div class="hero-cta-wrap">' +
      '<h1 class="hero-caption">' + t('hero1Title') + '</h1>' +
      '<a href="product.html?id=sauvage-elixir" class="btn-hero-outline">' + t('heroCta') + '</a>' +
      '</div>' +
      '</div>' +
      '<div class="hero-slide">' +
      '<img src="assets/images/perfume-al-thaer.jpg" alt="Al-Tha\'er - By Shora">' +
      '<div class="hero-cta-wrap">' +
      '<h2 class="hero-caption">' + t('hero2Title') + '</h2>' +
      '<a href="product.html?id=al-thaer" class="btn-hero-outline">' + t('heroCta') + '</a>' +
      '</div>' +
      '</div>' +
      '<div class="hero-slide">' +
      '<img src="assets/images/perfume-oajan.jpg" alt="Oajan - By Shora">' +
      '<div class="hero-cta-wrap">' +
      '<h2 class="hero-caption">' + t('hero3Title') + '</h2>' +
      '<a href="product.html?id=oajan" class="btn-hero-outline">' + t('heroCta') + '</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="hero-controls">' +
      '<button type="button" class="hero-ctrl-btn" id="heroPrev" aria-label="Previous">‹</button>' +
      '<div class="hero-dots" id="heroDots">' +
      '<button type="button" class="hero-dot active" data-slide="0" aria-label="Slide 1"></button>' +
      '<button type="button" class="hero-dot" data-slide="1" aria-label="Slide 2"></button>' +
      '<button type="button" class="hero-dot" data-slide="2" aria-label="Slide 3"></button>' +
      '</div>' +
      '<button type="button" class="hero-ctrl-btn" id="heroNext" aria-label="Next">›</button>' +
      '<button type="button" class="hero-ctrl-btn" id="heroPause" aria-label="Pause">❚❚</button>' +
      '</div>' +
      '</section>' +

      '<section class="section">' +
      '<div class="container">' +
      '<div class="category-strip">' +
      '<a href="collections.html" class="category-pill active">' + t('navAll') + '</a>' +
      '<a href="collections.html?cat=men" class="category-pill">' + t('navMen') + '</a>' +
      '<a href="collections.html?cat=women" class="category-pill">' + t('navWomen') + '</a>' +
      '<a href="collections.html?cat=best" class="category-pill">' + t('navBest') + '</a>' +
      '</div>' +
      '<div class="section-header">' +
      '<h2 class="section-title">' + t('featuredTitle') + '</h2>' +
      '<a href="collections.html" class="view-all-link">' + t('viewAll') + '</a>' +
      '</div>' +
      '<div class="product-grid">' +
      bestSellers.map(renderProductCard).join('') +
      '</div>' +
      '</div>' +
      '</section>' +

      '<section class="bundle-banner">' +
      '<div class="container bundle-banner-inner">' +
      '<div style="max-width:640px;">' +
      '<span class="bundle-pill">' + t('bundleBannerBadge') + '</span>' +
      '<h2 style="font-size:clamp(1.4rem,2.4vw,2rem);font-weight:500;">' + t('bundleBannerTitle') + '</h2>' +
      '</div>' +
      '<a href="collections.html" class="btn-primary">' + t('shopBundles') + '</a>' +
      '</div>' +
      '</section>' +

      '<section class="section">' +
      '<div class="container">' +
      '<div class="trust-grid">' +
      '<div class="trust-item"><h3>' + t('trust2Title') + '</h3><p>' + t('trust2Desc') + '</p></div>' +
      '<div class="trust-item"><h3>' + t('trust4Title') + '</h3><p>' + t('trust4Desc') + '</p></div>' +
      '</div>' +
      '</div>' +
      '</section>';

    initHeroSlider();
  }

  function initHeroSlider() {
    var slides = $$('.hero-slide');
    var dots = $$('.hero-dot');
    if (slides.length < 2) return;
    var idx = 0;
    var paused = false;

    function go(nextIdx) {
      idx = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    }

    clearInterval(window._heroTimer);
    window._heroTimer = setInterval(function () {
      if (!paused) go(idx + 1);
    }, 5200);

    $('#heroPrev').addEventListener('click', function () { go(idx - 1); });
    $('#heroNext').addEventListener('click', function () { go(idx + 1); });
    $('#heroPause').addEventListener('click', function () {
      paused = !paused;
      $('#heroPause').textContent = paused ? '▶' : '❚❚';
    });
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        go(parseInt(d.getAttribute('data-slide'), 10));
      });
    });
  }

  /* ========================================================================
     2. Collections Page Controller (Matches /en/collections/all-products)
     ======================================================================== */
  function initCollectionsPage() {
    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var root = $('#pageRoot');
    if (!root) return;

    var cat = getParam('cat') || '';
    var catTitles = {
      men: t('navMen'),
      women: t('navWomen'),
      best: t('navBest')
    };
    var pageTitle = catTitles[cat] || t('allProductsTitle');

    var pillsHtml =
      '<div class="category-strip">' +
      '<a href="collections.html" class="category-pill' + (!cat ? ' active' : '') + '">' + t('navAll') + '</a>' +
      '<a href="collections.html?cat=men" class="category-pill' + (cat === 'men' ? ' active' : '') + '">' + t('navMen') + '</a>' +
      '<a href="collections.html?cat=women" class="category-pill' + (cat === 'women' ? ' active' : '') + '">' + t('navWomen') + '</a>' +
      '<a href="collections.html?cat=best" class="category-pill' + (cat === 'best' ? ' active' : '') + '">' + t('navBest') + '</a>' +
      '</div>';

    if (cat === 'women') {
      root.innerHTML =
        '<div class="container">' +
        '<div class="page-title-header"><h1>' + pageTitle + '</h1></div>' +
        pillsHtml +
        '<div class="coming-soon-wrap">' +
        '<div class="coming-soon-media">' +
        '<img src="assets/images/bottle-hq.jpeg" alt="' + pageTitle + '">' +
        '<div class="coming-soon-overlay">' +
        '<span class="coming-soon-badge">' + (lang === 'ar' ? 'قريباً' : 'Coming Soon') + '</span>' +
        '</div>' +
        '</div>' +
        '<a href="collections.html?cat=men" class="btn-primary">' + t('navMen') + '</a>' +
        '</div>' +
        '</div>';
      return;
    }

    root.innerHTML =
      '<div class="container">' +
      '<div class="page-title-header"><h1>' + pageTitle + '</h1></div>' +
      pillsHtml +
      '<div class="facets-toolbar">' +
      '<div class="facets-group">' +
      '<label class="facet-label">' + t('filterAvailability') + ' ' +
      '<select id="availFilter" class="facet-select">' +
      '<option value="all">' + t('filterAll') + '</option>' +
      '<option value="in">' + t('filterInStock') + '</option>' +
      '<option value="out">' + t('filterOutStock') + '</option>' +
      '</select></label>' +
      '<label class="facet-label">' + t('filterPrice') + ' ' +
      '<select id="priceFilter" class="facet-select">' +
      '<option value="all">' + t('priceAll') + '</option>' +
      '<option value="under800">' + t('priceUnder800') + '</option>' +
      '<option value="800to1100">' + t('price800to1100') + '</option>' +
      '<option value="above1100">' + t('priceAbove1100') + '</option>' +
      '</select></label>' +
      '</div>' +
      '<div class="facets-group">' +
      '<label class="facet-label">' + t('sortBy') + ' ' +
      '<select id="sortSelect" class="facet-select">' +
      '<option value="best">' + t('sortBest') + '</option>' +
      '<option value="price-asc">' + t('sortPriceAsc') + '</option>' +
      '<option value="price-desc">' + t('sortPriceDesc') + '</option>' +
      '<option value="newest">' + t('sortNewest') + '</option>' +
      '</select></label>' +
      '<span class="product-count-label" id="collectionCount"></span>' +
      '</div>' +
      '</div>' +
      '<div class="product-grid" id="collectionGrid" style="padding-bottom:48px;"></div>' +
      '</div>';

    function applyFilters() {
      var avail = $('#availFilter').value;
      var priceBand = $('#priceFilter').value;
      var sort = $('#sortSelect').value;

      var items = window.BYSHORA_PRODUCTS.filter(function (p) {
        if (cat && p.subcategories.indexOf(cat) === -1 && p.category !== cat) return false;
        if (avail === 'in' && !p.inStock) return false;
        if (avail === 'out' && p.inStock) return false;
        if (priceBand === 'under800' && p.price !== 400) return false;
        if (priceBand === '800to1100' && p.price !== 450) return false;
        if (priceBand === 'above1100' && p.price < 500) return false;
        return true;
      });

      items.sort(function (a, b) {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
        return a.bestSellerRank - b.bestSellerRank;
      });

      $('#collectionCount').textContent = items.length + ' ' + t('productsCountSuffix');
      $('#collectionGrid').innerHTML = items.map(renderProductCard).join('');
      initScrollAnimations();
    }

    $('#availFilter').addEventListener('change', applyFilters);
    $('#priceFilter').addEventListener('change', applyFilters);
    $('#sortSelect').addEventListener('change', applyFilters);
    applyFilters();
  }

  /* ========================================================================
     3. Product Detail Page Controller (Matches Arij PDP + 7 Accordions)
     ======================================================================== */
  function initProductPage() {
    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var fmt = window.BYSHORA_I18N.formatEGP;
    var cfg = window.BYSHORA_CONFIG;
    var root = $('#pageRoot');
    if (!root) return;

    var pid = getParam('id') || 'velvet-oud';
    var product = window.BYSHORA_PRODUCTS.filter(function (p) { return p.id === pid; })[0] || window.BYSHORA_PRODUCTS[0];

    var title = lang === 'ar' ? product.titleAr : product.titleEn;
    var desc = lang === 'ar' ? product.descAr : product.descEn;
    var notes = lang === 'ar' ? product.notesAr : product.notesEn;
    var conc = lang === 'ar' ? product.concentrationAr : product.concentrationEn;

    var selectedSize = product.sizes[0];
    var selectedBundleQty = 1;

    function getUnitPrice() {
      return (product.sizePrices && product.sizePrices[selectedSize]) || product.price;
    }

    if (window.BYSHORA_META) {
      window.BYSHORA_META.track('ViewContent', {
        content_ids: [product.id],
        content_name: product.titleEn,
        content_type: 'product',
        value: getUnitPrice(),
        currency: 'EGP'
      });
    }

    var galleryImgs = product.gallery && product.gallery.length ? product.gallery : [product.image];
    var thumbsHtml = galleryImgs.slice(1).map(function (src) {
      return '<div class="pdp-gallery-thumb" data-swap-src="' + src + '"><img src="' + src + '" alt="' + title + '"></div>';
    }).join('');

    var shippingRows = cfg.governorates.map(function (g) {
      return '<tr><td>' + (lang === 'ar' ? g.nameAr : g.nameEn) + '</td><td>' + fmt(g.fee) + '</td><td>' + (lang === 'ar' ? g.etaAr : g.etaEn) + '</td></tr>';
    }).join('');

    var related = window.BYSHORA_PRODUCTS.filter(function (p) { return p.id !== product.id; }).slice(0, 4);

    root.innerHTML =
      '<div class="container">' +
      '<nav class="breadcrumbs">' +
      '<a href="index.html">' + (lang === 'ar' ? 'الرئيسية' : 'Home') + '</a> / ' +
      '<a href="collections.html">' + t('allProductsTitle') + '</a> / ' +
      '<span>' + title + '</span>' +
      '</nav>' +
      '<div class="pdp-layout">' +
      '<div class="pdp-gallery">' +
      '<div class="pdp-gallery-main"><img id="pdpMainImage" src="' + galleryImgs[0] + '" alt="' + title + '"></div>' +
      thumbsHtml +
      '</div>' +
      '<div class="pdp-info">' +
      '<div class="pdp-overline">' + cfg.brandNameEn + '</div>' +
      '<h1 class="pdp-title">' + title + '</h1>' +
      '<div class="pdp-price-row">' +
      '<span class="pdp-price" id="pdpPriceDisplay">' + fmt(getUnitPrice()) + '</span>' +
      (!product.inStock ? '<span class="badge-soldout" style="position:static;">' + t('soldOut') + '</span>' : '') +
      '</div>' +

      '<div class="bundle-selector">' +
      '<span class="field-label">' + t('chooseQty') + '</span>' +
      '<div class="bundle-options">' +
      '<button type="button" class="bundle-option active" data-bundle-qty="1">' +
      '<div class="bundle-option-top"><span>' + t('oneBottle') + '</span></div>' +
      '<div class="bundle-option-sub" id="bundle1Price">' + fmt(getUnitPrice()) + '</div>' +
      '</button>' +
      '<button type="button" class="bundle-option" data-bundle-qty="2">' +
      '<div class="bundle-option-top"><span>' + t('twoBottles') + '</span><span class="save-pill">' + t('save10') + '</span></div>' +
      '<div class="bundle-option-sub" id="bundle2Price">' + fmt(Math.round(getUnitPrice() * 2 * 0.9)) + '</div>' +
      '</button>' +
      '</div>' +
      '</div>' +

      '<div style="margin-bottom:18px;">' +
      '<span class="field-label">' + t('chooseSize') + '</span>' +
      '<div class="variant-pills">' +
      product.sizes.map(function (sz, i) {
        return '<button type="button" class="variant-pill' + (i === 0 ? ' active' : '') + '" data-size-opt="' + sz + '">' + sz + '</button>';
      }).join('') +
      '</div>' +
      '</div>' +

      '<div class="pdp-cta-stack">' +
      '<button type="button" class="btn-outline btn-full" id="pdpAddToCart"' + (!product.inStock ? ' disabled' : '') + '>' + (product.inStock ? t('addToCart') : t('soldOut')) + '</button>' +
      '<button type="button" class="btn-primary btn-full" id="pdpBuyNow"' + (!product.inStock ? ' disabled' : '') + '>' + t('buyNow') + '</button>' +
      '</div>' +

      '<p class="pdp-description">' + desc + '</p>' +

      '<div class="accordions">' +
      renderAccordion(t('accNotes'), '<div class="notes-list"><div><strong>' + t('topNotes') + ':</strong> ' + notes.top + '</div><div><strong>' + t('heartNotes') + ':</strong> ' + notes.heart + '</div><div><strong>' + t('baseNotes') + ':</strong> ' + notes.base + '</div></div>', true) +
      renderAccordion(t('accLongevity'), conc, false) +
      renderAccordion(t('accBottle'), lang === 'ar' ? 'زجاج سميك عالي الجودة بغطاء محكم وبوكس هدايا أنيق + عينة مجانية 2 مل للتجربة.' : 'Heavy-wall glass flacon with magnetic cap, rigid gift box, and a complimentary 2ml tester vial.', false) +
      renderAccordion(t('accShipping'), '<table class="shipping-mini-table">' + shippingRows + '</table>', false) +
      renderAccordion(t('accReturns'), lang === 'ar' ? 'استرجاع أو استبدال مجاني خلال 14 يوماً بشرط عدم فتح غلاف الزجاجة الأساسية وتجربة العينة المجانية أولاً. استرداد الدفع عند الاستلام عبر إنستاباي أو المحافظ الإلكترونية خلال 48 ساعة.' : '14-day return or exchange using the included complimentary sample vial while keeping the main bottle sealed. COD refunds via InstaPay/e-wallets within 48h.', false) +
      renderAccordion(t('accUsage'), lang === 'ar' ? 'يرش على نقاط النبض (المعصم وخلف الأذن) من مسافة 15 سم بدون فرك، ويحفظ في مكان بارد بعيداً عن الشمس المباشرة.' : 'Spray onto pulse points from 15cm without rubbing. Store in a cool, dry place away from direct sunlight.', false) +
      renderAccordion(t('accWarranty'), lang === 'ar' ? 'ضمان 90 يوماً على البخاخ وأصالة وثبات العطر — تواصل معنا عبر واتساب في أي وقت.' : '90-day atomizer and quality warranty — reach our team anytime via WhatsApp.', false) +
      '</div>' +

      '<button type="button" class="share-btn" id="pdpShareBtn">↗ ' + t('shareProduct') + '</button>' +
      '</div>' +
      '</div>' +

      '<section class="section-tight" style="border-top:1px solid var(--border);padding-top:40px;">' +
      '<div class="section-header"><h2 class="section-title">' + t('youMayLike') + '</h2></div>' +
      '<div class="product-grid">' + related.map(renderProductCard).join('') + '</div>' +
      '</section>' +
      '</div>';

    function refreshPrices() {
      var unit = getUnitPrice();
      $('#pdpPriceDisplay').textContent = fmt(unit);
      $('#bundle1Price').textContent = fmt(unit);
      $('#bundle2Price').textContent = fmt(Math.round(unit * 2 * 0.9));
    }

    $$('[data-swap-src]').forEach(function (el) {
      el.addEventListener('click', function () {
        $('#pdpMainImage').src = el.getAttribute('data-swap-src');
      });
    });

    $$('[data-bundle-qty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedBundleQty = parseInt(btn.getAttribute('data-bundle-qty'), 10);
        $$('[data-bundle-qty]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });

    $$('[data-size-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedSize = btn.getAttribute('data-size-opt');
        $$('[data-size-opt]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        refreshPrices();
      });
    });

    $$('.accordion-trigger').forEach(function (trig) {
      trig.addEventListener('click', function () {
        trig.parentElement.classList.toggle('open');
      });
    });

    var addBtn = $('#pdpAddToCart');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        window.BYSHORA_CART.addItem(product.id, selectedSize, selectedBundleQty);
        window.BYSHORA_CART.openDrawer();
      });
    }

    var buyBtn = $('#pdpBuyNow');
    if (buyBtn) {
      buyBtn.addEventListener('click', function () {
        window.BYSHORA_CART.addItem(product.id, selectedSize, selectedBundleQty);
        window.location.href = 'checkout.html';
      });
    }

    $('#pdpShareBtn').addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href);
      }
      showToast(t('copiedLink'));
    });
  }

  function renderAccordion(title, bodyHtml, openByDefault) {
    return (
      '<div class="accordion-item' + (openByDefault ? ' open' : '') + '">' +
      '<button type="button" class="accordion-trigger"><span>' + title + '</span><span class="accordion-icon">+</span></button>' +
      '<div class="accordion-content">' + bodyHtml + '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     4. Full Cart Page Controller (Matches Arij Bags /cart)
     ======================================================================== */
  function initCartPage() {
    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var fmt = window.BYSHORA_I18N.formatEGP;
    var root = $('#pageRoot');
    if (!root) return;

    function draw() {
      var totals = window.BYSHORA_CART.getTotals();
      var crossSell = window.BYSHORA_PRODUCTS.filter(function (p) { return p.inStock; }).slice(0, 4);

      if (totals.items.length === 0) {
        root.innerHTML =
          '<div class="container" style="padding:56px 24px;text-align:center;">' +
          '<h1 style="font-size:2rem;font-weight:400;margin-bottom:14px;">' + t('cartTitle') + '</h1>' +
          '<p style="color:var(--ink-muted);margin-bottom:24px;">' + t('cartEmpty') + '</p>' +
          '<a href="collections.html" class="btn-primary">' + t('continueShopping') + '</a>' +
          '</div>';
        return;
      }

      var rows = totals.items.map(function (row) {
        var title = lang === 'ar' ? row.product.titleAr : row.product.titleEn;
        return (
          '<tr>' +
          '<td><div class="cart-product-cell">' +
          '<img src="' + row.product.image + '" alt="' + title + '">' +
          '<div>' +
          '<a href="product.html?id=' + row.product.id + '" style="font-weight:600;">' + title + '</a>' +
          '<div style="font-size:0.8125rem;color:var(--ink-subtle);">' + row.size + ' • ' + fmt(row.unitPrice) + '</div>' +
          '<button type="button" data-cart-remove="' + row.product.id + '" data-size="' + row.size + '" style="font-size:0.78rem;color:var(--ink-subtle);text-decoration:underline;margin-top:4px;">' + t('remove') + '</button>' +
          '</div></div></td>' +
          '<td><div class="qty-stepper">' +
          '<button type="button" data-cart-qty="-1" data-id="' + row.product.id + '" data-size="' + row.size + '">−</button>' +
          '<span>' + row.qty + '</span>' +
          '<button type="button" data-cart-qty="1" data-id="' + row.product.id + '" data-size="' + row.size + '">+</button>' +
          '</div></td>' +
          '<td style="font-family:Assistant,sans-serif;font-weight:600;direction:ltr;">' + fmt(row.lineTotal) + '</td>' +
          '</tr>'
        );
      }).join('');

      root.innerHTML =
        '<div class="container" style="padding-top:36px;">' +
        '<div class="section-header"><h1 class="section-title">' + t('cartTitle') + '</h1><a href="collections.html" class="view-all-link">' + t('continueShopping') + '</a></div>' +
        '<table class="cart-table"><thead><tr><th>' + t('colProduct') + '</th><th>' + t('colQty') + '</th><th>' + t('colTotal') + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<div class="cart-summary-box">' +
        (totals.bundleDiscount > 0 ? '<div class="discount-line"><span>' + t('bundleDiscountLabel') + '</span><span style="direction:ltr;">-' + fmt(totals.bundleDiscount) + '</span></div>' : '<p style="font-size:0.85rem;color:var(--ink-muted);margin-bottom:10px;">' + t('addOneMoreForDiscount') + '</p>') +
        '<div class="subtotal-line"><span>' + t('subtotal') + '</span><span style="font-family:Assistant,sans-serif;direction:ltr;">' + (totals.bundleDiscount > 0 ? '<span class="strike-price">' + fmt(totals.rawSubtotal) + '</span>' : '') + fmt(totals.subtotalAfterDiscounts) + '</span></div>' +
        '<p style="font-size:0.8125rem;color:var(--ink-subtle);margin-bottom:16px;">' + t('shippingCalcNote') + '</p>' +
        '<a href="checkout.html" class="btn-primary btn-full">' + t('checkoutBtn') + '</a>' +
        '</div>' +
        '<section class="section" style="border-top:1px solid var(--border);margin-top:36px;">' +
        '<h2 class="section-title" style="margin-bottom:24px;">' + t('featuredTitle') + '</h2>' +
        '<div class="product-grid">' + crossSell.map(renderProductCard).join('') + '</div>' +
        '</section>' +
        '</div>';

      $$('[data-cart-qty]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          window.BYSHORA_CART.updateQty(btn.getAttribute('data-id'), btn.getAttribute('data-size'), parseInt(btn.getAttribute('data-cart-qty'), 10));
          draw();
        });
      });
      $$('[data-cart-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          window.BYSHORA_CART.removeItem(btn.getAttribute('data-cart-remove'), btn.getAttribute('data-size'));
          draw();
        });
      });
    }

    window.BYSHORA_ON_CART_CHANGE = draw;
    draw();
  }

  /* ========================================================================
     5. One-Page Express Checkout Controller
     ======================================================================== */
  function initCheckoutPage() {
    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var fmt = window.BYSHORA_I18N.formatEGP;
    var cfg = window.BYSHORA_CONFIG;
    var root = $('#pageRoot');
    if (!root) return;

    var appliedPromo = '';
    var totals = window.BYSHORA_CART.getTotals(appliedPromo);

    if (totals.items.length === 0) {
      root.innerHTML =
        '<div class="container" style="padding:56px 24px;text-align:center;">' +
        '<h1 style="font-size:2rem;font-weight:400;margin-bottom:14px;">' + t('checkoutTitle') + '</h1>' +
        '<p style="color:var(--ink-muted);margin-bottom:24px;">' + t('cartEmpty') + '</p>' +
        '<a href="collections.html" class="btn-primary">' + t('continueShopping') + '</a>' +
        '</div>';
      return;
    }

    if (window.BYSHORA_META) {
      window.BYSHORA_META.track('InitiateCheckout', {
        content_ids: totals.items.map(function (i) { return i.product.id; }),
        value: totals.subtotalAfterDiscounts,
        currency: 'EGP',
        num_items: totals.totalQty
      });
    }

    var govOptions = cfg.governorates.map(function (g) {
      return '<option value="' + g.id + '">' + (lang === 'ar' ? g.nameAr : g.nameEn) + ' (' + fmt(g.fee) + ')</option>';
    }).join('');

    root.innerHTML =
      '<div class="container">' +
      '<div class="page-title-header"><h1>' + t('checkoutTitle') + '</h1></div>' +
      '<div class="checkout-grid">' +
      '<form class="checkout-card" id="checkoutForm">' +
      '<div class="checkout-section-title">' + t('contactTitle') + '</div>' +
      '<div class="form-grid">' +
      '<div class="form-field full"><label class="field-label">' + t('fullName') + '</label><input type="text" class="form-input" id="chkName" required></div>' +
      '<div class="form-field"><label class="field-label">' + t('phoneLabel') + '</label><input type="tel" class="form-input" id="chkPhone" placeholder="010xxxxxxxx" required></div>' +
      '<div class="form-field"><label class="field-label">' + t('emailLabel') + '</label><input type="email" class="form-input" id="chkEmail" placeholder="name@example.com"></div>' +
      '</div>' +

      '<div class="checkout-section-title">' + t('deliveryTitle') + '</div>' +
      '<div class="form-field"><label class="field-label">' + t('governorateLabel') + '</label><select class="form-input" id="chkGov">' + govOptions + '</select></div>' +
      '<div class="form-field"><label class="field-label">' + t('addressLabel') + '</label><input type="text" class="form-input" id="chkAddress" required></div>' +
      '<div class="form-field"><label class="field-label">' + t('notesLabel') + '</label><input type="text" class="form-input" id="chkNotes"></div>' +

      '<div class="checkout-section-title">' + t('paymentTitle') + '</div>' +
      '<label class="payment-option selected" data-pay-opt="cod">' +
      '<div><strong>' + t('payCod') + '</strong><div style="font-size:0.8125rem;color:var(--ink-subtle);">' + t('payCodSub') + '</div></div>' +
      '<input type="radio" name="payMethod" value="cod" checked>' +
      '</label>' +
      '<label class="payment-option" data-pay-opt="online">' +
      '<div><strong>' + t('payOnline') + '</strong><div style="font-size:0.8125rem;color:var(--ink-subtle);">' + t('payOnlineSub') + '</div></div>' +
      '<div class="payment-badges"><span class="pay-tag">VISA</span><span class="pay-tag">MEEZA</span><span class="pay-tag">INSTAPAY</span><input type="radio" name="payMethod" value="online"></div>' +
      '</label>' +

      '<button type="submit" class="btn-primary btn-full" style="margin-top:16px;">' + t('placeOrderBtn') + '</button>' +
      '</form>' +

      '<aside class="order-summary-panel">' +
      '<h2 style="font-size:1.125rem;font-weight:700;margin-bottom:16px;">' + t('orderSummary') + '</h2>' +
      '<div id="summaryItems"></div>' +
      '<div style="display:flex;gap:8px;margin:16px 0 6px;">' +
      '<input type="text" class="form-input" id="promoInput" placeholder="' + t('discountCode') + '">' +
      '<button type="button" class="btn-outline btn-sm" id="applyPromoBtn">' + t('applyCode') + '</button>' +
      '</div>' +
      '<div id="promoFeedback" style="font-size:0.8rem;margin-bottom:12px;"></div>' +
      '<div id="summaryTotals"></div>' +
      '</aside>' +
      '</div>' +
      '</div>';

    function getShippingFee(freeShip) {
      if (freeShip) return 0;
      var govId = $('#chkGov').value;
      var found = cfg.governorates.filter(function (g) { return g.id === govId; })[0] || cfg.governorates[0];
      return found.fee;
    }

    function renderSummary() {
      var cur = window.BYSHORA_CART.getTotals(appliedPromo);
      var ship = getShippingFee(cur.freeShipping);
      var grandTotal = cur.subtotalAfterDiscounts + ship;

      $('#summaryItems').innerHTML = cur.items.map(function (row) {
        var title = lang === 'ar' ? row.product.titleAr : row.product.titleEn;
        return (
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
          '<img src="' + row.product.image + '" alt="" style="width:52px;height:52px;object-fit:cover;">' +
          '<div style="font-size:0.875rem;"><strong>' + title + '</strong><div style="color:var(--ink-subtle);">' + row.size + ' × ' + row.qty + '</div></div>' +
          '</div>' +
          '<span style="font-family:Assistant,sans-serif;font-weight:600;direction:ltr;">' + fmt(row.lineTotal) + '</span>' +
          '</div>'
        );
      }).join('');

      $('#summaryTotals').innerHTML =
        '<div style="display:grid;gap:8px;font-size:0.9rem;padding-top:10px;">' +
        '<div style="display:flex;justify-content:space-between;"><span>' + t('subtotal') + '</span><span style="direction:ltr;">' + fmt(cur.rawSubtotal) + '</span></div>' +
        (cur.bundleDiscount > 0 ? '<div class="discount-line" style="margin:0;"><span>' + t('bundleDiscountLabel') + '</span><span style="direction:ltr;">-' + fmt(cur.bundleDiscount) + '</span></div>' : '') +
        (cur.promoDiscount > 0 ? '<div class="discount-line" style="margin:0;"><span>' + t('promoDiscountLabel') + ' (' + cur.appliedPromo.code + ')</span><span style="direction:ltr;">-' + fmt(cur.promoDiscount) + '</span></div>' : '') +
        '<div style="display:flex;justify-content:space-between;"><span>' + t('shippingFee') + '</span><span style="direction:ltr;">' + (ship === 0 ? 'FREE' : fmt(ship)) + '</span></div>' +
        '<div class="subtotal-line" style="border-top:1px solid var(--border);padding-top:12px;margin-top:4px;"><span>' + t('totalAmount') + '</span><span style="font-family:Assistant,sans-serif;direction:ltr;">' + fmt(grandTotal) + '</span></div>' +
        '</div>';
    }

    $$('.payment-option').forEach(function (opt) {
      opt.addEventListener('click', function () {
        $$('.payment-option').forEach(function (o) { o.classList.remove('selected'); });
        opt.classList.add('selected');
      });
    });

    $('#chkGov').addEventListener('change', renderSummary);
    $('#applyPromoBtn').addEventListener('click', function () {
      appliedPromo = $('#promoInput').value.trim().toUpperCase();
      var fb = $('#promoFeedback');
      var check = window.BYSHORA_CART.getTotals(appliedPromo);
      if (fb) {
        if (check.appliedPromo) {
          fb.style.color = 'var(--green)';
          fb.textContent = '✓ ' + (lang === 'ar' ? check.appliedPromo.data.labelAr : check.appliedPromo.data.labelEn);
        } else if (appliedPromo) {
          fb.style.color = 'var(--danger)';
          fb.textContent = lang === 'ar' ? 'كود الخصم غير صحيح (جرب SHORA10 أو FB15)' : 'Invalid promo code (try SHORA10 or FB15)';
        } else {
          fb.textContent = '';
        }
      }
      renderSummary();
    });

    $('#checkoutForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = window.BYSHORA_CART.getTotals(appliedPromo);
      var ship = getShippingFee(cur.freeShipping);
      var grandTotal = cur.subtotalAfterDiscounts + ship;
      var govId = $('#chkGov').value;
      var gov = cfg.governorates.filter(function (g) { return g.id === govId; })[0] || cfg.governorates[0];
      var payMethod = $('input[name="payMethod"]:checked').value;

      var orderId = 'BS-' + Math.floor(100000 + Math.random() * 900000);
      var order = {
        orderId: orderId,
        status: 'pending',
        createdAt: new Date().toISOString(),
        customer: {
          fullName: $('#chkName').value.trim(),
          phone: $('#chkPhone').value.trim(),
          email: $('#chkEmail').value.trim(),
          city: gov.nameEn,
          cityAr: gov.nameAr,
          address: $('#chkAddress').value.trim(),
          notes: $('#chkNotes').value.trim()
        },
        paymentMethod: payMethod,
        promoCode: cur.appliedPromo ? cur.appliedPromo.code : null,
        items: cur.items.map(function (i) {
          return { id: i.product.id, title: i.product.titleEn, titleAr: i.product.titleAr, size: i.size, qty: i.qty, unitPrice: i.unitPrice };
        }),
        shipping: ship,
        total: grandTotal,
        attribution: window.BYSHORA_META ? window.BYSHORA_META.getAttribution() : {}
      };

      try {
        var orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
        orders.unshift(order);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 100)));
      } catch (err) {}

      if (window.location.protocol !== 'file:') {
        try {
          fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
          }).catch(function () {});
        } catch (err) {}
      }

      if (window.BYSHORA_META) {
        window.BYSHORA_META.track('Purchase', {
          content_ids: order.items.map(function (i) { return i.id; }),
          content_type: 'product',
          value: grandTotal,
          currency: 'EGP',
          num_items: cur.totalQty,
          order_id: orderId
        }, order.customer);
      }

      window.BYSHORA_CART.clearCart();

      var itemsTxt = order.items.map(function (i) { return i.title + ' (' + i.size + ') x' + i.qty; }).join(' | ');
      var waMsg = 'طلب جديد #' + orderId + '\nالاسم: ' + order.customer.fullName + '\nالموبايل: ' + order.customer.phone + '\nالعنوان: ' + gov.nameAr + ' - ' + order.customer.address + '\nالمنتجات: ' + itemsTxt + '\nالإجمالي: ' + fmt(grandTotal);
      var waLink = 'https://wa.me/' + encodeURIComponent(cfg.whatsappNumber) + '?text=' + encodeURIComponent(waMsg);

      root.innerHTML =
        '<div class="container" style="padding:56px 24px;max-width:640px;">' +
        '<div class="checkout-card" style="text-align:center;">' +
        '<span class="status-pill-ok" style="margin-bottom:12px;">✓ Purchase Event Tracked</span>' +
        '<h1 style="font-size:1.85rem;font-weight:500;margin-bottom:10px;">' + t('orderSuccessTitle') + '</h1>' +
        '<p style="font-weight:700;margin-bottom:8px;">' + t('orderNumberLabel') + ' ' + orderId + '</p>' +
        '<p style="color:var(--ink-muted);margin-bottom:24px;">' + t('orderSuccessMsg') + '</p>' +
        '<div style="background:var(--bg);border:1px solid var(--border);padding:16px;text-align:start;margin-bottom:22px;font-size:0.9rem;">' +
        '<div><strong>' + order.customer.fullName + '</strong> — ' + order.customer.phone + '</div>' +
        '<div style="color:var(--ink-muted);">' + (lang === 'ar' ? gov.nameAr : gov.nameEn) + ' — ' + order.customer.address + '</div>' +
        '<div style="margin-top:8px;font-weight:700;">' + t('totalAmount') + ': <span style="direction:ltr;display:inline-block;">' + fmt(grandTotal) + '</span></div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
        '<a href="' + waLink + '" target="_blank" rel="noopener" class="btn-primary btn-full" style="background:var(--whatsapp);border-color:var(--whatsapp);">' + t('confirmViaWhatsapp') + '</a>' +
        '<a href="collections.html" class="btn-outline btn-full">' + t('continueShopping') + '</a>' +
        '</div>' +
        '</div>' +
        '</div>';
    });

    renderSummary();
  }

  /* ========================================================================
     6. Facebook & Instagram Ads Integration Hub (meta-ads.html)
     ======================================================================== */
  function initMetaAdsPage() {
    var root = $('#pageRoot');
    if (!root) return;
    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var isAr = lang === 'ar';
    var cfg = window.BYSHORA_CONFIG;

    var baseOrigin = window.location.protocol === 'file:' ? 'https://by-shora.vercel.app' : window.location.origin;
    var catalogXmlUrl = baseOrigin + '/catalog.xml';
    var catalogCsvUrl = baseOrigin + '/catalog.csv';
    var logs = window.BYSHORA_META ? window.BYSHORA_META.getLogs() : [];
    var orders = [];
    try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch (e) {}

    root.innerHTML =
      '<div class="container" style="padding:36px 24px 60px;">' +
      '<div style="margin-bottom:28px;">' +
      '<span class="bundle-pill">Facebook & Instagram Ads Ready</span>' +
      '<h1 style="font-size:2rem;font-weight:500;margin-bottom:8px;">' + (isAr ? 'مركز ربط إعلانات فيسبوك وإنستجرام (Meta Pixel + Catalog)' : 'Facebook & Instagram Ads Integration Hub') + '</h1>' +
      '<p style="color:var(--ink-muted);">' + (isAr ? 'اربط متجرك مباشرة بمدير إعلانات ميتا لتتبع المبيعات تلقائياً وعرض منتجاتك في إعلانات الكتالوج الديناميكية ومتجر إنستجرام.' : 'Connect Meta Pixel, Conversions API, and your live Product Catalog XML/CSV feed to run Dynamic Product Ads & Instagram Shopping.') + '</p>' +
      '</div>' +

      '<div class="meta-grid">' +
      '<div class="meta-panel">' +
      '<h2 style="font-size:1.15rem;font-weight:700;margin-bottom:14px;">' + (isAr ? '1. إعدادات Meta Pixel وواتساب' : '1. Meta Pixel & Store Settings') + '</h2>' +
      '<form id="metaConfigForm">' +
      '<div class="form-field"><label class="field-label">Meta Pixel ID</label><input class="form-input" id="cfgPixelId" placeholder="e.g. 1234567890123456" value="' + (cfg.metaPixelId || '') + '"></div>' +
      '<div class="form-field"><label class="field-label">Meta Domain Verification Code (اختياري)</label><input class="form-input" id="cfgDomainVer" placeholder="meta tag content string" value="' + (cfg.metaDomainVerification || '') + '"></div>' +
      '<div class="form-field"><label class="field-label">' + (isAr ? 'رقم الواتساب (بصيغة دولية بدون +)' : 'WhatsApp Number (without +)') + '</label><input class="form-input" id="cfgWa" value="' + (cfg.whatsappNumber || '') + '"></div>' +
      '<label style="display:flex;align-items:center;gap:8px;font-size:0.875rem;margin-bottom:14px;"><input type="checkbox" id="cfgCapi"' + (cfg.enableCapiRelay ? ' checked' : '') + '> ' + (isAr ? 'تفعيل إرسال أحداث Conversions API عبر /api/meta-capi (بعد الرفع على الاستضافة)' : 'Enable server-side Conversions API relay (/api/meta-capi)') + '</label>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '<button type="submit" class="btn-primary btn-sm">' + (isAr ? 'حفظ الإعدادات وتجربة البيكسل' : 'Save & Test Pixel') + '</button>' +
      '<button type="button" class="btn-outline btn-sm" id="fireTestPurchase">' + (isAr ? 'اختبار حدث Purchase' : 'Simulate Purchase Event') + '</button>' +
      '</div>' +
      '</form>' +
      '</div>' +

      '<div class="meta-panel">' +
      '<h2 style="font-size:1.15rem;font-weight:700;margin-bottom:14px;">' + (isAr ? '2. رابط كتالوج المنتجات لإعلانات فيسبوك وإنستجرام' : '2. Meta Commerce Manager Product Feeds') + '</h2>' +
      '<p style="font-size:0.875rem;color:var(--ink-muted);margin-bottom:10px;">' + (isAr ? 'استخدم الروابط دي جوه Meta Commerce Manager ← Add Products ← Data Feed لربط كل العطور بالأسعار والصور:' : 'Paste these feed URLs into Meta Commerce Manager → Catalog → Data Feeds:') + '</p>' +
      '<div class="field-label">XML RSS Feed (Dynamic Ads):</div>' +
      '<div class="code-box">' + catalogXmlUrl + '</div>' +
      '<div class="field-label">CSV Feed (Bulk Upload):</div>' +
      '<div class="code-box">' + catalogCsvUrl + '</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">' +
      '<a href="catalog.xml" target="_blank" class="btn-outline btn-sm">فتح catalog.xml</a>' +
      '<a href="catalog.csv" target="_blank" class="btn-outline btn-sm">تحميل catalog.csv</a>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="meta-grid">' +
      '<div class="meta-panel">' +
      '<h2 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">' + (isAr ? '3. منشئ روابط الإعلانات (UTM Builder)' : '3. Facebook & Instagram Ad Link Builder (UTM)') + '</h2>' +
      '<div class="form-grid">' +
      '<div class="form-field"><label class="field-label">Platform (utm_source)</label><select class="form-input" id="utmSource"><option value="facebook">Facebook Ads</option><option value="instagram">Instagram Ads</option></select></div>' +
      '<div class="form-field"><label class="field-label">Campaign Name</label><input class="form-input" id="utmCamp" value="velvet_oud_egypt"></div>' +
      '</div>' +
      '<div class="form-field"><label class="field-label">' + (isAr ? 'الصفحة المستهدفة' : 'Landing Page') + '</label><select class="form-input" id="utmTarget">' +
      window.BYSHORA_PRODUCTS.map(function (p) { return '<option value="product.html?id=' + p.id + '">' + p.titleAr + ' (' + p.titleEn + ')</option>'; }).join('') +
      '<option value="collections.html">' + t('allProductsTitle') + '</option>' +
      '</select></div>' +
      '<div class="code-box" id="utmResultBox"></div>' +
      '<button type="button" class="btn-outline btn-sm" id="copyUtmBtn">' + (isAr ? 'نسخ رابط الإعلان' : 'Copy Ad URL') + '</button>' +
      '</div>' +

      '<div class="meta-panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
      '<h2 style="font-size:1.15rem;font-weight:700;">' + (isAr ? '4. سجل أحداث البيكسل المباشر' : '4. Live Meta Pixel Event Monitor') + '</h2>' +
      '<button type="button" class="btn-outline btn-sm" id="clearLogsBtn">' + (isAr ? 'مسح' : 'Clear') + '</button>' +
      '</div>' +
      '<div class="event-log-list">' +
      (logs.length ? logs.map(function (l) {
        return '<div class="event-log-row"><div><strong>' + l.eventName + '</strong> <span style="color:var(--ink-subtle);">(' + l.page + ')</span><div style="font-size:0.74rem;color:var(--ink-subtle);direction:ltr;">' + JSON.stringify(l.payload) + '</div></div><span class="status-pill-ok">' + (l.pixelConfigured ? 'LIVE' : 'READY') + '</span></div>';
      }).join('') : '<div style="padding:16px;color:var(--ink-subtle);">No events logged yet.</div>') +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="meta-panel">' +
      '<h2 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">' + (isAr ? '5. الطلبات المسجلة ومصدر الإعلان (Orders & Ad Attribution)' : '5. Recent Orders & Ad Attribution') + '</h2>' +
      (orders.length ? '<table class="cart-table"><thead><tr><th>Order</th><th>Customer</th><th>Governorate</th><th>Total</th><th>Ad Source</th></tr></thead><tbody>' +
      orders.map(function (o) {
        var src = (o.attribution && o.attribution.utm_source) ? (o.attribution.utm_source + ' / ' + (o.attribution.utm_campaign || '-')) : 'Direct';
        return '<tr><td><strong>' + o.orderId + '</strong></td><td>' + o.customer.fullName + '<br><small>' + o.customer.phone + '</small></td><td>' + o.customer.city + '</td><td style="direction:ltr;">' + window.BYSHORA_I18N.formatEGP(o.total) + '</td><td>' + src + '</td></tr>';
      }).join('') +
      '</tbody></table>' : '<p style="color:var(--ink-subtle);">' + (isAr ? 'لا توجد طلبات تجريبية بعد — جرب عمل طلب من صفحة المنتج لترى تتبع الطلب ومصدر الإعلان هنا.' : 'No test orders yet — complete a checkout flow to inspect order attribution here.') + '</p>') +
      '</div>' +
      '</div>';

    function updateUtm() {
      var target = $('#utmTarget').value;
      var sep = target.indexOf('?') === -1 ? '?' : '&';
      var url = baseOrigin + '/' + target + sep + 'utm_source=' + encodeURIComponent($('#utmSource').value) + '&utm_medium=paid_social&utm_campaign=' + encodeURIComponent($('#utmCamp').value || 'launch');
      $('#utmResultBox').textContent = url;
    }

    $('#utmSource').addEventListener('change', updateUtm);
    $('#utmCamp').addEventListener('input', updateUtm);
    $('#utmTarget').addEventListener('change', updateUtm);
    updateUtm();

    $('#copyUtmBtn').addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText($('#utmResultBox').textContent);
      showToast(isAr ? 'تم نسخ رابط الإعلان' : 'Ad URL copied');
    });

    $('#metaConfigForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var nextCfg = {
        metaPixelId: $('#cfgPixelId').value.trim(),
        metaDomainVerification: $('#cfgDomainVer').value.trim(),
        whatsappNumber: $('#cfgWa').value.trim(),
        enableCapiRelay: $('#cfgCapi').checked
      };
      localStorage.setItem('byshora_meta_config', JSON.stringify(nextCfg));
      window.BYSHORA_CONFIG.metaPixelId = nextCfg.metaPixelId;
      window.BYSHORA_CONFIG.metaDomainVerification = nextCfg.metaDomainVerification;
      window.BYSHORA_CONFIG.whatsappNumber = nextCfg.whatsappNumber;
      window.BYSHORA_CONFIG.enableCapiRelay = nextCfg.enableCapiRelay;
      if (window.BYSHORA_META) window.BYSHORA_META.track('PageView');
      showToast(isAr ? 'تم حفظ الإعدادات!' : 'Settings saved!');
      initMetaAdsPage();
    });

    $('#fireTestPurchase').addEventListener('click', function () {
      if (window.BYSHORA_META) {
        window.BYSHORA_META.track('Purchase', {
          content_ids: ['al-thaer'],
          content_type: 'product',
          value: 400,
          currency: 'EGP',
          num_items: 1
        });
      }
      initMetaAdsPage();
    });

    $('#clearLogsBtn').addEventListener('click', function () {
      if (window.BYSHORA_META) window.BYSHORA_META.clearLogs();
      initMetaAdsPage();
    });
  }

  function initScrollAnimations() {
    var targets = $$('.product-card, .bundle-banner, .trust-item, .section-header, .pdp-gallery, .pdp-info, .coming-soon-wrap');
    if (!targets.length) return;

    targets.forEach(function (el, idx) {
      el.classList.add('reveal-up');
      if (el.classList.contains('product-card')) {
        el.style.transitionDelay = ((idx % 4) * 70) + 'ms';
      }
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach(function (el) { io.observe(el); });
  }

  function initCurrentPage() {
    renderChrome();
    var page = document.body.getAttribute('data-page') || 'home';
    if (page === 'home') initHomePage();
    else if (page === 'collections') initCollectionsPage();
    else if (page === 'product') initProductPage();
    else if (page === 'cart') initCartPage();
    else if (page === 'checkout') initCheckoutPage();
    else if (page === 'meta-ads') initMetaAdsPage();
    initScrollAnimations();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCurrentPage();
    if (window.BYSHORA_META) {
      window.BYSHORA_META.track('PageView');
    }
  });
})(window, document);
