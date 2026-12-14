<script setup lang="ts">
// Página de texto legal, lida de content/<slug>.md.
const props = defineProps<{ caminho: string }>()

const { data: doc } = await useAsyncData(`legal-${props.caminho}`, () =>
  queryCollection('legal').path(props.caminho).first(),
)
if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Página não encontrada', fatal: true })
}

useSeoMeta({
  title: `${doc.value.title} · Deslize`,
  ogTitle: `${doc.value.title} · Deslize`,
  description: doc.value.description,
  ogDescription: doc.value.description,
  ogUrl: `https://deslize-app.pages.dev${props.caminho}`,
})
</script>

<template>
  <article v-if="doc" class="mx-auto max-w-3xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
    <NuxtLink to="/" class="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white">
      <UIcon name="i-lucide-arrow-left" class="h-4 w-4" /> Voltar ao início
    </NuxtLink>
    <h1 class="mt-8 text-4xl font-semibold leading-tight text-white sm:text-5xl">{{ doc.title }}</h1>
    <p class="mt-4 text-sm text-zinc-500">Última atualização: {{ doc.atualizado }}</p>
    <nav class="mt-6 flex gap-4 text-sm" aria-label="Textos legais">
      <NuxtLink to="/privacidade" class="text-zinc-400 hover:text-white" active-class="!text-deslize-300">Privacidade</NuxtLink>
      <NuxtLink to="/termos" class="text-zinc-400 hover:text-white" active-class="!text-deslize-300">Termos de uso</NuxtLink>
    </nav>
    <div class="legal mt-10 border-t border-white/10 pt-4">
      <ContentRenderer :value="doc" />
    </div>
  </article>
</template>
