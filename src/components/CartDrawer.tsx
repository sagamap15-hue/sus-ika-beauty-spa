import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config.js';
import { formatRupiah } from '../data/services.js';
import type { CartItem } from '../types';
import { BrandLogo } from './BrandLogo';
import { GoldFlower } from './Ornaments';
import { ServicePhoto } from './ServicePhoto';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  totalPrice: number;
  onClose: () => void;
  onIncrement: (serviceId: number) => void;
  onDecrement: (serviceId: number) => void;
  onRemove: (serviceId: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  totalPrice,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [visitDateTime, setVisitDateTime] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedAdminId, setSelectedAdminId] = useState(
    SITE_CONFIG.whatsappAdmins[0].id
  );
  const [nameError, setNameError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  // Close drawer with Escape key and lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setSubmittedUrl(null);
      setNameError('');
    }
  }, [isOpen]);

  const selectedAdmin =
    SITE_CONFIG.whatsappAdmins.find((a) => a.id === selectedAdminId) ||
    SITE_CONFIG.whatsappAdmins[0];

  const formatDateTimeLabel = (raw: string) => {
    if (!raw) return '-';
    const parsed = new Date(raw);
    if (Number.isNaN(parsed.getTime())) return raw;
    try {
      return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(parsed);
    } catch {
      return raw.replace('T', ' ');
    }
  };

  const buildWhatsAppUrl = () => {
    const itemLines = items.map(
      (item, index) =>
        `${index + 1}. ${item.service.name} x ${item.quantity} = ${formatRupiah(
          item.service.price * item.quantity
        )}`
    );

    const lines = [
      "Halo Susi'ika Beauty Spa 🌸",
      'Saya ingin memesan:',
      ...itemLines,
      `Total: ${formatRupiah(totalPrice)}`,
      `Nama: ${customerName.trim()}`,
    ];

    if (customerPhone.trim()) {
      lines.push(`No. WhatsApp: ${customerPhone.trim()}`);
    }

    lines.push(`Tanggal & jam: ${formatDateTimeLabel(visitDateTime)}`);
    lines.push(`Catatan: ${notes.trim() || '-'}`);
    lines.push('Terima kasih.');

    const encoded = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${selectedAdmin.number}?text=${encoded}`;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!customerName.trim()) {
      setNameError('Mohon isi nama Anda terlebih dahulu.');
      const input = document.getElementById('order-name');
      input?.focus();
      return;
    }

    setNameError('');
    const waUrl = buildWhatsAppUrl();
    setSubmittedUrl(waUrl);

    // Buka tautan WhatsApp melalui elemen anchor agar aman di berbagai browser/perangkat
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Pesanan"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B0308]/75 backdrop-blur-[2px]"
          />

          {/* Slide-in Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#3B0A14] text-[#FBF4E4] border-l border-[#C9A24B]/45 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#C9A24B]/30 bg-[#5A0F1E]/70">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="w-9 h-9" />
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF4E4] leading-none">
                    Keranjang Pesanan
                  </h2>
                  <p className="text-[11px] text-[#E6C976]/90 mt-0.5 inline-flex items-center gap-1">
                    <ShoppingBag className="w-3 h-3" />
                    <span>{SITE_CONFIG.brandName}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24B]/40 text-[#F3E3B3] hover:bg-[#7B1C2E] hover:text-[#FBF4E4] transition-colors cursor-pointer"
                aria-label="Tutup keranjang"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <GoldFlower className="w-10 h-10 text-[#C9A24B]/80 mx-auto mb-3" />
                  <h3 className="font-serif text-2xl text-[#FBF4E4] mb-2">
                    Keranjang masih kosong
                  </h3>
                  <p className="text-sm text-[#F3E3B3]/80 max-w-xs mx-auto mb-6">
                    Pilih layanan favorit Anda pada daftar menu atau promo spesial untuk mulai memesan.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-[#E6C976] px-6 py-2.5 text-sm font-medium text-[#E6C976] hover:bg-[#E6C976] hover:text-[#3B0A14] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Lihat Layanan
                  </button>
                </div>
              ) : (
                <>
                  {/* Item list */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium tracking-wider text-[#E6C976]">
                        Layanan Dipilih ({items.reduce((s, i) => s + i.quantity, 0)})
                      </span>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="text-xs text-[#F3E3B3]/75 hover:text-[#E6C976] underline underline-offset-2 cursor-pointer"
                      >
                        Kosongkan
                      </button>
                    </div>

                    <ul className="space-y-3">
                      {items.map(({ service, quantity }) => (
                        <li
                          key={service.id}
                          className="rounded-xl border border-[#C9A24B]/35 bg-[#5A0F1E]/75 p-3.5"
                        >
                          <div className="flex items-start gap-3 mb-3">
                            <ServicePhoto
                              src={service.image}
                              alt={service.name}
                              crop={service.imageCrop}
                              className="h-16 w-20 shrink-0 rounded-lg border border-[#C9A24B]/35"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-serif text-base sm:text-lg font-semibold text-[#FBF4E4] leading-snug">
                                  {service.name}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => onRemove(service.id)}
                                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#F3E3B3]/70 hover:bg-[#3B0A14] hover:text-[#E6C976] transition-colors cursor-pointer"
                                  aria-label={`Hapus ${service.name}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="text-xs text-[#F3E3B3]/75 mt-0.5 tabular-nums">
                                {formatRupiah(service.price)}
                                {service.duration ? ` · ${service.duration}` : ''}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-full border border-[#C9A24B]/60 bg-[#3B0A14] p-0.5">
                              <button
                                type="button"
                                onClick={() => onDecrement(service.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F3E3B3] hover:bg-[#7B1C2E] transition-colors cursor-pointer"
                                aria-label={`Kurangi ${service.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="min-w-[26px] text-center text-sm font-semibold text-[#E6C976] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onIncrement(service.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E6C976] text-[#3B0A14] hover:bg-[#F3E3B3] transition-colors cursor-pointer"
                                aria-label={`Tambah ${service.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <p className="text-sm font-bold text-[#E6C976] tabular-nums">
                              {formatRupiah(service.price * quantity)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Subtotal Summary */}
                  <div className="flex items-center justify-between border-y border-[#C9A24B]/35 py-3.5">
                    <span className="text-sm text-[#F3E3B3]">Total Estimasi</span>
                    <span className="font-serif text-2xl font-bold text-[#E6C976] tabular-nums">
                      {formatRupiah(totalPrice)}
                    </span>
                  </div>

                  {/* Order Form */}
                  <form
                    id="whatsapp-order-form"
                    onSubmit={handleSubmitOrder}
                    noValidate
                    className="space-y-4"
                  >
                    <p className="font-serif text-xl font-semibold text-[#FBF4E4]">
                      Data Pemesanan
                    </p>

                    <div>
                      <label
                        htmlFor="order-name"
                        className="block text-xs font-medium text-[#F3E3B3] mb-1.5"
                      >
                        Nama Lengkap <span className="text-[#E6C976]">*</span>
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (nameError) setNameError('');
                        }}
                        placeholder="Contoh: Ibu Nadia Putri"
                        aria-invalid={Boolean(nameError)}
                        aria-describedby={nameError ? 'order-name-error' : undefined}
                        className="w-full rounded-lg border border-[#C9A24B]/50 bg-[#5A0F1E]/60 px-3.5 py-2.5 text-sm text-[#FBF4E4] placeholder:text-[#F3E3B3]/45 focus:border-[#E6C976] focus:outline-none focus:ring-2 focus:ring-[#E6C976]/30"
                      />
                      {nameError && (
                        <p
                          id="order-name-error"
                          className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E6C976]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{nameError}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-medium text-[#F3E3B3] mb-1.5"
                      >
                        No. WhatsApp
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Contoh: 0812xxxxxxxx"
                        className="w-full rounded-lg border border-[#C9A24B]/50 bg-[#5A0F1E]/60 px-3.5 py-2.5 text-sm text-[#FBF4E4] placeholder:text-[#F3E3B3]/45 focus:border-[#E6C976] focus:outline-none focus:ring-2 focus:ring-[#E6C976]/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-datetime"
                        className="block text-xs font-medium text-[#F3E3B3] mb-1.5"
                      >
                        Tanggal & jam kunjungan
                      </label>
                      <input
                        id="order-datetime"
                        type="datetime-local"
                        value={visitDateTime}
                        onChange={(e) => setVisitDateTime(e.target.value)}
                        className="w-full rounded-lg border border-[#C9A24B]/50 bg-[#5A0F1E]/60 px-3.5 py-2.5 text-sm text-[#FBF4E4] focus:border-[#E6C976] focus:outline-none focus:ring-2 focus:ring-[#E6C976]/30 [color-scheme:dark]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="block text-xs font-medium text-[#F3E3B3] mb-1.5"
                      >
                        Catatan (misal usia bayi / usia kehamilan / area rumah)
                      </label>
                      <textarea
                        id="order-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Contoh: Usia kehamilan 28 minggu, area Bintaro Tangsel..."
                        className="w-full rounded-lg border border-[#C9A24B]/50 bg-[#5A0F1E]/60 px-3.5 py-2.5 text-sm text-[#FBF4E4] placeholder:text-[#F3E3B3]/45 focus:border-[#E6C976] focus:outline-none focus:ring-2 focus:ring-[#E6C976]/30 resize-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-admin"
                        className="block text-xs font-medium text-[#F3E3B3] mb-1.5"
                      >
                        Kirim ke Admin
                      </label>
                      <select
                        id="order-admin"
                        value={selectedAdminId}
                        onChange={(e) => setSelectedAdminId(e.target.value)}
                        className="w-full rounded-lg border border-[#C9A24B]/50 bg-[#5A0F1E] px-3.5 py-2.5 text-sm text-[#FBF4E4] focus:border-[#E6C976] focus:outline-none focus:ring-2 focus:ring-[#E6C976]/30 cursor-pointer"
                      >
                        {SITE_CONFIG.whatsappAdmins.map((admin) => (
                          <option key={admin.id} value={admin.id}>
                            {admin.label} ({admin.displayNumber})
                          </option>
                        ))}
                      </select>
                    </div>

                    {submittedUrl && (
                      <div className="rounded-lg border border-[#E6C976]/55 bg-[#5A0F1E] p-3 text-xs text-[#F3E3B3] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#E6C976] shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          Pesan WhatsApp siap dikirim ke {selectedAdmin.label}. Jika aplikasi WhatsApp tidak terbuka otomatis,{' '}
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#E6C976] underline underline-offset-2"
                          >
                            ketuk tautan ini
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#C9A24B]/35 bg-[#5A0F1E]/85 px-5 py-4">
                <button
                  type="submit"
                  form="whatsapp-order-form"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A24B] via-[#E6C976] to-[#C9A24B] px-6 py-3.5 text-sm font-bold text-[#3B0A14] shadow-[0_10px_24px_-8px_rgba(201,162,75,0.6)] hover:brightness-105 transition-[filter,transform] cursor-pointer min-h-[48px]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Pesan via WhatsApp</span>
                </button>
                <p className="mt-2 text-center text-[11px] text-[#F3E3B3]/70">
                  Tujuan: {selectedAdmin.label} · {selectedAdmin.displayNumber}
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
