<script setup lang="ts">
// Desenho do "Objetivo": dois aparelhos com dois teclados e dois mouses (o problema)
// e um mouse só controlando os dois, com o cursor atravessando (a solução).
// A animação (por rolagem) fica em SecaoObjetivo; aqui só o desenho.
// `estado` define o que aparece sem animação (movimento reduzido).
withDefaults(defineProps<{ estado?: 'problema' | 'solucao' | 'animado' }>(), { estado: 'animado' })
</script>

<template>
  <svg
    viewBox="0 0 800 470"
    class="h-auto w-full"
    role="img"
    :aria-label="estado === 'problema'
      ? 'Um computador e um tablet, cada um com o seu teclado e o seu mouse'
      : 'Um só teclado e um só mouse controlando o computador e o tablet; o cursor passa de uma tela para a outra'"
  >
    <defs>
      <radialGradient id="luz-tablet" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#7a58bd" stop-opacity=".45" />
        <stop offset="1" stop-color="#7a58bd" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- luz que acende no tablet quando o cursor chega -->
    <ellipse
      class="luz"
      cx="610" cy="165" rx="185" ry="135"
      fill="url(#luz-tablet)"
      :opacity="estado === 'solucao' ? 1 : 0"
    />

    <!-- Computador -->
    <g class="pc">
      <rect class="traco d" x="40" y="40" width="320" height="200" rx="10" />
      <rect class="traco traco-fraco d" x="52" y="52" width="296" height="176" rx="4" />
      <path class="traco d" d="M180 240 v30 M220 240 v30 M146 272 h108" />
      <path class="traco traco-fraco d" d="M78 86 h120 M78 104 h180 M78 122 h150" />
    </g>
    <g class="kit-pc">
      <rect class="traco d" x="60" y="322" width="220" height="58" rx="8" />
      <path class="traco traco-fraco d" d="M76 338 h188 M76 351 h188 M108 364 h124" />
      <g class="mouse-pc">
        <rect class="traco d" x="306" y="322" width="34" height="56" rx="17" />
        <path class="traco d" d="M323 322 v16" />
      </g>
    </g>

    <!-- Tablet -->
    <g class="tablet">
      <rect class="traco d" x="460" y="70" width="300" height="190" rx="18" />
      <rect class="traco traco-fraco d" x="473" y="83" width="274" height="164" rx="8" />
      <path class="traco traco-fraco d" d="M600 252 h20" />
    </g>

    <!-- O problema: o segundo kit, só do tablet -->
    <g class="kit-tablet" :opacity="estado === 'solucao' ? 0 : 1">
      <rect class="traco d" x="480" y="330" width="190" height="50" rx="8" />
      <path class="traco traco-fraco d" d="M494 344 h162 M494 356 h162 M520 367 h110" />
      <rect class="traco d" x="694" y="328" width="30" height="50" rx="15" />
      <path class="traco d" d="M709 328 v14" />
    </g>

    <!-- A troca de mãos: setas de ida e volta entre os dois kits -->
    <g class="troca" :opacity="estado === 'solucao' ? 0 : 1">
      <path class="traco traco-tracejado d" d="M200 412 C 300 452, 470 452, 572 412" />
      <path class="traco d" d="M560 404 l13 8 l-12 9" />
      <path class="traco d" d="M212 404 l-13 8 l12 9" />
      <text x="386" y="462" text-anchor="middle" fill="#9d93b5" font-size="12" font-family="Space Grotesk, sans-serif" letter-spacing="2">LARGA UM, PEGA O OUTRO</text>
    </g>

    <!-- A solução: a ponte entre as bordas e o cursor que atravessa -->
    <g class="ponte" :opacity="estado === 'problema' ? 0 : 1">
      <path class="traco traco-tracejado ponte-linha" d="M360 140 C 395 140, 425 165, 460 165" />
      <path class="traco borda-a" d="M360 60 v160" stroke="#e9e3f7" stroke-width="2.5" :stroke-opacity="estado === 'solucao' ? 0.9 : 0" />
      <path class="traco borda-b" d="M460 90 v150" stroke="#e9e3f7" stroke-width="2.5" :stroke-opacity="estado === 'solucao' ? 0.9 : 0" />
    </g>

    <path class="rota-volta" d="M640 160 C 580 182, 500 184, 430 170 S 310 150, 250 160" fill="none" stroke="none" />
    <path class="rota" d="M230 110 C 300 112, 340 138, 380 144 S 460 168, 560 160 S 620 150, 640 140" fill="none" stroke="none" />

    <!-- Área de transferência: um "papel" que vai do tablet ao PC -->
    <g class="papel" :opacity="estado === 'solucao' ? 1 : 0" :transform="estado === 'solucao' ? 'translate(250 160)' : 'translate(640 160)'">
      <rect x="-14" y="-18" width="28" height="36" rx="4" fill="#16131e" stroke="#e9e3f7" stroke-width="1.5" />
      <path d="M-7 -8 h14 M-7 -1 h14 M-7 6 h9" stroke="#b6a2e2" stroke-width="1.5" stroke-linecap="round" />
    </g>

    <g
      class="cursor"
      :opacity="estado === 'problema' ? 0 : 1"
      :transform="estado === 'solucao' ? 'translate(640 140)' : 'translate(230 110)'"
    >
      <path d="M0 0 L0 22 L5.8 16.8 L10 25.4 L13.7 23.8 L9.6 15.3 L16.9 15.3 Z" fill="#fff" stroke="#3e2d69" stroke-width="1.8" stroke-linejoin="round" />
    </g>

    <text x="200" y="300" text-anchor="middle" fill="#9d93b5" font-size="12" font-family="Space Grotesk, sans-serif" letter-spacing="2">COMPUTADOR</text>
    <text x="610" y="296" text-anchor="middle" fill="#9d93b5" font-size="12" font-family="Space Grotesk, sans-serif" letter-spacing="2">TABLET</text>
  </svg>
</template>
