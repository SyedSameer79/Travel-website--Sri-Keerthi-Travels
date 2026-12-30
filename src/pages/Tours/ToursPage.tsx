import { BookingFormModal } from '@/components/booking/BookingFormModal';
import React, { useEffect, useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { TourCard } from '@/components/tours/TourCard';
import { tourService } from '@/services/tourService';
import { TourPackage } from '@/types';

export const ToursPage: React.FC = () => {
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [failed,setFailed] = useState(false);
  const [request,setRequest] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const data = await tourService.getTourPackages(true);
        setTours(data);
      } catch (err) {
        setFailed(true);
        console.error('Error fetching tours:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTours();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <SEO
        title="India Tour Packages from Tirupati | Balaji Darshan, Kerala & Tamil Nadu"
        description="Curated spiritual and leisure tour packages originating from Tirupati. Tirumala Balaji Special Darshan, Tri-Temple Circuit, South India heritage, and Kerala backwaters."
      />

      {/* Banner */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-navy-800 shadow-premium relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-gold-500/20 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Pilgrimages & Holidays</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tour Packages Originating from Tirupati
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            All-inclusive road journeys with dedicated private chauffeurs, sanitized vehicles, day-by-day itineraries, and full assistance with darshan timings.
          </p>
        </div>
      </div>

      {/* Grid */}
      {failed ? (
        <div className="p-6 rounded-xl bg-white text-center">
          <p>We couldn’t load current availability. Send your travel dates for a quote.</p>
          <button className="bg-navy-900 text-white px-5 py-3 rounded-xl mt-4" onClick={()=>setRequest(true)}>Request a quote</button>
          {request && <BookingFormModal isOpen serviceType="tour_package" onClose={()=>setRequest(false)}/>}
        </div>
      ) : isLoading ? (
        <LoadingSpinner message="Loading tour packages..." />
      ) : tours.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No Tour Packages Found"
          description="We are currently updating our tour packages. Please contact our counter for custom travel itineraries."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      )}
    </div>
  );
};
