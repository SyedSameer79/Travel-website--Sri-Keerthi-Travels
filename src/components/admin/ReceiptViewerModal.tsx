import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, ShieldCheck, CheckCircle2, FileText, Loader2 } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { Booking, PaymentReceipt } from '@/types';
import { paymentService } from '@/services/paymentService';
import { bookingService } from '@/services/bookingService';
import { formatDate } from '@/utils/formatters';

interface ReceiptViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onVerified?: () => void;
}

export const ReceiptViewerModal: React.FC<ReceiptViewerModalProps> = ({
  isOpen,
  onClose,
  booking,
  onVerified,
}) => {
  const [signedUrls, setSignedUrls] = useState<{ [id: string]: string }>({});
  const [loadingUrls, setLoadingUrls] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const receipts = booking?.payment_receipts || [];

  useEffect(() => {
    if (isOpen && receipts.length > 0) {
      setLoadingUrls(true);
      Promise.all(
        receipts.map(async (rc) => {
          const url = await paymentService.getReceiptSignedUrl(rc.storage_path);
          return { id: rc.id, url };
        })
      )
        .then((results) => {
          const map: { [id: string]: string } = {};
          results.forEach((r) => {
            map[r.id] = r.url;
          });
          setSignedUrls(map);
        })
        .finally(() => setLoadingUrls(false));
    }
  }, [isOpen, booking]);

  if (!booking) return null;

  const handleMarkVerified = async () => {
    setIsVerifying(true);
    try {
      await bookingService.updateBookingAdmin(booking.id, {
        payment_status: 'verified',
        booking_status: 'confirmed',
      });
      if (onVerified) onVerified();
      onClose();
    } catch (err) {
      console.error('Failed to verify payment:', err);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Customer Payment Receipt Viewer"
      subtitle={`Booking Reference: ${booking.reference_code} | Customer: ${booking.customer_name}`}
      maxWidth="lg"
    >
      <div className="space-y-6">
        {receipts.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
            No offline payment receipt has been uploaded yet for this booking.
          </div>
        ) : (
          <div className="space-y-4">
            {receipts.map((rc, idx) => {
              const url = signedUrls[rc.id];
              const isPdf = rc.storage_path.toLowerCase().endsWith('.pdf');

              return (
                <div
                  key={rc.id}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">
                      Receipt #{idx + 1} — Uploaded {formatDate(rc.created_at)}
                    </span>
                    {rc.notes && (
                      <span className="text-slate-600 font-mono text-[11px] bg-white px-2 py-0.5 rounded border">
                        {rc.notes}
                      </span>
                    )}
                  </div>

                  {/* Preview Box */}
                  <div className="bg-white rounded-xl border border-slate-200 p-2 flex items-center justify-center min-h-[160px] overflow-hidden">
                    {loadingUrls ? (
                      <Loader2 className="w-6 h-6 animate-spin text-gold-500" />
                    ) : isPdf ? (
                      <div className="text-center space-y-2 py-6">
                        <FileText className="w-12 h-12 text-red-500 mx-auto" />
                        <span className="text-xs font-semibold text-slate-800 block">
                          PDF Payment Document
                        </span>
                        {url && (
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1.5 text-xs text-blue-600 hover:underline font-medium"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Open PDF in new tab</span>
                          </a>
                        )}
                      </div>
                    ) : url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full text-center">
                        <img
                          src={url}
                          alt="Receipt Preview"
                          className="max-h-80 mx-auto rounded-lg object-contain hover:opacity-90 transition-opacity"
                        />
                        <span className="text-[11px] text-blue-600 hover:underline mt-2 inline-flex items-center gap-1 font-medium">
                          <ExternalLink className="w-3 h-3" /> Click to view full resolution
                        </span>
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">Failed to load preview URL</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Verification Action Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Close
          </button>

          {booking.payment_status !== 'verified' && receipts.length > 0 && (
            <button
              type="button"
              onClick={handleMarkVerified}
              disabled={isVerifying}
              className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve Receipt & Confirm Booking</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};
