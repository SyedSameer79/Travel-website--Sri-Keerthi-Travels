import React, { useState } from 'react';
import { Star, AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { feedbackService } from '@/services/feedbackService';

interface FeedbackFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
}

export const FeedbackFormModal: React.FC<FeedbackFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitted,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingReference, setBookingReference] = useState('');
  const [serviceType, setServiceType] = useState('Toyota Innova Crysta');
  const [overallRating, setOverallRating] = useState<number>(5);
  const [driverRating, setDriverRating] = useState<number>(5);
  const [vehicleRating, setVehicleRating] = useState<number>(5);
  const [serviceRating, setServiceRating] = useState<number>(5);
  const [comments, setComments] = useState('');
  const [wouldRecommend, setWouldRecommend] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || comments.trim().length < 10) {
      setError('Please provide your name and a detailed review (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await feedbackService.submitFeedback({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim() || null,
        booking_reference: bookingReference.trim() || null,
        service_type: serviceType,
        overall_rating: overallRating,
        driver_rating: driverRating,
        vehicle_rating: vehicleRating,
        service_rating: serviceRating,
        comments: comments.trim(),
        would_recommend: wouldRecommend,
      });

      setIsSuccess(true);
      if (onSubmitted) onSubmitted();
      setTimeout(() => {
        setIsSuccess(false);
        setComments('');
        onClose();
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'Failed to submit feedback. Please verify your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Submit Trip Feedback"
      subtitle="Your authentic review helps fellow pilgrims choose Sri Keerthi Travels."
      maxWidth="lg"
    >
      {isSuccess ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-lg font-bold text-slate-900">Thank You for Your Feedback!</h4>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Your review has been submitted to Somu and the operations team. Once verified, it will be published on the website.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3 py-2 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                placeholder="e.g. Ramesh Naidu"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Mobile Number (Optional)
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3 py-2 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                placeholder="e.g. 9876543210"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Service / Vehicle Used
              </label>
              <input
                type="text"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3 py-2 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                placeholder="e.g. Innova Crysta / 17-Seater Tempo"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Booking Reference (Optional)
              </label>
              <input
                type="text"
                value={bookingReference}
                onChange={(e) => setBookingReference(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3 py-2 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-mono uppercase"
                placeholder="SKT-2026-XXXX"
              />
            </div>
          </div>

          {/* Star Rating Grid */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">Overall Trip Rating</span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setOverallRating(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= overallRating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-xs">
              <div>
                <span className="block text-[11px] text-slate-500 mb-1">Driver Behavior</span>
                <select
                  value={driverRating}
                  onChange={(e) => setDriverRating(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs"
                >
                  <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                  <option value="4">⭐⭐⭐⭐ Good</option>
                  <option value="3">⭐⭐⭐ Average</option>
                  <option value="2">⭐⭐ Poor</option>
                </select>
              </div>

              <div>
                <span className="block text-[11px] text-slate-500 mb-1">Vehicle Cleanliness</span>
                <select
                  value={vehicleRating}
                  onChange={(e) => setVehicleRating(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs"
                >
                  <option value="5">⭐⭐⭐⭐⭐ Spotless</option>
                  <option value="4">⭐⭐⭐⭐ Clean</option>
                  <option value="3">⭐⭐⭐ Average</option>
                  <option value="2">⭐⭐ Needs work</option>
                </select>
              </div>

              <div>
                <span className="block text-[11px] text-slate-500 mb-1">Punctuality</span>
                <select
                  value={serviceRating}
                  onChange={(e) => setServiceRating(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs"
                >
                  <option value="5">⭐⭐⭐⭐⭐ On Time</option>
                  <option value="4">⭐⭐⭐⭐ Slight delay</option>
                  <option value="3">⭐⭐⭐ Average</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Your Experience / Comments
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-sm p-3 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
              placeholder="Tell us about the driver, vehicle comfort, and your Tirupati visit..."
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="recommend"
              checked={wouldRecommend}
              onChange={(e) => setWouldRecommend(e.target.checked)}
              className="w-4 h-4 text-gold-600 rounded border-slate-300 focus:ring-gold-500"
            />
            <label htmlFor="recommend" className="text-xs text-slate-700 font-medium cursor-pointer">
              I would recommend Sri Keerthi Travels to my friends & family.
            </label>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md disabled:opacity-50 transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Submitting Review...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 text-gold-400" />
                  <span>Post Review</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
