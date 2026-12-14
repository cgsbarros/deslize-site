<script setup lang="ts">
// "Objetivo": o problema e a solução, contados pela rolagem.
// A seção fica presa na tela e a rolagem avança a história em três passos.
const passos = [
  {
    rotulo: 'O problema',
    titulo: 'Dois aparelhos, dois teclados, dois mouses.',
    texto:
      'Quem usa o tablet ao lado do computador vive trocando de mão: digita num teclado, larga, pega o outro, toca na tela, volta. A mesa enche de periférico e a atenção se perde a cada troca.',
  },
  {
    rotulo: 'A ideia',
    titulo: 'Uma mesa, um teclado, um mouse.',
    texto:
      'O Deslize trata o tablet como mais uma tela do computador, ao lado do monitor. O teclado e o mouse que você já usa passam a valer para os dois aparelhos.',
  },
  {
    rotulo: 'O resultado',
    titulo: 'O cursor atravessa a borda.',
    texto:
      'Leve a seta até a borda do monitor e ela continua no tablet, com clique, roda e atalhos. Copie de um lado e cole do outro: a área de transferência é uma só.',
  },
]

const raiz = ref<HTMLElement | null>(null)
const palco = ref<HTMLElement | null>(null)
const passo = ref(0)
const reduzido = useMovimentoReduzido()

useCena(raiz, (gsap) => {
  const q = gsap.utils.selector(raiz.value)
  const caminho = (s: string) => q(s)[0] as unknown as SVGPathElement
  const textos = q('.passo-texto')

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: palco.value,
      start: 'top top',
      end: '+=260%',
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      onUpdate: (st) => {
        const t = st.progress * tl.duration()
        passo.value = t < tl.labels.ideia! ? 0 : t < tl.labels.resultado! ? 1 : 2
      },
    },
  })

  gsap.set(textos.slice(1), { autoAlpha: 0, y: 24 })
  gsap.set([q('.ponte'), q('.cursor')], { opacity: 1 })
  gsap.set(q('.ponte-linha'), { drawSVG: 0 })
  gsap.set(q('.cursor'), { opacity: 0 })

  tl.addLabel('problema')
    .from(q('.pc .d, .kit-pc .d, .tablet .d, .kit-tablet .d, .troca .d'), { drawSVG: 0, duration: 3, stagger: 0.06 })
    .from(q('.troca text'), { opacity: 0, duration: 0.8 }, '-=1')
    .to({}, { duration: 0.8 })

    .addLabel('ideia')
    .to(textos[0]!, { autoAlpha: 0, y: -24, duration: 0.6 }, 'ideia')
    .to(textos[1]!, { autoAlpha: 1, y: 0, duration: 0.6 }, 'ideia+=0.4')
    .to(q('.kit-tablet'), { opacity: 0, y: 36, duration: 1.2, ease: 'power1.in' }, 'ideia')
    .to(q('.troca'), { opacity: 0, duration: 0.8 }, 'ideia')
    .to(q('.ponte-linha'), { drawSVG: '100%', duration: 1.2 }, 'ideia+=0.8')
    .to(q('.mouse-pc'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: 1 }, 'ideia+=1.2')
    .to({}, { duration: 0.6 })

    .addLabel('resultado')
    .to(textos[1]!, { autoAlpha: 0, y: -24, duration: 0.6 }, 'resultado')
    .to(textos[2]!, { autoAlpha: 1, y: 0, duration: 0.6 }, 'resultado+=0.4')
    .to(q('.cursor'), { opacity: 1, duration: 0.3 }, 'resultado')
    .to(q('.cursor'), {
      duration: 2.6,
      ease: 'power1.inOut',
      motionPath: { path: caminho('.rota'), align: caminho('.rota'), alignOrigin: [0, 0] },
    }, 'resultado')
    .to(q('.mouse-pc'), { x: 22, duration: 2.6, ease: 'power1.inOut' }, 'resultado')
    .to(q('.borda-a'), { attr: { 'stroke-opacity': 0.9 }, duration: 0.3, yoyo: true, repeat: 1 }, 'resultado+=0.9')
    .to(q('.borda-b'), { attr: { 'stroke-opacity': 0.9 }, duration: 0.3, yoyo: true, repeat: 1 }, 'resultado+=1.3')
    .to(q('.luz'), { opacity: 1, duration: 1 }, 'resultado+=1.6')
    .addLabel('papel')
    .to(q('.papel'), { opacity: 1, duration: 0.3 }, 'papel')
    .to(q('.papel'), {
      duration: 1.8,
      ease: 'power1.inOut',
      motionPath: { path: caminho('.rota-volta'), align: caminho('.rota-volta'), alignOrigin: [0.5, 0.5] },
    }, 'papel')
    .to({}, { duration: 0.8 })
})
</script>

<template>
  <section id="objetivo" ref="raiz" data-rolar-ate="fim" aria-labelledby="objetivo-titulo" class="relative">
    <h2 id="objetivo-titulo" class="sr-only">Objetivo</h2>

    <!-- Com animação: palco preso na tela -->
    <div v-if="!reduzido" ref="palco" class="relative flex min-h-dvh items-center overflow-hidden">
      <div class="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-20 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
        <div class="order-2 md:order-1">
          <ol class="mb-8 flex gap-2" aria-hidden="true">
            <li
              v-for="(p, i) in passos"
              :key="p.rotulo"
              class="h-1 flex-1 rounded-full transition-colors duration-500"
              :class="i <= passo ? 'bg-deslize-400' : 'bg-white/10'"
            />
          </ol>
          <div class="grid">
            <article
              v-for="(p, i) in passos"
              :key="p.rotulo"
              class="passo-texto [grid-area:1/1]"
              :aria-hidden="i !== passo"
            >
              <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">
                0{{ i + 1 }} · {{ p.rotulo }}
              </p>
              <h3 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                {{ p.titulo }}
              </h3>
              <p class="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
                {{ p.texto }}
              </p>
            </article>
          </div>
        </div>
        <div class="order-1 md:order-2">
          <IlustracoesCenaConexao estado="problema" />
        </div>
      </div>
    </div>

    <!-- Sem animação: a história em sequência -->
    <div v-else class="mx-auto max-w-6xl space-y-24 px-5 py-24 sm:px-8">
      <div
        v-for="(p, i) in passos"
        :key="p.rotulo"
        class="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">
            0{{ i + 1 }} · {{ p.rotulo }}
          </p>
          <h3 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">{{ p.titulo }}</h3>
          <p class="mt-5 max-w-md text-lg leading-relaxed text-zinc-400">{{ p.texto }}</p>
        </div>
        <IlustracoesCenaConexao v-if="i !== 1" :estado="i === 0 ? 'problema' : 'solucao'" />
      </div>
    </div>
  </section>
</template>
