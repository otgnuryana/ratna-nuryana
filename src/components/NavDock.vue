<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps({ show: Boolean })

const items = [
  { id: 'beranda', label: 'Beranda', d: 'M3 11l9-8 9 8M5 10v10h14V10' },
  { id: 'mempelai', label: 'Mempelai', d: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z' },
  { id: 'acara', label: 'Acara', d: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' },
  { id: 'cerita', label: 'Cerita', d: 'M6 4h12v16l-6-4-6 4z' },
  { id: 'galeri', label: 'Galeri', d: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01' },
  { id: 'hadiah', label: 'Hadiah', d: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0' },
  { id: 'rsvp', label: 'RSVP', d: 'M3 6h18v12H3zM3 7l9 7 9-7' }
]
const active = ref('beranda')
let io

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (active.value = e.target.id)),
    { rootMargin: '-45% 0px -50% 0px' }
  )
  items.forEach((i) => {
    const el = document.getElementById(i.id)
    if (el) io.observe(el)
  })
})
onBeforeUnmount(() => io?.disconnect())

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
</script>

<template>
  <nav class="dock" :class="{ 'is-on': show }" aria-label="Navigasi undangan">
    <a v-for="i in items" :key="i.id" :href="`#${i.id}`" :class="{ 'is-active': active === i.id }" :aria-current="active === i.id ? 'true' : undefined" @click.prevent="go(i.id)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="i.d" /></svg>
      <span>{{ i.label }}</span>
    </a>
  </nav>
</template>

<style scoped>
.dock { position: fixed; z-index: 50; left: 50%; bottom: max(12px, env(safe-area-inset-bottom)); display: flex; gap: 0.05rem; padding: 0.3rem; max-width: calc(100vw - 16px); background: rgba(43, 20, 16, 0.88); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); border: 1px solid var(--line); border-radius: 999px; box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.7); transform: translate(-50%, 160%); transition: transform 1s var(--ease) 2.2s; }
.dock.is-on { transform: translate(-50%, 0); }
a { display: grid; justify-items: center; gap: 1px; min-width: 44px; padding: 0.4rem 0.3rem; border-radius: 999px; font-size: 0.58rem; color: var(--muted); text-decoration: none; transition: background 0.3s, color 0.3s; }
a svg { width: 19px; height: 19px; }
a.is-active { background: var(--gold); color: var(--bg-deep); }
@media (max-width: 360px) { a span { display: none; } }
</style>
