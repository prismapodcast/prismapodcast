// Link de compartilhar de cada edição: /revista/edicao-4
// Entrega a página da Revista com a prévia certa para WhatsApp, LinkedIn, Facebook etc.
// (título, resumo e a imagem da revista daquela edição). Roda na Cloudflare Pages.
export async function onRequest({ request, env, params }) {
  const url = new URL(request.url);
  const m = String(params.slug || '').match(/^edicao-(\d+)$/);
  if (!m) return Response.redirect(url.origin + '/revista', 302);
  const n = Number(m[1]);

  const json = async (p) => {
    try { const r = await env.ASSETS.fetch(new URL(p, url.origin)); return r.ok ? await r.json() : { itens: [] }; }
    catch (e) { return { itens: [] }; }
  };
  const [eds, eps] = await Promise.all([json('/data/edicoes.json'), json('/data/episodios.json')]);
  const ed = (eds.itens || []).find((e) => Number(e.numero) === n);
  if (!ed) return Response.redirect(url.origin + '/revista', 302);
  const ep = (eps.itens || []).find((e) => Number(e.numero) === n) || {};

  const num = (n < 10 ? '0' : '') + n;
  const convidado = (ep.convidado || '').split(',')[0].trim();
  const titulo = 'Revista PRISMA · Edição ' + num + (convidado ? ' · ' + convidado : '');
  const descricao = (ed.resumo || ep.resumo || ep.titulo || 'Uma edição da Revista PRISMA para cada episódio do PRISMA Podcast.').slice(0, 300);
  const abs = (p) => (!p ? '' : /^https?:/.test(p) ? p : url.origin + '/' + String(p).replace(/^\//, ''));

  // imagem da prévia: 1) a escolhida no painel; 2) a imagem de compartilhar da edição;
  // 3) a capa da revista; 4) a foto do episódio
  const temImagem = async (p) => {
    try { const r = await env.ASSETS.fetch(new URL(p, url.origin), { method: 'HEAD' });
      return r.ok && /^image\//.test(r.headers.get('content-type') || ''); } catch (e) { return false; }
  };
  let imagem = ed.compartilhar;
  if (!imagem && await temImagem('/img/compartilhar/edicao-' + n + '.jpg')) imagem = '/img/compartilhar/edicao-' + n + '.jpg';
  if (!imagem) imagem = ed.capa || ed.imagem || ep.imagem || '/img/estudio-mesa.jpg';
  // só informa 1200x630 quando é o cartão de compartilhar (capas em pé não têm esse tamanho)
  const paisagem = /\/img\/compartilhar\//.test(imagem);

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const link = url.origin + '/revista/edicao-' + n;
  const meta = [
    ['property', 'og:type', 'article'],
    ['property', 'og:site_name', 'PRISMA Podcast'],
    ['property', 'og:locale', 'pt_BR'],
    ['property', 'og:title', titulo],
    ['property', 'og:description', descricao],
    ['property', 'og:url', link],
    ['property', 'og:image', abs(imagem)],
    ['property', 'og:image:alt', 'Capa da Revista PRISMA, edição ' + num],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', titulo],
    ['name', 'twitter:description', descricao],
    ['name', 'twitter:image', abs(imagem)]
  ];
  if (paisagem) meta.push(['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630']);
  const tags = meta.map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}">`).join('\n') +
    `\n<link rel="canonical" href="${esc(link)}">`;

  const pagina = await env.ASSETS.fetch(new URL('/revista', url.origin));
  return new HTMLRewriter()
    .on('title', { element(el) { el.setInnerContent(titulo + ' — PRISMA Podcast'); } })
    .on('meta[name="description"]', { element(el) { el.setAttribute('content', descricao); } })
    .on('head', { element(el) { el.append(tags, { html: true }); } })
    .transform(new Response(pagina.body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } }));
}
