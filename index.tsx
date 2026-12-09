import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { LanguageProvider } from './i18n/LanguageContext';
import { isPromotionActive } from './constants';

const PROMO_HOTMART_LINK = 'https://pay.hotmart.com/S104243634I?offDiscount=BYTE83,51';
const REGULAR_HOTMART_LINK = 'https://pay.hotmart.com/S104243634I';
const getTargetHotmartLink = () => (isPromotionActive() ? PROMO_HOTMART_LINK : REGULAR_HOTMART_LINK);
const hasExplicitHotmartDiscount = (link: HTMLAnchorElement) => {
  const params = new URL(link.href).searchParams;
  return params.has('off') || params.has('offDiscount');
};

// Preserve localized and explicit coupon links; only supply the scheduled fallback to bare Hotmart links.
if (typeof document !== 'undefined') {
  const updateHotmartLinks = (node: ParentNode) => {
    node.querySelectorAll<HTMLAnchorElement>('a[href*="pay.hotmart.com/S104243634I"]').forEach((link) => {
      if (hasExplicitHotmartDiscount(link)) return;
      const targetUrl = getTargetHotmartLink();
      if (link.href !== targetUrl) link.href = targetUrl;
    });
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>('a[href*="pay.hotmart.com/S104243634I"]');
    if (link && !hasExplicitHotmartDiscount(link)) link.href = getTargetHotmartLink();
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
