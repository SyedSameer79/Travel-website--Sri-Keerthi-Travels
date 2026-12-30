import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Booking, BookingStatus, PaymentStatus } from '@/types';

export const bookingService = {
  async createBooking(
    bookingData: Omit<Booking, 'id' | 'reference_code' | 'created_at' | 'updated_at' | 'booking_status' | 'payment_status'> & {
      requestId: string;
      booking_status?: BookingStatus;
      payment_status?: PaymentStatus;
    }
  ): Promise<Booking> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase backend is not configured. Real booking requires active Supabase credentials.');
    }

    const payload = {
      user_id: bookingData.user_id || null,
      service_type: bookingData.service_type,
      item_id: bookingData.item_id || null,
      item_title: bookingData.item_title,
      pickup_location: bookingData.pickup_location,
      destination: bookingData.destination,
      pickup_date: bookingData.pickup_date,
      pickup_time: bookingData.pickup_time,
      return_date: bookingData.return_date,
      return_time: bookingData.return_time,
      passenger_count: bookingData.passenger_count,
      customer_name: bookingData.customer_name,
      customer_phone: bookingData.customer_phone,
      customer_email: bookingData.customer_email,
      customer_address: bookingData.customer_address || null,
      special_requests: bookingData.special_requests || null,
      estimated_amount: bookingData.estimated_amount,
      payment_method: bookingData.payment_method,
      payment_status: bookingData.payment_status || (bookingData.payment_method === 'pay_at_office' ? 'pay_at_office' : bookingData.payment_method === 'pay_to_driver' ? 'pay_to_driver' : 'pending_offline_payment'),
      booking_status: bookingData.booking_status || 'pending',
    };

    // Guests can insert but cannot read bookings. Never request RETURNING *.
    const id = bookingData.requestId;
    const reference_code = 'SKT-' + id.replaceAll('-', '').slice(0, 12).toUpperCase();
    const row = { ...payload, id, reference_code };
    const { error } = await supabase.from('bookings').insert(row);
    if (error) throw error;
    return row as Booking;
  },

  async getCustomerBookings(userId: string): Promise<Booking[]> {
    if (!isSupabaseConfigured() || !userId) return [];
    const { data, error } = await supabase
      .from('bookings')
      .select('*, payment_receipts(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data || []) as Booking[];
  },

  async getBookingById(id: string): Promise<Booking | null> {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('bookings')
      .select('*, payment_receipts(*), booking_travellers(*)')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data as Booking;
  },

  async getBookingByReference(referenceCode: string): Promise<Booking | null> {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('bookings')
      .select('*, payment_receipts(*)')
      .ilike('reference_code', referenceCode.trim())
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data as Booking;
  },

  async getAllBookingsAdmin(): Promise<Booking[]> {
    if (!isSupabaseConfigured()) return [];
    const { data, error } = await supabase
      .from('bookings')
      .select('*, payment_receipts(*)')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data || []) as Booking[];
  },

  async cancelBookingCustomer(id: string): Promise<Booking> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    
    // First verify current status is pending
    const { data: existing, error: fetchErr } = await supabase
      .from('bookings')
      .select('booking_status')
      .eq('id', id)
      .single();

    if (fetchErr) throw new Error(fetchErr.message);
    if (existing.booking_status !== 'pending') {
      throw new Error(`Only Pending bookings can be cancelled. Current status is ${existing.booking_status}`);
    }

    const { data, error } = await supabase
      .from('bookings')
      .update({
        booking_status: 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Booking;
  },

  async updateBookingAdmin(
    id: string,
    updates: {
      booking_status?: BookingStatus;
      payment_status?: PaymentStatus;
      admin_notes?: string;
    }
  ): Promise<Booking> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('bookings')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Booking;
  },
};
