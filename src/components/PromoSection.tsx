import { motion } from 'framer-motion';
import { Minus, Plus, Clock } from 'lucide-react';
import { formatRupiah, getDiscountPercent } from '../data/services.js';
import type { ServiceItem } from '../types';
import { GoldDivider, GoldFlower } from './Ornaments';
import { RippleButton } from './RippleButton';
import { ServicePhoto } from './ServicePhoto';

interface PromoSectionProps {
  services: ServiceItem[];
  cartQuantities: Record<number, number>;
  onAdd: (service: ServiceItem) => void;
  onDecrement: (serviceId: number) => void;
}

export function PromoSection({
  services,
  cartQuantities,
  onAdd,
  onDecrement,
}: PromoSectionProps) {
  const promoItems = services.filter((s) => s.isPromo && s.originalPrice);

  return (
    <section
      id="promo"
      className="relative bg-[#5A0F1E] bg-batik-pattern py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-9"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wider text-[#E6C976] mb-1.5">
            Penawaran Pilihan
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FBF4E4] leading-tight">
            Promo Spesial <span className="italic text-[#E6C976]">Perawatan</span>
          </h2>
          <GoldDivider className="mt-3 mb-3" />
          <p className="text-sm text-[#F3E3B3]/90">
            Potongan harga istimewa dengan persentase hemat yang dihitung otomatis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {promoItems.map((service, idx) => {
            const qty = cartQuantities[service.id] || 0;
            const discount = getDiscountPercent(service.originalPrice, service.price);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="luxury-double-frame flex flex-col rounded-xl bg-[#3B0A14] overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#3B0A14]">
                  <ServicePhoto
                    src={service.image}
                    alt={service.name}
                    crop={service.imageCrop}
                    className="h-full w-full"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B0A14] via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#3B0A14]/90 border border-[#E6C976]/55 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#E6C976]">
                      <GoldFlower className="w-2.5 h-2.5" />
                      PROMO
                    </span>
                    <span className="text-[10px] font-bold text-[#3B0A14] bg-[#E6C976] px-1.5 py-0.5 rounded-sm tabular-nums shadow">
                      Hemat {discount}%
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 pt-3">
                  <h3 className="font-serif text-[1.25rem] font-semibold text-[#FBF4E4] leading-snug mb-1">
                    {service.name}
                  </h3>

                  {service.duration && (
                    <p className="inline-flex items-center gap-1 text-[11px] text-[#F3E3B3]/80 mb-2">
                      <Clock className="w-3 h-3 text-[#C9A24B] shrink-0" />
                      <span className="truncate">{service.duration}</span>
                    </p>
                  )}

                  <div className="mt-auto pt-3 border-t border-[#C9A24B]/22 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#F3E3B3]/65 line-through tabular-nums leading-tight">
                        {formatRupiah(service.originalPrice)}
                      </p>
                      <p className="font-serif text-xl sm:text-[1.4rem] font-bold text-[#E6C976] leading-tight tabular-nums">
                        {formatRupiah(service.price)}
                      </p>
                    </div>

                    {qty === 0 ? (
                      <RippleButton
                        type="button"
                        onClick={() => onAdd(service)}
                        rippleColor="rgba(59, 10, 20, 0.25)"
                        className="rounded-full bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] px-3.5 py-1.5 text-xs font-bold text-[#3B0A14] hover:brightness-105 transition-[filter,transform] min-h-[38px] whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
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
      </div>

      <div
        className="pointer-events-none mt-12 sm:mt-16 h-px w-full bg-gradient-to-r from-transparent via-[#C9A24B]/55 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}

interface QuantityStepperProps {
  name: string;
  quantity: number;
  compact?: boolean;
  onDecrement: () => void;
  onIncrement: () => void;
}

export function QuantityStepper({
  name,
  quantity,
  compact = false,
  onDecrement,
  onIncrement,
}: QuantityStepperProps) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#E6C976] bg-[#5A0F1E] p-0.5 shrink-0 ${
        compact ? 'min-h-[36px]' : 'min-h-[40px]'
      }`}
      role="group"
      aria-label={`Jumlah ${name}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        className={`inline-flex items-center justify-center rounded-full text-[#F3E3B3] hover:bg-[#7B1C2E] hover:text-[#FBF4E4] transition-colors cursor-pointer ${
          compact ? 'h-7 w-7' : 'h-8 w-8'
        }`}
        aria-label={`Kurangi ${name}`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span
        className={`text-center font-bold text-[#E6C976] tabular-nums ${
          compact ? 'min-w-[20px] text-xs' : 'min-w-[24px] text-sm'
        }`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        className={`inline-flex items-center justify-center rounded-full bg-[#E6C976] text-[#3B0A14] hover:bg-[#F3E3B3] transition-colors cursor-pointer ${
          compact ? 'h-7 w-7' : 'h-8 w-8'
        }`}
        aria-label={`Tambah ${name}`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
