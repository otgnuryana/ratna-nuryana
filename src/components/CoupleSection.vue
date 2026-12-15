<script setup>
import invitation from '../data/invitation'
import { img } from '../utils/assets'
import PhotoFrame from './PhotoFrame.vue'

const { couple } = invitation
const people = [couple.bride, couple.groom]
</script>

<template>
  <section id="mempelai" class="section">
    <div class="container center">
      <p class="intro" v-reveal>{{ couple.intro }}</p>
      <div class="grid">
        <template v-for="(p, i) in people" :key="p.nickname">
          <span v-if="i === 1" class="amp" aria-hidden="true">&amp;</span>
          <article class="person" v-reveal="i * 150">
            <PhotoFrame :src="img(p.photo)" :alt="`Foto ${p.nickname}`" width="min(62vw, 240px)" />
            <p class="person__label">{{ p.label }}</p>
            <h3>{{ p.fullName }}</h3>
            <p class="person__role">{{ p.role }}</p>
            <p class="person__parents">{{ p.parents }}</p>
          </article>
        </template>
      </div>
      <p class="note" v-reveal>{{ couple.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.intro, .note { max-width: 520px; margin-inline: auto; color: var(--muted); font-size: 0.95rem; }
.grid { display: grid; gap: 1.5rem; margin: 3rem 0; align-items: start; }
.amp { font-family: var(--script); font-size: 3.2rem; color: var(--gold); line-height: 1; }
.person__label { margin-top: 1.5rem; font-size: 0.9rem; color: var(--muted); }
h3 { font-size: clamp(2.6rem, 10vw, 3.3rem); margin: 0.1rem 0 0.4rem; }
.person__role { font-size: 0.85rem; color: var(--muted); }
.person__parents { color: var(--cream); }
@media (min-width: 820px) { .grid { grid-template-columns: 1fr auto 1fr; gap: 2rem; } .amp { align-self: center; font-size: 4.2rem; } }
</style>
