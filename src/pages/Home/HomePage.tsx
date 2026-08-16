import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, 
  Bus, 
  Compass, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Star, 
  Award, 
  ArrowRight,
  Sparkles,
  QrCode,
  Users
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { QuickBookingWidget } from '@/components/booking/QuickBookingWidget';
import { VehicleCard } from '@/components/vehicles/VehicleCard';
import { TempoCard } from '@/components/tempo/TempoCard';
import { TourCard } from '@/components/tours/TourCard';
import { FeedbackCard } from '@/components/feedback/FeedbackCard';
import { FeedbackQRCode } from '@/components/feedback/FeedbackQRCode';
import { vehicleService } from '@/services/vehicleService';
import { tempoService } from '@/services/tempoService';
import { tourService } from '@/services/tourService';
import { feedbackService } from '@/services/feedbackService';
import { useBusiness } from '@/contexts/BusinessContext';
import { Vehicle, TempoTraveller, TourPackage, Feedback } from '@/types';

export const HomePage: React.FC = () => {
  const { settings } = useBusiness();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [tempos, setTempos] = useState<TempoTraveller[]>([]);
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [vList, tList, pkgList, fList] = await Promise.all([
          vehicleService.getVehicles(true),
          tempoService.getTempoTravellers(true),
          tourService.getTourPackages(true),
          feedbackService.getApprovedFeedback(),
        ]);
        setVehicles(vList.slice(0, 3));
        setTempos(tList.slice(0, 2));
        setTours(pkgList.slice(0, 3));
        setFeedbacks(fList.slice(0, 3));
      } catch (err) {
        console.warn('Error loading home data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadHomeData();
  }, []);

  return (
    <div className="space-y-24 pb-20">
      <SEO
        title="Sri Keerthi Travels | Tirupati Car Rentals, Tempo Travellers & Tours"
        description="Official Sri Keerthi Tours & Travels Tirupati. Premium car rentals, Innova Crysta, 12 to 26-seater luxury tempo travellers, and custom South India temple tour packages."
      />

      {/* 1. CINEMATIC HERO BANNER */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-navy-950 text-white overflow-hidden pt-12 pb-24">
        {/* Background Image with Depth Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=2000&q=80"
            alt="Tirupati Temple Darshan Travels"
            className="w-full h-full object-cover object-center opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-gold-500/15 border border-gold-500/30 text-gold-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tirupati's Trusted Travel & Darshan Partner</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Journey in Comfort & Devotion with{' '}
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-amber-500 bg-clip-text text-transparent">
              Sri Keerthi Travels
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Chauffeur-driven Innova Crysta, 12 to 26-seater luxury Tempo Travellers, and curated India Pilgrimage Packages. Punctual, transparent, and verified offline bookings.
          </p>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-4 text-center">
            <div className="bg-navy-900/80 border border-navy-800 backdrop-blur-md p-3.5 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-gold-400 block">15+ Yrs</span>
              <span className="text-[11px] text-slate-300">Tirupati Service</span>
            </div>
            <div className="bg-navy-900/80 border border-navy-800 backdrop-blur-md p-3.5 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-gold-400 block">100%</span>
              <span className="text-[11px] text-slate-300">AC Clean Fleet</span>
            </div>
            <div className="bg-navy-900/80 border border-navy-800 backdrop-blur-md p-3.5 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-gold-400 block">24/7</span>
              <span className="text-[11px] text-slate-300">Tirupati Support</span>
            </div>
            <div className="bg-navy-900/80 border border-navy-800 backdrop-blur-md p-3.5 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-gold-400 block">4.9/5</span>
              <span className="text-[11px] text-slate-300">Customer Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTANT SEARCH & BOOKING WIDGET */}
      <section className="px-4 sm:px-6 lg:px-8">
        <QuickBookingWidget />
      </section>

      {/* 3. FEATURED CAR RENTALS FLEET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-gold-600 text-xs font-bold uppercase tracking-wider">
              <Car className="w-4 h-4" />
              <span>Chauffeur-Driven Cars & SUVs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight mt-1">
              Popular Tirupati Car Rentals
            </h2>
          </div>
          <Link
            to="/vehicles"
            className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-navy-950 hover:text-gold-600 group"
          >
            <span>View All Cars (Dzire, Crysta, Fortuner)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((veh) => (
            <VehicleCard key={veh.id} vehicle={veh} />
          ))}
        </div>
      </section>

      {/* 4. LUXURY TEMPO TRAVELLERS SECTION */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
                <Bus className="w-4 h-4" />
                <span>Group Travel Specialists</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
                Luxury 12, 17, 20 & 26-Seater Tempo Travellers
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-2">
                Engineered for comfortable long-distance pilgrimages and family tours with pushback Maharaja seats, powerful dual AC, and experienced hill-route drivers.
              </p>
            </div>
            <Link
              to="/tempo-travellers"
              className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-gold-400 hover:text-gold-300 group"
            >
              <span>Explore All Tempo Models</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tempos.map((tmp) => (
              <TempoCard key={tmp.id} tempo={tmp} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. CURATED INDIA TOUR PACKAGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-gold-600 text-xs font-bold uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>Tailored Pilgrimages & Holiday Trips</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight mt-1">
              Curated Tour Packages from Tirupati
            </h2>
          </div>
          <Link
            to="/tours"
            className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-navy-950 hover:text-gold-600 group"
          >
            <span>View All Tour Itineraries</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE SRI KEERTHI TRAVELS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Devoted to Quality & Safety
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              Why Pilgrims & Families Choose Us
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Over a decade of trusted travel assistance in Tirupati with unmatched local expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Govt. Verified Chauffeurs',
                desc: 'Experienced, polite, and certified drivers familiar with all Tirumala ghat roads and temple rituals.',
                icon: ShieldCheck,
              },
              {
                title: 'Pristine & Sanitized Fleets',
                desc: 'Every vehicle undergoes rigorous mechanical inspection and sanitization before departure.',
                icon: Award,
              },
              {
                title: 'Direct Offline Pricing',
                desc: 'Zero hidden booking fees or gateway surcharges. Clear transparent tariffs with UPI & Cash support.',
                icon: CheckCircle,
              },
              {
                title: '24/7 Tirupati Desk',
                desc: 'Instant assistance for flight delays, train station pickups, or last-minute itinerary adjustments.',
                icon: Clock,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-navy-950">{item.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. SCANNABLE FEEDBACK QR SPOTLIGHT & TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: QR Code Container */}
          <div className="lg:col-span-5">
            <FeedbackQRCode />
          </div>

          {/* Right Column: Approved Reviews Carousel/Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-gold-600 text-xs font-bold uppercase tracking-wider">
                <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                <span>Real Customer Reviews</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight mt-1">
                What Our Pilgrims Say
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {feedbacks.map((fb) => (
                <FeedbackCard key={fb.id} feedback={fb} />
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/feedback"
                className="inline-flex items-center space-x-2 text-xs font-bold text-navy-950 hover:text-gold-600"
              >
                <span>Read more verified reviews or leave yours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 rounded-3xl p-8 sm:p-12 text-white border border-navy-800 shadow-3d flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-xs text-gold-400 font-bold uppercase tracking-wider">
              Ready to Book Your Tirupati Journey?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Speak Directly with Somu & Book in 2 Minutes
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Call our Tirupati helpline at +91 {settings.primary_phone} or chat instantly on WhatsApp for custom itineraries, wedding fleet hires, or airport pickups.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${settings.primary_phone}`}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-6 py-3.5 rounded-2xl text-sm font-bold shadow-gold-glow transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 {settings.primary_phone}</span>
            </a>
            <a
              href={`https://wa.me/91${settings.whatsapp_number}?text=Hello%20Somu,%20I%20want%20to%20book%20travel%20in%20Tirupati.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-2xl text-sm font-bold transition-all shadow-md"
            >
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
