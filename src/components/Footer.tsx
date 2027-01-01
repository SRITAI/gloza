import { Mail, MapPin, Phone, Play, RotateCcw } from 'lucide-react';
import type { LocationOption } from '../types';

interface FooterProps {
  location: LocationOption;
  onReplayIntro: () => void;
  onOpenLocation: () => void;
  onQuickSearch: (term: string) => void;
}

export function Footer({
  location,
  onReplayIntro,
  onOpenLocation,
  onQuickSearch,
}: FooterProps) {
  return (
    <footer className="overflow-x-clip border-t border-[#E8E8E6] bg-[#F5F5F4] pb-36 pt-12 text-[#0F0F0F] sm:pb-28">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div className="flex items-center gap-3">
            <img
              src="/images/glowza-logo-light.png"
              alt="Glowza"
              className="h-7 w-auto object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenLocation}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCD8] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#0F0F0F] transition hover:border-[#0F0F0F]"
            >
              <MapPin className="h-3.5 w-3.5" />
              {location.area}, {location.city}
            </button>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-3.5 py-2 text-[12.5px] font-bold text-[#FFEC00] transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay intro animation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border-y border-[#E3E3DF] py-9 min-[400px]:grid-cols-2 sm:grid-cols-4">
          <div>
            <h3 className="text-[14px] font-extrabold text-[#0F0F0F]">Company</h3>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#545454]">
              <li><button type="button" onClick={() => onQuickSearch('AMC')} className="hover:text-[#0F0F0F]">About Glowza</button></li>
              <li><button type="button" onClick={() => onQuickSearch('wash')} className="hover:text-[#0F0F0F]">Our DM-Water SOP</button></li>
              <li><button type="button" onClick={() => onQuickSearch('commercial')} className="hover:text-[#0F0F0F]">Safety &amp; Insurance</button></li>
              <li><button type="button" onClick={() => onQuickSearch('thermal')} className="hover:text-[#0F0F0F]">Terms &amp; Privacy</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-extrabold text-[#0F0F0F]">For homeowners</h3>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#545454]">
              <li><button type="button" onClick={() => onQuickSearch('wash')} className="hover:text-[#0F0F0F]">Rooftop Panel Wash</button></li>
              <li><button type="button" onClick={() => onQuickSearch('hard water')} className="hover:text-[#0F0F0F]">Hard-Water Descaling</button></li>
              <li><button type="button" onClick={() => onQuickSearch('pigeon')} className="hover:text-[#0F0F0F]">Pigeon Netting</button></li>
              <li><button type="button" onClick={() => onQuickSearch('nano')} className="hover:text-[#0F0F0F]">Anti-Dust Nano Coat</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-extrabold text-[#0F0F0F]">For businesses</h3>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#545454]">
              <li><button type="button" onClick={() => onQuickSearch('factory')} className="hover:text-[#0F0F0F]">Factory &amp; Warehouse Care</button></li>
              <li><button type="button" onClick={() => onQuickSearch('society')} className="hover:text-[#0F0F0F]">Housing Society Plans</button></li>
              <li><button type="button" onClick={() => onQuickSearch('thermal')} className="hover:text-[#0F0F0F]">Thermal IR Audits</button></li>
              <li><button type="button" onClick={() => onQuickSearch('AMC')} className="hover:text-[#0F0F0F]">Annual AMC Contracts</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[14px] font-extrabold text-[#0F0F0F]">Connect &amp; support</h3>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#545454]">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#0F0F0F]" />
                <span>Mon–Sun · 6:00 AM – 8:00 PM</span>
              </li>
              <li className="flex min-w-0 items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#0F0F0F]" />
                <span className="break-all">care@glowzasolar.in</span>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2">
              {[
                {
                  label: 'Instagram',
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                },
                {
                  label: 'X / Twitter',
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                      <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.54l-5.12-6.695L5.23 22H1.97l7.6-8.688L1.5 2h6.71l4.63 6.12L18.244 2Zm-1.14 18h1.8L7.23 3.9H5.3L17.104 20Z" />
                    </svg>
                  ),
                },
                {
                  label: 'LinkedIn',
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  ),
                },
                { label: 'Reels', icon: <Play className="h-4 w-4" /> },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  aria-label={s.label}
                  onClick={onReplayIntro}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDCD8] bg-white text-[#0F0F0F] transition hover:border-[#0F0F0F] hover:bg-[#FFEC00]"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-[12px] text-[#666] sm:flex-row sm:items-center">
          <p>
            © 2027 Glowza Solar Care. Doorstep rooftop solar maintenance across Kanpur, Lucknow &amp; Delhi NCR.
          </p>
          <p>Use code <span className="font-bold text-[#0F0F0F]">GLOWZA20</span> for 20% off your first booking.</p>
        </div>
      </div>
    </footer>
  );
}
