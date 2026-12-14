import type Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ALTURA_CABECALHO = 72

/**
 * Rola até uma seção da página inicial (#objetivo, #baixar...).
 * Um só responsável pela rolagem: com Lenis, ele anima; sem (movimento reduzido), a rolagem
 * nativa. Clicar várias vezes só reaponta para o mesmo alvo, sem brigar com o roteador.
 *
 * Seções com `data-rolar-ate="fim"` e uma cena presa na tela (ScrollTrigger com pin) param no
 * fim da cena, com a animação já completa (ex.: Objetivo, para ver o desenho inteiro).
 */
export function rolarPara(lenis: Lenis | null, hash: string, imediato = false) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return

  let alvo: number | null = null
  if (el.dataset.rolarAte === 'fim') {
    const cena = ScrollTrigger.getAll().find(t => t.pin && el.contains(t.trigger as Node))
    if (cena) alvo = cena.end
  }

  if (lenis) {
    // o Lenis guarda a altura da página; numa página recém-montada ela pode estar velha
    // e cortaria o alvo
    lenis.resize()
    if (alvo !== null) lenis.scrollTo(alvo, { duration: 1.4, immediate: imediato, force: true })
    else lenis.scrollTo(el, { offset: -ALTURA_CABECALHO, duration: 1.1, immediate: imediato, force: true })
  }
  else {
    const top = alvo ?? el.getBoundingClientRect().top + window.scrollY - ALTURA_CABECALHO
    window.scrollTo({ top, behavior: 'auto' })
  }
}
