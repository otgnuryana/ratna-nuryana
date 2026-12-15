// https://situs-anda.com/?to=Budi+Santoso  ->  "Budi Santoso"
export function useGuestName(fallback = 'Tamu Undangan') {
  const raw = new URLSearchParams(window.location.search).get('to') || ''
  const name = raw.replace(/\s+/g, ' ').trim().slice(0, 60)
  return { name: name || fallback, isPersonal: Boolean(name) }
}
