<script setup lang="ts">
const ano = 2026
</script>

<template>
  <footer class="border-t border-white/5">
    <div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <NuxtLink to="/" class="flex items-center gap-2.5">
          <MarcaDeslize :tamanho="28" />
          <span class="font-display text-lg font-semibold text-white">Deslize</span>
        </NuxtLink>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
          O mouse e o teclado do PC direto no seu tablet ou celular Android.
          Um projeto independente, feito no Brasil.
        </p>
      </div>

      <div>
        <p class="font-display text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Site</p>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><NuxtLink to="/#objetivo" class="text-zinc-400 hover:text-white">Objetivo</NuxtLink></li>
          <li><NuxtLink to="/#app" class="text-zinc-400 hover:text-white">O app</NuxtLink></li>
          <li><NuxtLink to="/#baixar" class="text-zinc-400 hover:text-white">Baixar</NuxtLink></li>
          <li><NuxtLink to="/#quem-sou-eu" class="text-zinc-400 hover:text-white">Quem sou eu</NuxtLink></li>
        </ul>
      </div>

      <div>
        <p class="font-display text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Legal</p>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><NuxtLink to="/privacidade" class="text-zinc-400 hover:text-white">Política de privacidade</NuxtLink></li>
          <li><NuxtLink to="/termos" class="text-zinc-400 hover:text-white">Termos de uso</NuxtLink></li>
        </ul>
      </div>
    </div>

    <div class="mx-auto max-w-6xl border-t border-white/5 px-5 py-6 text-xs leading-relaxed text-zinc-600 sm:px-8">
      © {{ ano }} Deslize. Deskflow, Barrier, Android e Windows são marcas de seus respectivos donos;
      o Deslize é um projeto independente, sem vínculo com eles.
    </div>
  </footer>
</template>
