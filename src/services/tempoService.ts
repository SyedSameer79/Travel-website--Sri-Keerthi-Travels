import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { TempoTraveller } from '@/types';

export const tempoService = {
  async getTempoTravellers(onlyAvailable: boolean = false): Promise<TempoTraveller[]> {
    if (!isSupabaseConfigured()) return [];
    let query = supabase.from('tempo_travellers').select('*').order('seating', { ascending: true });
    if (onlyAvailable) {
      query = query.eq('is_available', true);
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data || []) as TempoTraveller[];
  },

  async getTempoById(id: string): Promise<TempoTraveller | null> {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('tempo_travellers')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data as TempoTraveller;
  },

  async createTempo(tempo: Omit<TempoTraveller, 'id' | 'created_at' | 'updated_at'>): Promise<TempoTraveller> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('tempo_travellers')
      .insert([tempo])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as TempoTraveller;
  },

  async updateTempo(id: string, updates: Partial<TempoTraveller>): Promise<TempoTraveller> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('tempo_travellers')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as TempoTraveller;
  },

  async deleteTempo(id: string): Promise<void> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { error } = await supabase.from('tempo_travellers').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
