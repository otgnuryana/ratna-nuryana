<script setup>
import { ref } from 'vue'
import invitation from '../data/invitation'
import { copyText } from '../utils/format'
import Doodle from './Doodle.vue'

const { gift } = invitation
const copied = ref('')
let timer

async function copy(key, text) {
  const ok = await copyText(text)
  copied.value = ok ? key : `fail-${key}`
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = ''), 2200)
}
const label = (key, noun) => (copied.value === key ? 'Tersalin' : copied.value === `fail-${key}` ? 'Gagal, salin manual' : `Salin ${noun}`)
</script>

<template>
  <section id="hadiah" class="section section--deep">
    <div class="container center">
      <h2 v-reveal>{{ gift.heading }}</h2>
      <p class="intro" v-reveal="100">{{ gift.intro }}</p>

      <div class="card" v-reveal="150">
        <Doodle name="gift" :size="54" class="card__gift" />
        <div v-for="a in gift.accounts" :key="a.number" class="acc">
          <p class="acc__bank">{{ a.bank }}</p>
          <p class="acc__no">{{ a.number }}</p>
          <p class="acc__holder">a.n. {{ a.holder }}</p>
          <button class="btn btn--ghost" type="button" @click="copy(a.number, a.number)">{{ label(a.number, 'nomor') }}</button>
        </div>
      </div>

      <div v-if="gift.address" class="address" v-reveal="150">
        <p class="address__label">{{ gift.address.label }}</p>
        <p class="address__name">{{ gift.address.recipient }}</p>
        <p class="address__text">{{ gift.address.text }}</p>
        <button class="btn btn--ghost" type="button" @click="copy('addr', `${gift.address.recipient}, ${gift.address.text}`)">{{ label('addr', 'alamat') }}</button>
      </div>
      <p class="sr-only" aria-live="polite">{{ copied && !copied.startsWith('fail') ? 'Berhasil disalin' : '' }}</p>
    </div>
  </section>
</template>

<style scoped>
h2 { font-size: clamp(2.6rem, 10vw, 3.6rem); }
.intro { max-width: 460px; margin: 1rem auto 2.5rem; color: var(--muted); }
.card { position: relative; max-width: 420px; margin: 0 auto; padding: 3.2rem 1.5rem 1.5rem; border: 1.5px solid var(--cream); transform: rotate(-3deg); display: grid; gap: 1.75rem; text-align: left; }
.card__gift { position: absolute; top: -1.8rem; left: 1rem; color: var(--cream); background: var(--bg-deep); padding: 0.25rem; }
.acc { display: grid; justify-items: start; gap: 0.1rem; }
.acc__bank { font-family: var(--script); font-size: 1.6rem; color: var(--gold); line-height: 1.2; }
.acc__no { font-size: clamp(1.4rem, 6vw, 1.7rem); letter-spacing: 0.08em; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; color: var(--ivory); }
.acc__holder { color: var(--muted); margin-bottom: 0.6rem; font-size: 0.92rem; }
.address { max-width: 420px; margin: 3.5rem auto 0; }
.address__label { color: var(--muted); font-size: 0.9rem; }
.address__name { font-family: var(--script); font-size: 1.8rem; color: var(--ivory); line-height: 1.3; }
.address__text { margin-bottom: 1.2rem; color: var(--muted); }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
