import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config.js';
import { BrandLogo } from './BrandLogo';
import { GoldDivider } from './Ornaments';

export function ContactFooter() {
  const year = new Date().getFullYear();
  const profile = SITE_CONFIG.ownerProfile;

  return (
    <footer
      id="kontak"
      className="relative bg-[#5A0F1E] text-[#FBF4E4] border-t border-[#C9A24B]/40"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left: Owner profile photo card (Bu Ika) */}
          <div className="lg:col-span-6">
            <div className="luxury-double-frame flex flex-col sm:flex-row items-center gap-6 rounded-2xl bg-[#3B0A14]/88 p-6 sm:p-7 text-center sm:text-left">
              <div className="relative shrink-0">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-2 border-[#E6C976] bg-[#5A0F1E] shadow-[0_14px_30px_-10px_rgba(201,162,75,0.45)]">
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_20%] scale-[1.16]"
                  />
                </div>
                <BrandLogo className="w-10 h-10 absolute -bottom-1 -right-1 ring-2 ring-[#3B0A14]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium tracking-wider text-[#E6C976] mb-1">
                  {profile.role}
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#FBF4E4] leading-tight mb-1">
                  {profile.name}
                </h2>
                <p className="font-serif italic text-lg text-[#E6C976] mb-3">
                  {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}
                </p>
                <p className="text-sm leading-relaxed text-[#F3E3B3]/88">
                  {profile.bio}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Direct WhatsApp contact buttons */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="inline-flex items-center justify-center lg:justify-start gap-1.5 text-sm text-[#E6C976] font-medium mb-2">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Home Care: {SITE_CONFIG.homeCareAreas}</span>
            </p>
            <p className="text-lg sm:text-xl font-serif text-[#FBF4E4] leading-relaxed mb-6">
              {SITE_CONFIG.footerClosing}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SITE_CONFIG.whatsappAdmins.map((admin) => {
                const waHref = `https://wa.me/${admin.number}?text=${encodeURIComponent(
                  "Halo Susi'ika Beauty Spa 🌸\nSaya ingin informasi dan pemesanan layanan. Terima kasih."
                )}`;

                return (
                  <a
                    key={admin.id}
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-double-frame inline-flex items-center gap-3 rounded-xl bg-[#3B0A14] px-5 py-4 text-left hover:bg-[#3B0A14] transition-colors min-h-[64px]"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E6C976] to-[#C9A24B] text-[#3B0A14]">
                      <MessageCircle className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs text-[#E6C976] font-medium">
                        WhatsApp {admin.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-base font-semibold text-[#FBF4E4] tabular-nums">
                        <Phone className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" />
                        {admin.displayNumber}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        <GoldDivider className="mt-10 mb-5" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F3E3B3]/75">
          <p>
            &copy; {year} {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}
          </p>
          <p>{SITE_CONFIG.homeCareAreas}</p>
        </div>
      </div>
    </footer>
  );
}
