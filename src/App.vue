<script setup>
import { ref, onMounted } from 'vue'
import invitation from './data/invitation'
import { musicUrl } from './utils/assets'
import { useGuestName } from './composables/useGuestName'
import { useMusic } from './composables/useMusic'
import HeroSection from './components/HeroSection.vue'
import QuoteSection from './components/QuoteSection.vue'
import CoupleSection from './components/CoupleSection.vue'
import EventSection from './components/EventSection.vue'
import StorySection from './components/StorySection.vue'
import CountdownSection from './components/CountdownSection.vue'
import GallerySection from './components/GallerySection.vue'
import GiftSection from './components/GiftSection.vue'
import RSVPSection from './components/RSVPSection.vue'
import FooterSection from './components/FooterSection.vue'
import NavDock from './components/NavDock.vue'
import MusicToggle from './components/MusicToggle.vue'

const guest = useGuestName()
const music = useMusic(musicUrl)
const opened = ref(false)

function onOpen() {
  opened.value = true
  music.play() // dipicu klik pengguna, sehingga lolos kebijakan autoplay browser
}

onMounted(() => {
  document.title = guest.isPersonal ? `${invitation.title} · untuk ${guest.name}` : invitation.title
})
</script>

<template>
  <HeroSection :guest="guest" @open="onOpen" />
  <main>
    <QuoteSection />
    <CoupleSection />
    <EventSection />
    <StorySection />
    <CountdownSection />
    <GallerySection />
    <GiftSection />
    <RSVPSection :guest="guest" />
  </main>
  <FooterSection />

  <MusicToggle v-if="music.available" :show="opened" :playing="music.playing.value" @toggle="music.toggle" />
  <NavDock :show="opened" />
</template>
