import imgBekam from '../assets/services/01-bekam.jpeg';
import imgBodySpa from '../assets/services/02-body-spa.jpeg';
import imgPaketGold from '../assets/services/03-paket-gold.jpeg';
import imgPaketPlatinum from '../assets/services/04-paket-platinum.jpeg';
import imgLymphatic from '../assets/services/05-lymphatic.jpeg';
import imgRfBody from '../assets/services/06-rf-body.jpeg';
import imgPijatHamil from '../assets/services/07-pijat-hamil.jpeg';
import imgHotStone from '../assets/services/08-hot-stone.jpeg';
import imgMadero from '../assets/services/09-limfatik-madero.jpeg';
import imgIteraCare from '../assets/services/10-itera-care.jpeg';
import imgPascaBengkung from '../assets/services/11-pasca-slimming-bengkung.jpeg';
import imgPascaMom from '../assets/services/12-pasca-mom-lengkap.jpeg';
import imgBreastcare from '../assets/services/13-breastcare.jpeg';
import imgSauna from '../assets/services/14-sauna.jpeg';
import imgPijatBaby from '../assets/services/15-pijat-baby.jpeg';
import imgBengkung from '../assets/services/16-bengkung.jpeg';
import imgLaktasiBermasalah from '../assets/services/17-laktasi-bermasalah.jpeg';
import imgJemurMandiBaby from '../assets/services/18-jemur-mandi-baby.jpeg';
import imgGundulBayi from '../assets/services/19-gundul-bayi.jpeg';
import imgMaskerLed from '../assets/services/20-masker-led.jpeg';
import imgMasakCiakpo from '../assets/services/21-masak-ciakpo.jpeg';
import imgRfLipolysis from '../assets/services/22-rf-lipolysis.jpeg';

/**
 * Daftar lengkap layanan & harga Susi'ika Beauty Spa – Mom & Baby Care.
 * Seluruh foto diimpor dari src/assets/services/ sehingga ikut ter-bundle permanen oleh Vite.
 */

export const SERVICE_CATEGORIES = [
  'Semua',
  'Pijat & Perawatan Tubuh',
  'Perawatan Ibu & Bayi',
  'Perawatan Wajah & Lainnya',
];

export const SERVICES = [
  // A. Pijat & Perawatan Tubuh
  {
    id: 1,
    name: 'Pijat & Kop Tradisional (Bekam)',
    category: 'Pijat & Perawatan Tubuh',
    duration: null,
    price: 380000,
    originalPrice: null,
    isPromo: false,
    image: imgBekam,
    imageCrop: {
      mode: 'cover',
      scale: 1.24,
      objectPosition: '50% 18%',
    },
    description:
      'Kombinasi pijat tradisional hangat dan terapi kop untuk melancarkan peredaran darah serta meredakan pegal.',
  },
  {
    id: 2,
    name: 'Pijat Body Spa',
    category: 'Pijat & Perawatan Tubuh',
    duration: '90 menit',
    price: 380000,
    originalPrice: null,
    isPromo: false,
    image: imgBodySpa,
    imageCrop: {
      mode: 'cover',
      scale: 1.26,
      objectPosition: '50% 24%',
    },
    description:
      'Perawatan tubuh menyeluruh yang menenangkan otot tegang dan mengembalikan kesegaran kulit.',
  },
  {
    id: 3,
    name: 'Paket Gold Limfatik & RF Body',
    category: 'Pijat & Perawatan Tubuh',
    duration: '120 menit · 5x treatment',
    price: 3500000,
    originalPrice: 5500000,
    isPromo: true,
    image: imgPaketGold,
    imageCrop: {
      mode: 'cover',
      scale: 1.26,
      objectPosition: '50% 20%',
    },
    description:
      'Paket 5x treatment terapi limfatik eksklusif dipadukan RF Body untuk detoksifikasi dan pengencangan bentuk tubuh.',
  },
  {
    id: 4,
    name: 'Paket Platinum Slimming',
    category: 'Pijat & Perawatan Tubuh',
    duration: '120 menit · 10x treatment',
    price: 6500000,
    originalPrice: 10000000,
    isPromo: true,
    image: imgPaketPlatinum,
    imageCrop: {
      mode: 'cover',
      scale: 1.1,
      objectPosition: '50% 18%',
    },
    description:
      'Program unggulan 10x treatment limfatik, RF Body, dan lipolysis untuk perampingan tubuh lebih maksimal.',
  },
  {
    id: 5,
    name: 'Lymphatic Drainage Massage',
    category: 'Pijat & Perawatan Tubuh',
    duration: '60 menit',
    price: 480000,
    originalPrice: null,
    isPromo: false,
    image: imgLymphatic,
    imageCrop: {
      mode: 'cover',
      scale: 1.08,
      objectPosition: '50% 18%',
    },
    description:
      'Teknik pijat lembut terarah untuk membantu mengurangi retensi cairan dan rasa berat pada tubuh.',
  },
  {
    id: 6,
    name: 'Slimming RF Body',
    category: 'Pijat & Perawatan Tubuh',
    duration: '90 menit',
    price: 450000,
    originalPrice: null,
    isPromo: false,
    image: imgRfBody,
    imageCrop: {
      mode: 'cover',
      scale: 1.08,
      objectPosition: '50% 14%',
    },
    description:
      'Perawatan radio frekuensi pada area tubuh pilihan untuk membantu mengencangkan dan merampingkan kulit.',
  },
  {
    id: 7,
    name: 'Pijat Hamil',
    category: 'Pijat & Perawatan Tubuh',
    duration: null,
    price: 300000,
    originalPrice: 320000,
    isPromo: true,
    image: imgPijatHamil,
    imageCrop: {
      mode: 'top-slice',
      offsetY: '-12%',
    },
    description:
      'Pijat prenatal lembut dan aman bagi ibu hamil untuk mengurangi nyeri pinggang, kaki bengkak, dan lelah.',
  },
  {
    id: 8,
    name: 'Pijat Hot Stone',
    category: 'Pijat & Perawatan Tubuh',
    duration: '120 menit',
    price: 380000,
    originalPrice: 420000,
    isPromo: true,
    image: imgHotStone,
    imageCrop: {
      mode: 'cover',
      scale: 1.08,
      objectPosition: '50% 24%',
    },
    description:
      'Kehangatan batu vulkanik alami berpadu pijatan relaksasi mendalam untuk ketenangan tubuh dan pikiran.',
  },
  {
    id: 9,
    name: 'Limfatik Madero',
    category: 'Pijat & Perawatan Tubuh',
    duration: null,
    price: 650000,
    originalPrice: null,
    isPromo: false,
    image: imgMadero,
    imageCrop: {
      mode: 'cover',
      scale: 1.06,
      objectPosition: '50% 22%',
    },
    description:
      'Terapi kayu khas Madero untuk membantu stimulasi limfatik dan membentuk siluet tubuh lebih proporsional.',
  },
  {
    id: 10,
    name: 'Pijat + Itera Care',
    category: 'Pijat & Perawatan Tubuh',
    duration: null,
    price: 320000,
    originalPrice: null,
    isPromo: false,
    image: imgIteraCare,
    imageCrop: {
      mode: 'cover',
      scale: 1.08,
      objectPosition: '50% 26%',
    },
    description:
      'Perpaduan pijat relaksasi dengan terapi hangat Itera Care untuk membantu memulihkan stamina tubuh.',
  },

  // B. Perawatan Ibu & Bayi
  {
    id: 11,
    name: 'Paket Pasca Melahirkan (Slimming & Bengkung)',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 650000,
    originalPrice: null,
    isPromo: false,
    image: imgPascaBengkung,
    imageCrop: {
      mode: 'cover',
      scale: 1.08,
      objectPosition: '50% 18%',
    },
    description:
      'Pemulihan bentuk tubuh setelah persalinan dengan perawatan perampingan dan pemasangan bengkung tradisional.',
  },
  {
    id: 12,
    name: 'Paket Pasca Melahirkan (Mom Treatment Lengkap)',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 550000,
    originalPrice: null,
    isPromo: false,
    image: imgPascaMom,
    imageCrop: {
      mode: 'cover',
      scale: 1.06,
      objectPosition: '50% 18%',
      bgClass: 'bg-[#FBF4E4]',
    },
    description:
      'Rangkaian perawatan menyeluruh untuk memanjakan, menghangatkan, dan membantu pemulihan ibu pasca lahiran.',
  },
  {
    id: 13,
    name: 'Breastcare / Pijat Laktasi',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 230000,
    originalPrice: null,
    isPromo: false,
    image: imgBreastcare,
    imageCrop: {
      mode: 'top-slice',
      offsetY: '-2%',
      bgClass: 'bg-white',
    },
    description:
      'Pijat lembut area payudara untuk membantu memperlancar aliran ASI dan memberikan rasa nyaman bagi ibu menyusui.',
  },
  {
    id: 14,
    name: 'Sauna / Mandi Uap Tradisional',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 185000,
    originalPrice: null,
    isPromo: false,
    image: imgSauna,
    imageCrop: {
      mode: 'cover',
      scale: 1.24,
      objectPosition: '28% 18%',
    },
    description:
      'Terapi uap hangat beraroma rempah alami untuk membuka pori-pori, menyegarkan tubuh, dan relaksasi.',
  },
  {
    id: 15,
    name: 'Pijat Baby',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 190000,
    originalPrice: null,
    isPromo: false,
    image: imgPijatBaby,
    imageCrop: {
      mode: 'cover',
      scale: 1.08,
      objectPosition: '50% 24%',
    },
    description:
      'Sentuhan lembut penuh kasih untuk membantu tidur bayi lebih nyenyak dan mendukung kenyamanan pencernaan.',
  },
  {
    id: 16,
    name: 'Bengkung',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 190000,
    originalPrice: null,
    isPromo: false,
    image: imgBengkung,
    imageCrop: {
      mode: 'cover',
      scale: 1.26,
      objectPosition: '50% 18%',
    },
    description:
      'Pemasangan bengkung kain tradisional secara rapi untuk menopang perut dan punggung ibu pasca melahirkan.',
  },
  {
    id: 17,
    name: 'Pijat Laktasi Bermasalah',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 320000,
    originalPrice: null,
    isPromo: false,
    image: imgLaktasiBermasalah,
    imageCrop: {
      mode: 'cover',
      scale: 1.05,
      objectPosition: '50% 20%',
      bgClass: 'bg-white',
    },
    description:
      'Penanganan khusus dengan teknik pijat terarah untuk membantu meredakan payudara bengkak atau tersumbat.',
  },
  {
    id: 18,
    name: 'Jemur + Mandi Baby',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 190000,
    originalPrice: null,
    isPromo: false,
    image: imgJemurMandiBaby,
    imageCrop: {
      mode: 'cover',
      scale: 1.26,
      objectPosition: '50% 14%',
    },
    description:
      'Perawatan pagi higienis meliputi sesi berjemur aman dan memandikan bayi dengan penuh ketelatenan.',
  },
  {
    id: 19,
    name: 'Gundul Bayi',
    category: 'Perawatan Ibu & Bayi',
    duration: null,
    price: 190000,
    originalPrice: null,
    isPromo: false,
    image: imgGundulBayi,
    imageCrop: {
      mode: 'cover',
      scale: 1.26,
      objectPosition: '50% 16%',
    },
    description:
      'Layanan cukur rambut bayi yang hati-hati, bersih, dan nyaman langsung di rumah Anda.',
  },

  // C. Perawatan Wajah & Lainnya
  {
    id: 20,
    name: 'Masker LED + Totok Wajah',
    category: 'Perawatan Wajah & Lainnya',
    duration: null,
    price: 250000,
    originalPrice: null,
    isPromo: false,
    image: imgMaskerLed,
    imageCrop: {
      mode: 'top-slice',
      offsetY: '-2%',
    },
    description:
      'Totok aura wajah untuk merelaksasi otot wajah dipadukan terapi masker LED agar kulit tampak lebih cerah.',
  },
  {
    id: 21,
    name: 'Masak Ciakpo',
    category: 'Perawatan Wajah & Lainnya',
    duration: null,
    price: 250000,
    originalPrice: null,
    isPromo: false,
    image: imgMasakCiakpo,
    imageCrop: {
      mode: 'cover',
      scale: 1.28,
      objectPosition: '50% 16%',
    },
    description:
      'Layanan memasak ramuan herbal hangat Ciakpo tradisional untuk membantu memulihkan tenaga ibu nifas.',
  },
  {
    id: 22,
    name: 'Slimming RF Lipolysis',
    category: 'Perawatan Wajah & Lainnya',
    duration: '150 menit',
    price: 550000,
    originalPrice: 600000,
    isPromo: true,
    image: imgRfLipolysis,
    imageCrop: {
      mode: 'cover',
      scale: 1.3,
      objectPosition: '50% 18%',
    },
    description:
      'Perawatan intensif lipolisis radio frekuensi untuk membantu mengencangkan dan merawat kontur tubuh.',
  },
];

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Memformat angka menjadi string "Rp380.000" tanpa spasi di antara Rp dan angka.
 */
export function formatRupiah(amount) {
  return rupiahFormatter.format(amount).replace(/\s/g, '');
}

/**
 * Menghitung persentase hemat promo secara otomatis.
 */
export function getDiscountPercent(originalPrice, promoPrice) {
  if (!originalPrice || originalPrice <= promoPrice) return 0;
  return Math.round(((originalPrice - promoPrice) / originalPrice) * 100);
}
