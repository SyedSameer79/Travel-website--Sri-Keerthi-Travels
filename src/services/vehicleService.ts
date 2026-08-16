import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Vehicle } from '@/types';

export const vehicleService = {
  async getVehicles(onlyAvailable: boolean = false): Promise<Vehicle[]> {
    if (!isSupabaseConfigured()) {
      return [];
    }
    let query = supabase.from('vehicles').select('*').order('price_per_day', { ascending: true });
    if (onlyAvailable) {
      query = query.eq('is_available', true);
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data || []) as Vehicle[];
  },

  async getVehicleById(id: string): Promise<Vehicle | null> {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data as Vehicle;
  },

  async createVehicle(vehicle: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>): Promise<Vehicle> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('vehicles')
      .insert([vehicle])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Vehicle;
  },

  async updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase
      .from('vehicles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Vehicle;
  },

  async deleteVehicle(id: string): Promise<void> {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { error } = await supabase.from('vehicles').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
