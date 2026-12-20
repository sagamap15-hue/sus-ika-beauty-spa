import { motion } from 'framer-motion';
import { ClipboardList, MessageCircle, ShoppingBag } from 'lucide-react';
import { GoldDivider } from './Ornaments';

const STEPS = [
  {
    number: '01',
    title: 'Pilih layanan',
    description:
      'Telusuri promo dan daftar perawatan tubuh, ibu, atau bayi lalu tekan tombol + Tambah sesuai jumlah yang diinginkan.',
    icon: ShoppingBag,
  },
  {
    number: '02',
    title: 'Isi data',
    description:
      'Buka keranjang pesanan, lalu lengkapi nama, nomor WhatsApp, jadwal kunjungan, serta catatan seperti usia kehamilan atau usia bayi.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Kirim ke WhatsApp',
    description:
      'Pilih Admin 1 atau Admin 2, tekan Pesan via WhatsApp, dan detail pesanan Anda akan otomatis tersusun rapi siap dikirim.',
    icon: MessageCircle,
  },
];

export function HowToOrder() {
  return (
    <section
      id="cara-pesan"
      className="relative bg-[#3B0A14] bg-batik-pattern py-12 sm:py-16 border-t border-[#C9A24B]/30"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-sm font-medium tracking-wider text-[#E6C976] mb-2">
            Pemesanan Praktis
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FBF4E4] leading-tight">
            Cara <span className="italic text-[#E6C976]">Pesan</span>
          </h2>
          <GoldDivider className="mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="luxury-double-frame rounded-xl bg-[#5A0F1E]/75 p-7 text-center"
              >
                <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E6C976]/60 bg-[#3B0A14]">
                  <Icon className="w-6 h-6 text-[#E6C976]" />
                </div>
                <p className="font-serif italic text-lg text-[#E6C976] mb-1 tabular-nums">
                  Langkah {step.number}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#FBF4E4] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#F3E3B3]/85">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
