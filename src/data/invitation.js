// Semua isi undangan ada di sini. Ganti teks, tanggal, rekening, dan nama foto
// tanpa menyentuh komponen. Foto: taruh file di src/assets/images/ dengan nama
// yang sama (mis. couple.jpg menggantikan couple.svg).

export const invitation = {
  title: 'The Wedding of Ratna & Nuryana',
  cover: { label: 'Undangan Pernikahan', monogram: ['R', 'N'] },

  couple: {
    tagline: 'We’re Getting Married!',
    photo: 'couple', // foto/ilustrasi berdua (sampul & Save The Date)
    intro:
      'Assalamu’alaikum Wr. Wb. Dengan memohon rahmat dan ridho Allah SWT, insyaAllah kami akan menyelenggarakan acara pernikahan:',
    closingLine: 'From this day forever, together with love, we begin a lifetime of happiness.',
    bride: {
      nickname: 'Ratna',
      label: 'Calon Mempelai Wanita',
      fullName: 'Ratna Purwati',
      role: 'Putri dari',
      parents: 'Bapak Nanang Suhara & Titin Komalasari',
      photo: 'bride'
    },
    groom: {
      nickname: 'Nuryana',
      label: 'Calon Mempelai Pria',
      fullName: 'Nuryana',
      role: 'Putra dari',
      parents: 'Bapak Ade Yaya & Ibu Enah(Almh)',
      photo: 'groom'
    },
    note: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.'
  },

  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
    translation:
      'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antara kamu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21'
  },

  // Waktu pakai ISO 8601 dengan offset zona waktu (WIB = +07:00). Jam & lokasi: contoh, silakan ganti.
  events: [
    {
      key: 'akad',
      title: 'Akad',
      doodle: 'rings',
      start: '2027-01-03T08:00:00+07:00',
      end: '2027-01-03T10:00:00+07:00',
      venue: 'Kediaman Mempelai Wanita',
      address: 'Kp Majapait Kasa RT.03 RW.04 Desa Geresik Kecamatan Jamanis Kabupaten Tasikmalaya',
      mapUrl: 'https://maps.app.goo.gl/Qzv4EXEtNDjfgqAJ9'
    },
    {
      key: 'resepsi',
      title: 'Resepsi',
      doodle: 'glasses',
      start: '2027-01-03T10:00:00+07:00',
      end: '2027-01-03T17:00:00+07:00',
      venue: 'Kediaman Mempelai Wanita',
      address: 'Isi alamat lengkap di sini',
      mapUrl: 'https://maps.app.goo.gl/Qzv4EXEtNDjfgqAJ9'
    }
  ],

  story: {
    heading: 'How We Found Forever!',
    items: [
      { title: 'Perkenalan', text: 'Awalnya hanya saling mengenal, tidak pernah menyangka akan sejauh ini.', photo: 'story-1' },
      { title: 'Hubungan', text: 'Dari obrolan sederhana, menjadi kebiasaan yang sulit ditinggalkan.', photo: 'story-2' },
      { title: 'Pernikahan', text: 'Hari demi hari, perasaan itu tumbuh, hingga akhirnya kami yakin bahwa kami adalah rumah satu sama lain', photo: 'story-3' }
    ]
  },

  countdownTarget: '2027-01-03T08:00:00+07:00',

  gallery: [
    { src: 'gallery-1', alt: 'Berjalan bersama di taman' },
    { src: 'gallery-2', alt: 'Tawa di bawah pohon' },
    { src: 'gallery-3', alt: 'Potret berdua di dermaga' },
    { src: 'gallery-4', alt: 'Secangkir kopi dan senja' },
    { src: 'gallery-5', alt: 'Bergandengan tangan' },
    { src: 'gallery-6', alt: 'Cincin dan bunga' },
    { src: 'gallery-7', alt: '...' },
    { src: 'gallery-8', alt: '...' },
    { src: 'gallery-9', alt: '...' }
  ],

  gift: {
    heading: 'Wedding Gift',
    intro: 'Doa restu Anda adalah hadiah terbaik. Bila ingin berbagi tanda kasih, kami menerimanya dengan penuh syukur.',
    accounts: [
      { bank: 'Bank Mandiri', number: '1730018828708', holder: 'Ratna' },
      { bank: 'DANA', number: '082295902418', holder: 'Nuryana' }
    ],
    address: {
      label: 'Kirim hadiah ke alamat',
      recipient: 'Ratna',
      text: 'Kp Majapait Kasa RT.03 RW.04 Desa Geresik Kec Jamanis Kab Tasikmalaya'
    }
  },

  rsvp: {
    heading: 'Konfirmasi Kehadiran',
    intro: 'Mohon konfirmasi kehadiran Anda sebelum 27 Desember 2026.',
    maxGuests: 4,
    whatsapp: '6281234567890', // format internasional tanpa +
    // Contoh ucapan agar daftar tidak kosong. Hapus bila tidak diperlukan.
    sampleWishes: [
      { id: 's2', name: 'Keluarga Besar Laguna Grup', message: 'Barakallahu lakuma wa baraka alaikuma. Bahagia selalu!' }
    ]
  },

  footer: {
    thanks: 'Terima kasih atas doa dan kehadiran Anda. Semoga kebahagiaan ini juga menjadi kebahagiaan Anda.',
    closing: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh',
    signature: 'Ratna & Nuryana'
  }
}

export default invitation
