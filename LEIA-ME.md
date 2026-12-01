# Site PRISMA Podcast — guia rápido

## Onde cada coisa está

| Serviço | Para que serve | Conta |
|---|---|---|
| **Cloudflare** (dash.cloudflare.com) | Publica o site, cuida do domínio (DNS) e do login do painel | entrada pelo GitHub |
| **GitHub** (github.com/prismapodcast/prismapodcast) | Guarda o site e tudo que é salvo no painel | usuário `prismapodcast` |
| **Registro.br** | Onde o domínio prismapodcast.com.br é registrado (servidores: `poppy` e `sergi.ns.cloudflare.com`) | conta de vocês |
| **Google Workspace** | E-mail contato@prismapodcast.com.br | não mudou nada |

O plano gratuito da Cloudflare permite **500 publicações por mês** (cada "Publicar" no painel conta uma).

---

## Usar o painel no dia a dia

1. Acesse **prismapodcast.com.br/admin** e clique em **Entrar com o GitHub**.
2. Em **Conteúdo do site**, escolha:
   - **Revista PRISMA — Edições (1 por episódio)**: a revista de cada episódio
     (capa, matéria, contatos do entrevistado, imagem para compartilhar).
   - **Matérias avulsas (blog, sem episódio)**: matérias que não são de um episódio.
   - **Clipping (na imprensa)**: o que saiu na imprensa sobre o PRISMA, a Samira e a Camila.
   - **Episódios**: número, título, foto e links do YouTube, Spotify e Apple Podcasts.
3. Preencha a ficha **inteira** e clique em **Publicar** uma vez só.
4. Em cerca de 1 minuto o site está atualizado (se não aparecer, aperte Ctrl + F5).

### Episódio novo (ex.: #7)
1. **Episódios** → adicionar o episódio 7 (título, foto 16:9, links).
2. **Revista PRISMA — Edições** → adicionar a **Edição 7** (número 7, matéria e contatos).
   A revista só aparece na banca quando a edição estiver cadastrada.
3. Capa: se ficar vazia, o site monta uma capa automática.

### Link para compartilhar cada revista
`prismapodcast.com.br/revista/edicao-N` (ex.: `/revista/edicao-4`).
No WhatsApp e no LinkedIn aparece a imagem da revista daquela edição.
Para edições novas, envie no campo **"Imagem para compartilhar (1200 x 630)"**;
se ficar vazio, a prévia usa a capa.

### Dar acesso à Samira
A Samira cria uma conta no GitHub. No repositório `prismapodcast`:
**Settings → Collaborators → Add people** e adicione o usuário dela.

---

## Partes técnicas (para consulta)

| Arquivo | O que é |
|---|---|
| `index.html`, `episodios.html`, `revista.html`, `materia.html`, `clipping.html` | Páginas do site |
| `admin/` | Painel (Decap CMS); a configuração dos campos está em `admin/config.yml` |
| `functions/api/` | Login do painel com o GitHub (usa as variáveis `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` cadastradas no projeto da Cloudflare) |
| `functions/revista/` | Monta o link de cada edição com a prévia certa para redes sociais |
| `data/*.json` | Conteúdos (o painel edita estes arquivos) |
| `css/style.css`, `js/site.js` | Visual e funcionamento das páginas |
| `img/uploads/` | Fotos enviadas pelo painel; `img/compartilhar/` imagens de prévia das edições |

> Abrir o `index.html` com duplo clique **não** mostra episódios e matérias
> (o navegador bloqueia a leitura dos dados fora de um servidor). No site publicado funciona normalmente.

**Atenção:** não renomeie o repositório `prismapodcast` no GitHub — o painel depende desse nome.
No DNS da Cloudflare, nunca apague os registros **MX** e **TXT** (são do e-mail do Google).
