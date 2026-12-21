import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  CreditCard,
  Expand,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config.js';
import { formatRupiah, getDiscountPercent } from '../data/services.js';
import { GoldDivider, GoldFlower } from './Ornaments';

export function ProgramsSection() {
  const [isPosterOpen, setIsPosterOpen] = useState(false);

  const primaryAdmin = SITE_CONFIG.whatsappAdmins[0];
  const makeWaLink = (message: string) =>
    `https://wa.me/${primaryAdmin.number}?text=${encodeURIComponent(message)}`;

  const seminarOriginalPrice = 3200000;
  const seminarPromoPrice = 2200000;
  const seminarDiscount = getDiscountPercent(seminarOriginalPrice, seminarPromoPrice);

  useEffect(() => {
    if (!isPosterOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPosterOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isPosterOpen]);

  return (
    <section
      id="pelatihan"
      className="relative bg-[#5A0F1E] bg-batik-pattern py-14 sm:py-18 border-t border-[#C9A24B]/35"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wider text-[#E6C976] mb-1.5">
            Program Spesial & Pendampingan
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FBF4E4] leading-tight">
            Pelatihan Privat &{' '}
            <span className="italic text-[#E6C976]">Team Sus Pasca</span>
          </h2>
          <GoldDivider className="mt-3 mb-3" />
          <p className="text-sm text-[#F3E3B3]/90">
            Tingkatkan keahlian bersama instruktur berpengalaman Sus Ika, SIBS, atau
            pesan pendampingan tim Sus Pasca langsung ke rumah Anda.
          </p>
        </motion.div>

        {/* 3 balanced columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {/* Kolom 1: Private Pelatihan Sus Pasca Melahirkan (Post Partum) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="luxury-double-frame flex flex-col rounded-2xl bg-[#3B0A14] overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#3B0A14]">
              <img
                src={SITE_CONFIG.images.trainingPostPartum}
                alt={SITE_CONFIG.images.trainingPostPartumAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B0A14] via-[#3B0A14]/20 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-[#3B0A14]/90 border border-[#E6C976]/60 px-2.5 py-1 text-[11px] font-semibold text-[#E6C976]">
                <GraduationCap className="w-3.5 h-3.5" />
                Pelatihan Privat
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 pt-4">
              <p className="text-xs font-medium text-[#E6C976]/90 mb-1">
                Program Post Partum Care
              </p>
              <h3 className="font-serif text-[1.6rem] font-semibold text-[#FBF4E4] leading-snug mb-3">
                Private Pelatihan Sus Pasca Melahirkan (Post Partum)
              </h3>
              <p className="text-sm leading-relaxed text-[#F3E3B3]/85 mb-4">
                Pelatihan intensif satu-lawan-satu bagi calon terapis maupun perawat
                pasca melahirkan untuk menguasai perawatan ibu nifas dan bayi baru
                lahir secara aman dan profesional.
              </p>

              <ul className="space-y-2 text-sm text-[#FBF4E4]/90 mb-6 flex-1">
                {[
                  'Perawatan pemulihan ibu nifas, bengkung & pijat relaksasi',
                  'Dasar perawatan laktasi & pijat oksitosin yang nyaman',
                  'Praktik mandi, jemur, dan pijat lembut bayi baru lahir',
                  'Dibimbing langsung instruktur berpengalaman & jadwal fleksibel',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E6C976] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#C9A24B]/25">
                <a
                  href={makeWaLink(
                    "Halo Susi'ika Beauty Spa 🌸\nSaya tertarik mendaftar / bertanya mengenai Private Pelatihan Sus Pasca Melahirkan (Post Partum). Terima kasih."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] px-5 py-3 text-sm font-bold text-[#3B0A14] hover:brightness-105 transition-[filter,transform] min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Info & Daftar via WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.article>

          {/* Kolom 2: Private Pelatihan Lymphatic Drainage & Slimming Body RF (Featured with uploaded poster) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="luxury-double-frame flex flex-col rounded-2xl bg-[#3B0A14] overflow-hidden ring-1 ring-[#E6C976]/45"
          >
            <button
              type="button"
              onClick={() => setIsPosterOpen(true)}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-[#24050B] cursor-pointer text-left"
              aria-label="Perbesar poster Seminar Lymphatic RF Lipolysis"
            >
              <img
                src={SITE_CONFIG.images.posterLymphatic}
                alt={SITE_CONFIG.images.posterLymphaticAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B0A14] via-[#3B0A14]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-sm bg-[#E6C976] px-2.5 py-1 text-[11px] font-bold text-[#3B0A14] shadow">
                  <Sparkles className="w-3 h-3" />
                  Hemat {seminarDiscount}%
                </span>
                <span className="inline-flex items-center gap-1 rounded-sm bg-[#3B0A14]/90 border border-[#E6C976]/60 px-2 py-1 text-[11px] font-medium text-[#FBF4E4]">
                  <Expand className="w-3 h-3 text-[#E6C976]" />
                  Lihat Poster
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col p-6 pt-4">
              <p className="text-xs font-medium text-[#E6C976]/90 mb-1">
                ELPIKHI · Narasumber: Sus Ika, SIBS
              </p>
              <h3 className="font-serif text-[1.6rem] font-semibold text-[#FBF4E4] leading-snug mb-2">
                Private Pelatihan Lymphatic Drainage & Slimming Body RF
              </h3>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#F3E3B3] mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E6C976]" />
                  Kamis–Jum&apos;at, 17–18 Des 2026
                </span>
              </div>

              {/* Investasi keilmuan */}
              <div className="rounded-xl border border-[#C9A24B]/35 bg-[#5A0F1E]/65 px-4 py-3 mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#F3E3B3]/80">Investasi Keilmuan</p>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-bold text-[#E6C976] tabular-nums leading-tight">
                      {formatRupiah(seminarPromoPrice)}
                    </span>
                    <span className="text-xs text-[#F3E3B3]/60 line-through tabular-nums">
                      {formatRupiah(seminarOriginalPrice)}
                    </span>
                  </div>
                </div>
                <GoldFlower className="w-6 h-6 text-[#E6C976] shrink-0" />
              </div>

              <ul className="space-y-1.5 text-sm text-[#FBF4E4]/90 mb-4 flex-1">
                {[
                  'Sertifikat Eksklusif & Modul pembelajaran lengkap',
                  'Cream slimming, Oil slimming, makan siang & coffee break',
                  'Kemudahan memiliki alat Radio Frekuensi Slimming',
                  'Bimbingan grup & praktik langsung (Limited Seat)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E6C976] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="inline-flex items-center gap-2 text-xs text-[#F3E3B3]/85 mb-5 rounded-lg border border-[#C9A24B]/25 bg-[#5A0F1E]/40 px-3 py-2 tabular-nums">
                <CreditCard className="w-3.5 h-3.5 text-[#E6C976] shrink-0" />
                <span>BCA 0160410418 a.n. Siti Muplikah</span>
              </p>

              <div className="pt-4 border-t border-[#C9A24B]/25 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={makeWaLink(
                    "Halo Susi'ika Beauty Spa 🌸\nSaya ingin mendaftar Private Pelatihan / Seminar Lymphatic Drainage & Slimming Body RF (17-18 Desember 2026). Terima kasih."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] px-5 py-3 text-sm font-bold text-[#3B0A14] hover:brightness-105 transition-[filter,transform] min-h-[44px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Daftar via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsPosterOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E6C976]/70 px-4 py-3 text-sm font-medium text-[#FBF4E4] hover:bg-[#7B1C2E] transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  <Expand className="w-4 h-4 text-[#E6C976]" />
                  <span>Poster</span>
                </button>
              </div>
            </div>
          </motion.article>

          {/* Kolom 3: Menyediakan Team Sus Pasca (Menginap & Home Care 30-40 hari) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="luxury-double-frame flex flex-col rounded-2xl bg-[#3B0A14] overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#3B0A14]">
              <img
                src={SITE_CONFIG.images.hero}
                alt="Layanan pendampingan tim Sus Pasca menginap dan home care 30 sampai 40 hari"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B0A14] via-[#3B0A14]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#3B0A14]/90 border border-[#E6C976]/60 px-2.5 py-1 text-[11px] font-semibold text-[#E6C976]">
                  <HeartHandshake className="w-3.5 h-3.5" />
                  Tim Pendamping
                </span>
                <span className="rounded-sm bg-[#E6C976] px-2.5 py-1 text-[11px] font-bold text-[#3B0A14] tabular-nums shadow">
                  30 – 40 Hari
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 pt-4">
              <p className="text-xs font-medium text-[#E6C976]/90 mb-1">
                Menginap & Home Care
              </p>
              <h3 className="font-serif text-[1.6rem] font-semibold text-[#FBF4E4] leading-snug mb-3">
                Menyediakan Team Sus Pasca untuk Menginap & Home Care
              </h3>
              <p className="text-sm leading-relaxed text-[#F3E3B3]/85 mb-4">
                Pendampingan penuh kasih selama masa pemulihan <strong>30 – 40 hari</strong>{' '}
                pasca melahirkan. Tersedia pilihan terapis menginap di rumah maupun
                kunjungan home care terjadwal.
              </p>

              <ul className="space-y-2 text-sm text-[#FBF4E4]/90 mb-6 flex-1">
                {[
                  'Durasi pendampingan fleksibel: 30 hari hingga 40 hari',
                  'Pilihan layanan Menginap (Stay-in) atau Home Care harian',
                  'Perawatan ibu pasca lahiran & bayi baru lahir dengan telaten',
                  `Melayani area ${SITE_CONFIG.homeCareAreas}`,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E6C976] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#C9A24B]/25">
                <a
                  href={makeWaLink(
                    "Halo Susi'ika Beauty Spa 🌸\nSaya ingin informasi ketersediaan dan biaya Team Sus Pasca (menginap / home care 30–40 hari). Terima kasih."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] px-5 py-3 text-sm font-bold text-[#3B0A14] hover:brightness-105 transition-[filter,transform] min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Pesan Tim via WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Lightbox modal for full seminar poster view */}
      <AnimatePresence>
        {isPosterOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Poster Seminar Lymphatic RF Lipolysis"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPosterOpen(false)}
              className="absolute inset-0 bg-[#1B0308]/88 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[92vh] max-w-2xl w-full flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsPosterOpen(false)}
                className="absolute -top-2 -right-2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C976] bg-[#3B0A14] text-[#FBF4E4] hover:bg-[#7B1C2E] transition-colors cursor-pointer shadow-lg"
                aria-label="Tutup poster"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={SITE_CONFIG.images.posterLymphatic}
                alt={SITE_CONFIG.images.posterLymphaticAlt}
                className="max-h-[88vh] w-auto rounded-xl border border-[#C9A24B]/70 shadow-2xl object-contain"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
