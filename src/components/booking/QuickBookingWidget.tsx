import React, { useState } from 'react';
import { Car, Bus, Compass, MapPin, Calendar, Users, ArrowRight } from 'lucide-react';
import { ServiceType } from '@/types';
import { BookingFormModal } from './BookingFormModal';
import { POPULAR_LOCATIONS } from '@/utils/constants';

export const QuickBookingWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceType>('car_rental');
  const [pickup, setPickup] = useState('Tirupati Railway Station');
  const [destination, setDestination] = useState('Tirumala Balaji Temple');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [passengers, setPassengers] = useState(4);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-3xl shadow-3d border border-slate-200/80 p-4 sm:p-6 max-w-5xl mx-auto -mt-12 relative z-20">
        {/* Service Type Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-100">
          {[
            { id: 'car_rental', label: 'Car Rentals (Dzire, Crysta, Fortuner)', icon: Car },
            { id: 'tempo_traveller', label: 'Tempo Travellers (12 to 26 Seater)', icon: Bus },
            { id: 'tour_package', label: 'India Tour Packages & Darshan', icon: Compass },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as ServiceType)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isSelected
                    ? 'bg-navy-950 text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-gold-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Search Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Pickup Point
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-gold-500 absolute left-3 top-3" />
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                list="popular-pickups"
                className="w-full bg-slate-50 text-slate-900 text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-medium"
                placeholder="Pickup location"
                required
              />
              <datalist id="popular-pickups">
                {POPULAR_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} />
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Destination / Temples
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-gold-500 absolute left-3 top-3" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-medium"
                placeholder="Where do you want to travel?"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-gold-500 absolute left-2.5 top-3" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-slate-50 text-slate-900 text-xs pl-8 pr-2 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Guests
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-gold-500 absolute left-2.5 top-3" />
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={passengers}
                  onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-50 text-slate-900 text-xs pl-8 pr-2 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-medium"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-bold py-2.5 px-4 rounded-xl text-sm shadow-gold-glow flex items-center justify-center space-x-2 transition-all"
            >
              <span>Instant Quote & Book</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      <BookingFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceType={activeTab}
      />
    </>
  );
};
