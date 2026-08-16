import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { TourPackage } from '@/types';

export const tourService = {
  async getTourPackages(onlyActive: boolean = false): Promise<TourPackage[]> {
    if (!isSupabaseConfigured()) return [];
    let query = supabase.from('tour_packages').select('*').order('starting_price', { ascending: true });
    if (onlyActive) {
      query = query.eq('is_active', true);
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data || []) as TourPackage[];
  },

  async getTourBySlug(slug: string): Promise<TourPackage | null> {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('tour_packages')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data as TourPackage;
  },

  async getTourById(id: string): Promise<TourPackage | null> {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('tour_packages')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data as TourPackage;
  },

  async createTour(tour: Omit<TourPackage, 'id' | 'created_at' | 'updated_at'>): Promise<TourPackage> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('tour_packages')
      .insert([tour])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as TourPackage;
  },

  async updateTour(id: string, updates: Partial<TourPackage>): Promise<TourPackage> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('tour_packages')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as TourPackage;
  },

  async deleteTour(id: string): Promise<void> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { error } = await supabase.from('tour_packages').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
