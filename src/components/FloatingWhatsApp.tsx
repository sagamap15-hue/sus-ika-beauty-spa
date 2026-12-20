import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../config.js';

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-64 rounded-2xl border border-[#C9A24B]/65 bg-[#3B0A14] p-4 shadow-[0_20px_40px_-12px_rgba(15,2,5,0.85)]"
            role="menu"
            aria-label="Pilih admin WhatsApp"
          >
            <p className="font-serif text-lg font-semibold text-[#FBF4E4] mb-1">
              Hubungi Kami
            </p>
            <p className="text-xs text-[#F3E3B3]/80 mb-3">
              Pilih nomor WhatsApp admin untuk tanya jadwal atau pemesanan.
            </p>
            <div className="space-y-2">
              {SITE_CONFIG.whatsappAdmins.map((admin) => {
                const href = `https://wa.me/${admin.number}?text=${encodeURIComponent(
                  "Halo Susi'ika Beauty Spa 🌸\nSaya ingin bertanya mengenai layanan home care. Terima kasih."
                )}`;
                return (
                  <a
                    key={admin.id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-[#C9A24B]/40 bg-[#5A0F1E] px-3.5 py-2.5 text-sm text-[#FBF4E4] hover:border-[#E6C976] hover:bg-[#7B1C2E] transition-colors"
                  >
                    <span className="font-medium text-[#E6C976]">{admin.label}</span>
                    <span className="text-xs tabular-nums">{admin.displayNumber}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-[#F3E3B3] bg-gradient-to-br from-[#E6C976] via-[#C9A24B] to-[#9E7929] text-[#3B0A14] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.65)] hover:scale-105 transition-transform duration-200 cursor-pointer"
        aria-label={isOpen ? 'Tutup pilihan WhatsApp' : 'Chat WhatsApp Susi\'ika Beauty Spa'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
