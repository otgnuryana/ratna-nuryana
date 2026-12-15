# Undangan Pernikahan Digital — Ratna & Nuryana (Vue 3 + Vite)

```bash
npm install
npm run dev      # pengembangan
npm run build    # produksi -> dist/
```

## Yang perlu diganti
| Apa | Di mana |
|---|---|
| Nama, orang tua, tanggal, lokasi, rekening, ayat | `src/data/invitation.js` |
| Foto | `src/assets/images/` — `couple.jpg` (sampul & Save The Date), `groom.jpg`, `bride.jpg`, `story-1.jpg` … `story-4.jpg`, `gallery-1.jpg` … `gallery-6.jpg` (menggantikan placeholder `.svg` bernama sama) |
| Musik latar | satu file audio di `src/assets/music/` |
| Nomor WhatsApp RSVP | `rsvp.whatsapp` di data (format `62812…`) |
| `<title>` & meta share | `index.html` |

## Nama tamu
`https://situs-anda.com/?to=Budi+Santoso` → "Budi Santoso" tampil di sampul dan terisi di form RSVP.

## Catatan RSVP
Tanpa server, RSVP disimpan di `localStorage` perangkat tamu dan bisa dikirim via WhatsApp. Agar masuk ke daftar Anda, ganti isi `saveRsvp()` di `src/services/rsvp.js` dengan `fetch()` ke backend (Google Apps Script, Firebase, Supabase, dll.). Komponen tidak perlu diubah.

## Struktur
```
src/
  components/   10 section + Doodle, PhotoFrame, SectionHeading, NavDock, MusicToggle
  composables/  useCountdown, useGuestName, useMusic
  directives/   reveal (animasi masuk viewport)
  data/         invitation.js
  services/     rsvp.js
  utils/        assets.js, format.js
```

## Warna
Token warna mahogani ada di `:root` pada `src/style.css` (`--bg`, `--bg-lift`, `--bg-deep`, `--gold`, dst.).
