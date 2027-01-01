import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import type { LocationOption, ServiceItem, ServiceVariant } from '../types';
import { ServiceCard } from '../components/ServiceCard';

interface ServicePageProps {
  service: ServiceItem;
  relatedServices: ServiceItem[];
  location: LocationOption;
  initialVariantId?: string;
  cartQtyForService: (serviceId: string) => number;
  onBack: () => void;
  onAddToCart: (service: ServiceItem, variant: ServiceVariant) => void;
  onBookNow: (service: ServiceItem, variant: ServiceVariant) => void;
  onQuickAdd: (service: ServiceItem) => void;
  onUpdateQty: (serviceId: string, delta: number) => void;
  onOpenService: (service: ServiceItem) => void;
}

const CATEGORY_LABEL: Record<ServiceItem['category'], string> = {
  wash: 'Panel Cleaning',
  amc: 'Annual AMC Plans',
  coatings: 'Protection & Kits',
  birds: 'Bird Proofing',
  repair: 'Thermal & Audits',
  commercial: 'Commercial Solar',
};

export function ServicePage({
  service,
  relatedServices,
  location,
  initialVariantId,
  cartQtyForService,
  onBack,
  onAddToCart,
  onBookNow,
  onQuickAdd,
  onUpdateQty,
  onOpenService,
}: ServicePageProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    initialVariantId && service.variants.some((v) => v.id === initialVariantId)
      ? initialVariantId
      : service.variants[0]?.id ?? '',
  );

  useEffect(() => {
    setSelectedVariantId(
      initialVariantId && service.variants.some((v) => v.id === initialVariantId)
        ? initialVariantId
        : service.variants[0]?.id ?? '',
    );
  }, [service, initialVariantId]);

  const activeVariant =
    service.variants.find((v) => v.id === selectedVariantId) ?? service.variants[0];
  const savePct = Math.round(
    ((activeVariant.mrp - activeVariant.price) / activeVariant.mrp) * 100,
  );
  const saveAmount = activeVariant.mrp - activeVariant.price;

  return (
    <div className="min-h-[80vh] bg-[#FAFAFA] pb-28">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#ECECE8] bg-white">
        <div className="mx-auto flex w-full items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex min-w-0 items-center gap-2 text-[13px]">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2E2DE] bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#0F0F0F] transition hover:border-[#0F0F0F] hover:bg-[#FFEC00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#999]" />
            <span className="hidden text-[#666] sm:inline">
              {CATEGORY_LABEL[service.category]}
            </span>
            <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-[#999] sm:inline" />
            <span className="truncate font-bold text-[#0F0F0F]">
              {service.title}
            </span>
          </div>

          <span className="hidden shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#1AB53A] sm:inline-flex">
            <span className="gz-eta-dot h-2 w-2 rounded-full bg-[#1AB53A]" />
            {location.slotLabel} in {location.area}
          </span>
        </div>
      </div>

      {/* Main 2-Column Full Page Layout */}
      <div className="mx-auto w-full px-4 py-7 sm:px-6 lg:px-8 lg:py-9 xl:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Gallery, Details, Inclusions, Process, Reviews */}
          <div className="space-y-6 lg:col-span-7">
            {/* Hero Image Card */}
            <div className="overflow-hidden rounded-[24px] border border-[#EBEBE7] bg-white shadow-[0_8px_28px_rgba(15,15,15,0.05)]">
              <div className="relative h-[280px] w-full bg-[#111] sm:h-[410px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
                  {service.badge && (
                    <span className="rounded-full bg-[#FFEC00] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F0F0F]">
                      {service.badge.text}
                    </span>
                  )}
                  <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                    {CATEGORY_LABEL[service.category]}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-semibold">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFEC00] px-2.5 py-0.5 font-extrabold text-[#0F0F0F]">
                      <Star className="h-3.5 w-3.5 fill-[#0F0F0F]" />
                      {service.rating.toFixed(2)} ({service.reviewCount} reviews)
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-0.5 backdrop-blur">
                      <Clock className="h-3.5 w-3.5" />
                      {activeVariant.duration}
                    </span>
                  </div>
                  <h1 className="mt-2.5 text-[28px] font-extrabold leading-tight tracking-tight sm:text-[34px]">
                    {service.title}
                  </h1>
                </div>
              </div>

              <div className="p-6">
                <p className="text-[15px] leading-relaxed text-[#3E3E3E]">
                  {service.shortSummary}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-[#F7F7F5] p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                      Water Spec
                    </p>
                    <p className="mt-1 text-[13.5px] font-extrabold text-[#0F0F0F]">
                      0–15 TDS DM Pure
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F7F7F5] p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                      Safety Standard
                    </p>
                    <p className="mt-1 text-[13.5px] font-extrabold text-[#0F0F0F]">
                      Harness Certified
                    </p>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-[#F7F7F5] p-3.5 sm:col-span-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                      Proof
                    </p>
                    <p className="mt-1 text-[13.5px] font-extrabold text-[#0F0F0F]">
                      Before/After Photos
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What's included */}
            <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6 shadow-[0_6px_22px_rgba(15,15,15,0.04)]">
              <h2 className="flex items-center gap-2 text-[19px] font-extrabold text-[#0F0F0F]">
                <ShieldCheck className="h-5 w-5 text-[#1AB53A]" />
                What’s included in this service
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F8F8F6] p-3 text-[13.5px] font-medium text-[#222]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1AB53A]" />
                    <span className="leading-snug">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4-Step Process */}
            <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6 shadow-[0_6px_22px_rgba(15,15,15,0.04)]">
              <h2 className="text-[19px] font-extrabold text-[#0F0F0F]">
                How Glowza performs it
              </h2>
              <ol className="mt-4 space-y-3.5">
                {service.processSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F0F0F] text-[12.5px] font-extrabold text-[#FFEC00]">
                      {i + 1}
                    </span>
                    <p className="pt-0.5 text-[14px] font-medium leading-relaxed text-[#2C2C2C]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Customer Reviews */}
            <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6 shadow-[0_6px_22px_rgba(15,15,15,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[19px] font-extrabold text-[#0F0F0F]">
                  Verified customer reviews
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F8EC] px-3 py-1 text-[12px] font-bold text-[#12892B]">
                  <Star className="h-3.5 w-3.5 fill-[#12892B]" />
                  {service.rating.toFixed(2)} avg · {service.reviewCount}
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {service.reviews.map((rev) => (
                  <div
                    key={rev.name + rev.date}
                    className="rounded-2xl border border-[#EFEFED] bg-[#FAFAFA] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[14px] font-bold text-[#0F0F0F]">
                        {rev.name}{' '}
                        <span className="font-normal text-[#666]">
                          · {rev.area} · {rev.date}
                        </span>
                      </p>
                      <span className="inline-flex items-center gap-0.5 rounded-md bg-[#E7F8EC] px-2 py-0.5 text-[11.5px] font-bold text-[#12892B]">
                        <Star className="h-3 w-3 fill-[#12892B]" />
                        {rev.rating}.0
                      </span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3A3A]">
                      “{rev.text}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT STICKY COLUMN: Variant Selector & Booking Box */}
          <aside className="lg:sticky lg:top-[90px] lg:col-span-5">
            <div className="rounded-[24px] border border-[#E5E5E0] bg-white p-6 shadow-[0_14px_40px_rgba(15,15,15,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[18px] font-extrabold text-[#0F0F0F]">
                  Select system size / package
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFEC00]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#0F0F0F]">
                  <Sparkles className="h-3 w-3" />
                  Fixed pricing
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {service.variants.map((v) => {
                  const selected = v.id === activeVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                        selected
                          ? 'border-[#0F0F0F] bg-[#FAF9EE] shadow-[0_0_0_1px_#0F0F0F]'
                          : 'border-[#E6E6E2] bg-white hover:border-[#888]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[14.5px] font-bold text-[#0F0F0F]">
                          {v.label}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#666]">
                          {v.subtitle}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#545454]">
                          <Clock className="h-3 w-3" />
                          {v.duration}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[17px] font-extrabold text-[#0F0F0F]">
                          ₹{v.price.toLocaleString('en-IN')}
                        </p>
                        <p className="text-[12px] text-[#888] line-through">
                          ₹{v.mrp.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Price Summary */}
              <div className="mt-5 flex items-baseline justify-between border-t border-[#EFEFED] pt-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                    Selected total
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-2">
                    <span className="text-[28px] font-extrabold leading-none text-[#0F0F0F]">
                      ₹{activeVariant.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[14px] text-[#888] line-through">
                      ₹{activeVariant.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
                {savePct > 0 && (
                  <span className="rounded-full bg-[#E7F8EC] px-3 py-1 text-[12px] font-extrabold text-[#12892B]">
                    Save ₹{saveAmount.toLocaleString('en-IN')} ({savePct}%)
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(service, activeVariant)}
                  className="rounded-full border border-[#0F0F0F] bg-white py-3.5 text-[14px] font-extrabold text-[#0F0F0F] transition hover:bg-[#FAF9EE]"
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => onBookNow(service, activeVariant)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F0F0F] py-3.5 text-[14px] font-extrabold text-[#FFEC00] shadow-md transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                >
                  Book now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F7F7F5] px-3.5 py-2.5 text-[12px] font-semibold text-[#444]">
                <MapPin className="h-4 w-4 shrink-0 text-[#0F0F0F]" />
                <span>
                  Dispatching to <strong className="text-[#0F0F0F]">{location.area}, {location.city}</strong> · Pay after wash
                </span>
              </div>

              <p className="mt-3 text-center text-[11.5px] font-medium text-[#666]">
                Use coupon <strong className="text-[#0F0F0F]">GLOWZA20</strong> at checkout for 20% off your first visit.
              </p>
            </div>
          </aside>
        </div>

        {/* Related Services */}
        <section className="mt-14 border-t border-[#EAEAE6] pt-10">
          <h2 className="mb-5 text-[22px] font-extrabold tracking-tight text-[#0F0F0F]">
            Frequently booked together
          </h2>
          <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {relatedServices.map((rel) => (
              <ServiceCard
                key={rel.id}
                service={rel}
                cartQty={cartQtyForService(rel.id)}
                onQuickAdd={onQuickAdd}
                onUpdateQty={onUpdateQty}
                onOpenDetails={onOpenService}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
