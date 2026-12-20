import { useState } from 'react';
import type { ImageCropConfig } from '../types';
import { GoldFlower } from './Ornaments';

interface ServicePhotoProps {
  src?: string;
  alt: string;
  crop?: ImageCropConfig;
  className?: string;
  imgClassName?: string;
}

/**
 * Menampilkan foto layanan dengan pemotongan rapi agar bebas bingkai tangkapan layar aplikasi,
 * dilengkapi fallback elegan bernuansa marun & emas bila gambar gagal dimuat.
 */
export function ServicePhoto({
  src,
  alt,
  crop,
  className = '',
  imgClassName = '',
}: ServicePhotoProps) {
  const [hasError, setHasError] = useState(false);

  const bgClass = crop?.bgClass || 'bg-[#3B0A14]';
  const mode = crop?.mode || 'cover';
  const scale = crop?.scale ?? 1;
  const objectPosition = crop?.objectPosition || '50% 25%';
  const offsetY = crop?.offsetY || '0%';

  if (!src || hasError) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#5A0F1E] to-[#3B0A14] ${className}`}
      >
        <GoldFlower className="w-8 h-8 text-[#E6C976]/65" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${bgClass} ${className}`}>
      {mode === 'top-slice' ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`absolute top-0 left-0 w-full h-auto max-w-none transition-transform duration-500 ${imgClassName}`}
          style={{
            transform: `translate3d(0, ${offsetY}, 0) scale(${scale})`,
            transformOrigin: 'top center',
          }}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ${imgClassName}`}
          style={{
            objectPosition,
            transform: scale !== 1 ? `scale(${scale})` : undefined,
          }}
        />
      )}
    </div>
  );
}
