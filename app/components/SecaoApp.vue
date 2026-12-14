<script setup lang="ts">
// "O app": moldura de tablet com as capturas reais trocando conforme a rolagem.
const telas = [
  {
    img: '/capturas/01-inicio.webp',
    titulo: 'Conectado, e você sabe quanto',
    texto: 'A tela inicial mostra o computador conectado e a latência medida até ele. Daí é só levar o mouse até a borda.',
    alt: 'Tela inicial do Deslize conectada ao computador “Meu PC”, com latência de 11 ms',
  },
  {
    img: '/capturas/02-pareamento.webp',
    titulo: 'Seus PCs, um toque',
    texto: 'Os computadores pareados ficam salvos. Para um PC novo, leia o QR code mostrado na tela do computador.',
    alt: 'Tela “Conectar ao PC” com a lista de computadores e os botões Ler QR code e Digitar código',
  },
  {
    img: '/capturas/03-codigo.webp',
    titulo: 'Ou digite um código',
    texto: 'Sem câmera à mão? O programa do computador mostra um código curto, e o pareamento é feito uma vez só.',
    alt: 'Janela “Parear com código”, com os campos Endereço do PC e Código',
  },
  {
    img: '/capturas/04-configurar-computador.webp',
    titulo: 'Guia para o computador',
    texto: 'O próprio app explica, passo a passo, como instalar e configurar o programa do PC e de que lado o tablet fica.',
    alt: 'Guia “Configurar o computador” com os passos de instalação no Windows',
  },
  {
    img: '/capturas/05-ajustes.webp',
    titulo: 'Do seu jeito',
    texto: 'Velocidade e direção da roda do mouse, controle pelo PC e os textos de termos e licenças, tudo em Ajustes.',
    alt: 'Tela de Ajustes com Controle pelo PC, Roda do mouse e Sobre',
  },
]

const raiz = ref<HTMLElement | null>(null)
const palco = ref<HTMLElement | null>(null)
const atual = ref(0)
const reduzido = useMovimentoReduzido()

useCena(raiz, (gsap) => {
  const q = gsap.utils.selector(raiz.value)
  const imgs = q('.tela-img')
  const legendas = q('.tela-legenda')

  gsap.set(imgs.slice(1), { autoAlpha: 0, scale: 1.04 })
  gsap.set(legendas.slice(1), { autoAlpha: 0, y: 20 })

  const tl = gsap.timeline({
    defaults: { ease: 'power1.inOut' },
    scrollTrigger: {
      trigger: palco.value,
      start: 'top top',
      end: `+=${telas.length * 70}%`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (st) => {
        atual.value = Math.min(telas.length - 1, Math.round(st.progress * (telas.length - 1)))
      },
    },
  })

  tl.from(q('.moldura'), { rotateX: 14, rotateY: -12, scale: 0.92, duration: 1, ease: 'power2.out' })
  for (let i = 1; i < telas.length; i++) {
    tl.to(imgs[i - 1]!, { autoAlpha: 0, scale: 0.98, duration: 0.6 }, `t${i}`)
      .to(imgs[i]!, { autoAlpha: 1, scale: 1, duration: 0.6 }, `t${i}`)
      .to(legendas[i - 1]!, { autoAlpha: 0, y: -20, duration: 0.4 }, `t${i}`)
      .to(legendas[i]!, { autoAlpha: 1, y: 0, duration: 0.4 }, `t${i}+=0.2`)
      .to({}, { duration: 0.5 })
  }
})
</script>

<template>
  <section id="app" ref="raiz" aria-labelledby="app-titulo" class="relative">
    <div ref="palco" class="relative flex min-h-dvh items-center overflow-hidden py-20">
      <!-- brilho roxo atrás do tablet -->
      <div class="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[70vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-deslize-700/25 blur-[120px]" />

      <div class="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.45fr_0.8fr] lg:gap-14">
        <div class="[perspective:1400px]">
          <div class="moldura relative rounded-[1.6rem] border border-white/10 bg-[#0a090d] p-[1.6%] shadow-2xl shadow-deslize-950/60 sm:rounded-[2.2rem]">
            <InspiraBorderBeam :size="260" :duration="12" :border-width="1.5" color-from="#b6a2e2" color-to="#5b3f9e" />
            <div class="relative aspect-[16/10] overflow-hidden rounded-[1rem] bg-tinta sm:rounded-[1.4rem]">
              <template v-if="!reduzido">
                <NuxtImg
                  v-for="(t, i) in telas"
                  :key="t.img"
                  :src="t.img"
                  :alt="t.alt"
                  width="1600"
                  height="1000"
                  :loading="i === 0 ? 'eager' : 'lazy'"
                  class="tela-img absolute inset-0 h-full w-full object-cover"
                />
              </template>
              <NuxtImg
                v-else
                :src="telas[atual]!.img"
                :alt="telas[atual]!.alt"
                width="1600"
                height="1000"
                class="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <!-- câmera frontal -->
            <span class="absolute left-1/2 top-[0.8%] hidden h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/15 sm:block" />
          </div>
        </div>

        <div>
          <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">O app</p>
          <h2 id="app-titulo" class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Simples por fora, sério por dentro.
          </h2>

          <div class="mt-8 grid min-h-[11rem]">
            <template v-if="!reduzido">
              <div
                v-for="(t, i) in telas"
                :key="t.titulo"
                class="tela-legenda [grid-area:1/1]"
                :aria-hidden="i !== atual"
              >
                <p class="font-display text-sm tabular-nums text-zinc-500">
                  {{ String(i + 1).padStart(2, '0') }} / {{ String(telas.length).padStart(2, '0') }}
                </p>
                <h3 class="mt-2 text-xl font-semibold text-white">{{ t.titulo }}</h3>
                <p class="mt-3 leading-relaxed text-zinc-400">{{ t.texto }}</p>
              </div>
            </template>
            <div v-else>
              <p class="font-display text-sm tabular-nums text-zinc-500">
                {{ String(atual + 1).padStart(2, '0') }} / {{ String(telas.length).padStart(2, '0') }}
              </p>
              <h3 class="mt-2 text-xl font-semibold text-white">{{ telas[atual]!.titulo }}</h3>
              <p class="mt-3 leading-relaxed text-zinc-400">{{ telas[atual]!.texto }}</p>
            </div>
          </div>

          <div class="mt-6 flex gap-2" :role="reduzido ? 'tablist' : undefined" aria-label="Telas do app">
            <component
              :is="reduzido ? 'button' : 'span'"
              v-for="(t, i) in telas"
              :key="t.img"
              :type="reduzido ? 'button' : undefined"
              :role="reduzido ? 'tab' : undefined"
              :aria-selected="reduzido ? i === atual : undefined"
              :aria-label="reduzido ? t.titulo : undefined"
              class="h-1.5 rounded-full transition-all duration-500"
              :class="[i === atual ? 'w-8 bg-deslize-300' : 'w-3 bg-white/15', reduzido && 'cursor-pointer hover:bg-white/40']"
              @click="reduzido && (atual = i)"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
