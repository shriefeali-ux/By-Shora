/**
 * By Shora — Serverless Orders & Instant Notification API (Vercel)
 *
 * Environment Variables (Vercel -> Project Settings -> Environment Variables):
 *   ADMIN_PIN            = Secret PIN to unlock /admin.html (defaults to "2026")
 *   KV_REST_API_URL      = Upstash Redis / Vercel KV REST URL (for cloud order storage across all devices)
 *   KV_REST_API_TOKEN    = Upstash Redis / Vercel KV REST Token
 *   TELEGRAM_BOT_TOKEN   = Bot token from @BotFather (for instant automatic order alerts on your phone)
 *   TELEGRAM_CHAT_ID     = Your Telegram chat ID (from @userinfobot)
 *   ORDER_WEBHOOK_URL    = Optional webhook URL (Google Sheets Apps Script / Make / Zapier / CallMeBot)
 */

const ORDERS_KEY = 'byshora:orders';

function json(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function getKvConfig() {
  let url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  let token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';

  if (!url || !token) {
    for (const key of Object.keys(process.env)) {
      if (key.endsWith('_REST_API_URL') && process.env[key]) {
        const prefix = key.slice(0, -'_REST_API_URL'.length);
        const tokKey = `${prefix}_REST_API_TOKEN`;
        if (process.env[tokKey]) {
          url = process.env[key];
          token = process.env[tokKey];
          break;
        }
      }
    }
  }

  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

async function kvGetOrders(kv) {
  const r = await fetch(`${kv.url}/get/${encodeURIComponent(ORDERS_KEY)}`, {
    headers: { Authorization: `Bearer ${kv.token}` }
  });
  const data = await r.json();
  if (!data || !data.result) return [];
  try {
    return typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
  } catch (e) {
    return [];
  }
}

async function kvSaveOrders(kv, orders) {
  const payload = JSON.stringify(orders.slice(0, 300));
  const r = await fetch(`${kv.url}/set/${encodeURIComponent(ORDERS_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${kv.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  return r.ok;
}

function formatOrderMessage(order) {
  const c = order.customer || {};
  const items = (order.items || [])
    .map((i) => `• ${i.titleAr || i.title} (${i.size}) × ${i.qty} = ${i.unitPrice * i.qty} EGP`)
    .join('\n');
  const pay = order.paymentMethod === 'online' ? 'دفع إلكتروني / إنستاباي' : 'الدفع عند الاستلام';

  return (
    `🛍️ طلب جديد — By Shora\n` +
    `رقم الطلب: #${order.orderId}\n` +
    `━━━━━━━━━━━━━━\n` +
    `👤 الاسم: ${c.fullName || '-'}\n` +
    `📱 الموبايل: ${c.phone || '-'}\n` +
    `📍 المحافظة: ${c.cityAr || c.city || '-'}\n` +
    `🏠 العنوان: ${c.address || '-'}\n` +
    (c.notes ? `📝 ملاحظات: ${c.notes}\n` : '') +
    `💳 الدفع: ${pay}\n` +
    `━━━━━━━━━━━━━━\n` +
    `${items}\n` +
    `🚚 الشحن: ${order.shipping || 0} EGP\n` +
    `💰 الإجمالي النهائي: ${order.total || 0} EGP`
  );
}

async function sendTelegramAlert(order) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return { sent: false, reason: 'not_configured' };

  const text = formatOrderMessage(order);
  const r = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text })
  });
  return { sent: r.ok };
}

async function sendWebhookAlert(order) {
  const hook = process.env.ORDER_WEBHOOK_URL;
  if (!hook) return { sent: false };
  const r = await fetch(hook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...order,
      formattedMessage: formatOrderMessage(order)
    })
  });
  return { sent: r.ok };
}

function isAuthorized(req) {
  const expected = process.env.ADMIN_PIN || '2026';
  const provided = req.headers['x-admin-pin'] || '';
  return String(provided) === String(expected);
}

module.exports = async function handler(req, res) {
  const kv = getKvConfig();

  if (req.method === 'POST') {
    try {
      const order = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      if (!order.orderId || !order.customer || !order.customer.phone) {
        return json(res, 400, { ok: false, error: 'Invalid order payload' });
      }
      order.status = order.status || 'pending';

      let savedToCloud = false;
      if (kv) {
        const list = await kvGetOrders(kv);
        list.unshift(order);
        savedToCloud = await kvSaveOrders(kv, list);
      }

      const [tg, hook] = await Promise.all([
        sendTelegramAlert(order).catch(() => ({ sent: false })),
        sendWebhookAlert(order).catch(() => ({ sent: false }))
      ]);

      return json(res, 200, {
        ok: true,
        cloudEnabled: Boolean(kv),
        savedToCloud,
        telegramSent: tg.sent,
        webhookSent: hook.sent
      });
    } catch (err) {
      return json(res, 500, { ok: false, error: err.message });
    }
  }

  if (req.method === 'GET') {
    if (!isAuthorized(req)) {
      return json(res, 401, { ok: false, error: 'Unauthorized' });
    }
    if (!kv) {
      return json(res, 200, { ok: true, cloudEnabled: false, orders: [] });
    }
    const orders = await kvGetOrders(kv);
    return json(res, 200, { ok: true, cloudEnabled: true, orders });
  }

  if (req.method === 'PATCH') {
    if (!isAuthorized(req)) {
      return json(res, 401, { ok: false, error: 'Unauthorized' });
    }
    if (!kv) {
      return json(res, 200, { ok: true, cloudEnabled: false });
    }
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const orders = await kvGetOrders(kv);
      const updated = orders.map((o) =>
        o.orderId === body.orderId ? { ...o, status: body.status } : o
      );
      await kvSaveOrders(kv, updated);
      return json(res, 200, { ok: true, cloudEnabled: true });
    } catch (err) {
      return json(res, 500, { ok: false, error: err.message });
    }
  }

  return json(res, 405, { ok: false, error: 'Method Not Allowed' });
};
