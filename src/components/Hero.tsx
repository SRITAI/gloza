import { useEffect, useState } from 'react';
import {
  Bird,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Droplets,
  Factory,
  ShieldCheck,
  Sparkles,
  Sun,
  ThermometerSun,
  Zap,
} from 'lucide-react';
import type { CategoryTile, LocationOption, PromoBanner } from '../types';
import { SMART_ADDONS } from '../data/glowzaData';

interface HeroProps {
  location: LocationOption;
  categories: CategoryTile[];
  banners: PromoBanner[];
  onCategoryClick: (tile: CategoryTile) => void;
  onBannerClick: (banner: PromoBanner) => void;
  onAddonClick: (serviceId: string) => void;
}

const ICONS: Record<CategoryTile['iconKey'], React.ReactNode> = {
  residential: <Sun className="h-6 w-6 text-[#0F0F0F]" />,
  commercial: <Factory className="h-6 w-6 text-[#0F0F0F]" />,
  hardwater: <Droplets className="h-6 w-6 text-[#0F0F0F]" />,
  birds: <Bird className="h-6 w-6 text-[#0F0F0F]" />,
  amc: <ShieldCheck className="h-6 w-6 text-[#0F0F0F]" />,
  thermal: <ThermometerSun className="h-6 w-6 text-[#0F0F0F]" />,
  inverter: <Zap className="h-6 w-6 text-[#0F0F0F]" />,
  robotic: <Cpu className="h-6 w-6 text-[#0F0F0F]" />,
};

const PROMISES = [
  'Zero-TDS DM water & soft nylon rotary brushes',
  'Safety-harness trained & verified solar crew',
  'Transparent per-kW & fixed package pricing',
  'Before & after rooftop photo proof on WhatsApp',
];

export function Hero({
  location,
  categories,
  banners,
  onCategoryClick,
  onBannerClick,
  onAddonClick,
}: HeroProps) {
  const [bannerIdx, setBannerIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [banners.length]);

  const active = banners[bannerIdx];

  return (
    <section className="hero-solar-backdrop border-b border-[#F2F2F2]">
      <div className="mx-auto w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 xl:px-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT PANEL: Urban Company Signature White Category Card */}
          <div className="rounded-[22px] border border-[#EFEFED] bg-white p-5 shadow-[0_8px_32px_rgba(15,15,15,0.06)] sm:p-6 lg:col-span-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEC00]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0F0F0F]">
                  <Sparkles className="h-3 w-3" />
                  {location.hub} Solar Experts
                </p>
                <h1 className="mt-2.5 text-[24px] font-extrabold leading-[1.15] tracking-tight text-[#0F0F0F] sm:text-[28px]">
                  Rooftop solar care at your doorstep
                </h1>
              </div>
            </div>

            <p className="mb-3 text-[13px] font-semibold text-[#545454]">
              What does your solar system need?
            </p>

            {/* 4x2 Category Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {categories.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => onCategoryClick(tile)}
                  className="group relative flex flex-col items-center rounded-[14px] px-2 pb-2 pt-3 text-center transition hover:bg-[#FAF9EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
                >
                  {tile.etaPill && (
                    <span
                      className={`absolute right-1.5 top-1.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${
                        tile.pillTone === 'green'
                          ? 'bg-[#E7F8EC] text-[#12892B]'
                          : tile.pillTone === 'yellow'
                            ? 'bg-[#FFEC00] text-[#0F0F0F]'
                            : 'bg-[#FEECEB] text-[#B42318]'
                      }`}
                    >
                      {tile.etaPill}
                    </span>
                  )}
                  <div className="flex h-[60px] w-full items-center justify-center rounded-[12px] bg-[#F5F5F4] transition duration-200 group-hover:scale-[1.04] group-hover:bg-[#FFEC00]/28">
                    {ICONS[tile.iconKey]}
                  </div>
                  <span className="mt-2 line-clamp-2 text-[12px] font-semibold leading-tight text-[#1E1E1E]">
                    {tile.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Smart Solar Care Add-ons Row (mirrors UC "Native Smart Products") */}
            <div className="mt-5 border-t border-[#F0F0F0] pt-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[12.5px] font-bold text-[#0F0F0F]">
                  Glowza Smart Protection
                </p>
                <span className="text-[11px] font-semibold text-[#666]">
                  Longer shine, higher yield
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SMART_ADDONS.map((addon) => (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => onAddonClick(addon.serviceId)}
                    className="group relative flex flex-col items-center rounded-[12px] bg-[#F8F8F7] p-2.5 text-center transition hover:bg-[#F1F1EC]"
                  >
                    {addon.badge && (
                      <span
                        className={`absolute left-2 top-2 z-10 rounded-full px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${
                          addon.badgeTone === 'green'
                            ? 'bg-[#1AB53A] text-white'
                            : 'bg-[#B42318] text-white'
                        }`}
                      >
                        {addon.badge}
                      </span>
                    )}
                    <img
                      src={addon.image}
                      alt={addon.title}
                      className="h-14 w-14 rounded-lg object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="mt-2 text-[11.5px] font-semibold leading-tight text-[#0F0F0F]">
                      {addon.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Auto-Rotating Hero Promo Banner + "Our Promises" */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Rotating Banner Card */}
            <div className="relative overflow-hidden rounded-[22px] bg-[#0E0E0E] shadow-[0_14px_38px_rgba(15,15,15,0.12)]">
              <div className="relative min-h-[275px] sm:min-h-[296px]">
                <img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/25" />

                <div className="relative z-10 flex min-h-[275px] flex-col justify-between p-6 sm:min-h-[296px] sm:p-8">
                  <div className="sm:pr-20">
                    <div className="flex flex-wrap items-center gap-2">
                      {active.eyebrow && (
                        <span className="rounded-full bg-[#FFEC00] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0F0F0F]">
                          {active.eyebrow}
                        </span>
                      )}
                      {active.discountBadge && (
                        <span className="rounded-full bg-[#1AB53A] px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                          {active.discountBadge}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3.5 max-w-[360px] text-[26px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[31px]">
                      {active.title}
                    </h2>
                    <p className="mt-2.5 max-w-[340px] text-[13.5px] leading-relaxed text-white/80">
                      {active.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                    <div className="flex items-baseline gap-2.5">
                      {active.priceText && (
                        <span className="text-[28px] font-extrabold leading-none text-[#FFEC00]">
                          {active.priceText}
                        </span>
                      )}
                      {active.mrpText && (
                        <span className="text-[14px] font-medium text-white/55 line-through">
                          {active.mrpText}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onBannerClick(active)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEC00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#0F0F0F] transition hover:bg-white"
                    >
                      {active.ctaLabel}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Compact top-right Prev / Next controls — never overlap banner copy */}
                <div className="absolute right-4 top-4 z-20 hidden items-center gap-1.5 sm:flex">
                  <button
                    type="button"
                    onClick={() =>
                      setBannerIdx((prev) => (prev - 1 + banners.length) % banners.length)
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                    aria-label="Previous offer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setBannerIdx((prev) => (prev + 1) % banners.length)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                    aria-label="Next offer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Carousel Dots */}
              <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
                {banners.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBannerIdx(i)}
                    aria-label={`View banner ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === bannerIdx ? 'w-6 bg-[#FFEC00]' : 'w-1.5 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Our Promises Block (mirrors Urban Company Shield block) */}
            <div className="rounded-[20px] border border-[#EFEFED] bg-white p-5 shadow-[0_6px_24px_rgba(15,15,15,0.04)] sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F0F0F] text-[#FFEC00]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17px] font-extrabold text-[#0F0F0F]">
                    Our Glowza promise
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#666]">
                    Rated 4.93/5 by homeowners &amp; factories across {location.hub}
                  </p>
                </div>
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROMISES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] font-medium text-[#2A2A2A]">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#FFEC00] text-[#0F0F0F]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
