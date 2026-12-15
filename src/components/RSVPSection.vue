<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import invitation from '../data/invitation'
import { loadEntries, saveRsvp, whatsappUrl } from '../services/rsvp'
import SectionHeading from './SectionHeading.vue'

const props = defineProps({ guest: { type: Object, required: true } })
const { rsvp, title } = invitation

const statuses = [
  { value: 'hadir', label: 'Hadir' },
  { value: 'tidak', label: 'Tidak hadir' },
  { value: 'ragu', label: 'Masih ragu' }
]
const form = reactive({ name: props.guest.isPersonal ? props.guest.name : '', status: 'hadir', guests: 1, message: '' })
const nameError = ref('')
const sendError = ref('')
const nameEl = ref(null)
const sending = ref(false)
const submitted = ref(null)
const entries = ref([])

onMounted(async () => {
  entries.value = await loadEntries()
})

const wishes = computed(() => [...entries.value.filter((e) => e.message), ...rsvp.sampleWishes])
const waLink = computed(() => (submitted.value ? whatsappUrl(rsvp.whatsapp, submitted.value, title) : '#'))

async function submit() {
  const name = form.name.trim()
  if (!name) {
    nameError.value = 'Nama wajib diisi'
    nameEl.value?.focus()
    return
  }
  nameError.value = ''
  sendError.value = ''
  sending.value = true
  try {
    const data = await saveRsvp({
      name,
      status: form.status,
      guests: form.status === 'hadir' ? Number(form.guests) : 0,
      message: form.message.trim()
    })
    submitted.value = data
    // ucapan langsung tampil tanpa menunggu Sheet dimuat ulang
    if (data.message) entries.value = [data, ...entries.value]
  } catch {
    sendError.value = 'Gagal mengirim. Periksa koneksi lalu coba lagi.'
  } finally {
    sending.value = false
  }
}
function edit() {
  submitted.value = null
  form.message = ''
}
</script>

<template>
  <section id="rsvp" class="section section--lift">
    <div class="container">
      <SectionHeading :title="rsvp.heading" :subtitle="rsvp.intro" />

      <div class="panel" v-reveal>
        <Transition name="swap" mode="out-in">
          <div v-if="submitted" key="done" class="done center" role="status">
            <h3>Terima kasih, {{ submitted.name }}</h3>
            <p>
              {{ submitted.status === 'hadir' ? 'Kehadiran Anda sudah kami catat. Sampai jumpa di hari bahagia kami.' : 'Konfirmasi Anda sudah kami catat. Doa Anda tetap sangat berarti bagi kami.' }}
            </p>
            <div class="done__actions">
              <a v-if="rsvp.whatsapp" class="btn btn--gold" :href="waLink" target="_blank" rel="noopener noreferrer">Kirim lewat WhatsApp</a>
              <button class="btn btn--ghost" type="button" @click="edit">Ubah konfirmasi</button>
            </div>
          </div>

          <form v-else key="form" novalidate @submit.prevent="submit">
            <div class="field">
              <label for="rsvp-name">Nama</label>
              <input id="rsvp-name" ref="nameEl" v-model="form.name" type="text" autocomplete="name" maxlength="60" :aria-invalid="Boolean(nameError)" aria-describedby="rsvp-name-err" @input="nameError = ''" />
              <p id="rsvp-name-err" class="err" role="alert">{{ nameError }}</p>
            </div>

            <fieldset class="field">
              <legend>Konfirmasi kehadiran</legend>
              <div class="seg">
                <label v-for="s in statuses" :key="s.value">
                  <input v-model="form.status" type="radio" name="status" :value="s.value" />
                  <span>{{ s.label }}</span>
                </label>
              </div>
            </fieldset>

            <div v-if="form.status === 'hadir'" class="field">
              <label for="rsvp-guests">Jumlah tamu</label>
              <select id="rsvp-guests" v-model="form.guests">
                <option v-for="n in rsvp.maxGuests" :key="n" :value="n">{{ n }} orang</option>
              </select>
            </div>

            <div class="field">
              <label for="rsvp-msg">Ucapan &amp; doa</label>
              <textarea id="rsvp-msg" v-model="form.message" rows="4" maxlength="300" />
              <p class="count">{{ form.message.length }}/300</p>
            </div>

            <p v-if="sendError" class="err" role="alert">{{ sendError }}</p>
            <button class="btn btn--gold submit" type="submit" :disabled="sending">{{ sending ? 'Mengirim…' : 'Kirim Konfirmasi' }}</button>
          </form>
        </Transition>
      </div>

      <div class="wishes" v-reveal>
        <h3>Ucapan untuk Kami</h3>
        <ul>
          <li v-for="w in wishes" :key="w.id">
            <strong>{{ w.name }}</strong>
            <p>{{ w.message }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel { max-width: 560px; margin-inline: auto; padding: clamp(1.5rem, 5vw, 2.5rem); background: var(--panel); border: 1px solid var(--line); border-radius: 4px; }
.field { border: 0; margin-bottom: 1.4rem; }
label, legend { display: block; margin-bottom: 0.45rem; font-size: 0.92rem; color: var(--muted); padding: 0; }
input[type='text'], select, textarea { width: 100%; padding: 0.8rem 0.9rem; font: inherit; font-size: 1rem; color: var(--ivory); background: rgba(0, 0, 0, 0.22); border: 1px solid var(--line); border-radius: 3px; transition: border-color 0.25s, box-shadow 0.25s; color-scheme: dark; }
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(210, 174, 109, 0.25); }
input[aria-invalid='true'] { border-color: #ff9d82; }
textarea { resize: vertical; min-height: 110px; }
.err { min-height: 1.3em; margin-top: 0.3rem; font-size: 0.85rem; color: #ffb199; }
.count { margin-top: 0.25rem; text-align: right; font-size: 0.8rem; color: var(--muted); }
.seg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
.seg label { margin: 0; }
.seg input { position: absolute; opacity: 0; pointer-events: none; }
.seg span { display: block; padding: 0.7rem 0.25rem; text-align: center; font-size: 0.9rem; color: var(--cream); border: 1px solid var(--line); border-radius: 3px; cursor: pointer; transition: background 0.3s, color 0.3s, border-color 0.3s; }
.seg input:checked + span { background: var(--gold); border-color: var(--gold); color: var(--bg-deep); }
.seg input:focus-visible + span { outline: 2px solid var(--gold); outline-offset: 2px; }
.submit { width: 100%; }
.submit:disabled { opacity: 0.6; cursor: wait; }
.done h3 { font-size: 2.2rem; margin-bottom: 0.75rem; overflow-wrap: anywhere; }
.done p { color: var(--muted); }
.done__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin-top: 1.75rem; }
.swap-enter-active, .swap-leave-active { transition: opacity 0.35s ease, transform 0.35s var(--ease); }
.swap-enter-from { opacity: 0; transform: translateY(10px); }
.swap-leave-to { opacity: 0; }
.wishes { max-width: 560px; margin: 3.5rem auto 0; }
.wishes h3 { font-size: 2.2rem; text-align: center; margin-bottom: 1.25rem; }
.wishes ul { list-style: none; max-height: 24rem; overflow-y: auto; padding-right: 0.25rem; }
.wishes li { padding: 1rem 0; border-top: 1px solid var(--line); }
.wishes strong { font-weight: 500; color: var(--ivory); }
.wishes li p { color: var(--muted); font-size: 0.95rem; overflow-wrap: anywhere; }
</style>