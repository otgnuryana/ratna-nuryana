<script setup>
import Doodle from './Doodle.vue'
defineProps({ title: String, subtitle: String })
</script>

<template>
  <header class="heading center">
    <h2 v-reveal>{{ title }}</h2>
    <div class="sp" v-reveal="120"><Doodle name="sparkle" :size="22" /></div>
    <p v-if="subtitle" v-reveal="220">{{ subtitle }}</p>
  </header>
</template>

<style scoped>
.heading { max-width: 540px; margin: 0 auto clamp(2.5rem, 7vw, 4rem); }
h2 { font-size: clamp(2.4rem, 9vw, 3.4rem); }
.sp { display: grid; justify-items: center; margin: 0.6rem 0 0; color: var(--gold); }
p { margin-top: 1rem; color: var(--muted); }
</style>
