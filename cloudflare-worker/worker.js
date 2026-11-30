/**
 * Cloudflare Worker: Veilige NS Reisinformatie Proxy voor petervroon-tech.github.io/treinen
 *
 * Instellen in Cloudflare Dashboard (dash.cloudflare.com):
 * 1. Workers & Pages -> Create -> Create Worker (bijv. "treinen-ns")
 * 2. Plak dit bestand en klik "Deploy"
 * 3. Ga naar Settings -> Variables and Secrets -> Add:
 *    - Type: Secret
 *    - Name: NS_API_KEY
 *    - Value: uw persoonlijke NS API Primary Key (van apiportal.ns.nl)
 * 4. Test de Worker-URL in uw browser: u moet {"ok":true,"hasKey":true} zien.
 */

const NS_JOURNEY_URL = 'https://gateway.apiportal.ns.nl/reisinformatie-api/api/v2/journey';
const ALLOWED_ORIGINS = [
  'https://petervroon-tech.github.io'
];

function corsHeaders(origin) {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function jsonResponse(body, status, origin, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin),
      ...extraHeaders
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Alleen GET toegestaan' }, 405, origin);
    }

    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return jsonResponse({ ok: false, error: 'Origin niet toegestaan' }, 403, origin);
    }

    const url = new URL(request.url);
    const train = (url.searchParams.get('train') || '').trim();

    // Gezondheidscheck op hoofd-URL (zonder ooit de sleutel te tonen)
    if (!train) {
      return jsonResponse({
        ok: true,
        service: 'treinen-ns-proxy',
        hasKey: Boolean(env && env.NS_API_KEY)
      }, 200, origin, { 'Cache-Control': 'no-store' });
    }

    if (!/^\d{1,6}$/.test(train)) {
      return jsonResponse({ ok: false, error: 'Ongeldig treinnummer' }, 400, origin);
    }

    if (!env || !env.NS_API_KEY) {
      return jsonResponse({ ok: false, error: 'NS_API_KEY ontbreekt in Cloudflare Secrets' }, 500, origin);
    }

    // Edge cache van 45 seconden per treinnummer zodat meerdere bezoekers 1 NS-call delen
    const cache = caches.default;
    const cacheKey = new Request(`https://ns-proxy-cache.internal/journey?train=${train}`, { method: 'GET' });
    const cached = await cache.match(cacheKey);
    if (cached) {
      const hit = new Response(cached.body, cached);
      Object.entries(corsHeaders(origin)).forEach(([k, v]) => hit.headers.set(k, v));
      hit.headers.set('X-Cache', 'HIT');
      return hit;
    }

    const nsUrl = `${NS_JOURNEY_URL}?train=${encodeURIComponent(train)}&omitCrowdForecast=true`;
    const nsRes = await fetch(nsUrl, {
      headers: {
        'Ocp-Apim-Subscription-Key': env.NS_API_KEY,
        'Accept': 'application/json'
      }
    });

    const bodyText = await nsRes.text();
    const outHeaders = {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': nsRes.ok ? 'public, max-age=45' : 'no-store',
      'X-Cache': 'MISS',
      ...corsHeaders(origin)
    };

    const response = new Response(bodyText, { status: nsRes.status, headers: outHeaders });
    if (nsRes.ok) {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }
    return response;
  }
};
