import { ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../config.js';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  totalItems: number;
  shakeKey: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#promo', label: 'Promo' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#pelatihan', label: 'Pelatihan' },
  { href: '#cara-pesan', label: 'Cara Pesan' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar({ totalItems, shakeKey, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#3B0A14]/92 backdrop-blur-md border-b border-[#C9A24B]/30">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark */}
        <a
          href="#beranda"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:rounded"
          aria-label="Beranda Susi'ika Beauty Spa"
        >
          <BrandLogo className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-serif text-2xl sm:text-[1.75rem] font-semibold tracking-wide text-gold-shimmer leading-none">
            {SITE_CONFIG.shortName}
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium tracking-wide text-[#F3E3B3] hover:text-[#E6C976] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#E6C976] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary cart action */}
        <button
          type="button"
          onClick={onOpenCart}
          className="relative inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/70 bg-[#5A0F1E] px-4 py-2 text-sm font-medium text-[#FBF4E4] hover:bg-[#7B1C2E] hover:border-[#E6C976] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
          aria-label={`Buka keranjang pesanan (${totalItems} layanan)`}
        >
          <span
            key={shakeKey}
            className={`inline-flex items-center ${shakeKey > 0 ? 'animate-cart-shake' : ''}`}
          >
            <ShoppingBag className="w-4 h-4 text-[#E6C976]" />
          </span>
          <span className="hidden sm:inline">Keranjang</span>
          {totalItems > 0 && (
            <span
              key={`badge-${shakeKey}-${totalItems}`}
              className="animate-badge-pop inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-full bg-[#E6C976] px-1.5 text-xs font-bold text-[#3B0A14] tabular-nums leading-none"
            >
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
