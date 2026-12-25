/**
 * Meta Pixel (Facebook & Instagram Ads) + UTM Attribution + Conversions API Helper
 * Automatically captures fbclid & UTM tags from FB/IG ads, fires standard Meta e-commerce events,
 * logs events locally for verification in meta-ads.html, and optionally relays to CAPI endpoint.
 */
(function (window) {
  'use strict';

  var LOG_KEY = 'byshora_pixel_event_log';
  var ATTR_KEY = 'byshora_ad_attribution';
  var pixelLoaded = false;

  function generateEventId(prefix) {
    return (prefix || 'evt') + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
  }

  function captureAttribution() {
    try {
      var params = new URLSearchParams(window.location.search);
      var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
      var found = {};
      var hasAny = false;

      keys.forEach(function (k) {
        var val = params.get(k);
        if (val) {
          found[k] = val;
          hasAny = true;
        }
      });

      if (hasAny) {
        found.landing_page = window.location.pathname + window.location.search;
        found.captured_at = new Date().toISOString();
        localStorage.setItem(ATTR_KEY, JSON.stringify(found));
      }
    } catch (e) {}
  }

  function getAttribution() {
    try {
      return JSON.parse(localStorage.getItem(ATTR_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function injectMetaVerificationTag() {
    var code = window.BYSHORA_CONFIG && window.BYSHORA_CONFIG.metaDomainVerification;
    if (!code) return;
    var existing = document.querySelector('meta[name="facebook-domain-verification"]');
    if (!existing) {
      var meta = document.createElement('meta');
      meta.name = 'facebook-domain-verification';
      meta.content = code;
      document.head.appendChild(meta);
    }
  }

  function ensurePixelLoaded() {
    var pixelId = window.BYSHORA_CONFIG && window.BYSHORA_CONFIG.metaPixelId;
    if (!pixelId || pixelLoaded) return;

    /* Standard Meta Pixel Base Snippet */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', pixelId);
    pixelLoaded = true;
  }

  function appendLog(entry) {
    try {
      var list = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      list.unshift(entry);
      if (list.length > 50) list = list.slice(0, 50);
      localStorage.setItem(LOG_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function getLogs() {
    try {
      return JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function clearLogs() {
    try {
      localStorage.removeItem(LOG_KEY);
    } catch (e) {}
  }

  function relayCapi(eventName, eventId, payload, userData) {
    var cfg = window.BYSHORA_CONFIG || {};
    if (!cfg.enableCapiRelay || !cfg.metaCapiEndpoint) return;
    if (window.location.protocol === 'file:') return;

    try {
      fetch(cfg.metaCapiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event_name: eventName,
          event_id: eventId,
          event_source_url: window.location.href,
          custom_data: payload || {},
          user_data: userData || {},
          attribution: getAttribution()
        })
      }).catch(function () {});
    } catch (e) {}
  }

  function track(eventName, payload, userData) {
    var cfg = window.BYSHORA_CONFIG || {};
    var eventId = generateEventId(eventName);
    var pixelId = cfg.metaPixelId;

    ensurePixelLoaded();

    if (pixelId && typeof window.fbq === 'function') {
      try {
        window.fbq('track', eventName, payload || {}, { eventID: eventId });
      } catch (e) {}
    }

    relayCapi(eventName, eventId, payload, userData);

    appendLog({
      eventName: eventName,
      eventId: eventId,
      pixelConfigured: Boolean(pixelId),
      pixelId: pixelId || 'DEMO_MODE',
      payload: payload || {},
      page: window.location.pathname.split('/').pop() || 'index.html',
      timestamp: new Date().toISOString()
    });

    return eventId;
  }

  captureAttribution();
  injectMetaVerificationTag();

  window.BYSHORA_META = {
    track: track,
    getLogs: getLogs,
    clearLogs: clearLogs,
    getAttribution: getAttribution
  };
})(window);
