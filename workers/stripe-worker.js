/* ============================================================
   Faery Side — Shop Worker
   Deploy as: faeryside-shop.moore-madyson.workers.dev

   Secrets required (Workers → Settings → Variables):
     STRIPE_SECRET_KEY  — your Stripe secret key (sk_live_...)

   R2 Bucket binding required:
     Variable name: PRINTS
     (Create bucket "faeryside-prints" in R2, bind to this Worker as "PRINTS")

   KV Namespace binding required:
     Variable name: DATA  — same namespace as CMS Worker (or a new one)
     (Used to track download counts per session)

   R2 file naming convention:
     Upload your high-res print files named exactly:
       {art-id}-5x7.jpg
       {art-id}-8x10.jpg
       {art-id}-11x14.jpg
       {art-id}-16x20.jpg
     Example: wanda-8x10.jpg, photo_tree-11x14.jpg

   Routes:
     POST /checkout          → creates Stripe checkout session, returns redirect URL
     GET  /download          → verifies payment, streams file from R2
   ============================================================ */

/* Print prices in USD cents */
const PRICES = {
  '5×7':   1800,   /* $18 */
  '8×10':  2400,   /* $24 */
  '11×14': 3200,   /* $32 */
  '16×20': 4500,   /* $45 */
};

export default {
  async fetch(request, env) {

    const url  = new URL(request.url);
    const path = url.pathname;

    const cors = {
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    function json(data, status = 200) {
      return new Response(JSON.stringify(data), {
        status,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    /* ================================================================
       POST /checkout
       Body: { artId, artTitle, size, successUrl, cancelUrl }
       Returns: { url } — Stripe hosted checkout URL
       ================================================================ */
    if (path === '/checkout' && request.method === 'POST') {
      const { artId, artTitle, size, successUrl, cancelUrl } = await request.json();

      const priceInCents = PRICES[size];
      if (!priceInCents) {
        return json({ error: 'Invalid size' }, 400);
      }

      /* Create Stripe checkout session */
      const params = new URLSearchParams({
        mode:                                                   'payment',
        success_url:                                            successUrl + '?session_id={CHECKOUT_SESSION_ID}',
        cancel_url:                                             cancelUrl,
        'line_items[0][price_data][currency]':                  'usd',
        'line_items[0][price_data][unit_amount]':               String(priceInCents),
        'line_items[0][price_data][product_data][name]':        artTitle + ' — ' + size + ' print',
        'line_items[0][price_data][product_data][description]': 'Archival print on premium paper. High-res digital file.',
        'line_items[0][quantity]':                              '1',
        'metadata[art_id]':                                     artId,
        'metadata[size]':                                       size.replace('×', 'x'), /* R2 key safe */
        'payment_intent_data[metadata][art_id]':                artId,
        'payment_intent_data[metadata][size]':                  size.replace('×', 'x'),
      });

      const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
        method:  'POST',
        headers: {
          'Authorization':  'Bearer ' + env.STRIPE_SECRET_KEY,
          'Content-Type':   'application/x-www-form-urlencoded',
        },
        body: params,
      });

      const session = await stripeRes.json();

      if (session.error) {
        return json({ error: session.error.message }, 400);
      }

      return json({ url: session.url });
    }

    /* ================================================================
       GET /download?session_id=xxx
       Verifies payment, streams file from R2 (up to 5 downloads per session)
       ================================================================ */
    if (path === '/download' && request.method === 'GET') {
      const sessionId = url.searchParams.get('session_id');
      if (!sessionId) return json({ error: 'Missing session_id' }, 400);

      /* Verify payment with Stripe */
      const stripeRes = await fetch(
        'https://api.stripe.com/v1/checkout/sessions/' + sessionId,
        { headers: { 'Authorization': 'Bearer ' + env.STRIPE_SECRET_KEY } }
      );
      const session = await stripeRes.json();

      if (!session || session.payment_status !== 'paid') {
        return json({ error: 'Payment not completed or session not found' }, 402);
      }

      /* Rate-limit downloads per session (max 5, expires in 7 days) */
      const dlKey   = 'dl:' + sessionId;
      const dlCount = parseInt(await env.DATA.get(dlKey) || '0');
      if (dlCount >= 5) {
        return json({
          error: 'Download limit reached. Email maddysart@faerytech.org for help.',
        }, 403);
      }
      await env.DATA.put(dlKey, String(dlCount + 1), { expirationTtl: 604800 }); /* 7 days */

      /* Build R2 key from session metadata */
      const artId  = session.metadata.art_id;
      const size   = session.metadata.size;             /* e.g. "8x10" */
      const r2Key  = artId + '-' + size + '.jpg';

      const object = await env.PRINTS.get(r2Key);
      if (!object) {
        /* Try .png fallback */
        const fallback = await env.PRINTS.get(artId + '-' + size + '.png');
        if (!fallback) {
          return json({ error: 'File not found. Contact maddysart@faerytech.org' }, 404);
        }
        return new Response(fallback.body, {
          headers: {
            'Content-Type':        'image/png',
            'Content-Disposition': 'attachment; filename="' + artId + '-' + size + '.png"',
          },
        });
      }

      return new Response(object.body, {
        headers: {
          'Content-Type':        'image/jpeg',
          'Content-Disposition': 'attachment; filename="' + artId + '-' + size + '.jpg"',
        },
      });
    }

    return new Response('Not found', { status: 404, headers: cors });
  },
};
