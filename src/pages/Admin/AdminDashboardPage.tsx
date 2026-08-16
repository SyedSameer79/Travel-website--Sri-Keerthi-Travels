import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarCheck, 
  Clock, 
  CheckCircle, 
  IndianRupee, 
  MessageSquare, 
  Mail, 
  Car, 
  Eye, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { StatCard } from '@/components/admin/StatCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { BookingStatusBadge, PaymentStatusBadge } from '@/components/common/Badge';
import { dashboardService } from '@/services/dashboardService';
import { bookingService } from '@/services/bookingService';
import { Booking, DashboardStats } from '@/types';
import { formatCurrency, formatDate } from '@/utils/formatters';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadDashboard = async () => {
    setIsLoading(true);
    try {
      const [statsData, bookingsData] = await Promise.all([
        dashboardService.getAdminStats(),
        bookingService.getAllBookingsAdmin(),
      ]);
      setStats(statsData);
      setRecentBookings(bookingsData.slice(0, 5));
    } catch (err) {
      console.error('Error loading admin dashboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Admin Console | Sri Keerthi Travels" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Operations Overview"
          subtitle="Tirupati Travel Bookings, Fleet Operations & Customer Enquiries"
        />

        <main className="p-6 sm:p-8 space-y-8 max-w-7xl">
          {isLoading || !stats ? (
            <LoadingSpinner message="Calculating real-time operations stats..." />
          ) : (
            <>
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard
                  title="Total Reservations"
                  value={stats.totalBookings}
                  icon={CalendarCheck}
                  color="blue"
                  change="All Time Bookings"
                />
                <StatCard
                  title="Pending Confirmations"
                  value={stats.pendingBookings}
                  icon={Clock}
                  color="amber"
                  change="Action Required"
                />
                <StatCard
                  title="Confirmed / Completed"
                  value={stats.confirmedBookings + stats.completedBookings}
                  icon={CheckCircle}
                  color="emerald"
                  change="Active & Finished"
                />
                <StatCard
                  title="Estimated Revenue"
                  value={formatCurrency(stats.totalRevenueEstimate)}
                  icon={TrendingUp}
                  color="gold"
                  change="Offline Gross Fare"
                />
              </div>

              {/* Secondary Quick Queue Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Link
                  to="/admin/feedback"
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-gold-400 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xl font-bold text-slate-900 block">
                        {stats.pendingFeedbackCount}
                      </span>
                      <span className="text-xs text-slate-500">Pending Reviews for Approval</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-gold-600 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/admin/enquiries"
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-gold-400 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xl font-bold text-slate-900 block">
                        {stats.pendingEnquiriesCount}
                      </span>
                      <span className="text-xs text-slate-500">Unanswered Enquiries</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-gold-600 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/admin/vehicles"
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-gold-400 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xl font-bold text-slate-900 block">
                        {stats.fleetCount}
                      </span>
                      <span className="text-xs text-slate-500">Fleet Vehicles & Tempos</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-gold-600 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Recent Bookings Queue */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-navy-950">
                    Recent Booking Reservations
                  </h3>
                  <Link
                    to="/admin/bookings"
                    className="text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1"
                  >
                    <span>View All Bookings</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {recentBookings.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center">
                    No reservations recorded in database yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-y border-slate-100">
                        <tr>
                          <th className="py-3 px-4">Ref Code</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Vehicle / Package</th>
                          <th className="py-3 px-4">Pickup Date</th>
                          <th className="py-3 px-4">Fare</th>
                          <th className="py-3 px-4">Booking Status</th>
                          <th className="py-3 px-4">Payment</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                        {recentBookings.map((b) => (
                          <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-navy-950">
                              {b.reference_code}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-bold text-slate-900 block">{b.customer_name}</span>
                              <span className="text-[11px] text-slate-400">{b.customer_phone}</span>
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-slate-900">{b.item_title}</td>
                            <td className="py-3.5 px-4">{b.pickup_date}</td>
                            <td className="py-3.5 px-4 font-bold text-gold-700">
                              {formatCurrency(b.estimated_amount)}
                            </td>
                            <td className="py-3.5 px-4">
                              <BookingStatusBadge status={b.booking_status} />
                            </td>
                            <td className="py-3.5 px-4">
                              <PaymentStatusBadge status={b.payment_status} />
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <Link
                                to="/admin/bookings"
                                className="inline-flex items-center space-x-1 text-gold-600 hover:text-gold-700 font-bold"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Manage</span>
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
