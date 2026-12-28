import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeScreenshotUrl } from '../constants';

const BENTO_V = '20261228-bytereal-pro-v2';
const PLUS_V = '20261228-plus-3d-v2';

interface PreviewTab {
  id: string;
  accent: string;
  label: string;
  desc: string;
  img: string;
}

type LightboxState =
  | { type: 'image'; title: string; desc: string; img: string; badge: string }
  | { type: 'tabs'; group: 'plugin' | 'plus' | 'studio'; badge: string; index: number }
  | { type: 'upscale'; badge: string; title: string; desc: string }
  | null;

const PLUGIN_MODES: PreviewTab[] = [
  {
    id: 'autocut',
    accent: '#00F0FF',
    label: 'Corte Automático',
    desc: 'Remove silêncios em segundos direto na timeline, com modos Seco, J-Cut, L-Cut e Punch-In.',
    img: `/bd/screenshots/v508/plugin/byte/01_autocut.webp?v=${BENTO_V}`,
  },
  {
    id: 'transicoes',
    accent: '#BD93F9',
    label: '101+ Transições',
    desc: 'Animações e transições de texto prontas em 1 clique, já alinhadas no seu vídeo.',
    img: `/bd/screenshots/v508/plugin/dracula/04_transicoes.webp?v=${BENTO_V}`,
  },
  {
    id: 'legendas',
    accent: '#00FF66',
    label: 'Legendas com IA',
    desc: 'Cria legendas automáticas precisas e traduz qualquer idioma direto na timeline.',
    img: `/bd/screenshots/v508/plugin/hacker/06_transcricao.webp?v=${BENTO_V}`,
  },
  {
    id: 'sueive',
    accent: '#FF5CA8',
    label: 'Curvas & Busca Rápida',
    desc: 'Curvas suaves, busca rápida de efeitos no teclado, macros, proxy e pré-render em 1 clique.',
    img: `/bd/screenshots/v508/plugin/vice-week/03_sueive.webp?v=${BENTO_V}`,
  },
  {
    id: 'mixer',
    accent: '#FF2E4C',
    label: 'Áudio & Importação',
    desc: 'Baixe para a timeline, marque batidas, detecte momentos virais e mixe em LUFS no editor.',
    img: `/bd/screenshots/v508/plugin/red-laki/08_mixer.webp?v=${BENTO_V}`,
  },
];

const PLUS_MODES: PreviewTab[] = [
  {
    id: 'builder3d',
    accent: '#FF5CA8',
    label: 'Byte 3D Studio',
    desc: 'Editor 3D completo integrado ao seu editor: monte cenas, ilumine em PBR, anime na timeline de keyframes e renderize com fundo transparente direto pro Premiere e After.',
    img: `/bd/screenshots/v508/plugin/vice-week/15_builder3d_studio.webp?v=${PLUS_V}`,
  },
  {
    id: 'tracker',
    accent: '#00F0FF',
    label: 'Motion Tracker 60fps',
    desc: 'Rastreie pessoas e objetos em 60fps com 1 clique: Seguir Câmera, Cinema Suave, Lock-On, Fixar Texto/Logo, Estabilizar e Censura automática.',
    img: `/bd/screenshots/v508/plugin/byte/13_plus_tracker.webp?v=${PLUS_V}`,
  },
  {
    id: 'navegar',
    accent: '#BD93F9',
    label: 'Navegador no Editor',
    desc: 'Navegador completo com abas dentro do Premiere: detecta vídeos HLS em 4K, fotos e modelos 3D e baixa direto para sua timeline.',
    img: `/bd/screenshots/v508/plugin/dracula/12_plus_navegar.webp?v=${PLUS_V}`,
  },
  {
    id: 'byte3d-live',
    accent: '#FF2E4C',
    label: 'Prévia 3D ao Vivo',
    desc: 'Acompanhe a câmera do Byte 3D Studio em tempo real dentro do Premiere, organize modelos 3D e texturas no Projeto e envie renders Alpha em 1 clique.',
    img: `/bd/screenshots/v508/plugin/red-laki/14_plus_byte3d.webp?v=${PLUS_V}`,
  },
];

const MEDIA_MODES: PreviewTab[] = [
  {
    id: 'upscale',
    accent: '#FF5CA8',
    label: 'Upscaling 4K por IA',
    desc: 'Transforme fotos e vídeos borrados em 4K com Nitidez Pro e HDR direto no seu PC, sem limites e sem pagar créditos extras.',
    img: `/bd/screenshots/v508/bento/upscale_after_1200.webp?v=${BENTO_V}`,
  },
  {
    id: 'downloads',
    accent: '#00F0FF',
    label: 'Downloads até 8K',
    desc: 'Vários links em fila, playlists, recorte de lives, navegador integrado e extensão no Chrome/Edge.',
    img: `/bd/screenshots/v508/programa/byte/01_videos.webp?v=${BENTO_V}`,
  },
  {
    id: 'fotos',
    accent: '#BD93F9',
    label: 'Fotos em Lote',
    desc: 'Baixe galerias inteiras, perfis e imagens em resolução original de uma vez só, sem marca d\'água.',
    img: `/bd/screenshots/v508/programa/byte/02_fotos.webp?v=${BENTO_V}`,
  },
  {
    id: 'thumbnails',
    accent: '#00FF66',
    label: 'Thumbnails & Capas',
    desc: 'Salve capas de vídeos e playlists em qualidade máxima (4K/HD) em 1 clique para suas referências.',
    img: `/bd/screenshots/v508/programa/byte/03_thumbnails.webp?v=${BENTO_V}`,
  },
];

const STUDIO_MODES: PreviewTab[] = [
  {
    id: 'chat',
    accent: '#BD93F9',
    label: 'Assistente de IA',
    desc: 'Programa e plugin conectados em tempo real via MCP: você pede em linguagem natural e a IA corta, aplica efeitos, ajusta áudio e executa comandos direto na timeline do Premiere e After Effects.',
    img: `/bd/screenshots/v508/programa/dracula/04_chat.webp?v=${BENTO_V}`,
  },
  {
    id: 'texto',
    accent: '#E2E8F0',
    label: 'Roteiros e Notas',
    desc: 'Organize roteiros em Markdown, ideias, links, vídeos e transcrições sem abrir outro app.',
    img: `/bd/screenshots/v508/programa/black/08_texto.webp?v=${BENTO_V}`,
  },
  {
    id: 'stems',
    accent: '#00FF66',
    label: 'Separar Voz e Música',
    desc: 'Isole voz, trilha e efeitos de qualquer vídeo ou áudio em alta qualidade.',
    img: `/bd/screenshots/v508/programa/hacker/07_separar_audio.webp?v=${BENTO_V}`,
  },
  {
    id: 'mixer',
    accent: '#FF2E4C',
    label: 'Mixer de Áudio',
    desc: 'Equalizador, compressor e volume equilibrado prontos para publicar.',
    img: `/bd/screenshots/v508/programa/red-laki/13_mixer.webp?v=${BENTO_V}`,
  },
];

interface UpscaleCompareSliderProps {
  variant?: 'portrait' | 'fullscreen';
  onOpenFullscreen?: () => void;
}

const UpscaleCompareSlider: React.FC<UpscaleCompareSliderProps> = ({
  variant = 'portrait',
  onOpenFullscreen,
}) => {
  const { tr } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const touchGestureRef = useRef<{ x: number; y: number; mode: 'pending' | 'horizontal' | 'vertical' } | null>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(92, Math.max(8, next)));
  };

  const isPortrait = variant === 'portrait';
  const imgFocusClass = 'object-cover object-center';
  const zoomStyle: React.CSSProperties = isPortrait
    ? { transform: 'scale(1.7)', transformOrigin: '38.5% 12%' }
    : { transform: 'scale(1.45)', transformOrigin: '39% 14%' };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={tr('Comparar antes e depois da melhoria de qualidade para 4K com IA')}
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={Math.round(percent)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPercent((p) => Math.max(8, p - 4));
        if (e.key === 'ArrowRight') setPercent((p) => Math.min(92, p + 4));
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        const isHandle = Boolean((e.target as HTMLElement).closest('[data-compare-handle]'));
        // No celular (modo página), apenas a bolinha central move a barra; tocar no resto da imagem rola a página livremente
        if (e.pointerType === 'touch' && !isHandle && isPortrait) {
          return;
        }
        touchGestureRef.current = { x: e.clientX, y: e.clientY, mode: 'horizontal' };
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        touchGestureRef.current = null;
        if (dragging) {
          setDragging(false);
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }
      }}
      onPointerCancel={() => {
        touchGestureRef.current = null;
        setDragging(false);
      }}
      className={`relative w-full ${
        isPortrait
          ? 'aspect-video rounded-lg touch-pan-y'
          : 'max-w-[min(100%,calc((100dvh-175px)*16/9))] aspect-video mx-auto rounded-lg touch-none'
      } overflow-hidden ring-1 ring-white/10 bg-[#040914] select-none cursor-ew-resize group`}
    >
      {/* Depois — 4K IA + HDR + Nitidez Pro 3x */}
      <img
        src={`/bd/screenshots/v508/bento/upscale_after.webp?v=${BENTO_V}`}
        alt={tr('Depois da melhoria de qualidade 4K com IA')}
        draggable={false}
        loading="lazy"
        decoding="async"
        style={zoomStyle}
        className={`absolute inset-0 w-full h-full ${imgFocusClass}`}
      />

      {/* Antes — 400p Original */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img
          src={`/bd/screenshots/v508/bento/upscale_before.webp?v=${BENTO_V}`}
          alt={tr('Imagem original em 400p antes da melhoria com IA')}
          draggable={false}
          loading="lazy"
          decoding="async"
          style={zoomStyle}
          className={`absolute inset-0 w-full h-full ${imgFocusClass}`}
        />
      </div>

      {/* Labels minimalistas */}
      <span className="pointer-events-none absolute top-4 left-4 px-2.5 py-1 rounded-sm bg-[#050C16]/85 md:bg-[#050C16]/75 backdrop-blur-md perf-no-mobile-blur text-[10px] font-tech font-bold uppercase tracking-[0.2em] text-gray-200">
        {tr('Original')}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 px-2.5 py-1 rounded-sm bg-[#050C16]/85 md:bg-[#050C16]/75 backdrop-blur-md perf-no-mobile-blur text-[10px] font-tech font-bold uppercase tracking-[0.2em] text-byte-cyan">
        {tr('Upscaling')}
      </span>

      {/* Divisória central */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 w-px bg-byte-cyan/90"
        style={{ left: `${percent}%` }}
      >
        <div
          data-compare-handle="true"
          className="pointer-events-auto touch-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 sm:w-10 sm:h-10 rounded-full bg-[#050C16]/90 border border-byte-cyan text-byte-cyan flex items-center justify-center transition-transform duration-150 group-hover:scale-110"
        >
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>

      {/* Botão discreto de Tela Cheia */}
      {isPortrait && onOpenFullscreen && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenFullscreen();
          }}
          className="absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-[#050C16]/75 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 hover:border-byte-cyan text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 cursor-pointer"
          aria-label={tr('Ver comparação 4K em tela cheia')}
          title={tr('Tela cheia')}
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

const SectionAccent: React.FC<{ accent: string; minimal?: boolean }> = ({ accent, minimal }) => (
  <motion.div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 top-0 h-[200px]"
    animate={{ backgroundColor: accent }}
    transition={{ duration: 0.6 }}
    style={{
      opacity: minimal ? 0.045 : 0.08,
      maskImage: 'linear-gradient(to bottom, #000, transparent)',
      WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent)',
    }}
  />
);

export const Features: React.FC = () => {
  const { lang, tr } = useLanguage();
  const [activePluginIdx, setActivePluginIdx] = useState(0);
  const [activePlusIdx, setActivePlusIdx] = useState(0);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [activeStudioIdx, setActiveStudioIdx] = useState(0);
  const [downloadSlide, setDownloadSlide] = useState<0 | 1>(0);
  const downloadSwipeRef = useRef<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  const pluginModes = useMemo(
    () => PLUGIN_MODES.map((m) => ({ ...m, img: localizeScreenshotUrl(m.img, lang) })),
    [lang]
  );
  const plusModes = useMemo(
    () => PLUS_MODES.map((m) => ({ ...m, img: localizeScreenshotUrl(m.img, lang) })),
    [lang]
  );
  const mediaModes = useMemo(
    () => MEDIA_MODES.map((m) => ({ ...m, img: m.id === 'upscale' ? m.img : localizeScreenshotUrl(m.img, lang) })),
    [lang]
  );
  const studioModes = useMemo(
    () => STUDIO_MODES.map((m) => ({ ...m, img: localizeScreenshotUrl(m.img, lang) })),
    [lang]
  );
  const videos8kImg = localizeScreenshotUrl(`/bd/screenshots/v508/programa/byte/01_videos.webp?v=${BENTO_V}`, lang);

  const activePlugin = pluginModes[activePluginIdx];
  const activePlus = plusModes[activePlusIdx];
  const activeMedia = mediaModes[activeMediaIdx];
  const activeStudio = studioModes[activeStudioIdx];

  const getLightboxTabList = (group: 'plugin' | 'plus' | 'studio') =>
    group === 'plugin' ? pluginModes : group === 'plus' ? plusModes : studioModes;

  const setGroupTabIdx = (group: 'plugin' | 'plus' | 'studio', idx: number) => {
    if (group === 'plugin') setActivePluginIdx(idx);
    else if (group === 'plus') setActivePlusIdx(idx);
    else setActiveStudioIdx(idx);
  };

  useEffect(() => {
    if (!lightbox) return;
    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    document.body.dataset.modalActive = 'true';
    html.style.overflow = 'hidden';
    document.body.classList.add('overflow-hidden');
    (window as any).lenis?.stop?.();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (lightbox.type === 'tabs' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const list = getLightboxTabList(lightbox.group);
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (lightbox.index + delta + list.length) % list.length;
        setLightbox({ ...lightbox, index: nextIdx });
        setGroupTabIdx(lightbox.group, nextIdx);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      delete document.body.dataset.modalActive;
      html.style.overflow = prevHtmlOverflow;
      document.body.classList.remove('overflow-hidden');
      (window as any).lenis?.start?.();
    };
  }, [lightbox]);

  const navigateLightboxTab = (delta: number) => {
    if (!lightbox || lightbox.type !== 'tabs') return;
    const list = getLightboxTabList(lightbox.group);
    const nextIdx = (lightbox.index + delta + list.length) % list.length;
    setLightbox({ ...lightbox, index: nextIdx });
    setGroupTabIdx(lightbox.group, nextIdx);
  };

  return (
      <section
        id="features"
        className="features-section bg-[#050C16] relative overflow-x-clip"
      >
      {/* =========================================================
          01 — NO SEU EDITOR (4 cols minimalistas + 8 cols tela gigante)
         ========================================================= */}
      <div className="relative py-12 md:py-16 overflow-hidden" style={{ backgroundColor: '#050a18' }}>
        <SectionAccent accent={activePlugin.accent} minimal />
        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start lg:items-center">
            {/* Texto limpo e curto à esquerda */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-4 min-w-0 space-y-5 xl:space-y-6"
            >
              <div style={{ containerType: 'inline-size' }}>
                <span className="block text-[11px] sm:text-xs xl:text-[13px] font-tech font-semibold uppercase tracking-[0.18em] xl:tracking-[0.22em] mb-2.5 xl:mb-3 transition-colors duration-500" style={{ color: activePlugin.accent }}>
                  {tr('01 · Premiere & After Effects')}
                </span>
                <h2
                  style={{ fontSize: 'clamp(1.85rem, 12cqi, 3.4rem)' }}
                  className="font-tech font-black text-white uppercase tracking-tight leading-[1.02] mb-3 xl:mb-4 break-words"
                >
                  {tr('NO SEU EDITOR')}
                </h2>
                <div className="grid">
                  {pluginModes.map((m, idx) => (
                    <p
                      key={m.id}
                      aria-hidden={idx !== activePluginIdx}
                      className={`col-start-1 row-start-1 text-sm sm:text-[15px] xl:text-[17px] text-gray-400 leading-relaxed transition-opacity duration-200 ${
                        idx === activePluginIdx ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      {tr(m.desc)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex lg:flex-col gap-5 lg:gap-0 lg:space-y-0.5 xl:space-y-1 pt-1 overflow-x-auto lg:overflow-visible no-scrollbar border-b border-white/10 lg:border-b-0 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 touch-pan-x">
                {pluginModes.map((m, idx) => {
                  const selected = idx === activePluginIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={(e) => {
                        setActivePluginIdx(idx);
                        if (window.innerWidth < 1024) {
                          e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                        }
                      }}
                      style={selected ? { borderColor: m.accent } : undefined}
                      className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full pb-2.5 lg:pb-0 lg:py-2.5 xl:py-3 lg:pl-3.5 xl:pl-4 -mb-px lg:mb-0 text-left text-[14.5px] sm:text-[15px] xl:text-[17px] font-semibold border-b-2 lg:border-b-0 lg:border-l-2 transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'text-white'
                          : 'border-transparent lg:border-white/10 text-gray-500 hover:text-gray-200 lg:hover:border-white/30'
                      }`}
                    >
                      {tr(m.label)}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Mídia gigante (8 cols) sem textos sobrepostos */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 min-w-0 space-y-3"
            >
              <div
                onClick={() =>
                  setLightbox({
                    type: 'tabs',
                    group: 'plugin',
                    badge: tr('01 · Premiere & After Effects'),
                    index: activePluginIdx,
                  })
                }
                className="group/media relative w-full aspect-video rounded-lg overflow-hidden ring-1 ring-white/10 bg-[#040914] cursor-zoom-in"
                style={{ borderColor: `${activePlugin.accent}35`, transition: 'border-color .6s ease' }}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={activePlugin.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                    src={activePlugin.img}
                    alt={tr(activePlugin.label)}
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover block"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox({
                      type: 'tabs',
                      group: 'plugin',
                      badge: tr('01 · Premiere & After Effects'),
                      index: activePluginIdx,
                    });
                  }}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050C16]/75 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 hover:border-byte-cyan text-white flex items-center justify-center backdrop-blur-md opacity-80 group-hover/media:opacity-100 transition-all duration-200 cursor-pointer"
                  aria-label={tr('Ver imagem em tela cheia')}
                  title={tr('Tela cheia')}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {pluginModes.map((m, idx) => {
                  const selected = idx === activePluginIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActivePluginIdx(idx)}
                      style={selected ? ({ ['--tw-ring-color' as string]: m.accent } as React.CSSProperties) : undefined}
                      className={`relative aspect-video rounded overflow-hidden transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'ring-2 opacity-100'
                          : 'ring-1 ring-white/10 opacity-40 hover:opacity-80'
                      }`}
                      aria-label={tr(m.label)}
                    >
                      <img src={m.img} alt={tr(m.label)} loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =========================================================
          02 — PLUGIN PLUS & BYTE 3D STUDIO (8 cols mídia gigante à esquerda + 4 cols módulos à direita)
         ========================================================= */}
      <div id="plus-3d" className="relative py-10 md:py-14 overflow-hidden" style={{ backgroundColor: '#070917' }}>
        <SectionAccent accent={activePlus.accent} minimal />

        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start lg:items-center">
            {/* Mídia gigante (8 cols) à esquerda — alternando com 01 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 min-w-0 order-2 lg:order-1 space-y-3"
            >
              <div
                onClick={() =>
                  setLightbox({
                    type: 'tabs',
                    group: 'plus',
                    badge: tr('02 · Plugin Plus & 3D Studio'),
                    index: activePlusIdx,
                  })
                }
                className="group/media relative w-full aspect-video rounded-lg overflow-hidden ring-1 ring-white/10 bg-[#040914] cursor-zoom-in"
                style={{ borderColor: `${activePlus.accent}35`, transition: 'border-color .6s ease' }}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={activePlus.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                    src={activePlus.img}
                    alt={tr(activePlus.label)}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover block"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox({
                      type: 'tabs',
                      group: 'plus',
                      badge: tr('02 · Plugin Plus & 3D Studio'),
                      index: activePlusIdx,
                    });
                  }}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050C16]/75 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 hover:border-byte-cyan text-white flex items-center justify-center backdrop-blur-md opacity-80 group-hover/media:opacity-100 transition-all duration-200 cursor-pointer"
                  aria-label={tr('Ver imagem em tela cheia')}
                  title={tr('Tela cheia')}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {plusModes.map((m, idx) => {
                  const selected = idx === activePlusIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActivePlusIdx(idx)}
                      style={selected ? ({ ['--tw-ring-color' as string]: m.accent } as React.CSSProperties) : undefined}
                      className={`relative aspect-video rounded overflow-hidden transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'ring-2 opacity-100'
                          : 'ring-1 ring-white/10 opacity-40 hover:opacity-80'
                      }`}
                      aria-label={tr(m.label)}
                    >
                      <img src={m.img} alt={tr(m.label)} loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Texto + 4 módulos clicáveis à direita (4 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-4 min-w-0 order-1 lg:order-2 space-y-5 xl:space-y-6"
            >
              <div style={{ containerType: 'inline-size' }}>
                <span className="block text-[11px] sm:text-xs xl:text-[13px] font-tech font-semibold uppercase tracking-[0.18em] xl:tracking-[0.22em] mb-2.5 xl:mb-3 transition-colors duration-500" style={{ color: activePlus.accent }}>
                  {tr('02 · Plugin Plus & 3D Studio')}
                </span>
                <h2
                  style={{ fontSize: 'clamp(1.75rem, 11cqi, 3.2rem)' }}
                  className="font-tech font-black text-white uppercase tracking-tight leading-[1.02] mb-3 xl:mb-4 break-words"
                >
                  {tr('3D & TRACKER')}
                </h2>
                <div className="grid">
                  {plusModes.map((m, idx) => (
                    <p
                      key={m.id}
                      aria-hidden={idx !== activePlusIdx}
                      className={`col-start-1 row-start-1 text-sm sm:text-[15px] xl:text-[17px] text-gray-400 leading-relaxed transition-opacity duration-200 ${
                        idx === activePlusIdx ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      {tr(m.desc)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex lg:flex-col gap-5 lg:gap-0 lg:space-y-0.5 xl:space-y-1 pt-1 overflow-x-auto lg:overflow-visible no-scrollbar border-b border-white/10 lg:border-b-0 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 touch-pan-x">
                {plusModes.map((m, idx) => {
                  const selected = idx === activePlusIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={(e) => {
                        setActivePlusIdx(idx);
                        if (window.innerWidth < 1024) {
                          e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                        }
                      }}
                      style={selected ? { borderColor: m.accent } : undefined}
                      className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full pb-2.5 lg:pb-0 lg:py-2.5 xl:py-3 lg:pl-3.5 xl:pl-4 -mb-px lg:mb-0 text-left text-[14.5px] sm:text-[15px] xl:text-[17px] font-semibold border-b-2 lg:border-b-0 lg:border-l-2 transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'text-white'
                          : 'border-transparent lg:border-white/10 text-gray-500 hover:text-gray-200 lg:hover:border-white/30'
                      }`}
                    >
                      {tr(m.label)}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3.5 xl:pt-4 border-t border-white/10">
                <div className="min-w-0">
                  <span className="block text-xl sm:text-2xl xl:text-3xl font-tech font-black text-[#ff5ea8] leading-none">3D</span>
                  <span className="text-[11px] text-gray-500 mt-1 block">{tr('Render Alpha')}</span>
                </div>
                <div className="min-w-0">
                  <span className="block text-xl sm:text-2xl xl:text-3xl font-tech font-black text-byte-cyan leading-none">60fps</span>
                  <span className="text-[11px] text-gray-500 mt-1 block">{tr('Tracker IA')}</span>
                </div>
                <div className="min-w-0">
                  <span className="block text-xl sm:text-2xl xl:text-3xl font-tech font-black text-white leading-none">100%</span>
                  <span className="text-[11px] text-gray-500 mt-1 block">{tr('Incluso')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =========================================================
          03 — 4K & DOWNLOADS (4 cols módulos à esquerda + 8 cols palco gigante à direita — alternando com 02)
         ========================================================= */}
      <div className="relative py-10 md:py-14 overflow-hidden" style={{ backgroundColor: '#0a0716' }}>
        <SectionAccent accent={activeMedia.accent} minimal />

        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start lg:items-center">
            {/* Mídia gigante (8 cols) à direita — alternando com 02 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 min-w-0 order-2 lg:order-2 space-y-3"
            >
              {/* Legenda do criador acima do palco (altura reservada fixa para 0px de pulo ao alternar módulos) */}
              <div
                aria-hidden={activeMedia.id !== 'upscale'}
                className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-slate-400 transition-opacity duration-200 ${
                  activeMedia.id === 'upscale' ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                }`}
              >
                <span>
                  {tr('Foto real do criador (Jones Byte) melhorada com o Byte Downloader')}
                </span>
                <button
                  type="button"
                  tabIndex={activeMedia.id === 'upscale' ? 0 : -1}
                  onClick={() => {
                    if ((window as any).scrollToSection) {
                      (window as any).scrollToSection('#creator');
                    } else {
                      document.getElementById('creator')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1 text-byte-cyan/90 hover:text-white font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {tr('Conhecer quem fez →')}
                </button>
              </div>

              {activeMedia.id === 'upscale' && (
                <UpscaleCompareSlider
                  variant="portrait"
                  onOpenFullscreen={() =>
                    setLightbox({
                      type: 'upscale',
                      badge: tr('03 · Downloads 8K & 4K por IA'),
                      title: tr('4K POR IA'),
                      desc: tr('Arraste para comparar a imagem original (400p) com o resultado em 16x IA + Nitidez Pro.'),
                    })
                  }
                />
              )}

              {activeMedia.id === 'downloads' && (
                <div
                  onPointerDown={(e) => {
                    if ((e.target as HTMLElement).closest('button')) return;
                    downloadSwipeRef.current = { x: e.clientX, y: e.clientY };
                  }}
                  onPointerUp={(e) => {
                    const start = downloadSwipeRef.current;
                    downloadSwipeRef.current = null;
                    if (!start) return;
                    const dx = e.clientX - start.x;
                    const dy = e.clientY - start.y;
                    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
                      setDownloadSlide(dx < 0 ? 1 : 0);
                    } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
                      setDownloadSlide((prev) => (prev === 0 ? 1 : 0));
                    }
                  }}
                  onPointerCancel={() => {
                    downloadSwipeRef.current = null;
                  }}
                  className="group/media relative w-full aspect-video rounded-lg overflow-hidden ring-1 ring-white/15 bg-[#040914] select-none touch-pan-y cursor-grab active:cursor-grabbing"
                >
                  <img
                    src={videos8kImg}
                    alt={tr('Download de vídeos em até 8K no Byte Downloader')}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    style={{
                      transform: downloadSlide === 0 ? 'translate3d(0%, 0, 0)' : 'translate3d(-33.333%, 0, 0)',
                    }}
                    className="w-[150%] max-w-none h-auto block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  />

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-20 bg-gradient-to-l from-[#040914]/80 to-transparent transition-opacity duration-500 ${
                      downloadSlide === 0 ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-20 bg-gradient-to-r from-[#040914]/80 to-transparent transition-opacity duration-500 ${
                      downloadSlide === 1 ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {downloadSlide === 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDownloadSlide(1);
                      }}
                      aria-label={tr('Deslizar para o lado direito')}
                      title={tr('Ver direita')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#050C16]/85 hover:bg-byte-cyan hover:text-[#050C16] border border-byte-cyan/50 text-white flex items-center justify-center backdrop-blur-md perf-no-mobile-blur transition-all duration-200 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}

                  {downloadSlide === 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDownloadSlide(0);
                      }}
                      aria-label={tr('Voltar para o lado esquerdo')}
                      title={tr('Ver esquerda')}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#050C16]/85 hover:bg-byte-cyan hover:text-[#050C16] border border-byte-cyan/50 text-white flex items-center justify-center backdrop-blur-md perf-no-mobile-blur transition-all duration-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  {/* Indicador discreto integrado na base do palco (sem empurrar miniaturas) */}
                  <div className="absolute bottom-3 left-3 sm:left-1/2 sm:-translate-x-1/2 sm:bottom-3.5 z-20 inline-flex items-center gap-1 rounded-full bg-[#050C16]/85 border border-white/15 p-1 backdrop-blur-md perf-no-mobile-blur max-w-[calc(100%-60px)]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDownloadSlide(0);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10.5px] sm:text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        downloadSlide === 0 ? 'bg-byte-cyan text-[#050C16]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <span className="sm:hidden">{tr('1 · Esquerda')}</span>
                      <span className="hidden sm:inline">{tr('1 · Fila, 8K & Codec')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDownloadSlide(1);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10.5px] sm:text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        downloadSlide === 1 ? 'bg-byte-cyan text-[#050C16]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <span className="sm:hidden">{tr('2 · Direita')}</span>
                      <span className="hidden sm:inline">{tr('2 · Recorte, Dublagem & Auto Import')}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightbox({
                        type: 'image',
                        badge: tr('03 · Downloads 8K & 4K por IA'),
                        title: tr('DOWNLOADS 8K'),
                        desc: tr('Vários links em fila, recorte de lives ao vivo, fotos em lote e navegador integrado para sites com login.'),
                        img: videos8kImg,
                      });
                    }}
                    className="absolute bottom-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#050C16]/85 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 hover:border-byte-cyan text-white flex items-center justify-center backdrop-blur-md perf-no-mobile-blur opacity-85 group-hover/media:opacity-100 transition-all duration-200 cursor-pointer"
                    aria-label={tr('Ver imagem em tela cheia')}
                    title={tr('Tela cheia')}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {(activeMedia.id === 'fotos' || activeMedia.id === 'thumbnails') && (
                <div
                  onClick={() =>
                    setLightbox({
                      type: 'image',
                      badge: tr('03 · Downloads 8K & 4K por IA'),
                      title: tr(activeMedia.label),
                      desc: tr(activeMedia.desc),
                      img: activeMedia.img,
                    })
                  }
                  className="group/media relative w-full aspect-video rounded-lg overflow-hidden ring-1 ring-white/10 bg-[#040914] cursor-zoom-in"
                  style={{ borderColor: `${activeMedia.accent}35`, transition: 'border-color .6s ease' }}
                >
                  <img
                    src={activeMedia.img}
                    alt={tr(activeMedia.label)}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top block"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightbox({
                        type: 'image',
                        badge: tr('03 · Downloads 8K & 4K por IA'),
                        title: tr(activeMedia.label),
                        desc: tr(activeMedia.desc),
                        img: activeMedia.img,
                      });
                    }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050C16]/75 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 hover:border-byte-cyan text-white flex items-center justify-center backdrop-blur-md opacity-80 group-hover/media:opacity-100 transition-all duration-200 cursor-pointer"
                    aria-label={tr('Ver imagem em tela cheia')}
                    title={tr('Tela cheia')}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Miniaturas clicáveis dos 4 módulos (igual 01 e 03) */}
              <div className="grid grid-cols-4 gap-2">
                {mediaModes.map((m, idx) => {
                  const selected = idx === activeMediaIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMediaIdx(idx)}
                      style={selected ? ({ ['--tw-ring-color' as string]: m.accent } as React.CSSProperties) : undefined}
                      className={`relative aspect-video rounded overflow-hidden transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'ring-2 opacity-100'
                          : 'ring-1 ring-white/10 opacity-40 hover:opacity-80'
                      }`}
                      aria-label={tr(m.label)}
                    >
                      <img src={m.img} alt={tr(m.label)} loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Texto + módulos clicáveis à esquerda (4 cols — alternando com 02) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-4 min-w-0 order-1 lg:order-1 space-y-5 xl:space-y-6"
            >
              <div style={{ containerType: 'inline-size' }}>
                <span className="block text-[11px] sm:text-xs xl:text-[13px] font-tech font-semibold uppercase tracking-[0.18em] xl:tracking-[0.22em] mb-2.5 xl:mb-3 transition-colors duration-500" style={{ color: activeMedia.accent }}>
                  {tr('03 · Downloads 8K & 4K por IA')}
                </span>
                <h2
                  style={{ fontSize: 'clamp(1.7rem, 10cqi, 3.1rem)' }}
                  className="font-tech font-black text-white uppercase tracking-tight leading-[1.02] mb-3 xl:mb-4 break-words"
                >
                  {tr('4K & DOWNLOADS')}
                </h2>
                <div className="grid">
                  {mediaModes.map((m, idx) => (
                    <p
                      key={m.id}
                      aria-hidden={idx !== activeMediaIdx}
                      className={`col-start-1 row-start-1 text-sm sm:text-[15px] xl:text-[17px] text-gray-400 leading-relaxed transition-opacity duration-200 ${
                        idx === activeMediaIdx ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      {tr(m.desc)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex lg:flex-col gap-5 lg:gap-0 lg:space-y-0.5 xl:space-y-1 pt-1 overflow-x-auto lg:overflow-visible no-scrollbar border-b border-white/10 lg:border-b-0 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 touch-pan-x">
                {mediaModes.map((m, idx) => {
                  const selected = idx === activeMediaIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={(e) => {
                        setActiveMediaIdx(idx);
                        if (window.innerWidth < 1024) {
                          e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                        }
                      }}
                      style={selected ? { borderColor: m.accent } : undefined}
                      className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full pb-2.5 lg:pb-0 lg:py-2.5 xl:py-3 lg:pl-3.5 xl:pl-4 -mb-px lg:mb-0 text-left text-[14.5px] sm:text-[15px] xl:text-[17px] font-semibold border-b-2 lg:border-b-0 lg:border-l-2 transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'text-white'
                          : 'border-transparent lg:border-white/10 text-gray-500 hover:text-gray-200 lg:hover:border-white/30'
                      }`}
                    >
                      {tr(m.label)}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3.5 xl:pt-4 border-t border-white/10">
                <div className="min-w-0">
                  <span className="block text-xl sm:text-2xl xl:text-3xl font-tech font-black text-white leading-none">16x</span>
                  <span className="text-[11px] text-gray-500 mt-1 block">{tr('Em imagens')}</span>
                </div>
                <div className="min-w-0">
                  <span className="block text-xl sm:text-2xl xl:text-3xl font-tech font-black text-byte-cyan leading-none">8K</span>
                  <span className="text-[11px] text-gray-500 mt-1 block">{tr('Downloads')}</span>
                </div>
                <div className="min-w-0">
                  <span className="block text-xl sm:text-2xl xl:text-3xl font-tech font-black text-[#ff5ea8] leading-none">0</span>
                  <span className="text-[11px] text-gray-500 mt-1 block">{tr('Créditos')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =========================================================
          04 — ESTÚDIO & IA (8 cols mídia gigante à esquerda + 4 cols módulos à direita — alternando com 03)
         ========================================================= */}
      <div id="studio-ai" className="relative pt-10 md:pt-14 pb-5 md:pb-6 overflow-hidden" style={{ backgroundColor: '#080a1e' }}>
        <SectionAccent accent={activeStudio.accent} />
        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-14 2xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start lg:items-center">
            {/* Texto + módulos à direita (4 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-4 min-w-0 order-1 lg:order-2 space-y-5 xl:space-y-6"
            >
              <div style={{ containerType: 'inline-size' }}>
                <span className="block text-[11px] sm:text-xs xl:text-[13px] font-tech font-semibold uppercase tracking-[0.18em] xl:tracking-[0.22em] mb-2.5 xl:mb-3 transition-colors duration-500" style={{ color: activeStudio.accent }}>
                  {tr('04 · Estúdio integrado')}
                </span>
                <h2
                  style={{ fontSize: 'clamp(1.85rem, 11.5cqi, 3.4rem)' }}
                  className="font-tech font-black text-white uppercase tracking-tight leading-[1.02] mb-3 xl:mb-4 break-words"
                >
                  {tr('ESTÚDIO & IA')}
                </h2>
                <div className="grid">
                  {studioModes.map((m, idx) => (
                    <p
                      key={m.id}
                      aria-hidden={idx !== activeStudioIdx}
                      className={`col-start-1 row-start-1 text-sm sm:text-[15px] xl:text-[17px] text-gray-400 leading-relaxed transition-opacity duration-200 ${
                        idx === activeStudioIdx ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      {tr(m.desc)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex lg:flex-col gap-5 lg:gap-0 lg:space-y-0.5 xl:space-y-1 pt-1 overflow-x-auto lg:overflow-visible no-scrollbar border-b border-white/10 lg:border-b-0 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 touch-pan-x">
                {studioModes.map((m, idx) => {
                  const selected = idx === activeStudioIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={(e) => {
                        setActiveStudioIdx(idx);
                        if (window.innerWidth < 1024) {
                          e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                        }
                      }}
                      style={selected ? { borderColor: m.accent } : undefined}
                      className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full pb-2.5 lg:pb-0 lg:py-2.5 xl:py-3 lg:pl-3.5 xl:pl-4 -mb-px lg:mb-0 text-left text-[14.5px] sm:text-[15px] xl:text-[17px] font-semibold border-b-2 lg:border-b-0 lg:border-l-2 transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'text-white'
                          : 'border-transparent lg:border-white/10 text-gray-500 hover:text-gray-200 lg:hover:border-white/30'
                      }`}
                    >
                      {tr(m.label)}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Mídia gigante (8 cols) à esquerda */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 min-w-0 order-2 lg:order-1 space-y-3"
            >
              <div
                onClick={() =>
                  setLightbox({
                    type: 'tabs',
                    group: 'studio',
                    badge: tr('04 · Estúdio integrado'),
                    index: activeStudioIdx,
                  })
                }
                className="group/media relative w-full aspect-video rounded-lg overflow-hidden ring-1 ring-white/10 bg-[#040914] cursor-zoom-in"
                style={{ borderColor: `${activeStudio.accent}35`, transition: 'border-color .6s ease' }}
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={activeStudio.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                    src={activeStudio.img}
                    alt={tr(activeStudio.label)}
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover block"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox({
                      type: 'tabs',
                      group: 'studio',
                      badge: tr('04 · Estúdio integrado'),
                      index: activeStudioIdx,
                    });
                  }}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050C16]/75 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 hover:border-byte-cyan text-white flex items-center justify-center backdrop-blur-md opacity-80 group-hover/media:opacity-100 transition-all duration-200 cursor-pointer"
                  aria-label={tr('Ver imagem em tela cheia')}
                  title={tr('Tela cheia')}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {studioModes.map((m, idx) => {
                  const selected = idx === activeStudioIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveStudioIdx(idx)}
                      style={selected ? ({ ['--tw-ring-color' as string]: m.accent } as React.CSSProperties) : undefined}
                      className={`relative aspect-video rounded overflow-hidden transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'ring-2 opacity-100'
                          : 'ring-1 ring-white/10 opacity-40 hover:opacity-80'
                      }`}
                      aria-label={tr(m.label)}
                    >
                      <img src={m.img} alt={tr(m.label)} loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =========================================================
          LIGHTBOX CINEMATOGRÁFICO EM TELA CHEIA (Portal no body para ficar acima da Navbar e imune a qualquer container)
         ========================================================= */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightbox && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightbox(null)}
                className="fixed inset-0 z-[200] h-[100dvh] w-[100vw] overflow-hidden bg-[#030712]/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-5 md:p-7"
                role="dialog"
                aria-modal="true"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[94vw] xl:max-w-[1440px] max-h-full flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-4 shrink-0">
                    <div className="min-w-0">
                      <span className="text-[12px] sm:text-[13px] font-tech font-semibold uppercase tracking-[0.22em] text-byte-cyan block mb-0.5">
                        {lightbox.badge}
                      </span>
                      <h3 className="text-base sm:text-2xl font-tech font-black uppercase tracking-wide text-white truncate">
                        {lightbox.type === 'tabs'
                          ? tr(getLightboxTabList(lightbox.group)[lightbox.index].label)
                          : lightbox.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightbox(null)}
                      className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      aria-label={tr('Fechar tela cheia')}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {lightbox.type === 'upscale' && <UpscaleCompareSlider variant="fullscreen" />}

                  {lightbox.type === 'image' && (
                    <div className="relative w-full rounded-lg overflow-hidden ring-1 ring-white/15 bg-[#040914] flex items-center justify-center">
                      <img
                        src={lightbox.img}
                        alt={lightbox.title}
                        className="w-full max-h-[calc(100dvh-165px)] object-contain mx-auto block"
                      />
                    </div>
                  )}

                  {lightbox.type === 'tabs' && (() => {
                    const list = getLightboxTabList(lightbox.group);
                    const current = list[lightbox.index];
                    return (
                      <div className="flex flex-col gap-2.5 min-h-0">
                        <div className="relative w-full rounded-lg overflow-hidden ring-1 ring-white/15 bg-[#040914] flex items-center justify-center">
                          <img
                            src={current.img}
                            alt={tr(current.label)}
                            className="w-full max-h-[calc(100dvh-215px)] object-contain mx-auto block"
                          />
                          <button
                            type="button"
                            onClick={() => navigateLightboxTab(-1)}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#050C16]/85 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                            aria-label={tr('Anterior')}
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateLightboxTab(1)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#050C16]/85 hover:bg-byte-cyan hover:text-[#050C16] border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                            aria-label={tr('Próximo')}
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-1.5 shrink-0">
                          {list.map((m, idx) => {
                            const selected = idx === lightbox.index;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => {
                                  setLightbox({ ...lightbox, index: idx });
                                  setGroupTabIdx(lightbox.group, idx);
                                }}
                                className={`px-3 py-1.5 rounded-sm text-xs font-tech font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-byte-cyan/15 border-byte-cyan/50 text-byte-cyan'
                                    : 'bg-white/[0.03] border-white/10 text-gray-400 hover:text-white'
                                }`}
                              >
                                {tr(m.label)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-3xl shrink-0">
                    {lightbox.type === 'tabs'
                      ? tr(getLightboxTabList(lightbox.group)[lightbox.index].desc)
                      : lightbox.desc}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
