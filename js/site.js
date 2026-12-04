/* =========================================================
   PRISMA Podcast — cabeçalho, rodapé e leitura dos conteúdos
   Os conteúdos ficam em /data/*.json e são editados pelo
   painel em /admin (não é preciso mexer neste arquivo).
   ========================================================= */
var PRISMA = (function () {
  var SPOTIFY = 'https://open.spotify.com/show/0L7itoVYbGMEzCzBXmM1ju';
  var YOUTUBE = 'https://www.youtube.com/@prisma_podcast';
  var APPLE = 'https://podcasts.apple.com/br/podcast/prisma-podcast/id6813666456';
  var INSTAGRAM = 'https://www.instagram.com/prisma_podcast_';
  var LINKEDIN = 'https://www.linkedin.com/company/prismapodcast';
  var EMAIL = 'contato@prismapodcast.com.br';

  // redes do PRISMA: link, nome, ícone (branco sobre a cor da marca) e classe da cor
  var SOC = [
    [YOUTUBE, 'YouTube', '<svg viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>', 'b-yt'],
    [SPOTIFY, 'Spotify', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M5.6 8.9c4-1.2 8.6-.8 12.3 1.3M6.4 12.6c3.2-.9 6.8-.6 9.8 1.1M7.2 16.1c2.5-.7 5.1-.5 7.3.8"/></svg>', 'b-sp'],
    [APPLE, 'Apple Podcasts', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7.4 16a7 7 0 1 1 9.2 0M9.4 13.6a3.8 3.8 0 1 1 5.2 0"/><circle cx="12" cy="10.4" r="1.6" fill="currentColor" stroke="none"/><path d="M12 14v6.2" stroke-width="2.6"/></svg>', 'b-ap'],
    [INSTAGRAM, 'Instagram', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.9" cy="7.1" r="1.1" fill="currentColor" stroke="none"/></svg>', 'b-ig'],
    [LINKEDIN, 'LinkedIn', '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5.4 9h3.1v10H5.4zM7 4.3a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10.6 9h3v1.4c.4-.8 1.5-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8V19h-3.1v-4.9c0-1.2 0-2.7-1.6-2.7-1.7 0-1.9 1.3-1.9 2.6v5h-3.2z"/></svg>', 'b-li']
  ];

  var MENU = [
    ['index.html', 'Início', 'inicio'],
    ['episodios.html', 'Episódios', 'episodios'],
    ['insights.html', 'Nossos Insights', 'insights'],
    ['revista.html', 'Revista PRISMA', 'revista'],
    ['clipping.html', 'Clipping', 'clipping'],
    ['estrutura.html', 'Nossa Estrutura', 'estrutura'],
    ['apresentadoras.html', 'Apresentadoras', 'apresentadoras'],
    ['index.html#parcerias', 'Parcerias', 'parcerias'],
    ['index.html#contato', 'Contato', 'contato']
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slugify(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  }
  function img(src) {
    // aceita "img/..." ou "/img/..." (o painel salva com barra no começo)
    if (!src) return '';
    return /^https?:|^\//.test(src) ? src : src;
  }
  function fmtDate(d) {
    if (!d) return '';
    var dt = new Date(String(d).slice(0, 10) + 'T12:00:00');
    if (isNaN(dt)) return '';
    return dt.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function byDateDesc(a, b) { return String(b.data || '').localeCompare(String(a.data || '')); }

  function load(name) {
    return fetch('data/' + name + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (j) { return (j && j.itens) || []; })
      .catch(function () { return []; });
  }
  function episodios() {
    return load('episodios').then(function (l) {
      return l.sort(function (a, b) { return (Number(b.numero) || 0) - (Number(a.numero) || 0); });
    });
  }
  // edições da Revista (uma por episódio), cadastradas no painel
  function edicoes() {
    return load('edicoes').then(function (l) {
      return l.filter(function (e) { return Number(e.numero) >= 1; })
        .sort(function (a, b) { return Number(b.numero) - Number(a.numero); });
    });
  }
  // todas as matérias: as das edições + as avulsas (blog)
  function revista() {
    return Promise.all([load('revista'), load('edicoes')]).then(function (r) {
      var avulsas = r[0];
      var dasEdicoes = r[1].filter(function (e) { return e.titulo; }).map(function (e) {
        return { titulo: e.titulo, slug: e.slug, data: e.data, categoria: e.categoria || 'Episódios', autora: e.autora,
          // sem foto própria, a matéria usa a capa da revista da edição
          imagem: e.imagem || e.capa, legenda: e.legenda, resumo: e.resumo, corpo: e.corpo, episodio: Number(e.numero) };
      });
      var l = dasEdicoes.concat(avulsas);
      l.forEach(function (p) { p.slug = p.slug ? slugify(p.slug) : slugify(p.titulo); });
      return l.filter(function (p) { return !p.rascunho; }).sort(byDateDesc);
    });
  }
  function clipping() { return load('clipping').then(function (l) { return l.sort(byDateDesc); }); }
  // dados gerais da Revista (nome da edição e capa), cadastrados no painel
  function revistaInfo() {
    return fetch('data/revista.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
      .then(function (j) { return { edicao: j.edicao || '', capa: j.capa || '' }; })
      .catch(function () { return { edicao: '', capa: '' }; });
  }

  // moldura: mostra a foto INTEIRA (sem corte); o espaço que sobra é preenchido
  // com a própria foto desfocada, como em revista
  function frame(src, alt, cls) {
    if (!src) return '<div class="frame ' + (cls || '') + ' empty"></div>';
    var s = esc(img(src));
    return '<div class="frame ' + (cls || '') + '"><img class="frame-bg" src="' + s + '" alt="" aria-hidden="true" loading="lazy">' +
      '<img class="frame-img" src="' + s + '" alt="' + esc(alt || '') + '" loading="lazy"></div>';
  }
  function readTime(t) {
    var w = String(t || '').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(w / 200)) + ' min de leitura';
  }

  var PLAY = ''; // botão de play removido: a capa sobe ao passar o mouse
  function epLabel(e) { return Number(e.numero) === 0 ? 'Trailer' : 'Episódio #' + esc(e.numero); }
  // clicar na imagem do episódio leva ao YouTube (se não houver, ao Spotify)
  function epLink(e) { return esc(e.youtube || e.spotify || e.apple || YOUTUBE); }

  var ICONS = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.6 15.6V8.4l6.3 3.6z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1DB954"/><path fill="#000" d="M17.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.4-2.1-10.6-1.2a.75.75 0 1 1-.3-1.5c4.6-1 8.5-.6 11.7 1.4.35.2.46.67.2 1.05zm1.5-3.3a.94.94 0 0 1-1.3.3c-3.2-2-8.1-2.6-11.9-1.4a.94.94 0 1 1-.55-1.8c4.3-1.3 9.7-.7 13.4 1.6.44.27.58.85.35 1.3zm.1-3.4C15.3 8.3 8.9 8.1 5.2 9.2a1.1 1.1 0 1 1-.65-2.15c4.3-1.3 11.3-1.05 15.8 1.6a1.1 1.1 0 0 1-1.15 1.95z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#9933CC"/><path fill="#fff" d="M12 3.5a8.5 8.5 0 0 0-3.3 16.3.6.6 0 0 0 .45-1.1 7.3 7.3 0 1 1 5.7 0 .6.6 0 0 0 .45 1.1A8.5 8.5 0 0 0 12 3.5zm0 3a5.5 5.5 0 0 0-2.7 10.3.6.6 0 0 0 .6-1 4.3 4.3 0 1 1 4.2 0 .6.6 0 0 0 .6 1A5.5 5.5 0 0 0 12 6.5zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 5c-1 0-1.5.55-1.45 1.45l.4 3.6c.08.75.5 1.05 1.05 1.05s.97-.3 1.05-1.05l.4-3.6c.05-.9-.45-1.45-1.45-1.45z"/></svg>'
  };
  // botões YouTube / Spotify / Apple Podcasts abaixo de cada episódio
  function listen(e, compact) {
    var out = [['youtube', 'YouTube', e.youtube], ['spotify', 'Spotify', e.spotify], ['apple', 'Apple Podcasts', e.apple]]
      .filter(function (p) { return p[2]; })
      .map(function (p) {
        return '<a class="listen-btn" href="' + esc(p[2]) + '" target="_blank" rel="noopener" title="Ouvir no ' + p[1] + '" aria-label="' + p[1] + '">' +
          ICONS[p[0]] + (compact ? '' : '<span>' + p[1] + '</span>') + '</a>';
      }).join('');
    return out ? '<div class="listen' + (compact ? ' compact' : '') + '">' + out + '</div>' : '';
  }
  function postLink(p) { return 'materia.html?p=' + encodeURIComponent(p.slug); }

  /* ---------- cabeçalho e rodapé ---------- */
  function header(active) {
    var nav = MENU.map(function (m) {
      return '<li><a href="' + m[0] + '"' + (m[2] === active ? ' class="on"' : '') + '>' + m[1] + '</a></li>';
    }).join('');
    var redes = SOC.map(function (r) {
      return '<a class="soc-ic ' + r[3] + '" href="' + r[0] + '" target="_blank" rel="noopener" aria-label="' + r[1] + '" title="' + r[1] + '">' + r[2] + '</a>';
    }).join('');
    return '' +
      '<div class="topbar"><div class="wrap">' +
        '<span id="hoje">PRISMA Podcast</span>' +
        '<span class="slogan">Todos os ângulos. Todas as vozes.</span>' +
        '<nav class="social" aria-label="Redes sociais">' + redes + '</nav></div></div>' +
      '<header class="masthead"><div class="wrap">' +
        '<div class="left"><button class="menu-toggle" aria-label="Ir para o menu" onclick="document.getElementById(\'menu\').scrollIntoView()">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
          '<nav class="soc-row" aria-label="PRISMA nas redes">' + redes + '</nav></div>' +
      '<a class="logo" href="index.html" aria-label="PRISMA Podcast — início"><img src="img/prisma-logo.png" alt="PRISMA Podcast"></a>' +
        '<div class="right"><a class="btn btn-ghost" href="index.html#contato">Fale com a gente</a>' +
          '<a class="btn btn-prism" href="index.html#parcerias">Seja parceiro</a></div>' +
      '</div></header>' +
      '<nav class="nav" id="menu" aria-label="Menu principal"><ul class="wrap">' + nav + '</ul></nav>';
  }
  function footer() {
    return '' +
      '<footer><div class="wrap">' +
        '<div class="foot-redes"><div><span class="fr-k">Ouça e siga o PRISMA</span><h3>Estamos em todas as plataformas digitais</h3></div>' +
          '<div class="fr-list">' + SOC.map(function (r) {
            return '<a class="fr-btn" href="' + r[0] + '" target="_blank" rel="noopener"><span class="soc-ic ' + r[3] + '">' + r[2] + '</span>' + r[1] + '</a>';
          }).join('') + '</div></div>' +
        '<div class="foot">' +
        '<div><img src="img/prisma-logo.png" alt="PRISMA Podcast"><p>Conteúdo, negócios e comunicação. Com Camila Bohm e Samira Said.</p></div>' +
        '<div><h4>Navegar</h4><ul>' +
          '<li><a href="episodios.html">Episódios</a></li><li><a href="insights.html">Nossos Insights</a></li><li><a href="revista.html">Revista PRISMA</a></li>' +
          '<li><a href="clipping.html">Clipping</a></li><li><a href="estrutura.html">Nossa Estrutura</a></li><li><a href="apresentadoras.html">Apresentadoras</a></li><li><a href="index.html#parcerias">Parcerias</a></li></ul></div>' +
        '<div><h4>Contato</h4><ul><li><a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li><li>prismapodcast.com.br</li></ul></div>' +
      '</div><div class="foot-bottom"><span>© ' + new Date().getFullYear() + ' PRISMA Podcast. Todos os direitos reservados.</span>' +
        '<span><a href="politica-de-privacidade.html">Política de privacidade e termos de uso</a> · Todos os ângulos. Todas as vozes.</span></div></div></footer><div class="spectrum"></div>';
  }
  function mount(active) {
    var h = document.getElementById('site-header'), f = document.getElementById('site-footer');
    if (h) h.outerHTML = header(active);
    if (f) f.outerHTML = footer();
    var hoje = document.getElementById('hoje');
    if (hoje) hoje.textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* ---------- peças reutilizáveis ---------- */
  function epCard(e) {
    return '<article class="card">' +
      '<a class="ep-lift" href="' + epLink(e) + '" target="_blank" rel="noopener" style="display:block">' +
        '<div class="thumb r169"><img src="' + esc(img(e.imagem)) + '" alt="' + esc(e.titulo) + '" loading="lazy"><span class="badge">' + epLabel(e) + '</span>' + PLAY + '</div>' +
      '</a>' +
      listen(e) +
      '<span class="kicker">' + esc(e.tema || 'Episódio') + (e.duracao ? ' · ' + esc(e.duracao) : '') + '</span>' +
      '<a href="' + epLink(e) + '" target="_blank" rel="noopener"><h3 class="h-sm">' + esc(e.titulo) + '</h3></a>' +
      (e.convidado ? '<p>Com ' + esc(e.convidado) + '</p>' : '') + '</article>';
  }
  function postCard(p) {
    return '<a class="card" href="' + postLink(p) + '">' +
      '<div class="thumb r43"><img src="' + esc(img(p.imagem)) + '" alt="" loading="lazy"></div>' +
      '<span class="kicker">' + esc(p.categoria) + '</span>' +
      '<h3 class="h-md">' + esc(p.titulo) + '</h3>' +
      '<div class="meta">' + esc(p.autora || 'Redação PRISMA') + ' · ' + fmtDate(p.data) + '</div></a>';
  }
  function clipItem(c) {
    var vis = c.imagem
      ? '<div class="thumb"><img src="' + esc(img(c.imagem)) + '" alt="" loading="lazy"></div>'
      : '<div class="logo-veiculo">' + esc(c.veiculo) + '</div>';
    // sem link: o item aparece normalmente, só não é clicável
    var open = c.link ? '<a class="clip" href="' + esc(c.link) + '" target="_blank" rel="noopener">' : '<div class="clip">';
    return open + vis +
      '<div><span class="kicker">' + esc(c.veiculo) + (c.sobre ? ' · sobre ' + esc(c.sobre) : '') + '</span>' +
      '<h3 class="h-md">' + esc(c.titulo) + '</h3>' +
      (c.resumo ? '<p>' + esc(c.resumo) + '</p>' : '') +
      '<div class="meta">' + fmtDate(c.data) + '</div></div>' +
      (c.link ? '<span class="go">Ler no veículo ↗</span></a>' : '<span></span></div>');
  }

  return {
    SPOTIFY: SPOTIFY, YOUTUBE: YOUTUBE, APPLE: APPLE, EMAIL: EMAIL, PLAY: PLAY, listen: listen,
    esc: esc, img: img, fmtDate: fmtDate, mount: mount,
    episodios: episodios, revista: revista, clipping: clipping, revistaInfo: revistaInfo, edicoes: edicoes,
    frame: frame, readTime: readTime, ICONS: ICONS, INSTAGRAM: INSTAGRAM,
    epCard: epCard, postCard: postCard, clipItem: clipItem,
    epLabel: epLabel, epLink: epLink, postLink: postLink
  };
})();
