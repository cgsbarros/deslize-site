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
    lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } })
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

  return { provide: { gsap, ScrollTrigger, lenis } }
})
