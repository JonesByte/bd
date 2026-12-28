import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { LanguageProvider } from './i18n/LanguageContext';
import { DISCOUNT_CODE, DISCOUNT_CODE_INTL, isPromotionActive, withHotmartDiscount } from './constants';

const applyHotmartCouponIfNeeded = (href: string): string => {
  try {
    const url = new URL(href);
    if (!isPromotionActive()) return href;
    if (url.searchParams.has('offDiscount')) return href;
    const off = url.searchParams.get('off');
    const isIntlOff = off === 'c2xepkb5' || off === 'ao1lb9ly';
    const code = isIntlOff ? DISCOUNT_CODE_INTL : DISCOUNT_CODE;
    return withHotmartDiscount(href, code);
  } catch {
    return href;
  }
};

// Preserve localized offer codes (?off=...) and explicit coupons; apply region coupon cleanly without duplicating offDiscount.
if (typeof document !== 'undefined') {
  const updateHotmartLinks = (node: ParentNode) => {
    node.querySelectorAll<HTMLAnchorElement>('a[href*="pay.hotmart.com/S104243634I"]').forEach((link) => {
      const targetUrl = applyHotmartCouponIfNeeded(link.href);
      if (link.href !== targetUrl) link.href = targetUrl;
    });
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>('a[href*="pay.hotmart.com/S104243634I"]');
    if (link) {
      const targetUrl = applyHotmartCouponIfNeeded(link.href);
      if (link.href !== targetUrl) link.href = targetUrl;
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => updateHotmartLinks(document), { once: true });
  } else {
    updateHotmartLinks(document);
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);
