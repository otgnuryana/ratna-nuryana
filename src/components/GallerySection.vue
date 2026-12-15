<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import invitation from '../data/invitation'
import { img } from '../utils/assets'
import SectionHeading from './SectionHeading.vue'

const items = computed(() => invitation.gallery.map((g) => ({ ...g, url: img(g.src) })))
const active = ref(null)
const box = ref(null)
let trigger = null
let startX = 0

const current = computed(() => (active.value === null ? null : items.value[active.value]))

function openAt(i, e) {
  trigger = e?.currentTarget ?? null
  active.value = i
}
function close() {
  active.value = null
}
function step(d) {
  const n = items.value.length
  active.value = (active.value + d + n) % n
}
function onKey(e) {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}
const touchStart = (e) => (startX = e.changedTouches[0].clientX)
const touchEnd = (e) => {
  const dx = e.changedTouches[0].clientX - startX
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
}

watch(active, async (v, old) => {
  if (v !== null && old === null) {
    window.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    await nextTick()
    box.value?.focus()
  } else if (v === null) {
    window.removeEventListener('keydown', onKey)
    document.body.classList.remove('is-locked')
    trigger?.focus?.()
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  if (active.value !== null) document.body.classList.remove('is-locked')
})
</script>

<template>
  <section id="galeri" class="section">
    <div class="container">
      <SectionHeading title="Galeri Kenangan"/>
      <div class="masonry">
        <button v-for="(g, i) in items" :key="g.src" class="tile" type="button" :aria-label="`Perbesar foto: ${g.alt}`" v-reveal="(i % 3) * 120" @click="openAt(i, $event)">
          <img :src="g.url" :alt="g.alt" loading="lazy" decoding="async" />
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="lb">
        <div v-if="current" ref="box" class="lb" role="dialog" aria-modal="true" aria-label="Galeri foto" tabindex="-1" @click.self="close" @touchstart.passive="touchStart" @touchend.passive="touchEnd">
          <button class="lb__btn lb__close" type="button" aria-label="Tutup" @click="close">&times;</button>
          <button class="lb__btn lb__nav lb__prev" type="button" aria-label="Foto sebelumnya" @click.stop="step(-1)">&lsaquo;</button>
          <figure @click.self="close">
            <img :key="current.src" :src="current.url" :alt="current.alt" />
            <figcaption>{{ current.alt }} &nbsp;·&nbsp; {{ active + 1 }}/{{ items.length }}</figcaption>
          </figure>
          <button class="lb__btn lb__nav lb__next" type="button" aria-label="Foto berikutnya" @click.stop="step(1)">&rsaquo;</button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.masonry { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; max-width: 1100px; margin-inline: auto; }
.tile { display: block; width: 100%; overflow: hidden; border-radius: 4px; background: var(--champagne); aspect-ratio: 3 / 4; }
.tile img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.9s var(--ease); }
.tile:hover img { transform: scale(1.04); }

/* HP: foto ke-1, 4, 7 melebar penuh */
.tile:nth-child(3n + 1) { grid-column: span 2; aspect-ratio: 4 / 3; }

/* desktop: 3 kolom, semua ukuran sama */
@media (min-width: 760px) {
  .masonry { grid-template-columns: repeat(3, 1fr); gap: 1rem; }
  .tile:nth-child(3n + 1) { grid-column: auto; aspect-ratio: 3 / 4; }
}

.lb { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; background: rgba(32, 25, 14, 0.94); outline: none; }
.lb figure { margin: 0; max-width: min(92vw, 1000px); text-align: center; }
.lb img { max-width: 100%; max-height: 80svh; margin-inline: auto; border-radius: 3px; animation: lbIn 0.5s var(--ease); }
.lb figcaption { margin-top: 0.9rem; color: var(--champagne); font-size: 0.9rem; }
.lb__btn { position: absolute; width: 48px; height: 48px; border-radius: 50%; color: var(--white); font-size: 2rem; line-height: 1; border: 1px solid rgba(232, 216, 184, 0.45); transition: background 0.25s; }
.lb__btn:hover { background: rgba(232, 216, 184, 0.2); }
.lb__close { top: max(1rem, env(safe-area-inset-top)); right: 1rem; }
.lb__nav { top: 50%; margin-top: -24px; }
.lb__prev { left: 0.75rem; }
.lb__next { right: 0.75rem; }
.lb-enter-active, .lb-leave-active { transition: opacity 0.35s ease; }
.lb-enter-from, .lb-leave-to { opacity: 0; }
@keyframes lbIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: none; } }
</style>
