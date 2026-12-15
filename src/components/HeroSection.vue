<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import invitation from '../data/invitation'
import { img } from '../utils/assets'
import { dateLong } from '../utils/format'
import Doodle from './Doodle.vue'
import PhotoFrame from './PhotoFrame.vue'

defineProps({ guest: { type: Object, required: true } })
const emit = defineEmits(['open'])

const { couple, cover, events } = invitation
const phase = ref('closed') // closed -> opening -> open
const weddingDate = dateLong(events[0].start)

function open() {
  if (phase.value !== 'closed') return
  phase.value = 'opening'
  document.body.classList.remove('is-locked')
  emit('open')
  setTimeout(() => (phase.value = 'open'), 3000)
}

onMounted(() => {
  window.scrollTo(0, 0)
  document.body.classList.add('is-locked')
})
onBeforeUnmount(() => document.body.classList.remove('is-locked'))
</script>

<template>
  <section id="beranda" class="hero" :class="{ 'is-shown': phase !== 'closed' }">
    <Doodle name="sparkle" :size="26" class="spk spk--a" />
    <Doodle name="sparkle" :size="18" class="spk spk--b" />
    <Doodle name="sparkle" :size="22" class="spk spk--c" />
    <div class="hero__content center">
      <h1 style="--i: 0">{{ couple.tagline }}</h1>
      <div class="hero__heart" style="--i: 1"><PhotoFrame :src="img(couple.photo)" :alt="`${couple.bride.nickname} dan ${couple.groom.nickname}`" width="min(58vw, 250px)" /></div>
      <p class="hero__names" style="--i: 2">{{ couple.bride.nickname }} &amp; {{ couple.groom.nickname }}</p>
      <p class="hero__date" style="--i: 3">[{{ weddingDate }}]</p>
      <span class="hero__cue" style="--i: 4" aria-hidden="true" />
    </div>

    <div v-if="phase !== 'open'" class="cover" :class="{ 'is-opening': phase === 'opening' }">
      <Doodle name="bow" :size="130" class="cv cv--top" />
      <Doodle name="bow" :size="130" class="cv cv--bot" />
      <span class="mono mono--l" aria-hidden="true">{{ cover.monogram[0] }}</span>
      <span class="mono mono--r" aria-hidden="true">{{ cover.monogram[1] }}</span>

      <div class="cover__body center">
        <p class="cover__label">{{ cover.label }}</p>
        <div class="env" :class="{ 'is-open': phase !== 'closed' }" aria-hidden="true">
          <div class="env__back" />
          <div class="env__card"><PhotoFrame :src="img(couple.photo)" ratio="4 / 4.4" /></div>
          <div class="env__front" />
          <div class="env__flap" />
        </div>
        <p class="cover__names">{{ couple.bride.nickname }} &amp; {{ couple.groom.nickname }}</p>
        <div class="cover__guest">
          <p>Kepada Yth.</p>
          <strong>{{ guest.name }}</strong>
        </div>
        <button class="btn btn--gold" type="button" @click="open">Buka Undangan</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; min-height: 100svh; display: grid; place-items: center; padding: 3rem 1.5rem 4rem; overflow: hidden; background: radial-gradient(ellipse at 50% 35%, #44221a 0%, var(--bg) 62%); }
.hero__content > * { opacity: 0; transform: translateY(24px); transition: opacity 1.3s var(--ease), transform 1.3s var(--ease); transition-delay: calc(2s + var(--i) * 0.22s); }
.hero.is-shown .hero__content > * { opacity: 1; transform: none; }
h1 { font-size: clamp(2.6rem, 11vw, 4rem); margin-bottom: 1.75rem; }
.hero__names { font-family: var(--script); font-size: clamp(2.6rem, 12vw, 4.2rem); color: var(--ivory); margin-top: 1.5rem; line-height: 1.15; }
.hero__date { color: var(--champagne); font-size: 0.95rem; letter-spacing: 0.04em; }
.hero__cue { display: block; width: 1px; height: 54px; margin: 2rem auto 0; background: linear-gradient(var(--cream), transparent); animation: cue 2.4s ease-in-out infinite; }
@keyframes cue { 0%, 100% { transform: scaleY(0.4); transform-origin: top; } 50% { transform: scaleY(1); transform-origin: top; } }
.spk { position: absolute; color: var(--gold); animation: twinkle 3.6s ease-in-out infinite; }
.spk--a { top: 14%; left: 10%; } .spk--b { top: 30%; right: 12%; animation-delay: -1.2s; } .spk--c { bottom: 20%; left: 16%; animation-delay: -2.2s; }
@keyframes twinkle { 0%, 100% { opacity: 0.35; transform: scale(0.85) rotate(0); } 50% { opacity: 1; transform: scale(1.1) rotate(12deg); } }

/* Sampul amplop */
.cover { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: var(--bg); color: var(--cream); transition: opacity 1s var(--ease) 2s, transform 1s var(--ease) 2s; overflow: hidden; }
.cover.is-opening { opacity: 0; transform: scale(1.04); pointer-events: none; }
.cv { position: absolute; left: 50%; margin-left: -65px; color: var(--cream); opacity: 0.8; }
.cv--top { top: max(1rem, 4svh); } .cv--bot { bottom: max(1rem, 4svh); transform: rotate(180deg); }
.mono { position: absolute; top: 16svh; font-family: var(--script); font-size: clamp(2.4rem, 11vw, 3.4rem); color: var(--ivory); }
.mono--l { left: 14%; } .mono--r { right: 14%; }
.cover__body { position: relative; width: min(380px, 100%); padding: 1rem 1.5rem; }
.cover__label { font-size: 0.85rem; letter-spacing: 0.06em; color: var(--muted); }
.cover__names { font-family: var(--script); font-size: clamp(2.2rem, 9vw, 2.8rem); color: var(--ivory); line-height: 1.2; }
.cover__guest { margin: 1rem 0 1.4rem; }
.cover__guest p { font-size: 0.82rem; color: var(--muted); }
.cover__guest strong { display: block; font-weight: 500; font-size: 1.2rem; overflow-wrap: anywhere; }

.env { position: relative; width: min(230px, 62vw); aspect-ratio: 3 / 2; margin: 2.2rem auto 1.4rem; perspective: 900px; }
.env > * { position: absolute; }
.env__back { inset: 0; background: #cdbf86; border-radius: 4px; }
.env__card { left: 50%; bottom: 8%; width: 50%; z-index: 2; transform: translateX(-50%); transition: transform 1s var(--ease) 0.8s; }
.env__front { inset: 0; z-index: 3; background: var(--butter); border-radius: 4px; clip-path: polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%); }
.env__flap { left: 0; right: 0; top: 0; height: 58%; z-index: 4; background: #e2d59c; transform-origin: top; clip-path: polygon(0 0, 100% 0, 50% 100%); transition: transform 0.9s var(--ease); }
.env.is-open .env__flap { transform: rotateX(180deg); z-index: 1; }
.env.is-open .env__card { transform: translate(-50%, -64%); }
</style>
