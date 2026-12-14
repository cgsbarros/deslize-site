// Site do Deslize: gerado como site estático (`nuxt generate`) para a Cloudflare Pages.
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },

  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
  ],

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    // preenchido por modules/instalador.ts no build (null = sem instalador, mostra "em breve")
    public: { instalador: null },
  },

  // Sempre escuro: é a cara do app.
  colorMode: { preference: 'dark', fallback: 'dark' },

  ui: {
    // Sem fontes do Nuxt UI: quem cuida delas é o @nuxt/fonts.
    fonts: false,
  },

  fonts: {
    families: [
      { name: 'Space Grotesk', provider: 'npm', weights: [400, 500, 600, 700] },
      { name: 'Inter', provider: 'npm', weights: [400, 500, 600] },
    ],
  },

  icon: {
    // Ícones embutidos no build (o site é estático, sem servidor para buscar ícones).
    serverBundle: false,
    clientBundle: { scan: true, sizeLimitKb: 256 },
  },

  image: {
    // Cloudflare Pages serve arquivos estáticos; as imagens já vão otimizadas (webp).
    provider: 'none',
  },

  content: {
    // SQLite nativo do Node 22: evita dependência compilada no build da Cloudflare.
    experimental: { sqliteConnector: 'native' },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Deslize: o mouse e o teclado do PC no seu tablet',
      meta: [
        { name: 'description', content: 'Leve o cursor do computador para o tablet Android: um mouse, um teclado e a área de transferência compartilhada.' },
        { name: 'theme-color', content: '#0f0d15' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Deslize' },
        { property: 'og:image', content: 'https://deslize-app.pages.dev/img/og.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/privacidade', '/termos'],
    },
  },
})
