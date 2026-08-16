import React, { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { Booking, BookingStatus, PaymentStatus } from '@/types';
import { bookingService } from '@/services/bookingService';

interface BookingStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onUpdated: () => void;
}

export const BookingStatusModal: React.FC<BookingStatusModalProps> = ({
  isOpen,
  onClose,
  booking,
  onUpdated,
}) => {
  const [bookingStatus, setBookingStatus] = useState<BookingStatus>(
    booking?.booking_status || 'pending'
  );
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(
    booking?.payment_status || 'pending_offline_payment'
  );
  const [adminNotes, setAdminNotes] = useState<string>(booking?.admin_notes || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (booking) {
      setBookingStatus(booking.booking_status);
      setPaymentStatus(booking.payment_status);
      setAdminNotes(booking.admin_notes || '');
      setError(null);
    }
  }, [booking]);

  if (!booking) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setError(null);

    try {
      await bookingService.updateBookingAdmin(booking.id, {
        booking_status: bookingStatus,
        payment_status: paymentStatus,
        admin_notes: adminNotes,
      });

      onUpdated();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to update booking status');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Manage Booking & Payment Status"
      subtitle={`Reference Code: ${booking.reference_code}`}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Trip Booking Status
          </label>
          <select
            value={bookingStatus}
            onChange={(e) => setBookingStatus(e.target.value as BookingStatus)}
            className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-semibold"
          >
            <option value="pending">⏳ Pending (Awaiting confirmation)</option>
            <option value="confirmed">✅ Confirmed (Vehicle Assigned)</option>
            <option value="completed">🎉 Completed (Journey Finished)</option>
            <option value="cancelled">❌ Cancelled</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Offline Payment Status
          </label>
          <select
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)}
            className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-semibold"
          >
            <option value="pending_offline_payment">🟠 Pending Offline Payment</option>
            <option value="receipt_submitted">🟣 Receipt Submitted (Needs Verification)</option>
            <option value="verified">🟢 Verified & Received</option>
            <option value="pay_at_office">🔵 Pay at Tirupati Counter</option>
            <option value="pay_to_driver">🟣 Pay to Driver on Pickup</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Internal Operations Notes / Assigned Driver Details
          </label>
          <textarea
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            rows={3}
            className="w-full bg-slate-50 text-slate-900 text-sm p-3 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
            placeholder="e.g. Assigned Chauffeur Ramesh (+91 9441234567), Vehicle No: AP 03 XX 1234..."
          />
        </div>

        <div className="flex items-center justify-end space-x-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isUpdating}
            className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md disabled:opacity-50 transition-all"
          >
            {isUpdating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                <span>Updating...</span>
              </>
            ) : (
              <span>Save Status Changes</span>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
