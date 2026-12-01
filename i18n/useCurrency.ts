import { useEffect, useState } from 'react';
import { useLanguage } from './LanguageContext';
import { PRICE_ORIGINAL, PRICE_PROMO, isPromotionActive } from '../constants';

export interface ConvertedPrice {
  currency: 'BRL' | 'USD' | 'EUR';
  symbol: string;
  promoInt: string;
  promoDec: string;
  promoFormatted: string;
  original: string;
  competitor: string;
  saveText: string;
  isConverted: boolean;
  conversionNotice: string;
  hasDiscount: boolean;
}

type RateSnapshot = {
  USD: number;
  EUR: number;
  fetchedAt: number;
  publishedAt: number | null;
};

const FALLBACK_RATES = { USD: 0.1965, EUR: 0.1748 };
const REFRESH_MS = 60_000;
let cachedRates: RateSnapshot | null = null;
let fetchPromise: Promise<RateSnapshot> | null = null;

async function fetchLatestRates(): Promise<RateSnapshot> {
  if (cachedRates && Date.now() - cachedRates.fetchedAt < REFRESH_MS) return cachedRates;
  if (fetchPromise) return fetchPromise;
  fetchPromise = (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/BRL', {
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!response.ok) throw new Error('Exchange rate service unavailable');
      const data = await response.json();
      const USD = Number(data?.rates?.USD);
      const EUR = Number(data?.rates?.EUR);
      if (data?.result !== 'success' || data?.base_code !== 'BRL' ||
          !Number.isFinite(USD) || USD <= 0 || !Number.isFinite(EUR) || EUR <= 0) {
        throw new Error('Invalid exchange rates');
      }
      const published = Number(data.time_last_update_unix);
      cachedRates = {
        USD, EUR, fetchedAt: Date.now(),
        publishedAt: Number.isFinite(published) && published > 0 ? published * 1000 : null,
      };
      return cachedRates;
    } finally {
      window.clearTimeout(timeout);
    }
  })();
  try {
    return await fetchPromise;
  } finally {
    fetchPromise = null;
  }
}

export const useCurrency = (): ConvertedPrice => {
  const { lang, tr } = useLanguage();
  const [, setTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const currency = lang === 'pt-BR' ? 'BRL' : lang === 'en' ? 'USD' : 'EUR';
  const locale = lang === 'en' ? 'en-US' : lang === 'es' ? 'es-ES' : lang;
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2,
  });

  // Preços fixos por oferta na Hotmart:
  // - Brasil (pt-BR): R$ 97,00 (ou R$ 16,00 durante promoção ativa)
  // - EUA / Global (en): US$ 44,00 (?off=s34fiz1b)
  // - Espanha / Europa (es, pt-PT): € 49,90 (?off=hka7j0bt)
  const promoActive = isPromotionActive();
  const basePrice = lang === 'pt-BR' ? PRICE_ORIGINAL.value : lang === 'en' ? 44.00 : 49.90;
  const promo = lang === 'pt-BR'
    ? (promoActive ? 16.00 : PRICE_ORIGINAL.value)
    : lang === 'en'
      ? 44.00
      : 49.90;
  const original = basePrice;
  const hasDiscount = promo < original;
  const parts = formatter.formatToParts(promo);
  const number = (type: Intl.NumberFormatPartTypes) => parts.filter(p => p.type === type).map(p => p.value).join('');
  const isConverted = currency !== 'BRL';
  const discount = hasDiscount
    ? new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format((1 - promo / original) * 100)
    : '0';
  const conversionNotice = isConverted
    ? tr('Impostos locais podem ser aplicados no checkout conforme o seu país.')
    : '';
  const competitorMoVal = currency === 'BRL' ? 731.50 : currency === 'USD' ? 131.56 : 120.75;
  const competitorYearVal = currency === 'BRL' ? 8777.96 : currency === 'USD' ? 1578.77 : 1449.01;
  const saveText = hasDiscount
    ? tr('{discount}% OFF (ECONOMIZE {amount})', { discount, amount: formatter.format(original - promo) })
    : tr('LICENÇA VITALÍCIA');
  return {
    currency,
    symbol: number('currency'),
    promoInt: number('integer'),
    promoDec: number('decimal') + number('fraction'),
    promoFormatted: formatter.format(promo),
    original: formatter.format(original),
    competitor: `${formatter.format(competitorMoVal)}${tr('/mês')} (${formatter.format(competitorYearVal)}${tr('/ano')})`,
    saveText,
    isConverted,
    conversionNotice,
    hasDiscount,
  };
};
