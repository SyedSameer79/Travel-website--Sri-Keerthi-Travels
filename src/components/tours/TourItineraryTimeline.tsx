import React from 'react';
import { Calendar, Utensils, CheckCircle } from 'lucide-react';
import { TourItineraryItem } from '@/types';

export const TourItineraryTimeline: React.FC<{ itinerary: TourItineraryItem[] }> = ({
  itinerary,
}) => {
  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl">
        Customized day-wise itinerary will be coordinated directly with your chauffeur.
      </div>
    );
  }

  return (
    <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-slate-200 before:z-0">
      {itinerary.map((item, idx) => (
        <div key={idx} className="relative z-10 flex items-start space-x-4">
          {/* Day Circle */}
          <div className="w-8 h-8 rounded-full bg-navy-950 text-gold-400 font-extrabold text-xs flex items-center justify-center border-2 border-gold-500 shadow-md shrink-0 mt-0.5">
            D{item.day_number || idx + 1}
          </div>

          {/* Content Card */}
          <div className="flex-1 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-2">
            <h4 className="font-bold text-sm text-navy-950">{item.title}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

            {item.meals && (
              <div className="flex items-center space-x-1.5 text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/60 inline-flex mt-2">
                <Utensils className="w-3.5 h-3.5" />
                <span>{item.meals}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
