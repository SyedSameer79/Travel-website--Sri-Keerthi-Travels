import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Clock, 
  MapPin, 
  Star, 
  CheckCircle, 
  XCircle, 
  ArrowLeft, 
  Phone, 
  ArrowRight,
  Info,
  Calendar,
  Compass
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { TourItineraryTimeline } from '@/components/tours/TourItineraryTimeline';
import { BookingFormModal } from '@/components/booking/BookingFormModal';
import { tourService } from '@/services/tourService';
import { useBusiness } from '@/contexts/BusinessContext';
import { TourPackage } from '@/types';
import { formatCurrency } from '@/utils/formatters';

export const TourDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { settings } = useBusiness();
  const [tour, setTour] = useState<TourPackage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        let data = await tourService.getTourBySlug(id);
        if (!data) {
          data = await tourService.getTourById(id);
        }
        if (!data) {
          setError('Tour package not found');
        } else {
          setTour(data);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load tour details');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (isLoading) return <LoadingSpinner fullPage message="Loading tour itinerary..." />;
  if (error || !tour) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ErrorMessage
          title="Tour Package Not Found"
          message={error || 'The requested tour package could not be found.'}
        />
        <div className="text-center mt-4">
          <Link to="/tours" className="text-gold-600 font-bold hover:underline">
            ← Back to All Tour Packages
          </Link>
        </div>
      </div>
    );
  }

  const coverImg = tour.cover_image || 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SEO
        title={`${tour.title} | Sri Keerthi Travels Tirupati`}
        description={`Book ${tour.title} (${tour.duration}). Starting from ${formatCurrency(tour.starting_price)}. Private AC vehicle, guide, and tolls included.`}
      />

      <div>
        <Link
          to="/tours"
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-navy-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tours</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Itinerary & Inclusions */}
        <div className="lg:col-span-8 space-y-8">
          {/* Hero Banner */}
          <div className="relative h-96 rounded-3xl overflow-hidden bg-navy-950 shadow-premium border border-slate-200">
            <img
              src={coverImg}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent"></div>

            <div className="absolute top-4 left-4 bg-navy-900/90 border border-navy-700 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
              <Clock className="w-3.5 h-3.5" />
              <span>{tour.duration}</span>
            </div>

            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-navy-950 flex items-center gap-1 shadow-md">
              <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
              <span>{tour.rating} Rating</span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">{tour.title}</h1>
              {tour.destinations && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {tour.destinations.map((d, i) => (
                    <span
                      key={i}
                      className="text-xs bg-white/20 backdrop-blur-md text-white px-2.5 py-0.5 rounded-lg flex items-center gap-1"
                    >
                      <MapPin className="w-3 h-3 text-gold-400" />
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Day-by-Day Itinerary Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-bold text-navy-950">Detailed Day-Wise Itinerary</h2>
              <p className="text-xs text-slate-500 mt-1">
                Flexible schedule curated for optimal temple darshan timings and scenic travel.
              </p>
            </div>

            <TourItineraryTimeline itinerary={tour.itinerary} />
          </div>

          {/* Inclusions and Exclusions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Inclusions */}
            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Package Inclusions
              </h3>
              <ul className="space-y-2 text-xs text-emerald-900">
                {tour.inclusions && tour.inclusions.length > 0 ? (
                  tour.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))
                ) : (
                  <li>• Private AC vehicle with driver included</li>
                )}
              </ul>
            </div>

            {/* Exclusions */}
            <div className="bg-red-50/60 border border-red-200/80 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-red-950 uppercase tracking-wider flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-600" />
                Package Exclusions
              </h3>
              <ul className="space-y-2 text-xs text-red-900">
                {tour.exclusions && tour.exclusions.length > 0 ? (
                  tour.exclusions.map((exc, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-red-500 font-bold">✕</span>
                      <span>{exc}</span>
                    </li>
                  ))
                ) : (
                  <li>• Darshan tickets, food & personal pujas</li>
                )}
              </ul>
            </div>
          </div>

          {/* Important Travel Details */}
          {tour.travel_details && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
              <h4 className="font-bold text-sm text-navy-950 flex items-center gap-2">
                <Info className="w-4 h-4 text-gold-600" />
                Important Pilgrimage Guidelines
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">{tour.travel_details}</p>
            </div>
          )}
        </div>

        {/* Right Column: Pricing & Booking Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-3d space-y-6 sticky top-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                Package Tariff
              </span>
              <h3 className="text-2xl font-black text-navy-950 mt-1">{tour.title}</h3>
            </div>

            <div className="bg-navy-950 text-white rounded-2xl p-5 border border-navy-800 space-y-4">
              <div>
                <span className="text-[11px] text-slate-300 block">Starting Total Price</span>
                <span className="text-3xl font-black text-gold-400">
                  {formatCurrency(tour.starting_price)}
                </span>
                <span className="text-xs text-slate-300 block mt-0.5">
                  ({tour.duration} Private Tour)
                </span>
              </div>

              <div className="text-[11px] text-slate-300 space-y-1.5 pt-2 border-t border-navy-800">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Customizable Dzire, Innova, or Tempo Traveller</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Doorstep pickup from Tirupati Hotel/Station</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-extrabold py-3.5 px-6 rounded-2xl text-sm shadow-gold-glow flex items-center justify-center space-x-2 transition-all"
              >
                <span>Book This Tour Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${settings.primary_phone}`}
                className="w-full border border-navy-900 text-navy-950 hover:bg-navy-50 font-bold py-3 px-6 rounded-2xl text-xs flex items-center justify-center space-x-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-600" />
                <span>Call Somu: +91 {settings.primary_phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        serviceType="tour_package"
        selectedItem={tour}
      />
    </div>
  );
};
