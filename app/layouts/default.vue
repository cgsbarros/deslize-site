<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-tinta"
    >Pular para o conteúdo</a>
    <SiteCabecalho />
    <main id="conteudo" class="flex-1">
      <slot />
    </main>
    <SiteRodape />
  </div>
</template>
