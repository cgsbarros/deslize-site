<script setup lang="ts">
const autor = {
  nome: 'Cauã Barros',
  papel: 'Acadêmico de Ciência e Tecnologia na UFMA',
  email: 'barroscgs@gmail.com',
  linkedin: 'https://www.linkedin.com/in/barroscgs',
}

const raiz = ref<HTMLElement | null>(null)
useCena(raiz, (gsap) => {
  const q = gsap.utils.selector(raiz.value)
  gsap.from(q('.entra'), {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: raiz.value, start: 'top 70%' },
  })
})
</script>

<template>
  <section id="quem-sou-eu" ref="raiz" aria-labelledby="quem-titulo" class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
    <div class="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16">
      <figure class="entra relative mx-auto w-full max-w-[17rem] sm:max-w-sm">
        <!-- moldura em linha fina, deslocada, no estilo dos desenhos do site -->
        <div class="absolute -inset-2 translate-x-2 translate-y-2 rounded-[2rem] sm:-inset-3 sm:translate-x-3 sm:translate-y-3 border border-deslize-300/30" aria-hidden="true" />
        <div class="relative overflow-hidden rounded-[2rem] border border-white/10 bg-tinta-2">
          <NuxtImg
            src="/img/caua-barros.webp"
            :alt="`Foto de ${autor.nome}`"
            width="800"
            height="1000"
            loading="lazy"
            class="aspect-[4/5] h-auto w-full object-cover"
          />
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-tinta/80 to-transparent" />
        </div>
      </figure>

      <div>
        <p class="entra font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">Quem sou eu</p>
        <h2 id="quem-titulo" class="entra mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">
          {{ autor.nome }}
        </h2>
        <p class="entra mt-3 text-lg text-deslize-200">{{ autor.papel }}</p>

        <div class="entra mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-zinc-400">
          <p>
            Criei o Deslize porque uso o tablet ao lado do computador todos os dias e cansei de
            alternar entre dois teclados e dois mouses. Eu queria que o tablet fosse só mais uma tela
            da mesa: levar o cursor até a borda e continuar trabalhando.
          </p>
          <p>
            Não achei um jeito simples de fazer isso no Android, então comecei a construir o meu.
            O Deslize é um projeto independente, gratuito, sem anúncios e sem coleta de dados.
          </p>
        </div>

        <div class="entra mt-9 flex flex-wrap items-center gap-3">
          <UButton
            :to="autor.linkedin"
            target="_blank"
            rel="noopener"
            size="lg"
            icon="i-ph-linkedin-logo"
            class="rounded-full px-5"
          >
            LinkedIn
          </UButton>
          <UButton
            :to="`mailto:${autor.email}`"
            size="lg"
            color="neutral"
            variant="outline"
            icon="i-ph-envelope-simple"
            class="rounded-full px-5"
          >
            {{ autor.email }}
          </UButton>
        </div>
        <p class="entra mt-4 text-sm text-zinc-500">Dúvidas, sugestões ou algum problema com o app? Escreva para esse e-mail.</p>
      </div>
    </div>
  </section>
</template>
