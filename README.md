# deslize-site

Site do **Deslize**, o app Android que leva o mouse, o teclado e a área de transferência do PC
para o tablet. Publicado em **https://deslize-app.pages.dev** (Cloudflare Pages, plano grátis).

Páginas:

| Rota | Conteúdo |
|---|---|
| `/` | Início, Objetivo (problema → solução, animado pela rolagem), Recursos, O app (capturas numa moldura de tablet), Como funciona, Quem sou eu, Privacidade |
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
| Quem sou eu | `app/components/SecaoQuemSouEu.vue` (**texto provisório**) |
| Cores | `app/assets/css/main.css` (`--color-deslize-*`; o roxo do app, `#5B3F9E`, é o 700) |

## Publicar na Cloudflare Pages

1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** e escolha este repositório.
2. Nome do projeto: **`deslize-app`** (vira `deslize-app.pages.dev`).
3. Build:
   - Framework preset: **Nuxt.js**
   - Build command: **`npx nuxt generate`**
   - Build output directory: **`.output/public`**
4. Em **Environment variables**, adicione `NODE_VERSION` = `22`.
5. **Save and Deploy**. A cada `git push` na `main` o site é publicado de novo.

Link da política para a Play Console: `https://deslize-app.pages.dev/privacidade`

## Licenças de terceiros

Os componentes em `app/components/inspira/` vêm do Inspira UI (© rahulv.dev, licença MIT).
Deskflow, Barrier, Android e Windows são marcas de seus respectivos donos.
