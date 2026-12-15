<script setup>
// Foto tanpa bingkai: tepi foto organik, dikelilingi garis emas berbentuk blob yang bergerak.
// (Nama komponen dipertahankan agar import di section lain tidak berubah.)
import { ref } from 'vue'

defineProps({
  src: String,
  alt: { type: String, default: '' },
  width: { type: String, default: '100%' },
  ratio: { type: String, default: '3 / 4' }
})

// hormati pengguna yang menonaktifkan animasi
const reduce = ref(
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
)

// semua path punya struktur sama (M + 4 kurva C) supaya bisa di-morph
const A = [
  'M150,15 C227,15 288,98 288,200 C288,302 227,385 150,385 C73,385 12,302 12,200 C12,98 73,15 150,15 Z',
  'M165,10 C240,22 292,110 280,205 C270,305 215,390 140,380 C65,372 8,295 20,195 C30,100 90,0 165,10 Z',
  'M138,18 C215,6 284,92 291,195 C296,300 232,380 158,388 C80,394 16,310 9,205 C3,105 62,28 138,18 Z'
]
const B = [
  'M150,8 C235,10 296,95 294,200 C292,305 232,392 150,392 C68,392 8,305 6,200 C4,95 65,6 150,8 Z',
  'M140,6 C232,18 298,112 288,212 C278,310 222,396 146,390 C62,384 4,290 10,190 C16,92 58,-4 140,6 Z',
  'M160,12 C238,0 292,90 296,190 C300,300 238,388 156,394 C74,400 14,318 4,214 C-4,108 82,24 160,12 Z'
]
const values = (p) => `${p[0]};${p[1]};${p[2]};${p[0]}`
const splines = '.45 0 .55 1;.45 0 .55 1;.45 0 .55 1'
</script>

<template>
  <figure class="photo" :style="{ width, aspectRatio: ratio }">
    <img :src="src" :alt="alt" loading="lazy" decoding="async" />

    <svg class="ring" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
      <!-- garis utama: tipis, bentuknya mengalir -->
      <path class="line main" :d="A[0]">
        <animate v-if="!reduce" attributeName="d" dur="14s" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;.33;.66;1" :keySplines="splines" :values="values(A)" />
      </path>

      <!-- garis kedua: putus-putus halus, bentuk berbeda, ikut mengalir -->
      <path class="line dots" :d="B[0]">
        <animate v-if="!reduce" attributeName="d" dur="18s" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;.33;.66;1" :keySplines="splines" :values="values(B)" />
      </path>

      <!-- titik emas yang berkeliling di sepanjang garis utama -->
      <g v-if="!reduce">
        <circle class="spark" r="3.2">
          <animateMotion dur="16s" repeatCount="indefinite" :path="A[0]" />
        </circle>
        <circle class="spark small" r="1.8">
          <animateMotion dur="16s" begin="-8s" repeatCount="indefinite" :path="A[0]" />
        </circle>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.photo { position: relative; margin: 14px auto; }

/* foto dengan sudut organik */
.photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 55% 60% 50% 45% / 55% 40% 60% 68%;
}

/* SVG sedikit lebih besar dari foto, sehingga garis berada di luar foto */
.ring {
  position: absolute;
  left: -10%;
  top: -8%;
  width: 120%;
  height: 116%;
  overflow: visible;
  pointer-events: none;
}

.line {
  fill: none;
  stroke: rgb(210, 174, 109);
  vector-effect: non-scaling-stroke;
  stroke-linecap: round;
}
.main { stroke-width: 1px; opacity: 0.75; }
.dots {
  stroke-width: 1px;
  opacity: 0.4;
  stroke-dasharray: 1 7;
  animation: dash 30s linear infinite;
}

.spark {
  fill: #e9cf94;
  filter: drop-shadow(0 0 4px rgba(233, 207, 148, 0.9));
}
.spark.small { opacity: 0.7; }

@keyframes dash {
  to { stroke-dashoffset: -160; }
}

@media (prefers-reduced-motion: reduce) {
  .dots { animation: none; }
}
</style>