<script setup lang="ts">
import { renderSVG } from 'uqr'
import type { Instalador } from '~~/shared/types/instalador'

// Instalador do Windows: vem da última release do app, baixado no build (modules/instalador.ts).
const instalador = useRuntimeConfig().public.instalador as Instalador | null
const { loja } = useAppConfig()

const tamanho = instalador ? `${(instalador.tamanho / 1048576).toFixed(1).replace('.', ',')} MB` : ''
const data = instalador
  ? new Date(instalador.data).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' })
  : ''

// QR code gerado no build, em SVG (escuro sobre branco, para qualquer câmera ler)
const qr = renderSVG(loja.playUrl, { ecc: 'M', border: 2, pixelSize: 1, whiteColor: '#ffffff', blackColor: '#0f0d15' })
</script>

<template>
  <section id="baixar" aria-labelledby="baixar-titulo" class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
    <p class="font-display text-xs font-semibold uppercase tracking-[0.2em] text-deslize-300">Baixar</p>
    <h2 id="baixar-titulo" class="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
      Um programa no PC, um app no tablet ou no celular.
    </h2>

    <div class="mt-14 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
      <!-- Windows -->
      <article class="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-deslize-900/50 via-tinta-2 to-tinta-2 p-8 sm:p-10">
        <div class="flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
            <UIcon name="i-ph-windows-logo" class="h-5 w-5 text-deslize-300" />
          </span>
          <div>
            <h3 class="text-xl font-semibold text-white">Deslize para Windows</h3>
            <p class="text-sm text-zinc-500">Windows 10 ou 11, 64 bits</p>
          </div>
        </div>

        <p class="mt-6 max-w-md leading-relaxed text-zinc-400">
          O programa do computador manda o mouse, o teclado e a área de transferência para o tablet ou o celular.
          Fica perto do relógio do Windows e mostra o QR code para parear.
        </p>

        <template v-if="instalador">
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <UButton
              :to="instalador.arquivo"
              :download="instalador.nome"
              external
              size="xl"
              icon="i-lucide-download"
              class="rounded-full px-6"
            >
              Baixar o instalador
            </UButton>
            <p class="text-sm tabular-nums text-zinc-500">
              Versão {{ instalador.versao }} · {{ tamanho }} · {{ data }}
            </p>
          </div>

          <div class="mt-8 rounded-xl border border-white/[0.07] bg-black/20 p-4 text-sm leading-relaxed text-zinc-400">
            <p>
              <UIcon name="i-ph-info" class="mr-1 inline h-4 w-4 align-[-3px] text-deslize-300" />
              O instalador ainda não tem assinatura digital. Se aparecer <strong class="text-zinc-200">“O Windows protegeu o computador”</strong>,
              clique em <strong class="text-zinc-200">Mais informações</strong> e depois em <strong class="text-zinc-200">Executar assim mesmo</strong>.
            </p>
            <details class="mt-3">
              <summary class="cursor-pointer text-zinc-500 hover:text-zinc-300">Conferir o arquivo (SHA-256)</summary>
              <code class="mt-2 block break-all font-mono text-xs text-zinc-400">{{ instalador.sha256 }}</code>
            </details>
          </div>
        </template>

        <div v-else class="mt-8 flex flex-wrap items-center gap-4">
          <UButton size="xl" icon="i-lucide-clock" color="neutral" variant="subtle" class="rounded-full px-6" disabled>
            Em breve
          </UButton>
          <p class="text-sm text-zinc-500">O instalador vai estar disponível aqui em breve.</p>
        </div>
      </article>

      <!-- Android -->
      <article class="flex flex-col rounded-[1.75rem] border border-white/10 bg-tinta-2 p-8 sm:p-10">
        <div class="flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
            <UIcon name="i-ph-google-play-logo" class="h-5 w-5 text-deslize-300" />
          </span>
          <div>
            <h3 class="text-xl font-semibold text-white">Deslize para Android</h3>
            <p class="text-sm text-zinc-500">Android 11 ou mais novo</p>
          </div>
        </div>

        <div class="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div class="relative shrink-0">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div
              class="h-36 w-36 overflow-hidden rounded-2xl bg-white p-2 [&>svg]:h-full [&>svg]:w-full"
              :class="!loja.publicado && 'opacity-25 blur-[3px]'"
              role="img"
              :aria-label="loja.publicado ? 'QR code para a página do Deslize na Google Play' : 'QR code da Google Play (ainda indisponível)'"
              v-html="qr"
            />
            <span
              v-if="!loja.publicado"
              class="absolute inset-0 flex items-center justify-center text-center font-display text-sm font-semibold leading-tight text-white"
            >Em breve<br>na Google Play</span>
          </div>
          <div>
            <p class="leading-relaxed text-zinc-400">
              <template v-if="loja.publicado">
                Aponte a câmera do tablet para o QR code, ou abra a página do app direto na loja.
              </template>
              <template v-else>
                O app está em teste na Google Play. Quando for publicado, é só apontar a câmera do tablet para o QR code.
              </template>
            </p>
            <UButton
              v-if="loja.publicado"
              :to="loja.playUrl"
              target="_blank"
              size="lg"
              color="neutral"
              variant="outline"
              trailing-icon="i-lucide-arrow-up-right"
              class="mt-4 rounded-full px-5"
            >
              Abrir na Google Play
            </UButton>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
