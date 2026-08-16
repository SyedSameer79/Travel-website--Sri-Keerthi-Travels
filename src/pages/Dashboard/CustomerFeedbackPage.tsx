import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Star, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { useAuth } from '@/contexts/AuthContext';
import { feedbackService } from '@/services/feedbackService';

export const CustomerFeedbackPage: React.FC = () => {
  const { profile } = useAuth();
  const [customerName, setCustomerName] = useState(profile?.full_name || '');
  const [bookingReference, setBookingReference] = useState('');
  const [serviceType, setServiceType] = useState('Innova Crysta — Tirumala Darshan');
  const [overallRating, setOverallRating] = useState<number>(5);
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
        booking_reference: bookingReference.trim() || null,
        service_type: serviceType,
        overall_rating: overallRating,
        comments: comments.trim(),
        would_recommend: wouldRecommend,
      });

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <SEO title="Submit Feedback | Sri Keerthi Travels" />

      <div>
        <Link
          to="/dashboard"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-navy-950"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-3d space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            Trip Feedback
          </span>
          <h1 className="text-2xl font-black text-navy-950 mt-1">Review Your Travel Experience</h1>
          <p className="text-xs text-slate-500">
            Tell us about your chauffeur, car cleanliness, and overall trip
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {isSuccess ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-bold text-emerald-950">Thank You for Your Review!</h3>
            <p className="text-xs text-emerald-800">
              Your feedback has been received and will be displayed after quick operator approval.
            </p>
            <div className="pt-2">
              <Link
                to="/dashboard"
                className="inline-block bg-emerald-600 text-white px-5 py-2 rounded-xl text-xs font-bold"
              >
                Return to Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Booking Reference (Optional)
                </label>
                <input
                  type="text"
                  value={bookingReference}
                  onChange={(e) => setBookingReference(e.target.value)}
                  className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono uppercase"
                  placeholder="SKT-2026-XXXX"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Service / Fleet Used
                </label>
                <input
                  type="text"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Trip Rating
              </label>
              <div className="flex items-center space-x-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setOverallRating(s)}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        s <= overallRating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-sm font-bold text-slate-800 ml-2">
                  {overallRating} of 5 Stars
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Your Review & Experience
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                className="w-full bg-slate-50 text-slate-900 text-sm p-3.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                placeholder="How was the driver, journey safety, AC, and darshan coordination?"
                required
              />
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <input
                type="checkbox"
                id="dash-recommend"
                checked={wouldRecommend}
                onChange={(e) => setWouldRecommend(e.target.checked)}
                className="w-4 h-4 text-gold-600 rounded"
              />
              <label htmlFor="dash-recommend" className="text-xs text-slate-700 font-medium">
                I would recommend Sri Keerthi Travels to other devotees.
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold py-3 px-4 rounded-xl text-sm shadow-md flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                    <span>Submitting Review...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Review</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
