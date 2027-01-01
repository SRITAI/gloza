import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import type { LocationOption } from '../types';

interface GlowzaSplashProps {
  location: LocationOption;
  headerPinRef: React.RefObject<HTMLDivElement | null>;
  onComplete: () => void;
}

/**
 * Mirrors the exact Urban Company opening splash choreography for Glowza:
 * 1) Full black stage -> Yellow rounded square with uploaded Glowza power glyph
 * 2) Square glides upward, morphs into a circle & fades out
 * 3) Solar location pin drops onto ground dot with concentric radar pulse rings
 * 4) "Doorstep solar care at" + bold locality text slides up
 * 5) Pin flies smoothly into the real top-left header location slot & stage fades out
 */
export function GlowzaSplash({ location, headerPinRef, onComplete }: GlowzaSplashProps) {
  const [phase, setPhase] = useState<'active' | 'flying' | 'fading'>('active');
  const [flyTransform, setFlyTransform] = useState<string>('translate(-50%, -74%) scale(1)');
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => setPhase('fading'), 650);
      const t2 = window.setTimeout(finish, 950);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(t2);
      };
    }

    const flyTimer = window.setTimeout(() => {
      // Calculate exact delta from splash pin center to header location pin
      const targetEl = headerPinRef.current;
      const pinEl = pinWrapperRef.current;
      if (targetEl && pinEl) {
        const pr = pinEl.getBoundingClientRect();
        const tr = targetEl.getBoundingClientRect();
        const dx = tr.left + tr.width / 2 - (pr.left + pr.width / 2);
        const dy = tr.top + tr.height / 2 - (pr.top + pr.height / 2);
        setFlyTransform(`translate(calc(-50% + ${dx}px), calc(-74% + ${dy}px)) scale(0.32)`);
      } else {
        setFlyTransform('translate(-42vw, -44vh) scale(0.32)');
      }
      setPhase('flying');
    }, 2350);

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 2680);

    const endTimer = window.setTimeout(() => {
      finish();
    }, 3060);

    return () => {
      window.clearTimeout(flyTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(endTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="status"
      aria-label="Loading Glowza Solar Care"
      className="fixed inset-0 z-[9999] overflow-hidden bg-black transition-opacity duration-350 ease-out"
      style={{
        opacity: phase === 'fading' ? 0 : 1,
        pointerEvents: phase === 'fading' ? 'none' : 'auto',
      }}
    >
      {/* Subtle skip button for repeat visits */}
      <button
        type="button"
        onClick={finish}
        className="absolute right-5 top-5 z-20 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70 backdrop-blur transition hover:border-white/30 hover:bg-white/10 hover:text-white"
      >
        Skip
      </button>

      {/* Ambient subtle yellow glow behind pin stage */}
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(255,236,0,0.5) 0%, rgba(255,236,0,0) 70%)',
          opacity: phase === 'active' ? 0.28 : 0,
        }}
      />

      {/* PHASE 1: Rounded Yellow Square Logo Mark (exact uploaded GLOWZA power icon) */}
      <div
        className="gz-square-anim absolute left-1/2 top-[46%] flex h-[116px] w-[116px] items-center justify-center overflow-hidden bg-[#FFEC00] shadow-[0_0_60px_rgba(255,236,0,0.3)]"
        aria-hidden="true"
      >
        <img
          src="/images/glowza-icon.png"
          alt=""
          className="gz-glyph-anim h-[92px] w-[92px] object-contain"
        />
      </div>

      {/* Brief crisp wordmark flash beneath square during Phase 1 */}
      <div
        className="gz-wordmark-anim pointer-events-none absolute left-1/2 top-[59%]"
        aria-hidden="true"
      >
        <img
          src="/images/glowza-logo-transparent.png"
          alt="Glowza"
          className="h-7 w-auto object-contain opacity-95"
        />
      </div>

      {/* PHASE 2: Concentric Solar Radar Rings + Ground Dot */}
      <div
        className="pointer-events-none absolute left-1/2 top-[47%] transition-opacity duration-150"
        style={{ opacity: phase === 'active' ? 1 : 0 }}
        aria-hidden="true"
      >
        <div className="gz-ring-1 absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-[#FFEC00]/70" />
        <div className="gz-ring-2 absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-[#FFEC00]/55" />
        <div className="gz-dot-pop absolute left-1/2 top-1/2 h-3.5 w-3.5 rounded-full bg-[#FFEC00] shadow-[0_0_16px_rgba(255,236,0,0.9)]" />
      </div>

      {/* PHASE 2 -> PHASE 3: Dropping & Flying Location Pin */}
      <div
        ref={pinWrapperRef}
        className={`pointer-events-none absolute left-1/2 top-[47%] ${
          phase === 'active' ? 'gz-pin-drop' : ''
        }`}
        style={
          phase !== 'active'
            ? {
                transform: flyTransform,
                opacity: phase === 'fading' ? 0 : 1,
                transition: 'transform 340ms cubic-bezier(0.32, 0, 0.2, 1), opacity 220ms ease',
              }
            : undefined
        }
        aria-hidden="true"
      >
        <div className="relative flex h-16 w-16 items-center justify-center">
          <MapPin
            className="h-16 w-16 text-[#FFEC00] drop-shadow-[0_10px_28px_rgba(255,236,0,0.45)]"
            fill="#FFEC00"
            stroke="#0F0F0F"
            strokeWidth={1.6}
          />
          <img
            src="/images/glowza-icon.png"
            alt=""
            className="absolute top-[13px] h-6 w-6 rounded-full object-cover"
          />
        </div>
      </div>

      {/* PHASE 2: Locality Text Reveal */}
      <div
        className="gz-text-slide pointer-events-none absolute left-1/2 top-[56%] w-[min(92vw,420px)] text-center transition-opacity duration-200"
        style={{ opacity: phase === 'active' ? 1 : 0 }}
      >
        <p className="text-sm font-semibold tracking-wide text-[#1AB53A]">
          Doorstep solar care at
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {location.area}
        </h2>
        <p className="mt-1.5 text-sm font-medium text-white/60">
          {location.city} · {location.state} {location.pincode} · India
        </p>
      </div>
    </div>
  );
}
