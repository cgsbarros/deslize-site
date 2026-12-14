<script setup lang="ts">
// Ícone do app redesenhado em linha: o tablet, a seta e o rastro do deslize.
defineProps<{ tamanho?: number }>()
</script>

<template>
  <svg
    :width="tamanho ?? 28"
    :height="tamanho ?? 28"
    viewBox="16 16 76 76"
    aria-hidden="true"
  >
    <rect x="16" y="16" width="76" height="76" rx="18" fill="#5B3F9E" />
    <path d="M49,32 H75 A5,5 0 0 1 80,37 V71 A5,5 0 0 1 75,76 H49 A5,5 0 0 1 44,71 V37 A5,5 0 0 1 49,32 Z" stroke="#fff" stroke-width="4" fill="none" />
    <path d="M58,70 H66" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    <path d="M24,50 H38 M29,56 H38 M24,62 H36" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    <path d="M44,44 L44,68 L49.5,62.5 L54,72 L58.5,70 L54,60.5 L61.5,60.5 Z" fill="#fff" stroke="#3e2d69" stroke-width="2.5" stroke-linejoin="round" />
  </svg>
</template>
