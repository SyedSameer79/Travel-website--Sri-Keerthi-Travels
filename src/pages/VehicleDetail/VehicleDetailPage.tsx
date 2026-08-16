import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Users, 
  Briefcase, 
  Snowflake, 
  Star, 
  ShieldCheck, 
  CheckCircle, 
  ArrowLeft, 
  Phone, 
  Calendar, 
  ArrowRight,
  Info
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { BookingFormModal } from '@/components/booking/BookingFormModal';
import { vehicleService } from '@/services/vehicleService';
import { useBusiness } from '@/contexts/BusinessContext';
import { Vehicle } from '@/types';
import { formatCurrency } from '@/utils/formatters';

export const VehicleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { settings } = useBusiness();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const data = await vehicleService.getVehicleById(id);
        if (!data) {
          setError('Vehicle details not found');
        } else {
          setVehicle(data);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load vehicle details');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (isLoading) return <LoadingSpinner fullPage message="Loading vehicle specifications..." />;
  if (error || !vehicle) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ErrorMessage
          title="Vehicle Not Found"
          message={error || 'The requested vehicle could not be found.'}
        />
        <div className="text-center mt-4">
          <Link to="/vehicles" className="text-gold-600 font-bold hover:underline">
            ← Back to Car Rentals Fleet
          </Link>
        </div>
      </div>
    );
  }

  const images = vehicle.images && vehicle.images.length > 0 ? vehicle.images : [
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SEO
        title={`${vehicle.name} Rental in Tirupati | Sri Keerthi Travels`}
        description={`Rent ${vehicle.name} in Tirupati. Price: ${formatCurrency(vehicle.price_per_day)}/day or ${formatCurrency(vehicle.price_per_km)}/km. Chauffeur included.`}
      />

      {/* Back link */}
      <div>
        <Link
          to="/vehicles"
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-navy-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Car Rentals</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image Gallery & Specs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Image */}
          <div className="relative h-96 rounded-3xl overflow-hidden bg-navy-950 shadow-premium border border-slate-200">
            <img
              src={images[activeImageIndex]}
              alt={vehicle.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-navy-900/90 backdrop-blur-md border border-navy-700 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase">
              {vehicle.type}
            </div>
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-navy-950 flex items-center gap-1 shadow-md">
              <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
              <span>{vehicle.rating} Rating</span>
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-24 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImageIndex === idx
                      ? 'border-gold-500 shadow-md scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Specifications Grid */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-navy-950">Vehicle Specifications</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 block font-medium">Passenger Seating</span>
                <span className="text-sm font-extrabold text-navy-950 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-gold-500" />
                  {vehicle.seating} Seats
                </span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 block font-medium">Luggage Capacity</span>
                <span className="text-sm font-extrabold text-navy-950 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-gold-500" />
                  {vehicle.luggage} Large Bags
                </span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 block font-medium">Air Conditioning</span>
                <span className="text-sm font-extrabold text-navy-950 flex items-center gap-1.5">
                  <Snowflake className="w-4 h-4 text-cyan-500" />
                  {vehicle.ac ? 'Dual Climate AC' : 'Non-AC'}
                </span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 block font-medium">Chauffeur</span>
                <span className="text-sm font-extrabold text-emerald-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Included
                </span>
              </div>
            </div>
          </div>

          {/* Description & Features */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="font-bold text-base text-navy-950 mb-2">Overview & Comfort</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{vehicle.description}</p>
            </div>

            {vehicle.features && vehicle.features.length > 0 && (
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
                  Vehicle Key Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {vehicle.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {vehicle.terms && vehicle.terms.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
                  Rental Terms & Tariffs
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {vehicle.terms.map((term, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-gold-500 font-bold">•</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Pricing & Booking Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-3d space-y-6 sticky top-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                Official Tariff
              </span>
              <h1 className="text-2xl font-black text-navy-950 mt-1">{vehicle.name}</h1>
            </div>

            {/* Price Box */}
            <div className="bg-navy-950 text-white rounded-2xl p-5 border border-navy-800 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-navy-800">
                <div>
                  <span className="text-[11px] text-slate-300 block">Outstation Daily Hire</span>
                  <span className="text-2xl font-black text-gold-400">
                    {formatCurrency(vehicle.price_per_day)}
                    <span className="text-xs text-slate-300 font-normal"> /day</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-300 block">Per Km Rate</span>
                  <span className="text-lg font-bold text-white">
                    {formatCurrency(vehicle.price_per_km)}
                    <span className="text-[10px] text-slate-300 font-normal"> /km</span>
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-300 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Chauffeur with 10+ years ghat driving experience</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Direct Offline Payment (UPI, Bank, Cash)</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-extrabold py-3.5 px-6 rounded-2xl text-sm shadow-gold-glow flex items-center justify-center space-x-2 transition-all"
              >
                <span>Book {vehicle.name} Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${settings.primary_phone}`}
                className="w-full border border-navy-900 text-navy-950 hover:bg-navy-50 font-bold py-3 px-6 rounded-2xl text-xs flex items-center justify-center space-x-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-600" />
                <span>Call Counter: +91 {settings.primary_phone}</span>
              </a>
            </div>

            {/* Offline Booking Guarantee Notice */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Info className="w-4 h-4 text-gold-600" />
                <span>Transparent Offline Reservation</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500">
                You will receive a unique Booking Reference Code upon reservation. Complete your advance payment using official UPI or pay cash to the chauffeur.
              </p>
            </div>
          </div>
        </div>
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        serviceType="car_rental"
        selectedItem={vehicle}
      />
    </div>
  );
};
