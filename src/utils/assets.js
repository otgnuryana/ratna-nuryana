// Foto: src/assets/images/<nama>.(jpg|png|webp|avif|svg). Bila ada foto asli dan
// placeholder .svg dengan nama sama, foto asli yang dipakai.
const images = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  query: '?url',
  import: 'default'
})
const map = {}
for (const [path, url] of Object.entries(images)) {
  const file = path.split('/').pop()
  const stem = file.replace(/\.[^.]+$/, '')
  const isSvg = file.endsWith('.svg')
  if (!map[stem] || (map[stem].isSvg && !isSvg)) map[stem] = { url, isSvg }
}
export const img = (name) => map[name]?.url ?? ''

// Musik: taruh satu file audio di src/assets/music/ (mp3, ogg, m4a, wav).
const tracks = import.meta.glob('../assets/music/*.{mp3,ogg,m4a,wav}', {
  eager: true,
  query: '?url',
  import: 'default'
})
export const musicUrl = Object.values(tracks)[0] ?? ''
