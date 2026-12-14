import { useLanguage } from '../i18n/LanguageContext';
import React, { useEffect, useState } from 'react';
import { Clock3, Ticket } from 'lucide-react';
import { PROMOTION_ENABLED, PROMOTION_END_ISO, PROMOTION_START_ISO, SCHEDULED_PROMO_DISCOUNT_LABEL } from '../constants';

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
    seconds: Math.floor((safeDistance / 1000) % 60)
  };
};

export const getCountdown = (): CountdownState => {
  if (!PROMOTION_ENABLED) {
    return {
      ...toParts(0),
      phase: 'ended',
      label: 'Promoção encerrada',
      badge: 'Promoção encerrada',
      expired: true
    };
  }

  const now = Date.now();
  const startTime = new Date(PROMOTION_START_ISO).getTime();
  const endTime = new Date(PROMOTION_END_ISO).getTime();

  if (now < startTime) {
    return {
      ...toParts(startTime - now),
      phase: 'upcoming',
      label: 'Começa em 14/12/2026 · 00:00 (Brasília)',
      badge: `ESPECIAL NATAL · ${SCHEDULED_PROMO_DISCOUNT_LABEL}`,
      expired: false
    };
  }

  if (now < endTime) {
    return {
      ...toParts(endTime - now),
      phase: 'active',
      label: 'Especial Natal · Até 25/12 às 23h',
      badge: `ESPECIAL NATAL · ${SCHEDULED_PROMO_DISCOUNT_LABEL}`,
      expired: false
    };
  }

  return {
    ...toParts(0),
    phase: 'ended',
    label: 'Promoção encerrada',
    badge: 'Promoção encerrada',
    expired: true
  };
};

const pad = (value: number) => value.toString().padStart(2, '0');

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
  const countdownItems = [
    { label: tr("dias"), value: timeLeft.days.toString() },
    { label: tr("horas"), value: pad(timeLeft.hours) },
    { label: tr("min"), value: pad(timeLeft.minutes) },
    { label: tr("seg"), value: pad(timeLeft.seconds) }
  ];

  const scrollToPricing = () => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo('#pricing');
    } else {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      onClick={scrollToPricing}
      className="w-full text-center cursor-pointer transition-transform hover:scale-[1.01]"
      role="button"
      tabIndex={0}
    >
      <div className={`inline-flex items-center gap-1.5 rounded-full border border-byte-cyan/30 bg-byte-cyan/[0.08] text-byte-cyan font-semibold uppercase ${compact ? 'px-2.5 py-1 text-[9px]' : 'px-4 py-2 text-xs'} tracking-[0.12em]`}>
        <Ticket size={compact ? 13 : 15} /> {tr(timeLeft.badge)}
      </div>

      <div className={`mt-2.5 rounded-xl border border-white/10 bg-[#0A1120]/75 ${compact ? 'p-2' : 'p-4'}`}>
        <div className={`mb-2 flex items-center justify-center gap-1.5 font-medium text-[#CBD5E1] ${compact ? 'text-[9px] tracking-[0.04em]' : 'text-xs tracking-wide'}`}>
          <Clock3 size={compact ? 12 : 15} className="shrink-0 text-byte-cyan" /> {tr(timeLeft.label)}
        </div>
        {timeLeft.expired ? (
          <div className="rounded-lg border border-white/10 bg-[#101827] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white/80">
            {tr("Promoção encerrada")}</div>
        ) : (
          <div className="grid grid-cols-4 gap-1.5">
            {countdownItems.map((item) => (
              <div key={tr(item.label)} className={`rounded-lg border border-white/[0.08] bg-[#101827] ${compact ? 'px-1.5 py-1.5' : 'px-2 py-3'}`}>
                <div className={`font-tech font-bold leading-none tabular-nums text-[#F8FAFC] ${compact ? 'text-lg' : 'text-2xl'}`}>{item.value}</div>
                <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-white/45">{tr(item.label)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};