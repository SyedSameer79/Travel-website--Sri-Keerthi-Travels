import React, { useEffect, useState } from 'react';
import { MessageSquare, Star, CheckCircle2, XCircle, Trash2, RefreshCw } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { feedbackService } from '@/services/feedbackService';
import { Feedback } from '@/types';
import { formatDate } from '@/utils/formatters';

export const AdminFeedbackPage: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchFeedbacks = async () => {
    setIsLoading(true);
    try {
      const data = await feedbackService.getAllFeedbackAdmin();
      setFeedbacks(data);
    } catch (err) {
      console.error('Error fetching admin feedback:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleUpdateStatus = async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    try {
      await feedbackService.updateFeedbackStatus(id, status);
      fetchFeedbacks();
    } catch (err: any) {
      alert(err.message || 'Failed to update feedback status');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this review?')) return;
    try {
      await feedbackService.deleteFeedback(id);
      fetchFeedbacks();
    } catch (err: any) {
      alert(err.message || 'Failed to delete review');
    }
  };

  const filteredFeedbacks = feedbacks.filter((fb) => {
    if (statusFilter === 'all') return true;
    return fb.status === statusFilter;
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Feedback Moderation | Sri Keerthi Travels Admin" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Customer Feedback Moderation Queue"
          subtitle="Review, approve, or reject customer feedback submitted via QR code or website"
          actions={
            <button
              onClick={fetchFeedbacks}
              className="inline-flex items-center space-x-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Reviews</span>
            </button>
          }
        />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'pending', label: 'Pending Moderation' },
              { id: 'approved', label: 'Approved & Live' },
              { id: 'rejected', label: 'Rejected' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  statusFilter === f.id
                    ? 'bg-navy-950 text-gold-400 shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <LoadingSpinner message="Fetching reviews from database..." />
          ) : filteredFeedbacks.length === 0 ? (
            <EmptyState
              icon={MessageSquare}
              title="No Feedback Found in this Queue"
              description="New customer reviews will appear here for approval."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredFeedbacks.map((fb) => (
                <div
                  key={fb.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-gold-500">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < fb.overall_rating ? 'fill-gold-500 text-gold-500' : 'text-slate-200'
                            }`}
                          />
                        ))}
                        <span className="text-xs font-bold text-slate-900 ml-1">
                          {fb.overall_rating}.0
                        </span>
                      </div>

                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                          fb.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : fb.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {fb.status}
                      </span>
                    </div>

                    <div className="text-xs font-bold text-navy-950">
                      {fb.service_type}
                      {fb.booking_reference && (
                        <span className="text-slate-400 font-mono ml-2">
                          (Ref: {fb.booking_reference})
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3 rounded-xl">
                      "{fb.comments}"
                    </p>

                    <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1">
                      <span>Customer: <strong>{fb.customer_name}</strong> {fb.customer_phone ? `(${fb.customer_phone})` : ''}</span>
                      <span>{formatDate(fb.created_at)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                    {fb.status !== 'approved' && (
                      <button
                        onClick={() => handleUpdateStatus(fb.id, 'approved')}
                        className="inline-flex items-center space-x-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve & Publish</span>
                      </button>
                    )}

                    {fb.status !== 'rejected' && (
                      <button
                        onClick={() => handleUpdateStatus(fb.id, 'rejected')}
                        className="inline-flex items-center space-x-1 py-1.5 px-3 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-xs font-bold transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(fb.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Review"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
