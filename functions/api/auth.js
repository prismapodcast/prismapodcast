// Login do painel (/admin) com o GitHub — passo 1: manda a pessoa para o GitHub autorizar.
// Roda na Cloudflare Pages (Functions). Precisa das variáveis GITHUB_CLIENT_ID e GITHUB_CLIENT_SECRET
// cadastradas no projeto da Cloudflare (nunca no código).
export async function onRequest({ request, env }) {
  if (!env.GITHUB_CLIENT_ID) {
    return new Response('Login do painel ainda não configurado (falta GITHUB_CLIENT_ID na Cloudflare).', { status: 500 });
  }
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const github = new URL('https://github.com/login/oauth/authorize');
  github.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  github.searchParams.set('redirect_uri', url.origin + '/api/callback');
  github.searchParams.set('scope', 'repo,user');
  github.searchParams.set('state', state);
  return new Response(null, {
    status: 302,
    headers: {
      Location: github.toString(),
      'Set-Cookie': `prisma_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      'Cache-Control': 'no-store'
    }
  });
}
