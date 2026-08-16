import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { PaymentReceipt } from '@/types';

export const paymentService = {
  async uploadReceipt(
    bookingId: string,
    file: File,
    userId?: string | null,
    notes?: string
  ): Promise<PaymentReceipt> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Cannot upload receipt.');
    }

    // Validate file type & size (max 5MB, jpeg/png/pdf/webp)
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Please upload an image (JPG, PNG, WEBP) or PDF receipt.');
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error('File size exceeds 5MB limit. Please upload a smaller image or document.');
    }

    const fileExt = file.name.split('.').pop() || 'png';
    const fileName = `${bookingId}_${Date.now()}.${fileExt}`;
    const filePath = `${bookingId}/${fileName}`;

    // Upload to private storage bucket 'payment-receipts'
    const { error: uploadError } = await supabase.storage
      .from('payment-receipts')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (uploadError) {
      throw new Error(`Receipt storage upload failed: ${uploadError.message}`);
    }

    // Insert record in payment_receipts table
    const { data: receiptData, error: dbError } = await supabase
      .from('payment_receipts')
      .insert([
        {
          booking_id: bookingId,
          storage_path: filePath,
          uploaded_by: userId || null,
          notes: notes || null,
        },
      ])
      .select()
      .single();

    if (dbError) {
      throw new Error(`Failed to save receipt record: ${dbError.message}`);
    }

    // Update booking payment_status to 'receipt_submitted'
    await supabase
      .from('bookings')
      .update({
        payment_status: 'receipt_submitted',
        updated_at: new Date().toISOString(),
      })
      .eq('id', bookingId);

    return receiptData as PaymentReceipt;
  },

  async getReceiptSignedUrl(storagePath: string): Promise<string> {
    if (!isSupabaseConfigured()) return '';
    const { data, error } = await supabase.storage
      .from('payment-receipts')
      .createSignedUrl(storagePath, 3600); // 1 hour signed URL

    if (error) {
      // If bucket is public or createSignedUrl fails, fallback to publicUrl
      const { data: pubData } = supabase.storage
        .from('payment-receipts')
        .getPublicUrl(storagePath);
      return pubData.publicUrl;
    }
    return data.signedUrl;
  },
};
