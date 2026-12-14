import type { gsap as Gsap } from 'gsap'

/**
 * Monta animações GSAP só no navegador e só quando o sistema não pede
 * movimento reduzido. Tudo é desfeito ao sair da página.
 */
export function useCena(
  escopo: Ref<HTMLElement | null | undefined>,
  montar: (g: typeof Gsap) => void,
) {
  let mm: ReturnType<typeof Gsap.matchMedia> | undefined
  onMounted(() => {
    const g = useNuxtApp().$gsap as typeof Gsap
    mm = g.matchMedia(escopo.value ?? undefined)
    mm.add('(prefers-reduced-motion: no-preference)', () => montar(g))
  })
  onBeforeUnmount(() => mm?.revert())
}

/** true quando o sistema pede movimento reduzido (sempre false no build). */
export function useMovimentoReduzido() {
  const reduzido = ref(false)
  onMounted(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduzido.value = mq.matches
    mq.addEventListener('change', (e) => (reduzido.value = e.matches))
  })
  return reduzido
}
