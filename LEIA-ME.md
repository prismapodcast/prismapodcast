# Site PRISMA Podcast — guia rápido

## O que tem na pasta

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial |
| `episodios.html` | Todos os episódios |
| `revista.html` | Revista PRISMA (lista de matérias) |
| `materia.html` | Página de cada matéria (ex.: `materia.html?p=bastidores-como-nasce-uma-pauta`) |
| `clipping.html` | O que saiu na imprensa sobre o PRISMA, a Samira e a Camila |
| `admin/` | **Painel** para cadastrar matérias, clipping e episódios |
| `data/*.json` | Onde ficam os conteúdos (o painel edita estes arquivos) |
| `css/style.css` | Visual do site (cores, fontes) |
| `js/site.js` | Menu, rodapé e montagem das listas |
| `img/` | Fotos. O que for enviado pelo painel cai em `img/uploads/` |

> Abrir o `index.html` com duplo clique **não** mostra episódios e matérias
> (o navegador bloqueia a leitura dos dados fora de um servidor).
> Depois de publicado, funciona normalmente.

---

## Publicar (uma vez só, ~30 minutos)

O painel de notícias precisa que o site fique guardado no **GitHub** (grátis)
e publicado pelo **Netlify** (grátis). Cada matéria salva no painel atualiza o
site sozinha em cerca de 1 minuto.

### 1. GitHub: guardar o site
1. Crie uma conta em **github.com**.
2. Clique em **New repository**, nome `prismapodcast`, pode ser **Private**, e crie.
3. Clique em **uploading an existing file** e arraste **todo o conteúdo** desta pasta
   (as pastas `admin`, `css`, `data`, `img`, `js` e os arquivos `.html`).
4. Clique em **Commit changes**.

### 2. Ajustar o painel
No GitHub, abra `admin/config.yml`, clique no lápis e troque:
```
repo: SEU-USUARIO-GITHUB/prisma-site
```
pelo seu usuário real (ex.: `prismapodcast/prismapodcast`). Salve (**Commit changes**).

### 3. Netlify: colocar no ar
1. Crie uma conta em **netlify.com** entrando com o GitHub.
2. **Add new site → Import an existing project → GitHub →** escolha `prismapodcast`.
3. Deixe **Build command** vazio e **Publish directory** vazio. Clique em **Deploy**.
4. Em poucos segundos o site está no ar num endereço tipo `nome.netlify.app`.

### 4. Liberar o login do painel
1. No GitHub: foto do perfil → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: o endereço do site (ex.: `https://nome.netlify.app`)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. Copie o **Client ID** e gere um **Client secret**.
3. No Netlify: **Site configuration → Access & security → OAuth → Install provider →
   GitHub**, cole os dois códigos.

### 5. Dar acesso à Samira
A Samira cria uma conta no GitHub. No repositório `prismapodcast`:
**Settings → Collaborators → Add people** e adicione o usuário dela.

### 6. Domínio prismapodcast.com.br
No Netlify: **Domain management → Add a domain**, digite `prismapodcast.com.br`
e siga as instruções de DNS (no Registro.br ou onde o domínio estiver).
**Atenção:** mantenha os registros **MX** do e-mail, senão o
contato@prismapodcast.com.br para de funcionar.

---

## Usar o painel no dia a dia

1. Acesse **prismapodcast.com.br/admin** e clique em **Login with GitHub**.
2. Clique em **Conteúdo do site** e escolha:
   - **Revista PRISMA**: matérias de vocês (título, data, categoria, foto, texto).
   - **Clipping**: matérias da imprensa (veículo, título, link, sobre quem é).
   - **Episódios**: cada episódio novo (número, capa, link do Spotify/YouTube).
3. Clique em **Adicionar** (o novo item entra no topo da lista), preencha e clique em **Publicar**.
4. Em cerca de 1 minuto o site está atualizado.

Dicas:
- Marque **Rascunho** para salvar uma matéria sem que ela apareça no site.
- Marque **Destacar no topo** para escolher qual matéria abre a Revista e a home.
- O item de **EXEMPLO** do clipping deve ser apagado quando entrar o primeiro de verdade.
