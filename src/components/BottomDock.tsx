import { useEffect, useState } from 'react';
import { Bird, Droplets, Home, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import type { DockTab } from '../types';

interface BottomDockProps {
  activeTab: DockTab;
  isDark?: boolean;
  onSelectTab: (tab: DockTab) => void;
}

const DOCK_ITEMS: {
  id: DockTab;
  label: string;
  icon: React.ReactNode;
  dot?: boolean;
}[] = [
  { id: 'home', label: 'Glowza', icon: <Home className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" /> },
  { id: 'wash', label: 'Wash', icon: <Droplets className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />, dot: true },
  { id: 'amc', label: 'AMC', icon: <ShieldCheck className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" /> },
  { id: 'coatings', label: 'Coatings', icon: <Sparkles className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" /> },
  { id: 'birds', label: 'Birds', icon: <Bird className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" /> },
  { id: 'repair', label: 'Audit', icon: <Wrench className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" /> },
];

export function BottomDock({ activeTab, isDark = false, onSelectTab }: BottomDockProps) {
  const [vvBottomOffset, setVvBottomOffset] = useState(0);

  // Keep dock lifted cleanly above dynamic mobile browser toolbars / keyboards / WebView chrome
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const updateOffset = () => {
      const hiddenBottom = Math.max(
        0,
        Math.round(window.innerHeight - (vv.offsetTop + vv.height)),
      );
      setVvBottomOffset(hiddenBottom);
    };

    updateOffset();
    vv.addEventListener('resize', updateOffset);
    vv.addEventListener('scroll', updateOffset);
    window.addEventListener('resize', updateOffset);
    return () => {
      vv.removeEventListener('resize', updateOffset);
      vv.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  const activeIdx = Math.max(
    0,
    DOCK_ITEMS.findIndex((it) => it.id === activeTab),
  );

  return (
    <div
      className="gz-dock-anchor pointer-events-none fixed inset-x-0 z-40 flex justify-center px-3 sm:px-4"
      style={
        vvBottomOffset > 0
          ? { transform: `translate3d(0, -${vvBottomOffset}px, 0)` }
          : undefined
      }
    >
      <nav
        aria-label="Quick category navigation"
        className={`pointer-events-auto relative w-full max-w-[548px] rounded-full p-1 transition-colors duration-300 sm:p-1.5 ${
          isDark ? 'gz-glass-dock-dark' : 'gz-glass-dock'
        }`}
        style={{ transform: 'translateZ(0)' }}
      >
        {/* Specular glass reflection layer clipped cleanly inside its own pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <div className="absolute inset-x-5 top-0 h-[44%] rounded-b-full bg-gradient-to-b from-white/55 to-transparent opacity-65" />
        </div>

        <div className="relative grid grid-cols-6 items-center">
          {/* Sliding Liquid Glass Active Capsule */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/6 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDark
                ? 'border border-[#FFEC00]/35 bg-[#FFEC00]/92 shadow-[0_6px_18px_rgba(255,236,0,0.28)]'
                : 'gz-glass-active-pill'
            }`}
            style={{ transform: `translateX(${activeIdx * 100}%)` }}
          />

          {DOCK_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative z-10 flex w-full min-w-0 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 transition-colors duration-200 sm:py-2 ${
                  active
                    ? isDark
                      ? 'text-[#0F0F0F]'
                      : 'text-[#FFEC00]'
                    : isDark
                      ? 'text-white/80 hover:bg-white/10 hover:text-white'
                      : 'text-[#1F1F1F] hover:bg-white/45 hover:text-[#0F0F0F]'
                }`}
              >
                <span className="relative shrink-0">
                  {item.icon}
                  {item.dot && !active && (
                    <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full border border-white/80 bg-[#E11D48] shadow-sm" />
                  )}
                </span>
                <span className="max-w-full truncate px-0.5 text-[9.5px] font-bold leading-tight tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.25)] sm:text-[10.5px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
