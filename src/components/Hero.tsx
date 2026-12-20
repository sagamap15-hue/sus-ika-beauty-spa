import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config.js';
import { BrandLogo } from './BrandLogo';
import { CornerFiligree, FloatingGoldPetals, GoldFlower } from './Ornaments';

export function Hero() {
  const titleWords = SITE_CONFIG.brandName.split(' ');
  const primaryAdmin = SITE_CONFIG.whatsappAdmins[0];
  const quickWaUrl = `https://wa.me/${primaryAdmin.number}?text=${encodeURIComponent(
    "Halo Susi'ika Beauty Spa 🌸\nSaya ingin bertanya mengenai layanan dan jadwal perawatan. Terima kasih."
  )}`;

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-[#3B0A14] via-[#5A0F1E] to-[#3B0A14] bg-batik-pattern"
    >
      {/* Subtle warm golden ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#C9A24B]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#7B1C2E]/45 blur-3xl"
        aria-hidden="true"
      />

      {/* Floating slow gold petals */}
      <FloatingGoldPetals />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Editorial copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-[#E6C976] mb-5"
            >
              <GoldFlower className="w-4 h-4 shrink-0" />
              <span>Home Care</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#F3E3B3]">
                <MapPin className="w-3.5 h-3.5 text-[#E6C976]" />
                {SITE_CONFIG.homeCareAreas}
              </span>
            </motion.div>

            {/* Staggered letter-by-letter / word reveal headline */}
            <h1
              className="font-serif text-[#FBF4E4] font-semibold tracking-tight leading-[1.06] mb-3"
              style={{ fontSize: 'clamp(2.6rem, 5.4vw, 4.35rem)' }}
              aria-label={SITE_CONFIG.brandName}
            >
              {titleWords.map((word, wIdx) => (
                <span key={wIdx} className="inline-block mr-[0.26em] whitespace-nowrap">
                  {word.split('').map((char, cIdx) => {
                    const delay = 0.08 + wIdx * 0.14 + cIdx * 0.025;
                    return (
                      <motion.span
                        key={cIdx}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.55,
                          delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif italic text-2xl sm:text-3xl lg:text-[2.1rem] text-[#E6C976] mb-6"
            >
              {SITE_CONFIG.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mx-auto lg:mx-0 mb-6 h-px w-24 bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-transparent"
              aria-hidden="true"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto lg:mx-0 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#FBF4E4]/90 mb-9"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#3B0A14] shadow-[0_12px_28px_-10px_rgba(201,162,75,0.55)] hover:brightness-105 transition-[transform,filter] duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
              >
                <span>Lihat Layanan</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6C976]/80 bg-[#3B0A14]/65 px-7 py-3.5 text-sm sm:text-[15px] font-medium text-[#FBF4E4] hover:bg-[#7B1C2E] hover:border-[#F3E3B3] transition-colors duration-200 whitespace-nowrap min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-[#E6C976]" />
                <span>Pesan via WhatsApp</span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Replaceable hero image slot with luxury double gold frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl p-2.5 border border-[#C9A24B]/55 bg-[#3B0A14]/60 shadow-[0_24px_60px_-20px_rgba(20,2,7,0.85)]">
              <CornerFiligree position="tl" />
              <CornerFiligree position="tr" />
              <CornerFiligree position="bl" />
              <CornerFiligree position="br" />

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#5A0F1E] to-[#3B0A14] border border-[#C9A24B]/30">
                <img
                  src={SITE_CONFIG.images.hero}
                  alt={SITE_CONFIG.images.heroAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Soft measured bottom scrim so frame edges sit smoothly */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3B0A14]/65 via-[#3B0A14]/20 to-transparent"
                  aria-hidden="true"
                />
                {/* Official gold emblem seal */}
                <BrandLogo className="absolute bottom-3 right-3 w-16 h-16 sm:w-[72px] sm:h-[72px] ring-2 ring-[#3B0A14]/80" />
              </div>

              <div className="pt-3.5 pb-1.5 px-2 flex items-center justify-between text-xs sm:text-[13px] text-[#F3E3B3]">
                <span className="font-serif italic text-base text-[#E6C976]">
                  Layanan Home Care
                </span>
                <span className="tabular-nums text-[#FBF4E4]/85">
                  22 Pilihan Perawatan
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom delicate gold hairline transition */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A24B]/65 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
