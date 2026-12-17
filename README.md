# deslize-site

Site do **Deslize**, o app Android que leva o mouse, o teclado e a área de transferência do PC
para o tablet. Publicado em **https://deslize-app.pages.dev** (Cloudflare Pages, plano grátis).

Páginas:

| Rota | Conteúdo |
|---|---|
| `/` | Início, Objetivo (problema → solução, animado pela rolagem), Recursos, O app (capturas numa moldura de tablet), Como funciona, Baixar, Quem sou eu, Privacidade |
| `/download/Deslize-X.Y.Z.exe` | Instalador do Windows da última release do app (só quando o build tem o token, veja abaixo) |
| `/windows` | Atalho fixo para o instalador mais novo |
| `/privacidade` | Política de privacidade (link usado na Google Play) |
| `/termos` | Termos de uso |

## Stack

- [Nuxt 4](https://nuxt.com) em modo **estático** (`nuxt generate`), sem servidor
- [Nuxt UI 4](https://ui.nuxt.com) + Tailwind CSS 4 (o Nuxt UI já traz o Tailwind; cores em `app/assets/css/main.css`)
- [Inspira UI](https://inspira-ui.com): só os componentes usados, copiados em `app/components/inspira/` (licença MIT)
- [GSAP](https://gsap.com) com ScrollTrigger, DrawSVG e MotionPath + [Lenis](https://lenis.darkroom.engineering) (rolagem suave)
- `@nuxt/fonts` (Space Grotesk nos títulos, Inter no texto, servidas pelo próprio site), `@nuxt/icon` (Lucide e Phosphor), `@nuxt/image`
- `@nuxt/content` para a política e os termos, escritos em Markdown em `content/`

Com "reduzir movimento" ligado no sistema, a rolagem fica nativa e as cenas aparecem paradas
(a história do Objetivo vira uma sequência de desenhos e as telas do app ganham botões).

## Rodar

Precisa do Node 22 (veja `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # gera o site em .output/public
npm run preview    # serve .output/public para conferir
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Política e termos | `content/privacidade.md`, `content/termos.md` (mantenha iguais a `docs/` do repo do app e a `Legal.kt`) |
| Texto do topo | `app/components/SecaoInicio.vue` |
| Problema → solução | `app/components/SecaoObjetivo.vue` (texto e animação) e `app/components/ilustracoes/CenaConexao.vue` (desenho) |
| Recursos | `app/components/SecaoRecursos.vue` |
| Capturas do app | `public/capturas/*.webp` (1600×1000, 16:10) e a lista em `app/components/SecaoApp.vue` |
| Baixar (Windows e Android) | `app/components/SecaoBaixar.vue` |
| Quem sou eu | `app/components/SecaoQuemSouEu.vue` (foto em `public/img/caua-barros.webp`) |
| Cores | `app/assets/css/main.css` (`--color-deslize-*`; o roxo do app, `#5B3F9E`, é o 700) |

## Branches

| Branch | Para quê |
|---|---|
| `main` | **Produção**: cada push publica `deslize-app.pages.dev` |
| `dev` | Desenvolvimento: toda correção de bug ou ajuste entra aqui primeiro |

Fluxo:

1. Crie a branch da mudança a partir da `dev` (`git switch dev && git pull && git switch -c fix/descricao`).
2. Abra o PR **para a `dev`**. A Cloudflare publica a `dev` como prévia em
   **https://dev.deslize-app.pages.dev** para conferir antes.
3. Conferido, abra um PR **da `dev` para a `main`**. O merge publica em produção.

Para a prévia da `dev` ter o instalador do Windows, o `DESLIZE_GITHUB_TOKEN` também precisa estar
nas variáveis de **Preview** da Cloudflare (não só em Production).

## Publicar na Cloudflare Pages

1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** e escolha este repositório.
2. Nome do projeto: **`deslize-app`** (vira `deslize-app.pages.dev`).
3. Build:
   - Framework preset: **Nuxt.js**
   - Build command: **`npx nuxt generate`**
   - Build output directory: **`.output/public`**
4. Em **Settings → Variables and Secrets** (Production), adicione:
   - `NODE_VERSION` = `22`
   - `DESLIZE_GITHUB_TOKEN` (tipo **Secret**) = um token do GitHub para baixar o `.exe` da release (passo abaixo).
5. **Save and Deploy**. A cada `git push` na `main` o site é publicado de novo.

### Instalador do Windows na página

O repositório do app é privado, então o link da release não abre para visitantes. Por isso o
build do site baixa o `Deslize-X.Y.Z.exe` da **última release** (não pré-lançamento) de
`cgsbarros/deslize` e o publica junto com o site (`modules/instalador.ts`). Sem o token, o site sai
normalmente com "Em breve" no lugar do botão.

1. Crie o token em GitHub → Settings → Developer settings → **Fine-grained tokens** → *Generate new token*:
   *Repository access* → **Only select repositories** → `cgsbarros/deslize`;
   *Permissions* → **Contents: Read-only** (só isso). Validade: até 1 ano (anote para renovar).
2. Cole o token em `DESLIZE_GITHUB_TOKEN` na Cloudflare (passo 4 acima) e faça um novo deploy.

Para o site se atualizar sozinho quando sair uma release nova:

1. Cloudflare → projeto `deslize-app` → Settings → Builds → **Deploy hooks** → crie um (branch `main`) e copie a URL.
2. No repositório do app: Settings → Secrets and variables → Actions → **New repository secret**
   `CLOUDFLARE_DEPLOY_HOOK_SITE` com essa URL. O `release.yml` chama o gancho no fim de cada release.

Para testar localmente: `DESLIZE_GITHUB_TOKEN=... npm run generate`.

### QR code da Google Play

Gerado no build a partir de `loja.playUrl` em `app/app.config.ts`. Enquanto `loja.publicado` for
`false`, aparece apagado com "Em breve na Google Play". Quando o app sair na loja, troque para `true`.

Link da política para a Play Console: `https://deslize-app.pages.dev/privacidade`

## Licenças de terceiros

Os componentes em `app/components/inspira/` vêm do Inspira UI (© rahulv.dev, licença MIT).
Deskflow, Barrier, Android e Windows são marcas de seus respectivos donos.
