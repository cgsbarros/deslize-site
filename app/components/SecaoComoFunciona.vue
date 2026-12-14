<script setup lang="ts">
const etapas = [
  { titulo: 'Instale o programa no PC', texto: 'O Deslize para Windows roda perto do relógio e manda o mouse, o teclado e a área de transferência para o tablet. Durante o beta ele é enviado pelo próprio desenvolvedor.' },
  { titulo: 'Pareie pelo QR code', texto: 'Com os dois na mesma rede (Wi-Fi de casa ou Tailscale), leia o QR code da janela do PC com o app. É uma vez só.' },
  { titulo: 'Leve o mouse até a borda', texto: 'Escolha de que lado do monitor o tablet fica. Passou da borda, o cursor está no tablet.' },
]
</script>

<template>
  <section aria-labelledby="como-titulo" class="border-y border-white/5 bg-tinta-2/60">
    <div class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">Como funciona</p>
      <h2 id="como-titulo" class="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
        Três passos, e o tablet entra na mesa.
      </h2>

      <ol class="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <li v-for="(e, i) in etapas" :key="e.titulo" class="relative">
          <div class="flex items-center gap-4">
            <span class="font-display text-5xl font-semibold text-transparent [-webkit-text-stroke:1px_#9677d0]">
              {{ i + 1 }}
            </span>
            <span v-if="i < etapas.length - 1" class="hidden h-px flex-1 bg-gradient-to-r from-deslize-400/50 to-transparent md:block" />
          </div>
          <h3 class="mt-5 text-lg font-semibold text-white">{{ e.titulo }}</h3>
          <p class="mt-2.5 leading-relaxed text-zinc-400">{{ e.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
