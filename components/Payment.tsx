import React, { useState, useEffect } from 'react';
import { MERCADO_PAGO_PAYMENT_LINK, isMercadoPagoRoute, getPaymentLink } from '../constants';
import { CheckCircle, Lock, Zap, ShieldCheck, ArrowRight, X, AlertCircle, ExternalLink, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { useCurrency } from '../i18n/useCurrency';

interface PaymentProps {
  isMercadoPago?: boolean;
}

export const Payment: React.FC<PaymentProps> = ({ isMercadoPago }) => {
  const { lang, tr, t } = useLanguage();
  const pricing = useCurrency();
  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const activeIsMercadoPago = isMercadoPago ?? isMercadoPagoRoute();
  const paymentLink = activeIsMercadoPago
    ? MERCADO_PAGO_PAYMENT_LINK
    : getPaymentLink(undefined, lang);

  const handlePurchaseClick = (e: React.MouseEvent) => {
    if (activeIsMercadoPago) {
      e.preventDefault();
      setShowModal(true);
      setCountdown(3);
    }
  };

  useEffect(() => {
    if (!showModal) return;
    if (countdown <= 0) return;

    const timer = window.setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [showModal, countdown]);

  useEffect(() => {
    if (showModal) {
      document.body.dataset.modalActive = 'true';
      document.body.classList.add('overflow-hidden');
      return () => {
        delete document.body.dataset.modalActive;
        document.body.classList.remove('overflow-hidden');
      };
    }
  }, [showModal]);

  return (
    <section id="pricing" className="snap-section py-10 md:py-14 flex flex-col justify-center bg-[#060b18] relative overflow-hidden">
      {/* Imagem de fundo sutil com fade orgânico nas bordas */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-12"
        style={{
          backgroundImage: "url('/bd/pricing-bg.webp')",
          maskImage: 'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* 1. Headline anti-procrastinação + subheadline de alto contraste */}
          <h2
            className="font-tech font-black text-white uppercase tracking-tight leading-[1.06] max-w-4xl mb-3"
            style={{
              fontSize: 'clamp(1.65rem, min(3.8vw, 4.6svh), 2.95rem)',
            }}
          >
            <span className="block">{tr("PARE DE PERDER TEMPO.")}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-byte-cyan to-[#8b5cf6]">
              {tr("EDITE EM OUTRO NÍVEL.")}
            </span>
          </h2>
          <p
            style={{
              textWrap: 'balance',
              marginBottom: 'clamp(1.5rem, 3.5svh, 2.4rem)',
            }}
            className="text-xs sm:text-sm md:text-[15.5px] text-white/80 max-w-2xl leading-relaxed"
          >
            {tr("Enquanto você perde horas vibecodando, baixando, cortando e pagando assinaturas...")}
            <br />
            {tr("352+ editores já entregam mais rápido.")}
          </p>

          {/* 2. Bloco único unificado: 1 coluna no celular (< 768px) e 2 colunas adaptáveis a partir de md: (768px+) */}
          <div className="relative w-full max-w-[540px] md:max-w-none mx-auto rounded-2xl sm:rounded-3xl border border-white/15 bg-[#050a16]/95 backdrop-blur-md perf-no-mobile-blur overflow-hidden">
            <div aria-hidden="true" className="h-[2px] w-full bg-gradient-to-r from-transparent via-byte-cyan/60 to-transparent" />
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              {/* Coluna Esquerda (1ª no mobile e no desktop): O que está incluso com escaneabilidade em negrito */}
              <div className="md:col-span-6 order-1 p-6 md:p-7 lg:p-10 pb-7 md:pb-7 lg:pb-10 text-left flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-tech font-semibold uppercase tracking-[0.22em] text-byte-cyan mb-4 block">
                    {tr("O que está incluso")}
                  </span>
                  <ul className="space-y-3.5">
                    {[
                      {
                        lead: tr("App Windows e macOS + Plugin Premiere Pro e After Effects"),
                        rest: tr(" (downloads compatíveis com CapCut, DaVinci e Vegas)"),
                      },
                      {
                        lead: tr("Plugin Plus: Byte 3D Studio"),
                        rest: tr(", Downloads dentro do Editor, Motion Tracker e Navegador no Plugin"),
                      },
                      {
                        lead: tr("Downloads em até 8K"),
                        rest: tr(", cortes de live e fila em lote"),
                      },
                      {
                        lead: tr("AutoCut, 101+ transições de texto"),
                        rest: tr(", legendas com IA e separação de voz/música"),
                      },
                      {
                        lead: tr("Upscale 4K local no seu PC"),
                        rest: tr(", sem limites e sem créditos extras"),
                      },
                      {
                        lead: tr("Automação com IA via MCP"),
                        rest: tr(" (Antigravity, Claude Code e outras IAs)"),
                      },
                      {
                        lead: tr("Licença vitalícia"),
                        rest: tr(" com todas as melhorias, correções e updates futuros grátis"),
                      },
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-[13.5px] sm:text-sm leading-relaxed">
                        <CheckCircle size={15} className="text-byte-cyan shrink-0 mt-1" />
                        <span className="text-white/75">
                          <strong className="font-semibold text-white">{item.lead}</strong>
                          {item.rest}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href="#features"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-byte-cyan hover:text-white transition-colors"
                  >
                    <span>{tr("+ Ver lista completa de todas as ferramentas")}</span>
                  </a>
                </div>
              </div>

              {/* Coluna Direita (2ª no mobile, centralizada verticalmente a partir de md:): Oferta, Preço e CTA WCAG AA */}
              <div className="md:col-span-6 order-2 p-6 md:px-5 lg:px-6 md:py-7 lg:py-10 pb-8 md:pb-7 lg:pb-10 border-t md:border-t-0 md:border-l border-white/10 bg-white/[0.015] flex flex-col items-center justify-center text-center">
                {/* Prova social verificável */}
                <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-3 text-xs font-medium text-white/85">
                  <span className="text-[#FFD700] tracking-[0.08em]" aria-hidden="true">★★★★★</span>
                  <span>{tr("5,0 na Hotmart · 352+ editores ativos")}</span>
                </div>

                <span className="text-xs font-tech font-semibold uppercase tracking-[0.24em] text-byte-cyan mb-2.5">
                  {activeIsMercadoPago
                    ? `Mercado Pago · ${pricing.discountLabel || tr('LICENÇA VITALÍCIA')}`
                    : tr('LICENÇA VITALÍCIA')}
                </span>

                {!activeIsMercadoPago && pricing.hasDiscount && pricing.discountLabel && (
                  <div className="mb-2.5 flex flex-col items-center gap-1.5">
                    <div className="max-w-full rounded-full border border-byte-cyan/35 bg-byte-cyan/[0.08] px-3 py-1 text-[10px] sm:text-xs font-sans font-semibold tracking-[0.06em] text-byte-cyan leading-tight">
                      {pricing.discountLabel}
                    </div>
                  </div>
                )}

                {pricing.hasDiscount && (
                  <div
                    className={`text-white/50 text-sm sm:text-[15px] font-semibold tracking-tight mb-2.5 ${lang === 'en' ? 'line-through decoration-white/40 decoration-2' : ''}`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {lang === 'en' ? (
                      pricing.original
                    ) : (
                      <>
                        De <span className="line-through decoration-white/40 decoration-2">{pricing.original}</span> por
                      </>
                    )}
                  </div>
                )}

                {/* Destaque principal: R$ no topo esquerdo + dígito grande branco + centavos no topo direito e "em 12x" / "en 5x" / "in 5x" alinhado na base direita */}
                {!activeIsMercadoPago ? (
                  <>
                    <div
                      className="inline-flex items-stretch justify-center whitespace-nowrap max-w-full mb-3 select-none"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span
                        className={`self-start text-[22px] sm:text-[26px] lg:text-[28px] font-black text-byte-cyan leading-none pt-0.5 sm:pt-1 ${
                          pricing.installmentPrefixTight ? 'mr-0.5 sm:mr-1' : 'mr-1 sm:mr-1.5'
                        }`}
                      >
                        {pricing.installmentSymbol}
                      </span>
                      <span
                        className="font-black text-white leading-[0.82] tracking-[-0.04em]"
                        style={{
                          fontWeight: 900,
                          fontSize: 'clamp(4.25rem, min(14vw, 10.5svh), 5.85rem)',
                        }}
                      >
                        {pricing.installmentInt}
                      </span>
                      <div className="flex flex-col items-start justify-between ml-1 sm:ml-1.5 py-[2px] sm:py-[3px] text-left">
                        <span className="text-[24px] sm:text-[28px] lg:text-[32px] font-black text-byte-cyan leading-none tracking-tight">
                          {pricing.installmentDec}
                        </span>
                        <span className="text-[12.5px] sm:text-[14px] lg:text-[15px] font-bold text-white/90 leading-none tracking-normal whitespace-nowrap mt-1.5">
                          {pricing.installmentSuffix}
                        </span>
                      </div>
                    </div>

                    {/* Valor à vista discreto, limpo e legível logo abaixo */}
                    <p className="text-[13px] sm:text-sm text-white/70 font-normal tracking-normal leading-snug mb-3">
                      {pricing.cashLead} {pricing.cashAmount} {pricing.cashTail}
                    </p>
                  </>
                ) : (
                  <div
                    className="font-black text-white tracking-tight leading-none flex items-baseline justify-center mb-2.5"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 900,
                      fontSize: 'clamp(3.35rem, min(11vw, 9.5svh), 5.3rem)',
                    }}
                  >
                    <span className="text-xl sm:text-2xl font-black text-byte-cyan mr-1.5">R$</span>
                    <span>{pricing.promoInt}</span>
                    <span className="-ml-0.5 text-xl sm:text-2xl font-black text-byte-cyan">{pricing.promoDec}</span>
                  </div>
                )}

                {/* Linha de pagamento */}
                <p
                  className={`text-white/80 text-[13px] sm:text-sm font-medium leading-relaxed max-w-md ${
                    pricing.isConverted ? '' : 'mb-5'
                  }`}
                >
                  {t.pricing.oneTimePay}
                </p>
                {pricing.isConverted && (
                  <p className="text-[11px] text-white/55 max-w-xs mt-1 mb-5 leading-snug" aria-live="polite">
                    {pricing.conversionNotice}
                  </p>
                )}

                {/* Botão principal CTA: WCAG AA (>= 4.5:1), sans-serif Sentence case, 12px radius, 54px altura */}
                <a
                  href={paymentLink}
                  target={activeIsMercadoPago ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  onClick={handlePurchaseClick}
                  className="group w-full max-w-md h-[54px] px-5 sm:px-7 rounded-[12px] font-sans font-bold tracking-normal text-[15px] sm:text-base text-white bg-[#c40858] hover:bg-[#db0b63] active:bg-[#a9064b] shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 mb-5 cursor-pointer"
                >
                  <span>
                    {activeIsMercadoPago ? tr("Comprar com Mercado Pago") : tr("Garantir licença vitalícia")}
                  </span>
                  <ArrowRight className="text-white transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" size={18} />
                </a>

                {/* Selos de confiança SaaS (sem separadores "·" soltos) + selo discreto de garantia */}
                <div className="w-full flex flex-col items-center text-center">
                  <div className="flex flex-wrap items-center justify-center gap-x-[14px] gap-y-[6px] text-xs text-white/[0.72] font-medium leading-snug">
                    <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
                      <Lock size={13} className="text-byte-cyan shrink-0" />
                      <span>
                        {activeIsMercadoPago
                          ? tr("Pagamento Mercado Pago")
                          : tr("Compra segura Hotmart")}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
                      <Zap size={13} className="text-byte-cyan shrink-0" />
                      <span>{tr("Acesso imediato")}</span>
                    </span>
                    <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
                      <MessageCircle size={13} className="text-byte-cyan shrink-0" />
                      <span>{tr("Suporte Discord/Email")}</span>
                    </span>
                  </div>

                  <div className="mt-[10px] inline-flex items-center justify-center gap-[6px] px-[12px] py-[6px] rounded-[8px] bg-white/[0.03] border border-white/[0.08] text-xs text-white/80 font-medium leading-snug">
                    <ShieldCheck size={14} className="text-byte-cyan shrink-0" />
                    <span>{tr("7 Dias de Garantia, teste ou reembolso 100%")}</span>
                  </div>
                </div>

                {activeIsMercadoPago && (
                  <p className="text-xs text-white/75 max-w-sm leading-snug mt-3">
                    {tr('*Após o pagamento, envie o comprovante na DM do X "Jones Byte" junto com seu e-mail para ter acesso imediato via Google Drive.')}
                  </p>
                )}
              </div>
            </div>

            {/* 3. Faixa inferior do autor e dados legais (sans-serif, bio objetiva em 2 linhas, bloco jurídico discreto e alinhado ao topo) */}
            <div
              id="creator"
              className="w-full px-6 md:px-7 lg:px-10 py-6 border-t border-white/10 bg-[#040813]/85 text-left"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 max-w-2xl">
                  <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 ring-2 ring-byte-cyan/35 bg-[#040914]">
                    <img
                      src="/bd/creator-avatar.webp"
                      alt="João Vitor (Jones Byte)"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center block"
                    />
                  </div>
                  <div className="min-w-0 text-center sm:text-left">
                    <h3 className="font-sans font-bold text-sm sm:text-[15px] text-white mb-1 leading-snug">
                      {tr("Feito por quem edita todos os dias")}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed">
                      {tr("Sou João Vitor (Jones Byte). 10 anos de YouTube e edição profissional condensados em 2 anos de desenvolvimento para eliminar sites cheios de anúncio e assinaturas caras.")}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end justify-start gap-1 pt-4 md:pt-0 border-t md:border-t-0 border-white/[0.08] text-[11.5px] font-medium text-white/65 leading-snug shrink-0">
                  <span className="text-white/75 font-semibold whitespace-nowrap">Byte Arte Software</span>
                  <a
                    href="https://cnpj.biz/68731745000164"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={tr("Consultar CNPJ oficial")}
                    className="inline-flex items-center gap-1 whitespace-nowrap underline decoration-white/25 underline-offset-2 hover:text-byte-cyan hover:decoration-byte-cyan transition-colors"
                  >
                    <span>CNPJ 68.731.745/0001-64</span>
                    <ExternalLink size={11} className="shrink-0 opacity-75" />
                  </a>
                  <a
                    href="mailto:byteartecomercial@gmail.com"
                    className="whitespace-nowrap hover:text-byte-cyan transition-colors"
                  >
                    byteartecomercial@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal de Instruções Obrigatórias do Mercado Pago com Countdown de 3s */}
      <AnimatePresence>
        {showModal && activeIsMercadoPago && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-[#081326] border-2 border-[#00F0FF]/40 p-6 sm:p-8 text-left flex flex-col"
            >
              {/* Botão de Fechar */}
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={tr("Fechar")}
              >
                <X size={20} />
              </button>

              {/* Badge de Atenção */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/50 text-[#00F0FF] text-xs font-tech font-bold uppercase tracking-wider w-fit mb-3">
                <AlertCircle size={14} className="animate-pulse" />
                {tr("Instrução Obrigatória")}</div>

              <h3 className="text-xl sm:text-2xl font-black font-tech uppercase text-white tracking-wider mb-4 leading-tight">
                {tr("LEIA ANTES DE")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#7B00D4]">{tr("PAGAR")}</span>
              </h3>

              {/* Passos das Instruções */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="w-6 h-6 rounded-full bg-[#00F0FF]/20 border border-[#00F0FF]/50 text-[#00F0FF] flex items-center justify-center font-tech font-black text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {tr("Você será redirecionado para a página oficial do")} <strong className="text-white font-bold">Mercado Pago</strong>  {tr("para pagar os")} <strong className="text-[#00F0FF] font-bold">{pricing.promoFormatted}</strong>.
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#7B00D4]/20 border border-[#7B00D4]/50">
                  <div className="w-6 h-6 rounded-full bg-[#7B00D4] border border-[#a855f7] text-white flex items-center justify-center font-tech font-black text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {tr("Assim que concluir o pagamento,")} <strong className="text-white font-bold uppercase">{tr("é obrigatório")}</strong>  {tr("enviar o comprovante na DM do X junto com o seu e-mail:")}<div className="mt-2">
                      <a 
                        href="https://x.com/JonesByte" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 text-[#00F0FF] hover:text-white font-bold underline underline-offset-4 text-xs sm:text-sm"
                      >
                        <span>{tr("Enviar DM no X (@JonesByte)")}</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 flex items-center justify-center font-tech font-black text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {tr("Após o envio do comprovante, o seu instalador e o acesso vitalício ao Google Drive são")} <strong className="text-emerald-400 font-bold">{tr("liberados na mesma hora!")}</strong>
                  </div>
                </div>
              </div>

              {/* Botão com Countdown de 3 Segundos */}
              <div>
                {countdown > 0 ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-4 px-6 rounded-xl bg-white/10 border border-white/15 text-gray-300 font-tech font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 cursor-not-allowed select-none"
                  >
                    <div className="w-4 h-4 rounded-full border-2 border-[#00F0FF] border-t-transparent animate-spin shrink-0" />
                    <span>{tr("Leia as instruções acima (Liberando em")} {countdown}{tr("s...)")}</span>
                  </button>
                ) : (
                  <a
                    href={MERCADO_PAGO_PAYMENT_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShowModal(false)}
                    className="relative w-full py-4 px-6 rounded-xl overflow-hidden font-extrabold text-sm sm:text-base text-white tracking-wider flex items-center justify-center gap-2.5 transform hover:scale-[1.02] active:scale-95 transition-all duration-200 uppercase cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #5B00A8 0%, #7B00D4 50%, #00F0FF 100%)',
                      fontFamily: "'Montserrat', sans-serif"
                    }}
                  >
                    <Zap size={18} className="fill-current text-[#00F0FF] relative z-10" />
                    <span className="relative z-10">{tr("IR PARA O MERCADO PAGO")}</span>
                    <ArrowRight size={18} className="relative z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-btn-reflex pointer-events-none" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
