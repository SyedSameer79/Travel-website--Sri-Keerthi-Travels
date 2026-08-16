import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  MapPin, 
  Car, 
  Clock, 
  CreditCard, 
  UploadCloud, 
  XCircle, 
  Eye, 
  AlertCircle, 
  User, 
  MessageSquare,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { BookingStatusBadge, PaymentStatusBadge } from '@/components/common/Badge';
import { ReceiptUploadModal } from '@/components/booking/ReceiptUploadModal';
import { bookingService } from '@/services/bookingService';
import { useAuth } from '@/contexts/AuthContext';
import { Booking } from '@/types';
import { formatCurrency, formatDate, getPaymentMethodLabel } from '@/utils/formatters';

export const CustomerDashboardPage: React.FC = () => {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Receipt Modal State
  const [selectedBookingForReceipt, setSelectedBookingForReceipt] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await bookingService.getCustomerBookings(user.id);
      setBookings(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load your bookings');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to cancel this pending booking?')) return;
    try {
      await bookingService.cancelBookingCustomer(bookingId);
      fetchBookings();
    } catch (err: any) {
      alert(err.message || 'Failed to cancel booking');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <SEO title="Customer Portal | My Tirupati Travel Bookings" />

      {/* Header Banner */}
      <div className="bg-navy-950 text-white rounded-3xl p-6 sm:p-10 border border-navy-800 shadow-premium flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <span className="text-xs text-gold-400 font-bold uppercase tracking-wider">
            Customer Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Namaste, {profile?.full_name || 'Pilgrim'}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            View upcoming Tirupati trips, upload payment receipts, and manage reservations.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/dashboard/profile"
            className="inline-flex items-center space-x-2 bg-navy-800 hover:bg-navy-700 text-slate-200 px-4 py-2.5 rounded-xl text-xs font-semibold border border-navy-700 transition-colors"
          >
            <User className="w-4 h-4 text-gold-400" />
            <span>My Profile</span>
          </Link>
          <Link
            to="/feedback"
            className="inline-flex items-center space-x-2 bg-gold-500 hover:bg-gold-400 text-navy-950 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-gold-glow"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Leave Feedback</span>
          </Link>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Bookings List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-navy-950">
            My Travel Reservations ({bookings.length})
          </h2>
          <Link
            to="/vehicles"
            className="text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1"
          >
            <span>Book Another Vehicle</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <LoadingSpinner message="Loading your bookings..." />
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No Bookings Found"
            description="You have not created any travel bookings yet. Explore our car rentals or tour packages."
            actionText="Explore Cars & Tempos"
            actionHref="/vehicles"
          />
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => {
              const canCancel = booking.booking_status === 'pending';
              const needsReceipt =
                ['pending_offline_payment'].includes(booking.payment_status) &&
                ['upi_payment', 'bank_transfer'].includes(booking.payment_method);

              return (
                <div
                  key={booking.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-premium hover:shadow-3d transition-all space-y-5"
                >
                  {/* Top Bar: Reference, Date & Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-black text-navy-950 select-all">
                          {booking.reference_code}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                          {booking.service_type.replace('_', ' ')}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        Booked on {formatDate(booking.created_at)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <BookingStatusBadge status={booking.booking_status} />
                      <PaymentStatusBadge status={booking.payment_status} />
                    </div>
                  </div>

                  {/* Body: Journey details & Fare */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-8 space-y-3">
                      <h3 className="text-base font-bold text-navy-950">
                        {booking.item_title}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                        <div className="flex items-start space-x-2">
                          <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-800 block">Pickup:</span>
                            <span>{booking.pickup_location} ({booking.pickup_date} {booking.pickup_time})</span>
                          </div>
                        </div>

                        <div className="flex items-start space-x-2">
                          <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-800 block">Destination:</span>
                            <span>{booking.destination} (Return: {booking.return_date})</span>
                          </div>
                        </div>
                      </div>

                      {booking.admin_notes && (
                        <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-purple-900 flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold block">Chauffeur & Dispatch Notes:</span>
                            <span>{booking.admin_notes}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Fare & Quick Actions */}
                    <div className="md:col-span-4 bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3 text-center md:text-right">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">
                          Estimated Total
                        </span>
                        <span className="text-xl font-black text-gold-600">
                          {formatCurrency(booking.estimated_amount)}
                        </span>
                        <span className="text-[11px] text-slate-500 block mt-0.5">
                          {getPaymentMethodLabel(booking.payment_method)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 pt-2">
                        <Link
                          to={`/dashboard/bookings/${booking.id}`}
                          className="inline-flex items-center space-x-1 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Invoice</span>
                        </Link>

                        {needsReceipt && (
                          <button
                            onClick={() => setSelectedBookingForReceipt(booking)}
                            className="inline-flex items-center space-x-1 bg-navy-950 hover:bg-navy-900 text-gold-400 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-colors"
                          >
                            <UploadCloud className="w-3.5 h-3.5" />
                            <span>Upload Receipt</span>
                          </button>
                        )}

                        {canCancel && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="inline-flex items-center space-x-1 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Cancel</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Upload Receipt Modal */}
      {selectedBookingForReceipt && (
        <ReceiptUploadModal
          isOpen={Boolean(selectedBookingForReceipt)}
          onClose={() => setSelectedBookingForReceipt(null)}
          bookingId={selectedBookingForReceipt.id}
          bookingReference={selectedBookingForReceipt.reference_code}
          onSuccess={fetchBookings}
        />
      )}
    </div>
  );
};
