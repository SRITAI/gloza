import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  User,
  X,
} from 'lucide-react';
import type { LocationOption, ServiceItem } from '../types';

interface HeaderProps {
  location: LocationOption;
  services: ServiceItem[];
  cartCount: number;
  bookingsCount: number;
  searchQuery: string;
  headerPinRef: React.RefObject<HTMLDivElement | null>;
  onSearchChange: (q: string) => void;
  onOpenLocation: () => void;
  onOpenCart: () => void;
  onOpenBookings: () => void;
  onSelectService: (service: ServiceItem) => void;
  onLogoClick: () => void;
}

export function Header({
  location,
  services,
  cartCount,
  bookingsCount,
  searchQuery,
  headerPinRef,
  onSearchChange,
  onOpenLocation,
  onOpenCart,
  onOpenBookings,
  onSelectService,
  onLogoClick,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const matchedServices = q
    ? services.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortSummary.toLowerCase().includes(q) ||
          s.keywords.some((k) => k.includes(q)),
      )
    : services.slice(0, 5);

  const showDropdown = searchFocused && (q.length > 0 || matchedServices.length > 0);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#ECECEC] bg-white/95 shadow-[0_6px_24px_rgba(15,15,15,0.06)] backdrop-blur-md'
          : 'border-[#F0F0F0] bg-white'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-300 ${
            scrolled ? 'h-[64px]' : 'h-[72px]'
          }`}
        >
          {/* Left: Brand + Location Selector */}
          <div className="flex min-w-0 items-center gap-4 lg:gap-5">
            <button
              type="button"
              onClick={onLogoClick}
              className="flex shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
              aria-label="Glowza Home"
            >
              <img
                src="/images/glowza-logo-light.png"
                alt="Glowza"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-[22px]' : 'h-[26px]'
                }`}
              />
            </button>

            <div
              className={`hidden h-8 w-px bg-[#E6E6E6] transition-opacity md:block ${
                scrolled ? 'opacity-0 lg:opacity-100' : 'opacity-100'
              }`}
            />

            {/* Location & Live ETA trigger (target for Splash pin fly!) */}
            <button
              type="button"
              onClick={onOpenLocation}
              className={`group hidden min-w-0 max-w-[260px] flex-col items-start rounded-xl px-2 py-1 text-left transition hover:bg-[#F5F5F5] md:flex ${
                scrolled ? 'lg:flex md:hidden' : ''
              }`}
            >
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#1AB53A]">
                <span className="gz-eta-dot inline-block h-2 w-2 rounded-full bg-[#1AB53A]" />
                <span>{location.slotLabel}</span>
              </div>
              <div className="flex w-full items-center gap-1 text-[13px] font-semibold text-[#0F0F0F]">
                <div
                  ref={headerPinRef}
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#0F0F0F]" />
                </div>
                <span className="truncate">
                  {location.area} · {location.city}
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#666] transition group-hover:translate-y-0.5" />
              </div>
            </button>
          </div>

          {/* Center: Urban Company Pill Search Bar */}
          <div
            ref={searchWrapRef}
            className={`relative hidden flex-1 md:block ${
              scrolled ? 'max-w-[600px]' : 'max-w-[480px]'
            } transition-all duration-300`}
          >
            <div className="flex items-center gap-2.5 rounded-full border border-[#E2E2E2] bg-[#FAFAFA] px-4 py-2.5 transition focus-within:border-[#0F0F0F] focus-within:bg-white focus-within:shadow-[0_4px_18px_rgba(15,15,15,0.08)]">
              <Search className="h-4 w-4 shrink-0 text-[#545454]" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search for 'panel wash', 'bird net', 'AMC'..."
                className="w-full bg-transparent text-[14px] font-medium text-[#0F0F0F] placeholder:text-[#757575] focus:outline-none"
                aria-label="Search solar services"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="rounded-full p-0.5 text-[#666] hover:bg-[#EAEAEA] hover:text-[#0F0F0F]"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {showDropdown && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-[#EBEBEB] bg-white shadow-[0_18px_48px_rgba(15,15,15,0.12)]">
                <div className="border-b border-[#F2F2F2] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                  {q ? `Results for "${searchQuery}"` : 'Popular right now'}
                </div>
                {matchedServices.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-[#666]">
                    No solar services found for “{searchQuery}”. Try “wash”, “pigeon”, or “AMC”.
                  </div>
                ) : (
                  <ul className="max-h-[340px] divide-y divide-[#F5F5F5] overflow-y-auto">
                    {matchedServices.map((service) => (
                      <li key={service.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            onSelectService(service);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-[#FAF9EE]"
                        >
                          <img
                            src={service.image}
                            alt={service.title}
                            className="h-11 w-11 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13.5px] font-semibold text-[#0F0F0F]">
                              {service.title}
                            </p>
                            <p className="flex items-center gap-1.5 text-[12px] text-[#666]">
                              <span className="inline-flex items-center gap-0.5 font-semibold text-[#0F0F0F]">
                                <Star className="h-3 w-3 fill-[#0F0F0F] text-[#0F0F0F]" />
                                {service.rating}
                              </span>
                              <span>·</span>
                              <span>{service.duration}</span>
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-[13px] font-bold text-[#0F0F0F]">
                              ₹{service.startsAt.toLocaleString('en-IN')}
                            </p>
                            <p className="text-[11px] text-[#888] line-through">
                              ₹{service.mrp.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right: Cart & Bookings/Profile Icons */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#E6E6E6] bg-white px-3.5 text-[13px] font-semibold text-[#0F0F0F] transition hover:border-[#0F0F0F] hover:bg-[#FAFAFA]"
              aria-label="Open booking bag"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FFEC00] px-1.5 text-[11px] font-extrabold text-[#0F0F0F]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBookings}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E6E6] bg-white text-[#0F0F0F] transition hover:border-[#0F0F0F] hover:bg-[#FAFAFA]"
              aria-label="My bookings"
              title="My bookings"
            >
              <User className="h-4 w-4" />
              {bookingsCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#1AB53A]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Secondary Row: Location + Search */}
        <div className={`pb-3 md:hidden ${scrolled ? 'pt-0' : ''}`}>
          {!scrolled && (
            <button
              type="button"
              onClick={onOpenLocation}
              className="mb-2 flex w-full items-center justify-between rounded-xl bg-[#F7F7F5] px-3 py-1.5 text-left"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0F0F0F]" />
                <span className="truncate text-[12.5px] font-semibold text-[#0F0F0F]">
                  {location.area}, {location.city}
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#666]" />
              </div>
              <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#1AB53A]">
                <span className="gz-eta-dot h-1.5 w-1.5 rounded-full bg-[#1AB53A]" />
                {location.slotLabel}
              </span>
            </button>
          )}
          <div className="flex items-center gap-2 rounded-full border border-[#E2E2E2] bg-[#FAFAFA] px-3.5 py-2">
            <Search className="h-4 w-4 shrink-0 text-[#666]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search panel wash, bird net, AMC..."
              className="w-full bg-transparent text-[13.5px] font-medium text-[#0F0F0F] placeholder:text-[#757575] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-[#666]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
