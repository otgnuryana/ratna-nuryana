// v-reveal            -> muncul saat masuk viewport
// v-reveal="200"      -> sama, dengan jeda 200ms
export default {
  mounted(el, { value }) {
    el.classList.add('reveal')
    if (typeof value === 'number') el.style.setProperty('--d', `${value}ms`)
    if (!('IntersectionObserver' in window)) return el.classList.add('is-in')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('is-in')
        io.disconnect()
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    el._io = io
  },
  unmounted(el) {
    el._io?.disconnect()
  }
}
