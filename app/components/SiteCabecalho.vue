<script setup lang="ts">
const links = [
  { label: 'Objetivo', to: '/#objetivo' },
  { label: 'O app', to: '/#app' },
  { label: 'Baixar', to: '/#baixar' },
  { label: 'Quem sou eu', to: '/#quem-sou-eu' },
  { label: 'Privacidade', to: '/privacidade' },
]
const aberto = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (aberto.value = false))
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/5 bg-tinta/85 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <NuxtLink to="/" class="group flex items-center gap-2.5" aria-label="Deslize, página inicial">
        <MarcaDeslize :tamanho="30" class="transition-transform duration-300 group-hover:-rotate-6" />
        <span class="font-display text-lg font-semibold tracking-tight text-white">Deslize</span>
      </NuxtLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Principal">
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="rounded-full px-4 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          {{ l.label }}
        </NuxtLink>
      </nav>

      <UButton
        class="md:hidden"
        color="neutral"
        variant="ghost"
        :icon="aberto ? 'i-lucide-x' : 'i-lucide-menu'"
        :aria-expanded="aberto"
        aria-controls="menu-movel"
        aria-label="Menu"
        @click="aberto = !aberto"
      />
    </div>

    <nav
      v-show="aberto"
      id="menu-movel"
      class="border-t border-white/5 px-5 pb-4 md:hidden"
      aria-label="Principal (celular)"
    >
      <NuxtLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="block rounded-lg px-3 py-3 text-base text-zinc-300 hover:bg-white/5 hover:text-white"
      >
        {{ l.label }}
      </NuxtLink>
    </nav>
  </header>
</template>
