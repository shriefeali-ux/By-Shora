/**
 * Reactive Cart Engine + Automatic 2-Bottle 10% Bundle Discount + Slide-Out Drawer
 */
(function (window) {
  'use strict';

  var CART_KEY = 'byshora_cart_v1';

  function getItems() {
    try {
      var parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveItems(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (e) {}
    updateBadges();
  }

  function findProduct(productId) {
    var list = window.BYSHORA_PRODUCTS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === productId) return list[i];
    }
    return null;
  }

  function addItem(productId, sizeLabel, qty) {
    var product = findProduct(productId);
    if (!product || !product.inStock) return null;

    var items = getItems();
    var size = sizeLabel || (product.sizes && product.sizes[0]) || '50ml';
    var quantity = Math.max(1, parseInt(qty || 1, 10));
    var unitPrice = getSizePrice(product, size);

    var found = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].productId === productId && items[i].size === size) {
        items[i].qty += quantity;
        found = true;
        break;
      }
    }

    if (!found) {
      items.push({
        productId: product.id,
        size: size,
        qty: quantity,
        unitPrice: unitPrice
      });
    }

    saveItems(items);

    if (window.BYSHORA_META) {
      window.BYSHORA_META.track('AddToCart', {
        content_ids: [product.id],
        content_name: product.titleEn,
        content_type: 'product',
        value: unitPrice * quantity,
        currency: 'EGP',
        num_items: quantity
      });
    }

    return items;
  }

  function getSizePrice(product, size) {
    if (product.sizePrices && product.sizePrices[size]) {
      return product.sizePrices[size];
    }
    return product.price;
  }

  function updateQty(productId, size, delta) {
    var items = getItems();
    var next = [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].productId === productId && items[i].size === size) {
        var newQty = items[i].qty + delta;
        if (newQty > 0) {
          items[i].qty = newQty;
          next.push(items[i]);
        }
      } else {
        next.push(items[i]);
      }
    }
    saveItems(next);
    return next;
  }

  function removeItem(productId, size) {
    var items = getItems().filter(function (it) {
      return !(it.productId === productId && it.size === size);
    });
    saveItems(items);
    return items;
  }

  function clearCart() {
    saveItems([]);
  }

  function getTotals(promoCode) {
    var items = getItems();
    var totalQty = 0;
    var rawSubtotal = 0;
    var enriched = [];

    items.forEach(function (it) {
      var prod = findProduct(it.productId);
      if (!prod) return;
      var price = getSizePrice(prod, it.size);
      var lineTotal = price * it.qty;
      totalQty += it.qty;
      rawSubtotal += lineTotal;
      enriched.push({
        product: prod,
        size: it.size,
        qty: it.qty,
        unitPrice: price,
        lineTotal: lineTotal
      });
    });

    var cfg = window.BYSHORA_CONFIG || {};
    var bundleMin = cfg.bundleMinQty || 2;
    var bundlePct = cfg.bundleDiscountPercent || 10;
    var bundleDiscount = totalQty >= bundleMin ? Math.round(rawSubtotal * (bundlePct / 100)) : 0;
    var afterBundle = rawSubtotal - bundleDiscount;

    var promoDiscount = 0;
    var freeShipping = false;
    var appliedPromo = null;

    if (promoCode && cfg.promoCodes) {
      var codeKey = String(promoCode).trim().toUpperCase();
      var promo = cfg.promoCodes[codeKey];
      if (promo) {
        appliedPromo = { code: codeKey, data: promo };
        if (promo.type === 'percent') {
          promoDiscount = Math.round(afterBundle * (promo.value / 100));
        } else if (promo.type === 'freeship') {
          freeShipping = true;
        }
      }
    }

    return {
      items: enriched,
      totalQty: totalQty,
      rawSubtotal: rawSubtotal,
      bundleDiscount: bundleDiscount,
      promoDiscount: promoDiscount,
      freeShipping: freeShipping,
      appliedPromo: appliedPromo,
      subtotalAfterDiscounts: Math.max(0, afterBundle - promoDiscount)
    };
  }

  function updateBadges() {
    var totals = getTotals();
    var badges = document.querySelectorAll('[data-cart-badge]');
    badges.forEach(function (el) {
      el.textContent = String(totals.totalQty);
      el.classList.toggle('empty', totals.totalQty === 0);
    });
  }

  function openDrawer() {
    renderDrawer();
    var drawer = document.getElementById('cartDrawer');
    if (drawer) drawer.classList.add('open');
  }

  function closeDrawer() {
    var drawer = document.getElementById('cartDrawer');
    if (drawer) drawer.classList.remove('open');
  }

  function renderDrawer() {
    var body = document.getElementById('cartDrawerBody');
    var footer = document.getElementById('cartDrawerFooter');
    if (!body || !footer) return;

    var t = window.BYSHORA_I18N.t;
    var lang = window.BYSHORA_I18N.getLang();
    var fmt = window.BYSHORA_I18N.formatEGP;
    var totals = getTotals();

    if (totals.items.length === 0) {
      body.innerHTML =
        '<div style="text-align:center;padding:48px 16px;">' +
        '<p style="color:var(--ink-muted);margin-bottom:18px;">' + t('cartEmpty') + '</p>' +
        '<a href="collections.html" class="btn-primary btn-sm">' + t('continueShopping') + '</a>' +
        '</div>';
      footer.innerHTML = '';
      return;
    }

    var upsellBanner = '';
    if (totals.totalQty === 1) {
      upsellBanner =
        '<div style="background:var(--bg-alt);border:1px solid var(--border);padding:10px 12px;font-size:0.8125rem;margin-bottom:12px;">' +
        '<strong>' + t('save10') + ':</strong> ' + t('addOneMoreForDiscount') +
        '</div>';
    } else if (totals.bundleDiscount > 0) {
      upsellBanner =
        '<div style="background:var(--green-bg);color:var(--green);padding:10px 12px;font-size:0.8125rem;font-weight:600;margin-bottom:12px;">' +
        '✓ ' + t('bundleApplied') + ' (-' + fmt(totals.bundleDiscount) + ')' +
        '</div>';
    }

    var rowsHtml = totals.items
      .map(function (row) {
        var title = lang === 'ar' ? row.product.titleAr : row.product.titleEn;
        return (
          '<div class="cart-drawer-item">' +
          '<img src="' + row.product.image + '" alt="' + title + '">' +
          '<div style="display:flex;flex-direction:column;gap:6px;">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;">' +
          '<a href="product.html?id=' + row.product.id + '" style="font-weight:600;font-size:0.9375rem;">' + title + '</a>' +
          '<button type="button" data-drawer-remove="' + row.product.id + '" data-size="' + row.size + '" style="font-size:0.75rem;color:var(--ink-subtle);text-decoration:underline;">' + t('remove') + '</button>' +
          '</div>' +
          '<div style="font-size:0.8125rem;color:var(--ink-subtle);">' + row.size + ' • ' + fmt(row.unitPrice) + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">' +
          '<div class="qty-stepper">' +
          '<button type="button" data-drawer-qty="-1" data-id="' + row.product.id + '" data-size="' + row.size + '">−</button>' +
          '<span>' + row.qty + '</span>' +
          '<button type="button" data-drawer-qty="1" data-id="' + row.product.id + '" data-size="' + row.size + '">+</button>' +
          '</div>' +
          '<span style="font-weight:600;font-family:Assistant,sans-serif;direction:ltr;">' + fmt(row.lineTotal) + '</span>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    body.innerHTML = upsellBanner + rowsHtml;

    var discountRow = totals.bundleDiscount > 0
      ? '<div class="discount-line"><span>' + t('bundleDiscountLabel') + '</span><span style="direction:ltr;">-' + fmt(totals.bundleDiscount) + '</span></div>'
      : '';

    var strikeHtml = totals.bundleDiscount > 0
      ? '<span class="strike-price">' + fmt(totals.rawSubtotal) + '</span>'
      : '';

    footer.innerHTML =
      discountRow +
      '<div class="subtotal-line"><span>' + t('subtotal') + '</span><span style="font-family:Assistant,sans-serif;direction:ltr;">' + strikeHtml + fmt(totals.subtotalAfterDiscounts) + '</span></div>' +
      '<p style="font-size:0.78rem;color:var(--ink-subtle);margin-bottom:14px;">' + t('shippingCalcNote') + '</p>' +
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
      '<a href="checkout.html" class="btn-primary btn-full">' + t('checkoutBtn') + '</a>' +
      '<a href="cart.html" class="btn-outline btn-full btn-sm">' + t('viewCart') + '</a>' +
      '</div>';

    body.querySelectorAll('[data-drawer-qty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQty(btn.getAttribute('data-id'), btn.getAttribute('data-size'), parseInt(btn.getAttribute('data-drawer-qty'), 10));
        renderDrawer();
        if (typeof window.BYSHORA_ON_CART_CHANGE === 'function') window.BYSHORA_ON_CART_CHANGE();
      });
    });

    body.querySelectorAll('[data-drawer-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeItem(btn.getAttribute('data-drawer-remove'), btn.getAttribute('data-size'));
        renderDrawer();
        if (typeof window.BYSHORA_ON_CART_CHANGE === 'function') window.BYSHORA_ON_CART_CHANGE();
      });
    });
  }

  window.BYSHORA_CART = {
    getItems: getItems,
    addItem: addItem,
    updateQty: updateQty,
    removeItem: removeItem,
    clearCart: clearCart,
    getTotals: getTotals,
    updateBadges: updateBadges,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    renderDrawer: renderDrawer
  };
})(window);
