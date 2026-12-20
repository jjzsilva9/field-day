// Stateless token exchange for "Sign in with GitHub".
// GitHub needs the OAuth client secret to turn a login code into a token, and a secret can't live in a static site.
// This worker holds the secret, does that one exchange, and stores nothing.
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || 'https://jjzsilva9.github.io').split(',').map(s => s.trim()).filter(Boolean);
    const cors = { 'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : 'null', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST' || !allowed.includes(origin)) return new Response('Not allowed', { status: 403, headers: cors });
    let code;
    try { ({ code } = await request.json()); } catch { return new Response('Bad request', { status: 400, headers: cors }); }
    if (typeof code !== 'string' || code.length > 100) return new Response('Bad request', { status: 400, headers: cors });
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code }),
    });
    const data = await res.json();
    const body = data.access_token ? { access_token: data.access_token } : { error: data.error || 'exchange_failed' };
    return new Response(JSON.stringify(body), { status: data.access_token ? 200 : 400, headers: Object.assign({ 'Content-Type': 'application/json' }, cors) });
  },
};
