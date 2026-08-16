import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DashboardStats } from '@/types';

export const dashboardService = {
  async getAdminStats(): Promise<DashboardStats> {
    if (!isSupabaseConfigured()) {
      return {
        totalBookings: 0,
        pendingBookings: 0,
        confirmedBookings: 0,
        completedBookings: 0,
        totalRevenueEstimate: 0,
        pendingFeedbackCount: 0,
        pendingEnquiriesCount: 0,
        fleetCount: 0,
      };
    }

    try {
      const [bookingsRes, feedbackRes, enquiriesRes, vehiclesRes, temposRes] = await Promise.all([
        supabase.from('bookings').select('estimated_amount, booking_status'),
        supabase.from('feedback').select('id').eq('status', 'pending'),
        supabase.from('contact_enquiries').select('id').eq('status', 'pending'),
        supabase.from('vehicles').select('id'),
        supabase.from('tempo_travellers').select('id'),
      ]);

      const bookings = bookingsRes.data || [];
      const totalBookings = bookings.length;
      const pendingBookings = bookings.filter((b) => b.booking_status === 'pending').length;
      const confirmedBookings = bookings.filter((b) => b.booking_status === 'confirmed').length;
      const completedBookings = bookings.filter((b) => b.booking_status === 'completed').length;
      const totalRevenueEstimate = bookings
        .filter((b) => b.booking_status !== 'cancelled')
        .reduce((sum, b) => sum + Number(b.estimated_amount || 0), 0);

      const pendingFeedbackCount = (feedbackRes.data || []).length;
      const pendingEnquiriesCount = (enquiriesRes.data || []).length;
      const fleetCount = ((vehiclesRes.data || []).length) + ((temposRes.data || []).length);

      return {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        completedBookings,
        totalRevenueEstimate,
        pendingFeedbackCount,
        pendingEnquiriesCount,
        fleetCount,
      };
    } catch (err) {
      console.error('Error fetching admin dashboard stats:', err);
      return {
        totalBookings: 0,
        pendingBookings: 0,
        confirmedBookings: 0,
        completedBookings: 0,
        totalRevenueEstimate: 0,
        pendingFeedbackCount: 0,
        pendingEnquiriesCount: 0,
        fleetCount: 0,
      };
    }
  },
};
