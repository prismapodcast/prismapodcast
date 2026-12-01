// Login do painel (/admin) com o GitHub — passo 2: o GitHub volta para cá com um código,
// trocamos o código por uma chave de acesso e entregamos a chave ao painel (Decap CMS).
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = (request.headers.get('Cookie') || '').match(/prisma_oauth_state=([^;]+)/);

  if (!code || !state || !cookie || cookie[1] !== state) {
    return answer(url.origin, 'error', { message: 'Login expirado ou inválido. Feche esta janela e tente de novo.' });
  }

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': 'prisma-painel' },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: url.origin + '/api/callback'
    })
  });
  const data = await res.json().catch(() => ({}));
  if (!data.access_token) {
    return answer(url.origin, 'error', { message: data.error_description || 'O GitHub não autorizou o acesso.' });
  }
  return answer(url.origin, 'success', { token: data.access_token, provider: 'github' });
}

// Conversa com a janela do painel no formato que o Decap CMS espera.
// Só responde para a própria origem do site (segurança).
function answer(origin, status, content) {
  const msg = 'authorization:github:' + status + ':' + JSON.stringify(content);
  const html = `<!doctype html><html><body><p>${status === 'success' ? 'Login feito. Pode fechar esta janela.' : 'Não foi possível entrar.'}</p>
<script>
(function () {
  var ORIGEM = ${JSON.stringify(origin)};
  function receber(e) {
    if (e.origin !== ORIGEM) return;
    window.opener.postMessage(${JSON.stringify(msg)}, ORIGEM);
    window.removeEventListener('message', receber);
  }
  window.addEventListener('message', receber, false);
  if (window.opener) window.opener.postMessage('authorizing:github', ORIGEM);
})();
</script></body></html>`;
  const headers = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' };
  headers['Set-Cookie'] = 'prisma_oauth_state=; Path=/api; Max-Age=0; HttpOnly; Secure; SameSite=Lax';
  return new Response(html, { status: status === 'success' ? 200 : 401, headers });
}
