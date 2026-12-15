import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

export function useCountdown(target) {
  const end = new Date(target).getTime()
  const now = ref(Date.now())
  let timer

  onMounted(() => {
    now.value = Date.now()
    timer = setInterval(() => (now.value = Date.now()), 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  const diff = computed(() => Math.max(0, end - now.value))
  const finished = computed(() => diff.value === 0)
  const parts = computed(() => {
    const s = Math.floor(diff.value / 1000)
    return [
      { label: 'Hari', value: Math.floor(s / 86400) },
      { label: 'Jam', value: Math.floor((s % 86400) / 3600) },
      { label: 'Menit', value: Math.floor((s % 3600) / 60) },
      { label: 'Detik', value: s % 60 }
    ]
  })
  return { parts, finished }
}
