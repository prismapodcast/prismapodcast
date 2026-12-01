// Shorts do canal do PRISMA no YouTube, para a página "Nossos Insights".
// Lê o feed público de shorts do canal (os 15 mais recentes) e devolve em JSON.
// Não precisa cadastrar nada: publicou um short no YouTube, ele aparece no site.
const CANAL = 'UCxe3xgeT9cliZ88XR90ytBQ'; // @prisma_podcast
const FEED = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH' + CANAL.slice(2);

const desfaz = (s) => String(s || '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");

export async function onRequest() {
  let itens = [];
  try {
    const r = await fetch(FEED, { cf: { cacheTtl: 1800, cacheEverything: true } });
    if (r.ok) {
      const xml = await r.text();
      itens = xml.split('<entry>').slice(1).map((e) => {
        const tag = (t) => (e.match(new RegExp('<' + t + '>([\\s\\S]*?)</' + t + '>')) || [])[1] || '';
        const id = tag('yt:videoId');
        return {
          id,
          titulo: desfaz(tag('title')),
          data: tag('published'),
          link: 'https://www.youtube.com/shorts/' + id
        };
      }).filter((v) => v.id);
    }
  } catch (e) { /* sem conexão com o YouTube: a página mostra o link do canal */ }
  return new Response(JSON.stringify({ itens }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=1800' }
  });
}
