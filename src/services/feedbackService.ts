import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Feedback } from '@/types';

export const feedbackService = {
  async getApprovedFeedback(): Promise<Feedback[]> {
    if (!isSupabaseConfigured()) return [];
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data || []) as Feedback[];
  },

  async getAllFeedbackAdmin(): Promise<Feedback[]> {
    if (!isSupabaseConfigured()) return [];
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data || []) as Feedback[];
  },

  async submitFeedback(feedback: Omit<Feedback, 'id' | 'status' | 'created_at'>): Promise<Feedback> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Real submission requires active backend.');
    }

    const { data, error } = await supabase
      .from('feedback')
      .insert([
        {
          customer_name: feedback.customer_name,
          customer_phone: feedback.customer_phone || null,
          booking_reference: feedback.booking_reference || null,
          service_type: feedback.service_type,
          overall_rating: feedback.overall_rating,
          driver_rating: feedback.driver_rating || null,
          vehicle_rating: feedback.vehicle_rating || null,
          service_rating: feedback.service_rating || null,
          comments: feedback.comments,
          would_recommend: feedback.would_recommend,
          status: 'pending', // Requires admin approval before public display
        },
      ])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Feedback;
  },

  async updateFeedbackStatus(id: string, status: 'approved' | 'rejected' | 'pending'): Promise<Feedback> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('feedback')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Feedback;
  },

  async deleteFeedback(id: string): Promise<void> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { error } = await supabase.from('feedback').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
