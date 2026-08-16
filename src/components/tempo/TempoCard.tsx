import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Snowflake, Star, ShieldCheck, ArrowRight, Music, Tv } from 'lucide-react';
import { TempoTraveller } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { BookingFormModal } from '@/components/booking/BookingFormModal';

export const TempoCard: React.FC<{ tempo: TempoTraveller }> = ({ tempo }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const imageUrl = tempo.images?.[0] || 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80';

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-premium hover:shadow-3d transition-all duration-300 flex flex-col group">
        {/* Card Image */}
        <div className="relative h-60 overflow-hidden bg-navy-950">
          <img
            src={imageUrl}
            alt={tempo.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"></div>

          {/* Rating */}
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-navy-950 flex items-center gap-1 shadow-md">
            <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            <span>{tempo.rating}</span>
          </div>

          {/* Seating Badge */}
          <div className="absolute top-4 left-4 bg-gold-500 text-navy-950 px-3.5 py-1 rounded-full text-xs font-extrabold shadow-md">
            {tempo.seating} Seater Luxury
          </div>

          {/* Price Strip */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <span className="text-[11px] text-slate-300 block">Full Day Booking Rate</span>
              <span className="text-2xl font-black text-gold-400">
                {formatCurrency(tempo.price_per_day)}
                <span className="text-xs text-slate-300 font-normal"> /day</span>
              </span>
            </div>
            <div className="bg-navy-900/90 border border-navy-700 px-2.5 py-1 rounded-lg text-emerald-400 text-xs font-semibold">
              Driver Included
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <Link to={`/tempo-travellers/${tempo.id}`}>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-gold-600 transition-colors">
                {tempo.name}
              </h3>
            </Link>
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {tempo.description}
            </p>

            {/* Specifications */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-xs">
              <div className="flex items-center space-x-1.5 text-slate-700">
                <Users className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="font-semibold">{tempo.seating} Pushback</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-700">
                <Briefcase className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="font-semibold">{tempo.luggage} Luggage</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-700">
                <Snowflake className="w-4 h-4 text-cyan-500 shrink-0" />
                <span className="font-semibold">{tempo.ac ? 'Dual AC' : 'Non-AC'}</span>
              </div>
            </div>

            {/* Tempo Comfort Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md flex items-center gap-1">
                <Tv className="w-3 h-3 text-gold-600" /> LED TV & Sound
              </span>
              <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" /> Seshachalam Ghat Certified
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Link
              to={`/tempo-travellers/${tempo.id}`}
              className="w-full text-center py-2.5 px-3 rounded-xl text-xs font-bold border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              View Interior
            </Link>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-navy-950 hover:bg-navy-900 text-gold-400 hover:text-gold-300 shadow-md flex items-center justify-center space-x-1 transition-all"
            >
              <span>Book Tempo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        serviceType="tempo_traveller"
        selectedItem={tempo}
      />
    </>
  );
};
