import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { paymentService } from '@/services/paymentService';
import { useAuth } from '@/contexts/AuthContext';

interface ReceiptUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId: string;
  bookingReference: string;
  onSuccess?: () => void;
}

export const ReceiptUploadModal: React.FC<ReceiptUploadModalProps> = ({
  isOpen,
  onClose,
  bookingId,
  bookingReference,
  onSuccess,
}) => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.size > 5 * 1024 * 1024) {
        setError('File size must be under 5MB.');
        return;
      }
      setFile(selected);
      setError(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a payment screenshot or PDF receipt to upload.');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      await paymentService.uploadReceipt(bookingId, file, user?.id, notes);
      setIsSuccess(true);
      if (onSuccess) onSuccess();
      setTimeout(() => {
        setIsSuccess(false);
        setFile(null);
        setNotes('');
        onClose();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to upload receipt. Please check your connection.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload Payment Receipt / Screenshot"
      subtitle={`Booking Reference: ${bookingReference}`}
      maxWidth="md"
    >
      {isSuccess ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-lg font-bold text-slate-900">Receipt Submitted Successfully!</h4>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Our team will verify your transaction against reference <strong>{bookingReference}</strong> and update your booking status shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleUpload} className="space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Drag and Drop / File Input Box */}
          <div className="border-2 border-dashed border-slate-300 hover:border-gold-500 rounded-2xl p-6 text-center transition-colors bg-slate-50">
            <input
              type="file"
              id="receipt-file"
              accept="image/png, image/jpeg, image/webp, application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="receipt-file" className="cursor-pointer block space-y-2">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center mx-auto text-gold-600">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div className="text-sm font-semibold text-slate-800">
                {file ? file.name : 'Click to select transaction screenshot or PDF'}
              </div>
              <p className="text-xs text-slate-500">
                JPG, PNG, WEBP, or PDF (Max size: 5MB)
              </p>
            </label>
          </div>

          {/* Notes Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Transaction ID / UTR / Remarks (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. UPI Ref 418291048291 / Paid via PhonePe"
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading || !file}
              className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md disabled:opacity-50 transition-all"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Uploading...</span>
                </>
              ) : (
                <span>Submit Receipt</span>
              )}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
