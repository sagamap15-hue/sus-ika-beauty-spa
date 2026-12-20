import { useState } from 'react';
import { SITE_CONFIG } from '../config.js';
import { GoldFlower } from './Ornaments';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

/**
 * Menampilkan logo resmi Susi'ika Beauty Spa dalam bingkai lingkaran emas
 * agar tepi kotak hitam pada file asli terpotong rapi dan menyatu dengan tema marun-emas.
 */
export function BrandLogo({
  className = 'w-10 h-10',
  alt = SITE_CONFIG.logoAlt,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full border border-[#E6C976] bg-[#5A0F1E] shrink-0 ${className}`}
      >
        <GoldFlower className="w-3/5 h-3/5 text-[#E6C976]" />
      </div>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E6C976]/85 bg-[#3B0A14] shadow-[0_6px_18px_-6px_rgba(201,162,75,0.55)] ${className}`}
    >
      <img
        src={SITE_CONFIG.logo}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover scale-[1.09]"
      />
    </span>
  );
}
