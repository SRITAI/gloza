import { Minus, Plus, Star } from 'lucide-react';
import type { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  cartQty: number;
  onQuickAdd: (service: ServiceItem) => void;
  onUpdateQty: (serviceId: string, delta: number) => void;
  onOpenDetails: (service: ServiceItem) => void;
}

export function ServiceCard({
  service,
  cartQty,
  onQuickAdd,
  onUpdateQty,
  onOpenDetails,
}: ServiceCardProps) {
  const badgeCls =
    service.badge?.tone === 'green'
      ? 'bg-[#1AB53A] text-white'
      : service.badge?.tone === 'red'
        ? 'bg-[#B42318] text-white'
        : service.badge?.tone === 'yellow'
          ? 'bg-[#FFEC00] text-[#0F0F0F]'
          : 'bg-[#0F0F0F] text-white';

  return (
    <article className="group flex w-[238px] shrink-0 flex-col sm:w-[258px] lg:w-[276px]">
      {/* Rounded Photo + Overlapping Urban Company "Add" Button */}
      <div className="relative">
        <button
          type="button"
          onClick={() => onOpenDetails(service)}
          className="block w-full overflow-hidden rounded-[16px] bg-[#F5F5F5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
        >
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-[196px] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </button>

        {service.badge && (
          <span
            className={`pointer-events-none absolute left-2.5 top-2.5 rounded-md px-2 py-0.5 text-[10.5px] font-bold tracking-wide shadow-sm ${badgeCls}`}
          >
            {service.badge.text}
          </span>
        )}

        {/* Overlapping White Add / Stepper Pill */}
        <div className="absolute -bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
          {cartQty > 0 ? (
            <div className="inline-flex h-[34px] min-w-[98px] items-center justify-between rounded-lg border border-[#0F0F0F] bg-[#0F0F0F] px-1.5 text-white shadow-[0_6px_16px_rgba(15,15,15,0.2)]">
              <button
                type="button"
                onClick={() => onUpdateQty(service.id, -1)}
                className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-white/15"
                aria-label={`Remove one ${service.title}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 text-[13px] font-bold text-[#FFEC00]">
                {cartQty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(service.id, 1)}
                className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-white/15"
                aria-label={`Add one more ${service.title}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                service.variants.length > 1
                  ? onOpenDetails(service)
                  : onQuickAdd(service)
              }
              className="h-[34px] min-w-[92px] rounded-lg border border-[#E2E2E2] bg-white px-4 text-[13px] font-extrabold text-[#0F0F0F] shadow-[0_4px_14px_rgba(15,15,15,0.1)] transition hover:border-[#0F0F0F] hover:bg-[#FFEC00]"
            >
              Add
            </button>
          )}
        </div>
      </div>

      {/* Text Meta Below Photo */}
      <div className="mt-5 flex flex-1 flex-col">
        {service.variants.length > 1 && (
          <span className="mb-0.5 text-center text-[10.5px] font-semibold text-[#757575]">
            {service.variants.length} options
          </span>
        )}
        <button
          type="button"
          onClick={() => onOpenDetails(service)}
          className="line-clamp-2 text-left text-[15px] font-bold leading-snug text-[#0F0F0F] hover:underline"
        >
          {service.title}
        </button>

        <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#545454]">
          <span className="inline-flex items-center gap-0.5 font-semibold text-[#0F0F0F]">
            <Star className="h-3.5 w-3.5 fill-[#0F0F0F] text-[#0F0F0F]" />
            {service.rating.toFixed(2)}
          </span>
          <span>({service.reviewCount})</span>
          <span>·</span>
          <span>{service.duration}</span>
        </div>

        <div className="mt-auto pt-2.5">
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#757575]">
            Starts at
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-extrabold text-[#0F0F0F]">
              ₹{service.startsAt.toLocaleString('en-IN')}
            </span>
            <span className="text-[13px] text-[#888] line-through">
              ₹{service.mrp.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
