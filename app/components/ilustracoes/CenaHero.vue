<script setup lang="ts">
// Desenho do topo: o cursor sai do monitor, atravessa a borda e clica no tablet.
// Animação em laço (GSAP); com movimento reduzido fica parado no meio do caminho.
const raiz = ref<HTMLElement | null>(null)

useCena(raiz, (gsap) => {
  const q = gsap.utils.selector(raiz.value)
  const caminho = (s: string) => q(s)[0] as unknown as SVGPathElement
  gsap.set(q('.cursor'), { opacity: 1 })

  const entrada = gsap.timeline({ defaults: { ease: 'power2.out' } })
  entrada
    .from(q('.desenho'), { drawSVG: 0, duration: 1.4, stagger: 0.08 })
    .from(q('.rotulo'), { opacity: 0, y: 6, duration: 0.5, stagger: 0.1 }, '-=0.6')

  const laco = gsap.timeline({ repeat: -1, repeatDelay: 0.6, delay: 1.6, defaults: { ease: 'power1.inOut' } })
  laco
    .set(q('.rastro'), { drawSVG: '0% 0%' })
    .set(q('.cursor'), { opacity: 0 })
    .set(q('.colado'), { drawSVG: 0, opacity: 1 })
    .set(q('.onda'), { attr: { r: 2 }, opacity: 0 })
    .to(q('.cursor'), { opacity: 1, duration: 0.3 })
    .addLabel('vai')
    .to(q('.cursor'), {
      duration: 2,
      motionPath: { path: caminho('.rota'), align: caminho('.rota'), alignOrigin: [0, 0] },
    }, 'vai')
    .to(q('.rastro'), { drawSVG: '0% 100%', duration: 2 }, 'vai')
    .to(q('.mouse'), { x: 16, duration: 2 }, 'vai')
    .to(q('.borda-pc'), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 }, 'vai+=0.85')
    .to(q('.borda-tablet'), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 }, 'vai+=1.05')
    .to(q('.rastro'), { drawSVG: '100% 100%', duration: 0.7, ease: 'power2.in' }, 'vai+=1.6')
    .to(q('.onda'), { attr: { r: 22 }, opacity: 0, duration: 0.7, startAt: { opacity: 0.9 } }, '>-0.1')
    .to(q('.colado'), { drawSVG: '100%', duration: 0.8, stagger: 0.12, ease: 'power2.out' }, '<')
    .to({}, { duration: 1.2 })
    .to([q('.cursor'), q('.colado')], { opacity: 0, duration: 0.4 })
    .to(q('.mouse'), { x: 0, duration: 0.6 }, '<')

  // fora da tela, o laço para (nada de animar o que ninguém vê)
  const { $ScrollTrigger } = useNuxtApp()
  ;($ScrollTrigger as typeof import('gsap/ScrollTrigger').ScrollTrigger).create({
    trigger: raiz.value,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (st) => (st.isActive ? laco.resume() : laco.pause()),
  })
})
</script>

<template>
  <div ref="raiz" class="relative">
    <svg viewBox="0 0 560 360" class="h-auto w-full" role="img" aria-labelledby="cena-hero-titulo">
      <title id="cena-hero-titulo">O cursor do computador atravessa a borda do monitor e chega ao tablet</title>
      <defs>
        <linearGradient id="brilho-borda" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#b6a2e2" stop-opacity="0" />
          <stop offset=".5" stop-color="#e9e3f7" />
          <stop offset="1" stop-color="#b6a2e2" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Computador -->
      <rect class="traco desenho" x="20" y="40" width="300" height="190" rx="10" />
      <rect class="traco traco-fraco desenho" x="32" y="52" width="276" height="166" rx="4" />
      <path class="traco desenho" d="M150 230 v26 M190 230 v26 M124 258 h92" />
      <!-- teclado e mouse -->
      <rect class="traco desenho" x="40" y="286" width="220" height="44" rx="7" />
      <path class="traco traco-fraco desenho" d="M56 300 h188 M56 312 h188 M90 322 h120" />
      <g class="mouse">
        <rect class="traco desenho" x="282" y="284" width="28" height="44" rx="14" />
        <path class="traco desenho" d="M296 284 v12" />
      </g>

      <!-- Tablet -->
      <rect class="traco desenho" x="360" y="96" width="182" height="122" rx="14" />
      <rect class="traco traco-fraco desenho" x="370" y="106" width="162" height="102" rx="6" />
      <path class="traco colado" d="M392 136 h70 M392 150 h104 M392 164 h84" />

      <!-- Bordas que acendem quando o cursor passa -->
      <rect class="borda-pc" x="318" y="52" width="3" height="166" rx="1.5" fill="url(#brilho-borda)" opacity="0" />
      <rect class="borda-tablet" x="359" y="106" width="3" height="102" rx="1.5" fill="url(#brilho-borda)" opacity="0" />

      <!-- Caminho do cursor -->
      <path class="rota" d="M150 120 C 230 104, 290 150, 340 156 S 420 160, 452 150" fill="none" stroke="none" />
      <path class="traco traco-tracejado rastro" d="M150 120 C 230 104, 290 150, 340 156 S 420 160, 452 150" stroke-opacity=".7" />
      <circle class="onda" cx="452" cy="150" r="2" fill="none" stroke="#e9e3f7" stroke-width="1.5" opacity="0" />

      <g class="cursor" transform="translate(300 150)">
        <path d="M0 0 L0 19 L5 14.5 L8.6 22 L11.8 20.6 L8.3 13.2 L14.6 13.2 Z" fill="#fff" stroke="#3e2d69" stroke-width="1.6" stroke-linejoin="round" />
      </g>

      <text class="rotulo" x="170" y="352" text-anchor="middle" fill="#9d93b5" font-size="12" font-family="Space Grotesk, sans-serif" letter-spacing="2">COMPUTADOR</text>
      <text class="rotulo" x="451" y="246" text-anchor="middle" fill="#9d93b5" font-size="12" font-family="Space Grotesk, sans-serif" letter-spacing="2">TABLET</text>
    </svg>
  </div>
</template>
