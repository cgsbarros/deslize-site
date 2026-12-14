import type Lenis from 'lenis'

const ALTURA_CABECALHO = 72

/**
 * Rola até uma seção da página inicial (#objetivo, #baixar...).
 * Um só responsável pela rolagem: com Lenis, ele anima; sem (movimento reduzido), a rolagem
 * nativa. Clicar várias vezes só reaponta para o mesmo alvo, sem brigar com o roteador.
 */
export function rolarPara(lenis: Lenis | null, hash: string, imediato = false) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset: -ALTURA_CABECALHO, duration: 1.1, immediate: imediato, force: true })
  }
  else {
    const top = el.getBoundingClientRect().top + window.scrollY - ALTURA_CABECALHO
    window.scrollTo({ top, behavior: 'auto' })
  }
}
