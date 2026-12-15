<script setup>
import invitation from '../data/invitation'
import Doodle from './Doodle.vue'
const { footer } = invitation
</script>

<template>
  <footer class="footer center">
    <Doodle name="bow" :size="96" class="bow" v-reveal />
    <p class="footer__thanks" v-reveal="100">{{ footer.thanks }}</p>
    <p class="footer__closing" v-reveal="200">{{ footer.closing }}</p>
    <p class="footer__sign" v-reveal="300">{{ footer.signature }}</p>
  </footer>
</template>

<style scoped>
.footer { display: grid; justify-items: center; gap: 1.5rem; padding: clamp(4.5rem, 12vw, 7rem) 1.5rem 7.5rem; background: linear-gradient(180deg, var(--bg), var(--bg-deep)); }
.bow { color: var(--cream); }
.footer__thanks { max-width: 480px; color: var(--muted); }
.footer__closing { font-size: 0.95rem; color: var(--cream); }
.footer__sign { font-family: var(--script); font-size: clamp(3rem, 14vw, 4.6rem); line-height: 1.15; color: var(--ivory); }
</style>
