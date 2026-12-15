const TZ = 'Asia/Jakarta'

export const dateLong = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ
  })

export const dateShort = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ })

const clock = (iso) =>
  new Date(iso)
    .toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ })
    .replace('.', ':')

export const timeRange = (start, end) => `${clock(start)} – ${clock(end)} WIB`

export function googleCalendarUrl(event, title) {
  const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} – ${title}`,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    location: `${event.venue}, ${event.address}`
  })
  return `https://calendar.google.com/calendar/render?${q}`
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { /* ignore */ }
    ta.remove()
    return ok
  }
}

// Tanggal (angka hari) dengan selisih hari, mis. dayOf(iso, -1) = hari sebelumnya
export const dayOf = (iso, offset = 0) =>
  new Date(new Date(iso).getTime() + offset * 864e5).toLocaleDateString('id-ID', { day: 'numeric', timeZone: TZ })
