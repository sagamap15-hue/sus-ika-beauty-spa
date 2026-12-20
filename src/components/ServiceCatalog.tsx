import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, LayoutGrid, List, Plus, Search, X } from 'lucide-react';
import {
  formatRupiah,
  getDiscountPercent,
  SERVICE_CATEGORIES,
} from '../data/services.js';
import type { ServiceItem } from '../types';
import { GoldDivider, GoldFlower } from './Ornaments';
import { QuantityStepper } from './PromoSection';
import { RippleButton } from './RippleButton';
import { ServicePhoto } from './ServicePhoto';

interface ServiceCatalogProps {
  services: ServiceItem[];
  cartQuantities: Record<number, number>;
  onAdd: (service: ServiceItem) => void;
  onDecrement: (serviceId: number) => void;
}

export function ServiceCatalog({
  services,
  cartQuantities,
  onAdd,
  onDecrement,
}: ServiceCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'compact' | 'gallery'>('compact');

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return services.filter((service) => {
      const matchCategory =
        activeCategory === 'Semua' || service.category === activeCategory;
      const matchQuery =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query) ||
        (service.duration && service.duration.toLowerCase().includes(query));
      return matchCategory && matchQuery;
    });
  }, [services, activeCategory, searchQuery]);

  return (
    <section
      id="layanan"
      className="relative bg-[#FBF4E4] text-[#3B0A14] bg-batik-light py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#7B1C2E] mb-1.5">
            Daftar Harga Lengkap
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B0A14] leading-tight">
            Menu <span className="italic text-[#7B1C2E]">Layanan Kami</span>
          </h2>
          <GoldDivider className="mt-3 mb-3" />
          <p className="text-sm text-[#5A0F1E]/85">
            Pilih perawatan lalu tekan Tambah untuk memasukkan ke keranjang WhatsApp.
          </p>
        </motion.div>

        {/* Compact unified control bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 mb-7">
          <div
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2"
            role="tablist"
            aria-label="Filter kategori layanan"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap min-h-[38px] border ${
                    isActive
                      ? 'bg-[#5A0F1E] text-[#FBF4E4] border-[#5A0F1E] shadow-[0_6px_14px_-6px_rgba(59,10,20,0.45)]'
                      : 'bg-[#FBF4E4] text-[#5A0F1E] border-[#C9A24B]/55 hover:border-[#5A0F1E] hover:bg-[#F3E3B3]/45'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:shrink-0">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7B1C2E]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari layanan..."
                aria-label="Cari layanan"
                className="w-full rounded-full border border-[#C9A24B]/70 bg-white/90 pl-10 pr-9 py-2 text-sm text-[#3B0A14] placeholder:text-[#5A0F1E]/55 focus:border-[#5A0F1E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24B]/40 transition-colors min-h-[40px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5A0F1E]/70 hover:text-[#3B0A14] hover:bg-[#F3E3B3]/60 cursor-pointer"
                  aria-label="Hapus pencarian"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div
              className="inline-flex self-center sm:self-auto items-center rounded-full border border-[#C9A24B]/60 bg-white/80 p-0.5 shrink-0"
              role="group"
              aria-label="Pilihan tampilan daftar harga"
            >
              <button
                type="button"
                onClick={() => setViewMode('compact')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                  viewMode === 'compact'
                    ? 'bg-[#5A0F1E] text-[#FBF4E4]'
                    : 'text-[#5A0F1E] hover:bg-[#F3E3B3]/50'
                }`}
                aria-pressed={viewMode === 'compact'}
              >
                <List className="w-3.5 h-3.5" />
                <span>Ringkas</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                  viewMode === 'gallery'
                    ? 'bg-[#5A0F1E] text-[#FBF4E4]'
                    : 'text-[#5A0F1E] hover:bg-[#F3E3B3]/50'
                }`}
                aria-pressed={viewMode === 'gallery'}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Galeri</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#5A0F1E]/70 mb-4 tabular-nums">
          Menampilkan {filteredServices.length} dari {services.length} layanan
        </p>

        {filteredServices.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#C9A24B]/50 bg-[#F3E3B3]/25 p-10 text-center">
            <GoldFlower className="w-8 h-8 text-[#C9A24B] mx-auto mb-3" />
            <h3 className="font-serif text-2xl font-semibold text-[#3B0A14] mb-1">
              Layanan tidak ditemukan
            </h3>
            <p className="text-sm text-[#5A0F1E]/80 mb-5">
              Coba kata kunci lain atau pilih kategori Semua untuk melihat seluruh menu perawatan.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('Semua');
              }}
              className="rounded-full bg-[#5A0F1E] px-5 py-2.5 text-sm font-medium text-[#FBF4E4] hover:bg-[#3B0A14] transition-colors cursor-pointer min-h-[42px]"
            >
              Reset Filter
            </button>
          </div>
        ) : viewMode === 'compact' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
            {filteredServices.map((service, idx) => {
              const qty = cartQuantities[service.id] || 0;
              const discount = service.isPromo
                ? getDiscountPercent(service.originalPrice, service.price)
                : 0;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min((idx % 9) * 0.03, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="luxury-double-frame flex items-stretch gap-3.5 rounded-xl bg-white/92 p-3 sm:p-3.5"
                >
                  <div className="relative w-24 sm:w-[108px] shrink-0 overflow-hidden rounded-lg border border-[#C9A24B]/35 aspect-[4/3] self-center">
                    <ServicePhoto
                      src={service.image}
                      alt={service.name}
                      crop={service.imageCrop}
                      className="h-full w-full"
                    />
                    {service.isPromo && discount > 0 && (
                      <span className="absolute top-1 left-1 rounded-sm bg-[#E6C976] px-1.5 py-0.5 text-[10px] font-bold text-[#3B0A14] leading-none shadow tabular-nums">
                        -{discount}%
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 min-w-0 flex-col justify-between gap-1.5">
                    <div>
                      <p className="text-[11px] font-medium text-[#7B1C2E]/90 truncate">
                        {service.category}
                      </p>
                      <h3 className="font-serif text-[1.15rem] sm:text-[1.22rem] font-semibold text-[#3B0A14] leading-snug line-clamp-2">
                        {service.name}
                      </h3>
                      {service.duration && (
                        <p className="inline-flex items-center gap-1 text-[11px] text-[#5A0F1E]/72 mt-0.5">
                          <Clock className="w-3 h-3 text-[#C9A24B] shrink-0" />
                          <span className="truncate">{service.duration}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-end justify-between gap-2 pt-1">
                      <div className="min-w-0">
                        {service.isPromo && service.originalPrice && (
                          <p className="text-[11px] text-[#5A0F1E]/55 line-through leading-none tabular-nums">
                            {formatRupiah(service.originalPrice)}
                          </p>
                        )}
                        <p className="font-serif text-[1.25rem] sm:text-[1.35rem] font-bold text-[#5A0F1E] leading-tight tabular-nums">
                          {formatRupiah(service.price)}
                        </p>
                      </div>

                      {qty === 0 ? (
                        <RippleButton
                          type="button"
                          onClick={() => onAdd(service)}
                          rippleColor="rgba(230, 201, 118, 0.45)"
                          className="rounded-full bg-[#5A0F1E] px-3.5 py-1.5 text-xs font-medium text-[#FBF4E4] hover:bg-[#3B0A14] transition-colors min-h-[36px] whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#E6C976]" />
                          <span>Tambah</span>
                        </RippleButton>
                      ) : (
                        <QuantityStepper
                          name={service.name}
                          quantity={qty}
                          compact
                          onDecrement={() => onDecrement(service.id)}
                          onIncrement={() => onAdd(service)}
                        />
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredServices.map((service, idx) => {
              const qty = cartQuantities[service.id] || 0;
              const discount = service.isPromo
                ? getDiscountPercent(service.originalPrice, service.price)
                : 0;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min((idx % 8) * 0.035, 0.22),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="luxury-double-frame flex flex-col rounded-xl bg-white/92 overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#C9A24B]/30">
                    <ServicePhoto
                      src={service.image}
                      alt={service.name}
                      crop={service.imageCrop}
                      className="h-full w-full"
                    />
                    {service.isPromo && discount > 0 && (
                      <span className="absolute top-2.5 right-2.5 rounded-sm bg-[#E6C976] px-2 py-0.5 text-[10px] font-bold text-[#3B0A14] shadow tabular-nums">
                        PROMO · -{discount}%
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4 pt-3.5">
                    <span className="text-[11px] font-medium text-[#7B1C2E] mb-1">
                      {service.category}
                    </span>

                    <h3 className="font-serif text-[1.28rem] font-semibold text-[#3B0A14] leading-snug mb-1">
                      {service.name}
                    </h3>

                    {service.duration && (
                      <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5A0F1E]/75 mb-2">
                        <Clock className="w-3 h-3 text-[#C9A24B]" />
                        <span>{service.duration}</span>
                      </p>
                    )}

                    <p className="text-xs leading-relaxed text-[#5A0F1E]/80 mb-3.5 flex-1 line-clamp-2">
                      {service.description}
                    </p>

                    <div className="pt-3 border-t border-[#C9A24B]/30 flex items-end justify-between gap-2">
                      <div>
                        {service.isPromo && service.originalPrice && (
                          <p className="text-[11px] text-[#5A0F1E]/55 line-through tabular-nums leading-tight">
                            {formatRupiah(service.originalPrice)}
                          </p>
                        )}
                        <p className="font-serif text-[1.38rem] font-bold text-[#5A0F1E] leading-tight tabular-nums">
                          {formatRupiah(service.price)}
                        </p>
                      </div>

                      {qty === 0 ? (
                        <RippleButton
                          type="button"
                          onClick={() => onAdd(service)}
                          rippleColor="rgba(230, 201, 118, 0.45)"
                          className="rounded-full bg-[#5A0F1E] px-3.5 py-1.5 text-xs font-medium text-[#FBF4E4] hover:bg-[#3B0A14] transition-colors min-h-[38px] whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#E6C976]" />
                          <span>Tambah</span>
                        </RippleButton>
                      ) : (
                        <QuantityStepper
                          name={service.name}
                          quantity={qty}
                          compact
                          onDecrement={() => onDecrement(service.id)}
                          onIncrement={() => onAdd(service)}
                        />
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
