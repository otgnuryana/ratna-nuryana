<script setup>
import invitation from '../data/invitation'
import { useCountdown } from '../composables/useCountdown'
import Doodle from './Doodle.vue'

const { parts, finished } = useCountdown(invitation.countdownTarget)
const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section id="hitung-mundur" class="section section--lift">
    <div class="container center">
      <Doodle name="car" :size="190" class="car" v-reveal />
      <p class="just" v-reveal="100">Just Married</p>
      <h2 v-reveal="150">{{ finished ? 'Hari yang dinanti telah tiba' : 'See You at Our Wedding Day' }}</h2>
      <div class="row" v-reveal="250" role="timer" aria-live="off">
        <template v-for="(p, i) in parts" :key="p.label">
          <span v-if="i" class="colon" aria-hidden="true">:</span>
          <div class="cell">
            <Transition name="tick" mode="out-in"><span :key="p.value" class="num">{{ pad(p.value) }}</span></Transition>
            <span class="lbl">{{ p.label }}</span>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.car { margin: 0 auto; color: var(--cream); }
.just { font-family: var(--script); font-size: 1.5rem; color: var(--gold); margin: 0.5rem 0 1.5rem; }
h2 { font-size: clamp(2.2rem, 8vw, 3rem); margin-bottom: 2rem; }
.row { display: flex; justify-content: center; align-items: flex-start; gap: clamp(0.25rem, 2vw, 0.9rem); }
.cell { display: grid; min-width: 3.2rem; }
.num { font-size: clamp(2rem, 9vw, 3.2rem); font-weight: 300; line-height: 1.1; font-variant-numeric: tabular-nums; color: var(--ivory); }
.colon { font-size: clamp(2rem, 9vw, 3.2rem); font-weight: 300; line-height: 1.1; color: var(--gold); }
.lbl { font-size: 0.78rem; color: var(--muted); }
.tick-enter-active, .tick-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.tick-enter-from { opacity: 0; transform: translateY(-35%); }
.tick-leave-to { opacity: 0; transform: translateY(35%); }
</style>
