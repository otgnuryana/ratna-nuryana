const URL_SHEET = import.meta.env.VITE_RSVP_URL

const STATUS_LABEL = {
  hadir: 'Hadir',
  tidak: 'Tidak hadir',
  ragu: 'Masih ragu'
}

// baca ucapan dari Google Sheets lewat tag <script> (tanpa CORS)
export function loadEntries() {
  if (!URL_SHEET) return Promise.resolve([])
  return new Promise((resolve) => {
    const cb = 'cb_' + Date.now()
    const s = document.createElement('script')
    let timer
    const done = (data) => {
      delete window[cb]
      s.remove()
      clearTimeout(timer)
      resolve(Array.isArray(data) ? data : [])
    }
    timer = setTimeout(() => done([]), 10000)
    window[cb] = done
    s.onerror = () => done([])
    s.src = `${URL_SHEET}?callback=${cb}`
    document.head.appendChild(s)
  })
}

// kirim RSVP tanpa membaca balasan (no-cors)
export async function saveRsvp(data) {
  if (URL_SHEET) {
    await fetch(URL_SHEET, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data)
    })
  }
  return { id: 'baru-' + Date.now(), ...data }
}

// link WhatsApp dengan pesan yang sudah terisi
export function whatsappUrl(number, data, title = '') {
  const lines = [
    title ? `Konfirmasi kehadiran: ${title}` : 'Konfirmasi kehadiran',
    `Nama: ${data.name}`,
    `Status: ${STATUS_LABEL[data.status] || data.status}`
  ]
  if (data.status === 'hadir' && data.guests) lines.push(`Jumlah tamu: ${data.guests} orang`)
  if (data.message) lines.push(`Ucapan: ${data.message}`)

  const phone = String(number || '').replace(/\D/g, '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`
}