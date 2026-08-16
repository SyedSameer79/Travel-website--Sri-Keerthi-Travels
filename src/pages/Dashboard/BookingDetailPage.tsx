import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Calendar, 
  Clock, 
  Phone, 
  Mail, 
  User, 
  CreditCard, 
  UploadCloud, 
  Printer, 
  ShieldCheck, 
  AlertCircle,
  FileText,
  ExternalLink
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { BookingStatusBadge, PaymentStatusBadge } from '@/components/common/Badge';
import { ReceiptUploadModal } from '@/components/booking/ReceiptUploadModal';
import { OfflinePaymentInstructions } from '@/components/booking/OfflinePaymentInstructions';
import { bookingService } from '@/services/bookingService';
import { paymentService } from '@/services/paymentService';
import { Booking } from '@/types';
import { formatCurrency, formatDate, formatPhone, getPaymentMethodLabel, getServiceTypeLabel } from '@/utils/formatters';

export const BookingDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [receiptUrls, setReceiptUrls] = useState<{ [id: string]: string }>({});

  const fetchDetail = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const data = await bookingService.getBookingById(id);
      if (!data) {
        setError('Booking reservation not found.');
      } else {
        setBooking(data);
        if (data.payment_receipts && data.payment_receipts.length > 0) {
          data.payment_receipts.forEach(async (rc) => {
            const url = await paymentService.getReceiptSignedUrl(rc.storage_path);
            setReceiptUrls((prev) => ({ ...prev, [rc.id]: url }));
          });
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load booking details');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (isLoading) return <LoadingSpinner fullPage message="Loading booking voucher..." />;
  if (error || !booking) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <ErrorMessage title="Booking Not Found" message={error || 'Booking voucher not found'} />
        <div className="text-center mt-4">
          <Link to="/dashboard" className="text-gold-600 font-bold hover:underline">
            ← Back to My Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 print:p-0">
      <SEO title={`Booking Voucher ${booking.reference_code} | Sri Keerthi Travels`} />

      {/* Top action bar */}
      <div className="flex items-center justify-between print:hidden">
        <Link
          to="/dashboard"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-navy-950"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print Voucher</span>
        </button>
      </div>

      {/* Main Voucher Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-3d overflow-hidden space-y-6">
        {/* Voucher Header */}
        <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 flex flex-wrap justify-between items-start gap-4">
          <div>
            <span className="text-xs text-gold-400 font-bold tracking-wider uppercase block">
              Official Travel Voucher
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              SRI KEERTHI TOURS & TRAVELS
            </h1>
            <p className="text-xs text-slate-300">
              Near RTC Bus Stand, Tirupati, Andhra Pradesh | Ph: +91 9398610066
            </p>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-slate-400 block uppercase font-bold">
              Booking Reference
            </span>
            <span className="font-mono text-xl sm:text-2xl font-black text-gold-400 select-all block">
              {booking.reference_code}
            </span>
            <span className="text-[11px] text-slate-400 block mt-1">
              Booked: {formatDate(booking.created_at)}
            </span>
          </div>
        </div>

        {/* Status Bar */}
        <div className="px-6 sm:px-8 py-3 bg-slate-50 border-y border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500 font-bold uppercase">Status:</span>
            <BookingStatusBadge status={booking.booking_status} />
            <PaymentStatusBadge status={booking.payment_status} />
          </div>

          <div className="text-xs text-slate-600 font-semibold">
            {getServiceTypeLabel(booking.service_type)}
          </div>
        </div>

        {/* Details Grid */}
        <div className="px-6 sm:px-8 space-y-6">
          {/* Service & Itinerary */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 border-l-2 border-gold-500 pl-2">
              Vehicle & Journey Schedule
            </h3>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Vehicle / Tour Selected</span>
                <span className="font-bold text-slate-900 text-sm">{booking.item_title}</span>
              </div>

              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Passengers Count</span>
                <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-gold-600" />
                  {booking.passenger_count} Guests
                </span>
              </div>

              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Pickup Point & Time</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-600" />
                  {booking.pickup_location}
                </span>
                <span className="text-slate-500 font-mono mt-0.5 block">
                  {booking.pickup_date} at {booking.pickup_time}
                </span>
              </div>

              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Destination & Return</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-600" />
                  {booking.destination}
                </span>
                <span className="text-slate-500 font-mono mt-0.5 block">
                  Return by {booking.return_date} ({booking.return_time})
                </span>
              </div>
            </div>
          </div>

          {/* Passenger Contact Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 border-l-2 border-gold-500 pl-2">
              Primary Passenger Details
            </h3>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Full Name</span>
                <span className="font-bold text-slate-900 text-sm">{booking.customer_name}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Mobile Phone</span>
                <span className="font-bold text-slate-900">{formatPhone(booking.customer_phone)}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5 font-medium">Email</span>
                <span className="text-slate-800 font-medium">{booking.customer_email}</span>
              </div>
              {booking.customer_address && (
                <div className="sm:col-span-3">
                  <span className="text-slate-400 block mb-0.5 font-medium">Address / Hotel</span>
                  <span className="text-slate-700">{booking.customer_address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Assigned Driver / Operations Notes */}
          {booking.admin_notes && (
            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5 text-xs text-purple-900 space-y-1">
              <span className="font-bold text-purple-950 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                Assigned Chauffeur & Vehicle Allocation
              </span>
              <p className="leading-relaxed">{booking.admin_notes}</p>
            </div>
          )}

          {/* Payment & Receipts */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 border-l-2 border-gold-500 pl-2">
              Payment Breakdown
            </h3>
            <div className="bg-navy-950 text-white rounded-2xl p-5 border border-navy-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-slate-300 uppercase font-bold block">
                  Estimated Total Fare
                </span>
                <span className="text-2xl font-black text-gold-400">
                  {formatCurrency(booking.estimated_amount)}
                </span>
                <span className="text-xs text-slate-300 block mt-0.5">
                  Payment Mode: {getPaymentMethodLabel(booking.payment_method)}
                </span>
              </div>

              <div className="print:hidden">
                {['upi_payment', 'bank_transfer'].includes(booking.payment_method) && (
                  <button
                    onClick={() => setIsReceiptModalOpen(true)}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>Upload Payment Screenshot</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Uploaded Receipts List */}
          {booking.payment_receipts && booking.payment_receipts.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Submitted Payment Proofs ({booking.payment_receipts.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {booking.payment_receipts.map((rc, idx) => {
                  const url = receiptUrls[rc.id];
                  return (
                    <div
                      key={rc.id}
                      className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-gold-600" />
                        <div>
                          <span className="font-bold text-slate-900 block">
                            Receipt #{idx + 1}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {formatDate(rc.created_at)}
                          </span>
                        </div>
                      </div>
                      {url && (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline font-medium text-xs flex items-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>View Proof</span>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Offline Payment Instructions if Pending */}
          {booking.payment_status === 'pending_offline_payment' && (
            <div className="pt-4 border-t border-slate-100 print:hidden">
              <OfflinePaymentInstructions
                amount={booking.estimated_amount}
                referenceCode={booking.reference_code}
              />
            </div>
          )}
        </div>

        {/* Voucher Footer */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 text-center text-xs text-slate-500 space-y-1">
          <p className="font-bold text-slate-700">Sri Keerthi Tours & Travels — Tirupati, Andhra Pradesh</p>
          <p>For instant journey updates, contact Somu directly at +91 9398610066 / +91 9573058438</p>
        </div>
      </div>

      <ReceiptUploadModal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        bookingId={booking.id}
        bookingReference={booking.reference_code}
        onSuccess={fetchDetail}
      />
    </div>
  );
};
