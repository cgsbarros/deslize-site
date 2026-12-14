import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import Lenis from 'lenis'

// GSAP + rolagem suave (Lenis). Com "reduzir movimento" ligado no sistema,
// a rolagem fica nativa e as cenas aparecem já no estado final.
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin)

  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis: Lenis | null = null

  if (!reduzir) {
    lenis = new Lenis({ lerp: 0.11 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis!.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  const router = useRouter()
  router.afterEach((to, from) => {
    if (to.path !== from.path) {
      lenis?.scrollTo(0, { immediate: true })
      nextTick(() => ScrollTrigger.refresh())
    }
  })

  nuxtApp.hook('page:finish', () => ScrollTrigger.refresh())

  // Links para seções da página inicial ("/#objetivo", "#baixar"...): na própria página, a
  // rolagem é só nossa. Sem isso o roteador e o Lenis rolavam ao mesmo tempo e, com cliques
  // repetidos, a página parava no lugar errado (ou não rolava, se a hash já estava na URL).
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return
    const url = new URL(a.href, location.href)
    if (url.origin !== location.origin || !url.hash || url.pathname !== location.pathname) return
    if (!document.querySelector(url.hash)) return
    e.preventDefault()
    e.stopPropagation()
    if (location.hash !== url.hash) history.replaceState(history.state, '', url.hash)
    rolarPara(lenis, url.hash)
  }, { capture: true })

  return { provide: { gsap, ScrollTrigger, lenis } }
})
