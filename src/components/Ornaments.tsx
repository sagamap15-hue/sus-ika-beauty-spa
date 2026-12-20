import React from 'react';

interface GoldFlowerProps {
  className?: string;
}

/**
 * Ornamen bunga emas elegan sebagai pengganti emoji bunga di seluruh tampilan UI.
 */
export function GoldFlower({ className = 'w-5 h-5' }: GoldFlowerProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3C20.6 9 23.2 13 18 18C12.8 13 15.4 9 18 3Z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      <path
        d="M18 18C23.5 12.6 29.3 11.4 33 13.8C29.8 19.3 23.9 20.5 18 18Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M18 18C12.5 12.6 6.7 11.4 3 13.8C6.2 19.3 12.1 20.5 18 18Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M18 18C23.2 20 26.8 24.8 26.6 30.8C20.9 29.2 18.6 24.5 18 18Z"
        fill="currentColor"
        fillOpacity="0.86"
      />
      <path
        d="M18 18C12.8 20 9.2 24.8 9.4 30.8C15.1 29.2 17.4 24.5 18 18Z"
        fill="currentColor"
        fillOpacity="0.86"
      />
      <circle cx="18" cy="18" r="2.2" fill="#3B0A14" stroke="#F3E3B3" strokeWidth="1" />
    </svg>
  );
}

interface GoldDividerProps {
  className?: string;
}

export function GoldDivider({ className = '' }: GoldDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A24B]/80" />
      <GoldFlower className="w-5 h-5 text-[#E6C976] shrink-0" />
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A24B]/80" />
    </div>
  );
}

const PETALS = [
  { left: '8%', size: 18, duration: 15, delay: 0 },
  { left: '22%', size: 13, duration: 19, delay: 3 },
  { left: '38%', size: 16, duration: 17, delay: 6 },
  { left: '54%', size: 12, duration: 21, delay: 1.5 },
  { left: '70%', size: 20, duration: 16, delay: 4.5 },
  { left: '84%', size: 14, duration: 18, delay: 2 },
  { left: '93%', size: 16, duration: 22, delay: 7 },
  { left: '14%', size: 11, duration: 20, delay: 9 },
];

/**
 * Kelopak bunga emas melayang lembut di latar belakang Hero (CSS compositor-only).
 */
export function FloatingGoldPetals() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="animate-petal absolute -top-8 text-[#E6C976]"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          <path
            d="M12 2C16.5 7 18.5 13 12 22C5.5 13 7.5 7 12 2Z"
            fill="currentColor"
            fillOpacity={idx % 2 === 0 ? 0.35 : 0.22}
          />
          <path
            d="M12 4V19"
            stroke="#FBF4E4"
            strokeOpacity="0.25"
            strokeWidth="0.6"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Ornamen sudut bingkai tipis untuk kartu unggulan atau hero frame.
 */
export function CornerFiligree({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rotation = {
    tl: '',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  }[position];

  const placement = {
    tl: 'top-2 left-2',
    tr: 'top-2 right-2',
    br: 'bottom-2 right-2',
    bl: 'bottom-2 left-2',
  }[position];

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none absolute w-6 h-6 text-[#E6C976]/75 ${placement} ${rotation}`}
      aria-hidden="true"
    >
      <path d="M1 22V6C1 3.23858 3.23858 1 6 1H22" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 16V7C5 5.89543 5.89543 5 7 5H16" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.7" />
      <circle cx="5" cy="5" r="1.4" fill="currentColor" />
    </svg>
  );
}
