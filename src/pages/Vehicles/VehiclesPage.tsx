import { BookingFormModal } from '@/components/booking/BookingFormModal';
import React, { useEffect, useState } from 'react';
import { Car, Sparkles } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { VehicleFilter } from '@/components/vehicles/VehicleFilter';
import { vehicleService } from '@/services/vehicleService';
import { Vehicle } from '@/types';

export const VehiclesPage: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [failed,setFailed] = useState(false);
  const [request,setRequest] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchFleet = async () => {
      try {
        const data = await vehicleService.getVehicles(true);
        setVehicles(data);
      } catch (err) {
        setFailed(true);
        console.error('Error fetching cars:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFleet();
  }, []);

  const filteredVehicles = vehicles.filter((v) => {
    if (selectedType === 'all') return true;
    return v.type === selectedType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <SEO
        title="Car Rentals in Tirupati | Dzire, Ertiga, Innova Crysta & Fortuner"
        description="Book clean, sanitized chauffeur-driven car rentals in Tirupati. Affordable rates for Tirumala darshan, airport pickup, Kanipakam, and Srikalahasti trips."
      />

      {/* Header Banner */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-navy-800 shadow-premium relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-gold-500/20 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Car className="w-3.5 h-3.5" />
            <span>Sri Keerthi Car Rentals Tirupati</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Chauffeur-Driven Cars & Luxury SUVs
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            From economic sedans for local temple visits to executive Innova Crysta & Fortuner for VIP darshan and outstation trips. Professional, verified drivers included.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <VehicleFilter selectedType={selectedType} onSelectType={setSelectedType} />

      {/* Vehicle Grid */}
      {failed ? (
        <div className="p-6 rounded-xl bg-white text-center">
          <p>We couldn’t load current availability. Send your travel dates for a quote.</p>
          <button className="bg-navy-900 text-white px-5 py-3 rounded-xl mt-4" onClick={()=>setRequest(true)}>Request a quote</button>
          {request && <BookingFormModal isOpen serviceType="car_rental" onClose={()=>setRequest(false)}/>}
        </div>
      ) : isLoading ? (
        <LoadingSpinner message="Loading available fleet..." />
      ) : filteredVehicles.length === 0 ? (
        <EmptyState
          icon={Car}
          title="No vehicles found in this category"
          description="Please check another vehicle category or contact our desk for custom arrangements."
          actionText="Show All Cars"
          onAction={() => setSelectedType('all')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </div>
  );
};
