import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useMusic(src) {
  const playing = ref(false)
  const available = Boolean(src)
  let audio = null
  let resumeOnReturn = false

  const ensure = () => {
    if (!audio && src) {
      audio = new Audio(src)
      audio.loop = true
      audio.volume = 0.6
    }
    return audio
  }

  async function play() {
    const a = ensure()
    if (!a) return
    try {
      await a.play()
      playing.value = true
    } catch {
      playing.value = false
    }
  }
  function pause() {
    audio?.pause()
    playing.value = false
  }
  const toggle = () => (playing.value ? pause() : play())

  // Jeda otomatis saat tab disembunyikan, lanjut saat kembali
  function onVisibility() {
    if (document.hidden) {
      resumeOnReturn = playing.value
      if (resumeOnReturn) audio?.pause()
    } else if (resumeOnReturn) {
      audio?.play().catch(() => {})
      resumeOnReturn = false
    }
  }
  onMounted(() => document.addEventListener('visibilitychange', onVisibility))
  onBeforeUnmount(() => {
    document.removeEventListener('visibilitychange', onVisibility)
    audio?.pause()
  })

  return { playing, available, play, pause, toggle }
}
