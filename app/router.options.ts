import type { RouterConfig } from '@nuxt/schema'
import type Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// A rolagem das âncoras é feita por rolarPara (Lenis), não pelo roteador: os dois juntos
// brigavam quando o link era clicado várias vezes.
export default <RouterConfig>{
  scrollBehavior(to, _from, salvo) {
    if (salvo) return salvo
    if (to.hash) {
      // vindo de outra página: espera a página montar e rola até a seção
      const nuxtApp = useNuxtApp()
      return new Promise((ok) => {
        let feito = false
        const rolar = () => {
          if (feito) return
          feito = true
          // as cenas da página nova precisam medir o layout antes (o fim da cena do Objetivo)
          ScrollTrigger.refresh()
          rolarPara(nuxtApp.$lenis as Lenis | null, to.hash, true)
          ok(false)
        }
        nuxtApp.hooks.hookOnce('page:finish', () => { setTimeout(rolar, 150) })
        setTimeout(rolar, 800) // garantia, se a página não for trocada
      })
    }
    return { top: 0 }
  },
}
