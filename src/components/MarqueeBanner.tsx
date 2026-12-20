import { SITE_CONFIG } from '../config.js';
import { GoldFlower } from './Ornaments';

export function MarqueeBanner() {
  const items = Array.from({ length: 6 }, (_, i) => i);

  return (
    <div
      className="marquee-wrapper relative overflow-hidden bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] text-[#3B0A14] border-b border-[#5A0F1E]/20 h-9 flex items-center"
      role="region"
      aria-label="Informasi promo spesial"
    >
      <div className="animate-marquee flex items-center">
        {items.map((idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 px-6 text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0"
            aria-hidden={idx > 0}
          >
            <GoldFlower className="w-4 h-4 text-[#5A0F1E] shrink-0" />
            <span>{SITE_CONFIG.marqueeText}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
