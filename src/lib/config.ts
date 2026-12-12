/**
 * Konfigurasi utama website undangan pernikahan
 * The Wedding of Arif & Lathifa
 */

const CDN_W =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/ARIF-LATHIFA";
const CDN_M =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/ARIF-LATHIFA";
const RAW_W =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/ARIF-LATHIFA";
const RAW_M =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/ARIF-LATHIFA";

export const ASSET = {
  /** Slide 1 — cover undangan (gambar jpg) */
  cover: [`${CDN_W}/SLIDE1NEW.jpg`, `${RAW_W}/SLIDE1NEW.jpg`],
  /** Slide 2 — video pembuka */
  hero: [`${CDN_W}/SLIDE2NEWP2.mp4`, `${RAW_W}/SLIDE2NEWP2.mp4`],
  /** Slide 3 — video */
  slide3: [`${CDN_W}/SLIDE3NEW.mp4`, `${RAW_W}/SLIDE3NEW.mp4`],
  /** Slide 4 — gambar */
  slide4: [`${CDN_W}/SLIDE4NEWP2.jpg`, `${RAW_W}/SLIDE4NEWP2.jpg`],

  /** Wallpaper gift & RSVP */
  bg: [`${CDN_W}/BG.jpg`, `${RAW_W}/BG.jpg`],

  /** Slide penutup */
  slide10: [`${CDN_W}/CLOSINGNEWP2.jpg`, `${RAW_W}/CLOSINGNEWP2.jpg`],

  /** Backsound musik (CDN -> GitHub RAW -> fallback lokal public/music) */
  music: [
    `${CDN_W}/mabroukalina.mp3`,
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/mabroukalina.mp3",
    `${RAW_W}/mabroukalina.mp3`,
    "/music/mabroukalina.mp3",
  ],

  /** Foto galeri — masing-masing punya fallback chain sendiri */
  gallery: [
    [`${CDN_M}/P1P2.jpg`, `${RAW_M}/P1P2.jpg`],
    [`${CDN_M}/P2P2.jpg`, `${RAW_M}/P2P2.jpg`],
    [`${CDN_M}/P3P2.jpg`, `${RAW_M}/P3P2.jpg`],
    [`${CDN_M}/P4P2.jpg`, `${RAW_M}/P4P2.jpg`],
    [`${CDN_M}/P5P2.jpg`, `${RAW_M}/P5P2.jpg`],
  ],
} as const;

export const WEDDING = {
  couple: "Arif & Lathifa",
  groomShort: "Arif",
  brideShort: "Lathifa",
  groomFull: "Maestro Ade Pratama",
  groomParents: "Bapak Arif & Ibu Dewi",
  brideFull: "Farida Septiani",
  brideParents: "Bapak Anto & Ibu Umi",

  /** Target countdown — acara akad nikah */
  akad: {
    dateISO: "2027-07-10T08:00:00+07:00",
    dateLabel: "Sabtu, 10 Juli 2027",
    timeLabel: "Pukul 08.00 - 09.00 WIB",
    venue: "Rumah Mempelai Wanita",
    address:
      "Jl. Supriyadi, RT 10, RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
    mapsUrl: "https://maps.app.goo.gl/YXa2JroNBjBY4kmR7",
  },
  resepsi: {
    dateLabel: "Sabtu, 10 Juli 2027",
    timeLabel: "Pukul 09.00 - Selesai",
    venue: "Rumah Mempelai Wanita",
    address:
      "Jl. Supriyadi, RT 10, RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
    mapsUrl: "https://maps.app.goo.gl/YXa2JroNBjBY4kmR7",
  },
};

/** Alias tanggal countdown untuk BrideGroomSlide (Slide 4) */
export const WEDDING_DATE = WEDDING.akad.dateISO;

/**
 * Pengaturan posisi & skala tombol Google Maps di Slide 4
 */
export const MAPS_BUTTON_LAYOUT = {
  label: "Lokasi Acara",
  /** Jarak dari bawah gambar (%). Makin besar = makin naik, makin kecil = makin turun */
  bottomPct: 40,
  /** Posisi horizontal (%). 50 = tepat di tengah, <50 geser kiri, >50 geser kanan */
  leftPct: 50,
  /** Skala besar-kecil tombol (1 = normal, 0.85 = lebih kecil, 1.15 = lebih besar) */
  scale: 0.85,
  /** Warna tombol */
  bgColor: "#4c542a",
  textColor: "#ffffff",
};

/**
 * Pengaturan posisi & skala kotak Countdown (Hari, Jam, Menit, Detik) di Slide 4
 */
export const COUNTDOWN_BOX = {
  /** Jarak dari bawah gambar (%). Makin kecil = makin turun ke bawah */
  bottomPct: 5.5,
  /** Posisi horizontal (%). 50 = tepat di tengah, <50 geser kiri, >50 geser kanan */
  leftPct: 50,
  /** Lebar total deretan 4 kotak (%) terhadap lebar gambar */
  widthPct: 68,
  /** Skala besar-kecil keseluruhan kotak (1 = normal, 0.85 = lebih kecil, 1.1 = lebih besar) */
  scale: 0.85,
};

/** Hadiah — edit bebas sesuai kebutuhan. */
export const GIFTS = [
  { bank: "Seabank", account: "901321519122", holder: "Moh Arif Dimyati" },
  { bank: "DANA", account: "085748100844", holder: "Moh Arif Dimyati" },
];

/** Alamat kirim kado fisik (opsional, tampil di kartu hadiah). */
export const GIFT_ADDRESS =
  "Dsn. Tlanak RT 11 RW 01, Ds Mudung, Kec. Kepoh Baru, Kab. Bojonegoro, Jawa Timur";

/**
 * Posisi overlay di SLIDE1.jpg (1080x1920) — cover undangan.
 */
export const COVER_LAYOUT = {
  natW: 1080,
  natH: 1920,
  nameTopPct: 0.9,
  buttonTopPct: 0.75,
};
