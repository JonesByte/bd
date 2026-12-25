import { useLanguage } from '../i18n/LanguageContext';
import React, { useEffect, useState } from 'react';
import { ArrowRight, Clock3, Flame } from 'lucide-react';
import {
  PRICE_ORIGINAL,
  PRICE_PROMO,
  PROMOTION_ENABLED,
  PROMOTION_END_ISO,
  PROMOTION_START_ISO,
  SCHEDULED_PROMO_DISCOUNT_LABEL,
} from '../constants';

export type CountdownPhase = 'upcoming' | 'active' | 'ended';

export type CountdownState = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: CountdownPhase;
  label: string;
  badge: string;
  expired: boolean;
};

const toParts = (distance: number) => {
  const safeDistance = Math.max(0, distance);

  return {
    days: Math.floor(safeDistance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((safeDistance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((safeDistance / (1000 * 60)) % 60),
    seconds: Math.floor((safeDistance / 1000) % 60),
  };
};

export const getCountdown = (): CountdownState => {
  if (!PROMOTION_ENABLED) {
    return {
      ...toParts(0),
      phase: 'ended',
      label: 'Promoção encerrada',
      badge: 'Promoção encerrada',
      expired: true,
    };
  }

  const now = Date.now();
  const startTime = new Date(PROMOTION_START_ISO).getTime();
  const endTime = new Date(PROMOTION_END_ISO).getTime();

  if (now < startTime) {
    return {
      ...toParts(startTime - now),
      phase: 'upcoming',
      label: 'Começa em 14/12 às 00h',
      badge: `ESPECIAL NATAL · ${SCHEDULED_PROMO_DISCOUNT_LABEL}`,
      expired: false,
    };
  }

  if (now < endTime) {
    return {
      ...toParts(endTime - now),
      phase: 'active',
      label: 'Acaba 25/12 às 23h · depois volta a R$ 97',
      badge: `ESPECIAL NATAL · ${SCHEDULED_PROMO_DISCOUNT_LABEL}`,
      expired: false,
    };
  }

  return {
    ...toParts(0),
    phase: 'ended',
    label: 'Promoção encerrada',
    badge: 'Promoção encerrada',
    expired: true,
  };
};

const pad = (value: number) => value.toString().padStart(2, '0');

const formatBrl = (val: number) =>
  val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const useCountdown = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => getCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return timeLeft;
};

type PromoCountdownProps = {
  compact?: boolean;
};

export const PromoCountdown: React.FC<PromoCountdownProps> = ({ compact = false }) => {
  const { tr } = useLanguage();
  const timeLeft = useCountdown();
  const savings = Math.max(0, PRICE_ORIGINAL.value - PRICE_PROMO);

  const countdownItems = [
    { label: tr('dias'), value: timeLeft.days.toString(), highlight: false },
    { label: tr('horas'), value: pad(timeLeft.hours), highlight: false },
    { label: tr('min'), value: pad(timeLeft.minutes), highlight: false },
    { label: tr('seg'), value: pad(timeLeft.seconds), highlight: true },
  ];

  const scrollToPricing = () => {
    if ((window as any).scrollToSection) {
      (window as any).scrollToSection('#pricing');
    } else if ((window as any).lenis) {
      (window as any).lenis.scrollTo('#pricing');
    } else {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (timeLeft.expired) return null;

  return (
    <div
      onClick={scrollToPricing}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          scrollToPricing();
        }
      }}
      className="group w-full text-left cursor-pointer select-none"
      role="button"
      tabIndex={0}
    >
      {/* 1. Badge ao vivo com pulso de urgência + economia concreta em R$ */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2e6e]/45 bg-[#ff2e6e]/15 px-2.5 py-0.5 text-[10px] font-sans font-bold uppercase tracking-[0.08em] text-[#ff7aa2]">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff2e6e] opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff2e6e]" />
          </span>
          <span>{tr(timeLeft.badge)}</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-300 whitespace-nowrap">
          <Flame size={10} className="shrink-0" />
          -R$ {formatBrl(savings)}
        </span>
      </div>

      {/* 2. Ancoragem imediata de preço (De R$ 97,00 -> R$ 29,90 vitalício) */}
      <div className="flex items-baseline justify-between gap-2 mb-2 px-0.5">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[11px] font-semibold text-white/45 line-through decoration-[#ff4d79]/80 decoration-2">
            R$ {PRICE_ORIGINAL.display}
          </span>
          <span
            className="font-black text-white leading-none tracking-tight"
            style={{ fontFamily: "'Montserrat', sans-serif", fontSize: compact ? '1.5rem' : '1.85rem' }}
          >
            <span className="text-xs font-black text-byte-cyan mr-0.5">R$</span>
            {Math.floor(PRICE_PROMO)}
            <span className="text-xs font-black text-byte-cyan">
              ,{formatBrl(PRICE_PROMO).split(',')[1]}
            </span>
          </span>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-white/65 whitespace-nowrap">
          Vitalício · 1x
        </span>
      </div>

      {/* 3. Cronômetro com aversão à perda explícita */}
      <div className={`rounded-xl border border-white/10 bg-[#0B1222]/90 ${compact ? 'p-2' : 'p-3'}`}>
        <div className="mb-1.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-white/80">
          <Clock3 size={11} className="shrink-0 text-[#ff5c8a]" />
          <span>{tr(timeLeft.label)}</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {countdownItems.map((item) => (
            <div
              key={item.label}
              className={`rounded-lg border text-center ${compact ? 'px-1 py-1.5' : 'px-2 py-2.5'} ${
                item.highlight
                  ? 'border-[#ff2e6e]/40 bg-[#ff2e6e]/12'
                  : 'border-white/[0.08] bg-[#101829]'
              }`}
            >
              <div
                className={`font-tech font-bold leading-none tabular-nums ${
                  compact ? 'text-[15px]' : 'text-xl'
                } ${item.highlight ? 'text-[#ff7aa2]' : 'text-white'}`}
              >
                {item.value}
              </div>
              <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-white/50">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. CTA explícito WCAG AA para clique imediato */}
      <div className="mt-2.5 w-full h-[38px] rounded-[10px] bg-[#c40858] group-hover:bg-[#db0b63] transition-colors duration-200 px-3 flex items-center justify-center gap-1.5 text-[12.5px] font-sans font-bold text-white shadow-[0_6px_18px_rgba(196,8,88,0.35)]">
        <span>Garantir por R$ {formatBrl(PRICE_PROMO)}</span>
        <ArrowRight size={14} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
      </div>
    </div>
  );
};
