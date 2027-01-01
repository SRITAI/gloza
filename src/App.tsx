import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, ShieldCheck } from 'lucide-react';
import {
  DEEPER_CLEAN_BANNERS,
  HERO_BANNERS,
  HERO_CATEGORIES,
  LOCATIONS,
  NEW_AND_NOTEWORTHY,
  POPULAR_SEARCH_PILLS,
  SERVICES,
  SPOTLIGHT_BANNERS,
  STORY_CURATIONS,
} from './data/glowzaData';
import type {
  CartItem,
  CategoryTile,
  ConfirmedBooking,
  DockTab,
  LocationOption,
  PromoBanner,
  ServiceItem,
  ServiceVariant,
} from './types';
import { GlowzaSplash } from './components/GlowzaSplash';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PromoCarousel } from './components/PromoCarousel';
import { ServiceCard } from './components/ServiceCard';
import { SavingsShowcase } from './components/SavingsShowcase';
import { BottomDock } from './components/BottomDock';
import { Footer } from './components/Footer';
import { ServicePage } from './pages/ServicePage';
import { CartPage } from './pages/CartPage';
import { BookingsPage } from './pages/BookingsPage';
import { LocationPage } from './pages/LocationPage';
import { StoryPage } from './pages/StoryPage';

const STORAGE_CART = 'glowza_cart_v1';
const STORAGE_BOOKINGS = 'glowza_bookings_v1';
const STORAGE_LOC = 'glowza_location_id_v1';

type RouteState =
  | { view: 'home' }
  | { view: 'service'; serviceId: string; variantId?: string }
  | { view: 'cart' }
  | { view: 'bookings' }
  | { view: 'location' }
  | { view: 'story'; storyId: string };

function parseRoute(pathname: string, search: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  if (clean.startsWith('/service/')) {
    const serviceId = decodeURIComponent(clean.replace('/service/', ''));
    const variantId = params.get('variant') ?? undefined;
    if (SERVICES.some((s) => s.id === serviceId)) {
      return { view: 'service', serviceId, variantId };
    }
  }
  if (clean === '/cart') return { view: 'cart' };
  if (clean === '/bookings') return { view: 'bookings' };
  if (clean === '/location') return { view: 'location' };
  if (clean.startsWith('/story/')) {
    const storyId = decodeURIComponent(clean.replace('/story/', ''));
    if (STORY_CURATIONS.some((st) => st.id === storyId)) {
      return { view: 'story', storyId };
    }
  }
  return { view: 'home' };
}

function routeToUrl(route: RouteState): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'service':
      return route.variantId
        ? `/service/${encodeURIComponent(route.serviceId)}?variant=${encodeURIComponent(route.variantId)}`
        : `/service/${encodeURIComponent(route.serviceId)}`;
    case 'cart':
      return '/cart';
    case 'bookings':
      return '/bookings';
    case 'location':
      return '/location';
    case 'story':
      return `/story/${encodeURIComponent(route.storyId)}`;
  }
}

function ServiceShelf({
  id,
  title,
  subtitle,
  services,
  cartQtyForService,
  onQuickAdd,
  onUpdateQty,
  onOpenDetails,
  seeAllLabel,
  onSeeAll,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  services: ServiceItem[];
  cartQtyForService: (serviceId: string) => number;
  onQuickAdd: (service: ServiceItem) => void;
  onUpdateQty: (serviceId: string, delta: number) => void;
  onOpenDetails: (service: ServiceItem) => void;
  seeAllLabel?: string;
  onSeeAll?: () => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const slide = (dir: -1 | 1) =>
    ref.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  return (
    <section
      id={id}
      className="mx-auto w-full scroll-mt-24 px-4 py-9 sm:px-6 lg:px-8 lg:py-11 xl:px-10"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-tight text-[#0F0F0F] sm:text-[26px]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-[14px] font-medium text-[#666]">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {seeAllLabel && onSeeAll && (
            <button
              type="button"
              onClick={onSeeAll}
              className="rounded-full border border-[#E2E2DE] bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[#0F0F0F] transition hover:border-[#0F0F0F] hover:bg-[#FFEC00]"
            >
              {seeAllLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => slide(-1)}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#0F0F0F] shadow-sm transition hover:border-[#0F0F0F] sm:inline-flex"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#0F0F0F] shadow-sm transition hover:border-[#0F0F0F] sm:inline-flex"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-5 sm:scroll-px-0 sm:px-0"
      >
        {services.map((service) => (
          <div key={service.id} className="snap-start">
            <ServiceCard
              service={service}
              cartQty={cartQtyForService(service.id)}
              onQuickAdd={onQuickAdd}
              onUpdateQty={onUpdateQty}
              onOpenDetails={onOpenDetails}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseRoute(window.location.pathname, window.location.search),
  );

  const [location, setLocation] = useState<LocationOption>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LOC);
      const found = LOCATIONS.find((l) => l.id === saved);
      if (found) return found;
    } catch {
      // ignore storage errors
    }
    return LOCATIONS[0];
  });

  // Always show Urban Company-style opening splash animation on initial load
  const [showSplash, setShowSplash] = useState(true);
  const [splashKey, setSplashKey] = useState(0);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<ConfirmedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKINGS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState<DockTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const headerPinRef = useRef<HTMLDivElement | null>(null);

  // Real browser History API navigation (no popups!)
  const navigate = useCallback((next: RouteState, scrollToId?: string) => {
    const url = routeToUrl(next);
    if (window.location.pathname + window.location.search !== url) {
      window.history.pushState({}, '', url);
    }
    setRoute(next);
    if (scrollToId) {
      window.setTimeout(() => {
        document.getElementById(scrollToId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const goBack = useCallback(() => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate({ view: 'home' });
    }
  }, [navigate]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LOC, location.id);
    } catch {
      // ignore
    }
  }, [location]);

  useEffect(() => {
    if (showSplash) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [showSplash]);

  // Dynamic page title per route
  useEffect(() => {
    if (route.view === 'home') {
      document.title = 'Glowza — Expert Solar Panel Cleaning & Care at Your Doorstep';
    } else if (route.view === 'service') {
      const svc = SERVICES.find((s) => s.id === route.serviceId);
      document.title = svc ? `${svc.title} — Glowza Solar Care` : 'Glowza Solar Care';
    } else if (route.view === 'cart') {
      document.title = 'Cart & Checkout — Glowza Solar Care';
    } else if (route.view === 'bookings') {
      document.title = 'My Bookings — Glowza Solar Care';
    } else if (route.view === 'location') {
      document.title = 'Select Locality — Glowza Solar Care';
    } else if (route.view === 'story') {
      const st = STORY_CURATIONS.find((s) => s.id === route.storyId);
      document.title = st
        ? `${st.serifTitle} ${st.sansTitle} — Glowza Stories`
        : 'Glowza Stories';
    }
  }, [route]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const openServicePage = (serviceId?: string, variantId?: string) => {
    if (!serviceId) return;
    if (SERVICES.some((s) => s.id === serviceId)) {
      navigate({ view: 'service', serviceId, variantId });
    }
  };

  const handleAddToCart = (service: ServiceItem, variant: ServiceVariant) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (it) => it.serviceId === service.id && it.variantId === variant.id,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          serviceId: service.id,
          variantId: variant.id,
          title: service.title,
          variantLabel: variant.label,
          price: variant.price,
          mrp: variant.mrp,
          image: service.image,
          qty: 1,
        },
      ];
    });
    showToast(`Added ${service.title} to cart`);
  };

  const handleBookNow = (service: ServiceItem, variant: ServiceVariant) => {
    handleAddToCart(service, variant);
    navigate({ view: 'cart' });
  };

  const handleQuickAdd = (service: ServiceItem) => {
    if (service.variants[0]) {
      handleAddToCart(service, service.variants[0]);
    }
  };

  const handleUpdateQtyByService = (serviceId: string, delta: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((it) => it.serviceId === serviceId);
      if (idx < 0) return prev;
      const next = [...prev];
      const newQty = next[idx].qty + delta;
      if (newQty <= 0) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], qty: newQty };
      }
      return next;
    });
  };

  const handleUpdateCartItemQty = (
    serviceId: string,
    variantId: string,
    delta: number,
  ) => {
    setCart((prev) =>
      prev
        .map((it) =>
          it.serviceId === serviceId && it.variantId === variantId
            ? { ...it, qty: it.qty + delta }
            : it,
        )
        .filter((it) => it.qty > 0),
    );
  };

  const handleRemoveCartItem = (serviceId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (it) => !(it.serviceId === serviceId && it.variantId === variantId),
      ),
    );
  };

  const cartQtyForService = (serviceId: string) =>
    cart
      .filter((it) => it.serviceId === serviceId)
      .reduce((sum, it) => sum + it.qty, 0);

  const totalCartItems = cart.reduce((s, it) => s + it.qty, 0);

  const scrollOrNavigateSection = (sectionId: string) => {
    if (route.view === 'home') {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else {
      navigate({ view: 'home' }, sectionId);
    }
  };

  const handleDockSelect = (tab: DockTab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigate({ view: 'home' });
      return;
    }
    const map: Record<Exclude<DockTab, 'home'>, string> = {
      wash: 'sec-most-booked',
      amc: 'sec-amc-flagship',
      coatings: 'sec-deeper-clean',
      birds: 'sec-essentials',
      repair: 'sec-commercial',
    };
    scrollOrNavigateSection(map[tab]);
  };

  const handleCategoryClick = (tile: CategoryTile) => {
    setActiveTab(tile.targetTab);
    if (tile.targetServiceId) {
      openServicePage(tile.targetServiceId);
    }
  };

  const handleBannerClick = (banner: PromoBanner) => {
    if (banner.targetServiceId) {
      openServicePage(banner.targetServiceId);
    } else if (banner.targetSection) {
      scrollOrNavigateSection(banner.targetSection);
    }
  };

  const handleConfirmBooking = (booking: ConfirmedBooking) => {
    setBookings((prev) => [booking, ...prev]);
    setCart([]);
  };

  const replayIntro = (nextLoc?: LocationOption) => {
    if (nextLoc) setLocation(nextLoc);
    navigate({ view: 'home' });
    setSplashKey((k) => k + 1);
    setShowSplash(true);
  };

  const handleQuickSearch = (term: string) => {
    setSearchQuery(term);
    navigate({ view: 'home' });
  };

  const mostBooked = SERVICES.filter((s) => s.sectionTags.includes('most-booked'));
  const essentials = SERVICES.filter((s) => s.sectionTags.includes('essentials'));
  const commercial = SERVICES.filter((s) => s.sectionTags.includes('commercial'));

  const q = searchQuery.trim().toLowerCase();
  const filteredResults = q
    ? SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortSummary.toLowerCase().includes(q) ||
          s.keywords.some((k) => k.includes(q)),
      )
    : [];

  const activeService =
    route.view === 'service'
      ? SERVICES.find((s) => s.id === route.serviceId)
      : undefined;

  const activeStory =
    route.view === 'story'
      ? STORY_CURATIONS.find((s) => s.id === route.storyId)
      : undefined;

  return (
    <div className="min-h-screen bg-white text-[#0F0F0F]">
      {/* Opening Urban Company-style Splash Animation (only on fresh load or replay) */}
      {showSplash && (
        <GlowzaSplash
          key={splashKey}
          location={location}
          headerPinRef={headerPinRef}
          onComplete={() => setShowSplash(false)}
        />
      )}

      {/* Persistent Minimalist Header across all pages */}
      <Header
        location={location}
        services={SERVICES}
        cartCount={totalCartItems}
        bookingsCount={bookings.length}
        searchQuery={searchQuery}
        headerPinRef={headerPinRef}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (route.view !== 'home' && val.trim().length > 0) {
            navigate({ view: 'home' });
          }
        }}
        onOpenLocation={() => navigate({ view: 'location' })}
        onOpenCart={() => navigate({ view: 'cart' })}
        onOpenBookings={() => navigate({ view: 'bookings' })}
        onSelectService={(svc) => openServicePage(svc.id)}
        onLogoClick={() => {
          setSearchQuery('');
          setActiveTab('home');
          navigate({ view: 'home' });
        }}
      />

      {/* PAGE SWITCHER: Every route renders as its own dedicated full page (zero popups!) */}
      <main className="overflow-x-clip">
        {route.view === 'service' && activeService ? (
          <ServicePage
            service={activeService}
            initialVariantId={route.variantId}
            relatedServices={SERVICES.filter((s) => s.id !== activeService.id).slice(0, 6)}
            location={location}
            cartQtyForService={cartQtyForService}
            onBack={goBack}
            onAddToCart={handleAddToCart}
            onBookNow={handleBookNow}
            onQuickAdd={handleQuickAdd}
            onUpdateQty={handleUpdateQtyByService}
            onOpenService={(s) => openServicePage(s.id)}
          />
        ) : route.view === 'cart' ? (
          <CartPage
            items={cart}
            location={location}
            onBack={goBack}
            onExplore={() => navigate({ view: 'home' })}
            onViewBookings={() => navigate({ view: 'bookings' })}
            onUpdateQty={handleUpdateCartItemQty}
            onRemoveItem={handleRemoveCartItem}
            onConfirmBooking={handleConfirmBooking}
          />
        ) : route.view === 'bookings' ? (
          <BookingsPage
            bookings={bookings}
            onBack={goBack}
            onExplore={() => navigate({ view: 'home' })}
          />
        ) : route.view === 'location' ? (
          <LocationPage
            locations={LOCATIONS}
            activeLocation={location}
            onBack={goBack}
            onSelect={(loc) => {
              setLocation(loc);
              showToast(`Service area set to ${loc.area}, ${loc.city}`);
              navigate({ view: 'home' });
            }}
            onReplayWithLocation={(loc) => replayIntro(loc)}
          />
        ) : route.view === 'story' && activeStory ? (
          <StoryPage
            story={activeStory}
            allStories={STORY_CURATIONS}
            featuredService={SERVICES.find((s) => s.id === activeStory.serviceId)}
            onBack={goBack}
            onSelectStory={(storyId) => navigate({ view: 'story', storyId })}
            onOpenService={(svcId) => openServicePage(svcId)}
          />
        ) : (
          <>
            {/* Inline Search Results Filter View */}
            {q && (
              <section className="border-b border-[#EFEFED] bg-[#FAF9EE]">
                <div className="mx-auto w-full px-4 py-7 sm:px-6 lg:px-8 xl:px-10">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h2 className="text-[19px] font-extrabold text-[#0F0F0F]">
                      {filteredResults.length} results for “{searchQuery}”
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-[13px] font-bold text-[#0F0F0F] underline"
                    >
                      Clear search
                    </button>
                  </div>
                  {filteredResults.length > 0 ? (
                    <div className="no-scrollbar flex gap-5 overflow-x-auto pb-2">
                      {filteredResults.map((svc) => (
                        <ServiceCard
                          key={svc.id}
                          service={svc}
                          cartQty={cartQtyForService(svc.id)}
                          onQuickAdd={handleQuickAdd}
                          onUpdateQty={handleUpdateQtyByService}
                          onOpenDetails={(s) => openServicePage(s.id)}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-[14px] text-[#555]">
                      Try searching for “DM wash”, “hard water”, “pigeon net”, “thermal”, or “AMC”.
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Hero Section */}
            <Hero
              location={location}
              categories={HERO_CATEGORIES}
              banners={HERO_BANNERS}
              onCategoryClick={handleCategoryClick}
              onBannerClick={handleBannerClick}
              onAddonClick={(id) => openServicePage(id)}
            />

            {/* Section 1: In the spotlight */}
            <PromoCarousel
              title="In the spotlight"
              subtitle={`Top doorstep solar services booked across ${location.hub}`}
              banners={SPOTLIGHT_BANNERS}
              onBannerClick={handleBannerClick}
            />

            <div className="h-2.5 bg-[#F5F5F4]" />

            {/* Section 2: New and noteworthy */}
            <section className="mx-auto w-full px-4 py-9 sm:px-6 lg:px-8 lg:py-11 xl:px-10">
              <h2 className="mb-5 text-[22px] font-extrabold tracking-tight text-[#0F0F0F] sm:text-[26px]">
                New and noteworthy
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {NEW_AND_NOTEWORTHY.map((tile) => (
                  <button
                    key={tile.title}
                    type="button"
                    onClick={() => openServicePage(tile.serviceId)}
                    className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
                  >
                    <div className="relative overflow-hidden rounded-[14px] bg-[#F5F5F4]">
                      <img
                        src={tile.image}
                        alt={tile.title}
                        loading="lazy"
                        className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.06]"
                      />
                      {tile.badge && (
                        <span
                          className={`absolute left-2 top-2 rounded-md px-2 py-0.5 text-[10px] font-extrabold shadow-sm ${
                            tile.tone === 'red'
                              ? 'bg-[#B42318] text-white'
                              : tile.tone === 'green'
                                ? 'bg-[#1AB53A] text-white'
                                : 'bg-[#FFEC00] text-[#0F0F0F]'
                          }`}
                        >
                          {tile.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] font-bold leading-snug text-[#141414]">
                      {tile.title}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <div className="h-2.5 bg-[#F5F5F4]" />

            {/* Section 3: Most booked services */}
            <ServiceShelf
              id="sec-most-booked"
              title="Most booked services"
              subtitle="Transparent per-kW pricing · Pay only after completion"
              services={mostBooked}
              cartQtyForService={cartQtyForService}
              onQuickAdd={handleQuickAdd}
              onUpdateQty={handleUpdateQtyByService}
              onOpenDetails={(s) => openServicePage(s.id)}
            />

            {/* Interactive Before/After + Monthly Dust-Loss Estimator */}
            <SavingsShowcase
              location={location}
              onBookRecommended={(svcId, varId) => openServicePage(svcId, varId)}
            />

            {/* Section 4: Thoughtful curations */}
            <section className="mx-auto w-full px-4 py-10 sm:px-6 lg:px-8 lg:py-12 xl:px-10">
              <div className="mb-5">
                <h2 className="text-[22px] font-extrabold tracking-tight text-[#0F0F0F] sm:text-[26px]">
                  Thoughtful curations
                </h2>
                <p className="mt-1 text-[14px] font-medium text-[#666]">
                  Real rooftop transformations by Glowza crews
                </p>
              </div>
              <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                {STORY_CURATIONS.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => navigate({ view: 'story', storyId: story.id })}
                    className="group relative h-[340px] w-[220px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-[#111] text-left shadow-[0_10px_28px_rgba(15,15,15,0.12)] sm:h-[370px] sm:w-[250px]"
                  >
                    <img
                      src={story.image}
                      alt={`${story.serifTitle} ${story.sansTitle}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[10.5px] font-bold text-[#FFEC00] backdrop-blur">
                      {story.resultStat}
                    </span>

                    <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur transition group-hover:scale-110 group-hover:border-[#FFEC00] group-hover:bg-[#FFEC00] group-hover:text-[#0F0F0F]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[26px] leading-none">
                        <span className="font-serif italic font-semibold">
                          {story.serifTitle}
                        </span>{' '}
                        <span className="font-extrabold tracking-tight">
                          {story.sansTitle}
                        </span>
                      </p>
                      <p className="mt-1.5 text-[11.5px] font-medium text-white/75">
                        {story.duration} · {story.views}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <div className="h-2.5 bg-[#F5F5F4]" />

            {/* Section 5: For a deeper clean */}
            <div id="sec-deeper-clean" className="scroll-mt-24">
              <PromoCarousel
                title="For a deeper clean"
                subtitle="Go beyond water with anti-dust sealants & electrical diagnostics"
                banners={DEEPER_CLEAN_BANNERS}
                onBannerClick={handleBannerClick}
              />
            </div>

            {/* Section 6: Solar care essentials */}
            <ServiceShelf
              id="sec-essentials"
              title="Solar care essentials"
              subtitle="Routine residential washes, descaling, bird protection & audits"
              services={essentials}
              seeAllLabel="See all"
              onSeeAll={() => scrollOrNavigateSection('sec-most-booked')}
              cartQtyForService={cartQtyForService}
              onQuickAdd={handleQuickAdd}
              onUpdateQty={handleUpdateQtyByService}
              onOpenDetails={(s) => openServicePage(s.id)}
            />

            {/* Section 7: Full-Width Flagship Banner */}
            <section
              id="sec-amc-flagship"
              className="mx-auto w-full scroll-mt-24 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 xl:px-10"
            >
              <div className="relative overflow-hidden rounded-[26px] bg-[#0B0B0B] text-white shadow-[0_18px_50px_rgba(15,15,15,0.16)]">
                <img
                  src="/images/amc-shield.jpg"
                  alt="Glowza Annual AMC Shield"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-right opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/88 to-transparent" />

                <div className="relative z-10 flex min-h-[270px] flex-col justify-center p-7 sm:min-h-[300px] sm:p-11 lg:max-w-[600px]">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FFEC00] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F0F0F]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    GLOWZA AMC SHIELD · 12 MONTHS
                  </div>
                  <h2 className="mt-4 text-[28px] font-extrabold leading-[1.1] tracking-tight sm:text-[36px]">
                    Set it once. Peak power all year long.
                  </h2>
                  <p className="mt-3 max-w-[460px] text-[14.5px] leading-relaxed text-white/75">
                    12 scheduled zero-TDS DM-water visits, 2 infrared thermal audits, and priority 24-hour dispatch — locked with zero summer surge pricing.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => openServicePage('amc-shield-plan')}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FFEC00] px-6 py-3 text-[14px] font-extrabold text-[#0F0F0F] transition hover:bg-white"
                    >
                      Subscribe from ₹2,499/yr
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="text-[12.5px] font-semibold text-white/60">
                      Save ₹1,500 vs single bookings
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 8: Commercial & society care */}
            <ServiceShelf
              id="sec-commercial"
              title="Commercial & society care"
              subtitle="High-output cleaning for factories, cold storages, schools & RWAs"
              services={commercial}
              cartQtyForService={cartQtyForService}
              onQuickAdd={handleQuickAdd}
              onUpdateQty={handleUpdateQtyByService}
              onOpenDetails={(s) => openServicePage(s.id)}
            />

            <div className="h-2.5 bg-[#F5F5F4]" />

            {/* Section 9: SEO Paragraph & Quick Link Pills */}
            <section className="mx-auto w-full px-4 py-10 sm:px-6 lg:px-8 lg:py-12 xl:px-10">
              <div className="max-w-[780px]">
                <h2 className="text-[20px] font-extrabold text-[#0F0F0F] sm:text-[22px]">
                  Solar panel cleaning services at your doorstep in {location.city}
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#545454]">
                  Dust, industrial soot, pollen, and bird droppings across North India routinely slash rooftop solar generation by 12% to 22% every month. Glowza brings trained, harness-certified technicians, mobile zero-TDS de-mineralized water tanks, soft non-abrasive rotary brushes, and infrared thermal cameras straight to {location.area} and nearby localities — helping your panels stay spotless and deliver maximum bill savings year-round.
                </p>
              </div>

              <h3 className="mt-7 text-[16px] font-extrabold text-[#0F0F0F]">
                Popular solar services in {location.city}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR_SEARCH_PILLS.map((pill) => (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => {
                      const keyword = pill.toLowerCase().includes('pigeon')
                        ? 'pigeon'
                        : pill.toLowerCase().includes('hard')
                          ? 'hard'
                          : pill.toLowerCase().includes('amc')
                            ? 'amc'
                            : pill.toLowerCase().includes('nano')
                              ? 'nano'
                              : pill.toLowerCase().includes('thermal')
                                ? 'thermal'
                                : pill.toLowerCase().includes('inverter')
                                  ? 'inverter'
                                  : pill.toLowerCase().includes('factory')
                                    ? 'factory'
                                    : pill.toLowerCase().includes('society')
                                      ? 'society'
                                      : pill.toLowerCase().includes('robotic')
                                        ? 'robotic'
                                        : pill.toLowerCase().includes('kit')
                                          ? 'kit'
                                          : 'wash';
                      handleQuickSearch(keyword);
                    }}
                    className="rounded-lg bg-[#F5F5F4] px-3.5 py-2 text-[12.5px] font-semibold text-[#333] transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer
        location={location}
        onReplayIntro={() => replayIntro()}
        onOpenLocation={() => navigate({ view: 'location' })}
        onQuickSearch={handleQuickSearch}
      />

      {/* Persistent Floating Liquid-Glass Bottom Dock */}
      <BottomDock
        activeTab={activeTab}
        isDark={route.view === 'story'}
        onSelectTab={handleDockSelect}
      />

      {/* Subtle Floating Cart Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0F0F0F] px-5 py-2.5 text-[13px] font-bold text-white shadow-xl"
        >
          <span className="text-[#FFEC00]">●</span> {toast}
        </div>
      )}
    </div>
  );
}
