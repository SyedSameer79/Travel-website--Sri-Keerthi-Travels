import React, { useEffect, useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  FileText, 
  Edit, 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  RefreshCw,
  UploadCloud
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { BookingStatusBadge, PaymentStatusBadge } from '@/components/common/Badge';
import { BookingStatusModal } from '@/components/admin/BookingStatusModal';
import { ReceiptViewerModal } from '@/components/admin/ReceiptViewerModal';
import { bookingService } from '@/services/bookingService';
import { Booking } from '@/types';
import { formatCurrency, formatDate, formatPhone, getPaymentMethodLabel } from '@/utils/formatters';

export const AdminBookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');

  // Modals
  const [selectedBookingForStatus, setSelectedBookingForStatus] = useState<Booking | null>(null);
  const [selectedBookingForReceipt, setSelectedBookingForReceipt] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const data = await bookingService.getAllBookingsAdmin();
      setBookings(data);
    } catch (err) {
      console.error('Error fetching admin bookings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.reference_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customer_phone.includes(searchQuery) ||
      b.item_title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || b.booking_status === statusFilter;
    const matchesPayment = paymentFilter === 'all' || b.payment_status === paymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Manage Bookings & Receipts | Sri Keerthi Travels Admin" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Reservations & Offline Receipts"
          subtitle="Manage customer trips, assign drivers, verify offline payments, and update statuses"
          actions={
            <button
              onClick={fetchBookings}
              className="inline-flex items-center space-x-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Queue</span>
            </button>
          }
        />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {/* Search & Filters */}
          <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference, customer, mobile..."
                className="w-full bg-slate-50 text-slate-900 text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
              />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 text-slate-700 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white font-semibold"
              >
                <option value="all">All Booking Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="bg-slate-50 text-slate-700 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white font-semibold"
              >
                <option value="all">All Payment Statuses</option>
                <option value="pending_offline_payment">Pending Offline Payment</option>
                <option value="receipt_submitted">Receipt Submitted (Needs Review)</option>
                <option value="verified">Verified</option>
                <option value="pay_at_office">Pay at Office</option>
                <option value="pay_to_driver">Pay to Driver</option>
              </select>
            </div>
          </div>

          {/* Bookings Table / List */}
          {isLoading ? (
            <LoadingSpinner message="Fetching reservations from database..." />
          ) : filteredBookings.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No Reservations Match Filters"
              description="Try modifying your search term or clearing the status filter."
              actionText="Reset Filters"
              onAction={() => {
                setSearchQuery('');
                setStatusFilter('all');
                setPaymentFilter('all');
              }}
            />
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-4">Ref Code & Date</th>
                      <th className="py-3.5 px-4">Customer Info</th>
                      <th className="py-3.5 px-4">Journey Route & Dates</th>
                      <th className="py-3.5 px-4">Vehicle / Tour</th>
                      <th className="py-3.5 px-4">Fare & Payment</th>
                      <th className="py-3.5 px-4">Booking Status</th>
                      <th className="py-3.5 px-4 text-center">Receipt Proof</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {filteredBookings.map((b) => {
                      const receiptCount = (b.payment_receipts || []).length;
                      return (
                        <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-4 px-4">
                            <span className="font-mono font-black text-navy-950 block select-all">
                              {b.reference_code}
                            </span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">
                              {formatDate(b.created_at)}
                            </span>
                          </td>

                          <td className="py-4 px-4">
                            <span className="font-bold text-slate-900 block">{b.customer_name}</span>
                            <a
                              href={`tel:${b.customer_phone}`}
                              className="text-[11px] text-gold-700 font-semibold hover:underline block"
                            >
                              {formatPhone(b.customer_phone)}
                            </a>
                            <span className="text-[10px] text-slate-400">{b.customer_email}</span>
                          </td>

                          <td className="py-4 px-4 max-w-xs">
                            <div className="space-y-0.5">
                              <span className="text-slate-800 font-semibold block truncate">
                                {b.pickup_location} → {b.destination}
                              </span>
                              <span className="text-[10px] text-slate-500 block">
                                {b.pickup_date} ({b.pickup_time}) to {b.return_date}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {b.passenger_count} Passenger(s)
                              </span>
                            </div>
                          </td>

                          <td className="py-4 px-4 font-bold text-navy-950 max-w-[160px] truncate">
                            {b.item_title}
                          </td>

                          <td className="py-4 px-4">
                            <span className="font-black text-gold-700 block">
                              {formatCurrency(b.estimated_amount)}
                            </span>
                            <span className="text-[10px] text-slate-400 block mb-1">
                              {getPaymentMethodLabel(b.payment_method)}
                            </span>
                            <PaymentStatusBadge status={b.payment_status} />
                          </td>

                          <td className="py-4 px-4">
                            <BookingStatusBadge status={b.booking_status} />
                            {b.admin_notes && (
                              <span className="text-[10px] text-purple-700 block truncate max-w-[140px] mt-1 font-mono">
                                📝 {b.admin_notes}
                              </span>
                            )}
                          </td>

                          <td className="py-4 px-4 text-center">
                            {receiptCount > 0 ? (
                              <button
                                onClick={() => setSelectedBookingForReceipt(b)}
                                className="inline-flex items-center space-x-1 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>{receiptCount} Proof(s)</span>
                              </button>
                            ) : (
                              <span className="text-[11px] text-slate-400 italic">No receipt</span>
                            )}
                          </td>

                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => setSelectedBookingForStatus(b)}
                              className="inline-flex items-center space-x-1 bg-navy-950 hover:bg-navy-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-sm"
                            >
                              <Edit className="w-3.5 h-3.5 text-gold-400" />
                              <span>Update</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Booking Status Update Modal */}
      {selectedBookingForStatus && (
        <BookingStatusModal
          isOpen={Boolean(selectedBookingForStatus)}
          onClose={() => setSelectedBookingForStatus(null)}
          booking={selectedBookingForStatus}
          onUpdated={fetchBookings}
        />
      )}

      {/* Receipt Viewer Modal */}
      {selectedBookingForReceipt && (
        <ReceiptViewerModal
          isOpen={Boolean(selectedBookingForReceipt)}
          onClose={() => setSelectedBookingForReceipt(null)}
          booking={selectedBookingForReceipt}
          onVerified={fetchBookings}
        />
      )}
    </div>
  );
};
