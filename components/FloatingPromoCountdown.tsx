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
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="floating-promo fixed bottom-3 right-3 z-40 w-[calc(100vw-1.5rem)] max-w-[332px] rounded-2xl border border-[#ff2e6e]/40 bg-[#070b18]/96 shadow-[0_20px_50px_rgba(0,0,0,0.68),0_0_32px_rgba(225,29,72,0.18),0_0_24px_rgba(0,240,255,0.08)] backdrop-blur-xl md:bottom-5 md:right-5 overflow-visible"
          aria-label={tr("Promoção exclusiva Byte Downloader")}
        >
          {/* Faixa superior de destaque (efeito isolamento Von Restorff) */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full rounded-t-2xl bg-gradient-to-r from-[#ff1f6d] via-[#fb7185] to-[#00F0FF]"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label={tr("Fechar aviso de promoção")}
            className="absolute -top-2.5 -right-2.5 z-50 grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-[#0B1220] text-white/70 shadow-md transition-colors hover:border-[#ff2e6e]/60 hover:text-white cursor-pointer"
          >
            <X size={13} />
          </button>

          <div className="p-3 sm:p-3.5">
            <PromoCountdown compact />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
