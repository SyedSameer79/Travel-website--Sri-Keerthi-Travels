import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Snowflake, Star, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { Vehicle } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { BookingFormModal } from '@/components/booking/BookingFormModal';

export const VehicleCard: React.FC<{ vehicle: Vehicle }> = ({ vehicle }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const imageUrl = vehicle.images?.[0] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80';

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-premium hover:shadow-3d transition-all duration-300 flex flex-col group">
        {/* Card Image Header */}
        <div className="relative h-56 overflow-hidden bg-navy-950">
          <img
            src={imageUrl}
            alt={vehicle.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"></div>

          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-navy-950 flex items-center gap-1 shadow-md">
            <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            <span>{vehicle.rating}</span>
          </div>

          {/* Category Tag */}
          <div className="absolute top-4 left-4 bg-navy-900/90 backdrop-blur-md border border-navy-700 text-gold-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            {vehicle.type}
          </div>

          {/* Price Strip */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <span className="text-[11px] text-slate-300 block">Outstation Daily Rate</span>
              <span className="text-xl font-extrabold text-gold-400">
                {formatCurrency(vehicle.price_per_day)}
                <span className="text-xs text-slate-300 font-normal"> /day</span>
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-slate-300 block">Per Km Rate</span>
              <span className="text-sm font-bold text-white">
                {formatCurrency(vehicle.price_per_km)}
                <span className="text-[10px] text-slate-300 font-normal"> /km</span>
              </span>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <Link to={`/vehicles/${vehicle.id}`}>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-gold-600 transition-colors">
                {vehicle.name}
              </h3>
            </Link>
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {vehicle.description}
            </p>

            {/* Vehicle Specifications */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-xs">
              <div className="flex items-center space-x-1.5 text-slate-700">
                <Users className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="font-semibold">{vehicle.seating} Seats</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-700">
                <Briefcase className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="font-semibold">{vehicle.luggage} Bags</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-700">
                <Snowflake className="w-4 h-4 text-cyan-500 shrink-0" />
                <span className="font-semibold">{vehicle.ac ? 'Chilled AC' : 'Non-AC'}</span>
              </div>
            </div>

            {/* Feature Highlights */}
            {vehicle.features && vehicle.features.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {vehicle.features.slice(0, 2).map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-600">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Link
              to={`/vehicles/${vehicle.id}`}
              className="w-full text-center py-2.5 px-3 rounded-xl text-xs font-bold border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              View Specs
            </Link>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-navy-950 hover:bg-navy-900 text-gold-400 hover:text-gold-300 shadow-md flex items-center justify-center space-x-1 transition-all"
            >
              <span>Instant Book</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        serviceType="car_rental"
        selectedItem={vehicle}
      />
    </>
  );
};
