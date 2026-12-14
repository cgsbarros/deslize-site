<script setup lang="ts">
// TEXTO PROVISÓRIO: trocar pelos tópicos do autor (nome, formação, o que motivou o app, contato).
const provisorio = true
</script>

<template>
  <section id="quem-sou-eu" aria-labelledby="quem-titulo" class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
    <div class="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
      <div class="relative mx-auto aspect-square w-56 sm:w-64">
        <!-- lugar da foto: troque por <NuxtImg src="/img/autor.webp" ...> -->
        <div class="absolute inset-0 rounded-[2rem] border border-white/10 bg-gradient-to-br from-deslize-800/60 to-tinta-2" />
        <svg viewBox="0 0 200 200" class="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle class="traco traco-fraco" cx="100" cy="82" r="30" />
          <path class="traco traco-fraco" d="M48 162 C 58 128, 142 128, 152 162" />
        </svg>
      </div>

      <div>
        <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">Quem sou eu</p>
        <h2 id="quem-titulo" class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Quem faz o Deslize.
        </h2>

        <div
          v-if="provisorio"
          class="mt-6 rounded-xl border border-dashed border-amber-400/40 bg-amber-400/5 px-4 py-3 text-sm text-amber-200"
          role="note"
        >
          Texto provisório: esta seção ainda vai receber a apresentação do autor.
        </div>

        <p class="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
          Desenvolvedor brasileiro que trabalha com o tablet ao lado do computador e cansou de trocar de
          teclado. O Deslize nasceu para resolver esse incômodo do dia a dia e é mantido de forma
          independente, sem anúncios e sem coletar dados.
        </p>
      </div>
    </div>
  </section>
</template>
