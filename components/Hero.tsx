import React, { useEffect, useRef, useState } from 'react';
import {
  Minus, Plus, RotateCcw, Search, ShieldCheck, Sparkles, Star, Play, Volume2, X
} from 'lucide-react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { THEMES, localizeScreenshotUrl } from '../constants';
import { useLanguage } from '../i18n/LanguageContext';

// O thumbnail fixo abre o vídeo demonstrativo no primeiro clique
const SHOW_DEMO_VIDEO = true;

const HERO_SHOT_V = '20261208-header-align';
const VW_BASE = '/bd/screenshots/v508/programa/vice-week';

type HeroAppMode = 'baixar' | 'ia' | 'estudio';

interface HeroHotspotTab {
  id: string;
  mode: HeroAppMode;
  parentSubTab?: string;
  label: string;
  url: string;
  left: string;
  width: string;
}

type HeroLangKey = 'pt' | 'en' | 'es';

const resolveHeroLangKey = (lang: string): HeroLangKey =>
  lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'pt';

const HERO_MODE_HOTSPOTS_BY_LANG: Record<
  HeroLangKey,
  Array<{ id: HeroAppMode; label: string; defaultTab: string; left: string; width: string }>
> = {
  pt: [
    { id: 'baixar', label: 'Baixar', defaultTab: 'videos', left: '17.292%', width: '4.271%' },
    { id: 'ia', label: 'Byte IA', defaultTab: 'chat', left: '21.823%', width: '5.104%' },
    { id: 'estudio', label: 'Estúdio', defaultTab: 'plugin', left: '27.135%', width: '5.312%' },
  ],
  en: [
    { id: 'baixar', label: 'Baixar', defaultTab: 'videos', left: '17.292%', width: '5.417%' },
    { id: 'ia', label: 'Byte IA', defaultTab: 'chat', left: '22.969%', width: '5.104%' },
    { id: 'estudio', label: 'Estúdio', defaultTab: 'plugin', left: '28.281%', width: '5.312%' },
  ],
  es: [
    { id: 'baixar', label: 'Baixar', defaultTab: 'videos', left: '17.292%', width: '5.312%' },
    { id: 'ia', label: 'Byte IA', defaultTab: 'chat', left: '22.812%', width: '5.104%' },
    { id: 'estudio', label: 'Estúdio', defaultTab: 'plugin', left: '28.125%', width: '5.312%' },
  ],
};

const HERO_SUBTAB_HOTSPOTS_BY_LANG: Record<HeroLangKey, Record<HeroAppMode, HeroHotspotTab[]>> = {
  pt: {
    baixar: [
      { id: 'videos', mode: 'baixar', label: 'Vídeos', url: `${VW_BASE}/01_videos.webp?v=${HERO_SHOT_V}`, left: '53.438%', width: '2.760%' },
      { id: 'fotos', mode: 'baixar', label: 'Fotos', url: `${VW_BASE}/02_fotos.webp?v=${HERO_SHOT_V}`, left: '56.198%', width: '2.396%' },
      { id: 'thumbnails', mode: 'baixar', label: 'Thumbnails', url: `${VW_BASE}/03_thumbnails.webp?v=${HERO_SHOT_V}`, left: '58.594%', width: '4.219%' },
    ],
    ia: [
      { id: 'chat', mode: 'ia', label: 'Chat', url: `${VW_BASE}/04_chat.webp?v=${HERO_SHOT_V}`, left: '51.667%', width: '2.083%' },
      { id: 'upscaling', mode: 'ia', label: 'Upscaling', url: `${VW_BASE}/05_upscaling_imagem.webp?v=${HERO_SHOT_V}`, left: '53.750%', width: '3.646%' },
      { id: 'separar', mode: 'ia', label: 'Separar Áudio', url: `${VW_BASE}/07_separar_audio.webp?v=${HERO_SHOT_V}`, left: '57.396%', width: '4.844%' },
      { id: 'texto', mode: 'ia', label: 'Texto', url: `${VW_BASE}/08_texto.webp?v=${HERO_SHOT_V}`, left: '62.240%', width: '2.396%' },
    ],
    estudio: [
      { id: 'plugin', mode: 'estudio', label: 'Plugin', url: `${VW_BASE}/09_plugin.webp?v=${HERO_SHOT_V}`, left: '53.750%', width: '2.552%' },
      { id: 'conversao', mode: 'estudio', label: 'Conversão', url: `${VW_BASE}/10_conversao_video_audio.webp?v=${HERO_SHOT_V}`, left: '56.302%', width: '3.854%' },
      { id: 'mixer', mode: 'estudio', label: 'Mixer', url: `${VW_BASE}/13_mixer.webp?v=${HERO_SHOT_V}`, left: '60.156%', width: '2.344%' },
    ],
  },
  en: {
    baixar: [
      { id: 'videos', mode: 'baixar', label: 'Vídeos', url: `${VW_BASE}/01_videos.webp?v=${HERO_SHOT_V}`, left: '53.229%', width: '2.760%' },
      { id: 'fotos', mode: 'baixar', label: 'Fotos', url: `${VW_BASE}/02_fotos.webp?v=${HERO_SHOT_V}`, left: '55.990%', width: '2.812%' },
      { id: 'thumbnails', mode: 'baixar', label: 'Thumbnails', url: `${VW_BASE}/03_thumbnails.webp?v=${HERO_SHOT_V}`, left: '58.802%', width: '4.219%' },
    ],
    ia: [
      { id: 'chat', mode: 'ia', label: 'Chat', url: `${VW_BASE}/04_chat.webp?v=${HERO_SHOT_V}`, left: '51.667%', width: '2.083%' },
      { id: 'upscaling', mode: 'ia', label: 'Upscaling', url: `${VW_BASE}/05_upscaling_imagem.webp?v=${HERO_SHOT_V}`, left: '53.750%', width: '3.646%' },
      { id: 'separar', mode: 'ia', label: 'Separar Áudio', url: `${VW_BASE}/07_separar_audio.webp?v=${HERO_SHOT_V}`, left: '57.396%', width: '5.208%' },
      { id: 'texto', mode: 'ia', label: 'Texto', url: `${VW_BASE}/08_texto.webp?v=${HERO_SHOT_V}`, left: '62.604%', width: '2.031%' },
    ],
    estudio: [
      { id: 'plugin', mode: 'estudio', label: 'Plugin', url: `${VW_BASE}/09_plugin.webp?v=${HERO_SHOT_V}`, left: '53.698%', width: '2.552%' },
      { id: 'conversao', mode: 'estudio', label: 'Conversão', url: `${VW_BASE}/10_conversao_video_audio.webp?v=${HERO_SHOT_V}`, left: '56.250%', width: '4.010%' },
      { id: 'mixer', mode: 'estudio', label: 'Mixer', url: `${VW_BASE}/13_mixer.webp?v=${HERO_SHOT_V}`, left: '60.260%', width: '2.344%' },
    ],
  },
  es: {
    baixar: [
      { id: 'videos', mode: 'baixar', label: 'Vídeos', url: `${VW_BASE}/01_videos.webp?v=${HERO_SHOT_V}`, left: '53.646%', width: '2.760%' },
      { id: 'fotos', mode: 'baixar', label: 'Fotos', url: `${VW_BASE}/02_fotos.webp?v=${HERO_SHOT_V}`, left: '56.406%', width: '2.396%' },
      { id: 'thumbnails', mode: 'baixar', label: 'Thumbnails', url: `${VW_BASE}/03_thumbnails.webp?v=${HERO_SHOT_V}`, left: '58.802%', width: '3.854%' },
    ],
    ia: [
      { id: 'chat', mode: 'ia', label: 'Chat', url: `${VW_BASE}/04_chat.webp?v=${HERO_SHOT_V}`, left: '51.771%', width: '2.083%' },
      { id: 'upscaling', mode: 'ia', label: 'Upscaling', url: `${VW_BASE}/05_upscaling_imagem.webp?v=${HERO_SHOT_V}`, left: '53.854%', width: '3.438%' },
      { id: 'separar', mode: 'ia', label: 'Separar Áudio', url: `${VW_BASE}/07_separar_audio.webp?v=${HERO_SHOT_V}`, left: '57.292%', width: '4.792%' },
      { id: 'texto', mode: 'ia', label: 'Texto', url: `${VW_BASE}/08_texto.webp?v=${HERO_SHOT_V}`, left: '62.083%', width: '2.396%' },
    ],
    estudio: [
      { id: 'plugin', mode: 'estudio', label: 'Plugin', url: `${VW_BASE}/09_plugin.webp?v=${HERO_SHOT_V}`, left: '52.969%', width: '2.552%' },
      { id: 'conversao', mode: 'estudio', label: 'Conversão', url: `${VW_BASE}/10_conversao_video_audio.webp?v=${HERO_SHOT_V}`, left: '55.521%', width: '4.010%' },
      { id: 'mixer', mode: 'estudio', label: 'Mixer', url: `${VW_BASE}/13_mixer.webp?v=${HERO_SHOT_V}`, left: '59.531%', width: '3.802%' },
    ],
  },
};

const HERO_SUBTAB_HOTSPOTS = HERO_SUBTAB_HOTSPOTS_BY_LANG.pt;

interface HeroInnerHotspot {
  id: string;
  mode: HeroAppMode;
  parentSubTab: string;
  label: string;
  url: string;
  left: string;
  top: string;
  width: string;
  height: string;
}

const HERO_INNER_HOTSPOTS: Record<string, HeroInnerHotspot[]> = {
  upscaling: [
    { id: 'upscaling', mode: 'ia', parentSubTab: 'upscaling', label: 'Upscaling Imagem', url: `${VW_BASE}/05_upscaling_imagem.webp?v=${HERO_SHOT_V}`, left: '18.750%', top: '12.778%', width: '6.302%', height: '2.407%' },
    { id: 'upscaling_video', mode: 'ia', parentSubTab: 'upscaling', label: 'Upscaling Vídeo', url: `${VW_BASE}/06_upscaling_video.webp?v=${HERO_SHOT_V}`, left: '25.417%', top: '12.778%', width: '6.354%', height: '2.407%' },
  ],
  conversao: [
    { id: 'conversao', mode: 'estudio', parentSubTab: 'conversao', label: 'Vídeo/Áudio', url: `${VW_BASE}/10_conversao_video_audio.webp?v=${HERO_SHOT_V}`, left: '46.927%', top: '17.963%', width: '7.292%', height: '3.148%' },
    { id: 'conversao_foto', mode: 'estudio', parentSubTab: 'conversao', label: 'Foto', url: `${VW_BASE}/11_conversao_foto.webp?v=${HERO_SHOT_V}`, left: '54.479%', top: '17.963%', width: '7.292%', height: '3.148%' },
    { id: 'conversao_3d', mode: 'estudio', parentSubTab: 'conversao', label: 'Modelo 3D', url: `${VW_BASE}/12_conversao_modelo_3d.webp?v=${HERO_SHOT_V}`, left: '62.031%', top: '17.963%', width: '7.292%', height: '3.148%' },
  ],
};

const ALL_HERO_TABS: Array<{ id: string; mode: HeroAppMode; parentSubTab?: string; label: string; url: string }> = [
  ...HERO_SUBTAB_HOTSPOTS.baixar,
  ...HERO_SUBTAB_HOTSPOTS.ia,
  ...HERO_SUBTAB_HOTSPOTS.estudio,
  ...HERO_INNER_HOTSPOTS.upscaling.filter((t) => t.id !== 'upscaling'),
  ...HERO_INNER_HOTSPOTS.conversao.filter((t) => t.id !== 'conversao'),
];

export const Hero: React.FC<{ currentThemeIndex: number }> = ({ currentThemeIndex }) => {
  const { lang, tr, t } = useLanguage();
  const heroScreenshotSize = resolveHeroLangKey(lang) === 'pt'
    ? { width: 1922, height: 1105 }
    : { width: 1920, height: 1080 };
  const heroScreenshotAspect = SHOW_DEMO_VIDEO ? 16 / 9 : heroScreenshotSize.width / heroScreenshotSize.height;
  const containerRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(containerRef, { margin: '100px' });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const viceTheme = THEMES.find((th) => /vice/i.test(th.name));
  const defaultPreview = localizeScreenshotUrl((viceTheme || THEMES[currentThemeIndex]).screenshots[0].url, lang);
  const [activeHeroTabId, setActiveHeroTabId] = useState<string>('videos');
  const [lastHeroLoadedUrl, setLastHeroLoadedUrl] = useState<string>(defaultPreview);
  const activeHeroTab = ALL_HERO_TABS.find((tab) => tab.id === activeHeroTabId) || HERO_SUBTAB_HOTSPOTS.baixar[0];
  const mainPreview = SHOW_DEMO_VIDEO ? defaultPreview : localizeScreenshotUrl(activeHeroTab.url, lang);

  const selectHeroTab = (tabId: string) => {
    setActiveHeroTabId(tabId);
  };

  const renderAppHotspots = (inFullscreen = false) => {
    const heroLangKey = resolveHeroLangKey(lang);
    const modeHotspots = HERO_MODE_HOTSPOTS_BY_LANG[heroLangKey];
    const subtabHotspots = HERO_SUBTAB_HOTSPOTS_BY_LANG[heroLangKey][activeHeroTab.mode];
    const activeParentSubTab = activeHeroTab.parentSubTab || activeHeroTab.id;
    const innerGroup = HERO_INNER_HOTSPOTS[activeParentSubTab];
    // Coordenadas dos hotspots relativas à captura original de cada idioma.
    const imageWidthPercent = 100;
    const imageLeftPercent = 0;
    const pixelPercent = (pixels: number) => `${(pixels / heroScreenshotSize.height) * 100}%`;
    const modeTop = pixelPercent(32);
    const modeHeight = pixelPercent(36);
    const subtabTop = pixelPercent(38);
    const subtabHeight = pixelPercent(29);
    const stopAll = (e: React.SyntheticEvent) => {
      e.stopPropagation();
    };
    const animateCue = inFullscreen || isHeroInView;
    const renderClickableCue = (delaySec: number, radiusClass: string) =>
      animateCue ? (
        <>
          <span
            aria-hidden="true"
            style={{ animationDelay: `${delaySec}s` }}
            className={`pointer-events-none absolute inset-0 ${radiusClass} hero-hotspot-ring`}
          />
          <span
            aria-hidden="true"
            style={{ animationDelay: `${delaySec}s` }}
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-[75%] hero-hotspot-sheen"
          />
        </>
      ) : null;

    return (
      <div
        className="absolute inset-y-0 z-20 pointer-events-none"
        style={{ left: `${imageLeftPercent}%`, width: `${imageWidthPercent}%` }}
      >
        {modeHotspots.map((modeBtn, idx) => {
          const isActive = activeHeroTab.mode === modeBtn.id;
          return (
            <button
              key={`${inFullscreen ? 'fs-' : ''}${modeBtn.id}`}
              type="button"
              data-hero-hotspot="true"
              onPointerDown={stopAll}
              onTouchStart={stopAll}
              onClick={(e) => {
                e.stopPropagation();
                selectHeroTab(modeBtn.defaultTab);
              }}
              aria-label={tr(modeBtn.label)}
              title={tr(modeBtn.label)}
              style={{
                left: modeBtn.left,
                top: modeTop,
                width: modeBtn.width,
                height: modeHeight,
              }}
              className={`pointer-events-auto absolute z-20 overflow-hidden rounded-[6px] cursor-pointer transition-colors ${
                isActive
                  ? 'bg-transparent'
                  : 'hover:bg-[#FF5289]/25 hover:ring-1 hover:ring-[#FF5289]'
              }`}
            >
              {!isActive && renderClickableCue(idx * 0.16, 'rounded-[6px]')}
            </button>
          );
        })}

        {subtabHotspots.map((subTab, idx) => {
          const isActive = activeParentSubTab === subTab.id;
          return (
            <button
              key={`${inFullscreen ? 'fs-' : ''}${subTab.id}`}
              type="button"
              data-hero-hotspot="true"
              onPointerDown={stopAll}
              onTouchStart={stopAll}
              onClick={(e) => {
                e.stopPropagation();
                selectHeroTab(subTab.id);
              }}
              aria-label={tr(subTab.label)}
              title={tr(subTab.label)}
              style={{
                left: subTab.left,
                top: subtabTop,
                width: subTab.width,
                height: subtabHeight,
              }}
              className={`pointer-events-auto absolute z-20 overflow-hidden rounded-[4px] cursor-pointer transition-colors ${
                isActive
                  ? 'bg-transparent'
                  : 'hover:bg-[#FF5289]/25 hover:ring-1 hover:ring-[#FF5289]/90'
              }`}
            >
              {!isActive && renderClickableCue(0.45 + idx * 0.14, 'rounded-[4px]')}
            </button>
          );
        })}

        {innerGroup?.map((innerBtn, idx) => {
          const isActive = activeHeroTab.id === innerBtn.id;
          return (
            <button
              key={`${inFullscreen ? 'fs-' : ''}${innerBtn.id}`}
              type="button"
              data-hero-hotspot="true"
              onPointerDown={stopAll}
              onTouchStart={stopAll}
              onClick={(e) => {
                e.stopPropagation();
                selectHeroTab(innerBtn.id);
              }}
              aria-label={tr(innerBtn.label)}
              title={tr(innerBtn.label)}
              style={{
                left: innerBtn.left,
                top: innerBtn.top,
                width: innerBtn.width,
                height: innerBtn.height,
              }}
              className={`pointer-events-auto absolute z-20 overflow-hidden rounded-[5px] cursor-pointer transition-colors ${
                isActive
                  ? 'bg-transparent'
                  : 'hover:bg-[#FF5289]/25 hover:ring-1 hover:ring-[#FF5289]'
              }`}
            >
              {!isActive && renderClickableCue(0.9 + idx * 0.16, 'rounded-[5px]')}
            </button>
          );
        })}
      </div>
    );
  };

  // Playback starts only after an explicit click/tap or chapter selection.
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeRef = useRef<number | null>(null);
  const audioRef = useRef<{ context: AudioContext; gain: GainNode } | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const zoomModalRef = useRef<HTMLDivElement>(null);
  const zoomStageRef = useRef<HTMLDivElement>(null);
  const zoomImgRef = useRef<HTMLImageElement>(null);
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const panStartRef = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const touchPinchRef = useRef<{ dist: number; zoom: number; midX: number; midY: number; ox: number; oy: number } | null>(null);
  const touchPanRef = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const demoGain = Math.pow(10, -10 / 20);

  const clampPan = (x: number, y: number, scale: number) => {
    const stage = zoomStageRef.current;
    if (!stage || scale <= 1) return { x: 0, y: 0 };
    const rect = stage.getBoundingClientRect();
    const img = zoomImgRef.current;
    const natW = img?.naturalWidth || 1920;
    const natH = img?.naturalHeight || 1080;
    const imgRatio = natW / natH;
    const stageRatio = rect.width / Math.max(1, rect.height);
    const baseW = stageRatio > imgRatio ? rect.height * imgRatio : rect.width;
    const baseH = stageRatio > imgRatio ? rect.height : rect.width / imgRatio;
    const maxX = Math.max(0, (baseW * scale - rect.width) / 2);
    const maxY = Math.max(0, (baseH * scale - rect.height) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  };

  const setZoomAndPan = (nextZoom: number, nextX?: number, nextY?: number) => {
    const clampedZoom = Math.min(5, Math.max(1, Number(nextZoom.toFixed(3))));
    const clampedPan = clampPan(
      nextX ?? panRef.current.x,
      nextY ?? panRef.current.y,
      clampedZoom
    );
    zoomRef.current = clampedZoom;
    panRef.current = clampedPan;
    setZoomLevel(clampedZoom);
    setPanOffset(clampedPan);
  };

  const applyZoomAtPoint = (nextZoom: number, clientX?: number, clientY?: number) => {
    const prevZoom = zoomRef.current;
    const clampedZoom = Math.min(5, Math.max(1, Number(nextZoom.toFixed(3))));
    if (clampedZoom <= 1) {
      setZoomAndPan(1, 0, 0);
      return;
    }
    const stage = zoomStageRef.current;
    if (stage && clientX !== undefined && clientY !== undefined && prevZoom > 0) {
      const rect = stage.getBoundingClientRect();
      const cx = clientX - (rect.left + rect.width / 2);
      const cy = clientY - (rect.top + rect.height / 2);
      const ratio = clampedZoom / prevZoom;
      const nx = cx - (cx - panRef.current.x) * ratio;
      const ny = cy - (cy - panRef.current.y) * ratio;
      setZoomAndPan(clampedZoom, nx, ny);
      return;
    }
    setZoomAndPan(clampedZoom);
  };

  const openZoomViewer = () => {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setIsZoomOpen(true);
  };

  const closeZoomViewer = () => {
    setIsZoomOpen(false);
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setIsPanning(false);
    panStartRef.current = null;
    touchPinchRef.current = null;
    touchPanRef.current = null;
  };

  useEffect(() => {
    if (!isZoomOpen) return;
    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyTouchAction = document.body.style.touchAction;

    document.body.dataset.modalActive = 'true';
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    (window as any).lenis?.stop?.();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeZoomViewer();
      } else if (e.key === '+' || e.key === '=' || (e.ctrlKey && e.key === '+')) {
        e.preventDefault();
        applyZoomAtPoint(zoomRef.current + 0.5);
      } else if (e.key === '-' || (e.ctrlKey && e.key === '-')) {
        e.preventDefault();
        applyZoomAtPoint(zoomRef.current - 0.5);
      } else if (e.key === '0' || (e.ctrlKey && e.key === '0')) {
        e.preventDefault();
        setZoomAndPan(1, 0, 0);
      }
    };

    // Bloqueia rolagem da página e zoom nativo do navegador (roda do mouse, Ctrl+Scroll e pinça no trackpad/touch)
    const onWindowWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const stage = zoomStageRef.current;
      if (stage && stage.contains(e.target as Node)) {
        const next = e.ctrlKey
          ? zoomRef.current * (1 - e.deltaY * 0.012)
          : zoomRef.current + (e.deltaY < 0 ? 0.35 : -0.35);
        applyZoomAtPoint(next, e.clientX, e.clientY);
      }
    };

    const onGestureBlock = (e: Event) => {
      e.preventDefault();
    };

    const onResize = () => {
      setZoomAndPan(zoomRef.current, panRef.current.x, panRef.current.y);
    };

    const modalEl = zoomModalRef.current;
    const stageEl = zoomStageRef.current;

    const onModalTouchMoveBlock = (e: TouchEvent) => {
      e.preventDefault();
    };

    const onStageTouchStart = (e: TouchEvent) => {
      if ((e.target as HTMLElement | null)?.closest('[data-hero-hotspot]')) return;
      if (e.touches.length === 2) {
        e.preventDefault();
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY);
        const midX = (t0.clientX + t1.clientX) / 2;
        const midY = (t0.clientY + t1.clientY) / 2;
        touchPinchRef.current = {
          dist: Math.max(1, dist),
          zoom: zoomRef.current,
          midX,
          midY,
          ox: panRef.current.x,
          oy: panRef.current.y,
        };
        touchPanRef.current = null;
        setIsPanning(true);
      } else if (e.touches.length === 1) {
        const t = e.touches[0];
        touchPanRef.current = {
          x: t.clientX,
          y: t.clientY,
          ox: panRef.current.x,
          oy: panRef.current.y,
          moved: false,
        };
        if (zoomRef.current > 1) setIsPanning(true);
      }
    };

    const onStageTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 2 && touchPinchRef.current) {
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY);
        const midX = (t0.clientX + t1.clientX) / 2;
        const midY = (t0.clientY + t1.clientY) / 2;
        const start = touchPinchRef.current;
        const nextZoom = Math.min(5, Math.max(1, start.zoom * (dist / start.dist)));
        const stage = zoomStageRef.current;
        if (stage && start.zoom > 0) {
          const rect = stage.getBoundingClientRect();
          const relX = start.midX - (rect.left + rect.width / 2);
          const relY = start.midY - (rect.top + rect.height / 2);
          const ratio = nextZoom / start.zoom;
          const nx = relX - (relX - start.ox) * ratio + (midX - start.midX);
          const ny = relY - (relY - start.oy) * ratio + (midY - start.midY);
          setZoomAndPan(nextZoom, nx, ny);
        } else {
          setZoomAndPan(nextZoom);
        }
      } else if (e.touches.length === 1 && touchPanRef.current) {
        const t = e.touches[0];
        const dx = t.clientX - touchPanRef.current.x;
        const dy = t.clientY - touchPanRef.current.y;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          touchPanRef.current.moved = true;
        }
        if (zoomRef.current > 1) {
          setZoomAndPan(zoomRef.current, touchPanRef.current.ox + dx, touchPanRef.current.oy + dy);
        }
      }
    };

    const onStageTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 1 && touchPinchRef.current) {
        // Transição suave de pinça (2 dedos) para arrasto (1 dedo)
        touchPinchRef.current = null;
        const t = e.touches[0];
        touchPanRef.current = {
          x: t.clientX,
          y: t.clientY,
          ox: panRef.current.x,
          oy: panRef.current.y,
          moved: true,
        };
        return;
      }
      if (e.touches.length === 0) {
        const wasTap = touchPanRef.current && !touchPanRef.current.moved && !touchPinchRef.current;
        const tapX = touchPanRef.current?.x;
        const tapY = touchPanRef.current?.y;
        touchPinchRef.current = null;
        touchPanRef.current = null;
        setIsPanning(false);
        if (wasTap) {
          if (zoomRef.current > 1) setZoomAndPan(1, 0, 0);
          else applyZoomAtPoint(2.2, tapX, tapY);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('wheel', onWindowWheel, { passive: false, capture: true });
    window.addEventListener('gesturestart', onGestureBlock, { passive: false });
    window.addEventListener('gesturechange', onGestureBlock, { passive: false });
    window.addEventListener('gestureend', onGestureBlock, { passive: false });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    modalEl?.addEventListener('touchmove', onModalTouchMoveBlock, { passive: false });
    stageEl?.addEventListener('touchstart', onStageTouchStart, { passive: false });
    stageEl?.addEventListener('touchmove', onStageTouchMove, { passive: false });
    stageEl?.addEventListener('touchend', onStageTouchEnd, { passive: false });
    stageEl?.addEventListener('touchcancel', onStageTouchEnd, { passive: false });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWindowWheel, { capture: true } as EventListenerOptions);
      window.removeEventListener('gesturestart', onGestureBlock);
      window.removeEventListener('gesturechange', onGestureBlock);
      window.removeEventListener('gestureend', onGestureBlock);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      modalEl?.removeEventListener('touchmove', onModalTouchMoveBlock);
      stageEl?.removeEventListener('touchstart', onStageTouchStart);
      stageEl?.removeEventListener('touchmove', onStageTouchMove);
      stageEl?.removeEventListener('touchend', onStageTouchEnd);
      stageEl?.removeEventListener('touchcancel', onStageTouchEnd);
      delete document.body.dataset.modalActive;
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.touchAction = prevBodyTouchAction;
      (window as any).lenis?.start?.();
    };
  }, [isZoomOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const cancelFade = () => {
    if (fadeRef.current !== null) {
      cancelAnimationFrame(fadeRef.current);
      fadeRef.current = null;
    }
  };

  // GainNode also attenuates audio on mobile browsers that ignore video.volume.
  // Create/resume the audio graph in the user's click/tap, never on hover.
  const prepareAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const AudioContextClass = window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!audioRef.current && AudioContextClass) {
      const context = new AudioContextClass();
      const gain = context.createGain();
      gain.gain.value = demoGain;
      const source = context.createMediaElementSource(video);
      source.connect(gain);
      gain.connect(context.destination);
      audioRef.current = { context, gain };
    }
    if (audioRef.current?.context.state === 'suspended') {
      void audioRef.current.context.resume().catch(console.warn);
    }
  };

  const fadeVolume = (targetVolume: number, ms: number, onDone?: () => void) => {
    const video = videoRef.current;
    if (!video) return;
    cancelFade();
    const gain = audioRef.current?.gain.gain;
    const from = gain ? gain.value : video.volume;
    const target = targetVolume * demoGain;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const eased = p * p * (3 - 2 * p);
      const value = from + (target - from) * eased;
      if (gain) gain.value = value;
      else video.volume = value;
      if (p < 1) fadeRef.current = requestAnimationFrame(step);
      else {
        fadeRef.current = null;
        onDone?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  };

  useEffect(() => () => {
    cancelFade();
    void audioRef.current?.context.close();
  }, []);

  const safePause = () => {
    cancelFade();
    videoRef.current?.pause();
    setIsPlaying(false);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) safePause();
    }, { threshold: 0 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      prepareAudio();
      setHasStarted(true);
      // The permanent -10 dB gain remains even at full native player volume.
      if (audioRef.current) {
        video.volume = 1;
        audioRef.current.gain.gain.value = 0;
      } else video.volume = 0;
      await video.play();
      fadeVolume(1, 1000);
    } catch (err) {
      console.warn('Não foi possível reproduzir o vídeo:', err);
    }
  };

  const unmuteWithFade = () => {
    const video = videoRef.current;
    if (!video) return;
    prepareAudio();
    video.muted = false;
    setIsMuted(false);
    fadeVolume(1, 1000);
  };

  // Keep native controls visible when paused, without reacting to hover.
  const isExpanded = hasStarted;

  // Sinaliza globalmente no document.body que o vídeo está ativo / sendo assistido
  useEffect(() => {
    if (isPlaying || isExpanded) {
      document.body.dataset.videoActive = 'true';
      if (isPlaying) {
        document.body.dataset.videoPlaying = 'true';
      }
      return () => {
        delete document.body.dataset.videoActive;
        delete document.body.dataset.videoPlaying;
      };
    } else {
      delete document.body.dataset.videoActive;
      delete document.body.dataset.videoPlaying;
    }
  }, [isPlaying, isExpanded]);

  const scrollTo = (target: string) => {
    if ((window as any).scrollToSection) {
      (window as any).scrollToSection(target);
      return;
    }
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;
    const navH = Math.ceil(document.querySelector('nav')?.getBoundingClientRect().height ?? 76);
    const top = target === '#hero' ? 0 : el.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={containerRef} className="hero-section snap-section relative min-h-[100svh] flex flex-col justify-between pt-14 sm:pt-16 lg:pt-[22px] pb-4 sm:pb-5 overflow-hidden bg-[#050c18]">
      {/* ===== Fundo minimalista da marca ===== */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: [
            'radial-gradient(ellipse 65% 42% at 50% -6%, rgba(255,255,255,0.045), transparent 70%)',
            'radial-gradient(ellipse 50% 42% at 12% 20%, rgba(0,240,255,0.05), transparent 70%)',
            'radial-gradient(ellipse 55% 58% at 50% 50%, rgba(147, 51, 234, 0.22), transparent 70%)',
            'radial-gradient(ellipse 46% 42% at 50% 50%, rgba(0, 240, 255, 0.055), transparent 65%)'
          ].join(', ')
        }}
      ></div>

      {/* Auroras lentas e sutis */}
      <div className="hero-aurora hero-aurora-cyan pointer-events-none" aria-hidden="true"></div>
      <div className="hero-aurora hero-aurora-purple pointer-events-none" aria-hidden="true"></div>

      {/* Grade técnica bem sutil */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 60% at 50% 50%, #000 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 50%, #000 30%, transparent 80%)'
        }}
        aria-hidden="true"
      ></div>

      {/* Fusão suave com a próxima seção */}
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-b from-transparent to-[#050c18]" aria-hidden="true"></div>

      <div className="hero-layout w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex-1 flex flex-col items-center justify-center gap-2.5 lg:gap-3 min-w-0">
        {/* Título + resumo ultra-direto posicionados logo acima do vídeo (abaixo da barra superior) */}
        <motion.div
          style={{ opacity }}
          className="hero-copy w-full text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="hero-title font-black font-tech text-white uppercase select-none text-center lg:leading-none"
          >
            <span>{tr("BAIXE")}</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-byte-cyan to-byte-purple">
              {tr("E EDITE")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            style={{ textWrap: 'balance' }}
            className="mx-auto mt-1.5 sm:mt-2 w-full max-w-[900px] text-[14px] sm:text-[16px] lg:text-[18.5px] leading-snug text-[#CBD5E1] px-2 lg:px-0"
          >
            {tr("Downloads 8K, Upscale 4K, Motion Tracker, 3D Studio e agentes de IA.")}{' '}
            <span className="font-semibold text-white">{tr("Sem mensalidades.")}</span>
          </motion.p>
        </motion.div>

        {/* Foco principal: Print centralizada do Byte Downloader (Vice Week) */}
        <motion.div
          className="hero-preview min-w-0 relative w-full mx-auto group"
          style={{ maxWidth: isMobile ? '100%' : `min(1560px, 94vw, max(320px, calc((100svh - ${SHOW_DEMO_VIDEO ? 294 : 310}px) * ${heroScreenshotAspect})))` }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
          {/* Container com a proporção original da captura, sem faixas laterais */}
          <div className="relative flex items-center justify-center aspect-video w-full" style={{ aspectRatio: SHOW_DEMO_VIDEO ? '16 / 9' : `${heroScreenshotSize.width} / ${heroScreenshotSize.height}` }}>
            {/* Brilho suave ambiente nas cores da print (radial-gradient puro sem blur-3xl custoso na GPU mobile) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 sm:-inset-20 z-10 rounded-full opacity-70 transition-opacity duration-700 group-hover:opacity-90"
              style={{
                background:
                  'radial-gradient(ellipse 62% 54% at 50% 48%, rgba(255, 92, 168, 0.22) 0%, rgba(147, 51, 234, 0.16) 42%, rgba(5, 12, 24, 0) 74%)',
              }}
            />
            <div
              style={{
                width: isExpanded ? (isMobile ? '100%' : 'min(110%, calc(100% + 2rem))') : '100%'
              }}
              className={`relative z-20 shrink-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 bg-[#050C16] transition-[width,border-color] duration-700 ease-out group-hover:border-white/25 ${
                isExpanded || !isHeroInView ? '' : 'hero-float-idle'
              }`}
            >
              <div
                onClick={!SHOW_DEMO_VIDEO ? openZoomViewer : undefined}
                role={!SHOW_DEMO_VIDEO ? 'button' : undefined}
                tabIndex={!SHOW_DEMO_VIDEO ? 0 : undefined}
                aria-label={!SHOW_DEMO_VIDEO ? tr('Ampliar imagem da interface do Byte Downloader') : undefined}
                onKeyDown={!SHOW_DEMO_VIDEO ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoomViewer(); } } : undefined}
                className={`relative bg-[#050C16] overflow-hidden ${SHOW_DEMO_VIDEO ? 'cursor-pointer' : 'cursor-zoom-in'} aspect-video w-full`}
                style={{ aspectRatio: SHOW_DEMO_VIDEO ? '16 / 9' : `${heroScreenshotSize.width} / ${heroScreenshotSize.height}` }}
              >
                {/* Fundo com última aba carregada para troca instantânea sem piscar preto */}
                {!SHOW_DEMO_VIDEO && lastHeroLoadedUrl && lastHeroLoadedUrl !== mainPreview && (
                  <img
                    src={lastHeroLoadedUrl}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-contain bg-[#050C16] pointer-events-none select-none"
                  />
                )}

                {/* Print completo da interface, exibida na proporção original */}
                <img
                  src={mainPreview}
                  alt={tr("Interface do Byte Downloader")}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  onLoad={() => setLastHeroLoadedUrl(mainPreview)}
                  className={`absolute inset-0 w-full h-full ${SHOW_DEMO_VIDEO ? 'object-cover' : 'object-contain'} bg-[#050C16] transition-opacity duration-200 ${
                    SHOW_DEMO_VIDEO && isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://placehold.co/1920x1080/050C16/00F0FF?text=Screenshot+Nao+Encontrada";
                  }}
                />

                {/* Hotspots reais invisíveis em cima dos botões da própria imagem (Baixar / Byte IA / Estúdio + sub-abas + modos internos) */}
                {!SHOW_DEMO_VIDEO && renderAppHotspots(false)}

                {!SHOW_DEMO_VIDEO && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openZoomViewer();
                    }}
                    aria-label={tr('Ampliar imagem da interface do Byte Downloader')}
                    className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 z-20 inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2 rounded-full bg-[#050C16]/85 hover:bg-byte-cyan hover:text-[#050C16] border border-white/20 hover:border-byte-cyan text-white text-xs sm:text-[13px] font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4 shrink-0" strokeWidth={2.1} />
                    <span>{tr("Dar zoom")}</span>
                  </button>
                )}

                {/* Vídeo do Byte Downloader com controls para seekbar e tela cheia */}
                {SHOW_DEMO_VIDEO && (
                <video
                  ref={videoRef}
                  src="/bd/hero-demo.mp4"
                  poster={mainPreview}
                  controls={isExpanded}
                  playsInline
                  muted={isMuted}
                  preload="metadata"
                  onPlay={() => {
                    prepareAudio();
                    setIsPlaying(true);
                    fadeVolume(1, 1000);
                    document.body.dataset.videoPlaying = 'true';
                  }}
                  onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                  onPause={() => {
                    cancelFade();
                    setIsPlaying(false);
                    delete document.body.dataset.videoPlaying;
                  }}
                  onEnded={() => {
                    setIsPlaying(false);
                    delete document.body.dataset.videoPlaying;
                  }}
                  aria-label={tr("Vídeo demonstrativo do Byte Downloader")}
                  className={`absolute inset-0 w-full h-full object-contain bg-black transition-opacity duration-300 ${
                    isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
                )}

                {SHOW_DEMO_VIDEO && !hasStarted && (
                  <button
                    type="button"
                    onClick={() => void playVideo()}
                    aria-label={tr("Vídeo demonstrativo do Byte Downloader")}
                    className="group/play absolute inset-0 z-20 flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-byte-cyan focus-visible:outline-offset-[-4px]"
                  >
                    <span className="sr-only">{tr("Clique para assistir")}</span>
                    <span className="pointer-events-none inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/55 bg-[#050C16]/40 text-white opacity-50 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-[2px] transition duration-300 group-hover/play:scale-105 group-hover/play:opacity-75">
                      <Play className="ml-1 h-7 w-7 sm:h-9 sm:w-9 fill-current" />
                    </span>
                  </button>
                )}

                {/* Botão pulsante para ativar som caso o navegador silencie o áudio inicial */}
                {SHOW_DEMO_VIDEO && isPlaying && isMuted && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      unmuteWithFade();
                    }}
                    aria-label={tr("Ativar som do vídeo")}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-byte-cyan text-byte-navy font-tech font-black text-xs uppercase"
                  >
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{tr("Ativar")}</span>
                  </button>
                )}

                {/* Indicador de som ativo */}
                {SHOW_DEMO_VIDEO && isPlaying && !isMuted && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const video = videoRef.current;
                      if (video) {
                        video.muted = true;
                        setIsMuted(true);
                      }
                    }}
                    aria-label={tr("Silenciar áudio")}
                    className="absolute top-3 right-3 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/20 text-white/80 hover:text-white text-[11px] font-tech font-black uppercase"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-byte-cyan" />
                    <span className="hidden sm:inline">{tr("Som ativo")}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          </motion.div>
        </motion.div>

        {/* Barra inferior organizada em 3 colunas a partir de lg (1024px+): minmax(max-content, 1fr) impede qualquer sobreposição com as laterais em todas as telas */}
        <div
          style={{
            maxWidth: isMobile
              ? '100%'
              : `min(1560px, 94vw, max(920px, calc((100svh - ${SHOW_DEMO_VIDEO ? 294 : 310}px) * ${heroScreenshotAspect})))`,
          }}
          className="w-full mx-auto mt-4 sm:mt-3.5 grid grid-cols-1 lg:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] items-center lg:items-start gap-3.5 lg:gap-3 xl:gap-4 2xl:gap-5"
        >
          {/* Esquerda: Windows 10/11 | macOS 13+ */}
          <div className="flex items-center justify-center lg:justify-start lg:pt-[10px] xl:pt-[12px] 2xl:pt-[14px] gap-2.5 xl:gap-3.5 2xl:gap-5 order-2 lg:order-1 text-white font-tech font-bold text-[12px] xl:text-[13px] 2xl:text-base tracking-[0.08em] xl:tracking-[0.1em] 2xl:tracking-[0.14em] whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 xl:gap-2 2xl:gap-2.5">
              <img
                src="/bd/windows-11.svg"
                alt="Windows 10/11"
                className="w-4 h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6 shrink-0 object-contain"
                loading="eager"
              />
              <span className="uppercase">{t.hero.badgeWin}</span>
            </span>
            <div className="h-6 xl:h-7 2xl:h-8 w-px bg-white/15 shrink-0"></div>
            <span className="inline-flex items-center gap-1.5 xl:gap-2 2xl:gap-2.5">
              <img
                src="/bd/macos.svg"
                alt="macOS 13+"
                className="w-4 h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6 shrink-0 object-contain -translate-y-[1px]"
                loading="eager"
              />
              <span>macOS 13+</span>
            </span>
          </div>

          {/* Centro: Dois botões lado a lado (CTA principal preenchido -> #pricing + botão secundário ghost/outline -> #features) + linha informativa abaixo */}
          <div className="flex flex-col items-center order-1 lg:order-2 min-w-0">
            <div className="flex flex-wrap items-center justify-center gap-2.5 xl:gap-3 2xl:gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('#pricing')}
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}
                className="group relative overflow-hidden inline-flex items-center justify-center h-[44px] xl:h-[48px] 2xl:h-[52px] px-5 sm:px-6 xl:px-7 2xl:px-8 rounded-full bg-[#00F0FF] hover:bg-[#33F4FF] text-[#050C16] font-black text-[13px] xl:text-[14.5px] 2xl:text-[15.5px] tracking-[0.07em] uppercase transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer border border-white/45 whitespace-nowrap"
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-full">
                  <div className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-btn-reflex pointer-events-none" />
                  <div className="btn-hover-sweep" />
                </div>
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/75 to-transparent pointer-events-none" />
                <span className="relative z-10 font-black">
                  {tr("QUERO USAR")}
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#features')}
                data-scroll-arrow="true"
                className="group/explore inline-flex items-center justify-center gap-1.5 h-[44px] xl:h-[48px] 2xl:h-[52px] px-4 sm:px-5 xl:px-6 2xl:px-7 rounded-full border-[1.5px] border-byte-cyan/45 hover:border-byte-cyan bg-byte-cyan/[0.06] hover:bg-byte-cyan/[0.15] text-white font-sans font-bold text-[12.5px] xl:text-[14px] 2xl:text-[15px] tracking-[0.06em] uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>{tr("EXPLORAR")}</span>
                <span
                  aria-hidden="true"
                  className="text-byte-cyan inline-block transition-transform duration-200 group-hover/explore:translate-y-0.5"
                >
                  ↓
                </span>
              </button>
            </div>

            <p
              data-creator-note="true"
              style={{ textWrap: 'balance' }}
              className="mt-2.5 xl:mt-3 max-w-[355px] sm:max-w-[440px] text-center text-[11px] xl:text-[12px] font-normal text-[#94A3B8] leading-snug"
            >
              {tr("Acesso imediato · Suporte no Discord/Email")}
            </p>
          </div>

          {/* Direita: Estrelas 5/5 + Garantia 7 dias */}
          <div className="flex items-center justify-center lg:justify-end lg:pt-[2px] xl:pt-[3px] 2xl:pt-[4px] gap-2.5 xl:gap-3.5 2xl:gap-6 order-3">
            <button
              type="button"
              onClick={() => scrollTo('#feedbacks')}
              aria-label={tr("Ver depoimentos reais, nota 5 de 5")}
              className="group/fb flex flex-col items-center lg:items-end cursor-pointer"
            >
              <span className="flex items-center gap-0.5 2xl:gap-1 leading-none" aria-hidden="true">
                <span className="mr-1 text-white font-tech font-black text-base xl:text-lg 2xl:text-2xl tracking-wider">5/5</span>
                {[...Array(5)].map((_, index) => (
                  <Star key={index} className="w-3 h-3 xl:w-3.5 xl:h-3.5 2xl:w-4.5 2xl:h-4.5 text-yellow-400 fill-yellow-400" />
                ))}
              </span>
              <span className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[12px] xl:text-[13px] 2xl:text-[15px] text-byte-cyan font-black tracking-[0.04em] leading-none">
                  352+
                </span>
                <span className="text-white/25 text-[10px] leading-none" aria-hidden="true">·</span>
                <span className="text-[9.5px] xl:text-[10px] 2xl:text-[11px] text-gray-300 group-hover/fb:text-byte-cyan underline underline-offset-4 decoration-white/30 group-hover/fb:decoration-byte-cyan font-tech uppercase tracking-[0.1em] font-bold transition-colors leading-none">
                  {tr("Feedback")}
                </span>
              </span>
            </button>
            <div className="h-6 xl:h-7 2xl:h-8 w-px bg-white/15 shrink-0"></div>
            <a
              href="https://hotmart.com/pt-br/marketplace/produtos/byte-downloader/S104243634I"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tr("Ver garantia blindada de 7 dias")}
              className="group/gt flex flex-col items-center lg:items-end cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="text-white font-black text-base xl:text-lg 2xl:text-2xl leading-none flex items-center gap-1 2xl:gap-1.5 whitespace-nowrap">
                {tr("7 dias")} <ShieldCheck className="w-3.5 h-3.5 xl:w-4 xl:h-4 2xl:w-5.5 2xl:h-5.5 text-green-400" />
              </span>
              <span className="text-[9.5px] xl:text-[10px] 2xl:text-[11px] text-gray-300 group-hover/gt:text-byte-cyan underline underline-offset-4 decoration-white/30 group-hover/gt:decoration-byte-cyan font-tech uppercase tracking-[0.1em] font-bold mt-1 transition-colors">{tr("Garantia")}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Modal tela cheia adaptável a qualquer formato + zoom (2 dedos, mouse, botões) e bloqueio total da página */}
      {isZoomOpen && (
        <div
          ref={zoomModalRef}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={tr('Visualizador com zoom da interface do Byte Downloader')}
          className="fixed inset-0 z-[140] w-[100vw] h-[100dvh] bg-[#030712] overflow-hidden select-none touch-none overscroll-none"
        >
          {/* Barra de controles de zoom: embaixo no celular e no canto superior direito no PC */}
          <div className="pointer-events-none absolute bottom-4 sm:bottom-auto sm:top-4 inset-x-3 sm:inset-x-5 z-30 flex justify-center sm:justify-end">
            <div className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-full bg-[#060E1F] border-2 border-white/25">
              <button
                type="button"
                onClick={() => applyZoomAtPoint(zoomRef.current - 0.5)}
                disabled={zoomLevel <= 1}
                aria-label={tr('Diminuir zoom')}
                title={tr('Diminuir zoom')}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/15 flex items-center justify-center text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Minus className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.6} />
              </button>

              <span className="min-w-[58px] sm:min-w-[68px] text-center text-sm sm:text-base font-tech font-extrabold text-white tracking-wide select-none">
                {Math.round(zoomLevel * 100)}%
              </span>

              <button
                type="button"
                onClick={() => applyZoomAtPoint(zoomRef.current + 0.5)}
                disabled={zoomLevel >= 5}
                aria-label={tr('Aumentar zoom')}
                title={tr('Aumentar zoom')}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-byte-cyan/20 hover:bg-byte-cyan border border-byte-cyan/60 flex items-center justify-center text-byte-cyan hover:text-[#050C16] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Plus className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.6} />
              </button>

              {zoomLevel > 1 && (
                <>
                  <span className="w-px h-7 bg-white/15 mx-0.5" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setZoomAndPan(1, 0, 0)}
                    aria-label={tr('Resetar zoom')}
                    title={tr('Resetar zoom')}
                    className="h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/15 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" strokeWidth={2.3} />
                    <span className="hidden sm:inline">{tr('Resetar')}</span>
                  </button>
                </>
              )}

              <span className="w-px h-7 bg-white/15 mx-0.5" aria-hidden="true" />

              <button
                type="button"
                onClick={closeZoomViewer}
                aria-label={tr('Fechar visualização')}
                title={tr('Fechar')}
                className="h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-[#FF0070]/20 hover:bg-[#FF0070] border border-[#FF0070]/60 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                <span className="hidden sm:inline">{tr('Fechar')}</span>
              </button>
            </div>
          </div>

          {/* Palco 100% tela cheia: ocupa o máximo de qualquer proporção (PC, ultrawide, tablet, celular) */}
          <div
            ref={zoomStageRef}
            onPointerDown={(e) => {
              if (e.pointerType === 'touch') return;
              if ((e.target as HTMLElement | null)?.closest('[data-hero-hotspot]')) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              panStartRef.current = {
                x: e.clientX,
                y: e.clientY,
                ox: panRef.current.x,
                oy: panRef.current.y,
                moved: false,
              };
              if (zoomRef.current > 1) setIsPanning(true);
            }}
            onPointerMove={(e) => {
              if (e.pointerType === 'touch') return;
              const start = panStartRef.current;
              if (!start) return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
                start.moved = true;
              }
              if (zoomRef.current > 1) {
                setZoomAndPan(zoomRef.current, start.ox + dx, start.oy + dy);
              }
            }}
            onPointerUp={(e) => {
              if (e.pointerType === 'touch') return;
              const start = panStartRef.current;
              panStartRef.current = null;
              setIsPanning(false);
              try {
                e.currentTarget.releasePointerCapture(e.pointerId);
              } catch {
                // ignore
              }
              if (start && !start.moved) {
                if (zoomRef.current > 1) setZoomAndPan(1, 0, 0);
                else applyZoomAtPoint(2.2, e.clientX, e.clientY);
              }
            }}
            onPointerCancel={(e) => {
              if (e.pointerType === 'touch') return;
              panStartRef.current = null;
              setIsPanning(false);
            }}
            className={`relative w-full h-full overflow-hidden touch-none flex items-center justify-center ${
              zoomLevel > 1 ? (isPanning ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
          >
            <div
              style={{
                width: `min(100vw, calc(100dvh * ${heroScreenshotAspect}))`,
                height: `min(100dvh, calc(100vw / ${heroScreenshotAspect}))`,
                transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${zoomLevel})`,
                transition: isPanning ? 'none' : 'transform 140ms ease-out',
                willChange: 'transform',
              }}
              className="relative shrink-0 select-none"
            >
              {lastHeroLoadedUrl && lastHeroLoadedUrl !== mainPreview && (
                <img
                  src={lastHeroLoadedUrl}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
                />
              )}
              <img
                ref={zoomImgRef}
                src={mainPreview}
                alt={tr("Interface do Byte Downloader")}
                draggable={false}
                onLoad={() => {
                  setLastHeroLoadedUrl(mainPreview);
                  setZoomAndPan(zoomRef.current, panRef.current.x, panRef.current.y);
                }}
                className="relative w-full h-full object-contain pointer-events-none select-none"
              />
              {!SHOW_DEMO_VIDEO && renderAppHotspots(true)}
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-[82px] sm:bottom-4 inset-x-3 z-30 flex justify-center">
            <p className="px-3.5 py-1.5 rounded-full bg-[#050C16]/85 border border-white/10 text-[11px] sm:text-xs text-gray-200 text-center">
              {zoomLevel > 1
                ? tr('Arraste para os lados para ler os detalhes · Clique para voltar ao normal')
                : tr('Clique na imagem, use + ou faça pinça para dar zoom e arrastar')}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
