import heroSpaImage from './assets/images/hero_spa_sanctuary_1797780564415.jpg';
import profileBuIkaImage from './assets/images/profile_bu_ika.jpeg';
import posterLymphaticImage from './assets/images/poster_pelatihan_lymphatic.jpeg';
import momBabyCareImage from './assets/images/promo_mom_baby_care_1797780565212.jpg';
import logoSusIkaImage from './assets/images/logo_sus_ika.jpeg';

/**
 * Konfigurasi utama website Sus'ika Beauty Spa – Mom & Baby Care.
 * Ubah nama, tagline, nomor WhatsApp, logo, dan gambar hero di satu file ini.
 */
export const SITE_CONFIG = {
  brandName: "Sus'ika Beauty Spa",
  shortName: "Sus'ika",
  tagline: 'Mom & Baby Care',
  heroDescription:
    'Sentuhan hangat perawatan tubuh, ibu hamil, pasca melahirkan, hingga pijat bayi langsung ke rumah Anda. Tenang, higienis, dan penuh kasih.',
  homeCareAreas: 'Tangerang Selatan & Bandung',
  marqueeText:
    'Promo spesial • Gold Limfatik • Platinum Slimming • Pijat Hamil • Hot Stone',
  footerClosing:
    "Silakan hubungi Sus'ika Beauty Spa untuk informasi dan pemesanan.",

  // Logo resmi, foto profil pemilik, & gambar hero
  logo: logoSusIkaImage,
  logoAlt: "Logo resmi Sus'ika Beauty Spa",

  ownerProfile: {
    name: "Bu Ika (Sus'ika)",
    role: 'Owner & Terapis Utama',
    photo: profileBuIkaImage,
    photoAlt: "Foto profil Bu Ika, pemilik dan terapis Sus'ika Beauty Spa",
    bio: 'Melayani perawatan spa tubuh, ibu hamil, pasca melahirkan, pijat laktasi, hingga perawatan bayi dengan sentuhan hangat, higienis, dan berpengalaman langsung di rumah Anda.',
  },

  images: {
    hero: heroSpaImage,
    heroAlt:
      "Ruang perawatan Sus'ika Beauty Spa bernuansa marun dan emas dengan lilin aromaterapi serta batu hangat",
    posterLymphatic: posterLymphaticImage,
    posterLymphaticAlt:
      'Poster Seminar Lymphatic RF Lipolysis bersama instruktur Sus Ika, SIBS (ELPIKHI)',
    trainingPostPartum: momBabyCareImage,
    trainingPostPartumAlt:
      'Perlengkapan perawatan ibu pasca melahirkan dan bayi untuk pelatihan privat Sus Pasca',
  },

  // Daftar nomor WhatsApp tujuan pemesanan
  whatsappAdmins: [
    {
      id: 'admin1',
      label: 'Admin 1',
      displayNumber: '087822288738',
      number: '6287822288738',
    },
    {
      id: 'admin2',
      label: 'Admin 2',
      displayNumber: '081324030281',
      number: '6281324030281',
    },
  ],
};
