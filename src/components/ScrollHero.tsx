import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ScrollHeroProps {
  frameCount: number;
}

const INITIAL_BATCH = 50;
const BATCH_SIZE = 20;
const BATCH_DELAY = 32;

function detectMobile(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 768px)').matches || /Mobi|Android/i.test(navigator.userAgent);
}

export default function ScrollHero({ frameCount }: ScrollHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>([]);
  const loadedRef = useRef<boolean[]>([]);

  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // RAF / scroll state
  const tickingRef = useRef(false);
  const currentFrameRef = useRef(-1);
  const lastUpdateRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  // Canvas dimension cache
  const canvasDimsRef = useRef({ w: 0, h: 0, dpr: 1 });
  const isMobileRef = useRef(false);
  const effectiveFrameCountRef = useRef(frameCount);

  // Overlay refs
  const logoRef = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const stage3TextRef = useRef<HTMLDivElement>(null);
  const stage4ContentRef = useRef<HTMLDivElement>(null);
  const stage5Ref = useRef<HTMLDivElement>(null);

  // ── Canvas resize (only on window resize, not per frame) ──────────────────
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvasDimsRef.current = { w: w * dpr, h: h * dpr, dpr };
    currentFrameRef.current = -1;
  }, []);

  // ── Find closest loaded frame ─────────────────────────────────────────────
  const getClosestLoadedFrame = useCallback((targetIndex: number) => {
    if (loadedRef.current[targetIndex]) return targetIndex;
    let offset = 1;
    const ef = effectiveFrameCountRef.current;
    while (offset < 20) {
      if (targetIndex + offset < ef && loadedRef.current[targetIndex + offset]) return targetIndex + offset;
      if (targetIndex - offset >= 0 && loadedRef.current[targetIndex - offset]) return targetIndex - offset;
      offset++;
    }
    return -1;
  }, []);

  // ── Draw frame (only when index changes) ──────────────────────────────────
  const drawFrame = useCallback((index: number) => {
    const targetIndex = getClosestLoadedFrame(index);
    if (targetIndex === -1 || targetIndex === currentFrameRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    const img = framesRef.current[targetIndex];
    if (!canvas || !ctx || !img) return;

    currentFrameRef.current = targetIndex;

    const { w: cw, h: ch } = canvasDimsRef.current;
    const iw = (img as any).width || (img as HTMLImageElement).naturalWidth;
    const ih = (img as any).height || (img as HTMLImageElement).naturalHeight;
    if (!iw || !ih) return;

    const imgRatio = iw / ih;
    const canvasRatio = cw / ch;

    let drawW: number, drawH: number;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // ── Frame index from progress ──────────────────────────────────────────────
  const getFrameIndex = useCallback((progress: number): number => {
    const ef = effectiveFrameCountRef.current;
    const raw = Math.floor(progress * (ef - 1));
    return Math.min(Math.max(raw, 0), ef - 1);
  }, []);

  // ── Overlay updates (direct DOM, no React re-render) ──────────────────────
  const updateOverlays = useCallback((progress: number) => {
    // Stage 1: Logo (0% to 10%)
    if (logoRef.current) {
      const opacity = progress < 0.08 ? 1 : Math.max(0, 1 - (progress - 0.08) / 0.04);
      logoRef.current.style.opacity = String(opacity);
      logoRef.current.style.transform = `scale(${1 + progress * 0.1})`;
      logoRef.current.style.display = opacity <= 0 ? 'none' : 'flex';
    }

    // Stage 2: Tech Specs (15% to 35%)
    if (stage2Ref.current) {
      let opacity = 0;
      if (progress >= 0.12 && progress < 0.22) opacity = (progress - 0.12) / 0.1;
      else if (progress >= 0.22 && progress < 0.35) opacity = 1;
      else if (progress >= 0.35 && progress < 0.45) opacity = 1 - (progress - 0.35) / 0.1;
      stage2Ref.current.style.opacity = String(Math.max(0, Math.min(1, opacity)));
      stage2Ref.current.style.display = opacity <= 0 ? 'none' : 'flex';
    }

    // Stage 3: Detailing Text (50% to 65%)
    if (stage3TextRef.current) {
      let opacity = 0;
      if (progress >= 0.48 && progress < 0.58) opacity = (progress - 0.48) / 0.1;
      else if (progress >= 0.58 && progress < 0.68) opacity = 1;
      else if (progress >= 0.68 && progress < 0.78) opacity = 1 - (progress - 0.68) / 0.1;
      stage3TextRef.current.style.opacity = String(Math.max(0, Math.min(1, opacity)));
      stage3TextRef.current.style.display = opacity <= 0 ? 'none' : 'flex';
    }

    // Stage 4: Gloss Shot (80% to 92%)
    if (stage4ContentRef.current) {
      let opacity = 0;
      if (progress >= 0.80 && progress < 0.87) opacity = (progress - 0.80) / 0.07;
      else if (progress >= 0.87 && progress < 0.93) opacity = 1;
      else if (progress >= 0.93 && progress < 0.97) opacity = 1 - (progress - 0.93) / 0.04;
      stage4ContentRef.current.style.opacity = String(Math.max(0, Math.min(1, opacity)));
      stage4ContentRef.current.style.display = opacity <= 0 ? 'none' : 'flex';
    }

    // Stage 5: Final CTA (97% to 100%)
    if (stage5Ref.current) {
      const opacity = progress < 0.97 ? 0 : Math.min(1, (progress - 0.97) / 0.03);
      stage5Ref.current.style.opacity = String(opacity);
      stage5Ref.current.style.display = opacity <= 0 ? 'none' : 'flex';
    }
  }, []);

  // ── Scroll handler ────────────────────────────────────────────────────────
  const handleScroll = useCallback(() => {
    if (tickingRef.current || !containerRef.current) return;
    tickingRef.current = true;

    rafRef.current = requestAnimationFrame(() => {
      const section = containerRef.current;
      if (!section) { tickingRef.current = false; return; }

      const rect = section.getBoundingClientRect();
      const scrollableHeight = section.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollableHeight));
      const smoothProgress = Math.pow(progress, 0.9);
      const index = getFrameIndex(smoothProgress);
      drawFrame(index);
      updateOverlays(progress);

      tickingRef.current = false;
    });
  }, [drawFrame, getFrameIndex, updateOverlays]);

  // ── Progressive image loading ─────────────────────────────────────────────
  useEffect(() => {
    isMobileRef.current = detectMobile();
    const ef = isMobileRef.current ? 503 : 403;
    effectiveFrameCountRef.current = ef;

    framesRef.current = new Array(ef).fill(null);
    loadedRef.current = new Array(ef).fill(false);

    let loadedCount = 0;
    let initialDone = false;

    async function loadImage(i: number) {
      const img = new Image();
      img.decoding = 'async';
      const folder = isMobileRef.current ? 'mobile-frame' : 'desktop-frame';
      img.src = `/${folder}/frame_${String(i + 1).padStart(4, '0')}.webp`;

      try {
        await img.decode();
        
        let finalImage: ImageBitmap | HTMLImageElement = img;
        if (typeof window.createImageBitmap === 'function') {
          try {
            finalImage = await createImageBitmap(img);
          } catch (e) {
            console.warn('createImageBitmap failed, falling back to Image', e);
          }
        }

        framesRef.current[i] = finalImage;
        loadedRef.current[i] = true;
        loadedCount++;
        setLoadProgress(loadedCount / ef);

        if (loadedCount === ef && !initialDone) {
          initialDone = true;
          setLoaded(true);
          drawFrame(0);
        }
      } catch (err) {
        console.error('Failed to load frame', i, err);
        loadedCount++;
        if (loadedCount === ef && !initialDone) {
          initialDone = true;
          setLoaded(true);
        }
      }
    }

    const firstBatch = Math.min(INITIAL_BATCH, ef);
    for (let i = 0; i < firstBatch; i++) loadImage(i);

    if (ef > firstBatch) {
      let cursor = firstBatch;
      function scheduleNextBatch() {
        if (cursor >= ef) return;
        const end = Math.min(cursor + BATCH_SIZE, ef);
        for (let i = cursor; i < end; i++) loadImage(i);
        cursor = end;
        setTimeout(scheduleNextBatch, BATCH_DELAY);
      }
      setTimeout(scheduleNextBatch, BATCH_DELAY);
    }

    return () => {
      framesRef.current = [];
      loadedRef.current = [];
    };
  }, [frameCount, drawFrame]);

  // ── Canvas setup + event listeners ───────────────────────────────────────
  useEffect(() => {
    resizeCanvas();

    const onResize = () => {
      resizeCanvas();
      handleScroll();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll, resizeCanvas]);

  useEffect(() => {
    if (loaded) drawFrame(0);
  }, [loaded, drawFrame]);

  return (
    <div ref={containerRef} className="relative h-[4000vh]">
      {/* Loading Screen */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="w-16 h-16 border-t-2 border-white rounded-full animate-spin mb-8" />
            <h2 className="text-xl font-medium tracking-widest uppercase mb-2">Initializing Experience</h2>
            <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: `${loadProgress * 100}%` }}
              />
            </div>
            <p className="mt-4 text-xs opacity-40 uppercase tracking-widest font-mono">
              FIT3 HIGH PRECISION RENDERING
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas ref={canvasRef} className="hero-canvas" />

        {/* STAGE 1: LOGO */}

        {/* ────────────────────────────────────────────────────────────────────
            STAGE 2: TECH SPECS
            Mobile  → centred, bottom-anchored, compact text
            Desktop → original bottom-left absolute
        ──────────────────────────────────────────────────────────────────── */}
        <div
          ref={stage2Ref}
          className="absolute inset-0 flex items-end justify-center md:items-center md:justify-start
                     pb-16 px-6 md:pb-0 md:px-24 pointer-events-none opacity-0"
        >
          {/* Mobile */}
          <div className="flex flex-col items-center text-center md:hidden max-w-xs">
            <div className="h-px w-14 bg-white/30 mb-4" />
            <h3 className="text-[9px] font-mono tracking-widest text-white/50 uppercase mb-2">Core Technology</h3>
            <h2 className="text-3xl text-sharp mb-3 leading-snug">Advanced <br />Decontamination</h2>
            <p className="text-white/55 text-[13px] leading-relaxed font-light">
              pH-balanced high-foaming agents and iron decontamination for a sterile surface before any mechanical contact.
            </p>
          </div>

          {/* Desktop — original untouched */}
          <div className="hidden md:block max-w-md text-left md:absolute md:bottom-20 md:left-20">
            <div className="h-px w-24 bg-white/30 mb-8" />
            <h3 className="text-sm font-mono tracking-widest text-white/50 uppercase mb-4">Core Technology</h3>
            <h2 className="text-5xl md:text-7xl text-sharp mb-6">Advanced <br />Decontamination</h2>
            <p className="text-white/60 leading-relaxed font-light">
              Utilizing pH-balanced high-foaming agents and iron decontamination techniques to ensure a sterile surface before any mechanical contact.
            </p>
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────────────────
            STAGE 3: DETAILING TEXT
            Mobile  → smaller text, positioned a bit higher
            Desktop → original
        ──────────────────────────────────────────────────────────────────── */}
        <div
          ref={stage3TextRef}
          className="absolute inset-x-0 bottom-[20%] md:bottom-1/4
                     flex flex-col items-center justify-center px-6 text-center opacity-0 pointer-events-none"
        >
          {/* Mobile */}
          <div className="flex flex-col items-center md:hidden max-w-[290px]">
            <h2 className="text-[1.65rem] text-sharp mb-3 leading-snug">Premium Car Wash <br />& Detailing</h2>
            <p className="text-[13px] opacity-65 leading-relaxed">
              Precision cleaning, ceramic coating, and full restoration engineered for the elite.
              Every surface perfected, every detail mastered.
            </p>
          </div>

          {/* Desktop — original untouched */}
          <div className="hidden md:block max-w-xl">
            <h2 className="text-4xl md:text-6xl text-sharp mb-6">Premium Car Wash <br />& Detailing</h2>
            <p className="text-lg opacity-70 leading-relaxed text-balance">
              Precision cleaning, ceramic coating, and full restoration engineered for the elite.
              Every surface perfected, every detail mastered.
            </p>
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────────────────
            STAGE 4: GLOSS SHOT
            Mobile  → compact, slightly higher on screen
            Desktop → original
        ──────────────────────────────────────────────────────────────────── */}
        <div
          ref={stage4ContentRef}
          className="absolute inset-x-0 bottom-[24%] md:bottom-1/3
                     flex flex-col items-center justify-center px-6 text-center opacity-0 pointer-events-none"
        >
          {/* Mobile */}
          <div className="flex flex-col items-center md:hidden">
            <div className="h-px w-16 bg-white/40 mb-5" />
            <h2 className="text-5xl text-sharp mb-2 italic tracking-tighter drop-shadow-2xl">Perfected</h2>
            <p className="text-[9px] uppercase tracking-[0.6em] text-white/45 font-mono">Core Preservation Engine</p>
            <div className="mt-5 flex gap-3 text-[7px] font-mono tracking-[0.3em] opacity-35">
              <span>SCANNED</span><span>•</span><span>VERIFIED</span><span>•</span><span>ARCHIVED</span>
            </div>
          </div>

          {/* Desktop — original untouched */}
          <div className="hidden md:flex md:flex-col md:items-center">
            <div className="h-px w-32 bg-white/40 mb-12" />
            <h2 className="text-6xl md:text-8xl text-sharp mb-4 italic tracking-tighter shadow-black drop-shadow-2xl">Perfected</h2>
            <p className="text-cinematic uppercase tracking-[1em] text-white/50">Core Preservation Engine</p>
            <div className="mt-12 flex gap-4 text-[8px] font-mono tracking-[0.4em] opacity-40">
              <span>SCANNED</span><span>•</span><span>VERIFIED</span><span>•</span><span>ARCHIVED</span>
            </div>
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────────────────
            STAGE 5: FINAL CTA
            Mobile  → stacked vertically, logo below "Experience", 2×2 stats
            Desktop → original row layout
        ──────────────────────────────────────────────────────────────────── */}
        <div
          ref={stage5Ref}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center bg-black/60 opacity-0"
        >

          {/* ── MOBILE ── */}
          <div className="flex flex-col items-center justify-center md:hidden w-full">

            {/* "Experience" */}
            <span className="text-[2.5rem] leading-none tracking-tight text-sharp font-bold">
              Experience
            </span>

            {/* Logo — sits flush below the text */}
            <img
              src="/fit3-logo.PNG"
              alt="FIT3"
              className="h-18 w-auto object-contain -mt-1"
              referrerPolicy="no-referrer"
            />

            {/* Subtle divider */}
            <div className="h-px w-16 bg-white/20 mt-2 mb-5" />

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="button-premium shadow-glow text-[11px] tracking-widest px-7 py-3"
            >
              Schedule Your Visit
            </motion.button>

            {/* Stats 2×2 */}
            <div className="grid grid-cols-2 gap-x-12 gap-y-5 border-t border-white/10 pt-6 mt-7 w-full max-w-[240px]">
              <div>
                <div className="text-white font-bold text-lg">99.9%</div>
                <div className="text-[8px] tracking-widest text-white/40 uppercase mt-0.5">Purity Level</div>
              </div>
              <div>
                <div className="text-white font-bold text-lg">10H</div>
                <div className="text-[8px] tracking-widest text-white/40 uppercase mt-0.5">Coating Grade</div>
              </div>
              <div>
                <div className="text-white font-bold text-lg">Elite</div>
                <div className="text-[8px] tracking-widest text-white/40 uppercase mt-0.5">Client Tier</div>
              </div>
              <div>
                <div className="text-white font-bold text-lg">0.01mm</div>
                <div className="text-[8px] tracking-widest text-white/40 uppercase mt-0.5">Tolerance</div>
              </div>
            </div>
          </div>

          {/* ── DESKTOP — original untouched ── */}
          <div className="hidden md:flex md:flex-col md:items-center md:justify-center">

            <div className="flex items-center justify-center gap-2 md:gap-3">
              <span className="text-4xl md:text-8xl text-sharp font-bold leading-none tracking-tight">
                Experience
              </span>
              <img
                src="/fit3-logo.PNG"
                alt="FIT3"
                className="h-20 md:h-40 xl:h-50 2xl:h-[28rem] w-auto object-contain -ml-2 md:-ml-4"
                referrerPolicy="no-referrer"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="button-premium shadow-glow mt-6 md:mt-8"
            >
              Schedule Your Visit
            </motion.button>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-24 text-center border-t border-white/10 pt-8 mt-10">
              <div>
                <div className="text-white font-bold text-2xl">99.9%</div>
                <div className="text-[10px] tracking-widest text-white/40 uppercase mt-1">Purity Level</div>
              </div>
              <div>
                <div className="text-white font-bold text-2xl">10H</div>
                <div className="text-[10px] tracking-widest text-white/40 uppercase mt-1">Coating Grade</div>
              </div>
              <div>
                <div className="text-white font-bold text-2xl">Elite</div>
                <div className="text-[10px] tracking-widest text-white/40 uppercase mt-1">Client Tier</div>
              </div>
              <div>
                <div className="text-white font-bold text-2xl">0.01mm</div>
                <div className="text-[10px] tracking-widest text-white/40 uppercase mt-1">Tolerance</div>
              </div>
            </div>
          </div>

          {/* Bottom label — both views */}
          <div className="absolute bottom-6 md:bottom-12 inset-x-0 flex justify-center gap-5 md:gap-12 text-[7px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] text-white/20 uppercase">
            <div>EST. 2024</div>
            <div>STAINLESS QUALITY</div>
            <div>ELITE SPEC</div>
          </div>

        </div>
      </div>
    </div>
  );
}