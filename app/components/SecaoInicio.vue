<script setup lang="ts">
const raiz = ref<HTMLElement | null>(null)

useCena(raiz, (gsap) => {
  const q = gsap.utils.selector(raiz.value)
  gsap.from(q('.entra'), { opacity: 0, y: 28, duration: 0.9, stagger: 0.09, ease: 'power3.out' })
  // ao rolar, o desenho sobe um pouco mais devagar que o texto
  gsap.to(q('.paralaxe'), {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: { trigger: raiz.value, start: 'top top', end: 'bottom top', scrub: true },
  })
})
</script>

<template>
  <section ref="raiz" aria-labelledby="inicio-titulo" class="relative overflow-hidden">
    <!-- grade que pisca, apagando nas bordas -->
    <div class="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]">
      <InspiraFlickeringGrid
        class="absolute inset-0"
        :square-size="3"
        :grid-gap="9"
        color="#9677d0"
        :max-opacity="0.22"
        :flicker-chance="0.12"
      />
    </div>

    <div class="relative mx-auto grid min-h-[calc(100dvh-4rem)] max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
      <div>
        <p class="entra inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-400">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          App Android · chegando à Google Play
        </p>

        <h1 id="inicio-titulo" class="entra mt-7 text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[4.4rem]">
          O mouse do PC,
          <span class="relative whitespace-nowrap">
            <span class="bg-gradient-to-r from-deslize-200 via-deslize-300 to-deslize-500 bg-clip-text text-transparent">deslizando</span>
          </span>
          para o tablet.
        </h1>

        <p class="entra mt-7 max-w-xl text-lg leading-relaxed text-zinc-400">
          O Deslize transforma o seu tablet Android em mais uma tela do computador.
          O cursor atravessa a borda do monitor, o teclado vai junto e a área de transferência
          passa a ser uma só.
        </p>

        <div class="entra mt-9 flex flex-wrap items-center gap-3">
          <UButton to="#objetivo" size="xl" trailing-icon="i-lucide-arrow-down" class="rounded-full px-6">
            Entender a ideia
          </UButton>
          <UButton to="/privacidade" size="xl" color="neutral" variant="ghost" icon="i-ph-shield-check" class="rounded-full px-5">
            Política de privacidade
          </UButton>
        </div>

        <ul class="entra mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
          <li class="flex items-center gap-2"><UIcon name="i-ph-check" class="text-deslize-300" /> Gratuito</li>
          <li class="flex items-center gap-2"><UIcon name="i-ph-check" class="text-deslize-300" /> Sem conta e sem anúncios</li>
          <li class="flex items-center gap-2"><UIcon name="i-ph-check" class="text-deslize-300" /> Nada sai da sua rede</li>
        </ul>
      </div>

      <div class="paralaxe">
        <IlustracoesCenaHero />
      </div>
    </div>
  </section>
</template>
