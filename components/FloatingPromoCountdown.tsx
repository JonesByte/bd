import { useLanguage } from '../i18n/LanguageContext';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { PromoCountdown, getCountdown } from './PromoCountdown';

export const FloatingPromoCountdown: React.FC = () => {
  const { lang, tr } = useLanguage();
  const [show, setShow] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [expired, setExpired] = useState(() => getCountdown().expired);
  const isBrazilLocale = lang === 'pt-BR';

  useEffect(() => {
    if (expired || !isBrazilLocale) return;
    const check = window.setInterval(() => {
      if (getCountdown().expired) {
        setExpired(true);
        window.clearInterval(check);
      }
    }, 1000);
    return () => window.clearInterval(check);
  }, [expired, isBrazilLocale]);

  useEffect(() => {
    if (expired || !isBrazilLocale) return;

    let observer: IntersectionObserver | null = null;
    let pollTimer: number | null = null;

    const attach = () => {
      const pricing = document.getElementById('pricing');
      if (!pricing) return false;
      observer = new IntersectionObserver(
        ([entry]) => setShow(!entry.isIntersecting),
        { threshold: 0.18 }
      );
      observer.observe(pricing);
      return true;
    };

    if (!attach()) {
      pollTimer = window.setInterval(() => {
        if (attach() && pollTimer !== null) {
          window.clearInterval(pollTimer);
          pollTimer = null;
        }
      }, 300);
    }

    return () => {
      observer?.disconnect();
      if (pollTimer !== null) window.clearInterval(pollTimer);
    };
  }, [expired, isBrazilLocale]);

  if (!isBrazilLocale || dismissed || expired) return null;

  return (
    <AnimatePresence>
      {show && !dismissed && (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="floating-promo fixed bottom-3 right-3 z-40 w-[calc(100vw-1.5rem)] max-w-[350px] rounded-2xl border border-white/10 bg-[#070D18]/95 p-2.5 shadow-[0_16px_44px_rgba(0,0,0,0.48),0_0_28px_rgba(0,240,255,0.07),0_0_24px_rgba(139,92,246,0.05)] backdrop-blur-xl md:bottom-5 md:right-5 md:p-3"
          aria-label={tr("Promoção exclusiva Byte Downloader")}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label={tr("Fechar aviso de promoção")}
            className="absolute -top-2 -right-2 z-50 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-[#0B1220] text-white/65 shadow-md transition-colors hover:border-byte-cyan/40 hover:text-byte-cyan"
          >
            <X size={13} />
          </button>
          <PromoCountdown compact />
        </motion.aside>
      )}
    </AnimatePresence>
  );
};