import { FormEvent, useEffect, useState } from 'react';
import { X, CheckCircle2, Calendar } from 'lucide-react';
import { Bike, TestRideBooking } from '../types';
import { SHOWROOMS } from '../data/storeContent';

interface TestRideModalProps {
  bike: Bike;
  open: boolean;
  onClose: () => void;
}

const TIME_SLOTS = ['10:30 AM', '12:00 PM', '2:30 PM', '4:30 PM', '6:00 PM'];
const STORAGE_KEY = 'bikesale_test_rides';

export function TestRideModal({ bike, open, onClose }: TestRideModalProps) {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(SHOWROOMS[0].city);
  const [preferredDate, setPreferredDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<TestRideBooking | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!preferredDate) {
      setError('Choose a preferred date for your ride.');
      return;
    }

    setError('');
    const booking: TestRideBooking = {
      id: `TR-${Math.floor(10000 + Math.random() * 89999)}`,
      bikeId: bike.id,
      bikeName: `${bike.brand} ${bike.name}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      preferredDate,
      timeSlot,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      const next = Array.isArray(existing) ? [booking, ...existing] : [booking];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    setConfirmed(booking);
  };

  const resetAndClose = () => {
    setConfirmed(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="test-ride-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730] rounded-xl p-6 sm:p-8 shadow-2xl animate-fade-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438]">
              Complimentary showroom ride
            </p>
            <h2
              id="test-ride-title"
              className="font-display text-2xl font-bold text-[#101216] dark:text-white mt-0.5"
            >
              Book a test ride — {bike.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close test ride form"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F4F5F7] dark:hover:bg-[#1F242E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F0FDF4] dark:bg-[#11261B] border border-[#BBF7D0] dark:border-[#1E4F33]">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
              <div className="text-sm text-[#14532D] dark:text-[#DCFCE7]">
                <p className="font-semibold">Slot reserved (Ref: {confirmed.id})</p>
                <p className="mt-1">
                  We have saved your test ride request for the <strong>{confirmed.bikeName}</strong> at
                  our {confirmed.city} hub on <strong>{confirmed.preferredDate}</strong> at{' '}
                  <strong>{confirmed.timeSlot}</strong>.
                </p>
              </div>
            </div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              Demo notice: Carry a valid Indian two-wheeler driving licence and helmet. No live SMS is
              sent in this frontend-only preview.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full h-11 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="p-3 rounded-md bg-[#FEF2F2] dark:bg-[#2A1414] border border-[#FECACA] dark:border-[#7F1D1D] text-xs font-medium text-[#991B1B] dark:text-[#FCA5A5]">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tr-name" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Full name
                </label>
                <input
                  id="tr-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="tr-phone" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Mobile number (+91)
                </label>
                <input
                  id="tr-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="9876543210"
                  className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm font-mono tabular-nums text-[#101216] dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tr-email" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Email address
                </label>
                <input
                  id="tr-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rider@example.com"
                  className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="tr-city" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Showroom hub
                </label>
                <select
                  id="tr-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                >
                  {SHOWROOMS.map((s) => (
                    <option key={s.id} value={s.city}>
                      {s.city} — {s.area.split(',')[0]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tr-date" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Preferred date
                </label>
                <div className="relative">
                  <input
                    id="tr-date"
                    type="date"
                    min={tomorrow}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tr-slot" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Time slot
                </label>
                <select
                  id="tr-slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="h-10 px-4 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-sm font-medium text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 px-5 inline-flex items-center gap-2 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Confirm slot
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
