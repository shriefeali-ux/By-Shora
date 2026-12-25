/**
 * Meta Conversions API (CAPI) Serverless Endpoint
 * Works out-of-the-box on Vercel (/api/meta-capi) or Netlify Functions.
 *
 * Required Environment Variables on your hosting provider:
 *   META_PIXEL_ID        = Your Meta Pixel ID
 *   META_CAPI_TOKEN      = Your Conversions API Access Token (from Meta Events Manager)
 *   META_TEST_EVENT_CODE = (Optional) Test Event Code from Events Manager -> Test Events
 */
const crypto = require('crypto');

function sha256(value) {
  if (!value) return undefined;
  return crypto
    .createHash('sha256')
    .update(String(value).trim().toLowerCase())
    .digest('hex');
}

function normalizeEgyptPhone(phone) {
  if (!phone) return undefined;
  const digits = String(phone).replace(/\D/g, '');
  if (digits.startsWith('01')) return '20' + digits.slice(1);
  if (digits.startsWith('20')) return digits;
  return digits;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    return;
  }

  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_TOKEN;
  const testCode = process.env.META_TEST_EVENT_CODE;

  if (!pixelId || !accessToken) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        ok: false,
        skipped: true,
        reason: 'META_PIXEL_ID or META_CAPI_TOKEN env var not set on server.'
      })
    );
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const userData = body.user_data || {};
    const attribution = body.attribution || {};

    const clientIp =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.socket?.remoteAddress;
    const userAgent = req.headers['user-agent'];

    const hashedUserData = {
      client_ip_address: clientIp,
      client_user_agent: userAgent
    };

    if (userData.phone) hashedUserData.ph = [sha256(normalizeEgyptPhone(userData.phone))];
    if (userData.email) hashedUserData.em = [sha256(userData.email)];
    if (userData.fullName) {
      const parts = String(userData.fullName).trim().split(/\s+/);
      if (parts[0]) hashedUserData.fn = [sha256(parts[0])];
      if (parts.length > 1) hashedUserData.ln = [sha256(parts.slice(1).join(' '))];
    }
    if (userData.city) hashedUserData.ct = [sha256(userData.city)];
    hashedUserData.country = [sha256('eg')];

    if (attribution.fbclid) {
      hashedUserData.fbc = `fb.1.${Date.now()}.${attribution.fbclid}`;
    }

    const payload = {
      data: [
        {
          event_name: body.event_name || 'PageView',
          event_time: Math.floor(Date.now() / 1000),
          event_id: body.event_id,
          action_source: 'website',
          event_source_url: body.event_source_url,
          user_data: hashedUserData,
          custom_data: body.custom_data || {}
        }
      ]
    };

    if (testCode) {
      payload.test_event_code = testCode;
    }

    const graphUrl = `https://graph.facebook.com/v20.0/${pixelId}/events?access_token=${encodeURIComponent(
      accessToken
    )}`;

    const fbRes = await fetch(graphUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const fbJson = await fbRes.json();
    res.statusCode = fbRes.ok ? 200 : 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: fbRes.ok, meta_response: fbJson }));
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: err.message }));
  }
};
