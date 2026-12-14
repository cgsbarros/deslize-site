<script setup lang="ts">
const recursos = [
  { icone: 'i-ph-cursor-click', titulo: 'O cursor atravessa a borda', texto: 'Escolha de que lado do monitor o tablet fica e passe o mouse para lá, sem apertar nada. Clique, clique direito, roda e arrastar.' },
  { icone: 'i-ph-keyboard', titulo: 'Teclado completo', texto: 'Digite no tablet com o teclado do PC, com acentos do português e atalhos como Ctrl+C, Ctrl+V e Alt+Tab.' },
  { icone: 'i-ph-clipboard-text', titulo: 'Uma área de transferência', texto: 'Copie no computador e cole no tablet, ou o contrário. Funciona com texto e imagens.' },
  { icone: 'i-ph-qr-code', titulo: 'Pareamento por QR code', texto: 'Conecte uma vez pelo QR code ou por um código curto. Depois o app reconecta sozinho quando o PC volta.' },
  { icone: 'i-ph-lock-simple', titulo: 'Conexão criptografada', texto: 'Tudo trafega com TLS entre o tablet e o seu computador, e o app confere a identidade do PC pareado.' },
  { icone: 'i-ph-plugs-connected', titulo: 'Compatível com o Deskflow', texto: 'Além do programa Deslize para Windows, o app conversa com servidores que usam o protocolo aberto do Deskflow e do Barrier.' },
]

const raiz = ref<HTMLElement | null>(null)
useCena(raiz, (gsap) => {
  const q = gsap.utils.selector(raiz.value)
  gsap.from(q('.cartao'), {
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: raiz.value, start: 'top 75%' },
  })
})
</script>

<template>
  <section ref="raiz" aria-labelledby="recursos-titulo" class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
    <div class="max-w-2xl">
      <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">Recursos</p>
      <h2 id="recursos-titulo" class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
        Tudo o que precisa para o tablet virar parte da mesa.
      </h2>
    </div>

    <ul class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="r in recursos" :key="r.titulo" class="cartao">
        <InspiraCardSpotlight
          class="h-full border-white/[0.07] !bg-tinta-2"
          slot-class="p-7"
          gradient-color="#5b3f9e"
          :gradient-opacity="0.35"
          :gradient-size="260"
        >
          <span class="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
            <UIcon :name="r.icone" class="h-5 w-5 text-deslize-300" />
          </span>
          <h3 class="mt-6 text-lg font-semibold text-white">{{ r.titulo }}</h3>
          <p class="mt-2.5 text-[0.95rem] leading-relaxed text-zinc-400">{{ r.texto }}</p>
        </InspiraCardSpotlight>
      </li>
    </ul>
  </section>
</template>
