import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { PROMO_CODES, TIME_SLOTS } from '../data/glowzaData';
import type { CartItem, ConfirmedBooking, LocationOption } from '../types';

interface CartPageProps {
  items: CartItem[];
  location: LocationOption;
  onBack: () => void;
  onExplore: () => void;
  onViewBookings: () => void;
  onUpdateQty: (serviceId: string, variantId: string, delta: number) => void;
  onRemoveItem: (serviceId: string, variantId: string) => void;
  onConfirmBooking: (booking: ConfirmedBooking) => void;
}

function getNextDates() {
  const out: { value: string; day: string; dateNum: string; label: string }[] = [];
  const today = new Date();
  for (let i = 0; i < 4; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const label =
      i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' });
    out.push({
      value: d.toISOString().slice(0, 10),
      day: label,
      dateNum: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      label: `${label}, ${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`,
    });
  }
  return out;
}

export function CartPage({
  items,
  location,
  onBack,
  onExplore,
  onViewBookings,
  onUpdateQty,
  onRemoveItem,
  onConfirmBooking,
}: CartPageProps) {
  const dates = useMemo(() => getNextDates(), []);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(dates[0].label);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0].label);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const mrpTotal = items.reduce((s, it) => s + it.mrp * it.qty, 0);
  const promoObj = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const discount = promoObj
    ? promoObj.type === 'pct'
      ? Math.min(400, Math.round((subtotal * promoObj.value) / 100))
      : Math.min(subtotal, promoObj.value)
    : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setPromoError('Invalid code. Try GLOWZA20, SUNSHINE100, or SOLAR50');
    }
  };

  const handlePlaceBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.replace(/\D/g, '').length < 10 || !address.trim()) {
      setFormError('Please enter your name, a valid 10-digit phone number, and rooftop address.');
      return;
    }
    setFormError(null);
    const booking: ConfirmedBooking = {
      id: `GZ-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString('en-IN'),
      date: selectedDate,
      timeSlot: selectedSlot,
      address: `${address.trim()}, ${location.area}, ${location.city}`,
      phone: phone.trim(),
      customerName: customerName.trim(),
      locality: `${location.area}, ${location.city}`,
      items: [...items],
      subtotal,
      discount,
      total,
      promoCode: appliedPromo ?? undefined,
      status: 'Scheduled',
    };
    setConfirmed(booking);
    onConfirmBooking(booking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
            {confirmed ? 'Booking Confirmed' : 'Cart & Slot Checkout'}
          </h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        {confirmed ? (
          <div className="mx-auto max-w-[560px] rounded-[26px] border border-[#E8E8E4] bg-white p-8 text-center shadow-[0_12px_36px_rgba(15,15,15,0.06)]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E7F8EC] text-[#1AB53A]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="mt-4 inline-block rounded-full bg-[#FFEC00] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#0F0F0F]">
              Booking ID: {confirmed.id}
            </p>
            <h2 className="mt-3 text-[28px] font-extrabold text-[#0F0F0F]">
              Your solar crew slot is locked!
            </h2>
            <p className="mt-2 text-[14.5px] text-[#545454]">
              Thank you, <strong className="text-[#0F0F0F]">{confirmed.customerName}</strong>. Our Glowza team will arrive on{' '}
              <strong className="text-[#0F0F0F]">{confirmed.date}</strong> ({confirmed.timeSlot}).
            </p>

            <div className="mt-6 rounded-2xl border border-[#ECECE8] bg-[#FAF9EE] p-5 text-left text-[13.5px]">
              <div className="flex justify-between gap-4 py-1.5">
                <span className="text-[#666]">Services</span>
                <span className="text-right font-bold text-[#0F0F0F]">
                  {confirmed.items.map((i) => `${i.title} × ${i.qty}`).join(', ')}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <span className="text-[#666]">Address</span>
                <span className="max-w-[280px] text-right font-semibold text-[#0F0F0F]">
                  {confirmed.address}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <span className="text-[#666]">Phone</span>
                <span className="font-semibold text-[#0F0F0F]">{confirmed.phone}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-[#E6E2C4] pt-3">
                <span className="font-bold text-[#0F0F0F]">Payable after wash</span>
                <span className="text-[19px] font-extrabold text-[#0F0F0F]">
                  ₹{confirmed.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onViewBookings}
                className="rounded-full border border-[#0F0F0F] bg-white py-3 text-[14px] font-extrabold text-[#0F0F0F] hover:bg-[#FAF9EE]"
              >
                View My Bookings
              </button>
              <button
                type="button"
                onClick={onExplore}
                className="rounded-full bg-[#0F0F0F] py-3 text-[14px] font-extrabold text-[#FFEC00] hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
              >
                Back to Home
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="mx-auto max-w-[460px] rounded-[24px] border border-[#EBEBE7] bg-white p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F5F4] text-[#777]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-[22px] font-extrabold text-[#0F0F0F]">
              Your booking cart is empty
            </h2>
            <p className="mt-2 text-[14px] text-[#666]">
              Explore rooftop DM-water washing, bird netting, or annual AMC plans to lock your slot.
            </p>
            <button
              type="button"
              onClick={onExplore}
              className="mt-6 rounded-full bg-[#0F0F0F] px-7 py-3 text-[14px] font-extrabold text-[#FFEC00] hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
            >
              Browse services
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceBooking} className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT: Cart items + Schedule + Address */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6">
                <h2 className="mb-4 text-[18px] font-extrabold text-[#0F0F0F]">
                  Selected services ({items.reduce((s, i) => s + i.qty, 0)})
                </h2>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={`${item.serviceId}-${item.variantId}`}
                      className="flex flex-col gap-3 rounded-2xl border border-[#EFEFED] p-4 sm:flex-row sm:items-center"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-18 w-18 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-bold text-[#0F0F0F]">{item.title}</p>
                        <p className="text-[12.5px] text-[#666]">{item.variantLabel}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="inline-flex items-center gap-1 rounded-lg bg-[#0F0F0F] px-1.5 py-1 text-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.serviceId, item.variantId, -1)}
                            className="p-0.5 hover:text-[#FFEC00]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[20px] text-center text-[13px] font-bold text-[#FFEC00]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.serviceId, item.variantId, 1)}
                            className="p-0.5 hover:text-[#FFEC00]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[15px] font-extrabold text-[#0F0F0F]">
                            ₹{(item.price * item.qty).toLocaleString('en-IN')}
                          </p>
                          <p className="text-[11px] text-[#888] line-through">
                            ₹{(item.mrp * item.qty).toLocaleString('en-IN')}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.serviceId, item.variantId)}
                          className="text-[#888] hover:text-[#B42318]"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Cool-panel slot */}
              <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6">
                <h2 className="flex items-center gap-2 text-[18px] font-extrabold text-[#0F0F0F]">
                  <Calendar className="h-5 w-5" />
                  Pick date &amp; cool-panel slot
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {dates.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setSelectedDate(d.label)}
                      className={`rounded-2xl border px-3 py-3 text-center transition ${
                        selectedDate === d.label
                          ? 'border-[#0F0F0F] bg-[#0F0F0F] text-[#FFEC00]'
                          : 'border-[#E5E5E1] bg-white text-[#222] hover:border-[#0F0F0F]'
                      }`}
                    >
                      <span className="block text-[12.5px] font-bold">{d.day}</span>
                      <span className="block text-[11.5px] opacity-80">{d.dateNum}</span>
                    </button>
                  ))}
                </div>

                <p className="mb-2.5 mt-5 flex items-center gap-1.5 text-[13.5px] font-bold text-[#0F0F0F]">
                  <Clock className="h-4 w-4" />
                  Time window
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlot(slot.label)}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${
                        selectedSlot === slot.label
                          ? 'border-[#0F0F0F] bg-[#FAF9EE] shadow-[0_0_0_1px_#0F0F0F]'
                          : 'border-[#E5E5E1] bg-white hover:border-[#999]'
                      }`}
                    >
                      <span className="block text-[13px] font-bold text-[#0F0F0F]">
                        {slot.label}
                      </span>
                      <span className="block text-[11.5px] text-[#666]">{slot.note}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Address */}
              <div className="rounded-[24px] border border-[#EBEBE7] bg-white p-6">
                <h2 className="text-[18px] font-extrabold text-[#0F0F0F]">
                  Doorstep details ({location.area}, {location.city})
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded-xl border border-[#DFDFDB] px-4 py-3 text-[13.5px] focus:border-[#0F0F0F] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="rounded-xl border border-[#DFDFDB] px-4 py-3 text-[13.5px] focus:border-[#0F0F0F] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / plot / floor / landmark"
                    className="rounded-xl border border-[#DFDFDB] px-4 py-3 text-[13.5px] focus:border-[#0F0F0F] focus:outline-none sm:col-span-2"
                  />
                </div>
                {formError && (
                  <p className="mt-2.5 text-[12.5px] font-semibold text-[#B42318]">
                    {formError}
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT STICKY: Coupon & Payment Summary */}
            <aside className="lg:sticky lg:top-[90px] lg:col-span-5">
              <div className="rounded-[24px] border border-[#E5E5E0] bg-white p-6 shadow-[0_12px_36px_rgba(15,15,15,0.06)]">
                <div className="flex items-center gap-2 text-[14px] font-extrabold text-[#0F0F0F]">
                  <Tag className="h-4 w-4" />
                  Apply coupon (try GLOWZA20)
                </div>
                <div className="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="GLOWZA20"
                    className="flex-1 rounded-xl border border-[#DFDFDB] bg-[#FAFAFA] px-3.5 py-2.5 text-[13.5px] font-semibold uppercase text-[#0F0F0F] focus:border-[#0F0F0F] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-xl bg-[#0F0F0F] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="mt-2 text-[12px] font-bold text-[#1AB53A]">
                    ✓ {appliedPromo} applied — {PROMO_CODES[appliedPromo].label}
                  </p>
                )}
                {promoError && (
                  <p className="mt-2 text-[12px] font-semibold text-[#B42318]">
                    {promoError}
                  </p>
                )}

                <div className="mt-6 space-y-2.5 border-t border-[#EFEFED] pt-5 text-[13.5px]">
                  <div className="flex justify-between text-[#545454]">
                    <span>Item total</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#1AB53A]">
                    <span>Savings vs MRP</span>
                    <span>-₹{(mrpTotal - subtotal).toLocaleString('en-IN')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between font-bold text-[#1AB53A]">
                      <span>Promo ({appliedPromo})</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#545454]">
                    <span>DM water &amp; dispatch</span>
                    <span className="font-bold text-[#1AB53A]">FREE</span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6E6E0] pt-3 text-[17px] font-extrabold text-[#0F0F0F]">
                    <span>Total (Pay after service)</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-[#0F0F0F] py-3.5 text-[15px] font-extrabold text-[#FFEC00] shadow-lg transition hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
                >
                  Confirm Booking · ₹{total.toLocaleString('en-IN')}
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-[#666]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1AB53A]" />
                  No advance needed · Pay via UPI or cash after photo proof
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
