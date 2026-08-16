import React, { useEffect, useState } from 'react';
import { QrCode, Star, PlusCircle, MessageSquare } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { FeedbackCard } from '@/components/feedback/FeedbackCard';
import { FeedbackQRCode } from '@/components/feedback/FeedbackQRCode';
import { FeedbackFormModal } from '@/components/feedback/FeedbackFormModal';
import { feedbackService } from '@/services/feedbackService';
import { Feedback } from '@/types';

export const FeedbackPage: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const fetchFeedbacks = async () => {
    try {
      const data = await feedbackService.getApprovedFeedback();
      setFeedbacks(data);
    } catch (err) {
      console.error('Error fetching approved feedback:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title="Customer Feedback & Reviews | Sri Keerthi Travels Tirupati"
        description="Share your trip feedback for Sri Keerthi Tours & Travels Tirupati. Scan QR code or post a review online for our car rental and tempo traveller services."
      />

      {/* Header Banner */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-navy-800 shadow-premium">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-gold-500/20 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <QrCode className="w-3.5 h-3.5" />
            <span>Counter & Driver QR Code</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Pilgrim Reviews & Feedback Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Your honest feedback drives our quality. Scan our vehicle counter QR code or submit your journey review below.
          </p>
        </div>
      </div>

      {/* QR Code & Review Submission Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <FeedbackQRCode />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-premium space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                Share Your Experience
              </span>
              <h2 className="text-2xl font-extrabold text-navy-950">
                Have you recently traveled with us?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Whether you booked an Innova Crysta for Tirumala darshan, a 17-seater Tempo for family, or a South India tour, we'd love to hear your thoughts on our driver behavior, vehicle hygiene, and service punctuality.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-gold-400 hover:text-gold-300 font-bold px-6 py-3.5 rounded-2xl text-sm shadow-md transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Write a Customer Review</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Approved Reviews List */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Verified Devotees
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight mt-1">
              What Pilgrims Say About Sri Keerthi Travels
            </h3>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center space-x-2 text-xs font-bold text-navy-950 hover:text-gold-600"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Leave a Review</span>
          </button>
        </div>

        {isLoading ? (
          <LoadingSpinner message="Loading customer reviews..." />
        ) : feedbacks.length === 0 ? (
          <EmptyState
            icon={MessageSquare}
            title="No Reviews Published Yet"
            description="Be the first to share your trip experience with Sri Keerthi Travels."
            actionText="Write First Review"
            onAction={() => setIsModalOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {feedbacks.map((fb) => (
              <FeedbackCard key={fb.id} feedback={fb} />
            ))}
          </div>
        )}
      </div>

      <FeedbackFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitted={fetchFeedbacks}
      />
    </div>
  );
};
