import { BookingFormModal } from '@/components/booking/BookingFormModal';
import React, { useEffect, useState } from 'react';
import { Bus, ShieldCheck, Star } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { TempoCard } from '@/components/tempo/TempoCard';
import { TempoFilter } from '@/components/tempo/TempoFilter';
import { tempoService } from '@/services/tempoService';
import { TempoTraveller } from '@/types';

export const TempoTravellersPage: React.FC = () => {
  const [tempos, setTempos] = useState<TempoTraveller[]>([]);
  const [selectedSeating, setSelectedSeating] = useState<string>('all');
  const [failed,setFailed] = useState(false);
  const [request,setRequest] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTempos = async () => {
      try {
        const data = await tempoService.getTempoTravellers(true);
        setTempos(data);
      } catch (err) {
        setFailed(true);
        console.error('Error fetching tempo travellers:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTempos();
  }, []);

  const filteredTempos = tempos.filter((t) => {
    if (selectedSeating === 'all') return true;
    return String(t.seating) === selectedSeating;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <SEO
        title="Tempo Traveller Rental in Tirupati | 12, 17, 20 & 26 Seater Luxury"
        description="Hire luxury AC pushback Tempo Travellers in Tirupati for family pilgrimages, Tirumala darshan, Kanipakam, and South India tour packages. Chauffeur included."
      />

      {/* Header */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-navy-800 shadow-premium relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-gold-500/20 text-gold-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Bus className="w-3.5 h-3.5" />
            <span>Group Pilgrimage & Family Tours</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Luxury AC Tempo Travellers in Tirupati
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Experience ultimate comfort on long drives with Maharaja 1x1 recliners, 17-seater deluxe pushback, and 26-seater Force Urbania super-deluxe cruisers.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <TempoFilter selectedSeating={selectedSeating} onSelectSeating={setSelectedSeating} />

      {/* Grid */}
      {failed ? (
        <div className="p-6 rounded-xl bg-white text-center">
          <p>We couldn’t load current availability. Send your travel dates for a quote.</p>
          <button className="bg-navy-900 text-white px-5 py-3 rounded-xl mt-4" onClick={()=>setRequest(true)}>Request a quote</button>
          {request && <BookingFormModal isOpen serviceType="tempo_traveller" onClose={()=>setRequest(false)}/>}
        </div>
      ) : isLoading ? (
        <LoadingSpinner message="Loading tempo traveller fleet..." />
      ) : filteredTempos.length === 0 ? (
        <EmptyState
          icon={Bus}
          title="No tempo travellers found for this seating capacity"
          description="Please check another seating size or contact Somu directly for custom requirements."
          actionText="Show All Tempos"
          onAction={() => setSelectedSeating('all')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTempos.map((tempo) => (
            <TempoCard key={tempo.id} tempo={tempo} />
          ))}
        </div>
      )}
    </div>
  );
};
