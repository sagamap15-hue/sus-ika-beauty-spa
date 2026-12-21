import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SERVICES } from './data/services.js';
import type { CartItem, ServiceItem } from './types';
import { MarqueeBanner } from './components/MarqueeBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PromoSection } from './components/PromoSection';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ProgramsSection } from './components/ProgramsSection';
import { HowToOrder } from './components/HowToOrder';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const STORAGE_KEY = 'susiika_spa_cart_v1';

function loadInitialQuantities(): Record<number, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};

    const validIds = new Set(SERVICES.map((s) => s.id));
    const result: Record<number, number> = {};
    for (const [key, value] of Object.entries(parsed)) {
      const id = Number(key);
      const qty = Number(value);
      if (validIds.has(id) && Number.isInteger(qty) && qty > 0) {
        result[id] = qty;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export default function App() {
  const [cartQuantities, setCartQuantities] = useState<Record<number, number>>(
    loadInitialQuantities
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [toastText, setToastText] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist cart quantities in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartQuantities]);

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((serviceName: string) => {
    setToastText(`Ditambahkan: ${serviceName}`);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastText(null);
    }, 2100);
  }, []);

  const handleAddService = useCallback(
    (service: ServiceItem) => {
      setCartQuantities((prev) => ({
        ...prev,
        [service.id]: (prev[service.id] || 0) + 1,
      }));
      setShakeKey((k) => k + 1);
      showToast(service.name);
    },
    [showToast]
  );

  const handleIncrementById = useCallback((serviceId: number) => {
    setCartQuantities((prev) => ({
      ...prev,
      [serviceId]: (prev[serviceId] || 0) + 1,
    }));
    setShakeKey((k) => k + 1);
  }, []);

  const handleDecrementById = useCallback((serviceId: number) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[serviceId] || 0) - 1;
      if (nextQty <= 0) {
        const { [serviceId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [serviceId]: nextQty };
    });
  }, []);

  const handleRemoveById = useCallback((serviceId: number) => {
    setCartQuantities((prev) => {
      const { [serviceId]: _, ...rest } = prev;
      return rest;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCartQuantities({});
  }, []);

  const typedServices = SERVICES as ServiceItem[];

  const cartItems: CartItem[] = useMemo(() => {
    return typedServices
      .filter((s) => (cartQuantities[s.id] || 0) > 0)
      .map((service) => ({
        service,
        quantity: cartQuantities[service.id],
      }));
  }, [cartQuantities, typedServices]);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.service.price * item.quantity,
        0
      ),
    [cartItems]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#3B0A14] text-[#FBF4E4] flex flex-col">
        <MarqueeBanner />
        <Navbar
          totalItems={totalItems}
          shakeKey={shakeKey}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main className="flex-1">
          <Hero />
          <PromoSection
            services={SERVICES as ServiceItem[]}
            cartQuantities={cartQuantities}
            onAdd={handleAddService}
            onDecrement={handleDecrementById}
          />
          <ServiceCatalog
            services={SERVICES as ServiceItem[]}
            cartQuantities={cartQuantities}
            onAdd={handleAddService}
            onDecrement={handleDecrementById}
          />
          <ProgramsSection />
          <HowToOrder />
        </main>

        <ContactFooter />

        <FloatingWhatsApp />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          totalPrice={totalPrice}
          onClose={() => setIsCartOpen(false)}
          onIncrement={handleIncrementById}
          onDecrement={handleDecrementById}
          onRemove={handleRemoveById}
          onClearCart={handleClearCart}
        />

        {/* Subtle toast confirmation when item added */}
        <AnimatePresence>
          {toastText && !isCartOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-6rem)] rounded-full border border-[#E6C976]/75 bg-[#3B0A14]/95 px-4 py-2.5 text-xs sm:text-sm text-[#FBF4E4] shadow-xl flex items-center gap-2 whitespace-nowrap truncate"
            >
              <Check className="w-4 h-4 text-[#E6C976] shrink-0" />
              <span className="truncate">{toastText}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
