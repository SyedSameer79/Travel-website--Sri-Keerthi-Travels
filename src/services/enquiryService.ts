import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { ContactEnquiry } from '@/types';

export const enquiryService = {
  async submitEnquiry(enquiry: Omit<ContactEnquiry, 'id' | 'status' | 'created_at' | 'admin_notes'>): Promise<ContactEnquiry> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase backend is not configured.');
    }

    const { data, error } = await supabase
      .from('contact_enquiries')
      .insert([
        {
          name: enquiry.name,
          phone: enquiry.phone,
          email: enquiry.email,
          subject: enquiry.subject,
          message: enquiry.message,
          status: 'pending',
        },
      ])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as ContactEnquiry;
  },

  async getAllEnquiriesAdmin(): Promise<ContactEnquiry[]> {
    if (!isSupabaseConfigured()) return [];
    const { data, error } = await supabase
      .from('contact_enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data || []) as ContactEnquiry[];
  },

  async updateEnquiryStatus(
    id: string,
    status: 'pending' | 'contacted' | 'resolved',
    adminNotes?: string
  ): Promise<ContactEnquiry> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('contact_enquiries')
      .update({
        status,
        ...(adminNotes !== undefined ? { admin_notes: adminNotes } : {}),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as ContactEnquiry;
  },
};
