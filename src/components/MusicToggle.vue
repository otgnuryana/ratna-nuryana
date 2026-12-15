<script setup>
defineProps({ show: Boolean, playing: Boolean })
defineEmits(['toggle'])
</script>

<template>
  <button class="music" :class="{ 'is-on': show, 'is-playing': playing }" type="button" :aria-pressed="playing" :aria-label="playing ? 'Jeda musik' : 'Putar musik'" @click="$emit('toggle')">
    <span class="bars" aria-hidden="true"><i /><i /><i /><i /></span>
  </button>
</template>

<style scoped>
.music { position: fixed; z-index: 50; top: max(14px, env(safe-area-inset-top)); right: 14px; width: 46px; height: 46px; display: grid; place-items: center; border-radius: 50%; background: rgba(43, 20, 16, 0.85); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border: 1px solid var(--line); color: var(--gold); opacity: 0; transform: scale(0.7); pointer-events: none; transition: opacity 0.8s var(--ease) 2.2s, transform 0.8s var(--ease) 2.2s; }
.music.is-on { opacity: 1; transform: none; pointer-events: auto; }
.bars { display: flex; align-items: flex-end; gap: 3px; height: 16px; }
.bars i { width: 2px; height: 5px; background: currentColor; border-radius: 1px; }
.is-playing .bars i { animation: eq 1s ease-in-out infinite; }
.is-playing .bars i:nth-child(2) { animation-delay: -0.3s; }
.is-playing .bars i:nth-child(3) { animation-delay: -0.6s; }
.is-playing .bars i:nth-child(4) { animation-delay: -0.15s; }
@keyframes eq { 0%, 100% { height: 4px; } 50% { height: 16px; } }
</style>
