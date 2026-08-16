import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Star, CheckCircle, ArrowRight, Compass } from 'lucide-react';
import { TourPackage } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { BookingFormModal } from '@/components/booking/BookingFormModal';

export const TourCard: React.FC<{ tour: TourPackage }> = ({ tour }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const imageUrl = tour.cover_image || 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80';

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-premium hover:shadow-3d transition-all duration-300 flex flex-col group">
        {/* Tour Image Header */}
        <div className="relative h-64 overflow-hidden bg-navy-950">
          <img
            src={imageUrl}
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent"></div>

          {/* Rating */}
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-navy-950 flex items-center gap-1 shadow-md">
            <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            <span>{tour.rating}</span>
          </div>

          {/* Duration Badge */}
          <div className="absolute top-4 left-4 bg-navy-900/90 border border-navy-700 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
            <Clock className="w-3.5 h-3.5" />
            <span>{tour.duration}</span>
          </div>

          {/* Pricing Banner */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <span className="text-[11px] text-slate-300 block">Package Starting At</span>
              <span className="text-2xl font-black text-gold-400">
                {formatCurrency(tour.starting_price)}
                <span className="text-xs text-slate-300 font-normal"> /trip</span>
              </span>
            </div>
          </div>
        </div>

        {/* Tour Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <Link to={`/tours/${tour.slug || tour.id}`}>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-gold-600 transition-colors line-clamp-2 leading-snug">
                {tour.title}
              </h3>
            </Link>

            {/* Destination Tag Pills */}
            {tour.destinations && tour.destinations.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {tour.destinations.slice(0, 3).map((dest, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-navy-50 text-navy-800 px-2.5 py-0.5 rounded-lg border border-navy-100 flex items-center gap-1"
                  >
                    <MapPin className="w-3 h-3 text-gold-600" />
                    <span>{dest}</span>
                  </span>
                ))}
                {tour.destinations.length > 3 && (
                  <span className="text-[11px] text-slate-400 px-1 py-0.5">
                    +{tour.destinations.length - 3} more
                  </span>
                )}
              </div>
            )}

            {/* Inclusions Highlights */}
            {tour.inclusions && tour.inclusions.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                {tour.inclusions.slice(0, 2).map((inc, idx) => (
                  <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-600">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{inc}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Link
              to={`/tours/${tour.slug || tour.id}`}
              className="w-full text-center py-2.5 px-3 rounded-xl text-xs font-bold border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Full Itinerary
            </Link>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-navy-950 hover:bg-navy-900 text-gold-400 hover:text-gold-300 shadow-md flex items-center justify-center space-x-1 transition-all"
            >
              <span>Book Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        serviceType="tour_package"
        selectedItem={tour}
      />
    </>
  );
};
