"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES = 271;

const SECTIONS = [
  {
    pill: "01 / EXPERIENCE",
    line1: "Something worth",
    line2: "watching, in",
    line3: "motion.",
    copy: "Every frame responds seamlessly to your journey down the page, turning interaction into a tactile filmic experience.",
  },
  {
    pill: "02 / DYNAMICS",
    line1: "Smooth scroll.",
    line2: "Scrubbed video.",
    line3: "Pinned reveals.",
    copy: "Synchronized inertial physics guarantee that typography and imagery stay locked in mathematical harmony.",
  },
  {
    pill: "03 / IMMERSION",
    line1: "Built to",
    line2: "make people",
    line3: "stay.",
    copy: "Elevate high-impact visual storytelling to immerse your audience from the very first micro-interaction.",
  },
];

/**
 * Background fill color sampled from frame edges (warm dark).
 * Matches the frame background so letterbox bars are invisible.
 */
const BG_R = 14;
const BG_G = 12;
const BG_B = 10;

function fillBg(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = `rgb(${BG_R},${BG_G},${BG_B})`;
  ctx.fillRect(0, 0, w, h);
}

/**
 * CONTAIN mode — fits the FULL image inside the canvas with NO cropping.
 */
function drawImageContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number
) {
  const imgW = img.naturalWidth || 1920;
  const imgH = img.naturalHeight || 1080;
  const scale = Math.min(canvasW / imgW, canvasH / imgH);
  const w = imgW * scale;
  const h = imgH * scale;
  const x = (canvasW - w) / 2;
  const y = (canvasH - h) / 2;
  ctx.drawImage(img, x, y, w, h);
}

function KineticText({ progressRef }: { progressRef: React.RefObject<number> }) {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let rafId: number;

    const animate = () => {
      const progress = progressRef.current ?? 0;
      const scrollOffset = 2 * progress;
      const vh = window.innerHeight;

      sectionRefs.current.forEach((el, i) => {
        if (!el) return;
        const offset = i - scrollOffset;
        const translateY = 0.82 * offset * vh;
        const translateZ = -(0.3 * Math.abs(offset)) * vh;
        const rotateX = -(58 * offset);

        el.style.transform = `perspective(900px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg)`;
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [progressRef]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {SECTIONS.map((section, i) => {
        const initialTransform = `perspective(900px) translateY(${82 * i}vh) translateZ(${-30 * Math.abs(i)}vh) rotateX(${-58 * i}deg)`;
        return (
          <div
            key={i}
            className="absolute left-6 sm:left-12 md:left-20 lg:left-24 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <div
              ref={(el) => {
                sectionRefs.current[i] = el;
              }}
              style={{
                transform: initialTransform,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                willChange: "transform",
                transformOrigin: "50% 50%",
              }}
              className="flex flex-col select-none"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md border border-white/10 text-neutral-300 w-fit mb-5 shadow-lg shadow-black/40">
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                <span>{section.pill}</span>
              </div>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-sans font-semibold tracking-tight leading-[0.95] text-white flex flex-col drop-shadow-2xl">
                <span className="block">{section.line1}</span>
                <span className="block">{section.line2}</span>
                <span className="block font-serif italic font-normal text-white/95 mt-1">
                  {section.line3}
                </span>
              </h2>

              <p className="text-white/70 text-base sm:text-lg leading-relaxed mt-6 max-w-[28rem] font-sans font-normal drop-shadow-md">
                {section.copy}
              </p>
            </div>
          </div>
        );
      })}


    </div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const firstFrameLoaded = useRef(false);
  const isVisible = useRef(true);
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [isMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 768px)").matches;
  });

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }
    }
  }, []);

  const getFrame = useCallback(
    (index: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      const clamped = Math.max(0, Math.min(index, TOTAL_FRAMES - 1));
      if (frames[clamped] && frames[clamped].complete && frames[clamped].naturalWidth > 0) {
        return frames[clamped];
      }
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const before = frames[clamped - offset];
        if (before && before.complete && before.naturalWidth > 0) return before;
        const after = frames[clamped + offset];
        if (after && after.complete && after.naturalWidth > 0) return after;
      }
      return null;
    },
    []
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isMobile || reducedMotion) return;

    // Preload all 271 frames
    const frames: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      const frameNum = String(i + 1).padStart(3, "0");
      img.src = `/hero/frames/ezgif-frame-${frameNum}.jpg`;

      if (i === 0) {
        const onFirstLoad = () => {
          if (!firstFrameLoaded.current) {
            firstFrameLoaded.current = true;
            resizeCanvas();
            const canvas = canvasRef.current;
            if (canvas) {
              const ctx = canvas.getContext("2d");
              if (ctx) {
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";
                fillBg(ctx, canvas.width, canvas.height);
                drawImageContain(ctx, img, canvas.width, canvas.height);
              }
            }
            setTimeout(() => setReady(true), 0);
          }
        };
        img.onload = onFirstLoad;
        if (img.complete && img.naturalWidth > 0) onFirstLoad();
      }

      frames.push(img);
    }
    framesRef.current = frames;

    // Mouse tracking for 3D parallax
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x =
        (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseRef.current.y =
        (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => resizeCanvas();
    window.addEventListener("resize", handleResize);

    // Visibility observer — pause rendering when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        isVisible.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    // ─── Main render loop ───
    let smoothProgress = 0;
    let rafId: number;

    const animate = () => {
      if (isVisible.current && containerRef.current && canvasRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const scrollHeight = rect.height - window.innerHeight;
        const rawProgress =
          scrollHeight > 0
            ? Math.min(1, Math.max(0, -rect.top / scrollHeight))
            : 0;

        // SUPER RAPID — snap to target almost instantly
        smoothProgress += (rawProgress - smoothProgress) * 0.5;
        if (Math.abs(rawProgress - smoothProgress) < 0.0003) {
          smoothProgress = rawProgress;
        }

        progressRef.current = smoothProgress;

        // ─── Frame-scrubbed canvas rendering ───
        const canvas = canvasRef.current;
        if (framesRef.current.length === TOTAL_FRAMES) {
          resizeCanvas();
          const ctx = canvas.getContext("2d");
          if (ctx) {
            const frameFloat = smoothProgress * (TOTAL_FRAMES - 1);
            const frameIndex = Math.min(
              Math.floor(frameFloat),
              TOTAL_FRAMES - 1
            );
            const nextIndex = Math.min(frameIndex + 1, TOTAL_FRAMES - 1);
            const frameAlpha = frameFloat - frameIndex;

            const currentFrame = getFrame(frameIndex);
            const nextFrame =
              frameAlpha > 0.001 && nextIndex !== frameIndex
                ? getFrame(nextIndex)
                : null;

            if (currentFrame) {
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = "high";
              fillBg(ctx, canvas.width, canvas.height);
              ctx.globalAlpha = 1;
              drawImageContain(ctx, currentFrame, canvas.width, canvas.height);

              // Cross-fade for buttery smooth transitions between frames
              if (
                nextFrame &&
                frameAlpha > 0.001 &&
                nextFrame !== currentFrame
              ) {
                ctx.globalAlpha = frameAlpha;
                drawImageContain(ctx, nextFrame, canvas.width, canvas.height);
                ctx.globalAlpha = 1;
              }
            }
          }
        }

        // ─── 3D mouse parallax ───
        smoothMouse.current.x +=
          (mouseRef.current.x - smoothMouse.current.x) * 0.08;
        smoothMouse.current.y +=
          (mouseRef.current.y - smoothMouse.current.y) * 0.08;

        const parallaxStrength = Math.max(0, 1 - smoothProgress / 6);
        if (imageWrapperRef.current && parallaxStrength > 0.0001) {
          const rx = -(2.2 * smoothMouse.current.y) * parallaxStrength;
          const ry = 2.2 * smoothMouse.current.x * parallaxStrength;
          const tx = -(8 * smoothMouse.current.x) * parallaxStrength;
          const ty = -(8 * smoothMouse.current.y) * parallaxStrength;
          const s = 1 + 0.05 * parallaxStrength;
          imageWrapperRef.current.style.transform = `perspective(1400px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
        } else if (imageWrapperRef.current) {
          imageWrapperRef.current.style.transform = "none";
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, [getFrame, resizeCanvas, isMobile]);

  // Mobile fallback — static first frame
  if (isMobile) {
    return (
      <section
        className="relative w-full h-[100svh] overflow-hidden flex items-center"
        id="home"
      >
        <img
          src="/hero/frames/ezgif-frame-001.jpg"
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-contain"
        />
        <div className="absolute inset-y-0 left-0 w-full md:w-2/3 pointer-events-none z-10 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute top-0 inset-x-0 h-36 pointer-events-none z-10 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />

        <div className="relative z-20 px-6 sm:px-12 flex flex-col max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md border border-white/10 text-neutral-300 w-fit mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
            <span>01 / EXPERIENCE</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-sans font-semibold tracking-tight leading-[0.95] text-white flex flex-col">
            <span>Something worth</span>
            <span>watching, in</span>
            <span className="font-serif italic font-normal text-white/95 mt-1">
              motion.
            </span>
          </h1>
          <p className="text-white/70 text-base leading-relaxed mt-6 max-w-[28rem]">
            Every frame responds seamlessly to your journey down the page,
            turning interaction into a tactile filmic experience.
          </p>
        </div>
      </section>
    );
  }

  // Desktop: full cinematic scroll-scrubbed experience
  return (
    <div
      ref={containerRef}
      className="relative w-full h-[600vh]"
      id="home"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Canvas with 3D parallax — contain mode, zero crop */}
        <div
          ref={imageWrapperRef}
          className="w-full h-full relative will-change-transform"
          style={{
            transform:
              "perspective(1400px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px) scale(1.05)",
          }}
        >
          <canvas
            ref={canvasRef}
            style={{ opacity: ready ? 1 : 0 }}
            className="w-full h-full block transition-opacity duration-500 ease-out"
          />
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-y-0 left-0 w-2/3 pointer-events-none z-10 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/2 pointer-events-none z-10 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />
        <div className="absolute top-0 inset-x-0 h-36 pointer-events-none z-10 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />

        {/* Kinetic text sections */}
        <KineticText progressRef={progressRef} />
      </div>
    </div>
  );
}
