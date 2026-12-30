import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { Feedback } from '@/types';
import { formatDate } from '@/utils/formatters';

export const FeedbackCard: React.FC<{ feedback: Feedback }> = ({ feedback }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-premium border border-slate-100 hover:border-gold-300 transition-all flex flex-col justify-between h-full relative">
      <Quote className="w-8 h-8 text-gold-200 absolute top-6 right-6" />

      <div className="space-y-4">
        {/* Rating Stars */}
        <div className="flex items-center space-x-1 text-gold-500">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < feedback.overall_rating ? 'fill-gold-500 text-gold-500' : 'text-slate-200'
              }`}
            />
          ))}
          <span className="text-xs font-bold text-slate-700 ml-1.5">
            {feedback.overall_rating}.0
          </span>
        </div>

        {/* Service Type Tag */}
        <div className="text-xs font-semibold text-gold-700 bg-gold-50 inline-block px-2.5 py-1 rounded-md border border-gold-200/50">
          {feedback.service_type}
        </div>

        {/* Comment */}
        <p className="text-sm text-slate-600 leading-relaxed italic">
          "{feedback.comments}"
        </p>
      </div>

      {/* Customer Info & Date */}
      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1">
            <span>{feedback.customer_name}</span>
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" aria-label="Verified Customer" />
          </h4>
          <p className="text-[11px] text-slate-400">
            {feedback.booking_reference ? `Ref: ${feedback.booking_reference}` : 'Verified Pilgrim'}
          </p>
        </div>
        <span className="text-[11px] text-slate-400">
          {formatDate(feedback.created_at)}
        </span>
      </div>
    </div>
  );
};
