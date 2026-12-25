/**
 * By Shora — Private Admin Orders Dashboard
 */
(function (window, document) {
  'use strict';

  var ORDERS_KEY = 'byshora_orders_v1';
  var PIN_SESSION_KEY = 'byshora_admin_pin';
  var root = document.getElementById('adminRoot');
  var logoutBtn = document.getElementById('adminLogoutBtn');

  var STATUS_LABELS = {
    pending: { ar: 'قيد المراجعة', cls: 'st-pending' },
    confirmed: { ar: 'تم التأكيد', cls: 'st-confirmed' },
    shipping: { ar: 'جاري التوصيل', cls: 'st-shipping' },
    delivered: { ar: 'تم التسليم', cls: 'st-delivered' },
    cancelled: { ar: 'ملغي', cls: 'st-cancelled' }
  };

  function getSavedPin() {
    try { return sessionStorage.getItem(PIN_SESSION_KEY) || ''; } catch (e) { return ''; }
  }

  function setSavedPin(pin) {
    try { sessionStorage.setItem(PIN_SESSION_KEY, pin); } catch (e) {}
  }

  function clearSavedPin() {
    try { sessionStorage.removeItem(PIN_SESSION_KEY); } catch (e) {}
  }

  function getLocalOrders() {
    try {
      var list = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalOrderStatus(orderId, status) {
    var list = getLocalOrders().map(function (o) {
      if (o.orderId === orderId) o.status = status;
      return o;
    });
    try { localStorage.setItem(ORDERS_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function normalizePhoneWa(phone) {
    var d = String(phone || '').replace(/\D/g, '');
    if (d.indexOf('01') === 0) return '20' + d.slice(1);
    return d;
  }

  function renderPinGate(errorMsg) {
    if (logoutBtn) logoutBtn.style.display = 'none';
    root.innerHTML =
      '<div class="pin-gate">' +
      '<h1 style="font-size:1.35rem;font-weight:600;margin-bottom:8px;">دخول الإدارة</h1>' +
      '<p style="font-size:0.875rem;color:var(--ink-muted);margin-bottom:20px;">أدخل الرقم السري لعرض الطلبات وتعديل حالتها</p>' +
      '<form id="pinForm">' +
      '<input type="password" id="pinInput" class="form-input" placeholder="الرقم السري (الافتراضي: 2026)" required style="text-align:center;margin-bottom:12px;">' +
      (errorMsg ? '<div style="color:var(--danger);font-size:0.85rem;margin-bottom:12px;">' + errorMsg + '</div>' : '') +
      '<button type="submit" class="btn-primary btn-full">دخول</button>' +
      '</form>' +
      '</div>';

    document.getElementById('pinForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var pin = document.getElementById('pinInput').value.trim();
      loadDashboard(pin);
    });
  }

  function loadDashboard(pin) {
    if (window.location.protocol === 'file:') {
      if (pin !== '2026') {
        renderPinGate('الرقم السري غير صحيح');
        return;
      }
      setSavedPin(pin);
      renderDashboard(getLocalOrders(), false, pin);
      return;
    }

    fetch('/api/orders', {
      headers: { 'x-admin-pin': pin }
    })
      .then(function (r) {
        if (r.status === 401) throw new Error('UNAUTHORIZED');
        return r.json();
      })
      .then(function (data) {
        setSavedPin(pin);
        var orders = data.cloudEnabled ? (data.orders || []) : getLocalOrders();
        renderDashboard(orders, Boolean(data.cloudEnabled), pin);
      })
      .catch(function (err) {
        if (err && err.message === 'UNAUTHORIZED') {
          clearSavedPin();
          renderPinGate('الرقم السري غير صحيح');
        } else {
          if (pin !== '2026') {
            renderPinGate('الرقم السري غير صحيح');
            return;
          }
          setSavedPin(pin);
          renderDashboard(getLocalOrders(), false, pin);
        }
      });
  }

  function renderDashboard(orders, cloudEnabled, pin) {
    if (logoutBtn) logoutBtn.style.display = 'inline-flex';
    var fmt = window.BYSHORA_I18N.formatEGP;

    var totalOrders = orders.length;
    var totalRevenue = 0;
    var pendingCount = 0;
    var deliveredCount = 0;

    orders.forEach(function (o) {
      var st = o.status || 'pending';
      if (st !== 'cancelled') totalRevenue += Number(o.total || 0);
      if (st === 'pending') pendingCount++;
      if (st === 'delivered') deliveredCount++;
    });

    root.innerHTML =
      '<div style="padding:24px 0 60px;">' +
      (!cloudEnabled
        ? '<div style="background:#FEF3C7;border:1px solid #F59E0B;padding:14px 18px;margin-bottom:18px;font-size:0.875rem;">' +
          '<strong>تنبيه مهم:</strong> الداش بورد حالياً تعرض الطلبات المحلية على هذا الجهاز فقط. لظهور طلبات كل العملاء من الموبايل وتصلك رسائل تلقائية على تليجرام، أضف متغيرات البيئة في Vercel كما هو موضح بالأسفل.' +
          '</div>'
        : '<div style="background:#DCFCE7;border:1px solid #16A34A;padding:12px 18px;margin-bottom:18px;font-size:0.875rem;color:#166534;">✓ متصل بقاعدة البيانات السحابية — يتم عرض كل طلبات العملاء لحظياً</div>') +

      '<div class="kpi-grid">' +
      '<div class="kpi-card"><div class="kpi-label">إجمالي الطلبات</div><div class="kpi-val">' + totalOrders + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">إجمالي المبيعات</div><div class="kpi-val" style="direction:ltr;">' + fmt(totalRevenue) + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">طلبات قيد المراجعة</div><div class="kpi-val">' + pendingCount + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">تم تسليمها</div><div class="kpi-val">' + deliveredCount + '</div></div>' +
      '</div>' +

      '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;align-items:center;justify-content:space-between;">' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;flex:1;">' +
      '<input type="search" id="admSearch" class="form-input" placeholder="بحث برقم الطلب، اسم العميل، أو الموبايل..." style="max-width:340px;">' +
      '<select id="admStatusFilter" class="facet-select">' +
      '<option value="all">كل الحالات</option>' +
      '<option value="pending">قيد المراجعة</option>' +
      '<option value="confirmed">تم التأكيد</option>' +
      '<option value="shipping">جاري التوصيل</option>' +
      '<option value="delivered">تم التسليم</option>' +
      '<option value="cancelled">ملغي</option>' +
      '</select>' +
      '</div>' +
      '<button type="button" id="admRefreshBtn" class="btn-outline btn-sm">تحديث الطلبات ↻</button>' +
      '</div>' +

      '<div class="admin-table-wrap">' +
      '<table class="admin-table">' +
      '<thead><tr><th>رقم الطلب</th><th>العميل</th><th>العنوان</th><th>المنتجات</th><th>الإجمالي</th><th>الحالة</th></tr></thead>' +
      '<tbody id="admTableBody"></tbody>' +
      '</table>' +
      '</div>' +

      '<details style="margin-top:28px;background:#FFFFFF;border:1px solid var(--border);padding:18px;">' +
      '<summary style="cursor:pointer;font-weight:700;">إعداد الرسائل التلقائية وربط الداش بورد من أي جهاز (خطوات Vercel)</summary>' +
      '<div style="margin-top:14px;font-size:0.875rem;line-height:1.8;color:var(--ink-muted);">' +
      '<p>عشان كل طلب يبعتلك رسالة تلقائية على موبايلك ويظهر هنا في الداش بورد مهما كان جهاز العميل:</p>' +
      '<ol style="padding-inline-start:20px;list-style:decimal;">' +
      '<li><strong>للإشعار التلقائي الفوري على تليجرام:</strong> افتح <code>@BotFather</code> على تليجرام واعمل بوت جديد وخد الـ Token، وهات الـ Chat ID بتاعك من <code>@userinfobot</code>، وضيفهم في Vercel → Settings → Environment Variables باسم <code>TELEGRAM_BOT_TOKEN</code> و<code>TELEGRAM_CHAT_ID</code>.</li>' +
      '<li><strong>لحفظ كل طلبات العملاء في الداش بورد:</strong> من Vercel → Storage اعمل قاعدة بيانات <strong>Upstash Redis (KV)</strong> مجانية واربطها بالمشروع (بتضيف تلقائياً <code>KV_REST_API_URL</code> و<code>KV_REST_API_TOKEN</code>).</li>' +
      '<li><strong>لتغيير الرقم السري للوحة:</strong> ضيف متغير <code>ADMIN_PIN</code> في Vercel بالرقم السري اللي تحبه (الافتراضي حالياً <code>2026</code>).</li>' +
      '</ol>' +
      '</div>' +
      '</details>' +
      '</div>';

    function drawRows() {
      var q = (document.getElementById('admSearch').value || '').trim().toLowerCase();
      var stFilter = document.getElementById('admStatusFilter').value;

      var filtered = orders.filter(function (o) {
        var st = o.status || 'pending';
        if (stFilter !== 'all' && st !== stFilter) return false;
        if (q) {
          var c = o.customer || {};
          var blob = ((o.orderId || '') + ' ' + (c.fullName || '') + ' ' + (c.phone || '') + ' ' + (c.cityAr || c.city || '')).toLowerCase();
          if (blob.indexOf(q) === -1) return false;
        }
        return true;
      });

      var tbody = document.getElementById('admTableBody');
      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--ink-subtle);">لا توجد طلبات مطابقة حالياً</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(function (o) {
        var c = o.customer || {};
        var st = o.status || 'pending';
        var meta = STATUS_LABELS[st] || STATUS_LABELS.pending;
        var dt = o.createdAt ? new Date(o.createdAt).toLocaleString('ar-EG') : '';
        var itemsHtml = (o.items || []).map(function (i) {
          return '<div>' + (i.titleAr || i.title) + ' (' + i.size + ') × ' + i.qty + '</div>';
        }).join('');
        var waCust = 'https://wa.me/' + encodeURIComponent(normalizePhoneWa(c.phone)) + '?text=' + encodeURIComponent('أهلاً ' + (c.fullName || '') + '، بخصوص طلبك رقم #' + o.orderId + ' من By Shora');

        return (
          '<tr>' +
          '<td><strong>#' + o.orderId + '</strong><div style="font-size:0.75rem;color:var(--ink-subtle);">' + dt + '</div></td>' +
          '<td><strong>' + (c.fullName || '-') + '</strong><div><a href="' + waCust + '" target="_blank" style="color:#15803D;text-decoration:underline;">واتساب: ' + (c.phone || '-') + '</a></div></td>' +
          '<td><div>' + (c.cityAr || c.city || '-') + '</div><div style="font-size:0.8rem;color:var(--ink-subtle);">' + (c.address || '') + '</div>' + (c.notes ? '<div style="font-size:0.75rem;color:#B45309;">ملاحظة: ' + c.notes + '</div>' : '') + '</td>' +
          '<td>' + itemsHtml + '</td>' +
          '<td style="font-weight:700;direction:ltr;">' + fmt(o.total || 0) + '</td>' +
          '<td>' +
          '<div style="margin-bottom:6px;"><span class="status-badge ' + meta.cls + '">' + meta.ar + '</span></div>' +
          '<select class="facet-select adm-status-sel" data-order-id="' + o.orderId + '" style="padding:4px 8px;font-size:0.8rem;">' +
          Object.keys(STATUS_LABELS).map(function (k) {
            return '<option value="' + k + '"' + (k === st ? ' selected' : '') + '>' + STATUS_LABELS[k].ar + '</option>';
          }).join('') +
          '</select>' +
          '</td>' +
          '</tr>'
        );
      }).join('');

      document.querySelectorAll('.adm-status-sel').forEach(function (sel) {
        sel.addEventListener('change', function () {
          var oid = sel.getAttribute('data-order-id');
          var nextStatus = sel.value;
          orders.forEach(function (o) { if (o.orderId === oid) o.status = nextStatus; });
          saveLocalOrderStatus(oid, nextStatus);
          if (cloudEnabled) {
            fetch('/api/orders', {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json', 'x-admin-pin': pin },
              body: JSON.stringify({ orderId: oid, status: nextStatus })
            }).catch(function () {});
          }
          renderDashboard(orders, cloudEnabled, pin);
        });
      });
    }

    document.getElementById('admSearch').addEventListener('input', drawRows);
    document.getElementById('admStatusFilter').addEventListener('change', drawRows);
    document.getElementById('admRefreshBtn').addEventListener('click', function () { loadDashboard(pin); });
    drawRows();
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      clearSavedPin();
      renderPinGate('');
    });
  }

  var existingPin = getSavedPin();
  if (existingPin) {
    loadDashboard(existingPin);
  } else {
    renderPinGate('');
  }
})(window, document);
