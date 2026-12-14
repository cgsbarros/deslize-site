<template>
  <section aria-labelledby="priv-titulo" class="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
    <div class="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-deslize-800/50 via-tinta-2 to-tinta p-8 sm:p-14">
      <InspiraBorderBeam :size="200" :duration="16" color-from="#d4c8ef" color-to="#5b3f9e" />
      <div class="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
        <div>
          <UIcon name="i-ph-shield-check" class="h-9 w-9 text-deslize-300" />
          <h2 id="priv-titulo" class="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Nada sai da sua rede.
          </h2>
          <p class="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">
            O Deslize não coleta, não vende e não envia dados para o desenvolvedor nem para terceiros.
            Sem conta, sem anúncios, sem analytics. O que o app troca vai só entre o tablet e o computador
            que você configurou.
          </p>
        </div>
        <div class="flex flex-col gap-3 md:items-end">
          <UButton to="/privacidade" size="xl" trailing-icon="i-lucide-arrow-up-right" class="rounded-full px-6">
            Política de privacidade
          </UButton>
          <UButton to="/termos" size="xl" color="neutral" variant="outline" class="rounded-full px-6">
            Termos de uso
          </UButton>
        </div>
      </div>
    </div>
  </section>
</template>
