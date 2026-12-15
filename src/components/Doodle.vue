<script setup>
import { computed } from 'vue'
// Ilustrasi garis (line-art) bergaya coretan tangan. Warna mengikuti `color` induk.
const props = defineProps({ name: { type: String, required: true }, size: { type: Number, default: 64 } })
const boxes = { sparkle: '0 0 64 64', bow: '0 0 120 70', rings: '0 0 80 70', glasses: '0 0 80 80', car: '0 0 175 85', gift: '0 0 64 64' }
const vb = computed(() => boxes[props.name] ?? boxes.sparkle)
</script>

<template>
  <svg class="doodle" :style="{ width: size + 'px' }" :viewBox="vb" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g v-if="name === 'sparkle'">
      <path d="M32 6C34 24 40 30 58 32 40 34 34 40 32 58 30 40 24 34 6 32 24 30 30 24 32 6Z" />
    </g>
    <g v-else-if="name === 'bow'">
      <path d="M60 35C40 5 6 8 10 32 14 54 44 46 60 35Z" />
      <path d="M60 35C80 5 114 8 110 32 106 54 76 46 60 35Z" />
      <ellipse cx="60" cy="35" rx="7" ry="9" />
      <path d="M56 42C50 55 44 62 36 66M64 42C70 55 76 62 84 66M24 22C30 20 40 24 48 32M96 22C90 20 80 24 72 32" />
    </g>
    <g v-else-if="name === 'rings'">
      <circle cx="30" cy="46" r="17" /><circle cx="50" cy="46" r="17" />
      <path d="M24 20l6-8 6 8-6 6z" /><path d="M30 26v3" />
    </g>
    <g v-else-if="name === 'glasses'">
      <path d="M10 14H34C34 28 28 36 22 36S10 28 10 14ZM22 36V56M14 58H30" />
      <g transform="translate(34 6) rotate(16 22 36)">
        <path d="M10 14H34C34 28 28 36 22 36S10 28 10 14ZM22 36V56M14 58H30" />
      </g>
      <path d="M44 6v7M40.5 9.5h7" />
    </g>
    <g v-else-if="name === 'car'">
      <path d="M10 58C8 46 18 42 32 40L54 28C70 20 98 20 114 28L136 40C152 42 160 48 160 58Z" />
      <path d="M58 30L52 40H108L100 30ZM80 22V40" />
      <circle cx="46" cy="60" r="11" /><circle cx="46" cy="60" r="4" />
      <circle cx="124" cy="60" r="11" /><circle cx="124" cy="60" r="4" />
      <path d="M160 58C168 62 170 70 162 76M160 58C172 60 168 72 166 80" />
    </g>
    <g v-else-if="name === 'gift'">
      <path d="M10 28H54V56H10ZM8 20H56V28H8ZM32 20V56" />
      <path d="M32 20C22 6 10 14 20 20M32 20C42 6 54 14 44 20" />
    </g>
  </svg>
</template>

<style scoped>
.doodle { display: block; height: auto; }
</style>
