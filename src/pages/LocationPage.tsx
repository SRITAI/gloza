import { useState } from 'react';
import { ArrowLeft, Check, MapPin, RotateCcw, Search } from 'lucide-react';
import type { LocationOption } from '../types';

interface LocationPageProps {
  locations: LocationOption[];
  activeLocation: LocationOption;
  onSelect: (loc: LocationOption) => void;
  onReplayWithLocation: (loc: LocationOption) => void;
  onBack: () => void;
}

const HUBS: LocationOption['hub'][] = ['Kanpur', 'Delhi NCR', 'Lucknow'];

export function LocationPage({
  locations,
  activeLocation,
  onSelect,
  onReplayWithLocation,
  onBack,
}: LocationPageProps) {
  const [activeHub, setActiveHub] = useState<LocationOption['hub']>(activeLocation.hub);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = locations.filter((l) => {
    const matchHub = q ? true : l.hub === activeHub;
    const matchQ =
      !q ||
      l.area.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.pincode.includes(q);
    return matchHub && matchQ;
  });

  return (
    <div className="min-h-[82vh] bg-[#FAFAFA] pb-28">
      <div className="border-b border-[#ECECE8] bg-white">
        <div className="mx-auto flex w-full items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-8 xl:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2DE] bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#0F0F0F] transition hover:border-[#0F0F0F] hover:bg-[#FFEC00]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
          <h1 className="text-[18px] font-extrabold text-[#0F0F0F]">
            Select your service locality
          </h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6 shadow-[0_8px_28px_rgba(15,15,15,0.04)]">
          <h2 className="text-[22px] font-extrabold text-[#0F0F0F]">
            Where should Glowza send your solar crew?
          </h2>
          <p className="mt-1 text-[13.5px] text-[#666]">
            Choose your locality to see real-time morning dispatch slots and local pricing.
          </p>

          <div className="mt-5 flex items-center gap-2.5 rounded-full border border-[#E2E2DE] bg-[#FAFAFA] px-4 py-3">
            <Search className="h-4.5 w-4.5 text-[#666]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search locality or pincode (e.g. 208002, Civil Lines, Saket)..."
              className="w-full bg-transparent text-[14px] font-medium text-[#0F0F0F] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {HUBS.map((hub) => (
              <button
                key={hub}
                type="button"
                onClick={() => {
                  setActiveHub(hub);
                  setQuery('');
                }}
                className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                  activeHub === hub && !query
                    ? 'bg-[#0F0F0F] text-[#FFEC00]'
                    : 'bg-[#F3F3F0] text-[#444] hover:bg-[#E7E7E2]'
                }`}
              >
                {hub}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filtered.map((loc) => {
              const isSelected = loc.id === activeLocation.id;
              return (
                <div
                  key={loc.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                    isSelected
                      ? 'border-[#0F0F0F] bg-[#FAF9EE] shadow-[0_0_0_1px_#0F0F0F]'
                      : 'border-[#EAEAE6] bg-white hover:border-[#888]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(loc)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isSelected ? 'bg-[#FFEC00] text-[#0F0F0F]' : 'bg-[#F5F5F2] text-[#555]'
                      }`}
                    >
                      {isSelected ? <Check className="h-4.5 w-4.5 stroke-[3]" /> : <MapPin className="h-4.5 w-4.5" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14.5px] font-bold text-[#0F0F0F]">{loc.area}</p>
                      <p className="text-[12px] text-[#666]">
                        {loc.city} · {loc.pincode}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onReplayWithLocation(loc)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5F5F2] px-3 py-1.5 text-[11.5px] font-bold text-[#333] hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                    title="Select locality and replay opening drop-pin animation"
                  >
                    <span className="text-[#1AB53A]">{loc.slotLabel}</span>
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
