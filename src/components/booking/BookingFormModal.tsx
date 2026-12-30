import React, { useState, useEffect } from 'react';
import { useBusiness } from '@/contexts/BusinessContext';
import {
  Car,
  Calendar,
  Clock,
  MapPin,
  Users,
  User,
  Phone,
  Mail,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  UploadCloud,
  FileText,
} from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { OfflinePaymentInstructions } from './OfflinePaymentInstructions';
import { ReceiptUploadModal } from './ReceiptUploadModal';
import { bookingService } from '@/services/bookingService';
import { useAuth } from '@/contexts/AuthContext';
import { Booking, PaymentMethod, ServiceType, Vehicle, TempoTraveller, TourPackage } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { POPULAR_LOCATIONS } from '@/utils/constants';

export const indiaDate = (days = 0) =>
  new Date(Date.now() + 19800000 + days * 86400000).toISOString().slice(0, 10);
const addDays = (date: string, days: number) =>
  new Date(Date.parse(date) + days * 86400000).toISOString().slice(0, 10);

interface BookingFormModalProps {
  initial?: { pickup: string; destination: string; date: string; count: number };
  isOpen: boolean;
  onClose: () => void;
  serviceType?: ServiceType;
  selectedItem?: Vehicle | TempoTraveller | TourPackage | null;
  onBookingCreated?: (booking: Booking) => void;
}

export const BookingFormModal: React.FC<BookingFormModalProps> = ({
  isOpen,
  onClose,
  serviceType = 'car_rental',
  selectedItem,
  initial,
  onBookingCreated,
}) => {
  const { user, profile } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState<boolean>(false);

  const { settings } = useBusiness();
  const [requestId, setRequestId] = useState('');
  const [failed, setFailed] = useState(false);
  const capacity =
    selectedItem && 'seating' in selectedItem
      ? Number(selectedItem.seating)
      : { car_rental: 8, tempo_traveller: 26, tour_package: 50 }[serviceType];
  const tour = selectedItem && 'destinations' in selectedItem ? selectedItem : null;
  const nights = Math.max(0, (tour?.itinerary?.length || parseInt(tour?.duration || '') || 1) - 1);
  // Form State
  const [currentService, setCurrentService] = useState<ServiceType>(serviceType);
  const [itemTitle, setItemTitle] = useState<string>('');
  const [itemId, setItemId] = useState<string | null>(null);
  const [pickupLocation, setPickupLocation] = useState<string>('Tirupati Railway Station');
  const [destination, setDestination] = useState<string>('Tirumala Balaji Temple');

  // Default dates
  const todayStr = indiaDate();
  const [pickupDate, setPickupDate] = useState<string>(todayStr);
  const [pickupTime, setPickupTime] = useState<string>('06:00');
  const [returnDate, setReturnDate] = useState<string>(todayStr);
  const [returnTime, setReturnTime] = useState<string>('20:00');
  const [passengerCount, setPassengerCount] = useState<number>(4);

  // Customer State
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerAddress, setCustomerAddress] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pay_to_driver');
  const days = Math.max(1, 1 + (Date.parse(returnDate) - Date.parse(pickupDate)) / 86400000);
  const estimatedAmount =
    selectedItem && 'price_per_day' in selectedItem
      ? Number(selectedItem.price_per_day) * days
      : Number(tour?.starting_price || 0);

  useEffect(() => {
    if (!isOpen) return;
    const date = initial?.date || indiaDate(1);
    setRequestId(crypto.randomUUID());
    setFailed(false);
    setItemTitle(
      selectedItem
        ? 'name' in selectedItem
          ? selectedItem.name
          : selectedItem.title
        : { car_rental: 'Car rental', tempo_traveller: 'Tempo traveller', tour_package: 'Custom tour' }[
            serviceType
          ],
    );
    setItemId(selectedItem?.id || null);
    setPickupLocation(initial?.pickup.trim() || 'Tirupati Railway Station');
    setDestination(initial?.destination.trim() || tour?.destinations.join(' → ') || 'Tirumala');
    setPassengerCount(initial?.count || Math.min(4, capacity));
    setPickupDate(date);
    setReturnDate(addDays(date, nights));
    setPickupTime('06:00');
    setReturnTime('20:00');
    setCurrentService(serviceType);
    setSpecialRequests('');
    setPaymentMethod('pay_to_driver');
  }, [isOpen, selectedItem, serviceType]);

  useEffect(() => {
    if (profile) {
      if (profile.full_name && !customerName) setCustomerName(profile.full_name);
      if (profile.email && !customerEmail) setCustomerEmail(profile.email);
      if (profile.phone && !customerPhone) setCustomerPhone(profile.phone);
      if (profile.address && !customerAddress) setCustomerAddress(profile.address);
    }
  }, [profile]);

  const tripError = () => {
    const start = Date.parse(pickupDate + 'T' + pickupTime + '+05:30');
    const end = Date.parse(returnDate + 'T' + returnTime + '+05:30');
    if (!Number.isFinite(start) || start <= Date.now()) return 'Choose a future pickup time in India (IST).';
    if (!Number.isFinite(end) || end <= start || returnDate < addDays(pickupDate, nights))
      return 'Choose a return after pickup that covers the full trip.';
    if (!Number.isInteger(passengerCount) || passengerCount < 1 || passengerCount > capacity)
      return 'Check the passenger count.';
    if (pickupLocation.trim().toLowerCase() === destination.trim().toLowerCase())
      return 'Enter a different destination or include your intermediate stops.';
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (step === 1) {
      if (!itemTitle.trim()) {
        setError('Please specify vehicle or tour package');
        return;
      }
      if (!pickupLocation.trim() || !destination.trim()) {
        setError('Please enter pickup and destination locations');
        return;
      }
      const issue = tripError();
      if (issue) {
        setError(issue);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!customerName.trim() || customerName.trim().length < 2) {
        setError('Please enter customer full name');
        return;
      }
      const cleanPhone = customerPhone.replace(/\D/g, '');
      if (!/^(91)?[6-9][0-9]{9}$/.test(cleanPhone) || /[^+0-9 ()-]/.test(customerPhone)) {
        setError('Please enter a valid 10-digit Indian mobile number');
        return;
      }
      if (!customerEmail.trim() || !customerEmail.includes('@')) {
        setError('Please enter a valid email address for booking confirmation');
        return;
      }
      setStep(3);
    }
  };

  const handleCreateBooking = async () => {
    if (isSubmitting || !requestId) return;
    const issue = tripError();
    if (issue) {
      setStep(1);
      setError(issue);
      return;
    }
    setIsSubmitting(true);
    setError(null);

    try {
      const newBooking = await bookingService.createBooking({
        requestId,
        user_id: user?.id || null,
        service_type: currentService,
        item_id: itemId,
        item_title: itemTitle,
        pickup_location: pickupLocation,
        destination: destination,
        pickup_date: pickupDate,
        pickup_time: pickupTime,
        return_date: returnDate,
        return_time: returnTime,
        passenger_count: Number(passengerCount) || 1,
        customer_name: customerName.trim(),
        customer_phone: customerPhone.replace(/\D/g, '').slice(-10),
        customer_email: customerEmail.trim(),
        customer_address: customerAddress.trim() || null,
        special_requests: specialRequests.trim() || null,
        estimated_amount: Number(estimatedAmount) || 0,
        payment_method: paymentMethod,
      });

      setCreatedBooking(newBooking);
      setStep(4);
      if (onBookingCreated) onBookingCreated(newBooking);
    } catch {
      setFailed(true);
      setError('We could not verify this request. Check with our team before booking again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    if (isSubmitting) return;
    setStep(1);
    setCreatedBooking(null);
    setError(null);
    onClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={resetAndClose}
        title={step === 4 ? 'Request received' : 'Book Sri Keerthi Travels'}
        subtitle={
          step === 4
            ? `Reference Code: ${createdBooking?.reference_code}`
            : `Step ${step} of 3 — ${
                step === 1 ? 'Journey Details (IST)' : step === 2 ? 'Passenger Info' : 'Payment & Review'
              }`
        }
        maxWidth={step === 4 ? '3xl' : '2xl'}
      >
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span role="alert" ref={(el) => el?.scrollIntoView({ block: 'nearest' })}>
              {error}
              {failed && (
                <a
                  className="block underline font-bold mt-2"
                  target="_blank"
                  rel="noreferrer"
                  href={
                    'https://wa.me/91' +
                    settings.whatsapp_number +
                    '?text=' +
                    encodeURIComponent(
                      'Please check request SKT-' +
                        requestId.replaceAll('-', '').slice(0, 12).toUpperCase() +
                        ' before booking. ' +
                        itemTitle +
                        ' for ' +
                        passengerCount +
                        ' passengers: ' +
                        pickupLocation +
                        ' to ' +
                        destination +
                        ', ' +
                        pickupDate +
                        ' ' +
                        pickupTime +
                        ' to ' +
                        returnDate +
                        ' ' +
                        returnTime +
                        ' IST. ' +
                        customerName,
                    )
                  }
                >
                  Check with Sri Keerthi on WhatsApp ↗
                </a>
              )}
            </span>
          </div>
        )}

        {/* STEP 1: JOURNEY & VEHICLE DETAILS */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Vehicle / Tour Selection
              </label>
              <input
                type="text"
                readOnly={!!selectedItem}
                value={itemTitle}
                onChange={(e) => setItemTitle(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-medium"
                placeholder="e.g. Toyota Innova Crysta / 17-Seater Tempo"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Pickup Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gold-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    list="pickup-locations"
                    className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    placeholder="e.g. Tirupati Railway Station"
                    required
                  />
                  <datalist id="pickup-locations">
                    {POPULAR_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Destination / Route
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gold-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    placeholder="e.g. Tirumala / Kanipakam / Srikalahasti"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Dates & Times */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => {
                      const date = e.target.value;
                      setPickupDate(date);
                      if (date && (tour || returnDate < date)) setReturnDate(addDays(date, nights));
                    }}
                    min={todayStr}
                    className="w-full bg-slate-50 text-slate-900 text-xs px-2.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full bg-slate-50 text-slate-900 text-xs px-2.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Return Date
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={pickupDate ? addDays(pickupDate, nights) : todayStr}
                    className="w-full bg-slate-50 text-slate-900 text-xs px-2.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="w-full bg-slate-50 text-slate-900 text-xs px-2.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Passenger Count
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-gold-500 absolute left-3.5 top-3" />
                <input
                  type="number"
                  min="1"
                  max={capacity}
                  value={passengerCount}
                  onChange={(e) => setPassengerCount(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="inline-flex items-center space-x-2 bg-navy-900 hover:bg-navy-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all"
              >
                <span>Continue to Passenger Details</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: CUSTOMER CONTACT INFO */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name of Primary Passenger
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gold-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                  placeholder="e.g. Ramesh Naidu"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  10-Digit Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gold-500 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    placeholder="9876543210"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gold-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                    placeholder="name@gmail.com"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Residential Address / Hotel in Tirupati (Optional)
              </label>
              <input
                type="text"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                placeholder="Hotel Grand World / Residence Address"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Special Requests / Senior Citizen Assistance (Optional)
              </label>
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                rows={2}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                placeholder="Wheelchair assistance, baby seat, extra luggage roof carrier..."
              />
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep(1);
                }}
                className="inline-flex items-center space-x-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center space-x-2 bg-navy-900 hover:bg-navy-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all"
              >
                <span>Proceed to Payment Mode</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: FARE SUMMARY & OFFLINE PAYMENT SELECTION */}
        {step === 3 && (
          <div className="space-y-5">
            {/* Booking Summary Box */}
            <div className="bg-navy-950 text-white rounded-2xl p-5 border border-navy-800 space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-navy-800">
                <div>
                  <span className="text-xs text-gold-400 font-semibold uppercase tracking-wider">
                    Service Selected
                  </span>
                  <h4 className="text-base font-bold text-white">{itemTitle}</h4>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Estimated fare</span>
                  <span className="text-xl font-extrabold text-gold-400">
                    {estimatedAmount ? formatCurrency(estimatedAmount) : 'Quote on request'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div>
                  <span className="text-slate-400 block">Pickup:</span>
                  <span className="font-medium text-white">
                    {pickupLocation} ({pickupDate} {pickupTime})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Destination:</span>
                  <span className="font-medium text-white">
                    {destination} · Return {returnDate} {returnTime} IST · {passengerCount} travellers
                  </span>
                </div>
              </div>
            </div>

            {/* Offline Payment Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Payment preference · Wait for availability and final fare before paying
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: 'upi_payment',
                    title: 'UPI / QR Payment',
                    desc: 'Instant PhonePe, Google Pay, Paytm transfer',
                    icon: CreditCard,
                  },
                  {
                    id: 'bank_transfer',
                    title: 'Bank Transfer (NEFT/IMPS)',
                    desc: 'Direct transfer to State Bank of India account',
                    icon: CreditCard,
                  },
                  {
                    id: 'pay_at_office',
                    title: 'Pay at Tirupati Office',
                    desc: 'Pay cash or card at our RTC counter',
                    icon: MapPin,
                  },
                  {
                    id: 'pay_to_driver',
                    title: 'Pay to Chauffeur',
                    desc: 'Pay cash directly to driver upon pickup',
                    icon: User,
                  },
                ]
                  .filter((item) => estimatedAmount || item.id.startsWith('pay_'))
                  .map((item) => {
                    const selected = paymentMethod === item.id;
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        role="button"
                        aria-pressed={selected}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setPaymentMethod(item.id as PaymentMethod);
                          }
                        }}
                        onClick={() => setPaymentMethod(item.id as PaymentMethod)}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                          selected
                            ? 'border-gold-500 bg-gold-50/50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                              selected ? 'bg-gold-500 text-navy-950' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-slate-900">{item.title}</h5>
                            <p className="text-[11px] text-slate-500">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setError(null);
                  setStep(2);
                }}
                className="inline-flex items-center space-x-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleCreateBooking}
                disabled={isSubmitting}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-7 py-3 rounded-xl text-sm font-bold shadow-gold-glow disabled:opacity-50 transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send request</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: SUCCESS & OFFLINE PAYMENT INSTRUCTIONS */}
        {step === 4 && createdBooking && (
          <div className="space-y-6">
            <div className="text-center bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-emerald-950">
                Pending availability and fare confirmation
              </h4>
              <p className="text-xs text-emerald-800 mt-1">
                Booking Reference Code:{' '}
                <strong className="text-sm font-mono text-emerald-950 select-all">
                  {createdBooking.reference_code}
                </strong>
              </p>
            </div>

            {/* Offline Payment Details */}
            {(paymentMethod === 'upi_payment' || paymentMethod === 'bank_transfer') && (
              <OfflinePaymentInstructions
                amount={createdBooking.estimated_amount}
                referenceCode={createdBooking.reference_code}
              />
            )}

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              {(paymentMethod === 'upi_payment' || paymentMethod === 'bank_transfer') && (
                <button
                  type="button"
                  onClick={() => setIsReceiptModalOpen(true)}
                  className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all"
                >
                  <UploadCloud className="w-4 h-4 text-gold-400" />
                  <span>Upload Payment Receipt / Screenshot</span>
                </button>
              )}

              <button
                type="button"
                onClick={resetAndClose}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
              >
                Done & Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Embedded Receipt Upload Modal */}
      {createdBooking && (
        <ReceiptUploadModal
          isOpen={isReceiptModalOpen}
          onClose={() => setIsReceiptModalOpen(false)}
          bookingId={createdBooking.id}
          bookingReference={createdBooking.reference_code}
        />
      )}
    </>
  );
};
