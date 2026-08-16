import { supabase, isSupabaseConfigured, getErrorMessage } from '@/lib/supabase';
import { BusinessSettings } from '@/types';
import { DEFAULT_BUSINESS_SETTINGS } from '@/utils/constants';

export const businessService = {
  async getSettings(): Promise<BusinessSettings> {
    if (!isSupabaseConfigured()) {
      return DEFAULT_BUSINESS_SETTINGS;
    }
    try {
      const { data, error } = await supabase
        .from('business_settings')
        .select('*')
        .limit(1)
        .single();

      if (error) {
        console.warn('Could not fetch business settings from DB, using defaults:', error.message);
        return DEFAULT_BUSINESS_SETTINGS;
      }
      return data as BusinessSettings;
    } catch (err) {
      console.warn('Network error fetching business settings:', getErrorMessage(err));
      return DEFAULT_BUSINESS_SETTINGS;
    }
  },

  async updateSettings(settings: Partial<BusinessSettings>): Promise<BusinessSettings> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Please add your credentials in .env');
    }
    const { data: existing } = await supabase
      .from('business_settings')
      .select('id')
      .limit(1)
      .single();

    if (existing?.id) {
      const { data, error } = await supabase
        .from('business_settings')
        .update({
          ...settings,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw new Error(error.message);
      return data as BusinessSettings;
    } else {
      const { data, error } = await supabase
        .from('business_settings')
        .insert([{ ...settings }])
        .select()
        .single();

      if (error) throw new Error(error.message);
      return data as BusinessSettings;
    }
  },
};
