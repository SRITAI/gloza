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
  { id: 'home', label: 'Glowza', icon: <Home className="h-[19px] w-[19px]" /> },
  { id: 'wash', label: 'Wash', icon: <Droplets className="h-[19px] w-[19px]" />, dot: true },
  { id: 'amc', label: 'AMC', icon: <ShieldCheck className="h-[19px] w-[19px]" /> },
  { id: 'coatings', label: 'Coatings', icon: <Sparkles className="h-[19px] w-[19px]" /> },
  { id: 'birds', label: 'Birds', icon: <Bird className="h-[19px] w-[19px]" /> },
  { id: 'repair', label: 'Audit', icon: <Wrench className="h-[19px] w-[19px]" /> },
];

export function BottomDock({ activeTab, isDark = false, onSelectTab }: BottomDockProps) {
  const activeIdx = Math.max(
    0,
    DOCK_ITEMS.findIndex((it) => it.id === activeTab),
  );

  return (
    <nav
      aria-label="Quick category navigation"
      className={`fixed bottom-4 left-1/2 z-40 w-[calc(100%-24px)] max-w-[548px] -translate-x-1/2 overflow-hidden rounded-full p-1.5 transition-colors duration-300 ${
        isDark ? 'gz-glass-dock-dark' : 'gz-glass-dock'
      }`}
    >
      {/* Top specular glass reflection line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-[42%] rounded-b-full bg-gradient-to-b from-white/55 to-transparent opacity-65"
      />

      <div className="relative grid grid-cols-6">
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
              className={`relative z-10 flex w-full flex-col items-center justify-center gap-0.5 rounded-full py-2 transition-colors duration-200 ${
                active
                  ? isDark
                    ? 'text-[#0F0F0F]'
                    : 'text-[#FFEC00]'
                  : isDark
                    ? 'text-white/80 hover:bg-white/10 hover:text-white'
                    : 'text-[#1F1F1F] hover:bg-white/45 hover:text-[#0F0F0F]'
              }`}
            >
              <span className="relative">
                {item.icon}
                {item.dot && !active && (
                  <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full border border-white/80 bg-[#E11D48] shadow-sm" />
                )}
              </span>
              <span className="text-[10.5px] font-bold tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.25)]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
