import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { FloatingPromoCountdown } from './components/FloatingPromoCountdown';
import { Preloader } from './components/Preloader';
import { SectionDivider } from './components/SectionDivider';



// --- LAZY LOADING MÁGICO ---
// Só carrega esses componentes pesados quando a tela é montada, poupando a internet do usuário.
const Features = lazy(() => import('./components/Features').then(m => ({ default: m.Features })));
const Showcase = lazy(() => import('./components/Showcase').then(m => ({ default: m.Showcase })));
const Feedbacks = lazy(() => import('./components/Feedbacks').then(m => ({ default: m.Feedbacks })));
const FAQ = lazy(() => import('./components/FAQ').then(m => ({ default: m.FAQ })));
const Payment = lazy(() => import('./components/Payment').then(m => ({ default: m.Payment })));

import { isMercadoPagoRoute } from './constants';

const App: React.FC = () => {
  const [currentThemeIndex, setCurrentThemeIndex] = useState(0);
  const [isMercadoPago, setIsMercadoPago] = useState(() => isMercadoPagoRoute());
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Evita conflito entre restauração nativa do navegador e Lenis no carregamento inicial
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // No celular/touch (ex: Moto E13), usa scroll nativo 100% na thread do compositor (zero loop RAF JS).
    // No desktop com mouse, aplica suavização ágil de 200ms via Lenis pausando em abas ocultas.
    const useLenis = window.matchMedia('(pointer: fine)').matches;

    let lenis: any = null;
    let lenisRafId = 0;
    let disposed = false;

    if (useLenis) {
      void import('lenis').then(({ default: Lenis }) => {
        if (disposed) return;
        lenis = new Lenis({
          duration: 0.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.25,
          touchMultiplier: 2,
          infinite: false,
        });
        (window as any).lenis = lenis;

        const raf = (time: number) => {
          if (!document.hidden && lenis && !disposed) {
            lenis.raf(time);
            lenisRafId = requestAnimationFrame(raf);
          } else {
            lenisRafId = 0;
          }
        };

        const startRaf = () => {
          if (!lenisRafId && lenis && !document.hidden && !disposed) {
            lenisRafId = requestAnimationFrame(raf);
          }
        };

        startRaf();

        const onVisibilityChange = () => {
          if (document.hidden) {
            if (lenisRafId) {
              cancelAnimationFrame(lenisRafId);
              lenisRafId = 0;
            }
          } else {
            startRaf();
          }
        };

        document.addEventListener('visibilitychange', onVisibilityChange);
        lenis._cleanupVis = () => document.removeEventListener('visibilitychange', onVisibilityChange);
      });
    } else {
      delete (window as any).lenis;
    }

    const scrollToSection = (rawSelector: string) => {
      const selector = rawSelector === '#calculo-comparacao' ? '#faq' : rawSelector;
      const el = document.querySelector(selector) as HTMLElement | null;
      if (!el) return;

      const nav = document.querySelector('nav');
      const navH = nav ? Math.ceil(nav.getBoundingClientRect().height) : 76;
      const availableH = window.innerHeight - navH;
      const elH = el.getBoundingClientRect().height;

      let offset = -(navH + 8);
      if (selector === '#hero') {
        offset = 0;
      } else if (selector === '#pricing' && elH < availableH) {
        offset = -(navH + Math.floor((availableH - elH) / 2));
      }

      if (lenis) {
        lenis.scrollTo(el, {
          offset,
          duration: 0.75,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        const targetTop = selector === '#hero' ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    };

    (window as any).scrollToSection = scrollToSection;

    // Intercept anchor links for smooth scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const rawHref = anchor.getAttribute('href');
        if (rawHref && rawHref !== '#') {
          e.preventDefault();
          scrollToSection(rawHref);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    const handleRouteChange = () => {
      setIsMercadoPago(isMercadoPagoRoute());
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);

    return () => {
      disposed = true;
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
      if (lenisRafId) cancelAnimationFrame(lenisRafId);
      if (lenis) {
        lenis._cleanupVis?.();
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-byte-navy text-white selection:bg-byte-purple selection:text-white font-sans overflow-x-clip w-full max-w-[100vw]">
      <Preloader />
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-byte-cyan to-byte-purple z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <Navbar />

      <main>
        <Hero currentThemeIndex={currentThemeIndex} />
        
        {/* Suspense envolve os componentes Lazy. Ele mostra o spinner se a net do cara for lenta. */}
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-byte-navy"><div className="w-8 h-8 border-2 border-byte-cyan border-t-transparent rounded-full animate-spin"></div></div>}>
          <Features />
          <SectionDivider from="#050C16" to="#050C16" />
          <Showcase currentThemeIndex={currentThemeIndex} setCurrentThemeIndex={setCurrentThemeIndex} />
          <SectionDivider from="#050C16" to="#040914" />
          <Feedbacks />
          <SectionDivider from="#040914" to="#060b18" />
          <Payment isMercadoPago={isMercadoPago} />
          <SectionDivider from="#060b18" to="#050C16" />
          <FAQ isMercadoPago={isMercadoPago} />
          {!isMercadoPago && <FloatingPromoCountdown />}
        </Suspense>
        
      </main>
      <Footer />
    </div>
  );
};

export default App;
