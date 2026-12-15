<script setup>
import invitation from '../data/invitation'
import Doodle from './Doodle.vue'
const { quote } = invitation
</script>

<template>
  <section id="quote" class="section section--lift">
    <Doodle name="sparkle" :size="28" class="spk spk--a" />
    <Doodle name="sparkle" :size="20" class="spk spk--b" />
    <div class="container narrow center">
      <p class="quote__ar" lang="ar" dir="rtl" v-reveal>{{ quote.arabic }}</p>
      <blockquote class="quote__id" v-reveal="200">{{ quote.translation }}</blockquote>
      <p class="quote__src" v-reveal="300">{{ quote.source }}</p>
    </div>
  </section>
</template>

<style scoped>
.spk { position: absolute; color: var(--gold); opacity: 0.7; }
.spk--a { top: 2.5rem; left: 10%; } .spk--b { bottom: 3rem; right: 12%; }
.quote__ar { font-family: var(--arabic); font-size: clamp(1.6rem, 6vw, 2.2rem); line-height: 2.1; color: var(--champagne); }
.quote__id { margin-top: 1.75rem; font-size: 1rem; color: var(--cream); }
.quote__src { margin-top: 1.25rem; font-family: var(--script); font-size: 1.5rem; color: var(--gold); }
</style>
