/* ============================================================
   Faery Side — CMS Worker
   Deploy as: faeryside-cms.moore-madyson.workers.dev

   KV Namespace binding required:
     Variable name: DATA
     (Create in Cloudflare dashboard → Workers → KV → create namespace
      "FAERYSIDE_DATA", then bind to this Worker as "DATA")

   Secrets required (Workers → Settings → Variables):
     ADMIN_PASSWORD  — whatever password you want for the admin panel

   Routes handled:
     GET  /api/posts          → return all posts (public)
     POST /api/posts          → create or update a post (auth required)
     DELETE /api/posts/:id    → delete a post (auth required)
     GET  /api/stops          → return all map stops (public)
     POST /api/stops          → save full stops array (auth required)
   ============================================================ */

export default {
  async fetch(request, env) {

    const url  = new URL(request.url);
    const path = url.pathname;

    /* ---- CORS headers — allow requests from your site ---- */
    const cors = {
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Password',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    /* ---- Auth helper ---- */
    function isAuthed() {
      return request.headers.get('X-Admin-Password') === env.ADMIN_PASSWORD;
    }

    function json(data, status = 200) {
      return new Response(JSON.stringify(data), {
        status,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    function unauthorized() {
      return json({ error: 'Unauthorized' }, 401);
    }

    /* ================================================================
       POSTS
       ================================================================ */

    /* GET /api/posts — public */
    if (path === '/api/posts' && request.method === 'GET') {
      const raw = await env.DATA.get('posts');
      return json(raw ? JSON.parse(raw) : []);
    }

    /* POST /api/posts — create or update */
    if (path === '/api/posts' && request.method === 'POST') {
      if (!isAuthed()) return unauthorized();

      const post  = await request.json();
      const raw   = await env.DATA.get('posts');
      const posts = raw ? JSON.parse(raw) : [];

      /* Generate ID if new */
      if (!post.id) {
        post.id = 'post-' + Date.now();
      }

      const existing = posts.findIndex(p => p.id === post.id);
      if (existing >= 0) {
        posts[existing] = post;               /* update */
      } else {
        posts.unshift(post);                  /* newest first */
      }

      await env.DATA.put('posts', JSON.stringify(posts));
      return json({ success: true, id: post.id });
    }

    /* DELETE /api/posts/:id */
    if (path.startsWith('/api/posts/') && request.method === 'DELETE') {
      if (!isAuthed()) return unauthorized();

      const id    = path.replace('/api/posts/', '');
      const raw   = await env.DATA.get('posts');
      const posts = raw ? JSON.parse(raw) : [];
      await env.DATA.put('posts', JSON.stringify(posts.filter(p => p.id !== id)));
      return json({ success: true });
    }

    /* ================================================================
       MAP STOPS
       ================================================================ */

    /* GET /api/stops — public */
    if (path === '/api/stops' && request.method === 'GET') {
      const raw = await env.DATA.get('stops');
      return json(raw ? JSON.parse(raw) : []);
    }

    /* POST /api/stops — saves full array */
    if (path === '/api/stops' && request.method === 'POST') {
      if (!isAuthed()) return unauthorized();

      const stops = await request.json();
      await env.DATA.put('stops', JSON.stringify(stops));
      return json({ success: true });
    }

    return new Response('Not found', { status: 404, headers: cors });
  },
};
