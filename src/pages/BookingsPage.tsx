import { ArrowLeft, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import type { ConfirmedBooking } from '../types';

interface BookingsPageProps {
  bookings: ConfirmedBooking[];
  onBack: () => void;
  onExplore: () => void;
}

export function BookingsPage({
  bookings,
  onBack,
  onExplore,
}: BookingsPageProps) {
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
            My Bookings ({bookings.length})
          </h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        {bookings.length === 0 ? (
          <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F5F4] text-[#777]">
              <Calendar className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-[22px] font-extrabold text-[#0F0F0F]">
              No bookings yet
            </h2>
            <p className="mt-2 text-[14px] text-[#666]">
              Once you book a solar wash, bird netting, or annual AMC plan, your live booking ID and slot appear right here.
            </p>
            <button
              type="button"
              onClick={onExplore}
              className="mt-6 rounded-full bg-[#0F0F0F] px-7 py-3 text-[14px] font-extrabold text-[#FFEC00] hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
            >
              Explore solar services
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <article
                key={b.id}
                className="rounded-[22px] border border-[#EAEAE6] bg-white p-6 shadow-[0_6px_22px_rgba(15,15,15,0.04)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0F0F0F] px-3 py-1 text-[11.5px] font-extrabold text-[#FFEC00]">
                    {b.id}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F8EC] px-2.5 py-1 text-[11.5px] font-bold text-[#12892B]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {b.status}
                  </span>
                </div>

                <h2 className="mt-3 text-[17px] font-extrabold text-[#0F0F0F]">
                  {b.items.map((i) => `${i.title} × ${i.qty}`).join(', ')}
                </h2>

                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-[#545454]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {b.date} · {b.timeSlot}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {b.address}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F0EC] pt-3">
                  <span className="text-[12.5px] text-[#666]">
                    Booked on {b.createdAt}
                  </span>
                  <span className="text-[16px] font-extrabold text-[#0F0F0F]">
                    ₹{b.total.toLocaleString('en-IN')} · Pay after wash
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
