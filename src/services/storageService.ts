import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export const storageService = {
  async uploadMarketingImage(
    bucketName: 'vehicle-images' | 'tempo-images' | 'tour-images',
    file: File,
    folderPrefix: string = 'fleet'
  ): Promise<string> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase storage is not configured.');
    }

    const fileExt = file.name.split('.').pop() || 'jpg';
    const cleanFileName = `${folderPrefix}/${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(cleanFileName, file, {
        cacheControl: '86400',
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Failed to upload image: ${uploadError.message}`);
    }

    const { data } = supabase.storage.from(bucketName).getPublicUrl(cleanFileName);
    return data.publicUrl;
  },
};
