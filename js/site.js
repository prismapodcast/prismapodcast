/* =========================================================
   PRISMA Podcast — cabeçalho, rodapé e leitura dos conteúdos
   Os conteúdos ficam em /data/*.json e são editados pelo
   painel em /admin (não é preciso mexer neste arquivo).
   ========================================================= */
var PRISMA = (function () {
  var SPOTIFY = 'https://open.spotify.com/show/0L7itoVYbGMEzCzBXmM1ju';
  var INSTAGRAM = 'https://www.instagram.com/prisma_podcast_';
  var LINKEDIN = 'https://www.linkedin.com/company/prismapodcast';
  var EMAIL = 'contato@prismapodcast.com.br';

  var MENU = [
    ['index.html', 'Início', 'inicio'],
    ['episodios.html', 'Episódios', 'episodios'],
    ['revista.html', 'Revista PRISMA', 'revista'],
    ['clipping.html', 'Clipping', 'clipping'],
    ['index.html#apresentadoras', 'Apresentadoras', 'apresentadoras'],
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
  function revista() {
    return load('revista').then(function (l) {
      l.forEach(function (p) { p.slug = p.slug ? slugify(p.slug) : slugify(p.titulo); });
      return l.filter(function (p) { return !p.rascunho; }).sort(byDateDesc);
    });
  }
  function clipping() { return load('clipping').then(function (l) { return l.sort(byDateDesc); }); }

  var PLAY = '<span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>';
  function epLabel(e) { return Number(e.numero) === 0 ? 'Trailer' : 'Episódio #' + esc(e.numero); }
  function epLink(e) { return esc(e.youtube || e.spotify || SPOTIFY); }
  function postLink(p) { return 'materia.html?p=' + encodeURIComponent(p.slug); }

  /* ---------- cabeçalho e rodapé ---------- */
  function header(active) {
    var nav = MENU.map(function (m) {
      return '<li><a href="' + m[0] + '"' + (m[2] === active ? ' class="on"' : '') + '>' + m[1] + '</a></li>';
    }).join('');
    return '' +
      '<div class="topbar"><div class="wrap">' +
        '<span id="hoje">PRISMA Podcast</span>' +
        '<span class="slogan">Todos os ângulos. Todas as vozes.</span>' +
        '<nav class="social" aria-label="Redes sociais">' +
          '<a href="' + SPOTIFY + '" target="_blank" rel="noopener">Spotify</a>' +
          '<a href="' + INSTAGRAM + '" target="_blank" rel="noopener">Instagram</a>' +
          '<a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a>' +
        '</nav></div></div>' +
      '<header class="masthead"><div class="wrap">' +
        '<div class="left"><button class="menu-toggle" aria-label="Ir para o menu" onclick="document.getElementById(\'menu\').scrollIntoView()">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
          '<span>Com Samira Said e Camila Bohm</span></div>' +
        '<a class="logo" href="index.html" aria-label="PRISMA Podcast — início"><img src="img/prisma-logo.png" alt="PRISMA Podcast"></a>' +
        '<div class="right"><a class="btn btn-ghost" href="index.html#contato">Fale com a gente</a>' +
          '<a class="btn btn-prism" href="index.html#parcerias">Seja parceiro</a></div>' +
      '</div></header>' +
      '<nav class="nav" id="menu" aria-label="Menu principal"><ul class="wrap">' + nav + '</ul></nav>';
  }
  function footer() {
    return '' +
      '<footer><div class="wrap"><div class="foot">' +
        '<div><img src="img/prisma-logo.png" alt="PRISMA Podcast"><p>Conteúdo, negócios e comunicação. Com Camila Bohm e Samira Said.</p></div>' +
        '<div><h4>Navegar</h4><ul>' +
          '<li><a href="episodios.html">Episódios</a></li><li><a href="revista.html">Revista PRISMA</a></li>' +
          '<li><a href="clipping.html">Clipping</a></li><li><a href="index.html#parcerias">Parcerias</a></li></ul></div>' +
        '<div><h4>Ouvir e seguir</h4><ul>' +
          '<li><a href="' + SPOTIFY + '" target="_blank" rel="noopener">Spotify</a></li>' +
          '<li><a href="' + INSTAGRAM + '" target="_blank" rel="noopener">Instagram</a></li>' +
          '<li><a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a></li></ul></div>' +
        '<div><h4>Contato</h4><ul><li><a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li><li>prismapodcast.com.br</li></ul></div>' +
      '</div><div class="foot-bottom"><span>© ' + new Date().getFullYear() + ' PRISMA Podcast. Todos os direitos reservados.</span>' +
        '<span>Todos os ângulos. Todas as vozes.</span></div></div></footer><div class="spectrum"></div>';
  }
  function mount(active) {
    var h = document.getElementById('site-header'), f = document.getElementById('site-footer');
    if (h) h.outerHTML = header(active);
    if (f) f.outerHTML = footer();
    var hoje = document.getElementById('hoje');
    if (hoje) hoje.textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* ---------- peças reutilizáveis ---------- */
  function epCard(e, dark) {
    return '<a class="card" href="' + epLink(e) + '" target="_blank" rel="noopener">' +
      '<div class="thumb r169"><img src="' + esc(img(e.imagem)) + '" alt="" loading="lazy"><span class="badge">' + epLabel(e) + '</span>' + PLAY + '</div>' +
      '<span class="kicker">' + esc(e.tema || 'Episódio') + (e.duracao ? ' · ' + esc(e.duracao) : '') + '</span>' +
      '<h3 class="h-sm">' + esc(e.titulo) + '</h3>' +
      (e.convidado ? '<p>Com ' + esc(e.convidado) + '</p>' : '') + '</a>';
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
    return '<a class="clip" href="' + esc(c.link || '#') + '" target="_blank" rel="noopener">' + vis +
      '<div><span class="kicker">' + esc(c.veiculo) + (c.sobre ? ' · sobre ' + esc(c.sobre) : '') + '</span>' +
      '<h3 class="h-md">' + esc(c.titulo) + '</h3>' +
      (c.resumo ? '<p>' + esc(c.resumo) + '</p>' : '') +
      '<div class="meta">' + fmtDate(c.data) + '</div></div>' +
      '<span class="go">Ler no veículo ↗</span></a>';
  }

  return {
    SPOTIFY: SPOTIFY, EMAIL: EMAIL, PLAY: PLAY,
    esc: esc, img: img, fmtDate: fmtDate, mount: mount,
    episodios: episodios, revista: revista, clipping: clipping,
    epCard: epCard, postCard: postCard, clipItem: clipItem,
    epLabel: epLabel, epLink: epLink, postLink: postLink
  };
})();
