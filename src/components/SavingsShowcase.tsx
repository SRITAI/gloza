import { useState } from 'react';
import { ArrowRight, GripVertical, Sparkles, TrendingUp } from 'lucide-react';
import type { LocationOption } from '../types';

interface SavingsShowcaseProps {
  location: LocationOption;
  onBookRecommended: (serviceId: string, preferredVariantId?: string) => void;
}

const GAP_OPTIONS = [
  { id: '1m', label: '1 mo', lossPct: 0.08 },
  { id: '2m', label: '2–3 mos', lossPct: 0.14 },
  { id: '4m', label: '4+ mos', lossPct: 0.21 },
];

export function SavingsShowcase({
  location,
  onBookRecommended,
}: SavingsShowcaseProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [kw, setKw] = useState(5);
  const [gapId, setGapId] = useState('2m');

  const gap = GAP_OPTIONS.find((g) => g.id === gapId) ?? GAP_OPTIONS[1];
  // North India average generation ~ 4.2 units/kW/day, average tariff ₹8/unit
  const monthlyUnits = Math.round(kw * 4.2 * 30);
  const lostUnits = Math.round(monthlyUnits * gap.lossPct);
  const lostInr = Math.round(lostUnits * 8);

  const recServiceId = gapId === '4m' ? 'hardwater-descaling' : 'deep-rooftop-wash';
  const recVariantId =
    kw <= 3
      ? gapId === '4m'
        ? 'hw-3kw'
        : 'v-3kw'
      : kw <= 6
        ? gapId === '4m'
          ? 'hw-5kw'
          : 'v-5kw'
        : gapId === '4m'
          ? 'hw-10kw'
          : 'v-10kw';
  const recPrice =
    kw <= 3
      ? gapId === '4m'
        ? 499
        : 349
      : kw <= 6
        ? gapId === '4m'
          ? 799
          : 549
        : gapId === '4m'
          ? 1299
          : 899;

  return (
    <section className="border-y border-[#EFEFED] bg-[#F7F7F5]">
      <div className="mx-auto w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-14 xl:px-10">
        <div className="mb-7 max-w-[600px]">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEC00] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F0F0F]">
            <Sparkles className="h-3 w-3" />
            Proof on glass
          </p>
          <h2 className="mt-2.5 text-[24px] font-extrabold tracking-tight text-[#0F0F0F] sm:text-[28px]">
            See what dust hides from your solar panels
          </h2>
          <p className="mt-1.5 text-[14px] text-[#545454]">
            Drag the comparison slider to inspect real {location.hub} rooftop dust vs. Glowza DM-water clarity, then calculate your monthly savings leak.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Before / After Comparison Slider */}
          <div className="flex flex-col overflow-hidden rounded-[22px] bg-[#0F0F0F] shadow-[0_14px_38px_rgba(15,15,15,0.1)] lg:col-span-7">
            <div className="relative h-full min-h-[320px] w-full flex-1 select-none overflow-hidden sm:min-h-[410px]">
              {/* AFTER Layer (full width underneath) */}
              <img
                src="/images/real-brush-wash.jpg"
                alt="After Glowza DM-water solar cleaning"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              {/* BEFORE Layer (clipped left portion) */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/real-dirty-panel.jpg"
                  alt="Before cleaning: dusty bird-stained solar panel"
                  className="h-full w-full object-cover brightness-95"
                />
              </div>

              {/* Corner Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
                Before · Dusty
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#FFEC00] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F0F0F] shadow">
                After · Glowza Clean
              </span>

              {/* Divider Line + Handle */}
              <div
                className="pointer-events-none absolute bottom-0 top-0 z-10 w-[3px] -translate-x-1/2 bg-[#FFEC00] shadow-[0_0_16px_rgba(255,236,0,0.75)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0F0F0F] bg-[#FFEC00] text-[#0F0F0F] shadow-xl">
                  <GripVertical className="h-4 w-4" />
                </div>
              </div>

              {/* Accessible invisible range slider across full surface */}
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare before and after solar panel cleaning"
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />

              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur">
                ← Drag to compare →
              </div>
            </div>
          </div>

          {/* Right: Solar Dust Loss Calculator */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#EAEAE6] bg-white p-6 shadow-[0_10px_30px_rgba(15,15,15,0.05)] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[18px] font-extrabold text-[#0F0F0F]">
                  Monthly Dust-Loss Estimator
                </h3>
                <TrendingUp className="h-5 w-5 text-[#1AB53A]" />
              </div>
              <p className="mt-1 text-[12.5px] text-[#666]">
                Based on {location.hub} irradiance &amp; ₹8/unit average tariff
              </p>

              {/* System Size Slider */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#333]">
                    Rooftop system size
                  </span>
                  <span className="rounded-lg bg-[#0F0F0F] px-2.5 py-0.5 text-[14px] font-extrabold text-[#FFEC00]">
                    {kw} kW
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={kw}
                  onChange={(e) => setKw(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E6E6E2] accent-[#0F0F0F]"
                />
                <div className="mt-1 flex justify-between text-[11px] font-medium text-[#888]">
                  <span>1 kW</span>
                  <span>10 kW</span>
                  <span>25 kW</span>
                </div>
              </div>

              {/* Last cleaned gap */}
              <div className="mt-5">
                <span className="mb-2 block text-[13px] font-semibold text-[#333]">
                  Time since last wash
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {GAP_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGapId(opt.id)}
                      className={`rounded-xl border px-3 py-2 text-[12.5px] font-bold transition ${
                        gapId === opt.id
                          ? 'border-[#0F0F0F] bg-[#0F0F0F] text-[#FFEC00]'
                          : 'border-[#E4E4E0] bg-[#FAFAFA] text-[#333] hover:border-[#0F0F0F]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Calculation Result */}
              <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-[#FAF9EE] p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#666]">
                    Est. lost / month
                  </p>
                  <p className="mt-1 text-[24px] font-extrabold text-[#0F0F0F]">
                    {lostUnits} <span className="text-[13px] font-semibold text-[#555]">units</span>
                  </p>
                </div>
                <div className="border-l border-[#E6E2BE] pl-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#666]">
                    Bill loss / month
                  </p>
                  <p className="mt-1 text-[24px] font-extrabold text-[#1AB53A]">
                    ₹{lostInr.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0F0EE] pt-4">
              <div>
                <p className="text-[11px] font-semibold text-[#666]">
                  Recommended plan
                </p>
                <p className="text-[14px] font-extrabold text-[#0F0F0F]">
                  {gapId === '4m' ? 'Hard-Water Scrub' : 'DM-Water Deep Wash'} · ₹{recPrice.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBookRecommended(recServiceId, recVariantId)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0F0F0F] px-4 py-2.5 text-[12.5px] font-bold text-white transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
              >
                Book
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
