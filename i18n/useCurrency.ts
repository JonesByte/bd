import { useEffect, useState } from 'react';
import { useLanguage } from './LanguageContext';
import {
  PRICE_ORIGINAL,
  PRICE_PROMO,
  PRICE_INTL_ORIGINAL,
  PRICE_INTL_PROMO,
  SCHEDULED_PROMO_DISCOUNT_LABEL,
  INTL_DISCOUNT_LABEL,
  isPromotionActive,
} from '../constants';

export interface ConvertedPrice {
  currency: 'BRL' | 'USD' | 'EUR';
  symbol: string;
  promoInt: string;
  promoDec: string;
  promoFormatted: string;
  original: string;
  forOnlyLabel: string;
  installmentSuffix: string;
  installmentSymbol: string;
  installmentPrefixTight: boolean;
  installmentInt: string;
  installmentDec: string;
  cashLead: string;
  cashAmount: string;
  cashTail: string;
  competitor: string;
  saveText: string;
  discountLabel: string;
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
  // - Brasil (pt-BR): De R$ 147,00 por 12x de R$ 9,30 ou R$ 89,96 à vista (38,8% OFF, ?off=r4wl4sf9&offDiscount=BYTE38%2C80)
  // - EUA / Global (en): De $74.00 por 5x of $10.04 or $44.40 one-time (40% OFF, ?off=c2xepkb5&offDiscount=BYTE40)
  // - Espanha / Europa (es, pt-PT): De € 74,00 por 5x de € 10,04 o € 44,40 pago único (40% OFF, ?off=ao1lb9ly&offDiscount=BYTE40)
  const promoActive = isPromotionActive();
  const basePrice = lang === 'pt-BR' ? PRICE_ORIGINAL.value : PRICE_INTL_ORIGINAL;
  const promo = lang === 'pt-BR'
    ? (promoActive ? PRICE_PROMO : PRICE_ORIGINAL.value)
    : (promoActive ? PRICE_INTL_PROMO : PRICE_INTL_ORIGINAL);
  const original = basePrice;
  const hasDiscount = promo < original;
  const parts = formatter.formatToParts(promo);
  const number = (type: Intl.NumberFormatPartTypes) => parts.filter(p => p.type === type).map(p => p.value).join('');
  const isConverted = currency !== 'BRL';
  const discountLabel = hasDiscount
    ? (lang === 'pt-BR' ? SCHEDULED_PROMO_DISCOUNT_LABEL : INTL_DISCOUNT_LABEL)
    : '';
  const discount = hasDiscount
    ? (lang === 'pt-BR' ? '38,8' : '40')
    : '0';
  const conversionNotice = isConverted
    ? tr('Impostos locais podem ser aplicados no checkout conforme o seu país.')
    : '';
  const competitorMoVal = currency === 'BRL' ? 731.50 : currency === 'USD' ? 131.56 : 120.75;
  const competitorYearVal = currency === 'BRL' ? 8777.96 : currency === 'USD' ? 1578.77 : 1449.01;
  const saveText = hasDiscount
    ? tr('{discount}% OFF (ECONOMIZE {amount})', { discount, amount: formatter.format(original - promo) })
    : tr('LICENÇA VITALÍCIA');

  const installmentSuffix =
    currency === 'BRL'
      ? 'em 12x'
      : lang === 'en'
      ? 'in 5x'
      : lang === 'es'
      ? 'en 5x'
      : 'em 5x';
  const installmentSymbol =
    currency === 'BRL' ? 'R$' : currency === 'USD' ? '$' : '€';
  const installmentPrefixTight = currency === 'USD';
  const installmentInt = currency === 'BRL' ? '9' : '10';
  const installmentDec = currency === 'BRL' ? ',30' : currency === 'USD' ? '.04' : ',04';
  const cashLead = lang === 'es' ? 'o' : lang === 'en' ? 'or' : 'ou';
  const cashAmount =
    currency === 'BRL' ? 'R$ 89,96' : currency === 'USD' ? '$44.40' : '€ 44,40';
  const cashTail =
    lang === 'pt-BR'
      ? 'à vista'
      : lang === 'es'
      ? 'pago único'
      : lang === 'en'
      ? 'one-time'
      : 'pagamento único';
  const forOnlyLabel =
    lang === 'en' ? 'For only:' : lang === 'es' ? 'Por solo:' : 'Por apenas:';
  const originalFormatted =
    currency === 'EUR' ? '€ 74,00' : formatter.format(original);

  return {
    currency,
    symbol: number('currency'),
    promoInt: number('integer'),
    promoDec: number('decimal') + number('fraction'),
    promoFormatted: currency === 'EUR' ? '€ 44,40' : formatter.format(promo),
    original: originalFormatted,
    forOnlyLabel,
    installmentSuffix,
    installmentSymbol,
    installmentPrefixTight,
    installmentInt,
    installmentDec,
    cashLead,
    cashAmount,
    cashTail,
    competitor: `${formatter.format(competitorMoVal)}${tr('/mês')} (${formatter.format(competitorYearVal)}${tr('/ano')})`,
    saveText,
    discountLabel,
    isConverted,
    conversionNotice,
    hasDiscount,
  };
};
