<script setup>
import invitation from '../data/invitation'
import { img } from '../utils/assets'
import { dateLong, timeRange, googleCalendarUrl, dayOf } from '../utils/format'
import Doodle from './Doodle.vue'
import PhotoFrame from './PhotoFrame.vue'

const { events, title, couple } = invitation
const first = events[0].start
</script>

<template>
  <section id="acara" class="section section--deep">
    <div class="container center">
      <h2 class="std__title" v-reveal>Save The Date!</h2>
      <div class="cal" v-reveal="150">
               <PhotoFrame :src="img(couple.photo)" alt="Ratna dan Nuryana" width="min(52vw, 220px)" />
        <p class="cal__txt">{{ couple.closingLine }}</p>
      </div>

      <div class="events">
        <article v-for="(e, i) in events" :key="e.key" class="event" v-reveal="i * 180">
          <Doodle :name="e.doodle" :size="84" />
          <h3>{{ e.title }}</h3>
          <p class="event__date">{{ dateLong(e.start) }}</p>
          <p class="event__time">{{ timeRange(e.start, e.end) }}</p>
          <p class="event__venue">{{ e.venue }}</p>
          <p class="event__addr">{{ e.address }}</p>
          <div class="event__actions">
            <a class="btn btn--gold" :href="e.mapUrl" target="_blank" rel="noopener noreferrer">Petunjuk Arah</a>
            <a class="btn btn--ghost" :href="googleCalendarUrl(e, title)" target="_blank" rel="noopener noreferrer">Simpan ke Kalender</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.std__title { font-size: clamp(2.8rem, 11vw, 4rem); margin-bottom: 2.5rem; }
.cal { position: relative; max-width: 340px; margin: 0 auto 5rem; padding: 2.8rem 1.25rem 1.5rem; border: 1.5px solid var(--cream); transform: rotate(-7deg); }
.cal__d { position: absolute; top: 0.4rem; font-family: var(--sans); font-size: 1.05rem; color: var(--cream); }
.cal__d--l { left: 0.9rem; } .cal__d--r { right: 0.9rem; }
.cal__txt { margin-top: 1rem; font-size: 0.78rem; color: var(--muted); }
.events { display: grid; gap: 4rem; max-width: 820px; margin-inline: auto; }
.event { display: grid; justify-items: center; color: var(--cream); }
h3 { font-size: clamp(2.4rem, 9vw, 3rem); margin: 0.4rem 0 0.6rem; }
.event__date { font-size: 1.05rem; }
.event__time { color: var(--gold-deep); margin-bottom: 1rem; }
.event__venue { font-weight: 500; }
.event__addr { max-width: 30ch; margin: 0.2rem 0 1.5rem; color: var(--muted); font-size: 0.92rem; }
.event__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
@media (min-width: 820px) { .events { grid-template-columns: 1fr 1fr; gap: 3rem; } }
</style>
