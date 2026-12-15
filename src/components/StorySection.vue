<script setup>
import invitation from '../data/invitation'
import { img } from '../utils/assets'
import Doodle from './Doodle.vue'
import PhotoFrame from './PhotoFrame.vue'

const { story } = invitation
</script>

<template>
  <section id="cerita" class="section">
    <div class="container">
      <h2 class="center" v-reveal>{{ story.heading }}</h2>
      <ol class="list">
        <li v-for="(s, i) in story.items" :key="s.title" class="step" :class="{ 'step--r': i % 2 }" v-reveal>
          <div class="step__img">
            <Doodle name="bow" :size="46" class="step__bow" />
            <PhotoFrame :src="img(s.photo)" :alt="s.title" />
          </div>
          <div class="step__txt">
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
h2 { font-size: clamp(2.6rem, 10vw, 3.6rem); margin-bottom: 3rem; }
.list { list-style: none; display: grid; gap: 2.5rem; max-width: 560px; margin-inline: auto; }
.step { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; align-items: center; }
.step--r .step__img { order: 2; }
.step__img { position: relative; padding-top: 1.5rem; }
.step__bow { position: absolute; top: 0; left: 50%; margin-left: -23px; color: var(--cream); }
h3 { font-size: 1.9rem; }
.step__txt p { font-size: 0.88rem; color: var(--muted); }
.step--r .step__txt { text-align: right; }
</style>
