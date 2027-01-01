import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PromoBanner } from '../types';

interface PromoCarouselProps {
  title: string;
  subtitle?: string;
  banners: PromoBanner[];
  onBannerClick: (banner: PromoBanner) => void;
}

export function PromoCarousel({
  title,
  subtitle,
  banners,
  onBannerClick,
}: PromoCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto w-full px-4 py-9 sm:px-6 lg:px-8 lg:py-11 xl:px-10">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-tight text-[#0F0F0F] sm:text-[26px]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-[14px] font-medium text-[#666]">{subtitle}</p>
          )}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#0F0F0F] shadow-sm transition hover:border-[#0F0F0F]"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#0F0F0F] shadow-sm transition hover:border-[#0F0F0F]"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        {banners.map((b) => {
          const isLight = b.theme === 'light';
          return (
            <article
              key={b.id}
              onClick={() => onBannerClick(b)}
              className={`group relative flex min-h-[210px] w-[86vw] max-w-[460px] shrink-0 cursor-pointer snap-start flex-col justify-between overflow-hidden rounded-[20px] p-6 transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(15,15,15,0.12)] sm:w-[400px] xl:w-[430px] ${
                isLight ? 'bg-[#F4F4F1] text-[#0F0F0F]' : 'bg-[#111111] text-white'
              }`}
            >
              <img
                src={b.image}
                alt={b.title}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                  isLight ? 'opacity-28' : 'opacity-48'
                }`}
              />
              <div
                className={`absolute inset-0 ${
                  isLight
                    ? 'bg-gradient-to-r from-[#F4F4F1] via-[#F4F4F1]/92 to-[#F4F4F1]/40'
                    : 'bg-gradient-to-r from-[#0E0E0E]/96 via-[#0E0E0E]/82 to-[#0E0E0E]/25'
                }`}
              />

              <div className="relative z-10 max-w-[270px]">
                {b.eyebrow && (
                  <p
                    className={`text-[10.5px] font-extrabold uppercase tracking-[0.14em] ${
                      isLight ? 'text-[#545454]' : 'text-[#FFEC00]'
                    }`}
                  >
                    {b.eyebrow}
                  </p>
                )}
                <h3 className="mt-2 text-[20px] font-extrabold leading-tight">
                  {b.title}
                </h3>
                <p
                  className={`mt-1.5 text-[13px] leading-snug ${
                    isLight ? 'text-[#444]' : 'text-white/75'
                  }`}
                >
                  {b.subtitle}
                </p>
              </div>

              <div className="relative z-10 mt-5">
                <span
                  className={`inline-flex items-center rounded-full px-4 py-2 text-[12.5px] font-bold transition ${
                    isLight
                      ? 'bg-[#0F0F0F] text-white group-hover:bg-[#FFEC00] group-hover:text-[#0F0F0F]'
                      : 'bg-white text-[#0F0F0F] group-hover:bg-[#FFEC00]'
                  }`}
                >
                  {b.ctaLabel}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
